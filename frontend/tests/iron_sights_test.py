"""Iron sights in the Arsenal: the panel, the four views, changing and keeping a set, weapons with nothing to change, no stat change."""
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for nm,w,h,t in(('desktop',1280,800,False),('phone',390,844,True)):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t);pg=c.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:200]))
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam',localStorage.getItem('pcmGsJam')||'off')");pg.goto('http://localhost:8797/index.html?v=is')
        def op():
            pg.wait_for_selector('#pcmHQ.ui',timeout=30000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.wait_for_timeout(600);pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click();0");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().open&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=60000)
        def go(i): pg.evaluate("i=>document.querySelector('.ars-i[data-w=\"'+i+'\"]').click()",i);pg.wait_for_function("i=>PCM.arsenal._state().cur===i",arg=i);pg.wait_for_timeout(900)
        op();go('ar|Colt M4A1');st=pg.evaluate("JSON.stringify(OPX_DATA.WP.find(w=>w[0]==='Colt M4A1'))");pg.click('[data-k=iron]');pg.wait_for_timeout(300)
        ck(f'{nm}: panel names the factory sights','หอทรง A' in pg.inner_text('.ars-ir'));ck(f'{nm}: factory + five sets',pg.locator('.irs').count()==6)
        ck(f'{nm}: every control is at least 42 px high and inside the screen',pg.evaluate("[...document.querySelectorAll('.ars-ir button')].every(b=>{const r=b.getBoundingClientRect();return r.height>=42&&r.left>=0&&r.right<=innerWidth})"))
        tr=pg.evaluate("PCM.arsenal._state().gl.tris");pg.click('[data-is="ghw/rfw"]');pg.wait_for_timeout(900);ck(f'{nm}: choosing a set changes the model',pg.evaluate("PCM.arsenal._state().gl.tris")!=tr);ck(f'{nm}: and is saved',pg.evaluate("JSON.parse(localStorage.pcmGsIron)['ar|Colt M4A1']")=='ghw/rfw')
        for v in('side','rear','front'): pg.click(f'[data-iv={v}]');pg.wait_for_timeout(250)
        pg.click('[data-iv=ads]');pg.wait_for_function("PCM.arsenal._fp&&PCM.arsenal._fp()&&document.getElementById('pcmArs').dataset.m==='fp'",timeout=20000);pg.wait_for_timeout(1200);ck(f'{nm}: "real aim" opens the range already aiming',pg.locator('[data-f=ads][aria-pressed=true],[data-f=ads].on,.fp-b.on').count()>0 or 'true' in pg.evaluate("[...document.querySelectorAll('button')].filter(b=>b.textContent==='เล็งผ่านศูนย์').map(b=>b.className+b.getAttribute('aria-pressed')).join()"))
        ck(f'{nm}: weapon numbers are untouched',pg.evaluate("JSON.stringify(OPX_DATA.WP.find(w=>w[0]==='Colt M4A1'))")==st)
        pg.reload();op();go('ar|Colt M4A1');pg.click('[data-k=iron]');pg.wait_for_timeout(300);ck(f'{nm}: still chosen after reloading',pg.locator('.irs.on').get_attribute('data-is')=='ghw/rfw')
        ck(f'{nm}: both panels can be closed by their button and by ×',all([pg.click('[data-k=iron]') or not pg.is_visible('.ars-ir'),pg.click('[data-k=tune]') or pg.is_visible('.ars-tn'),pg.click('[data-k=tune]') or not pg.is_visible('.ars-tn'),pg.click('[data-k=tune]') or pg.click('.ars-tn .ars-x') or not pg.is_visible('.ars-tn'),pg.click('[data-k=iron]') or pg.click('.ars-ir .ars-x') or not pg.is_visible('.ars-ir')]));pg.click('[data-k=iron]');pg.screenshot(path=f'/tmp/gs/pn_{nm}.jpg',type='jpeg');pg.wait_for_timeout(200)
        go('ar|AK-47');ck(f'{nm}: a rifle with nowhere to mount others offers none',pg.locator('.irs').count()<=1,pg.inner_text('.ars-ir')[:80].replace('\n',' '))
        go('hg|Glock 17');ck(f'{nm}: pistol has its own sets',pg.locator('.irs').count()==6);ck(f'{nm}: no page errors',not E,E[:2]);c.close()
    b.close()
print(n,'checks',bad,'failed')
