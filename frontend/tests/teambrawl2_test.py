"""Team Brawl 2.0: entry, character screen, HUD, camera, modes, controls, results, and proof that the fight itself is unchanged. Emulated Chromium only."""
import sys
from playwright.sync_api import sync_playwright
n=bad=0
def ck(name,ok,info=''):
    global n,bad;n+=1;bad+=not ok;print(('PASS ' if ok else 'FAIL ')+name,'' if ok and not isinstance(info,(dict,str)) else info,flush=True)
INIT="localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('g49vsOff','1');"
def boot(b,w,h,t=False,d=1,ls='',block=False):
    c=b.new_context(viewport={'width':w,'height':h},is_mobile=t,has_touch=t,device_scale_factor=d);pg=c.new_page();pg.W=[];pg.on('pageerror',lambda e:pg.W.append(str(e)[:250]));pg.on('console',lambda m:pg.W.append(m.text[:200]) if m.type=='warning' and ('tb2' in m.text or 'manual' in m.text) else None)
    if block:pg.route('**/teambrawl2.js*',lambda r:r.abort())
    pg.add_init_script(INIT+ls);pg.goto('http://localhost:8797/index.html?v=tb');pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_function("!!window.BAREN&&document.readyState==='complete'",timeout=60000);pg.wait_for_timeout(3000)
    pg.evaluate("document.getElementById('pcmHQ')&&document.getElementById('pcmHQ').remove();arena.hidden=false;document.body.style.overflow='hidden';0");return pg
