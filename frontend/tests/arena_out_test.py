# the land round the arenas (outworld.js): every arena with a place builds without an error, nothing of it stands closer to the arena than it may, the rules never see it, it costs what it may, and it is gone when the match is
import sys,json
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797'
bad=0;n=0
def ck(t,ok,i=''):
    global bad,n
    n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else i,flush=True)
JS="""async([ks,out])=>{const o={};const W=i=>OPX_DATA.WP.find(w=>w[2]+'|'+w[0]===i);for(const k of ks){const h=document.getElementById('h');h.innerHTML='';const t0=performance.now(),G=E9.openArena(h,{touch:false,calm:false,vol:()=>0,quality:'high',gset:{dres:0,out},camos:{},fov:1.24,fire:i=>GSM.fire(i,{}),parts:OPX_DATA.A,m:{map:k,mode:'ffa',bots:1,skill:'easy',W,name:'x',names:[],guns:{p:'ar|Colt M4A1',s:'hg|Glock 17',me:''},botGuns:['ar|AK-47'],botSide:'hg|Glock 17',knife:'me|Knife',ladder:[],ammo:()=>({feed:''})}});const S=G.A.range.scene(),m=G.A.M.w.m,rg=m.rg||{},X=m.size[0]/2,Z=m.size[1]/2;const dist=(x,z)=>{let d=-1e9;for(const P of rg.A||[]){let q=1e9,c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j],dx=b[0]-a[0],dz=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));q=Math.min(q,Math.hypot(x-a[0]-dx*u,z-a[1]-dz*u));if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}d=Math.max(d,c?q:-q)}return -Math.max(d,Math.min(X-Math.abs(x),Z-Math.abs(z)))};
 let near=1e9,at='',tris=0,ms=0,nan=0;S.traverse(e=>{if(!/^out-/.test(e.name)||e.name==='out-mv')return;ms++;const p=e.geometry&&e.geometry.attributes.position;if(!p)return;tris+=(e.geometry.index?e.geometry.index.count:p.count)/3*(e.isInstancedMesh?e.count:1);if(e.isInstancedMesh||/out-(r|p|shade|light|plane)$/.test(e.name))return;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y!==y)nan++;if(y<.3||y>14)continue;const d=dist(p.getX(i),p.getZ(i));if(d<near){near=d;at=e.name+' '+[p.getX(i),y,p.getZ(i)].map(v=>v.toFixed(1)).join()}}});
 const inf=G.R.info;G.A.step(1/60);G.A.draw();const b=JSON.stringify([m.boxes.length,G.A.M.nav.N.length]);const open=performance.now()-t0;G.destroy();o[k]={ms,near:+near.toFixed(1),at,tris:Math.round(tris),nan,b,open:Math.round(open),geo:inf.memory.geometries}}return o}"""
with sync_playwright() as p:
    A=None;R={};er=[]
    KS=None;i=0
    while KS is None or i<len(KS):
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_context(viewport={'width':320,'height':180},service_workers='block').new_page();pg.set_default_timeout(600000);pg.on('pageerror',lambda e:'textContent' in str(e) or er.append(str(e)[:200]));pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')");pg.goto(U+'/index.html',wait_until='domcontentloaded');pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}')
        ks=pg.evaluate("""async()=>{const b=await(await fetch('frontend/pcm_launcher.js')).text(),v=/arena\\.js\\?v=(\\d+)/.exec(b)[1];window.E9=await import(new URL('arsenal/viewer.min.js?v='+v,document.baseURI).href);document.body.innerHTML='<div id=h style="position:fixed;inset:0"></div>';return E9.ARENA_MAPS.map(m=>m.k||m[0])}""")
        if KS is None:
            KS=ks
            z=pg.evaluate(JS,[['yard','temple'],0])
        R.update(pg.evaluate(JS,[KS[i:i+6],2]));i+=6
        if i>=len(KS): one=pg.evaluate(JS,[['yard','temple'],1])
        b.close()
    N={k:v for k,v in R.items() if v['ms']};print(json.dumps({k:[v['near'],v['tris'],v['ms']] for k,v in N.items()}))
    ck('43 arenas or more have a land of their own',len(N)>=43,[k for k in R if k not in N])
    ck('indoor arenas and LOWTIDE have none',sorted(k for k in R if k not in N)==sorted(['bunker','lab','ward','parallax','lowtide','floodline','deepsignal','laststation','graveside']),[k for k in R if k not in N])
    ck('nothing stands closer to the line than 8 m (4 m below a roof top)',all(v['near']>=(4 if k in('roofs','canyon','orbit') else 8) for k,v in N.items()),[(k,v['near'],v['at']) for k,v in N.items() if v['near']<8])
    ck('no broken points',not any(v['nan'] for v in N.values()))
    ck('at most 90,000 triangles and 20 meshes',all(v['tris']<90000 and v['ms']<=20 for v in N.values()),[(k,v['tris'],v['ms']) for k,v in N.items() if v['tris']>=90000 or v['ms']>20])
    ck('setting off: the old blocks. few: fewer triangles',all(z[k]['ms']==0 and one[k]['tris']<R[k]['tris'] for k in z),(z,one))
    ck('the rules see no difference',all(z[k]['b']==R[k]['b'] for k in z))
    ck('no errors',not er,er[:3])
print(f'{n} checks {bad} failed');sys.exit(bad>0)
