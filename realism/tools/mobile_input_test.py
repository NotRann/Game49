"""Touch input of the Phaser runtime, end to end: real menu -> launcher -> iframe -> Phaser -> simulation. Real multi-touch events via CDP.
Emulated Chromium only. This is NOT a physical-device test."""
from playwright.sync_api import sync_playwright
import sys,math
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x if x!='' else '',flush=True)
G='RLM_SIM.G';ST="(()=>{const T=RLM_SIM.TOUCH,p=RLM_SIM.G.p;return{x:p.x,y:p.y,ang:p.ang,shots:p.shots,cur:p.cur,rl:p.rl,mx:T.mx,my:T.my,fire:T.fire,drag:T.drag,ax:T.ax,ay:T.ay,sx:T.sx,sy:T.sy,sf:T.sf,c:[...__rlmTouch.claims.values()].map(c=>c.k)}})()"
class F:                                              # fingers
    def __init__(s,pg): s.cd=pg.context.new_cdp_session(pg);s.p={};s.pg=pg
    def _s(s,k): s.cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':a,'y':b,'id':i} for i,(a,b) in s.p.items()]})
    def dn(s,i,x,y): s.p[i]=(x,y);s._s('touchStart')
    def mv(s,i,x,y,st=4):
        a,b=s.p[i]
        for k in range(1,st+1): s.p[i]=(a+(x-a)*k/st,b+(y-b)*k/st);s._s('touchMove')
    def up(s,i):                                       # Chromium lifts exactly the points listed in touchEnd; the others stay down
        q=s.p.pop(i,None)
        if q: s.cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[{'x':q[0],'y':q[1],'id':i}]})
    def cancel(s): s.p={};s._s('touchCancel')
