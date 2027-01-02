"""Bolt-action sniper rifles in a real match: time to the eye, what a shot does while the sight comes up, sight and shot agreeing, bolt lockout, changing guns in the middle, hits through the trigger. Rifles worked by hand only; a semi-automatic, a marksman and a heavy rifle stand beside them for comparison. Emulated Chromium, simulated clock: says nothing about how it feels or how smooth it runs. arena_sniper_test.py [http://localhost:8798] [--measure]"""
import sys,json,re
from playwright.sync_api import sync_playwright
A=[a for a in sys.argv[1:] if a[0]!='-'];U=(A[0] if A else 'http://localhost:8798')+'/index.html';ME='--measure' in sys.argv;n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else json.dumps(x,ensure_ascii=False)[:900],flush=True)
OPEN="""async(id)=>{if(window.G9)G9.destroy();const b=await(await fetch('frontend/pcm_launcher.js')).text(),v=/arena\\.js\\?v=(\\d+)/.exec(b)[1];const E9=await import(new URL('arsenal/viewer.min.js?v='+v,document.baseURI).href);document.body.innerHTML='<div id=h style="position:fixed;inset:0"></div>';const W=i=>OPX_DATA.WP.find(w=>w[2]+'|'+w[0]===i);
 window.G9=E9.openArena(document.getElementById('h'),{touch:false,calm:false,vol:()=>0,quality:'vlow',camos:{},fov:1.24,fire:(i)=>GSM.fire(i,{}),parts:OPX_DATA.A,m:{map:'yard',mode:'tdm',bots:1,skill:'mid',W,name:'x',names:[],guns:{p:id,s:'hg|Glock 17',me:''},botGuns:['ar|AK-47'],botSide:'hg|Glock 17',knife:'me|Knife',ladder:[]}});
 window.A9=G9.A;const M=A9.M,me=A9.me;M.think=()=>{};M.cd=0;M.tl=1e9;window.qHZ=120;window.S9=n=>{for(let i=0;i<n;i++)A9.step(1/qHZ)};S9(300);
 window.qT=M.P.find(p=>p.team!==me.team);window.qF=[];const s0=M.shot.bind(M);M.shot=(a,o,d,i,m)=>{const r=s0(a,o,d,i,m);if(a===me)qF.push({t:M.t,i,cone:A9.lastCone,aim:A9.aim,st:A9.range.state().st,who:r[0].who,head:r[0].head,dmg:r[0].dmg});return r};
 /* the longest open line of the map */ {let b=0,q=null;for(const N of M.nav.live.filter((_,i)=>i%7===0)){const p=M.nav.N[N];for(let a=0;a<6.28;a+=.2){const h=M.w.ray([p.x,p.y+.4,p.z],[Math.cos(a),0,Math.sin(a)],80),h2=M.w.ray([p.x,p.y+1.6,p.z],[Math.cos(a),0,Math.sin(a)],80),d=Math.min(h?h[0]:80,h2?h2[0]:80);if(d>b){b=d;q=[p.x,p.y,p.z,a]}}}window.qL=[...q,b]}
 window.qHome=(d,y)=>{M.over=null;M.tl=1e9;M.A=M.B=0;Object.assign(me,{x:qL[0],y:qL[1],z:qL[2],vx:0,vy:0,vz:0,yaw:qL[3],hp:150,dead:0,cr:0});Object.assign(qT,{x:me.x+Math.cos(qL[3])*d,y:me.y,z:me.z+Math.sin(qL[3])*d,vx:0,vy:0,vz:0,hp:150,dead:0,prot:0,cr:0,armor:0,suit:0,vest:0});me.pitch=Math.atan2((y==null?1.3:y)-1.6,d);A9.look(0,0)};
 window.qTake=()=>{A9.trigger(false);A9.ads(false);S9(120);A9.range.ammo(1);S9(20)};return qL}"""