START="""([ids,o])=>{const s=[4,50,20,70,33,61];V27.tb(ids.length/2);brFight(ids,o);document.querySelectorAll('.v27vs').forEach(e=>e.remove());BR.hold=0;return !!BR.tb2}"""
I6=[4,50,20,70,33,61];I4=[4,50,20,70]
GEO="""()=>{const r=e=>{const q=e.getBoundingClientRect();return[q.left,q.top,q.right,q.bottom]},vis=e=>e&&e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden'&&e.getBoundingClientRect().width>0,A=[...document.querySelectorAll('.t2-top,.t2-team,.br-stage,.tb2>.br-bar,.tb2>.xm-pn,.man-dock.touch .man-b:not(.hide),.man-joy')].filter(vis),o=[];
 for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){if(A[i].contains(A[j])||A[j].contains(A[i])||BR.man&&A[i].matches('.t2-top')&&A[j].matches('.br-bar'))continue;const a=r(A[i]),b=r(A[j]),w=Math.min(a[2],b[2])-Math.max(a[0],b[0]),h=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(w>2&&h>2)o.push([A[i].className,A[j].className,Math.round(w),Math.round(h)])}
 const c=BR.cv.getBoundingClientRect(),off=A.filter(e=>{const q=r(e);return q[0]<-1||q[2]>innerWidth+1||q[3]>innerHeight+1||q[1]<0}).map(e=>e.className+' '+r(e).map(Math.round));
 const tap=[...document.querySelectorAll('.t2-hit,.t2-md,.tb2>.br-bar>button,.xm-ord button,.man-b:not(.hide)')].filter(vis).map(e=>{const q=e.getBoundingClientRect();return[e.className,Math.round(q.width),Math.round(q.height)]}).filter(q=>Math.min(q[1],q[2])<34);
 return{over:o,off,tap,canvas:Math.round(c.width),r:Math.round(30/BR.arView.w*c.width*10)/10,sx:document.getElementById('arBody').scrollWidth-innerWidth}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    # ---- the fight is the same with and without this layer
    SIM="""([ids,map,seed])=>{V27.tb(ids.length/2);BR_MAP=map;brFight(ids,{map,seed});const B=BR;B.hold=0;B.dead=1;const od=brDraw;let t=0;brWith(B.rng,()=>{while(!B.over&&t++<120*150)brStep(1/120)});const o=JSON.stringify([B.time.toFixed(4),B.over&&B.over.w,B.f.map(f=>[f.x.toFixed(3),f.y.toFixed(3),Math.round(f.hp),Math.round(f.dealt||0),+(f.ult||0).toFixed(2),+(f.abT||0).toFixed(3)])]);BR=null;return o}"""
    A=boot(b,1100,800);Z=boot(b,1100,800,block=True);same=0;tot=0;dif=[]
    for k in range(10):
        ids=[(k*17+j*23+3)%95 for j in range(6 if k%2 else 4)]
        if len(set(ids))<len(ids):continue
        m=['classic','storm','subway','rail','quarry','ward','clock','farm','old_town','laser'][k];tot+=1;x,y=A.evaluate(SIM,[ids,m,k+11]),Z.evaluate(SIM,[ids,m,k+11]);same+=x==y
        if x!=y:dif.append((m,x[:160],y[:160]))
    ck(f'{tot} seeded matches end exactly the same with and without the new layer',same==tot,dif[:2]);ck('no page errors in both',not A.W and not Z.W,[A.W[:2],Z.W[:2]]);Z.context.close()
    # ---- every fighter gets a card that works
    r=A.evaluate("""()=>{const bad=[];let n=0;for(let i=0;i<RGP.length;i+=4){const ids=[0,1,2,3].map(j=>(i+j)%RGP.length);try{V27.tb(2);brFight(ids,{map:'classic',seed:i+1});const B=BR;document.querySelectorAll('.v27vs').forEach(e=>e.remove());B.hold=0;B.dead=1;brWith(B.rng,()=>{for(let k=0;k<360;k++)if(!B.over)brStep(1/120)});brDraw();brHud();if(!B.t2||B.t2err||B.arErr)bad.push([i,B.t2err||B.arErr||'no hud']);document.querySelectorAll('.t2-c').forEach(c=>{n++;const t=c.querySelector('.t2-in b').textContent;if(!t||!c.querySelector('small').textContent)bad.push([i,'empty card'])})}catch(e){bad.push([i,e.message.slice(0,90)])}}BR=null;return[n,bad]}""");ck(f'{r[0]} fighter cards built and drawn, one for every fighter and form',not r[1],r[1][:5])
    # ---- character screen
    A.add_style_tag(content='.v27rv,#bpXP{display:none!important}');A.evaluate("BR=null;V27.tb(3);0");A.wait_for_timeout(500);t=A.inner_text('.t2p');ck('character screen says everyone fights at once, only 2v2 and 3v3','พร้อมกัน' in t and 'ผลัดกัน' not in t and '1v1' not in t,'')
    for k in range(6):A.locator('.t2p .csel-g [data-v^="f:"]').nth(k*2).click();A.wait_for_timeout(150)
    ck('six taps fill both teams',A.locator('.t2s.in').count()==6 and A.locator('.t2p .cs-go').is_enabled(),A.locator('.t2s.in').count());A.locator('.t2s.in .t2x').first.click();A.wait_for_timeout(200);ck('a slot can be emptied',A.locator('.t2s.in').count()==5)
    A.evaluate("menu();0");ck('leaving to the menu ends Team Brawl mode',A.evaluate("TB2.on===0"));A.evaluate("BR_N=3;brPick();0");A.wait_for_timeout(300);ck('ordinary Brawl keeps its own character screen',A.locator('.t2p').count()==0 and A.locator('.cs-ring').count()==1)
    ck('no page errors on the character screen',not A.W,A.W[:2]);A.context.close()
    # ---- screens
    V=[('desktop',1280,800,0,1),('laptop small',1024,640,0,1),('wide',1920,1080,0,1),('tablet',820,1180,1,2),('phone',390,844,1,3),('phone small',360,640,1,2),('phone large',430,932,1,3),('phone sideways',844,390,1,3),('small sideways',667,375,1,2)]
    for nm,w,h,t,d in V:
        for cmd in(0,1):
            pg=boot(b,w,h,bool(t),d,f"localStorage.setItem('brCmd','{cmd}');localStorage.setItem('brStk','{cmd}');localStorage.setItem('brMode','dom');")
            pg.evaluate("ids=>{V27.tb(3);BR_MAP='storm';BRM.setMode('dom');BRM.start(ids);document.querySelectorAll('.v27vs').forEach(e=>e.remove());BR.hold=0}",I6);pg.wait_for_timeout(2600);g=pg.evaluate(GEO);need=300 if w>=900 or w==820 else 210
            ck(f"{nm} {w}×{h}{' with orders' if cmd else ''}: nothing overlaps or leaves the screen, fighters at least 13 px",not g['over'] and not g['off'] and g['r']>=13 and g['sx']<=0 and g['canvas']>=(need if not cmd else 170) and not g['tap'] and not pg.W,str({k:v for k,v in g.items() if v})+str(pg.W[:2]))
            pg.screenshot(path=f"/tmp/t2_{nm.replace(' ','_')}_{cmd}.png")
            if nm=='phone' and cmd==1:
                # ---- interaction on the phone
                pg.evaluate("BR.f.forEach(f=>{f.hp=f.mx=9000});0")
                pg.locator('.t2-c.s0 .t2-hit').nth(1).tap();pg.wait_for_timeout(1500);ck('tapping your fighter: the camera follows',pg.evaluate("BR.tbF===BR.f[1]&&Math.abs(BR.arView.x+BR.arView.w/2-Math.max(BR.arView.w/2,Math.min(BR_W-BR.arView.w/2,BR.f[1].x)))<BR.arView.w*.35&&!document.querySelector('.t2-cm').hidden"))
                pg.locator('.t2-cm').tap();ck('back to the team view',pg.evaluate("BR.tbF==null"))
                pg.locator('.t2-c.s1 .t2-hit').nth(0).tap();pg.wait_for_timeout(200);ck('tapping an opponent: the team focuses on them',pg.evaluate("!!BR.focus&&BR.focus[0].o===BR.f[3]"))
                pg.locator('[data-t=rally]').tap();bx=pg.locator('#brC').bounding_box();pg.touchscreen.tap(bx['x']+bx['width']*.5,bx['y']+bx['height']*.6);ck('rally: the tapped spot is the right place in the arena',pg.evaluate("(()=>{const r=BR.rally&&BR.rally[0],v=BR.arView;return !!r&&Math.abs(r.x-(v.x+v.w*.5))<40&&Math.abs(r.y-(v.y+v.w*.6))<40})()"))
                pg.evaluate("BR.paused=true;BR.f[0].ult=100;BR.f[0].ulTest=BR.f[0].ulN||0;brHud();0");ck('ultimate shows ready',pg.evaluate("document.querySelector('[data-ul=\"0\"]').classList.contains('rd')"));pg.evaluate("BR.paused=false;BR.f[0].ult=100;brHud();0");pg.locator('[data-ul="0"]').tap();pg.wait_for_timeout(500);ck('tapping a ready ultimate uses it',pg.evaluate("BR.f[0].ult<60||(BR.f[0].ulN||0)>BR.f[0].ulTest"))
                ck('scoreboard opens during the match and closes',(pg.locator('.t2-md').tap(),pg.locator('.t2-sb table').count()==2)[1] and (pg.locator('.t2-md').tap(),not pg.locator('.t2-sb').is_visible())[1])
                pg.set_viewport_size({'width':844,'height':390});pg.wait_for_timeout(700);g=pg.evaluate(GEO);ck('turning the phone during a match',not g['over'] and not g['off'],str(g))
            pg.context.close()
    # ---- steering by hand
    for nm,w,h,left in(('phone',390,844,0),('phone small',360,640,1),('phone sideways',844,390,0)):
        pg=boot(b,w,h,True,2,"localStorage.setItem('g49man','1');localStorage.setItem('g49manc',JSON.stringify({ctl:'touch',lefty:%d}));"%left);pg.evaluate(START,[I6,{'map':'storm','seed':5}]);pg.evaluate("BR.f.forEach(f=>{f.hp=f.mx=9000});0");pg.wait_for_timeout(2300);g=pg.evaluate(GEO);ck(f"steering, {nm}{' left-handed' if left else ''}: pads do not cover the picture",not [q for q in g['over'] if 'stage' in q[0] or 'stage' in q[1]] and not g['off'],str(g));pg.screenshot(path=f"/tmp/t2_man_{nm.replace(' ','_')}.png")
        if nm=='phone':
            cd=pg.context.new_cdp_session(pg);j=pg.locator('#manJoy').bounding_box();jx,jy=j['x']+j['width']/2,j['y']+j['height']/2;ab=pg.locator('.man-b[data-a=ab]').bounding_box();T=lambda ty,pts:cd.send('Input.dispatchTouchEvent',{'type':ty,'touchPoints':pts})
            T('touchStart',[{'x':jx,'y':jy,'id':1}]);T('touchMove',[{'x':jx+50,'y':jy,'id':1}]);a=pg.evaluate("BR.mIn.x");pg.evaluate("BR.mSel.abT=0;BR.mIn.ab=0;0");T('touchStart',[{'x':jx+50,'y':jy,'id':1},{'x':ab['x']+30,'y':ab['y']+30,'id':2}]);q=pg.evaluate("[BR.mIn.x,BR.mIn.ab>0||BR.mSel.abT>0]");T('touchCancel',[]);pg.wait_for_timeout(100);z=pg.evaluate("[BR.mIn.x,BR.mIn.y]");ck('two thumbs at once work, and a lost touch lets go',a>.8 and q[0]>.8 and q[1] and z==[0,0],str([a,q,z]))
        ck(f'steering {nm}: no page errors',not pg.W,pg.W[:2]);pg.context.close()
    # ---- all modes start, show a goal, and reach a result
    pg=boot(b,390,844,True,2,"localStorage.setItem('brCmd','0');")
    r=pg.evaluate("""async ids=>{const o={};for(const M of BRM.MODES){const k=M.k,n=M.sz.includes(3)?3:2;try{V27.tb(n);BR_MAP='classic';BRM.setMode(k);BRM.start(n===3?ids:ids.slice(0,4));document.querySelectorAll('.v27vs').forEach(e=>e.remove());let B=BR;B.hold=0;if(!B.tb2){o[k]='not tb2';continue}await new Promise(r=>setTimeout(r,350));const gl=document.querySelector('.t2-nt').textContent,sc=document.querySelector('.t2-md').innerText.replace(/\\s+/g,' ');B.dead=0;let i=0;brWith(B.rng,()=>{while(!B.over&&i++<120*600)brStep(1/120)});brDraw();brHud();if(!B.over){o[k]='no end';continue}B.over.t=1.8;await new Promise(r=>setTimeout(r,350));const e=document.querySelector('.t2-end');o[k]=e?{gl,sc,h:e.querySelector('h2').textContent,p:e.querySelector('header p').textContent,rows:e.querySelectorAll('tbody tr').length,btn:[...e.querySelectorAll('.t2-bt button')].filter(b=>b.offsetParent).length,ok:(B.over.w===0)===(e.classList.contains('t2-w')),err:B.t2err||''}:'no result screen'}catch(x){o[k]=x.message}finally{if(BR)BR.dead=1;BR=null;document.querySelectorAll('.v27rv').forEach(e=>e.remove())}}return o}""",I6)
    bad_=[(k,v) for k,v in r.items() if not isinstance(v,dict) or v['err'] or not v['ok'] or v['btn']<1 or not v['gl']]
    for k,v in r.items():print('   ',k,v)
    ck('all 12 modes: goal shown, match ends, result matches the winner',not bad_,bad_);ck('modes: no page errors',not pg.W,pg.W[:3])
    # ---- result buttons, knock-out bookkeeping, unlock popup waits
    pg.context.close();pg=boot(b,390,844,True,2);pg.evaluate(START,[I6,{'map':'classic','seed':3}]);pg.evaluate("""()=>{const B=BR;let i=0;brWith(B.rng,()=>{while(!B.over&&i++<120*600){brStep(1/120);if(i%9===0)brHud()}});brHud();B.over.t=1.8}""");pg.wait_for_timeout(900)
    r=pg.evaluate("(()=>{const B=BR,ko=B.f.reduce((a,f)=>a+(f.t2k||0),0),d=B.f.filter(f=>f.hp<=0).length;return[ko,d,!!document.querySelector('.t2-end')]})()");ck('knock-outs on the scoreboard match fighters down',r[2] and 0<r[0]<=r[1]+1,str(r));pg.evaluate("V27.reveal(RGP[8].name);0");pg.wait_for_timeout(700);ck('an unlock popup waits behind the results',pg.evaluate("(()=>{const e=document.querySelector('.v27rv');return !!e&&getComputedStyle(e).display==='none'&&!document.querySelector('.t2-gift').hidden})()"));pg.screenshot(path='/tmp/t2_result.png')
    pg.evaluate("document.querySelectorAll('.v27rv').forEach(e=>e.remove());0");pg.locator('.t2-bt #brRe').tap();pg.wait_for_timeout(600);ck('rematch starts a new Team Brawl',pg.evaluate("!!BR&&BR.tb2===1&&!BR.over&&!document.body.classList.contains('t2-rs')"))
    pg.evaluate("BR.dead=1;BR=null;menu();0");pg.wait_for_timeout(700);ck('leaving restores the page',pg.evaluate("!document.body.classList.contains('t2-on')"));pg.context.close()
    # ---- load
    pg=boot(b,390,844,True,2);pg.evaluate(START,[I6,{'map':'subway','seed':3}]);r=pg.evaluate("""()=>{const B=BR;B.f.forEach(f=>{f.hp=f.mx=1e5});B.dead=1;let s=0,d=0,h=0,m=0;for(let i=0;i<300;i++){let t=performance.now();brWith(B.rng,()=>{brStep(1/120);brStep(1/120)});let u=performance.now();s+=u-t;brDraw();t=performance.now();d+=t-u;m=Math.max(m,t-u);if(i%5===0){brHud();h+=performance.now()-t}}return{rules:+(s/300).toFixed(2),draw:+(d/300).toFixed(2),worst:+m.toFixed(1),hud:+(h/60).toFixed(2)}}""");ck('busy 3v3 here (software drawing): rules + picture + HUD under 16 ms on average',r['rules']+r['draw']+r['hud']<16,str(r));pg.context.close();b.close()
print(n,'checks',bad,'failed')
