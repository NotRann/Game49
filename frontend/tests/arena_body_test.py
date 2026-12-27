"""The player's own body and the magazines on it. python3 frontend/tests/arena_body_test.py URL"""
import os,sys,json
_d=os.path.dirname(os.path.abspath(__file__));F=os.path.join(_d,'arena_train_test.py');s=open(F).read()
exec(s[s.index('import sys'):s.index("    OPEN=")].replace('__file__','F')+'''
    pg=go(640,360,False)
    pg.evaluate("""()=>{const o=PCM.arenafps._state().opt;o.map='yard';o.mode='tdm';o.bots=3;o.q='high';o.g={};o.night=0;PCM.arenafps._start();afHalt();const A=A9();A.M.cd=0;A.M.think=()=>{};A.me.prot=1e9;
      window.AT=(p,y)=>{Object.assign(A.me,{x:0,y:0,z:12,vx:0,vz:0,yaw:y||.3,pitch:p});A.look(0,0)};window.D3=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);window.ALL9=()=>{const b=A.bag();return b.n+b.mags.reduce((x,y)=>x+y,0)+b.res};window.IDLE=()=>{let i=0;while(A.inp.busy&&i++<900)A.step(1/60);for(let j=0;j<20;j++)A.step(1/60)};
      window.HEAD=(f,b)=>{f.head.updateWorldMatrix(true,false);const e=f.head.matrixWorld.elements,E=A.M.eyeOf(b);return +(e[13]-E[1]).toFixed(3)};AT(0);for(let i=0;i<30;i++)A.step(1/60)}""")
    r=pg.evaluate("""()=>{const A=A9(),f=A.figures[0];return {on:A.own.on,n:A.figures.length,p:A.M.P.length,off:f.rg.s.off,view:f.rg.M.map(e=>e.layers.mask),whole:f.r2.s.off,sun:f.r2.M.map(e=>e.layers.mask),same:f.r2.s.bones[0]===f.rg.s.bones[0]}}""")
    ck('he has a body, one of all the figures',r['on'] and r['n']==r['p'],r['n'])
    ck('what the eye draws has no head and no arms, what the sun sees is whole, and both hang on the same joints',r['off'].count(0)==6 and not r['whole'] and r['same'] and all(m&1 for m in r['view']) and all(not m&1 and m&128 for m in r['sun']) and sum(1 for m in r['sun'] if m&64)==2,r)
    # his body goes where he goes
    r=pg.evaluate("""()=>{const A=A9(),f=A.figures[0],R=[];AT(-1.2);A.inp.mz=1;for(let i=0;i<50;i++){A.step(1/60);R.push([f.legs[0][0].rotation.z,f.legs[1][0].rotation.z,Math.hypot(f.g.position.x-A.me.x,f.g.position.z-A.me.z)])}A.inp.mz=0;for(let i=0;i<40;i++)A.step(1/60);const a=R.map(x=>x[0]),b=R.map(x=>x[1]);return {l:[Math.min(...a),Math.max(...a)],r:[Math.min(...b),Math.max(...b)],far:Math.max(...R.map(x=>x[2])),still:Math.abs(f.legs[0][0].rotation.z)}}""")
    ck('walking moves both legs, standing does not',r['l'][1]-r['l'][0]>.5 and r['r'][1]-r['r'][0]>.5 and r['still']<.1,r);ck('the trunk stays under the eye',r['far']<.36,r['far'])
    r=pg.evaluate("""()=>{const A=A9(),M=A.M,f=A.figures[1],b=M.P[1],R={};const T=(k,q)=>{Object.assign(b,{x:0,y:0,z:12,vx:0,vz:0,vy:0,on:true,cr:0,pr:0,su:0,slide:0,pitch:0,hp:100,dead:0},q);for(let i=0;i<60;i++)f.pose(b,1/60,M.w);R[k]=HEAD(f,b)};T('stand',{});T('kneel',{cr:1});T('slide',{cr:1,slide:.5,vx:8});T('prone',{pr:1,cr:1});T('back',{su:1,cr:1});b.y=60;b.cr=b.su=b.pr=0;return R}""")
    ck('the head that is seen is where the head that can be hit is, in every posture',all(abs(v)<.1 for v in r.values()),r)
    # pictures: looking ahead nothing of it, looking down a good part
    SH="""([p,on])=>{const A=A9();afST().G&&0;A.graphics&&0;AT(p);for(let i=0;i<20;i++)A.step(1/60);const f=A.figures[0];const vis=f.rg.M.map(e=>e.visible);const px=()=>{A.draw();A.draw();const c=afST().G.R.domElement,x=document.createElement('canvas');x.width=160;x.height=90;const g=x.getContext('2d');g.drawImage(c,0,0,160,90);return g.getImageData(0,0,160,90).data};const a=px();f.rg.M.forEach(e=>{e.visible=false});(f.mg9||[]).forEach(e=>{e.visible=false});const b=px();f.rg.M.forEach((e,i)=>{e.visible=vis[i]});(f.mg9||[]).forEach(e=>{e.visible=true});let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>20)n++;return n/(160*90)}"""
    a=pg.evaluate(SH,[0,1]);b9=pg.evaluate(SH,[-1.3,1]);pg.evaluate("()=>A9().ads(true)");c=pg.evaluate(SH,[0,1]);pg.evaluate("()=>{A9().ads(false);for(let i=0;i<30;i++)A9().step(1/60)}")
    ck('looking ahead and aiming, nothing of the body is in the way',a<.002 and c<.002,[a,c]);ck('looking down it fills a part of the picture',b9>.03,round(b9,3))
    # magazines
    LOG="""([id,mode])=>{const A=A9(),sg=id.startsWith('sg|');{const d=A.M.put({k:'gun',id,att:{},cap:30,hand:sg?1:0,n:sg?5:12,mags:sg?[]:[30,30],res:sg?9:0},A.me,{a:0,v:0,force:1});A.pick(d);A.M.drops=[]}IDLE();AT(-.2);const out={id,kind:0};A.trigger(true);if(mode==='empty'){let i=0;while(A.bag().n>0&&i++<2400){if(i%12===0){A.trigger(false)}else if(i%12===2)A.trigger(true);A.step(1/60)}}else for(let i=0;i<14;i++)A.step(1/60);A.trigger(false);IDLE();AT(-.2);out.sum0=ALL9();out.full0=A.own.full();out.n0=A.bag().n;A.reload(0,0);let near={chest:9,belt:9,big:9},T=0,k=0;while(T++<1500){A.step(1/60);const h=A.own.hand();for(const q of ['chest','belt','big'])for(let i=0;i<3;i++)near[q]=Math.min(near[q],D3(h,A.own.pouch(q,i)));if(!A.inp.busy&&T>30&&++k>20)break}out.near=near;out.sum1=ALL9();out.n1=A.bag().n;out.full1=A.own.full();return out}"""
    KIND=[('ar|Colt M4A1','chest'),('ar|AK-47','chest'),('smg|HK MP5A3','chest'),('hg|Glock 17','belt'),('lmg|M60','big'),('lmg|RPD','big'),('sg|Remington 870','')]
    ids=pg.evaluate("()=>Object.keys(window.PCM_OPX_IDS||{}).length");got=[]
    for id,kind in KIND:
        for mode in ('part','empty'):
            try: r=pg.evaluate(LOG,[id,mode])
            except Exception as e: ck(f'{id} {mode}',False,str(e)[:200]);continue
            ck(f'{id}, {mode}: '+(f'the hand goes to the {kind} and ' if kind else '')+'the weapon is loaded',(not kind or r['near'][kind]<.17) and r['n1']>r['n0'],r);ck(f'{id}, {mode}: no round gained'+(' or lost' if kind!='x' and mode=='part' else ''),r['sum1']<=r['sum0'],[r['sum0'],r['sum1']])
    # one weapon only: the copy the body holds is for the sun and the puddles, never for his own eye. After every way of getting another weapon
    r=pg.evaluate("""()=>{const A=A9(),f=A.figures[0],C=A.range.cam,o=[];const see=(n)=>{for(let i=0;i<4;i++)A.step(1/60);let k=0;f.gun.traverse(e=>{if(e.isMesh&&e.layers.test(C.layers))k++});o.push([n,f.gun.children.length,k])};see('start');for(const s of [1,0,1,0]){A.swap(s);IDLE();see('swap')}for(const g of ['smg|HK MP5A3','sn|AI AWM','ar|Colt M4A1']){GET(g);IDLE();see(g)}return o}""")
    ck('one weapon before his eyes, also after changing and picking up',all(x[1]>=1 and x[2]==0 for x in r),r)
    # broken off
    r=pg.evaluate("""()=>{const A=A9();GET('ar|Colt M4A1');IDLE();AT(-.4);A.trigger(true);for(let i=0;i<14;i++)A.step(1/60);A.trigger(false);IDLE();const s0=ALL9(),R=[];for(const w of [10,30,55,80,110]){A.reload(0,0);for(let i=0;i<w;i++)A.step(1/60);A.swap(1);for(let i=0;i<90;i++)A.step(1/60);A.swap(0);IDLE();R.push(ALL9());if(A.bag().noMag){A.reload(0,0);IDLE()}}IDLE();return {s0,R,end:ALL9(),full:A.own.full(),bag:A.bag().mags,n:A.bag().n}}""")
    ck('a reload broken off at five different moments never makes a round',all(x<=r['s0'] for x in r['R']) and r['end']<=r['s0'],r);ck('afterwards the pouches show no more magazines than there are',sum(r['full'])<=len(r['bag']),[r['full'],r['bag']])
    r=pg.evaluate("""()=>{const A=A9(),f=A.figures[0];A.setGfx&&0;A.me.dead=1;A.me.hp=0;for(let i=0;i<6;i++)A.step(1/60);const d=f.g.visible;A.me.dead=0;A.me.hp=150;for(let i=0;i<6;i++)A.step(1/60);return [d,f.g.visible]}""")
    ck('dead he does not see it, alive again he does',r==[False,True],r)
    ck('no errors on the page',not pg.er,pg.er[:3]);b.close()
''')
print(f'{n} checks {bad} failed');sys.exit(bad>0)