GUNS="OPX_DATA.WP.filter(w=>w[2]==='sn').map(w=>['sn|'+w[0],w[3]])"
ONE="""(id)=>{const o={id},R=A9.range,me=A9.me,M=A9.M;qTake();qHome(12);o.man=R.state().man;o.A=A9.aims.in;o.recoil=0;
 const hold=()=>R.root.children[0].quaternion.clone();A9.ads(true);S9(qHZ);const full=hold(),c1=A9.spread().cone;A9.ads(false);S9(qHZ);o.hip=A9.spread().cone;o.aimed=c1;o.still=[];
 A9.ads(true);let k=0;o.path=[];while(k<qHZ&&A9.aim<.9999){S9(1);k++;o.path.push([k/qHZ,A9.aim,A9.spread().cone,2*Math.acos(Math.min(1,Math.abs(hold().dot(full))))])}o.up=k/qHZ;o.first=o.path[0][1]>0;
 {const q=o.path.find(p=>p[2]<=c1*1.02+1e-5);o.sharp=q?q[0]:null;o.off=q?q[3]:null;o.sharpE=q?q[1]:null}o.path=o.path.filter((_,i)=>i%8===0);
 /* interrupted halfway and taken up again */A9.ads(false);S9(qHZ);A9.ads(true);S9(Math.round(o.up*qHZ*.5));A9.ads(false);S9(6);const e0=A9.aim;A9.ads(true);S9(1);o.again=A9.aim>=e0;k=1;while(k<qHZ&&A9.aim<.9999){S9(1);k++}o.againT=k/qHZ;
 /* the bolt: the finger never rests */qHome(12,3.2);R.ammo(1);S9(60);qF.length=0;const y0=me.pitch;let pk=0,b9=0;for(let i=0;i<qHZ*3.2;i++){A9.trigger(i%4<2);S9(1);qT.hp=150;if(qF.length===1){const v=Math.abs(A9.rc.p);pk=Math.max(pk,v);if(!b9&&v>pk*.999)b9=0;if(v<pk*.1&&pk>.005&&!b9)b9=M.t-qF[0].t}}A9.trigger(false);o.gap=qF.slice(1).map((f,i)=>f.t-qF[i].t);o.eye=qF.map(f=>+f.aim.toFixed(2));o.kick=pk;o.back=b9;S9(qHZ*1.5);
 return o}"""
