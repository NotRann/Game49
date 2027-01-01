"""EXECUTIVE before, during and after the change of aircraft: a picture, draw calls, triangles.
   jet_phases.py   needs a page server on 8797. Software renderer on a small server: compare the maps with each other, these are not the numbers of a phone or a graphics card."""
import sys,json
from playwright.sync_api import sync_playwright
K=['executive']
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--js-flags=--expose-gc','--enable-precise-memory-info']);c=b.new_context(viewport={'width':960,'height':540},service_workers='block');g=c.new_page();g.set_default_timeout(200000);g.route(lambda u:'localhost' not in u,lambda r:r.abort());g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
    g.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')");g.goto('http://localhost:8797/index.html');g.wait_for_selector('#pcmHQ.ui');g.evaluate("PCM.late.ready")
    g.evaluate("async()=>{window.E9=await import(new URL('arsenal/viewer.min.js?v=perf',document.baseURI).href);document.body.innerHTML='<div id=h style=\"position:fixed;inset:0;z-index:2147483647\"></div>'}")
    print(f"{'phase':14}{'picture ms':>12}{'calls':>7}{'tris k':>8}{'geom':>6}{'tex':>5}")
    for k in K:
        r=g.evaluate("""async(k)=>{const h=document.getElementById('h');h.innerHTML='';const W=id=>OPX_DATA.WP.find(w=>w[2]+'|'+w[0]===id),D=E9.ARENA_MAPS.concat(E9.ARENA_STAGES).find(m=>m.k===k),R0=E9.ARENA_MAPS.find(m=>m.k===(D.root||k)),md=D.root||D.only?(R0.only||['tdm'])[0]:'tdm',st=(()=>{const L=R0.op&&R0.op[md];if(!L)return 0;let w=R0.k;for(let i=0;i<L.length;i++){if(L[i].w)w=L[i].w;if(w===k)return i}return 0})(),ww=R0.era==='ww2',P=ww?'br|M1 Garand':'ar|Colt M4A1',P2=ww?'mk|Lee-Enfield No.4':'ar|AK-47',S2=ww?'hg|Colt M1911A1':'hg|Glock 17';gc();const h0=performance.memory.usedJSHeapSize,t0=performance.now();
          const G=E9.openArena(h,{touch:false,calm:false,vol:()=>0,quality:'mid',camos:{},fov:1.24,fire:id=>GSM.fire(id,{}),parts:OPX_DATA.A,m:{map:k,mode:md,stage:st,root:R0.k,front:0,bots:15,skill:'mid',W,name:'x',names:[],guns:{p:P,s:S2},botGuns:[P,P2],botSide:S2,base:i=>i,ammo:(id,a)=>{const r=AMMO.row(id);return r?{cap:AMMO.cap(id,a),spare:r.spare,hand:r.hand,feed:r.feed}:{cap:0,spare:0,hand:0}},knife:'me|Knife',ladder:[]}});G.A.draw();const open=performance.now()-t0,M=G.A.M;M.cd=0;M.P[0].prot=1e9;for(let i=0;i<240;i++)M.step(1/60,{mx:0,mz:0});
          for(let i=0;i<300;i++)M.step(1/60,{mx:0,mz:0});const me=M.P[0],S=M.jet.S,I=G.R.info,out=[];I.autoReset=false;
          for(const [n,ph,u,ride,x,z,yaw] of [['before',0,0,0,-20,-20,0],['alarm',1,13,0,-20,-20,1.2],['lines open',2,3,0,-20,-20,1.2],['on the line',2,3,.5,0,0,1.57],['falling',3,5,0,-3,17.6,-2.2],['after',3,60,0,-20,21,0]]){
            const put=()=>{M.over=null;S.ph=ph;S.t0=M.t-u;S.n=99;S.R=ride?[{i:0,k:1,t:M.t-4.4*ride}]:[];if(!ride){me.zip=0;Object.assign(me,{x,y:.02,z,vx:0,vz:0})}me.yaw=yaw;me.pitch=0;me.dead=0;me.hp=150};M.t=Math.max(M.t,300);
            for(let i=0;i<4;i++){put();G.A.step(1/60)}G.A.draw();let pic=0,calls=0,tris=0;for(let i=0;i<6;i++){put();I.reset();const a=performance.now();G.A.step(1/60);G.A.draw();G.R.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4));pic+=(performance.now()-a)/6;calls+=I.render.calls/6;tris+=I.render.triangles/6000}out.push([n,pic,calls,tris,I.memory.geometries,I.memory.textures])}
          return out}""",k)
        for n,a,b9,t,q,x in r:print(f"{n:14}{a:12.0f}{b9:7.0f}{t:8.0f}{q:6}{x:5}",flush=True)
    b.close()
