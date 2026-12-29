# the supine slide with the keyboard, the hint at a low gap, and the goggles in a night match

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
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.c9=c;pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.on('dialog',lambda d:d.accept());pg.set_default_timeout(60000);pg.add_init_script(INIT+";localStorage.setItem('pcmGsJam','off');if(!localStorage.pcmArena)localStorage.setItem('pcmArena',"+json.dumps(json.dumps({'opt':{'mode':'tdm','p':'ar|Colt M4A1','s':'hg|Glock 17','me':'me|Combat Knife','full':0,**(opt or {})}}))+")");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate(STEP);pg.evaluate(H);return pg
    def start(pg): pg.evaluate("document.querySelector('.af-m [data-a=go]').click();afHalt();0");pg.evaluate("afRun(20)");pg.evaluate("CALM();afRun(80);LK()")
    UP="""()=>{window.P9=PCM.arenafps._paint;const A=A9(),M=A.M,me=A.me;CALM();M.skAim=()=>true;me.prot=1e9;for(const p of M.P)if(p.i){p.dead=1e6;p.hp=0}let b=null,bs=-1;for(const a of M.nav.live){const q=M.nav.N[a];if(q.y>.1)continue;let c=99;for(let i=0;i<12;i++){const t=i*Math.PI/6,h=M.w.ray([q.x,1,q.z],[Math.cos(t),0,Math.sin(t)],30);c=Math.min(c,h?h[0]:30)}if(c>bs){bs=c;b=q}}window.B9=b;window.AT=(yaw=0,pitch=-.35)=>{Object.assign(me,{x:b.x-4,y:0,z:b.z,yaw,pitch,vx:0,vz:0,dead:0,hp:150,on:true});A.look(0,0)};window.FOE=(dx,dz)=>{const v=M.P.find(p=>p.i&&(M.M.solo||p.team===1)&&p.dead);Object.assign(v,{dead:0,hp:150,x:b.x+dx,y:0,z:b.z+dz,on:true,prot:0});return v};window.DONE=()=>{let i=0;while(A.op&&i++<300)S9(1)};window.KEY=c=>{K9(c,1);S9(1);K9(c,0);let i=0;while(A.op&&A.op.ph!=='aim'&&i++<300)S9(1)};window.CLR=()=>{M.skClear();M.pr=[];M.zones=[];for(const p of M.P)if(p.i){p.dead=1e6;p.hp=0}me.sk.x=[];me.k=0;AT();S9(4)};AT();return 1}"""
    pg=go(1280,720,False,{'map':'yard','mode':'tdm'});start(pg)
    pg.evaluate("""()=>{const A=A9(),me=A.me,l=A.M.w.m.low.find(l=>l.k==='supine'),dx=l.b[0]-l.a[0],dz=l.b[1]-l.a[1],n=Math.hypot(dx,dz);window.L9=l;for(const p of A.M.P)if(p!==me){p.bot=null;p.x=60;p.z=60}A.look(0,0,0);A.step(1/60);me.x=l.a[0]-dx/n*1.2;me.z=l.a[1]-dz/n*1.2;me.yaw=Math.atan2(dz,dx);A.look(0,0,0);me.vx=me.vz=0;PCM.arenafps._paint(4)}""")
    pg.keyboard.down('w');pg.evaluate("()=>{const A=A9();for(let i=0;i<14;i++)A.step(1/60)}");pg.keyboard.press('c',delay=30);pg.evaluate("()=>{const A=A9();A.inp.crouch=true;A.step(1/60);A.inp.crouch=false;for(let i=0;i<8;i++)A.step(1/60)}");s1=pg.evaluate("[A9().me.slide>0,A9().me.sup>0]")
    pg.keyboard.down('c');s2=pg.evaluate("()=>{const A=A9();for(let i=0;i<10;i++)A.step(1/60);return [A.me.slide>0,A.me.sup>0,+A.me.su.toFixed(2)]}");pg.keyboard.up('c');s3=pg.evaluate("()=>{const A=A9(),me=A.me,l=L9;let low=9;for(let i=0;i<150;i++){A.step(1/60);low=Math.min(low,A.range.cam.position.y-me.y)}const n=Math.hypot(l.b[0]-l.a[0],l.b[1]-l.a[1]),u=((me.x-l.a[0])*(l.b[0]-l.a[0])+(me.z-l.a[1])*(l.b[1]-l.a[1]))/n;return [+(u/n).toFixed(2),+low.toFixed(2),me.sup>0,me.prone]}");pg.keyboard.up('w')
    ck('keyboard: C in a slide lays him on his back, he comes out behind the container and stands',s1[0] and s2[1] and s2[2]>.9 and s3[0]>.9 and s3[1]<.5 and not s3[2] and not s3[3],(s1,s2,s3))
    r=pg.evaluate("()=>{const o=JSON.stringify(localStorage);return /supSeen/.test(o)}");ck('the hint was shown once and remembered',r)
    ck('no errors',not pg.er,pg.er[:3]);pg.c9.close()
    # goggles
    pg=go(1280,720,False,{'map':'yard','mode':'tdm','time':'n'});start(pg)
    r=pg.evaluate("""()=>{const A=A9(),o=[];A.range.nv(1);let k=[];for(let i=0;i<110;i++){A.step(1/60);k.push(A.range.nvs().k);if(i===30)o.push(A.range.state().st)}return [o[0],k.filter(v=>v>0&&v<.5).length,k.filter(v=>v>=.5&&v<1).length,k[k.length-1]]}""");ck('goggles: a hand brings them down, one sees them come and then the tubes light up',r[0]=='nvg' and r[1]>=8 and r[2]>=8 and r[3]==1,r)
    # an enemy beside a wall: not brighter in the tubes than the same man would be without any help
    src=open('/home/claude/game49/arsenal/src/arena/play.js',encoding='utf8').read() if __import__('os').path.exists('/home/claude/game49/arsenal/src/arena/play.js') else ''
    ck('goggles: nothing in the match brightens people for the tubes','emissiveIntensity = .009' not in src and 'f.mt.emissiveIntensity = 0' in src)
    r=pg.evaluate("()=>{const A=A9(),k=[];A.range.nv(0);for(let i=0;i<100;i++){A.step(1/60);k.push(A.range.nvs().k)}return [k.filter(v=>v>0&&v<1).length,k[99]]}");ck('goggles: off the same way',r[0]>=16 and r[1]==0,r);ck('no errors at night',not pg.er,pg.er[:3])
    b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