QS="""([id,d,when,N,mv])=>{const R=A9.range,me=A9.me;qTake();let hit=0,kill=0,head=0,ts=0;const cs=[];for(let i=0;i<N;i++){A9.ads(false);S9(Math.round(qHZ*1.7));R.ammo(1);qHome(d);qF.length=0;if(mv){A9.inp.mx=mv;S9(Math.round(qHZ*.35));const y=me.yaw;me.x=qL[0];me.z=qL[2];void y}if(when>0)A9.ads(true);let k=0;while(when>0&&A9.aim<when&&k<qHZ){S9(1);k++;qT.x=me.x+Math.cos(qL[3])*d;qT.z=me.z+Math.sin(qL[3])*d}me.x=qL[0];me.z=qL[2];qT.x=me.x+Math.cos(qL[3])*d;qT.z=me.z+Math.sin(qL[3])*d;A9.trigger(true);S9(3);A9.trigger(false);A9.inp.mx=0;const f=qF[0];if(f){ts+=k/qHZ;cs.push(f.cone);if(f.who>0)hit++;if(f.head)head++;if(qT.dead>0||qT.hp<=0)kill++}qT.dead=0}return {hit,kill,head,N,t:ts/N,cone:cs.reduce((a,b)=>a+b,0)/cs.length}}"""
PART="""(id)=>{const R=A9.range,me=A9.me,o={};for(const[k,y]of[['head',1.6],['chest',1.25],['belly',.85],['legs',.45]]){A9.ads(false);S9(200);R.ammo(1);qHome(20,y);A9.ads(true);S9(60);qF.length=0;A9.trigger(true);S9(3);A9.trigger(false);o[k]=qF[0]?[Math.round(qF[0].dmg*10)/10,qT.dead>0||qT.hp<=0]:0;qT.dead=0}return o}"""
SWAP="""()=>{const R=A9.range,o={};A9.ads(false);S9(200);R.ammo(1);qHome(20,3);S9(30);A9.trigger(true);S9(3);A9.trigger(false);S9(18);qF.length=0;A9.swap(1);let k=0;while(k<300&&R.state().st!=='idle'){S9(1);k++}A9.swap(0);k=0;while(k<400&&(R.state().st==='swap'||!A9.me.gun.startsWith('sn|'))){S9(1);k++}S9(2);o.cyc=R.state().st==='cycle';k=0;A9.trigger(true);while(k<360&&!qF.length){S9(1);k++}A9.trigger(false);o.wait=k/qHZ;o.n=qF.length;o.none=!qF.some(f=>f.st==='cycle');
 S9(240);R.ammo(1);S9(60);A9.ads(true);S9(12);A9.swap(1);S9(12);const a=A9.aim;A9.swap(0);S9(240);qF.length=0;A9.trigger(true);S9(3);A9.trigger(false);o.mid=qF.length===1&&qF[0].aim>.99;o.e=a;
 /* tap close to the end, and one early in the bolt */S9(240);R.ammo(1);S9(30);qF.length=0;A9.trigger(true);S9(3);A9.trigger(false);let t=0;while(R.state().st==='cycle'&&t<200){S9(1);t++}qF.length=0;S9(60);A9.trigger(true);S9(3);A9.trigger(false);S9(t-3-18);qF.length=0;A9.trigger(true);S9(2);A9.trigger(false);k=0;while(k<120&&!qF.length){S9(1);k++}o.tapT=k/qHZ;S9(40);o.tap=qF.length;S9(240);R.ammo(1);S9(30);A9.trigger(true);S9(3);A9.trigger(false);S9(20);qF.length=0;A9.trigger(true);S9(2);A9.trigger(false);S9(200);o.soon=qF.length;A9.ads(false);return o}"""
