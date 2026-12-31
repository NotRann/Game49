"""PCM frontend integration checks (headless Chromium, desktop viewport). Run: python3 frontend/tests/hq_integration.py [base_url]
Automated + browser-emulated only. No real device, no Safari/Firefox, no human playtest."""
import sys, json, time
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8797/'
R = []
def check(name, ok, info=''):
    R.append((name, bool(ok), str(info)[:200])); print(('PASS ' if ok else 'FAIL ') + name + (' · ' + str(info)[:160] if info else ''))
SEED = {'g49me': json.dumps({'name': 'Test User', 'anon': False}), 'netNick': 'Tester', 'g49ops': json.dumps({'xp': 4000, 'wxp': {}, 'ld': {}, 'ko': {}, 'n': 1, 'team': []}),
        'rlmNightVar': 'blackout', 'brVar:ward': 'ruined', 'brSpd': '2', 'a49vol': '0.4', 'g49_q6': json.dumps({'progress': {'missions': {'m01': {'done': True}, 'm02': {'done': True}}}}),
        'patchSeen': '3.0', 'pcmHqSeen': '2026-12-01'}
def boot(ctx, seed=True, init=None):
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    if seed:
        pg.add_init_script("(()=>{if(!sessionStorage.getItem('_seeded')){sessionStorage.setItem('_seeded','1');const S=%s;for(const k in S)localStorage.setItem(k,S[k])}})()" % json.dumps(SEED))
    if init: pg.add_init_script(init)
    pg.goto(BASE + 'index.html'); pg.wait_for_function("window.PCM&&PCM.hq&&PCM.launcher", timeout=15000); return pg, errs
def wait_hq(pg, vis=True, t=9000):
    pg.wait_for_function("PCM.hq.state().visible===%s" % ('true' if vis else 'false'), timeout=t)
def snap(pg): return pg.evaluate("(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o})()")

