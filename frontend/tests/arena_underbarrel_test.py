"""The launcher under the barrel on the fire-mode key, and nothing of his own collar in the picture when he lies down. python3 frontend/tests/arena_underbarrel_test.py URL"""
import sys,os,json
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';n=bad=0
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_fps_test.py')).read().split('\n')
exec([l for l in src if l.startswith('INIT=')][0]);exec([l for l in src if l.startswith('STEP=')][0])
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:900],flush=True)
H="""()=>{window.DEV={on:true,flags:{rlAll:true}};window.A9=()=>afST().G.A;window.S9=n=>{for(let i=0;i<n;i++)A9().step(1/60)};window.K9=(c,d,t)=>(t||document.body).dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true,cancelable:true}));window.LK=()=>{const cv=afST().G.R.domElement;Object.defineProperty(document,'pointerLockElement',{configurable:true,get:()=>window.NOLK?null:cv});document.dispatchEvent(new Event('pointerlockchange'))};
window.M9=(t,b)=>afST().G.R.domElement.dispatchEvent(new MouseEvent(t,{button:b,bubbles:true,cancelable:true}));window.W9=d=>afST().G.R.domElement.dispatchEvent(new WheelEvent('wheel',{deltaY:d,bubbles:true,cancelable:true}));window.CALM=()=>{const M=A9().M;M.cd=0;M.think=()=>{};M.P.forEach((p,i)=>{if(i)Object.assign(p,{x:0,y:60+i*3,z:0,prot:1e9})});A9().me.prot=1e9;M.drops=[];const s=M.w.m.spawns[0][0];};
window.GET=id=>{const A=A9(),d=A.M.put({k:'gun',id,att:{},cap:30,hand:0,n:3,mags:[30],res:9},A.me,{a:0,v:0,force:1});A.pick(d);A.M.drops=[]};window.FLAT=()=>{const M=A9().M;M.w.ground=()=>40;M.w.free=()=>true;M.w.ray=()=>null;M.w.sees=()=>true;Object.assign(A9().me,{x:0,y:40,z:0,vx:0,vy:0,vz:0,on:true,en:1,enW:0,enX:0})};window.SP=()=>+Math.hypot(A9().me.vx,A9().me.vz).toFixed(2);window.WAIT=ms=>new Promise(r=>setTimeout(r,ms));0}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w=1200,h=720,t=False,opt=None):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.c9=c;pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.on('dialog',lambda d:d.accept());pg.set_default_timeout(60000);pg.add_init_script(INIT+";localStorage.setItem('pcmGsJam','off');if(!localStorage.pcmArena)localStorage.setItem('pcmArena',"+json.dumps(json.dumps({'opt':{'mode':'tdm','p':'ar|Colt M4A1','s':'hg|Glock 17','me':'me|Combat Knife','full':0,**(opt or {})}}))+")");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate(STEP);pg.evaluate(H);return pg
    def start(pg): pg.evaluate("document.querySelector('.af-m [data-a=go]').click();afHalt();0");pg.evaluate("afRun(20)");pg.evaluate("CALM();afRun(80);LK()")
    UP="""()=>{window.P9=PCM.arenafps._paint;const A=A9(),M=A.M,me=A.me;CALM();M.skAim=()=>true;me.prot=1e9;for(const p of M.P)if(p.i){p.dead=1e6;p.hp=0}let b=null,bs=-1;for(const a of M.nav.live){const q=M.nav.N[a];if(q.y>.1)continue;let c=99;for(let i=0;i<12;i++){const t=i*Math.PI/6,h=M.w.ray([q.x,1,q.z],[Math.cos(t),0,Math.sin(t)],30);c=Math.min(c,h?h[0]:30)}if(c>bs){bs=c;b=q}}window.B9=b;window.AT=(yaw=0,pitch=-.35)=>{Object.assign(me,{x:b.x-4,y:0,z:b.z,yaw,pitch,vx:0,vz:0,dead:0,hp:150,on:true});A.look(0,0)};window.FOE=(dx,dz)=>{const v=M.P.find(p=>p.i&&(M.M.solo||p.team===1)&&p.dead);Object.assign(v,{dead:0,hp:150,x:b.x+dx,y:0,z:b.z+dz,on:true,prot:0});return v};window.DONE=()=>{let i=0;while(A.op&&i++<300)S9(1)};window.KEY=c=>{K9(c,1);S9(1);K9(c,0);let i=0;while(A.op&&A.op.ph!=='aim'&&i++<300)S9(1)};window.CLR=()=>{M.skClear();M.pr=[];M.zones=[];for(const p of M.P)if(p.i){p.dead=1e6;p.hp=0}me.sk.x=[];me.k=0;AT();S9(4)};AT();return 1}"""

    UB="OPX_DATA.A.ub.findIndex(a=>/^Launcher/.test(a[0]))"
    pg=go(1280,720,False,{'map':'yard','mode':'tdm'});pg.evaluate("()=>{PCM.arenafps._state().opt.pc='m:'+JSON.stringify({ub:%s})}"%UB);start(pg)
    def S(): return pg.evaluate("()=>{PCM.arenafps._paint(1/60);const A=A9(),g=A.me.gl;return {gl:g&&g.id,n:g&&g.n,load:g&&g.load||0,ub:A.me.ub||0,mode:A.range.state().mode,ammo:A.bag()&&A.bag().n,am:document.querySelector('.af-hud').innerText,fly:A.M.pr.length}}")
    def key(c,n=30): pg.evaluate("([k,n])=>{K9(k,1);S9(2);K9(k,0);S9(n)}",[c,n])
    def fire(n=20): pg.evaluate("n=>{M9('mousedown',0);S9(6);M9('mouseup',0);S9(n)}",n)
    a=S();ck('the match starts with the launcher of the loadout, two rounds, the gun selected',a['gl']=='gear|GL HE' and a['n']==2 and not a['ub'],a)
    key('KeyB');a=S();key('KeyB');c=S();ck('fire-mode key: automatic, single, then the launcher',a['mode']=='semi' and not a['ub'] and c['ub']==1,(a['mode'],c['ub']));ck('and the screen says so',('เครื่องยิงใต้ลำกล้อง' in c['am']) and '40 มม.' in c['am'])
    m0=c['ammo'];fire(2);a=S();ck('the fire button sends a grenade, no cartridge',a['n']==1 and a['fly']==1 and a['ammo']==m0,a);fire(2);a=S();ck('not before the next one is in',a['n']==1);pg.evaluate("S9(200)");a=S();ck('it loads by itself',a['load']==0 and a['ub']==1)
    fire(40);a=S();ck('after the last one the gun is selected again and has not fired',a['n']==0 and not a['ub'] and a['ammo']==m0,a);fire(20);a=S();ck('the next press is a rifle shot',a['ammo']<m0,a['ammo']);key('KeyB');key('KeyB');key('KeyB');ck('empty launcher: the key passes it by',not S()['ub'])
    pg.evaluate("A9().me.gl.n=2;0")
    for i in range(3):
        if not S()['ub']:key('KeyB')
    a=S();key('Digit2',60);c=S();key('Digit1',60);d=S();ck('changing weapons leaves the launcher',a['ub'] and not c['ub'] and not d['ub'],(a['ub'],c['ub'],d['ub']))
    key('KeyX',5);ck('the direct key still fires it at once',S()['n']==1);pg.evaluate("S9(200)")
    pg.evaluate("GET('ar|AK-47');S9(60)");ck('another gun from the ground has no launcher',S()['gl'] is None)
    pg.evaluate("()=>{const A=A9(),d=A.M.put({k:'gun',id:'ar|Colt M4A1',att:{ub:%s},cap:30,hand:0,n:9,mags:[30],res:0},A.me,{a:0,v:0,force:1});A.pick(d);S9(60)}"%UB);a=S();ck('one with a launcher brings it along',a['gl']=='gear|GL HE' and a['n']==1,a)
    ck('no errors',not pg.er,pg.er[:3])
    # lying down
    SH="""p=>{const A=A9(),me=A.me,f=A.figures[0];Object.assign(me,{x:0,y:0,z:12,vx:0,vz:0,yaw:.3,pitch:p});if(!me.prone){A.inp.prone=true;S9(2);A.inp.prone=false}S9(60);me.pitch=p;A.look(0,0);S9(5);const px=()=>{A.draw();A.draw();const c=afST().G.R.domElement,x=document.createElement('canvas');x.width=160;x.height=90;const g=x.getContext('2d');g.drawImage(c,0,0,160,90);return g.getImageData(0,0,160,90).data},a=px(),v=f.rg.M.map(e=>e.visible);f.rg.M.forEach(e=>{e.visible=false});const b=px();f.rg.M.forEach((e,i)=>{e.visible=v[i]});let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>24)n++;return [me.prone,n/14400,f.g.visible,f.r2.M.some(e=>e.visible)]}"""
    for p in (.4,0,-.4,-1.0,-1.5):
        r=pg.evaluate(SH,p);ck(f'prone, looking {p}: nothing of himself but the hands',r[0] and r[1]<.002 and r[2] and r[3],r)
    r=pg.evaluate("()=>{const A=A9(),me=A.me;A.inp.jump=true;S9(2);A.inp.jump=false;A.inp.prone=true;S9(2);A.inp.prone=false;S9(90);if(me.prone){me.prone=false;S9(60)}return [me.prone,A.figures[0].rg.M.every(e=>e.layers.mask&1)]}");ck('on his feet he has his body back',not r[0] and r[1],r)
    ck('no errors lying down',not pg.er,pg.er[:3]);pg.c9.close();b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
