"""Arsenal: navigation, database coverage, model loading, rotate/zoom (mouse, wheel, touch, pinch, keys), fallbacks, disposal, no cost at game start."""
from playwright.sync_api import sync_playwright
B='http://localhost:8797/index.html?v=ar';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x,flush=True)
ST="PCM.arsenal._state()";GL="PCM.arsenal._state().gl"
def go(b,w,h,t,init='',args=None,route=None):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,device_scale_factor=2 if t else 1);pg=c.new_page();pg.er=[];pg.rq=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:150]));pg.on('request',lambda r:pg.rq.append(r.url))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-22');"+init)
    if route: pg.route(*route)
    pg.goto(B);pg.wait_for_selector('#pcmHQ.ui',timeout=20000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.wait_for_timeout(600);return pg
def op(pg): pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click();0");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().open&&PCM.arsenal._state().cur",timeout=30000)
def model(pg): pg.wait_for_function("(g=>g&&g.tris>400&&!document.querySelector('.ars-m.on'))("+GL+")",timeout=30000)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=go(b,1366,768,False)
    ck('nothing of the Arsenal is downloaded at game start',not [u for u in pg.rq if '/arsenal/' in u])
    save=pg.evaluate("localStorage.getItem('g49ops')")
    op(pg);model(pg);s=pg.evaluate(ST)
    ck('HQ ARSENAL opens the page with a 3D model',s['open'] and s['cur']=='ar|AK-47',s['gl']['tris'])
    ck('every database weapon is listed',s['count']==pg.evaluate('OPX_DATA.WP.length-Object.keys(OPX_DATA.CV).length-Object.keys(OPX_DATA.FI).length'),s['count'])
    ck('no model files are requested: weapons are built on the device',not [u for u in pg.rq if '.glb' in u and '/arsenal/' in u])
    cv=pg.locator('.ars-gl canvas');bb=cv.bounding_box();cx,cy=bb['x']+bb['width']/2,bb['y']+bb['height']/2
    y0=pg.evaluate(GL)['yaw'];pg.mouse.move(cx,cy);pg.mouse.down();pg.mouse.move(cx+500,cy+40,steps=8);pg.mouse.up();y1=pg.evaluate(GL)['yaw'];ck('mouse drag rotates',abs(y1-y0)>2,round(y1-y0,2))
    tot=0
    for _ in range(3): pg.mouse.move(cx-250,cy);pg.mouse.down();pg.mouse.move(cx+250,cy,steps=6);pg.mouse.up()
    ck('full 360 degrees reachable',abs(pg.evaluate(GL)['yaw']-y0)>6.28)
    d0=pg.evaluate(GL)['dist'];pg.mouse.wheel(0,-600);pg.wait_for_timeout(200);d1=pg.evaluate(GL)['dist'];ck('wheel zooms in',d1<d0,(d0,round(d1,2)))
    pg.click('[data-k=reset]');pg.wait_for_timeout(200);ck('reset view',pg.evaluate(GL)['dist']==1)
    pg.click('[data-k=close]');ck('close-up',pg.evaluate(GL)['dist']<.6);pg.click('[data-k=tune]');pg.click('[data-k=light]');ck('lighting preset changes',pg.evaluate("document.querySelector('.ars-v').dataset.l")=='warm')
    pg.click('[data-k=tune]');pg.click('[data-k=auto]');pg.wait_for_timeout(5000);g=pg.evaluate(GL);d=g['draws'];pg.wait_for_timeout(1500);g2=pg.evaluate(GL);ck('no render loop when still and auto-rotate is off',not g2['looping'] and g2['draws']==d,(d,g2['draws']))
    pg.fill('.ars-q','famas');pg.wait_for_timeout(300);t=pg.evaluate("[...document.querySelectorAll('.ars-i b')].map(e=>e.textContent)");ck('search',len(t)>=3 and all('famas' in x.lower() for x in t),t)
    pg.fill('.ars-q','BP50');pg.wait_for_timeout(300);ck('search by original game name',pg.evaluate("document.querySelector('.ars-i b').textContent")=='FN F2000 Tactical')
    pg.fill('.ars-q','zzzz');pg.wait_for_timeout(300);ck('empty search explains itself',pg.evaluate("!!document.querySelector('.ars-none')"));pg.fill('.ars-q','');pg.wait_for_timeout(300)
    pg.click('[data-c=sg]');ck('category filter',pg.evaluate(ST)['count']==pg.evaluate("OPX_DATA.WP.filter(w=>w[2]=='sg'&&!OPX_DATA.CV['sg|'+w[0]]&&!OPX_DATA.FI['sg|'+w[0]]).length"));pg.click('[data-c=all]')
    seen=pg.evaluate("OPX_DATA.WP.filter((w,i)=>i%7===0&&!OPX_DATA.CV[w[2]+'|'+w[0]]&&!OPX_DATA.FI[w[2]+'|'+w[0]]).map(w=>w[2]+'|'+w[0])");G=[];fail=[]
    for i in seen:
        pg.evaluate("id=>{const b=[...document.querySelectorAll('.ars-i')].find(x=>x.dataset.w===id);b.click()}",i)
        try: pg.wait_for_function("(id=>PCM.arsenal._state().gl.weapon===id&&!document.querySelector('.ars-m.on')&&PCM.arsenal._state().gl.tris>150)",arg=i,timeout=15000)
        except Exception: fail.append(i)
        g=pg.evaluate("PCM.arsenal._view().draw(),"+GL);G.append((g['geometries'],g['textures']))
    ck('%d weapons picked from the list all draw'%len(seen),not fail,fail)
    pg.evaluate("id=>[...document.querySelectorAll('.ars-i')].find(x=>x.dataset.w===id).click()",'ar|AK-47');model(pg);pg.wait_for_function("PCM.arsenal._state().gl.weapon==='ar|AK-47'");pg.evaluate("PCM.arsenal._view().draw()");g=pg.evaluate(GL);ck('GPU memory returns to baseline after %d switches'%len(seen),g['geometries']<=s['gl']['geometries']+1 and g['textures']<=s['gl']['textures']+12,(s['gl']['geometries'],g['geometries'],'tex',s['gl']['textures'],g['textures'],'peak',max(x[0] for x in G)))
    pg.evaluate("""()=>{const B=[...document.querySelectorAll('.ars-i')];for(let i=0;i<40;i++)B[i*5].click()}""");pg.wait_for_timeout(2500);s=pg.evaluate(ST);ck('rapid clicking ends on the last weapon',s['cur']==pg.evaluate("[...document.querySelectorAll('.ars-i')][195].dataset.w"))
    mi='me|Katana';pg.evaluate("id=>[...document.querySelectorAll('.ars-i')].find(x=>x.dataset.w===id).click()",mi);pg.wait_for_timeout(400);ck('melee weapon: model and stats, no Gunsmith button',pg.evaluate("document.querySelector('.gs-go').offsetParent===null&&document.querySelectorAll('.al .ars-s').length>2"))
    pg.evaluate("document.querySelector('[data-c=eq]').click()");eq=pg.evaluate("[...document.querySelectorAll('.ars-i')].map(b=>b.dataset.w)");be=[]
    for i in eq:
        pg.evaluate("id=>[...document.querySelectorAll('.ars-i')].find(x=>x.dataset.w===id).click()",i);pg.wait_for_function("i=>PCM.arsenal._state().gl.weapon===i",arg=i);r=pg.evaluate("[PCM.arsenal._state().gl.tris,document.querySelector('.ars-n.al').innerText.length,getComputedStyle(document.querySelector('.gs-go')).display]")
        if r[0]<150 or r[1]<80 or r[2]!='none':be.append((i,r))
    ck('equipment: 38 items with a model and their numbers, no gun buttons',len(eq)==38 and not be,(len(eq),be));pg.evaluate("document.querySelector('[data-c=all]').click()");pg.evaluate("id=>[...document.querySelectorAll('.ars-i')].find(x=>x.dataset.w===id).click()",mi);pg.wait_for_timeout(300)
    pg.keyboard.press('ArrowDown');ck('arrow keys step the list',pg.evaluate(ST)['cur']!=mi)
    ck('save data untouched',pg.evaluate("localStorage.getItem('g49ops')")==save)
    pg.keyboard.press('Escape');pg.wait_for_timeout(900);ck('Esc returns to the main menu, viewer destroyed',pg.evaluate("PCM.hq.state().visible&&PCM.hq.state().view==='menu'&&!document.querySelector('.ars-gl')"))
    for _ in range(6): op(pg);pg.wait_for_timeout(500);pg.click('.al .ars-bk');pg.wait_for_timeout(900)
    op(pg);model(pg);ck('6 open/close cycles: still works, one canvas',pg.evaluate("document.querySelectorAll('.ars-gl canvas').length")==1)
    pg.click('.ars-ld');pg.wait_for_timeout(1200);ck('loadout button opens the existing editor',pg.evaluate("!!document.querySelector('.opx')&&!document.getElementById('pcmArs')"))
    for _ in range(5):
        if pg.evaluate("PCM.hq.state().visible"): break
        pg.evaluate("document.getElementById('arX').click()");pg.wait_for_timeout(700)
    ck('closing the editor returns to the main menu',pg.evaluate("PCM.hq.state().visible"));ck('no page errors',not pg.er,pg.er[:3]);pg.context.close()
    for nm,w,h in(('phone',390,844),('small',360,640),('landscape',844,390),('tablet',820,1180)):
        pg=go(b,w,h,True);op(pg);model(pg);pg.wait_for_timeout(600);r=pg.evaluate("""()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),t=q('.ars-top'),v=q('.ars-v');return{iw:innerWidth,top:t.top,tw:t.right,vh:v.height,vw:v.width,small:[...document.querySelectorAll('#pcmArs button')].filter(b=>b.getClientRects().length&&b.getBoundingClientRect().height<40).length,row:document.querySelector('.ars-i').getBoundingClientRect().height,px:document.querySelector('.ars-gl canvas').width}}""")
        ck(f'{nm} {w}x{h}: fits, header visible, targets >= 40px',r['iw']==w and r['top']>=0 and r['tw']<=w+1 and not r['small'] and r['vh']>=190,r)
        cd=pg.context.new_cdp_session(pg);bb=pg.locator('.ars-gl canvas').bounding_box();x,y=bb['x']+bb['width']/2,bb['y']+bb['height']/2;T=lambda k,P:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':P});a=pg.evaluate(GL)
        T('touchStart',[{'x':x-80,'y':y}]);[T('touchMove',[{'x':x-80+i*20,'y':y}]) for i in range(1,9)];T('touchEnd',[]);b2=pg.evaluate(GL)
        T('touchStart',[{'x':x-20,'y':y,'id':1},{'x':x+20,'y':y,'id':2}]);[T('touchMove',[{'x':x-20-i*10,'y':y,'id':1},{'x':x+20+i*10,'y':y,'id':2}]) for i in range(1,8)];T('touchEnd',[]);c=pg.evaluate(GL)
        ck(f'{nm}: touch drag rotates, pinch zooms, resolution capped',abs(b2['yaw']-a['yaw'])>.8 and c['dist']<b2['dist'] and c['pr']<=1.5,(round(b2['yaw']-a['yaw'],2),round(c['dist'],2),c['pr']));ck(f'{nm}: no page errors',not pg.er,pg.er[:2]);pg.context.close()
    pg=go(b,390,844,True,"const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t){return /webgl/.test(t)&&this.closest!==undefined&&window.__noGL?null:g.apply(this,arguments)};");pg.evaluate("window.__noGL=1;0");op(pg);pg.wait_for_timeout(2500);ck('no WebGL: message + data, no crash',pg.evaluate("document.querySelector('.ars-m.on b').textContent.includes('3D')&&document.querySelectorAll('.ars-i').length>300") and not pg.er,pg.er[:2]);pg.context.close()
    b.close()
print(n,'checks',bad,'failed')