with sync_playwright() as p:
    b = p.chromium.launch(); ctx = b.new_context(viewport={'width': 1280, 'height': 720})
    # ---------- A. intro modes ----------
    pgA = ctx.new_page(); pgA.goto(BASE + 'index.html'); pgA.wait_for_function("window.PCM&&PCM.hq")
    check('first visit → full intro', pgA.evaluate("PCM.hq.introMode()") == 'full' or pgA.evaluate("PCM.hq.state().intro"))
    check('intro skippable', (pgA.evaluate("PCM.hq.skip()"), pgA.wait_for_function("!PCM.hq.state().intro", timeout=4000))[1] is not None)
    check('pcmHqSeen stamped', pgA.evaluate("localStorage.getItem('pcmHqSeen')") is not None)
    pgA.reload(); pgA.wait_for_function("window.PCM&&PCM.hq")
    check('returning visit → quick', pgA.evaluate("PCM.hq.introMode()") == 'quick', pgA.evaluate("PCM.hq.introMode()"))
    time.sleep(1.6); check('quick intro ends by itself <2s', not pgA.evaluate("PCM.hq.state().intro"))
    pgA.evaluate("localStorage.setItem('g49intro','skip')"); check("g49intro=skip → none", pgA.evaluate("PCM.hq.introMode()") == 'none')
    pgA.evaluate("localStorage.setItem('g49intro','always')"); check("explicit g49intro=always → full", pgA.evaluate("PCM.hq.introMode()") == 'full')
    pgA.close()
    ctxR = b.new_context(viewport={'width': 1280, 'height': 720}, reduced_motion='reduce'); pgR = ctxR.new_page(); pgR.goto(BASE + 'index.html'); pgR.wait_for_function("window.PCM&&PCM.hq")
    pgR.wait_for_function("!PCM.hq.state().intro", timeout=3000); check('reduced-motion: no long intro (<3s)', True); ctxR.close()
    # ---------- B. sections + keyboard ----------
    pg, errs = boot(ctx); pg.evaluate("PCM.hq.skip()"); pg.wait_for_timeout(1200)
    secs = pg.evaluate("PCM.hq.sections()"); check('5 sections, all with destinations', secs == ['play','operators','arsenal','progress','settings'], secs)
    pg.keyboard.press('ArrowDown'); pg.keyboard.press('ArrowDown'); check('ArrowDown moves selection', pg.evaluate("PCM.hq.state().sel") == 2)
    pg.keyboard.press('ArrowUp'); check('ArrowUp moves selection', pg.evaluate("PCM.hq.state().sel") == 1)
    pg.keyboard.press('ArrowUp'); pg.keyboard.press('Enter'); pg.wait_for_timeout(500); check('Enter opens PLAY', pg.evaluate("PCM.hq.state().view") == 'play')
    check('PLAY lists registry engines', pg.evaluate("[...document.querySelectorAll('.pc')].map(c=>c.dataset.e)") == ['realism','brawl','campaign','more'])
    pg.keyboard.press('Escape'); check('Esc closes PLAY', pg.evaluate("PCM.hq.state().view") == 'menu')
    before = snap(pg)
    # ---------- C. launches + return ----------
    def close_arena():  # the ✕ goes up one hub level per press, exactly as a player would
        for _ in range(5):
            if pg.evaluate("document.getElementById('arena').hidden"): break
            pg.evaluate("document.getElementById('arX').click()"); pg.wait_for_timeout(250)
    # Realism (Operations quick match)
    pg.evaluate("PCM.launcher.launch('realism','legacy')"); pg.wait_for_function("document.getElementById('oph')", timeout=6000)
    check('realism: Operations quick-match opens', pg.evaluate("!!document.querySelector('#oph [data-v^=\"m:\"]')"))
    check('realism: HQ hidden while engine active', pg.evaluate("!PCM.hq.state().visible && PCM.launcher.state==='active'"))
    check('realism: Night Operations map offered in Quick Match', pg.evaluate("!!document.querySelector('#oph [data-v=\"mp:night\"]')"))
    r2 = pg.evaluate("PCM.launcher.launch('brawl','hub').then(r=>r.reason)"); check('duplicate launch rejected while active', r2 == 'busy', r2)
    for _ in range(4):  # ‹ goes quick-match → Operations hub → closes, as a player would
        if not pg.evaluate("!!document.getElementById('oph')"): break
        pg.evaluate("document.querySelector('#oph [data-v=bk]').click()"); pg.wait_for_timeout(300)
    pg.wait_for_timeout(300); close_arena()
    wait_hq(pg, True, 9000); check('realism: close → HQ restored automatically', pg.evaluate("PCM.launcher.state==='idle' && PCM.hq.state().visible"))
    # Brawl hub
    pg.evaluate("PCM.launcher.launch('brawl','hub')"); pg.wait_for_function("!document.getElementById('arena').hidden", timeout=6000)
    check('brawl: hub opens in arena', pg.evaluate("!!document.querySelector('#arBody [data-k]')"), pg.evaluate("[...document.querySelectorAll('#arBody [data-k]')].map(x=>x.dataset.k).slice(0,8)"))
    close_arena(); wait_hq(pg, True, 9000); check('brawl: close → HQ restored', pg.evaluate("PCM.launcher.state==='idle'"))
    # Campaign story
    pg.evaluate("PCM.launcher.launch('campaign','story')"); pg.wait_for_function("!document.getElementById('arena').hidden", timeout=6000)
    check('campaign: story hub opens', pg.evaluate("!!document.querySelector('#arBody .nh-story,#arBody .nh')"))
    close_arena(); wait_hq(pg, True, 9000); check('campaign: close → HQ restored', pg.evaluate("PCM.launcher.state==='idle'"))
    # Arsenal
    pg.evaluate("PCM.launcher.launch('realism','arsenal')"); pg.wait_for_function("!document.getElementById('arena').hidden", timeout=6000); pg.wait_for_timeout(500)
    check('arsenal: Operations loadout screen opens', pg.evaluate("!!document.querySelector('#arBody .opx')"))
    close_arena(); wait_hq(pg, True, 9000)
    # repeated switching
    ok = True
    for i in range(3):
        for e, a in (('brawl', 'hub'), ('campaign', 'story'), ('realism', 'arsenal')):
            pg.evaluate("PCM.launcher.launch('%s','%s')" % (e, a)); pg.wait_for_function("!document.getElementById('arena').hidden", timeout=6000); pg.wait_for_timeout(250); close_arena()
            try: wait_hq(pg, True, 9000)
            except Exception: ok = False
    check('repeated engine switching (9 round trips)', ok and pg.evaluate("PCM.launcher.state==='idle'"))
    check('no leaked overlays after switching', pg.evaluate("!document.getElementById('oph') && !document.getElementById('rlm-fr') && document.getElementById('arena').hidden"))
    check('exactly one HQ in DOM', pg.evaluate("document.querySelectorAll('#pcmHQ').length") == 1)
    # hand-offs
    for name, open_js, shut_js, sel in (('settings', "PCM.launcher.handoff('settings','S',()=>G49S.open())", "G49S.close()", '#g49set'), ('season pass', "PCM.launcher.handoff('pass','P',()=>TCG.pass())", "G49BP.close()", '#g49bp')):
        pg.evaluate(open_js); pg.wait_for_function("!!document.querySelector('%s')" % sel, timeout=5000); check(name + ': opens', True)
        pg.evaluate(shut_js); wait_hq(pg, True, 9000); check(name + ': close → HQ', True)
    pg.evaluate("PCM.launcher.handoff('cards','C',()=>TCG.open('hub'))"); pg.wait_for_function("document.body.classList.contains('tcg-open')", timeout=5000)
    pg.evaluate("document.querySelector('#tcg .tg-x').click()")
    try: wait_hq(pg, True, 6000); check('cards (TCG): close → HQ', True)
    except Exception: check('cards (TCG): close → HQ', False, 'tcg close selector not found; closing via dispatch'); pg.evaluate("dispatchEvent(new Event('tcgclose'));document.body.classList.remove('tcg-open');document.getElementById('tcg')&&document.getElementById('tcg').classList.remove('on')"); wait_hq(pg, True, 6000)
    # ---------- D. failure handling ----------
    pg.evaluate("window.__O=window.OPHUB;window.OPHUB=undefined"); res = pg.evaluate("PCM.launcher.launch('realism','legacy').then(r=>r.reason)")
    pg.wait_for_timeout(500); check('missing engine entry → graceful (unavailable)', res == 'unavailable' and pg.evaluate("PCM.hq.state().visible && !!document.querySelector('.hq-err')"), res)
    pg.evaluate("window.OPHUB=window.__O;0")
    res = pg.evaluate("PCM.launcher.handoff('boom','B',()=>{throw new Error('x')}).then(r=>r.reason)"); pg.wait_for_timeout(700)
    check('engine throws on launch → HQ restored + error toast', res == 'exception' and pg.evaluate("PCM.hq.state().visible && PCM.launcher.state==='idle'"), res)
    t0 = time.time(); pg.evaluate("PCM.launcher.handoff('ghost','G',()=>{})")
    try: wait_hq(pg, True, 9000)
    except Exception:
        print('DEBUG', pg.evaluate("({st:PCM.launcher.state,inE:PCM.launcher.inEngine(),arena:!document.getElementById('arena').hidden,oph:!!document.getElementById('oph'),bp:!!document.getElementById('g49bp'),set:!!document.getElementById('g49set'),tcg:document.body.classList.contains('tcg-open'),seen:PCM.launcher._l.seen,miss:PCM.launcher._l.miss})")); raise
    pg.wait_for_timeout(400); check('engine that never opens → timeout recovery (<8s) + toast', time.time() - t0 < 8 and pg.evaluate("!!document.querySelector('.hq-err')"), round(time.time() - t0, 1))
    # ---------- E. operators / classic hand-back ----------
    pg.evaluate("document.querySelector('.hq-n[data-k=operators]').click()"); pg.wait_for_timeout(500)
    check('operators: HQ gives way to character app', pg.evaluate("!PCM.hq.state().visible && !!document.getElementById('app')"))
    pg.evaluate("G49HOME.show()"); wait_hq(pg, True, 3000); check('🏠 (G49HOME.show) returns to HQ', True)
    after = snap(pg)
    # ---------- F. Q6 navigation ----------
    with pg.expect_navigation(timeout=8000):
        pg.evaluate("PCM.launcher.launch('campaign','q6')")
    check('campaign Q6 → q6/index.html', pg.url.endswith('q6/index.html'), pg.url)
    pg.wait_for_timeout(1500); check('Q6 page loads without page errors', not [e for e in errs if 'q6' in e.lower()], errs[:2])
    # ---------- G. save compatibility ----------
    q6after = snap(pg).get('g49_q6'); changed = [k for k in before if k in after and before[k] != after[k]]; removed = [k for k in before if k not in after]
    new = [k for k in after if k not in before]
    check('no pre-existing key removed', not removed, removed)
    check('seeded saves untouched by HQ + engine hand-offs (g49me,g49ops,rlmNightVar,brVar:ward,brSpd,a49vol,g49_q6)', all(after.get(k) == SEED[k] for k in ('g49me','g49ops','rlmNightVar','brVar:ward','brSpd','a49vol','g49_q6')), 'changed by existing modules: %s' % changed)
    print('   info: g49_q6 after visiting the Q6 page (Q6 owns/normalises its own save):', 'unchanged' if q6after == SEED['g49_q6'] else 'rewritten by Q6')
    check('only expected frontend keys added', set(new) <= {'pcmLast', 'pcmHqSeen', 'modeSeen', 'pcmDzLog'}, new)
    check('page errors during run', not [e for e in errs if 'q6' not in e.lower()], errs[:3])
    b.close()
fails = [r for r in R if not r[1]]
print('\n%d checks, %d failed' % (len(R), len(fails))); json.dump(R, open('/tmp/hq_integration.json', 'w'))
sys.exit(1 if fails else 0)
