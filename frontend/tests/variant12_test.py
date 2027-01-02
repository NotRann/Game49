"""Shockz / Matrix / Detective variants: quest unlock, both character screens, a drawn Brawl match, a Realism match. Emulated Chromium."""
from playwright.sync_api import sync_playwright
import json
N=['Shockz กันตพิชญ์','Matrix สิริกร','Detective ศิวัจน์'];n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x,flush=True)
Q=json.dumps({'b':{'กันตพิชญ์ ศุภนุกูลสมัย':{'n':20},'สิริกร ปิติเจริญกุล':{'fast':1},'ศิวัจน์ วัฒนะศรีพงษ์':{'w':8}},'f':{},'used':[],'days':[],'dec':[],'gifts':0,'rivW':0},ensure_ascii=False)
def page(b,w,h,init='',t=False):
    pg=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t).new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:160]));pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-22');localStorage.setItem('patchSeen','3.1.2');"+init);pg.goto('http://localhost:8797/index.html?v=v12');pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_selector('#pcmHQ.ui',timeout=25000);pg.wait_for_timeout(1200);return pg
def go(pg,md):
    if md=='realism':
        pg.evaluate("PCM.launcher.launch('realism','legacy');0");pg.wait_for_selector('#oph .o-maps')
        for v in ('m:tdm','n:2','mp:yard','go'): pg.evaluate("v=>document.querySelector(`#oph [data-v=\"${v}\"]`).click()",v);pg.wait_for_timeout(150)
    else: pg.evaluate("PCM.launcher.launch('brawl','hub');0");pg.wait_for_timeout(900);pg.evaluate("BR_N=1;brPick([])")
    pg.wait_for_selector('.csel');pg.wait_for_timeout(500)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=page(b,1366,768);ck('new player: all three locked, quest shown',pg.evaluate("N=>N.every(n=>!secUnlocked().includes(n)&&!draftPool().some(p=>p.name===n)&&V27.qProg(n).c===0)",N));ck('no page errors',not pg.er,pg.er[:2]);pg.context.close()
    init="if(!localStorage.g49q)localStorage.setItem('g49q',%s);"%json.dumps(Q)
    for w,h,t in ((1366,768,False),(390,844,True)):
        pg=page(b,w,h,init,t);ck(f'{w}px: quest done unlocks each one',pg.evaluate("N=>N.every(n=>secUnlocked().includes(n)&&draftPool().some(p=>p.name===n))",N))
        for md in ('realism','brawl'):
            go(pg,md)
            for i,nm in enumerate(N):
                r=pg.evaluate("n=>{const p=RGP.find(q=>q.name===n),e=document.querySelector(`.csel-g [data-v=\"f:${p.i}\"]`);if(!e)return 0;e.click();return 1}",nm);pg.wait_for_timeout(700)
                img=pg.evaluate("n=>{const p=RGP.find(q=>q.name===n),R=document.querySelector('.cs-r');/* REALISM shows a soldier of its own in this place */return [...document.querySelectorAll('.cs-art .cur')].some(i=>i.complete&&(R?i.src===RLMID.of(p).img&&i.naturalWidth>100:i.src.endsWith(p.img)&&i.naturalWidth===640))}",nm);ck(f'{w}px {md}: {nm} can be tapped, portrait loads',r and img)
                if i==1 or md=='realism' and i==2: pg.screenshot(path=f'/tmp/v_{md}_{w}_{i}.png')
            if md=='realism': pg.goto('http://localhost:8797/index.html?v=v12');pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(1200)
        ck(f'{w}px: no page errors',not pg.er,pg.er[:2]);pg.context.close()
    pg=page(b,1100,800,init);pg.evaluate("PCM.launcher.launch('brawl','hub');0");pg.wait_for_timeout(900)
    for a,c in ((0,1),(2,0)):
        r=pg.evaluate("""([a,c])=>{const S=n=>RGP.find(p=>p.name===n).i,m=Object.keys(BR_MAPS)[0];BR_W=BR_MAPS[m].sz||360;const B=BR={ids:[S(a),S(c)],n:1,cc:{},f:[brF(RGP[S(a)],0),brF(RGP[S(c)],1)],pj:[],mins:[],pud:[],bombs:[],pu:[],fx:[],rings:[],beams:[],lobs:[],mines:[],booms:[],trucks:[],time:0,ot:1,colCd:0,puT:5,shake:0,over:null,feed:[]};brMapInit(B,m);const cv=document.createElement('canvas');cv.width=cv.height=BR_W;const x=cv.getContext('2d');let ab=0,ul=0,k=0;while(!B.over&&k<60*120){brStep(1/60);k++;if(k===200)B.f.forEach(f=>{f.ult=100});if(k%5===0)sigDraw(B,x)}const h=B.f.map(f=>Math.round(f.dealt));BR=null;return{t:Math.round(k/60),h}}""",[N[a],N[c]]);ck(f'drawn fight {N[a]} vs {N[c]}: both deal damage, finishes',min(r['h'])>50 and r['t']<120,r)
    ck('signature hooks raise no errors',not pg.er,pg.er[:3]);b.close()
print(n,'checks',bad,'failed')
