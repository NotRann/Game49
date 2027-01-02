"""Every way into the firing range, by real taps on an emulated phone and by mouse on a desktop window, and what happens when files or graphics fail. Emulated Chromium, software renderer: says nothing about a real iPhone. range_entry_test.py [http://localhost:8798]"""
import sys
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:500],flush=True)
IN="PCM.range&&PCM.range._G()&&document.getElementById('pcmPG').dataset.touch"
ON="(()=>{const r=document.getElementById('pcmPG'),e=document.elementFromPoint(innerWidth/2,innerHeight/2);return !!r&&r.contains(e)})()"
NOGL="(()=>{const g=HTMLCanvasElement.prototype.getContext;window.__no=%d;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)&&!this.__k&&window.__no-->0?null:(/webgl/.test(t)&&(this.__k=1),g.call(this,t,...a))}})()"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w,h,t):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.set_default_timeout(45000);pg.c=c;pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');Element.prototype.requestPointerLock=()=>Promise.resolve()");pg.goto(U);pg.evaluate('void(window.PCM&&PCM.late&&PCM.late.ready)');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.tp=lambda s:(pg.tap(s) if t else pg.click(s));return pg
    def ars(pg):pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().gl");pg.wait_for_timeout(600)
    for w,h,t in((844,390,True),(390,844,True),(1200,700,False)):
        pg=go(w,h,t);pg.tp('#pcmHQ [data-x=range]');pg.wait_for_function(IN);pg.wait_for_timeout(300);t0=pg.evaluate('performance.now()');pg.wait_for_function(ON,timeout=15000);print('   visible after',round(pg.evaluate('performance.now()')-t0),'ms');a=pg.evaluate(ON);pg.tp('#pcmPG [data-a=exit]');pg.wait_for_function("!document.getElementById('pcmPG')");pg.wait_for_timeout(1200);z=pg.evaluate("document.getElementById('pcmHQ').getClientRects().length>0&&getComputedStyle(document.getElementById('pcmHQ')).visibility!=='hidden'");ck(f'{w}x{h}: main menu to the range and back to the main menu',a and z and not pg.er,(a,z,pg.er));pg.c.close()
        pg=go(w,h,t);ars(pg);pg.tp('.ars-c [data-k=pg]');pg.wait_for_function(IN);pg.wait_for_timeout(300);t0=pg.evaluate('performance.now()');pg.wait_for_function(ON,timeout=15000);print('   visible after',round(pg.evaluate('performance.now()')-t0),'ms');a=pg.evaluate(ON);pg.tp('#pcmPG [data-a=exit]');pg.wait_for_selector('#pcmArs');ck(f'{w}x{h}: Arsenal to the range and back to the Arsenal',a and not pg.er,(a,pg.er));pg.c.close()
    pg=go(844,390,True);pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("document.querySelector('#pcmAF [data-a=pg]').click()");pg.wait_for_function(IN);pg.wait_for_timeout(300);t0=pg.evaluate('performance.now()');pg.wait_for_function(ON,timeout=15000);print('   visible after',round(pg.evaluate('performance.now()')-t0),'ms');a=pg.evaluate(ON);pg.tp('#pcmPG [data-a=exit]');pg.wait_for_function("!document.getElementById('pcmPG')&&document.getElementById('pcmAF').style.visibility===''");ck('Arena menu to the range and back',a and pg.evaluate("!!document.querySelector('.af-go')") and not pg.er,(a,pg.er));pg.c.close()
    # failures
    pg=go(844,390,True);ars(pg);k=[0]
    def once(r):
        k[0]+=1;r.abort() if k[0]<2 else r.continue_()
    pg.c.route('**/proving.js*',once);pg.tp('.ars-c [data-k=pg]');pg.wait_for_function(IN);ck('a download that fails once is tried again by itself',k[0]>=2,k);pg.c.close()
    pg=go(844,390,True);ars(pg);pg.c.route('**/proving.js*',lambda r:r.abort());pg.tp('.ars-c [data-k=pg]');pg.wait_for_timeout(2600);ck('no connection: says so instead of doing nothing','โหลดศูนย์ทดสอบไม่สำเร็จ' in pg.inner_text('#pcmArs'));pg.c.close()
    pg=go(844,390,True);ars(pg);pg.evaluate(NOGL%1);pg.tp('.ars-c [data-k=pg]');pg.wait_for_function(IN);ck('graphics refused once: opened on the next try',True);pg.c.close()
    pg=go(844,390,True);ars(pg);pg.evaluate(NOGL%99);pg.tp('.ars-c [data-k=pg]');pg.wait_for_selector('.pg-re');x=pg.inner_text('.pg-ms');pg.evaluate("window.__no=0");pg.tp('.pg-re');pg.wait_for_function(IN);ck('graphics refused: reason and a retry button that works','กราฟิก' in x,x[:80]);pg.c.close()
    b.close()
print('exit',int(bad>0),'pass',n-bad,'fail',bad)
