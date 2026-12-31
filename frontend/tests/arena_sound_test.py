"""The sound of ARENA FPS (arsenal/arena_sound.js, src/audio/mixer.js): what is heard, from where, and that nothing is left sounding. It counts and measures; whether it sounds good is for ears."""
import sys;AR=sys.argv[:];sys.argv=['x'];import os
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_load_test.py')).read();exec(s[:s.index("OVER=")])
ok=bad=0
def T(n,c,x=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1
    print(('ok   ' if c else 'FAIL '),n,x)
SET="()=>{const S=PCM.arenafps._sound();window.S9=S;const G=window.GG9=afST().G,A=G.A,M=A.M;window.RQ=window.requestAnimationFrame;window.requestAnimationFrame=()=>0;M.cd=0;M.think=()=>{};A.me.prot=1e9;window.LG=[];window.LP=[];const p=S.MX.play,l=S.MX.loop,g=S.MX.gun;S.MX.play=(n,q)=>{LG.push([n,q&&q.at?{...q.at}:null,q&&q.gain]);return p(n,q)};S.MX.loop=(k,n,q)=>{LP.push([k,n,q&&q.gain]);return l(k,n,q)};S.MX.gun=(v,a)=>{LG.push(['gun:'+(v&&v.key),{...a},v&&v.sup?1:0]);return g(v,a)};window.run=(n)=>{for(let i=0;i<n;i++){A.step(1/60);S.SD.tick(1/60)}};run(5)}"
def match(pg,m):
    pg.evaluate("afST().opt.q='low'");begin(pg,m,'tdm');pg.wait_for_function("afST().G&&afST().G.A.M.cd<2.95");pg.evaluate(SET)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=go(b,844,390)
    match(pg,'yard')
    T('one context, running, room of its own',pg.evaluate("S9.MX.state()==='running'&&!!S9.SD.room"))
    T('the weapon in the hands hangs on the mixer',pg.evaluate("(()=>{const n=S9.MX.stats().played,s=GG9.A.range.sound;return !!s&&s.host===true&&s.state()==='running'})()"))
    r=pg.evaluate("()=>{const A=GG9.A,b=A.M.P.find(q=>q.i===1);const me=A.me;const out={};for(const [k,cr,v] of [['run',0,6],['walk',0,3.4],['low',1,1.8]]){b.dead=0;b.x=me.x+4;b.z=me.z;b.y=me.y;b.on=true;b.cr=cr;S9.SD.tick(1/60);LG.length=0;for(let i=0;i<120;i++){b.x+=v/60*(i<60?1:-1);b.y=me.y;b.on=true;b.cr=cr;S9.SD.tick(1/60)}const L=LG.filter(q=>q[0].startsWith('step.')&&q[1]);out[k]=[L.length,L[0]&&L[0][2],L[0]&&L[0][0]]}return out}")
    T('steps of others: running more and louder than walking, crouched nearly silent',r['run'][0]>r['walk'][0]>0 and r['run'][1]>r['walk'][1]>r['low'][1] and r['low'][1]<.4,str(r))
    r=pg.evaluate("()=>{const A=GG9.A,M=A.M,c=A.range.cam;c.updateMatrixWorld();const e=c.matrixWorld.elements,at=(r,f)=>[e[12]+e[0]*r-e[8]*f,e[13],e[14]+e[2]*r-e[10]*f];const f=(p)=>{LG.length=0;S9.SD.hear({k:'fire',i:1,id:'ar|AK-47',p},M);return LG[0][1]};return [f(at(6,0)),f(at(-6,0)),f(at(0,6)),f(at(0,-6))]}")
    T('direction: right, left, ahead, behind',r[0]['x']>5 and r[1]['x']<-5 and r[2]['z']<-5 and r[3]['z']>5)
    r=pg.evaluate("()=>{const A=GG9.A,M=A.M,e=A.range.cam.position,f=(p)=>{LG.length=0;S9.SD.hear({k:'fire',i:1,id:'ar|AK-47',p},M);return LG[0][1].w};let open=0,wall=0;for(let a=0;a<6.28;a+=.2)for(let d=4;d<40;d+=4){const p=[e.x+Math.cos(a)*d,e.y,e.z+Math.sin(a)*d],w=f(p);if(M.w.sees([e.x,e.y,e.z],p)){if(w)return 'wall in the open'}else{if(!w)return 'no wall';wall++}open++}return [open,wall]}")
    T('a wall between makes it dull, and only a wall',isinstance(r,list) and r[1]>5,str(r))
    r=pg.evaluate("async()=>{const D=window.OPX_DATA||{};let L=(D.WP||[]).map(w=>w[2]+'|'+w[0]);const eng=PCM.arenafps._eng9();const no=[],keys=new Set();for(const id of L){const v=S9.SD.voice(id);if(!v)no.push(id);else keys.add(v.key)}return [L.length,no.length,keys.size,no.slice(0,5)]}")
    T('every weapon of the catalogue has a voice in the hands of others',r[0]>300 and r[1]==0 and r[2]==r[0],str(r))
    r=pg.evaluate("()=>{const M=GG9.A.M,p=GG9.A.me;const f=(d,r)=>{LG.length=0;S9.SD.hear({k:'boom',fx:'frag',r,p:[p.x+d,p.y+1,p.z]},M);return LG.map(q=>q[0])};return [f(5,5),f(110,5),f(5,9)]}")
    T('explosions: near with debris, far only the roll, big ones their own',any(x.startswith('boom.') for x in r[0]) and 'debris' in r[0] and not any(x.startswith('boom.') for x in r[1]) and any(x.startswith('roll.') for x in r[1]) and 'boom.2' in r[2],str(r))
    pg.evaluate("()=>{for(let i=0;i<400;i++){const a=Math.random()*6;S9.MX.play('step.concrete',{at:{x:a,y:0,z:1,d:a+1,w:0}});S9.SD.hear({k:'fire',i:1,id:'ar|AK-47',p:[a,1,3]},GG9.A.M)}}");pg.wait_for_timeout(300)
    r=pg.evaluate("S9.MX.stats()");T('voices are capped',0<r['voices']<=44,str(r['voices']));T('buffers stay small',r['bytes']<60e6,str(round(r['bytes']/1e6))+' MB')
    pg.wait_for_timeout(2500);r=pg.evaluate("S9.MX.stats()");T('nobody asks for a loop any more: it is gone by itself',r['loops']==[] and r['voices']==0,str([r['loops'],r['voices']]))
    pg.evaluate("()=>{for(const k of ['master','weapons','move','env','boom','vehicle','streak','voice','music','ui'])S9.MX.volume(k,.5)}")
    r=pg.evaluate("[S9.SD.setsUI()].map(h=>[(h.match(/data-mx9/g)||[]).length,/data-cp9/.test(h),/data-mu9/.test(h),/data-hr9/.test(h)])[0]");T('ten volumes, captions, score, headphones in the settings',r==[10,True,True,True],str(r))
    r=pg.evaluate("()=>{const f=document.createElement('div');f.innerHTML=S9.SD.setsUI();const i=f.querySelector('[data-mx9=\"boom\"]');i.value=.3;const a=S9.SD.input(i),c=f.querySelector('[data-cp9]');c.checked=true;S9.SD.input(c);S9.SD.hear({k:'boom',fx:'frag',r:5,p:[GG9.A.me.x+9,1,GG9.A.me.z]},GG9.A.M);return [a,afST().opt.mix.boom,(document.querySelector('.snd-c')||{}).textContent]}");T('a slider is kept, a caption names what sounds',r[0] and r[1]==.3 and 'ระเบิด' in (r[2] or ''),str(r))
    r=pg.evaluate("()=>{LG.length=LP.length=0;try{run(120)}catch(e){const v=LP[LP.length-1],M=GG9.A.M;return ['DBG',String(e).slice(0,80),v,M.env,M.over]}return [LG,LP].flat().map(q=>q[0].startsWith('air')||q[1]&&typeof q[1]==='string'?q[1]:q[0]).filter(n=>/^nx\\.|mus\\.nx|eng\\.(duct|nx)/.test(n))}");T('nothing of NEXUS on an older map',r==[] and pg.evaluate("S9.MX.era")=='old',str(r[:3]))
    pg.evaluate("window.requestAnimationFrame=RQ;PCM.arenafps._pause&&0")
    T('no errors',pg.er==[],str(pg.er[:3]));pg.close()
    pg=go(b,844,390);match(pg,'blacksite');pg.evaluate("run(60)");pg.wait_for_timeout(200)
    T('NEXUS has its era and its score',pg.evaluate("S9.MX.era")=='nx' and pg.evaluate("LP.some(q=>q[1]==='mus.old.bed')"))
    r=pg.evaluate("()=>{LG.length=0;const M=GG9.A.M;S9.SD.hear({k:'op',w:'ok',y:'tablet'},M);S9.SD.hear({k:'op',w:'no'},M);return LG.map(q=>q[0])}");T('the device speaks with the voice of the era',r==['nx.auth','nx.no'],str(r))
    r=pg.evaluate("()=>{const M=GG9.A.M;LP.length=0;const E=(k,u)=>({k,u,x:GG9.A.me.x+9,y:12,z:GG9.A.me.z,vx:0,vz:0,yaw:0,hp:1,side:1});const was=M.ents;M.ents=['heli','uav','kite','bee','mule','cruise','gunship'].map(E);S9.SD.tick(.016);M.ents=was;return LP.filter(q=>q[0][0]==='e').map(q=>q[1])}");T('machines: each its own engine, that of the era',len(r)==7 and 'eng.duct' in r and 'eng.rotor' not in r and len(set(r))>=5,str(r))
    pg.evaluate("window.requestAnimationFrame=RQ;0");T('no errors in NEXUS',pg.er==[],str(pg.er[:3]))
    b.close()
print(f'{ok} ok, {bad} failed')
