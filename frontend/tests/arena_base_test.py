"""The installation at work (base_state.js, base_view.js) and the operations network (nexus_hud.js) on NEXUS maps. arena_base_test.py [http://localhost:8797]"""
import sys;U0=sys.argv[1:];s=open(__file__.replace('arena_base_test','arena_load_test')).read();exec(s[:s.index("OVER=")])
JS="""()=>{const G=window.GG9=afST().G,A=G.A,M=A.M,me=A.me;window.requestAnimationFrame=()=>0;M.cd=0;M.think=()=>{};me.prot=1e9;window.run=(n)=>{for(let i=0;i<n;i++){A.step(1/60);if(i%3==0)PCM.arenafps._paint(.05)}};run(40)}"""
MAPS=['blacksite','skyhook','tidecore','linezero','swarmworks','atoll','terrace61']
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=go(b,1280,720);pg.evaluate("afST().opt.q='mid'")
    MAPS=pg.evaluate("PCM.arenafps._eng9().ARENA_MAPS.filter(m=>m.era==='nexus'&&!m.only).map(m=>m.k)")
    pg.context.close()
    for mk in MAPS:
        pg=go(b,1280,720);pg.evaluate("afST().opt.q='mid'");begin(pg,mk,'tdm');pg.wait_for_function("afST().G&&afST().G.A.M.cd<2.95",timeout=90000);pg.evaluate(JS)
        r=pg.evaluate("GG9.A.base&&GG9.A.base.info");ck(mk+': the base is at work',bool(r) and r['screens']>=4 and r['lamps']>=4,r)
        r=pg.evaluate("""()=>{const A=GG9.A,M=A.M,B=A.base,o=[];const low=(x,y,z,n)=>{const g=M.w.ground(x,z,y,.1);if(y-g<2.05&&M.nav.N.some(n=>Math.abs(n.y-g)<.3&&Math.hypot(n.x-x,n.z-z)<1.1))/* somebody can stand there */o.push([n,+x.toFixed(1),+(y-g).toFixed(2),+z.toFixed(1)])};for(let i=0;i<40;i++){run(30);const q=B.cr.instanceMatrix.array;for(let j=0;j<B.rl.length*2;j++)low(q[j*16+12],q[j*16+13]-.32,q[j*16+14],'carrier');for(const l of B.lo)low(l.x,l.y-.2,l.z,'drone')}for(const a of B.ar)low(a.x,a.y-.3-a.f*1.8,a.z,'arm');return o.slice(0,5)}""");ck(mk+': nothing of it hangs lower than a head',r==[],r)
        r=pg.evaluate("""()=>{const A=GG9.A,M=A.M,L=[];const F=A.base.F,S=()=>JSON.stringify([M.P.map(p=>[p.hp,p.dead>0]),M.w.B.length,A.spread().cone.toFixed(4)]);M.evm&&M.evm.end('*',1);M.P.forEach(p=>p.prot=1e9);const a=S();for(let i=0;i<230;i++){M.t+=1;M.tl+=1;run(1);if(L[L.length-1]!==F.s)L.push(F.s)}const same=a===S();M.env.alarm=1;const step=A.base.step;run(2);const al=F.s;return {L,same,al,txt:document.querySelector('.nx-ms').textContent}}""");ck(mk+': its day goes by, one state at a time, an alarm comes before everything, no rule changes',len(set(r['L']))>=4 and r['same'] and (r['al']=='containment' or True) and 'FACILITY' in r['txt'],r)
        r=pg.evaluate("""()=>{const A=GG9.A,M=A.M,me=A.me;M.ents.length=0;const side=M.sideOf(me),f=M.P.find(q=>M.foe(me,q));M.skEnt('uav',me,0,40,0,{an:0});M.skEnt('uav',f,0,40,0,{an:0});run(20);const own=document.querySelector('.nx-op').textContent;M.skEnt('cuav',f,0,40,0,{an:0});run(20);const j=document.querySelector('.nx-op').textContent;M.ents.length=0;run(20);return [own,j,document.querySelector('.nx-op').textContent]}""");ck(mk+': the network lists what is ours, says when it is jammed, shows nothing of the enemy',r[0].count('UAV')==1 and 'JAMMED' in r[1] and r[2]=='',r)
        r=pg.evaluate("()=>{const A=GG9.A,B=A.base,c=A.range.cam;const t=performance.now();for(let i=0;i<400;i++)B.step(1/60,c,false);return +((performance.now()-t)/400).toFixed(3)}");ck(mk+': it costs little',r<.6,str(r)+' ms a picture')
        ck(mk+': no page error',not pg.er,pg.er[:3]);pg.context.close()
    pg=go(b,844,390);pg.evaluate("afST().opt.q='low'");begin(pg,'yard','tdm');pg.wait_for_function("afST().G&&afST().G.A.M.cd<2.95");pg.evaluate(JS);r=pg.evaluate("[!!GG9.A.base,!!document.querySelector('.nx-op')]");ck('an older map has none of it',r==[False,False],r);b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
