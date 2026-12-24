"""PCM HQ mobile-emulation checks (Chromium device emulation + touch; NOT real devices). Run: python3 frontend/tests/hq_mobile.py [base_url]"""
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8797/'
R = []
def check(n, ok, info=''): R.append(bool(ok)); print(('PASS ' if ok else 'FAIL ') + n + (' · ' + str(info)[:200] if info else ''))
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, W, H in (('portrait 390x844', 390, 844), ('landscape 844x390', 844, 390), ('small 360x640', 360, 640), ('tablet 820x1180', 820, 1180)):
        ctx = b.new_context(viewport={'width': W, 'height': H}, has_touch=True, is_mobile=True, device_scale_factor=2); pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-01');localStorage.setItem('patchSeen','3.0')")
        pg.goto(BASE + 'index.html'); pg.wait_for_function("window.PCM&&PCM.hq"); pg.wait_for_function("!PCM.hq.state().intro", timeout=4000); pg.wait_for_timeout(900)
        pg.evaluate("document.getElementById('bpXP')&&document.getElementById('bpXP').remove()")  # existing season-XP toast (not part of HQ) would cover buttons
        m = pg.evaluate("""()=>{const rs=[...document.querySelectorAll('.hq-n')].map(e=>{const r=e.getBoundingClientRect();return {t:Math.round(r.top),b:Math.round(r.bottom),h:Math.round(r.height),l:Math.round(r.left),r:Math.round(r.right)}});
          return {ovf:document.documentElement.scrollWidth>innerWidth, n:rs.length, minH:Math.min(...rs.map(x=>x.h)), outside:rs.filter(x=>x.b>innerHeight||x.t<0||x.r>innerWidth).length}}""")
        check(f'[{name}] 5 nav rows, none off-screen (scroll allowed in portrait), no horizontal overflow', not m['ovf'] and m['n'] == 5 and (m['outside'] == 0 or W < H), m)
        check(f'[{name}] nav touch targets ≥ 34px', m['minH'] >= 34, m['minH'])
        pg.tap('.hq-n >> nth=0'); pg.wait_for_timeout(800)
        c = pg.evaluate("""()=>{const bs=[...document.querySelectorAll('.pc.on .a')].map(e=>{const r=e.getBoundingClientRect();return {h:Math.round(r.height),w:Math.round(r.width),vis:r.bottom<=innerHeight+1&&r.top>=0}});return {view:PCM.hq.state().view,bs,ovf:document.documentElement.scrollWidth>innerWidth}}""")
        check(f'[{name}] tap PLAY opens selector; no overflow', c['view'] == 'play' and not c['ovf'], c['view'])
        check(f'[{name}] action buttons ≥ 36px tall', all(x['h'] >= 36 for x in c['bs']) and len(c['bs']) >= 3, [x['h'] for x in c['bs']])
        pg.screenshot(path=f'/tmp/m_{W}x{H}_play.png')
        # tap Brawl card then its main action → arena opens → close → HQ back
        pg.evaluate("document.querySelector('.pc[data-e=brawl]').scrollIntoView()"); pg.tap('.pc[data-e=brawl] h3'); pg.wait_for_timeout(500)
        pg.evaluate("document.querySelector('.pc[data-e=brawl] .a.pri').scrollIntoView({block:'center'})"); pg.wait_for_timeout(900)
        bb = pg.locator('.pc[data-e=brawl] .a.pri').bounding_box(); pg.touchscreen.tap(bb['x'] + bb['width'] / 2, bb['y'] + bb['height'] / 2)  # explicit touch at the button centre (after the card has settled)
        pg.wait_for_function("!document.getElementById('arena').hidden", timeout=6000)
        check(f'[{name}] tap Brawl → hub opens, HQ hidden', pg.evaluate("!PCM.hq.state().visible"))
        for _ in range(5):
            if pg.evaluate("document.getElementById('arena').hidden"): break
            pg.evaluate("document.getElementById('arX').click()"); pg.wait_for_timeout(250)
        pg.wait_for_function("PCM.hq.state().visible", timeout=9000); check(f'[{name}] close → back on HQ', pg.evaluate("PCM.launcher.state==='idle'"))
        check(f'[{name}] page errors', not errs, errs[:2]); ctx.close()
    b.close()
print(sum(R), '/', len(R), 'passed'); sys.exit(0 if all(R) else 1)
