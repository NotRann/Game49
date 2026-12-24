"""Weapon lighting: occlusion, contact and mapped shadows, materials, lamps, quality steps, first person. Pixel checks on emulated Chromium; times are for a software renderer and only compare the steps with each other."""
import io,json,sys
from PIL import Image,ImageChops
from playwright.sync_api import sync_playwright
B='http://localhost:8797/index.html?v=lt';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:500],flush=True)
V="PCM.arsenal._view()"
def go(b,w,h,t,init=''):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,device_scale_factor=2 if t else 1);pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.on('console',lambda m:m.type in('error','warning') and 'THREE' in m.text and pg.er.append(m.text[:300]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam',localStorage.getItem('pcmGsJam')||'off');"+init);pg.goto(B);pg.wait_for_selector('#pcmHQ.ui',timeout=40000);pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=60000);pg.wait_for_timeout(1200);return pg
GRAB="""(fx)=>{const v=PCM.arsenal._view();v.fx(fx);v.draw();const c=document.querySelector('.ars-gl canvas'),d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);return d.toDataURL('image/png')}"""
def grab(pg,ao,cs,sh):
    import base64
    return Image.open(io.BytesIO(base64.b64decode(pg.evaluate(GRAB,{'ao':ao,'contact':cs,'shadow':sh}).split(',')[1]))).convert('RGBA')
def stat(a,b): # a without, b with: over weapon pixels (opaque in a) and elsewhere
    pa,pb=a.load(),b.load();w,h=a.size;In=Out=dark=black=0;s=0;worse=0
    for y in range(0,h,2):
        for x in range(0,w,2):
            p,q=pa[x,y],pb[x,y];l0=sum(p[:3]);l1=sum(q[:3])
            if p[3]>250 and l0>12: In+=1;s+=l1/max(1,l0);dark+=l1<l0*.9;black+=l1<8;worse+=l1>l0*1.03+6
            elif p[3]<8: Out+=abs(q[3]-p[3])>2
    return dict(px=In,mean=round(s/max(1,In),3),darker=round(dark/max(1,In),3),black=round(black/max(1,In),4),outside=Out,brighter=round(worse/max(1,In),4))
def still(pg): # the camera eases to its place: compare only once two untouched captures agree
    a=grab(pg,False,False,False)
    for _ in range(8):
        pg.wait_for_timeout(1500);c=grab(pg,False,False,False);d=stat(a,c)
        if d['outside']<=1 and d['darker']<=.001 and d['brighter']<=.001: return c
        a=c
    raise SystemExit('camera never settled')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=go(b,1280,720,False);pg.evaluate(V+".setAuto(false);"+V+".quality('high')");pg.wait_for_timeout(1500)
    for id,att,foc in (('ar|AK-47',{},'ammo'),('ar|Colt M4A1',{'opt':2,'muz':0,'ub':1,'las':0},'ub'),('hg|Glock 17',{'popt':0},None),('sn|Barrett M82',{},None),('sg|Remington 870',{},None)):
        pg.evaluate(f"([i,a])=>{V}.load(i,a)",[id,att]);pg.wait_for_timeout(900);pg.evaluate(f"f=>{V}.focus(f)",foc);z=still(pg);a=stat(z,grab(pg,True,False,False));c=stat(z,grab(pg,False,False,True));f=stat(z,grab(pg,True,True,True))
        ck(f'{id}: occlusion darkens recesses only, nothing outside the weapon changes, no black smears',a['darker']>.01 and .8<a['mean']<1 and a['outside']<=5 and a['black']<.03 and a['brighter']<.01,a);ck(f'{id}: mapped shadows fall on the weapon and on the floor',c['darker']>.002 and c['outside']>50 and c['mean']>.72,c);ck(f'{id}: everything on stays readable',f['mean']>.6 and f['black']<.06,f)
    mt=pg.evaluate(V+".materials()");ck('materials: most surfaces carry normal and roughness maps, and solid parts cast and receive shadows',len(mt)>3 and sum(1 for v in mt.values() if v[0] and v[1])>=len(mt)*.5 and sum(v[2] for v in mt.values())>=len(mt)*.7,mt)
    r={};pg.evaluate("([i,a])=>PCM.arsenal._view().load(i,a)",['ar|Colt M4A1',{'opt':2,'muz':0}])
    for q in ('high','mid','low'):
        pg.evaluate(f"{V}.fx({{ao:true,contact:true,shadow:true}});{V}.quality('{q}')");pg.wait_for_timeout(600);r[q]=[round(pg.evaluate("()=>{const v=PCM.arsenal._view(),c=document.querySelector('.ars-gl canvas'),g=c.getContext('webgl2'),t=performance.now(),p=new Uint8Array(4);for(let i=0;i<6;i++){v.draw();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p)}return (performance.now()-t)/6}"),1),pg.evaluate(V+".lit")]
    ck('three quality steps, each cheaper than the one above',r['high'][0]>r['mid'][0]>r['low'][0] and r['low'][1]['ao']==0 and r['high'][1]['map']==2048 and r['mid'][1]['map']==1024,{k:v[0] for k,v in r.items()})
    pg.click('[data-k=tune]');pg.wait_for_timeout(200);z=grab(pg,True,True,True)
    pg.evaluate("()=>{const e=document.querySelector('[data-l=key]');e.value=0;e.dispatchEvent(new Event('input',{bubbles:true}))}");d=stat(z,grab(pg,True,True,True));ck('key light slider changes the picture and is remembered',d['mean']<.95 and '"key":0' in pg.evaluate("localStorage.getItem('pcmGsLight')"),d['mean']);pg.click('[data-k=lreset]');ck('lamps can be reset',pg.evaluate("localStorage.getItem('pcmGsLight')") is None and pg.evaluate(V+".tune()")['key']==1);pg.click('[data-k=tune]')
    g0=pg.evaluate("PCM.arsenal._state().gl");[(pg.evaluate(f"{V}.quality('{q}')"),pg.wait_for_timeout(200),pg.evaluate(V+".draw()")) for q in ('high','low','mid','high','low','high')];g1=pg.evaluate("PCM.arsenal._state().gl");ck('changing quality leaves no textures behind',g1['textures']<=g0['textures']+6,(g0['textures'],g1['textures']))
    pg.evaluate(V+".quality('auto')");pg.evaluate("()=>{const v=PCM.arsenal._view();v.setAuto(true)}");ck('starts high on a computer',pg.evaluate(V+".lit")['tier']=='high');t0=pg.evaluate("performance.now()");pg.click('.fp-go')
    try: pg.wait_for_function(V+".lit.tier!=='high'",timeout=60000);ok=True
    except Exception: ok=False
    ck('slow frames step the quality down by themselves',ok,pg.evaluate(V+".lit"));pg.keyboard.press('Escape');pg.wait_for_timeout(500);ck('no shader or page errors (desktop)',not pg.er,pg.er[:3]);pg.context.close()
    pg=go(b,390,844,True);l=pg.evaluate(V+".lit");ck('phones start on the middle step, 1.5x resolution cap',l['tier'] in('mid','low') and pg.evaluate("PCM.arsenal._state().gl.pr")<=1.5,l);pg.evaluate(V+".quality('mid')");pg.wait_for_timeout(500);t={}
    for q in ('mid','low'): pg.evaluate(f"{V}.quality('{q}')");pg.wait_for_timeout(400);t[q]=round(pg.evaluate("()=>{const v=PCM.arsenal._view(),c=document.querySelector('.ars-gl canvas'),g=c.getContext('webgl2'),t=performance.now(),p=new Uint8Array(4);for(let i=0;i<6;i++){v.draw();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p)}return (performance.now()-t)/6}"),1)
    print('PHONE_MS',json.dumps(t),'DESKTOP_MS',json.dumps({k:v[0] for k,v in r.items()}));pg.tap('[data-k=tune]');pg.wait_for_timeout(200);ck('phone: lamp panel sits below the weapon',pg.evaluate("()=>{const a=document.querySelector('.ars-tn').getBoundingClientRect(),v=document.querySelector('.ars-v').getBoundingClientRect();return a.top>=v.top+v.height*.55&&a.bottom<=innerHeight+1&&a.width>=innerWidth-2}"));ck('no shader or page errors (phone)',not pg.er,pg.er[:3]);pg.context.close()
    pg=go(b,390,844,True,"document.addEventListener('DOMContentLoaded',()=>document.body.classList.add('perf'));");ck('performance mode of the game starts on the lowest step',pg.evaluate(V+".lit")['tier']=='low',pg.evaluate(V+".lit"));pg.context.close();b.close()
print(f'{n-bad}/{n} passed');sys.exit(bad>0)