def ctx(b,w,h,desk=False,init=''):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=not desk,is_mobile=not desk,device_scale_factor=1);pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:160]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-22');localStorage.setItem('patchSeen','3.1');localStorage.setItem('rlmRuntime','phaser');"+init);return pg
def launch(pg,q='',mode='tdm',n='n:2',rt='__rlmTouch'):
    pg.goto('http://localhost:8797/index.html?v=mi'+q);pg.wait_for_selector('#pcmHQ.ui',timeout=25000);pg.wait_for_timeout(400);pg.evaluate("PCM.launcher.launch('realism','qm');0");pg.wait_for_selector('#oph .o-maps')
    for v in ('m:'+mode,n,'mp:yard','go'): pg.evaluate("v=>{const e=document.querySelector(`#oph [data-v=\"${v}\"]`);e&&e.click()}",v);pg.wait_for_timeout(150)
    pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#arena [data-v=rnd]').click();0");pg.wait_for_timeout(800)
    for _ in range(6):
        if pg.query_selector('#rlm-fr'): break
        pg.evaluate("(()=>{const b=[...document.querySelectorAll('#arena button')].filter(b=>b.offsetParent&&!b.disabled).find(b=>/ต่อไป/.test(b.textContent));b&&b.click()})()");pg.wait_for_timeout(500)
    f=pg.wait_for_selector('#rlm-fr').content_frame();f.wait_for_function("window."+rt+"&&document.getElementById('sPk').classList.contains('on')",timeout=30000);f.evaluate("document.getElementById('bGo').click()");pg.wait_for_timeout(500)
    f.evaluate("(()=>{if(!window.RLM_SIM)return;const G=RLM_SIM.G;setInterval(()=>{for(const a of G.acts){a.inv=1;a.hp=a.mhp;if(!a.isP){a.x=1900;a.y=1180;a.vx=a.vy=0}}},16);G.p.x=1000;G.p.y=640;G.crates.length=0;RLM_SIM.opt.assist=0;RLM_SIM.opt.auto=0})()");return f
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=ctx(b,844,390);f=launch(pg);s=lambda:f.evaluate(ST);T=F(pg);L=f.evaluate("(()=>{const l=__rlmTouch.layout();return{b:l.btn,h:l.home}})()");B=L['b'];w=pg.wait_for_timeout
    ck('no URL flag needed: launcher opens Phaser with touch on',f.evaluate("RLM_SIM.touch&&document.body.classList.contains('ptouch')&&__rlmTouch.scene.isActive()"),f.url.split('/')[-1])
    ck('nothing covers the controls',f.evaluate("Object.values(__rlmTouch.layout().btn).every(b=>document.elementFromPoint(b.x,b.y)===document.querySelector('#phaser canvas'))") and pg.evaluate("[[60,330],[790,350],[422,200],[830,380]].every(p=>document.elementFromPoint(...p).id==='rlm-fr')"))
    for nm,dx,dy in (('right',1,0),('left',-1,0),('up',0,-1),('down',0,1),('up-right',.7,-.7),('down-left',-.7,.7),('down-right',.7,.7),('up-left',-.7,-.7)):
        f.evaluate("(()=>{const p=RLM_SIM.G.p;const q=__rlm.freeSpot(1000,760);p.x=q[0];p.y=q[1]})()");a=s();T.dn(1,150,270);T.mv(1,150+dx*70,270+dy*70);w(450);m=s();T.up(1);w(120);e=s();vx,vy=m['x']-a['x'],m['y']-a['y'];l=math.hypot(vx,vy);ck(f'move {nm}: simulation moves that way, stops on release',l>8 and (vx*dx+vy*dy)/l/math.hypot(dx,dy)>.8 and abs(m['sx']-m['mx'])<.02 and e['mx']==0 and e['sx']==0 and not e['c'],(round(vx),round(vy)))
    T.dn(1,150,270);T.mv(1,178,270);w(200);half=s()['mx'];T.up(1);ck('partial push gives partial speed',.35<half<.7,round(half,2))
    for nm,dx,dy in (('left',-1,0),('up',0,-1),('down-left',-.7,.7)):
        z=(560,200);T.dn(2,*z);T.mv(2,z[0]+dx*45,z[1]+dy*45);w(250);m=s();T.up(2);d=abs((m['ang']-math.atan2(dy,dx)+math.pi)%(2*math.pi)-math.pi);ck(f'aim drag {nm}: player faces it, no shot fired',d<.12 and m['fire']==0 and m['c']==['aim'],round(d,3))
    a=s();T.dn(1,150,270);T.mv(1,215,270);T.dn(2,560,200);T.mv(2,560,150);T.dn(3,B['fire']['x'],B['fire']['y']);w(700);m=s();ck('three fingers: move + aim + fire together',m['sx']>.9 and m['shots']>a['shots'] and m['sf']==1 and m['drag']==1 and m['ay']<-.9 and sorted(m['c'])==['aim','fire','stick'],(round(m['sx'],2),m['shots']-a['shots']))
    T.up(3);w(150);m=s();ck('lifting fire keeps move and aim',m['fire']==0 and m['sf']==0 and m['mx']>.9 and m['drag']==1);T.up(2);w(80);ck('lifting aim keeps move',s()['mx']>.9 and s()['drag']==0)
    f.evaluate("(()=>{const g=RLM_SIM.gun(RLM_SIM.G.p);g.mag=1;g.res=60;RLM_SIM.G.p.rl=0})()");T.dn(4,B['reload']['x'],B['reload']['y']);w(150);m=s();T.up(4);ck('reload while moving',m['rl']>0 and m['mx']>.9);w(100)
    c0=s()['cur'];T.dn(4,B['swap']['x'],B['swap']['y']);T.up(4);w(150);m=s();ck('weapon switch while moving, exactly once',m['cur']==(c0+1)%3 and m['mx']>.9,(c0,m['cur']));T.up(1)
    f.evaluate("RLM_SIM.G.p.cur=0;RLM_SIM.G.p.sw=0;RLM_SIM.G.p.rl=0");T.dn(5,B['fire']['x'],B['fire']['y']);T.mv(5,B['fire']['x']-60,B['fire']['y']-60);w(300);m=s();T.up(5);ck('dragging the fire button aims while firing',m['fire']==1 and m['drag']==1 and m['ax']<-.6 and m['ay']<-.6)
    for k,q in (('lethal',"RLM_SIM.G.p.gr.le.n"),('tac',"RLM_SIM.G.p.gr.ta.n")):
        f.evaluate("RLM_SIM.G.p.gr.le.n=2;RLM_SIM.G.p.gr.ta.n=2;RLM_SIM.G.p.sw=0;RLM_SIM.G.p.cd=0;RLM_SIM.G.p.use=null");T.dn(6,B[k]['x'],B[k]['y']);T.up(6);w(250);ck(f'{k} used exactly once',f.evaluate(q)==1,f.evaluate(q))
    f.evaluate("(()=>{const u=RLM_SIM.G.p.gr.fu;u.cd=0;u.ch=2;u.k='ammo'})()");T.dn(6,B['field']['x'],B['field']['y']);T.up(6);w(200);ck('field upgrade used once',f.evaluate("RLM_SIM.G.p.gr.fu.ch")==1)
    T.dn(6,B['meds']['x'],B['meds']['y']);T.up(6);w(250);o=f.evaluate("RLM_SIM.WH.on");f.evaluate("RLM_SIM.G.p.hp=40;RLM_SIM.G.p.st.lb=1");f.evaluate("__rlm.wheelClose()");ck('medical wheel opens',bool(o))
    f.evaluate("(()=>{const G=RLM_SIM.G,p=G.p;G.drops.push({x:p.x+10,y:p.y,g:{s:p.slots[1].s,mag:9,res:9,max:30},life:45})})()");w(100);nm=f.evaluate("RLM_SIM.G.p.slots[0].s.n");T.dn(6,B['pick']['x'],B['pick']['y']);T.up(6);w(250);ck('pick up a dropped gun',f.evaluate("RLM_SIM.G.p.slots[0].s.n")!=nm or f.evaluate("RLM_SIM.G.p.slots[0].mag")==9)
    f.evaluate("RLM_SIM.G.p.ksq=['uav']");w(80);T.dn(6,B['ks']['x'],B['ks']['y']);T.up(6);w(150);ck('killstreak used',f.evaluate("RLM_SIM.G.p.ksq.length")==0)
    f.evaluate("(()=>{const G=RLM_SIM.G;G.ev=G.ev||{next:999,k:null,t:0};G.ev.k='dark';G.ev.t=9;G.p.sonar=1})()");w(80);T.dn(6,B['sonar']['x'],B['sonar']['y']);T.up(6);w(100);ck('sonar used (its old button never fired)',f.evaluate("RLM_SIM.G.p.sonar")==0);f.evaluate("RLM_SIM.G.ev=null")
    f.evaluate("(()=>{const p=RLM_SIM.G.p;p.slots[p.cur=0]={s:Object.assign({},p.slots[0].s,{c:'sn'}),mag:5,res:5,max:9}})()");w(80);T.dn(6,B['zoom']['x'],B['zoom']['y']);T.up(6);w(100);ck('zoom toggles on a sniper',f.evaluate("RLM_SIM.TOUCH.zoom")==1);f.evaluate("RLM_SIM.TOUCH.zoom=0")
    # ---- stuck input
    def hold(): T.p={};T.dn(1,150,270);T.mv(1,215,270);T.dn(3,B['fire']['x'],B['fire']['y']);w(120);h=s();return h['mx']>.9 and h['fire']==1
    free=lambda:(lambda h:h['mx']==0 and h['my']==0 and h['fire']==0 and h['drag']==0 and h['sx']==0 and h['sf']==0 and not h['c'])(s())
    ok=hold();T.cancel();w(150);ck('touchcancel releases everything',ok and free())
    for nm,js in (('window blur',"dispatchEvent(new Event('blur'))"),('app switch (page hidden)',"Object.defineProperty(document,'hidden',{value:true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));Object.defineProperty(document,'hidden',{value:false,configurable:true})"),('rotation event',"dispatchEvent(new Event('orientationchange'))"),('scene gameout + lost pointer',"(()=>{for(const c of __rlmTouch.claims.values())c.ptr.isDown=false;__rlmTouch.input.emit('gameout')})()")):
        ok=hold();f.evaluate(js+";0");w(150);r=free();T.cancel();ck(f'{nm} releases everything',ok and r,'' if ok and r else (ok,s()))
    ok=hold();f.evaluate("document.getElementById('pmb').click()");w(150);h=s();r=h['mx']==0 and h['fire']==0 and h['drag']==0 and not h['c'];T.cancel();f.evaluate("document.getElementById('pRs').click()");w(150);r=r and free();a=s();T.dn(1,150,270);T.mv(1,215,270);w(250);m=s();T.up(1);ck('pause releases; controls work again after resume',ok and r and m['mx']>.9)
    for i in range(25): T.dn(1,150,270);T.mv(1,210,240,1);T.dn(3,B['fire']['x'],B['fire']['y']);T.mv(1,120,300,1);T.up(3) if i%2 else T.up(1);T.up(1) if i%2 else T.up(3)
    w(150);ck('50 fast overlapping taps leave nothing stuck',free() and f.evaluate("__rlmTouch.stat.lost")<=2)
    pg.set_viewport_size({'width':390,'height':844});w(700);L2=f.evaluate("(()=>{const l=__rlmTouch.layout();return{b:l.btn,W:l.W}})()");f.evaluate("(()=>{const p=RLM_SIM.G.p,g=RLM_SIM.gun(p);g.mag=9;p.rl=0;p.cd=0;p.sw=0})()");c1=s()['shots'];T.p={};T.dn(1,100,700);T.mv(1,100,640);T.dn(3,L2['b']['fire']['x'],L2['b']['fire']['y']);w(500);m=s();T.up(1);T.up(3);ck('rotate mid-match: controls follow, move + fire still work',L2['W']==390 and m['sy']<-.9 and m['shots']>c1,(round(m['sy'],2),m['shots']-c1))
    ck('no page errors',not pg.er,pg.er[:3])
    f.evaluate("(()=>{const G=RLM_SIM.G;G.A=G.lim-1;__rlm.kill(G.acts.find(a=>a.team===1&&!a.dead),G.p,'head')})()");w(2200);f.evaluate("document.getElementById('eEx').click()");w(900);ck('match end + exit back to the menu still work',pg.evaluate("!document.getElementById('rlm-fr')&&OPS.state().xp>0"));pg.context.close()
    # ---- layouts
    pg=ctx(b,390,844);f=launch(pg,'&rlmdiag=1')
    for w_,h_ in ((390,844),(360,640),(320,568),(844,390),(667,375),(932,430),(820,1180),(1180,820)):
        pg.set_viewport_size({'width':w_,'height':h_});pg.wait_for_timeout(450)
        for lh in (0,1):
            for sc in (.8,1,1.4):
                r=f.evaluate("""([lh,sc])=>{RLM_SIM.opt.left=lh;RLM_SIM.HUDP.s=sc;const l=__rlmTouch.layout(),B=Object.values(l.btn),o=[];for(const a of B){if(a.x-a.r<0||a.x+a.r>l.W||a.y+a.r>l.H||a.y-a.r<46)o.push('out '+a.id);for(const b of B)if(a.id<b.id&&Math.hypot(a.x-b.x,a.y-b.y)<a.r+b.r-1)o.push(a.id+'/'+b.id);const h=Math.hypot(a.x-l.home.x,a.y-l.home.y);if(h<a.r+l.stickR&&!['pick','ks','sonar'].includes(a.id))o.push('on stick '+a.id)}return{o,min:Math.round(Math.min(...B.map(b=>b.r*2)))}}""",[lh,sc])
                pg.wait_for_timeout(60);cov=f.evaluate("(()=>{const l=__rlmTouch.layout(),o=[];for(const id of ['mm','bl','br','pmb']){const r=document.getElementById(id).getBoundingClientRect();for(const b of Object.values(l.btn)){const x=Math.max(r.left,Math.min(b.x,r.right)),y=Math.max(r.top,Math.min(b.y,r.bottom));if(r.width&&Math.hypot(b.x-x,b.y-y)<b.r-2)o.push('HUD '+id+' over '+b.id)}}return o})()");r['o']+=cov
                if r['o'] or r['min']<48 or (lh==0 and sc==1): ck(f'layout {w_}x{h_} left={lh} scale={sc}: no overlap, on screen, targets >= 48px',not r['o'] and r['min']>=48,r)
    f.evaluate("RLM_SIM.opt.left=0;RLM_SIM.HUDP.s=1");D=f.evaluate("(()=>{const r=__rlmDiag();return[r.v,!!document.getElementById('rlmDiag')]})()");ck('diagnostic overlay runs when asked',D[1],D[0]);pg.context.close()
    # ---- detection
    pg=ctx(b,844,390,init="const m=window.matchMedia.bind(window);window.matchMedia=q=>/pointer|hover/.test(q)?{matches:/fine|any-hover|\\(hover: ?hover/.test(q),addEventListener(){},addListener(){}}:m(q);");f=launch(pg);t0=f.evaluate("RLM_SIM.touch");F(pg).dn(1,150,270);pg.wait_for_timeout(200);ck('phone that reports a mouse-type pointer: one finger switches touch on',f.evaluate("RLM_SIM.touch&&document.body.classList.contains('ptouch')"),('before the finger',t0));ck('normal players see no diagnostics',f.evaluate("!document.getElementById('rlmDiag')&&!performance.getEntriesByType('resource').some(r=>/InputDiag/.test(r.name))"));pg.context.close()
    pg=ctx(b,844,390,init="localStorage.setItem('rlmRuntime','');");f=launch(pg,rt='__rlm');f.evaluate("window.RLM_SIM=window.RLM_SIM||{}");q=lambda:f.evaluate("(()=>{const G=__rlm.G,p=(typeof G==='function'?G():G).p,T=__rlm.TOUCH||{};return{x:p.x,shots:p.shots}})()");T=F(pg);a=q();T.dn(1,120,300);T.mv(1,185,300);c=f.evaluate("(()=>{const r=document.getElementById('fb').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");T.dn(3,*c);pg.wait_for_timeout(700);m=q();T.up(1);T.up(3);ck('old engine (rollback): move + fire by touch through the launcher',abs(m['x']-a['x'])>8 and m['shots']>a['shots'],(round(m['x']-a['x']),m['shots']-a['shots']));pg.context.close()
    pg=ctx(b,1280,720,True);f=launch(pg);ck('desktop: touch layer asleep',f.evaluate("!RLM_SIM.touch&&!document.body.classList.contains('ptouch')"));a=s();pg.mouse.move(900,360);f.evaluate("window.focus()");pg.keyboard.down('d');pg.mouse.down();pg.wait_for_timeout(700);m=s();pg.mouse.up();pg.keyboard.up('d');pg.wait_for_timeout(150);e=s();ck('desktop: keyboard + mouse move, aim and fire unchanged',m['x']-a['x']>8 and m['shots']>a['shots'] and abs(m['ang'])<.6 and e['sx']==0,(round(m['x']-a['x']),m['shots']-a['shots']));pg.keyboard.down('d');pg.wait_for_timeout(100);f.evaluate("dispatchEvent(new Event('blur'))");pg.wait_for_timeout(120);ck('desktop: held key is released on blur',s()['sx']==0);pg.keyboard.up('d');ck('desktop: no page errors',not pg.er,pg.er[:2]);pg.context.close();b.close()
print(n,'checks',bad,'failed')
