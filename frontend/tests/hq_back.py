"""Back navigation from every HQ destination: on-screen back buttons and the browser/phone back button.
Records every state change of what is visible, sampled on every animation frame. 'CHARACTER' = the page underneath the HQ is exposed."""
from playwright.sync_api import sync_playwright
REC="""(()=>{const f=()=>{try{const s=PCM.hq.state().visible?'HQ':PCM.launcher.inEngine()?'engine':[...document.documentElement.children].some(e=>e.tagName==='DIV')||document.querySelector('.hq-cur.on')?'cover':'CHARACTER';const T=window.__tr||(window.__tr=[]);if(T[T.length-1]!==s)T.push(s)}catch(e){}requestAnimationFrame(f)};requestAnimationFrame(f)})()"""
CLICK="""()=>{for(const q of ['#pcmArs .ars-bk','#g49set .gs-bk','#g49bp .bp-bk','#tcg .tg-x','.tcg .tg-x','#oph .o-bk','#arX']){const e=[...document.querySelectorAll(q)].find(e=>e.getClientRects().length);if(e){e.click();return q}}const h=[...document.querySelectorAll('button')].find(b=>/หน้าหลัก/.test(b.textContent)&&b.getClientRects().length);if(h){h.click();return 'home'}return ''}"""
S=['play','campaign','operators','arsenal','progress','challenges','settings'];ok=bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for mode in ('ui','browser'):
        for sec in ['play:realism:qm','play:realism:arsenal','play:brawl:hub','play:campaign:story','arsenal','progress','challenges','settings','cards','mini','notes','operators']:
            pg=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:120]))
            pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-22');localStorage.setItem('patchSeen','3.0')")
            pg.goto('http://localhost:8797/index.html?v=bk');pg.wait_for_selector('#pcmHQ.ui',timeout=20000);pg.wait_for_timeout(600);q=sec.split(':')
            if q[0]=='play':
                pg.click('.hq-n[data-i="0"]');pg.wait_for_timeout(400);pg.evaluate(f"document.querySelector('.pc[data-e={q[1]}] [data-a={q[2]}]').click();0")
            elif q[0] in('cards','mini','notes'): pg.evaluate(f"document.querySelector('[data-x={q[0]}]').click();0")
            else: pg.evaluate(f"document.querySelectorAll('.hq-n')[{S.index(q[0])}].click();0")
            pg.wait_for_timeout(1500);pg.evaluate(REC);n=0
            while n<7 and not pg.evaluate("PCM.hq.state().visible"):
                n+=1
                if mode=='ui': pg.evaluate(CLICK)
                else: pg.evaluate("history.back();0")
                pg.wait_for_timeout(900)
                if 'index.html' not in pg.url: break
            pg.wait_for_timeout(500);inside='index.html' in pg.url;tr=pg.evaluate('window.__tr||[]') if inside else ['LEFT SITE']
            st=pg.evaluate("[PCM.hq.state().view,PCM.launcher.state,history.state&&history.state.d]") if inside else None
            t=tr[1:] if sec=='operators' else tr;good=inside and tr[-1]=='HQ' and 'CHARACTER' not in t and st[0]=='menu' and st[1]=='idle' and not st[2] and not er
            ok+=good;bad+=not good;print('PASS' if good else 'FAIL',mode,sec,'presses',n,' > '.join(tr),st,er,flush=True);pg.context.close()
print(ok+bad,'checks',bad,'failed')
