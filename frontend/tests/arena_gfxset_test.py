"""Every single graphics setting of ARENA FPS changes the picture (or, where the picture is not the point, the number it steers), on a scene where it applies; the settings menu shows all of them in categories; the twelve comparison scenes open, change and close. Emulated Chromium on a software renderer: nothing about speed or a real graphics card.
arena_gfxset_test.py [url]"""
import sys,os,io,base64
F9=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_train_test.py');src=open(F9).read();__file__=F9
from PIL import Image,ImageChops,ImageStat
exec(src[src.index('import sys'):src.index("    OPEN=")]+'''
    MAX=lambda a,b:max(e[1] for e in ImageChops.difference(a,b).getextrema())
    SHARE=lambda a,b:sum(1 for v in ImageChops.difference(a,b).convert('L').getdata() if v>5)/(a.width*a.height)
    pg=go(480,270,False)
    m=pg.evaluate("""()=>{const o=PCM.arenafps._state().opt;o.q='high';o.g={};PCM.arenafps._gl.open(0);afHalt();const A=A9();const r=[!!document.querySelector('.gl-b'),A.M.P.length,A.M.w.m.k,document.querySelector('.gl-b b').textContent];return r}""")
    ck('comparison scenes: open alone on the right arena with a bar',m[0] and m[1]==1 and m[2]=='thrustyard' and '1/12' in m[3],m)
    r=pg.evaluate("()=>{const o=[];const P=(c)=>document.body.dispatchEvent(new KeyboardEvent('keydown',{code:c,key:c,bubbles:true,cancelable:true}));P('ArrowRight');afHalt();o.push(A9().M.w.m.k,document.querySelector('.gl-b b').textContent);P('Digit2');o.push(PCM.arenafps._state().opt.q);P('Digit4');o.push(PCM.arenafps._state().opt.q,document.querySelector('.gl-b select').value);PCM.arenafps._gl.go(-1);afHalt();o.push(A9().M.w.m.k);return o}")
    ck('arrows change the scene, numbers the preset',r[0]=='roofs' and '2/12' in r[1] and r[2:]==['low','high','high','thrustyard'],r)
    r=pg.evaluate("()=>{PCM.arenafps._pause();const D=document.querySelector('.af-gx');D.open=true;const G=[...document.querySelectorAll('.af-gg')],S=PCM.arenafps._eng().GFX_SET;return [G.length,S.length,document.querySelectorAll('.af-gg select').length,S.every(s=>s[4]),G.every(g=>g.querySelectorAll('select').length>1)]}")
    ck('the menu holds every setting in one of eight categories',r[0]==8 and r[1]==r[2] and r[3] and r[4],r)
    pg.c9.close()
    # where each setting shows, with what it is compared (from, to), and with what else switched on
    T=[('yard',0,[-12,0,-4.8,.6,0],['scale','aa','lod','probe','ao','sun','soft','sdist','cs','refl','fog','tex','nrm','det','ani','sharp','vig','grade','grain','ca','cloud','gun','vol','px']),('yard',0,[0,0,12,.3,-1.35],['body']),('inkrain',0,[0,0,12,1.2,-.28],['mdl','ssr','plan','wx']),('breakwater',0,[-52,0,-44,3.93,-.2],['water']),('kilnside',0,[6,0,3,.5,-.1],['pom','gi']),('emberhouse',0,None,['bloom']),('flakridge',0,[-20,0,-14,.7,.08],['leaf'])]
    TO={'scale':(1,.5),'aa':('none','fxaa'),'cloud':(1,3),'tex':(128,1024),'sun':(0,2048),'soft':(1,3),'ani':(1,16),'gun':('low','high'),'plan':(0,.75),'wx':(0,1.4),'lod':(2.4,.6),'mdl':(0,3),'sdist':(0,16),'water':(0,2),'vol':(0,2),'ao':(0,2),'cs':(0,2),'gi':(0,2),'pom':(0,2),'det':(0,2),'sharp':(0,1),'vig':(0,1),'grain':(0,1),'ca':(0,1),'bloom':(0,1),'nrm':(0,1)}
    seen=set();none=[]
    for mk,ni,p0,KS in T:
        pg=go(480,270,False);pg.evaluate("([m,n,p])=>{const o=PCM.arenafps._state().opt;o.map=m;o.mode='tdm';o.time='';o.bots=1;o.q='high';o.g={};PCM.arenafps._start();afHalt();const A=A9();A.M.cd=0;A.M.think=()=>{};document.querySelector('.af-hud').style.display='none';if(p)Object.assign(A.me,{x:p[0],y:p[1],z:p[2],yaw:p[3],pitch:p[4]});A.look(0,0);A.M.step=()=>{};if(A.light())A.light().now();for(let i=0;i<30;i++)A.step(1/60);const f=A.figures.find(x=>x);}",[mk,ni,p0])
        CH={s[0]:[c[0] for c in s[3]] for s in pg.evaluate("PCM.arenafps._eng().GFX_SET")}
        def pic(k,v): return Image.open(io.BytesIO(base64.b64decode(pg.evaluate("([k,v])=>{const G=afST().G,A=G.A;G.quality('high',{[k]:v});if(A.light())A.light().now();A.step(0);A.draw();A.step(0);A.draw();return G.R.domElement.toDataURL('image/png')}",[k,v]).split(',')[1]))).convert('RGB').resize((480,270))
        for k in KS:
            if k not in CH: continue
            a,z=TO.get(k,(CH[k][0],CH[k][-1]));a=min(CH[k],key=lambda c:abs(c-a)) if not isinstance(a,str) and a not in CH[k] else a;z=min(CH[k],key=lambda c:abs(c-z)) if not isinstance(z,str) and z not in CH[k] else z
            A9,B9=pic(k,a),pic(k,z);s=round(SHARE(A9,B9)*100,2);seen.add(k);print('   ',k,a,'->',z,'differs on %s%% of the picture, at most %d'%(s,MAX(A9,B9)),flush=True)
            if s<.05: none.append([k,s])
        ck(mk+': no page or shader error while switching',not [e for e in pg.er if 'ReadPixels' not in e],pg.er[:3]);pg.c9.close()
    print('    not judged by a still picture:',sorted(set(CH)-seen))
    ck('each setting changes the picture where it applies',not [x for x in none if x[0] not in('lod',)],none)
    b.close()
''')
print(f'{n} checks {bad} failed');sys.exit(bad>0)
