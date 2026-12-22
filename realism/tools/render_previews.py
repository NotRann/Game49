"""Menu images made from the real map data: <map>_plan.jpg = tactical layout (secret routes NOT marked), <map>.jpg = close crop of the same map."""
import base64,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageEnhance
CROP={'yard':(520,420),'ware':(480,200),'roof':(620,80),'vill':(620,330),'night':(620,340),'metro':(420,420),'checkpoint':(620,360),'oldquarter':(560,400),'quarry':(520,430),'powerstation':(480,60)}
JS="""([map,nv])=>{window.__sdr=0;const r=__rlm;r.start(Object.assign(r.demoCfg(1),{seed:1,mode:'tdm',map,nv,novar:1}));(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.deploy():document.getElementById('bGo').click());const c=document.createElement('canvas');c.width=2000;c.height=1240;const d=c.getContext('2d');d.fillStyle=r.FLOOR();d.fillRect(0,0,2000,1240);d.drawImage(r.dec(),0,0);
for(const v of r.cover()){const M=r.MAT[v.mat];d.fillStyle='rgba(0,0,0,.35)';d.fillRect(v.x+5,v.y+6,v.w,v.h)}for(const v of r.cover()){const M=r.MAT[v.mat];d.fillStyle=M.c;d.fillRect(v.x,v.y,v.w,v.h);d.fillStyle=M.c2;d.fillRect(v.x+3,v.y+3,Math.max(2,v.w-6),Math.max(2,v.h-6));if(v.mat==='b'){d.fillStyle='#fbbf24';d.fillRect(v.x+v.w/2-2.5,v.y+3,5,v.h-6)}const q=RLM_ART.prims(v);if(q)RLM_ART.ctx(d,q)}
for(const h of r.ENV.E.hid)if(h.room)RLM_ART.ctx(d,RLM_ART.roof(h));return c.toDataURL('image/png')}"""
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('http://localhost:8797/realism.html?n=1');pg.wait_for_function('window.__rlm&&__rlm.ENV');pg.wait_for_timeout(900)
    for k,(x,y) in CROP.items():
        im=Image.open(io.BytesIO(base64.b64decode(pg.evaluate(JS,[k,'std']).split(',')[1]))).convert('RGB')
        ImageEnhance.Brightness(im.resize((1000,620),Image.LANCZOS)).enhance(1.15).save(f'img/menu/maps/{k}_plan.jpg',quality=80)
        c=im.crop((x,y,x+760,y+440)).resize((456,264),Image.LANCZOS);c=ImageEnhance.Color(ImageEnhance.Brightness(c).enhance(1.2)).enhance(1.2);c.save(f'img/menu/maps/{k}.jpg',quality=80)