ONE_ROUND={'sn|MORS'};READY=.94
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_context(viewport={'width':640,'height':360},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:'textContent' in str(e) or er.append(str(e)[:250]));pg.set_default_timeout(400000);pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')")
    pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');line=pg.evaluate(OPEN,'sn|AI AWM');G=pg.evaluate(GUNS)
    A=['sn|'+k for k in "KG-7 Vulcan|VS Recon|Hawker HX|Strider 300|LW3A1 Frostline|AI AX50 (MWIII)|MORS|Barrett MRAD|AI AX50 (MWII)|FJX Imperium|Remington 700|LW3 - Tundra|Karabiner 31|AI AX50 (MW19)|LR 7.62|Zastava M93|LA-B 330|Victus XMR|JG-90|AI AWM|Sako TRG-42|FN Ballista|VKS Vykhlop|AI AWS|R700 Chassis|Kestrel LR1".split('|')]
    R={}
    for g in A+['sn|Relay L5','sn|HDR','mk|Mauser Kar98k']:
        pg.evaluate(OPEN,g);R[g]=pg.evaluate(ONE,g)
        if ME:print(json.dumps({k:v for k,v in R[g].items() if k!='path'}),flush=True)
    E={}
    for g in ['sn|AI AWM','sn|Remington 700','sn|AI AX50 (MWIII)']:
        pg.evaluate(OPEN,g)
        for nm,q in (('early',[g,25,READY,24,0]),('half',[g,25,.5,24,0]),('hip',[g,25,0,24,0]),('walk',[g,25,READY,24,1]),('far',[g,60,READY,24,0])):E[g+' '+nm]=pg.evaluate(QS,q)
        E[g+' part']=pg.evaluate(PART,g);E[g+' swap']=pg.evaluate(SWAP)
    if ME:
        print('line',line);print(json.dumps(R['sn|AI AWM']['path']))
        for k in E:print(k,json.dumps(E[k]))
        print(er);b.close();sys.exit()
    B=[R[g] for g in A];f=lambda F:[(r['id'],F(r)) for r in B if not F(r)]
    ck('all 26 bolt rifles are worked by hand on screen too',all(r['man']=='bolt' for r in B),[r['id'] for r in B if r['man']!='bolt'])
    ck('the sight starts to rise with the press',all(r['first'] for r in B))
    ck('the time to the eye is the one of the table, to a step of the clock',all(abs(r['up']-r['A'])<.02 for r in B),[(r['id'],r['up'],r['A']) for r in B])
    ck('exact .18 to .33 s after the press',all(r['sharp'] and .18<=r['sharp']<=.33 for r in B),[(r['id'],r['sharp']) for r in B])
    ck('when the shot is exact the scope stands within .004 rad of where it ends, and before that the shot is not exact',all(r['off']<.004 and r['sharpE']>=.93 for r in B),[(r['id'],r['off'],r['sharpE']) for r in B])
    ck('wide from the hip, exact in the scope',all(r['hip']>.06 and r['aimed']<.0006 for r in B))
    ck('broken off halfway and taken up again: goes on from where it was, no wait',all(r['again'] and r['againT']<r['up'] for r in B),[(r['id'],r['up'],r['againT']) for r in B])
    ck('the bolt: with a finger that never rests one shot in .85 to 1.25 s, every time the same, with the sight still up',all((len(r['gap'])>0 and .85<min(r['gap']) and max(r['gap'])<1.25 and max(r['gap'])-min(r['gap'])<.04 and min(r['eye'])>.99) or r['id'] in ONE_ROUND for r in B),[(r['id'],r['gap'],r['eye']) for r in B])
    ck('the view climbs and is back before the next shot',all(.02<r['kick']<.06 and 0<r['back']<.85 for r in B),[(r['id'],r['kick'],r['back']) for r in B])
    for g in ['sn|AI AWM','sn|Remington 700','sn|AI AX50 (MWIII)']:
        q=E[g+' early'];ck(g+': fired the moment the scope stands, at the chest, 25 m: every shot hits and kills',q['hit']==q['kill']==24,q)
        q=E[g+' far'];ck(g+': the same at 60 m',q['hit']==q['kill']==24,q)
        q=E[g+' half'];ck(g+': halfway up it often misses',q['hit']<18,q);q=E[g+' hip'];ck(g+': from the hip at 25 m rarely more than chance',q['hit']<9,q)
        q=E[g+' walk'];ck(g+': walking works, less exact than standing',q['hit']>=20 and q['cone']>E[g+' early']['cone']*2,q)
        q=E[g+' part'];ck(g+': fired through the trigger: head and upper body kill, belly and legs do not, legs less',q['head'][1] and q['chest'][1] and not q['belly'][1] and not q['legs'][1] and q['belly'][0]>q['legs'][0]>70,q)
        q=E[g+' swap'];ck(g+': pistol and back in the middle of the bolt: the bolt is worked again before it fires, and it does fire',q['cyc'] and q['wait']>.8 and q['n']==1 and q['none'],q)
        ck(g+': changing guns while the scope comes up: down, up again, aims and fires',q['mid'],q);ck(g+': pressed just before the bolt closes: one shot, as soon as it is shut',q['tap']==1 and q['tapT']<.3 and q['soon']==0,q)
    ck('self-loading, heavy and marksman rifles as before',abs(R['sn|Relay L5']['up']-.383)<.01 and max(R['sn|Relay L5']['gap'])<.21 and R['sn|HDR']['up']>.45,[R['sn|Relay L5']['up'],R['sn|HDR']['up']])
    ck('no errors',not er,er);b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
