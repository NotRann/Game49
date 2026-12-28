"""Takes the pictures of the arenas from the running game, with the cameras of their introductions: img/map/arena/<key>.jpg (1280×720). They stand in until the owner has other pictures; those simply replace the files.
Needs a server on the repository: arena_art.py [url] [part of a key] [folder] [shot] [night]"""
import sys,os
from playwright.sync_api import sync_playwright
from PIL import Image
import io
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798';only=sys.argv[2] if len(sys.argv)>2 else '';out=sys.argv[3] if len(sys.argv)>3 else 'img/map/arena';shot=sys.argv[4] if len(sys.argv)>4 else '';night=len(sys.argv)>5
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':1280,'height':720},service_workers='block');pg=c.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.set_default_timeout(120000)
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')");pg.goto(U+'/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(500)
    keys=pg.evaluate("""async()=>{const b=await(await fetch('frontend/pcm_launcher.js')).text(),v=/arena\\.js\\?v=(\\d+)/.exec(b)[1];const m=await import(new URL('arsenal/viewer.min.js?v='+v,document.baseURI).href),s=await import(new URL('arsenal/arena_show.js?v='+v,document.baseURI).href);window.E9=m;window.S9=s;document.body.innerHTML='<div id=h style="position:fixed;inset:0;z-index:2147483647"></div>';return m.ARENA_MAPS.map(m=>m.k)}""")
    for k in keys:
        if only not in k: continue
        pg.evaluate("""([k,sh,ni])=>{if(window.G9)G9.destroy();const h=document.getElementById('h');h.innerHTML='';const W=id=>OPX_DATA.WP.find(w=>w[2]+'|'+w[0]===id);window.G9=E9.openArena(h,{touch:false,calm:false,vol:()=>0,quality:'ultra',camos:{},fov:1.24,fire:(id)=>GSM.fire(id,{}),parts:OPX_DATA.A,m:{map:k,mode:'tdm',front:0,night:ni,bots:7,skill:'mid',W,name:'x',names:[],guns:{p:'ar|Colt M4A1',s:'hg|Glock 17'},botGuns:['ar|AK-47','ar|Colt M4A1'],botSide:'hg|Glock 17',knife:'me|Knife',ladder:[]}});const S=(S9.MAP[k]||E9.ARENA_MAPS.find(q=>q.k===k).show).shots,i=sh===''?0:+sh,q=S[i],u=sh===''?.72:.6,mix=(a,b)=>a.map((v,j)=>v+(b[j]-v)*u),f=[mix(q[0],q[1]),mix(q[2],q[3])];G9.A.film(()=>f);if(G9.A.field)G9.A.field.now();for(let i=0;i<4;i++)G9.A.step(1/60);G9.A.draw()}""",[k,shot,1 if night else 0]);pg.evaluate("G9.A.draw()")
        im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB');os.makedirs(out,exist_ok=True);im.save(f"{out}/{k}{'_night' if night else ''}.jpg",quality=80,progressive=True);print(k,os.path.getsize(f"{out}/{k}{'_night' if night else ''}.jpg")//1024,'kB',flush=True)
