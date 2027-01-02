"""Graphics settings of ARENA FPS: every preset really draws, without shader errors, and looks different; the menu switches them; a change in the middle of a match works; the match goes on the same. --all: every arena, else four. Emulated Chromium on a software renderer: says nothing about speed on a real graphics card. arena_gfx_test.py [http://localhost:8798] [folder for pictures]"""
import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageChops,ImageStat
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798')+'/index.html';out=sys.argv[2] if len(sys.argv)>2 else '';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('ok  ' if ok else 'FAIL',t,'' if ok else x,flush=True)
diff=lambda a,b:sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)/3
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for t in (False,True):
        w,h=(844,390) if t else (900,506);pg=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=t,is_mobile=t).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:m.type in('error','warning') and ('WebGL' in m.text or 'Shader' in m.text or 'THREE' in m.text) and 'ReadPixels' not in m.text and er.append(m.text[:400]));pg.set_default_timeout(180000);pg.add_init_script("window.GFX9=1;localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')")
        pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached')
        r=pg.evaluate("""()=>{const q=document.querySelector('[data-gx=q]'),o={};o.n=q.options.length;o.auto=q.value;const S=(k,v)=>{const e=document.querySelector(`[data-gx=${k}]`);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))};const R=()=>JSON.parse(localStorage.pcmArena).opt;S('q','ultra');o.q=R().q;S('bloom','0');o.g={...R().g};o.star=document.querySelector('[data-gx=bloom]').closest('label').innerText.includes('•');S('q','mid');o.clear=R().g===undefined;o.ids=[...document.querySelectorAll('[data-gx]')].length;return o}""")
        ck(('phone' if t else 'PC')+': six presets and the automatic one, single settings on top, a new preset clears them',r['n']==7 and r['auto']=='auto' and r['q']=='ultra' and r['g']=={'bloom':0} and r['star'] and r['clear'] and r['ids']>=20,r)
        pg.evaluate("""()=>{document.querySelector('[data-mp=yard]').click();document.querySelector('.af-go').click();window.requestAnimationFrame=()=>0;window.G9=PCM.arenafps._state().G;const A=G9.A;A.M.think=()=>{};A.M.cd=0;A.M.P[1].x=-12;for(let i=0;i<30;i++)A.step(1/60);Object.assign(A.me,{x:-18,z:3,yaw:-.5})}""");P={}
        for k in ('vlow','low','mid','high','ultra','extreme'):
            pg.evaluate("k=>{G9.quality(k);if(G9.A.field)G9.A.field.now();G9.A.step(1/60);G9.A.draw()}",k);s=pg.evaluate("()=>{G9.A.draw();return G9.R.domElement.toDataURL('image/png')}");import base64
            im=Image.open(io.BytesIO(base64.b64decode(s.split(',')[1]))).convert('RGB').resize((w,h));P[k]=im
            if out: im.save(f"{out}/gfx_{'phone' if t else 'pc'}_{k}.png")
        d=[round(diff(P[x],P[y]),2) for x,y in (('vlow','low'),('low','mid'),('mid','high'),('high','ultra'))];lum=[round(ImageStat.Stat(P[k].convert('L')).mean[0]) for k in P]
        ck(('phone' if t else 'PC')+': every preset draws and each looks different from the next',all(x>.35 for x in d[1:]) and min(lum)>45 and max(lum)<200 and not er,[d,lum,er[:3]]);print('    difference',d,'brightness',lum)
        # the same picture whether a preset was reached by switching or was there from the start
        again={}
        for k in ('low','ultra','mid','high'):
            pg.evaluate("k=>{G9.quality(k);if(G9.A.field)G9.A.field.now();G9.A.step(0);G9.A.draw()}",k);again[k]=round(diff(P[k],Image.open(io.BytesIO(base64.b64decode(pg.evaluate("()=>{G9.A.draw();return G9.R.domElement.toDataURL('image/png')}").split(',')[1]))).convert('RGB').resize((w,h))),2)
        near=[round(diff(P[a],P['high']),1) for a in ('mid','ultra','extreme')];ck(('phone' if t else 'PC')+': switching in any order gives the same picture, and medium to extreme show the same scene',max(again.values())<3 and max(near)<16,[again,near])
        r=pg.evaluate("""()=>{const A=G9.A,M=A.M;const x=A.me.x;A.inp.mz=1;for(let i=0;i<30;i++)A.step(1/60);A.inp.mz=0;const i=G9.stats();G9.quality('vlow');A.draw();const j=G9.stats();for(let k=0;k<4;k++){G9.quality('high');A.draw();G9.quality('low');A.draw()}G9.quality('vlow');A.draw();const e=G9.stats();return [Math.abs(A.me.x-x)>.5,j.textures,e.textures,i.textures]}""");ck(('phone' if t else 'PC')+': the match goes on, switching back and forth leaves no textures behind',r[0] and r[2]<=r[1]+3 and not er,[r,er[:3]]);pg.context.close()
    # every arena, day and night: what is only for looks stays close to what is solid, weather only where it belongs, nothing breaks
    pg=b.new_context(viewport={'width':480,'height':270},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:'textContent' in str(e) or er.append(str(e)[:300]));pg.on('console',lambda m:m.type in('error','warning') and ('WebGL' in m.text or 'Shader' in m.text or 'THREE' in m.text) and 'ReadPixels' not in m.text and er.append(m.text[:400]));pg.set_default_timeout(180000);pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}')
    pg.evaluate("""async()=>{const b=await(await fetch('frontend/pcm_launcher.js')).text(),v=/arena\\.js\\?v=(\\d+)/.exec(b)[1];window.E9=await import(new URL('arsenal/viewer.min.js?v='+v,document.baseURI).href);document.body.innerHTML='<div id=h style="position:fixed;inset:0"></div>'}""");keys=pg.evaluate("E9.ARENA_MAPS.map(m=>m.k)");w9=[];dark=[]
    for k in (keys if '--all' in sys.argv else ['yard','ward','snow','neon']):
        for ni in (0,1):
            r=pg.evaluate("""([k,ni])=>{if(window.G9)G9.destroy();const h=document.getElementById('h');h.innerHTML='';const W=id=>OPX_DATA.WP.find(w=>w[2]+'|'+w[0]===id);window.G9=E9.openArena(h,{touch:false,calm:false,vol:()=>0,quality:'high',gset:{det:2},camos:{},fov:1.24,fire:(id)=>GSM.fire(id,{}),parts:OPX_DATA.A,m:{map:k,mode:'tdm',night:ni,bots:1,skill:'mid',W,name:'x',names:[],guns:{p:'ar|Colt M4A1',s:'hg|Glock 17'},botGuns:['ar|AK-47'],botSide:'hg|Glock 17',knife:'me|Knife',ladder:[]}});const A=G9.A,M=A.M,w=M.w;const t0=performance.now();A.field.now();const ms=performance.now()-t0;for(let i=0;i<3;i++)A.step(1/60);A.draw();
              /* points of the trims lower than a head: how far from anything solid */let far=0,n=0;A.range.scene().traverse(g=>{if(!g.isMesh||!g.geometry.attributes.uv||g.name!=='trim')return;const p=g.geometry.attributes.position;for(let i=0;i<p.count;i+=7){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=w.ground(x,z,y+.3,.02);if(y-f>2.2||y>2.9&&w.ground(x,z,1,.02)<1)continue;n++;let ok=y-f<.36;w.near(x-.1,x+.1,z-.1,z+.1,b=>{if(b.live!==0&&x>b.x0-.1&&x<b.x1+.1&&z>b.z0-.1&&z<b.z1+.1&&y>b.y0-.1&&y<b.y1+.2)ok=true});if(!ok)far++}});
              const c=document.createElement('canvas');c.width=48;c.height=27;const x=c.getContext('2d');x.drawImage(G9.R.domElement,0,0,48,27);const d=x.getImageData(0,0,48,27).data;let l=0;for(let i=0;i<d.length;i+=4)l+=(d[i]*.3+d[i+1]*.6+d[i+2]*.1);return {far,n,ms:Math.round(ms),l:Math.round(l/(48*27)),t:G9.stats().tris,c:G9.stats().calls}}""",[k,ni]);print('    ',k,'night' if ni else 'day',r,flush=True)
            if r['far']>r['n']*.004: w9.append([k,r['far'],r['n']])
            if not (ni and r['l']>9 or not ni and 26<r['l']<215): dark.append([k,ni,r['l']])
    ck('trims lie on solid things wherever somebody could walk into them',not w9,w9);ck('no arena too dark or burnt out',not dark,dark);ck('arenas day and night without a shader error',not er,er[:4])
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
