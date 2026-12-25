"""Main menu: the hub has its own picture while no button is chosen; every section has another one, they fade into each other, leaving the buttons goes back, upright phones get a narrower cut, and without pictures the hub keeps its own.
Run: python3 frontend/tests/hub_backgrounds_test.py http://localhost:8798"""
import sys,re
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797');n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else x)
K=['play','operators','arsenal','progress','settings'];ON="()=>[...document.querySelectorAll('.hq-b.on')].map(e=>e.dataset.b+'|'+(e.firstChild.style.backgroundImage.match(/hub\\/(\\w+)\\.jpg/)||[])[1])"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    def go(w,h,m=False,block=None,q=''):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=m,is_mobile=m,service_workers='block');pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.rq=[];pg.on('request',lambda r:'img/hub/' in r.url and pg.rq.append(r.url.split('/')[-1]))
        if block:pg.route('**/img/hub/**',lambda r:r.abort())
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')");pg.goto(U+'/index.html?v=hb'+q);pg.wait_for_selector('#pcmHQ.ui',timeout=30000);pg.wait_for_timeout(900);return pg
    ST="()=>!!document.querySelector('#hmIntro canvas')||!!document.querySelector('#hmIntro').style.backgroundImage"
    pg=go(1440,810);pg.wait_for_timeout(700);ck('nothing chosen: the hub shows its own picture, two others are fetched ahead',pg.evaluate(ON)==[] and pg.evaluate(ST) and sorted(set(pg.rq))==['operators.jpg?v=1','play.jpg?v=1'],(pg.evaluate(ON),pg.rq));pg.screenshot(path='/tmp/hub_d_home.png')
    r=[]
    for k in K:
        pg.hover(f'.hq-n[data-k={k}]');pg.wait_for_timeout(350);r.append(pg.evaluate(ON)==[f'{k}|{k}'] and pg.evaluate("document.querySelector('.hq-n.on').dataset.k")==k)
        pg.wait_for_timeout(700);pg.screenshot(path=f'/tmp/hub_d_{k}.png')
    ck('all five: the picture belongs to the chosen section',all(r),r)
    pg.mouse.move(900,700);pg.wait_for_timeout(1200);ck('the mouse leaves the buttons: back to the picture of the hub, the marked button stays',pg.evaluate(ON)==[] and pg.evaluate("document.querySelector('.hq-n.on').dataset.k")=='settings',pg.evaluate(ON))
    pg.keyboard.press('ArrowUp');pg.wait_for_timeout(900);ck('with the arrow keys the picture comes too',pg.evaluate(ON)==['progress|progress'],pg.evaluate(ON))
    box=pg.evaluate("JSON.stringify([...document.querySelectorAll('.hq-n')].map(e=>{const q=e.getBoundingClientRect();return [q.top,q.height]}))")
    for i in range(40):pg.evaluate("k=>document.querySelector(`.hq-n[data-k=${k}]`).dispatchEvent(new MouseEvent('mouseenter'))",K[(i*3)%5])
    pg.wait_for_timeout(900);ck('forty quick changes: one picture stays, the one of the last section; nothing is fetched twice, the menu does not move',pg.evaluate(ON)==['play|play' if (39*3)%5==0 else f'{K[(39*3)%5]}|{K[(39*3)%5]}'] and len(pg.rq)==len(set(pg.rq))==5 and box==pg.evaluate("JSON.stringify([...document.querySelectorAll('.hq-n')].map(e=>{const q=e.getBoundingClientRect();return [q.top,q.height]}))"),(pg.evaluate(ON),pg.rq))
    s=pg.evaluate("""async()=>{const o=[];document.querySelector('.hq-n[data-k=play]').dispatchEvent(new MouseEvent('mouseenter'));await new Promise(r=>setTimeout(r,1000));document.querySelector('.hq-n[data-k=settings]').dispatchEvent(new MouseEvent('mouseenter'));for(let i=0;i<9;i++){await new Promise(r=>setTimeout(r,90));o.push([...document.querySelectorAll('.hq-b')].reduce((a,e)=>a+ +getComputedStyle(e).opacity,0))}return o}""");ck('while one fades into the other the screen never goes dark',min(s)>.85,s)
    pg.reload();pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(900);ck('after a refresh the section is still marked, the hub has its own picture',pg.evaluate(ON)==[] and pg.evaluate("document.querySelector('.hq-n.on').dataset.k")=='settings',pg.evaluate(ON))
    pg.evaluate("document.querySelector('.hq-n[data-k=play]').click();0");pg.wait_for_timeout(1000);ck('PLAY still opens the choice of modes, over its own picture',pg.evaluate("document.querySelectorAll('.hq-play .pc').length")>=3 and pg.evaluate(ON)==['play|play']);pg.keyboard.press('Escape');pg.wait_for_timeout(1000);ck('and closing it goes back to the picture of the hub',pg.evaluate(ON)==[],pg.evaluate(ON))
    pg.evaluate("document.querySelector('.hq-n[data-k=settings]').click();0");pg.wait_for_timeout(1500);ck('SETTINGS still opens the settings',pg.evaluate("!!document.getElementById('g49set')"));ck('no errors',not pg.er,pg.er)
    pg=go(390,844,True);r=[];ck('phone: the picture of the hub until something is touched',pg.evaluate(ON)==[] and pg.evaluate(ST))
    for k in K:
        pg.evaluate("k=>document.querySelector(`.hq-n[data-k=${k}]`).focus()",k);pg.wait_for_timeout(1100);r.append(pg.evaluate(ON));pg.screenshot(path=f'/tmp/hub_v_{k}.png')
    ck('upright phone: the narrow cut of each picture',r==[[f'{k}|{k}_m'] for k in K] and not pg.er,(r,pg.er))
    pg.set_viewport_size({'width':844,'height':390});pg.wait_for_timeout(900);ck('turned on its side: the wide picture',pg.evaluate(ON)==['settings|settings'],pg.evaluate(ON));pg.screenshot(path='/tmp/hub_m.png')
    pg=go(1200,700,block=True);ck('no picture can be loaded: the hub keeps its own, no error',pg.hover('.hq-n[data-k=arsenal]') is None and pg.wait_for_timeout(700) is None and pg.evaluate(ON)==[] and pg.evaluate("(!!document.querySelector('#hmIntro canvas')||!!document.querySelector('#hmIntro').style.backgroundImage)") and not pg.er,pg.er)
print(f'{n} checks {bad} failed');sys.exit(bad>0)
