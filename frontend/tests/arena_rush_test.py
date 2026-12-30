"""Streaks of speed at the edges of the picture (arena/rush.js, gfx/post.js): walking, running, sprint, thruster pack, pack in a slide, wall running, free fall, changes between them, settings, reduced motion, and that the movement itself is the same with and without. Real keys in a real match, emulated Chromium on a software renderer: nothing about a real graphics card. `shot` writes /tmp/bd/rush.jpg
arena_rush_test.py [url]"""
import sys,os,io,base64
from PIL import Image,ImageChops,ImageStat
SHOT='shot' in sys.argv
F9=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_train_test.py');src=open(F9).read();__file__=F9
exec(src[src.index('import sys'):src.index("    OPEN=")]+'''
    PX=[]
    LIB="""()=>{window.KY9=(c,d)=>document.body.dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true,cancelable:true}));window.UPALL=()=>['KeyW','KeyA','KeyS','KeyD','Space','ShiftLeft','KeyC'].forEach(c=>KY9(c,0));{const cv=afST().G.R.domElement;Object.defineProperty(document,'pointerLockElement',{configurable:true,get:()=>cv});document.dispatchEvent(new Event('pointerlockchange'))}
      window.R9=n=>{const A=A9(),o=[];for(let i=0;i<n;i++){A.step(1/60);o.push(A.rush||0)}return o};window.PUT9=(q)=>{UPALL();const A=A9(),m=A.me;Object.assign(m,{x:q[0],y:q[1],z:q[2],yaw:q[3],pitch:0,vx:0,vy:0,vz:0,on:true,fuel:1,en:1,wr:null,wrG:0,wrN:0,jet:0,jetN:0,sj:0,sjCd:0,tr:null,slide:0,roll:0});A.look(0,0);R9(60)};
      window.SHOT9=()=>{A9().draw();const c=afST().G.R.domElement,o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);return o.toDataURL('image/png')};0}"""
    def start(pg,mp,q='high',g={}): pg.evaluate("""([m,q,g])=>{const o=PCM.arenafps._state().opt;o.map=m;o.mode='tdm';o.time='';o.bots=1;o.q=q;o.g=g;o.intro=0;PCM.arenafps._start();afHalt();const M=A9().M;M.cd=0;M.think=()=>{};A9().me.prot=1e9;document.querySelector('.af-hud').style.display='none';for(let i=0;i<30;i++)A9().step(1/60)}""",[mp,q,g]);pg.evaluate(LIB)
    def pic(pg): return Image.open(io.BytesIO(base64.b64decode(pg.evaluate("SHOT9()").split(',')[1]))).convert('RGB')
    G=[-58,3.3,-42,0];r2=lambda L:[round(x,3) for x in L[::6]]
    pg=go(960,540,False);start(pg,'thrustyard');pg.evaluate("p=>PUT9(p)",G)
    r=pg.evaluate("()=>{const A=A9(),m=A.me,o=[];KY9('KeyC',1);R9(20);KY9('KeyW',1);const L=R9(60);UPALL();return [Math.max(...L),Math.hypot(m.vx,m.vz)]}");ck('1 slow walk (crouched): none at all',r[0]==0 and 0<r[1]<5,r)
    pg.evaluate("p=>PUT9(p)",G);run=pg.evaluate("()=>{KY9('KeyW',1);const L=R9(60);return L}");ck('2 running: there, slight, comes smoothly',.12<run[-1]<.26 and max(abs(a-b) for a,b in zip(run,run[1:]))<.06,r2(run))
    if SHOT: PX.append(pic(pg))
    pg.evaluate("p=>PUT9(p)",G);tac=pg.evaluate("()=>{KY9('KeyW',1);R9(20);KY9('ShiftLeft',1);const L=R9(50);return [L,A9().me.tac]}");ck('3 sprint: a little more than running',tac[1] and run[-1]+.06<tac[0][-1]<.45,r2(tac[0]))
    if SHOT: PX.append(pic(pg))
    st=pg.evaluate("()=>{UPALL();return R9(60)}");ck('stopping: gone within a second, exactly nothing left',st[-1]==0 and st[2]>.05 and max(abs(a-b) for a,b in zip(st,st[1:]))<.06,r2(st))
    J="""(t)=>{const A=A9(),m=A.me,o={L:[],J:[]};KY9('KeyW',1);const f=n=>{for(let i=0;i<n;i++){A.step(1/60);o.L.push(A.rush);o.J.push(m.jet>0?1:0)}};f(25);o.base=A.rush;KY9('Space',1);f(2);KY9('Space',0);f(14);KY9('Space',1);f(t);if(window.HALT9)return o;KY9('Space',0);f(150);o.end=A.rush;return o}"""
    pg.evaluate("p=>PUT9(p)",G);j=pg.evaluate(J,45);on=[l for l,q in zip(j['L'],j['J']) if q];i0=j['J'].index(1);pk=max(range(len(j['L'])),key=lambda i:j['L'][i])
    ck('4 the pack is lit: strong, within an eighth of a second',max(j['L'])>.65 and pk-i0<=8 and max(j['L'])>2.5*j['base'],(j['base'],max(j['L']),pk-i0))
    ck('5 while it burns on: less than at the start, still more than running',len(on)>12 and run[-1]<on[-1]<max(j['L'])*.8,r2(on))
    ck('7 from thrust back to running: falls without a jump to what a run has',abs(j['end']-run[-1])<.12 and max(abs(a-b) for a,b in zip(j['L'],j['L'][1:]))<.25 and max(a-b for a,b in zip(j['L'],j['L'][1:]))<.07,(j['end'],r2(j['L'])))
    if SHOT: pg.evaluate("p=>PUT9(p)",G);pg.evaluate("window.HALT9=1");pg.evaluate(J,5);PX.append(pic(pg));pg.evaluate("window.HALT9=0")
    m=pg.evaluate("""()=>{const A=A9(),m=A.me,o=[];PUT9([-58,3.3,-42,0]);KY9('KeyW',1);for(let q=0;q<6;q++){m.fuel=1;m.jetN=0;m.y=Math.max(m.y,8);m.on=false;m.air=1.3;m.x=-58;KY9('Space',1);o.push(...R9(8));KY9('Space',0);o.push(...R9(5))}UPALL();return o}""");ck('6 lit again and again: never above the one limit',.6<max(m)<=1,(max(m),r2(m)))
    w=pg.evaluate("""()=>{const A=A9(),m=A.me,o={L:[],W:[]};PUT9([-58,3.3,-43.9,0]);KY9('KeyW',1);let j=0;for(let i=0;i<200;i++){A.step(1/60);o.L.push(A.rush);o.W.push(m.wr?1:0);if(!j&&m.x>-53.6){j=1;KY9('Space',1)}else if(j&&j++===3)KY9('Space',0);if(m.wr&&m.wr.t>.35&&window.HALT9)break}return o}""");on=[l for l,q in zip(w['L'],w['W']) if q];ck('wall running: a push when it starts, then steady, above a sprint',len(on)>30 and max(on)>.5 and tac[0][-1]<on[len(on)//2]<max(on),r2(on))
    if SHOT: pg.evaluate("window.HALT9=1");pg.evaluate("""()=>{const A=A9(),m=A.me;PUT9([-58,3.3,-43.9,0]);KY9('KeyW',1);let j=0;for(let i=0;i<200;i++){A.step(1/60);if(!j&&m.x>-53.6){j=1;KY9('Space',1)}else if(j&&j++===3)KY9('Space',0);if(m.wr&&m.wr.t>.15)break}}""");PX.append(pic(pg));pg.evaluate("window.HALT9=0")
    s=pg.evaluate("""()=>{const A=A9(),m=A.me,o=[];PUT9([-58,3.3,-42,0]);KY9('KeyW',1);R9(20);KY9('KeyC',1);R9(6);const a=A.rush;KY9('ShiftLeft',1);const L=[];for(let i=0;i<30;i++){A.step(1/60);L.push([A.rush,m.sj>0?1:0])}UPALL();const e=R9(120);return [a,L,e[119]]}""");on=[a for a,q in s[1] if q];ck('the pack in a slide: a push as well, and nothing left afterwards',len(on)>5 and max(on)>.6 and s[2]==0,(s[0],r2(on),s[2]))
    d=pg.evaluate("""()=>{const o=[];PUT9([-58,3.3,-42,0]);for(let q=0;q<8;q++){KY9(q%2?'KeyD':'KeyA',1);o.push(...R9(12));UPALL()}return o}""");ck('8 to and fro: no flicker, no more than a run',max(d)<.3 and max(abs(a-b) for a,b in zip(d,d[1:]))<.06,r2(d))
    k=pg.evaluate("""()=>{const o=[];PUT9([-58,3.3,-42,0]);KY9('KeyW',1);R9(30);KY9('Space',1);o.push(...R9(2));KY9('Space',0);o.push(...R9(70));UPALL();return o}""");ck('a plain jump and landing: as in the run, no jump in strength',max(k)<.3 and min(k[:40])>.08 and max(abs(a-b) for a,b in zip(k,k[1:]))<.06,r2(k))
    # the picture: standing still, with the strength set by hand, against none
    pg.evaluate("p=>PUT9(p)",[-58,3.3,-42,0]);W9,H8=960,540
    def by(k): pg.evaluate("k=>{const P=A9().post,r=P.rush;P.rush(1,0,0,k)}",k);return pic(pg).resize((W9,H8))
    by(0);a,b9,z=by(0),by(1),by(0);D=ImageChops.difference(a,b9).convert('L');M=lambda c:ImageStat.Stat(D.crop(c)).mean[0];mid=M((int(W9*.42),int(H8*.36),int(W9*.58),int(H8*.6)));side=(M((0,60,150,430))+M((W9-150,60,W9,330)))/2;br=[ImageStat.Stat(x.convert('L')).mean[0] for x in (a,b9)]
    ck('the middle stays as it is, the edges streak',mid<.35 and side>1.5 and side>mid*8,(round(mid,3),round(side,2)));ck('the picture does not get lighter or darker',abs(br[0]-br[1])<.8,br);e0=ImageStat.Stat(ImageChops.difference(a,z).convert('L')).mean[0];ck('strength 0 is the same picture as before',e0<.05,e0)
    # settings
    LV=[]
    for v in (0,.5,1,1.5): pg.evaluate("v=>afST().G.quality('high',{mvb:v})",v);q=by(.6);LV.append(q)
    e=[round(sum(ImageStat.Stat(ImageChops.difference(LV[0],q).crop(c).convert('L')).mean[0] for c in ((0,60,150,430),(W9-150,60,W9,330))),2) for q in LV];ck('Off, Low, Medium, High: each stronger than the one before',e[0]==0<e[1]<e[2]<e[3],e)
    pg.evaluate("afST().G.quality('high',{mvb:0})");r=pg.evaluate("()=>{PUT9([-58,3.3,-42,0]);KY9('KeyW',1);const L=R9(60);UPALL();return [Math.max(...L),A9().post!=null]}");ck('10 off: nothing is even worked out',r==[0,True],r)
    r=pg.evaluate("()=>{const E=PCM.arenafps._eng();return [E.GFX_SET.find(s=>s[0]==='mvb').slice(1,4),Object.entries(E.GFX_PRE).map(([k,v])=>[k,v.mvb])]}");ck('in the menu with four steps; off on both low presets',len(r[0][2])==4 and dict(r[1])=={'vlow':0,'low':0,'mid':.5,'high':1,'ultra':1,'extreme':1},r)
    # the same keys with and without: the way he goes must be the same to the last digit
    T="""(v)=>{afST().G.quality('high',{mvb:v});PUT9([-58,3.3,-42,0]);const A=A9(),m=A.me;m.en=1;m.fuel=1;const o=[];KY9('KeyW',1);R9(20);KY9('ShiftLeft',1);R9(30);KY9('Space',1);R9(2);KY9('Space',0);R9(12);KY9('Space',1);R9(20);o.push(m.x,m.y,m.z,m.vx,m.vy,m.vz,m.fuel,m.en);KY9('Space',0);R9(80);UPALL();o.push(m.x,m.y,m.z,m.vx,m.vz,m.fuel,m.en);return o}"""
    x,y=pg.evaluate(T,0),pg.evaluate(T,1.5);ck('place, speed, fuel and stamina are the same with it off and at its highest',x==y,(x,y));ck('no page or shader error',not [e for e in pg.er if 'ReadPixels' not in e],pg.er[:3]);pg.c9.close()
    pg=go(640,360,False);start(pg,'thrustyard','low');r=pg.evaluate("()=>{PUT9([-58,3.3,-42,0]);KY9('KeyW',1);const L=R9(60);UPALL();return [Math.max(...L),!A9().post]}");ck('9 Low graphics: off, and no pass of its own for it',r==[0,True],r);pg.evaluate("afST().G.quality('low',{mvb:.5})");r=pg.evaluate("()=>{PUT9([-58,3.3,-42,0]);KY9('KeyW',1);const L=R9(60);UPALL();return [Math.max(...L),!A9().post]}");by9=pic(pg);ck('chosen by hand on Low it works',r[0]>.1 and not r[1] and ImageStat.Stat(by9).mean[0]>10,r);ck('Low: no error',not [e for e in pg.er if 'ReadPixels' not in e],pg.er[:3]);pg.c9.close()
    # without gravity
    pg=go(960,540,False);start(pg,'laststation')
    z=pg.evaluate("""()=>{const A=A9(),m=A.me,o={};const w=A.M.w;let best=null;for(let i=0;i<24;i++){const a=i*Math.PI/12,h=w.ray([m.x,m.y+1.2,m.z],[Math.cos(a),0,Math.sin(a)],40),d=h?h[0]:40;if(!best||d>best[1])best=[a,d]}UPALL();m.vx=m.vy=m.vz=0;m.yaw=best[0];m.pitch=0;m.roll=0;m.en=1;A.look(0,0);const p=[m.x,m.y,m.z],keep=()=>{m.x=p[0];m.y=p[1];m.z=p[2]};const f=n=>{const L=[];for(let i=0;i<n;i++){A.step(1/60);keep();L.push(A.rush)}return L};f(30);o.rest=A.rush;KY9('KeyW',1);o.go=f(60);KY9('ShiftLeft',1);o.burst=f(60);o.tac=m.tac;UPALL();o.coast=f(90);o.v=Math.hypot(m.vx,m.vy,m.vz);return o}""")
    ck('no gravity: at rest none, thrusters a small push, the burst a big one that settles, drifting on without thrust none',z['rest']==0 and max(z['go'])>z['go'][-1]>.05 and max(z['burst'])>.6>z['burst'][-1]>z['go'][-1] and z['coast'][-1]==0 and z['v']>1,(z['rest'],r2(z['go']),r2(z['burst']),r2(z['coast']),z['tac'],z['v']))
    ck('no gravity: no error',not [e for e in pg.er if 'ReadPixels' not in e],pg.er[:3]);pg.c9.close()
    # reduced motion
    c=b.new_context(viewport={'width':640,'height':360},reduced_motion='reduce',service_workers='block');old=b.new_context;b.new_context=lambda **k:old(**{**k,'reduced_motion':'reduce'});pg=go(640,360,False);b.new_context=old;start(pg,'thrustyard');r=pg.evaluate("()=>{PUT9([-58,3.3,-42,0]);KY9('KeyW',1);const L=R9(60);UPALL();return [matchMedia('(prefers-reduced-motion:reduce)').matches,Math.max(...L)]}");ck('reduced motion: never',r==[True,0],r);pg.c9.close()
    if SHOT:
        O=Image.new('RGB',(1600,900));[O.paste(q.resize((800,450)),(i%2*800,i//2*450)) for i,q in enumerate(PX)];O.save('/tmp/bd/rush.jpg',quality=92)
    b.close()
''')
print(f'{n} checks {bad} failed');sys.exit(bad>0)
