"""The Brawl hub: six tabs, every door in and back out, all twelve rule sets into a running match, rooms between two pages, saves, layout. Emulated Chromium only.
Rooms use a stand-in for the room service (BroadcastChannel between two pages); the real peer to peer connection is not tested here."""
import sys,os,json
from playwright.sync_api import sync_playwright
try:
    sys.path.insert(0,'/tmp');from fontroute import fonts
except Exception:
    fonts=lambda pg:None
URL=os.environ.get('GAME','http://localhost:8797')+'/index.html'
n=bad=0
def ck(name,ok,info=''):
    global n,bad;n+=1;bad+=not ok;print(('PASS ' if ok else 'FAIL ')+name,'' if ok else info,flush=True)
INIT="localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('g49vsOff',localStorage.getItem('g49vsOff')||'1');"
ROOM="""window.claude={use:async()=>({join:async name=>{const id=Math.random().toString(36).slice(2),C=new BroadcastChannel(name),pres={},cb=[];let me={},open=true;const fire=()=>cb.forEach(f=>f());C.onmessage=e=>{const m=e.data;if(m.bye){delete pres[m.id];return fire()}const nw=!pres[m.id];pres[m.id]=m.p;if(nw)C.postMessage({id,p:me});fire()};
 return{connected:()=>open,presence:async p=>{me=Object.assign({},me,p);pres[id]=me;C.postMessage({id,p:me});fire()},peers:()=>Object.keys(pres).map(k=>({peer:k,sameTab:k===id,presence:pres[k]})),onPeers(f){cb.push(f);setTimeout(fire,0);return()=>{}},leave(){open=false;C.postMessage({id,bye:1});C.close()}}}})};"""
def page(b,w=1280,h=760,t=False,init='',ctx=None,q='',block=False):
    c=ctx or b.new_context(viewport={'width':w,'height':h},is_mobile=t,has_touch=t);pg=c.new_page();fonts(pg);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:250]));pg.on('console',lambda m:pg.er.append(m.text[:200]) if m.type=='warning' and any(x in m.text for x in('brawl','briefing','quest','codex')) else None)
    if block:pg.route('**/js/brawlhub.js*',lambda r:r.abort())
    pg.add_init_script(INIT+init);pg.goto(URL+q);pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_function("!!window.BAREN&&!!window.PCM&&document.readyState==='complete'",timeout=60000);pg.wait_for_timeout(2500);pg.add_style_tag(content='#bpXP,.v27rv{display:none!important}');return pg
def enter(pg):pg.evaluate("PCM.launcher.launch('brawl','hub');0");pg.wait_for_selector('.bhub');pg.wait_for_timeout(200)
tab=lambda pg:pg.evaluate("(document.querySelector('.bhub')||{dataset:{}}).dataset.tab||''")
def go(pg,t):pg.click(f'.bu-tabs [data-tab={t}]');pg.wait_for_timeout(80)
def back(pg):pg.click('#arX');pg.wait_for_timeout(250);return tab(pg)
def click(pg,s):pg.wait_for_selector(s,timeout=8000);pg.evaluate("s=>document.querySelector(s).click()",s);pg.wait_for_timeout(200)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=page(b);snap=lambda:pg.evaluate("Object.fromEntries(Object.entries(localStorage))");enter(pg);T=['battle','team','challenges','arcade','together','fighters']
    ck('from the main menu Brawl opens on BATTLE',tab(pg)=='battle');ck('six tabs in order',pg.evaluate("[...document.querySelectorAll('.bu-tabs [role=tab]')].map(e=>e.textContent)")==[x.upper() for x in T])
    s0=snap()
    for t in T:go(pg,t);ck(f'{t}: opens, only it is selected',tab(pg)==t and pg.evaluate("[...document.querySelectorAll('.bu-tabs [aria-selected=true]')].map(e=>e.dataset.tab).join()")==t and len(pg.inner_text('.bu-m'))>60)
    s1=snap();ck('looking through the tabs changes no save',{k:v for k,v in s1.items() if s0.get(k)!=v}=={} and set(s0)<=set(s1),{k:v[:60] for k,v in s1.items() if s0.get(k)!=v})
    go(pg,'battle');pg.focus('.bu-tabs [data-tab=battle]');pg.keyboard.press('ArrowRight');ck('arrow keys move between tabs',tab(pg)=='team');pg.keyboard.press('ArrowLeft')
    # ---- rule sets
    R=pg.evaluate("BRM.MODES.map(m=>m.k)");ck('twelve rule sets on the page',pg.evaluate("[...document.querySelectorAll('[data-md]')].map(e=>e.dataset.md)")==R and len(R)==12,R)
    for k in R:
        click(pg,f'[data-md={k}]');a=pg.evaluate("[BRM.mode(),localStorage.brMode,document.querySelector('.bu-rt h3').textContent===BRM.mod(BRM.mode()).n]")
        click(pg,'[data-k=skirm]');sel=pg.locator('.csel').count()==1 and pg.locator('.pre-st li').count()==3;click(pg,'.csel [data-v=rnd]');lo=pg.locator('.xb-load').count()==1;click(pg,'.xb-load [data-v=go]');mp=pg.locator('.xb-map').count()==1;click(pg,'.xb-map [data-v="m:rnd"]');click(pg,'.xb-map [data-v=go]');pg.wait_for_timeout(300)
        m=pg.evaluate("[!!BR&&!BR.dead&&BR.f.length,BR&&BR.mode,BRM.mode()]");want=('sd','dom') if k=='rk' else (k,);x0=pg.evaluate("BR.time");pg.wait_for_timeout(500);x1=pg.evaluate("BR.time")
        ck(f'{k}: chosen, fighters, loadout, arena, and the match runs',a==[k,k,True] and sel and lo and mp and m[0]>=2 and m[1] in want and m[2]==k and x1>x0,(a,sel,lo,mp,m,x0,x1));pg.evaluate("BR.dead=1;0");ck(f'{k}: back returns to BATTLE',back(pg)=='battle',tab(pg))
    # ---- result is kept
    click(pg,'[data-md=brawl]');click(pg,'[data-k=skirm]');click(pg,'.csel [data-v=rnd]');click(pg,'.xb-load [data-v=go]');click(pg,'.xb-map [data-v=go]');pg.wait_for_timeout(200)
    pg.evaluate("BR.hold=0;brWith(BR.rng,()=>{let i=0;while(!BR.over&&i++<40000)brStep(1/60)});0");pg.wait_for_timeout(3500);L=pg.evaluate("[BHUB.log.length,BHUB.log[0]&&BHUB.log[0].k,BHUB.log[0]&&BHUB.log[0].w===(BR.over.w===0?1:0),JSON.parse(localStorage.pcmBrawlLog||'[]').length]");ck('a finished match is written down once, with the right result',L==[1,'brawl',True,1],L)
    back(pg);ck('and shown on BATTLE',pg.locator('.bu-lg li').count()==1)
    # ---- team
    for num,i in((2,'mTB2'),(3,'mTB3')):
        go(pg,'team');click(pg,f'[data-go="battle|{i}"]');o=pg.evaluate("[!!document.querySelector('.t2p'),BR_N,TB2.on]");click(pg,'.t2p [data-v=rnd]');click(pg,'.xb-load [data-v=go]');click(pg,'.xb-map [data-v=go]');pg.wait_for_timeout(300);m=pg.evaluate("[!!BR.tb2,BR.f.length]");pg.evaluate("BR.dead=1;0");ck(f'Team Brawl {num}v{num}: its own screen, and a big-map match with {num*2} fighters',o==[True,num,1] and m==[True,num*2],(o,m));ck('back returns to TEAM',back(pg)=='team',tab(pg))
    click(pg,'[data-k=tact]');ck('Tactical Brawl opens',pg.locator('#tbRoot').count()==1);click(pg,'#tbRoot .bk');ck('Tactical Brawl: its back button returns to TEAM',tab(pg)=='team' and pg.locator('#tbRoot').count()==0 and pg.evaluate('!arena.hidden'));click(pg,'[data-k=tact]');click(pg,'#tbRoot [data-a=auto]');ok=pg.locator('#tbRoot .go').is_enabled();click(pg,'#tbRoot [data-a=go]');pg.wait_for_timeout(500);ck('Tactical Brawl starts a match',ok and pg.evaluate("!!BR&&BR.f.length>=4"));pg.evaluate("BR&&(BR.dead=1);0");ck('back returns to TEAM, nothing of the match stays on screen',back(pg)=='team' and pg.locator('#tbDock,#tbFeed,#tbRoot').count()==0,tab(pg))
    # ---- challenges
    for i,w in(('mSurv','Survival'),('mRush','Boss Rush'),('mTour','Tournament'),('mDaily','Daily')):
        go(pg,'challenges');click(pg,f'[data-go="battle|{i}"]');t=pg.inner_text('#arena');ck(f'{w} opens',w in t and tab(pg)=='',t[:80]);ck(f'{w}: back returns to CHALLENGES',back(pg)=='challenges',tab(pg))
    click(pg,'[data-go="battle|mSurv"]');click(pg,'.sim-pick .sp:not(.lk)');pg.wait_for_timeout(300);[click(pg,x) for x in('[data-v=go]',) if pg.locator(x+':not([disabled])').count()];pg.wait_for_timeout(500);ck('Survival starts',pg.evaluate("!!BR&&!BR.dead"));pg.evaluate("BR&&(BR.dead=1);0");back(pg)
    pg.evaluate("BRM.setMode('brawl');0");go(pg,'challenges');click(pg,'[data-k=ranked]');ck('Ranked is the Skirmish rule set, with the same points',pg.evaluate("BRM.mode()==='rk'&&document.querySelector('.csel').innerText.includes(BRM.rank().n)"));ck('back returns to CHALLENGES',back(pg)=='challenges')
    # ---- arcade
    pg.evaluate("Object.assign(PSS,{me:null});Object.assign(BAS,{me:null});0");go(pg,'arcade');ck('two cabinets, nothing to continue yet',pg.locator('.bua-c').count()==2 and pg.locator('.bua-bs .q').count()==0)
    for i,name,X in(('mPen','Penalty','PSX'),('mBrk','Boss Assault','BAX')):
        click(pg,f'[data-go="classic|{i}"]');ck(f'{name} opens',name in pg.inner_text('#arTitle'),pg.inner_text('#arTitle'));click(pg,'.fb-pk');click(pg,'[data-v=go]');pg.wait_for_timeout(500);ck(f'{name} starts',pg.evaluate(f"!!{X}"));pg.click('#arX');pg.wait_for_timeout(300);ck(f'{name}: back returns to ARCADE',tab(pg)=='arcade',(tab(pg),pg.inner_text('#arBody')[:80]))
        click(pg,f'[data-go="classic|{i}"]');click(pg,'.fb-bar [data-v=back]');ck(f'{name}: its own back button returns to ARCADE',tab(pg)=='arcade',tab(pg))
    ck('both can be continued',pg.locator('.bua-bs .q').count()==2);click(pg,'[data-go="classic|mPsQ"]');pg.wait_for_timeout(400);ck('continue goes straight into the game',pg.evaluate("!!PSX"));pg.click('#arX');pg.wait_for_timeout(300)
    pg.evaluate("menu('classic');0");click(pg,'#mBack');ck('the old Classic Arcade address still works and leads back to ARCADE',tab(pg)=='arcade');ck('quest links to these games still work',pg.evaluate("NH.go('mPen')&&document.getElementById('arTitle').textContent.includes('Penalty')"));pg.click('#arX');pg.wait_for_timeout(200)
    # ---- fighters
    go(pg,'fighters');q=pg.evaluate("(()=>{const L=BHUB.list();return [L.length,L.filter(o=>o.on).length,draftPool().length,document.querySelectorAll('.bu-ft').length,SECRET.length]})()");ck('every fighter and form is listed, the open ones are exactly those that can be picked',q[1]==q[2] and q[0]==q[3] and q[0]>=q[1],q)
    pg.fill('#bhQ','ปวีร์');pg.wait_for_timeout(100);c=pg.locator('.bu-ft').count();ck('search',0<c<20 and 'ปวีร์' in pg.inner_text('.fi-g'),c);pg.fill('#bhQ','');click(pg,'[data-fs=off]');ck('filter: not unlocked',pg.evaluate("document.querySelectorAll('.bu-ft').length===document.querySelectorAll('.bu-ft.lk').length"));lk=pg.locator('.bu-ft.lk').count()
    if lk:click(pg,'.bu-ft.lk');ck('a locked form says how it is opened and cannot be chosen',pg.locator('.fi-dd [data-a=use]').count()==0 and 'ปลดล็อก' in pg.inner_text('.fi-dd'))
    click(pg,'[data-fs=all]');cl=pg.evaluate("Object.keys(BR_CLS)[2]");click(pg,f'[data-fc="{cl}"]');ck('filter: class',pg.evaluate("k=>BHUB.list().filter(o=>brClassOf(o.p)===k&&(o.on||o.known)).length===document.querySelectorAll('.bu-ft').length",cl));click(pg,'[data-fc=""]')
    who=pg.evaluate("RGP.findIndex(p=>p&&p.name.startsWith('คุณานนท์'))");click(pg,f'.bu-ft[data-f="{who}"]');d=pg.inner_text('.fi-dd');ck('details: moves, mastery, numbers',all(x in d for x in('อาวุธ','สกิล','อัลติ','Mastery','ดาเมจ')) and pg.evaluate("i=>document.querySelector('.fi-dd').innerText.includes(brKit(RGP[i]).wp.n)",who))
    f0=pg.evaluate("O.favs.slice()");click(pg,'[data-a=fav]');ck('pin',pg.evaluate("i=>O.favs.includes(i)",who));click(pg,'[data-a=fav]');ck('unpin leaves the list as it was',pg.evaluate("O.favs.slice()")==f0)
    click(pg,'.fi-dd [data-a=codex]');ck('codex of this fighter',pg.evaluate("i=>document.querySelector('#arBody .xb-cx').innerText.includes(RGP[i].name.split(' ')[0])",who));ck('back returns to FIGHTERS',back(pg)=='fighters',tab(pg));click(pg,'[data-k=quest]');ck('quest board',pg.locator('#v27qb').count()==1);click(pg,'#v27qb [data-x]');click(pg,'[data-k=own]');ck('own characters',tab(pg)=='' and len(pg.inner_text('#arBody'))>20);ck('back returns to FIGHTERS',back(pg)=='fighters')
    click(pg,f'.bu-ft[data-f="{who}"]');click(pg,'[data-a=use]');go(pg,'battle');ck('the chosen fighter is on BATTLE','คุณานนท์' in pg.inner_text('.bu-me'));click(pg,'[data-md=brawl]');click(pg,'[data-k=skirm]');ck('and stands on the first place in Skirmish',pg.evaluate("i=>!!document.querySelector('.csel .xb-sl.in')&&document.querySelector('.csel .cs-go').innerText.includes('1/')",who));click(pg,'.csel .xb-bk');ck('the screen’s own back button returns to BATTLE',tab(pg)=='battle',tab(pg))
    click(pg,'[data-k=smash]');ck('Smash 49 opens',pg.locator('#smRoot').count()==1);pg.evaluate("SM.close?SM.close():document.getElementById('smRoot').remove();0");pg.wait_for_timeout(200)
    # ---- mini games keep theirs, and the way home
    pg.evaluate("NH.mini();0");pg.wait_for_timeout(200);k=pg.evaluate("[...document.querySelectorAll('#arBody .gx-o')].map(e=>e.dataset.k)");ck('Mini Games: the two arcade games are gone, the other seven stay',sorted(k)==sorted(['m3','ww','fb','dle','wr','hell','dorm']),k)
    enter_ok=pg.evaluate("NH.brawl();document.querySelector('.bhub').dataset.tab");ck('entering again starts on BATTLE',enter_ok=='battle');pg.click('#arX');pg.wait_for_timeout(1500);ck('back from the hub leads to the main menu',pg.evaluate("PCM.hq.state().visible"));ck('no errors on the way',not pg.er,pg.er[:4]);pg.context.close()
    # ---- classic home
    pg=page(b,q='?home=classic');pg.evaluate("document.getElementById('g49home')&&document.getElementById('g49home').remove();NH.battle();0");pg.wait_for_timeout(300);k=pg.evaluate("[...document.querySelectorAll('#arBody .nh-t')].map(e=>e.dataset.k)");click(pg,'[data-k=brawlhub]');ck('classic home: Brawl opens, Operations 49 is there',tab(pg)=='battle' and pg.locator('[data-k=opx]').count()==1 and 'tactb' not in k,k);back(pg);ck('classic home: back leads to the battle page',pg.locator('[data-k=brawlhub]').count()==1);ck('no errors',not pg.er,pg.er[:3]);pg.context.close()
    # ---- without the new file
    pg=page(b,block=True);pg.evaluate("PCM.launcher.launch('brawl','hub');0");pg.wait_for_timeout(900);ck('if the hub file is missing the old page is shown and works',pg.locator('.nh-t[data-k=skirm]').count()==1);click(pg,'.nh-t[data-k=skirm]');ck('Skirmish from the old page',pg.locator('.csel').count()==1);pg.context.close()
    # ---- rooms, two pages
    c=b.new_context(viewport={'width':1280,'height':760});A=page(b,ctx=c,init=ROOM);Z=page(b,ctx=c,init=ROOM);enter(A);enter(Z);go(A,'together');go(Z,'together')
    A.fill('#bhNick','แดง');click(A,'[data-net=make]');A.wait_for_selector('.net-cd',timeout=9000);code=A.inner_text('.net-cd');ck('Create Room gives a code of four',len(code)==4,code);ck('connection line in the room is green','เชื่อมต่อแล้ว' in A.inner_text('#arBody'),A.inner_text('#arBody')[:120])
    Z.fill('#bhCode','12');click(Z,'[data-net=join]');ck('a wrong code goes nowhere',tab(Z)=='together');Z.fill('#bhNick','ดำ');Z.fill('#bhCode',code);click(Z,'[data-net=join]');Z.wait_for_selector('.net-cd',timeout=9000);A.wait_for_timeout(600);ck('Join by code: both see each other','ดำ' in A.inner_text('.net-ps') and 'แดง' in Z.inner_text('.net-ps'),(A.inner_text('.net-ps'),Z.inner_text('.net-ps')));ck('the room plays Brawl',A.evaluate("NET.game")=='br' and A.evaluate("document.querySelector('[data-g=br]').classList.contains('on')"))
    ck('back returns to TOGETHER and shows the open room',back(A)=='together' and code in A.inner_text('.bu-rm') and '2/2' in A.inner_text('.bu-rm'),A.inner_text('.bu-m')[:200]);click(A,'[data-net=back]');ck('Back to room',A.locator('.net-cd').count()==1)
    for q in(A,Z):click(q,'.net .sp:not([disabled]):not(.op)' if q is A else '.net .sp:not([disabled]):not(.op):nth-child(9)');
    A.wait_for_timeout(300);click(A,'#netRd');click(Z,'#netRd');A.wait_for_selector('#netGo:not([disabled])',timeout=8000);click(A,'#netGo');A.wait_for_timeout(2500);ck('Start: the same fight on both',A.evaluate("BR&&BR.ids&&BR.ids.join()")==Z.evaluate("BR&&BR.ids&&BR.ids.join()")!=None,(A.evaluate("BR&&BR.ids"),Z.evaluate("BR&&BR.ids")))
    for q in(A,Z):q.evaluate("BR&&(BR.dead=1);netLeave();0")
    A.wait_for_timeout(300);ck('leaving the room returns to TOGETHER',tab(A)=='together',tab(A));ck('no errors in either page',not A.er and not Z.er,(A.er[:2],Z.er[:2]));c.close()
    # ---- layout
    G="""()=>{const B=document.getElementById('arBody'),o={},vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&getComputedStyle(e).visibility!=='hidden'},inX=e=>{let p=e.parentElement;while(p&&p!==B){if(/auto|scroll/.test(getComputedStyle(p).overflowX)&&p.scrollWidth>p.clientWidth+1)return true;p=p.parentElement}return false};
     o.over=B.scrollWidth-B.clientWidth;const C=[...document.querySelectorAll('.bhub button,.bhub input,.bhub select')].filter(vis);o.small=C.filter(e=>{const r=e.getBoundingClientRect();return r.height<39||r.width<39}).map(e=>e.textContent.slice(0,20)||e.id).slice(0,4);o.off=C.filter(e=>{const r=e.getBoundingClientRect();return !inX(e)&&(r.left<-1||r.right>innerWidth+1)}).map(e=>e.textContent.slice(0,20)).slice(0,4);
     o.clip=[...document.querySelectorAll('.bhub h2,.bhub h3,.bhub h4,.bhub p,.bhub dd,.bhub .bu-go,.bhub .bu-b')].filter(e=>vis(e)&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,24)).slice(0,4);
     const K=[...document.querySelectorAll('.bu-m .bu-tx>*,.bu-hero>*:not(.bu-art),.bu-p>*')].filter(vis);o.hit=[];for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){if(K[i].parentNode!==K[j].parentNode)continue;const a=K[i].getBoundingClientRect(),c=K[j].getBoundingClientRect();if(Math.min(a.right,c.right)-Math.max(a.left,c.left)>2&&Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top)>2)o.hit.push(K[i].textContent.slice(0,14)+'×'+K[j].textContent.slice(0,14))}
     return Object.fromEntries(Object.entries(o).filter(([k,v])=>k==='over'?v>0:v.length))}"""
    for nm,w,h,t in(('desktop',1280,760,0),('wide',1920,1080,0),('laptop',1024,640,0),('tablet',820,1180,1),('phone',390,844,1),('small phone',360,640,1),('phone sideways',844,390,1),('small sideways',667,375,1)):
        pg=page(b,w,h,bool(t));enter(pg);r={}
        for x in T:
            go(pg,x);g=pg.evaluate(G)
            if g:r[x]=g
        ck(f'{nm} {w}×{h}: all six tabs fit, nothing cut or on top of each other, targets at least 39 px',not r,json.dumps(r,ensure_ascii=False)[:700])
        if t and w<900:
            go(pg,'fighters');pg.locator('.bu-ft').nth(2).tap();pg.wait_for_timeout(500);r=pg.evaluate("(()=>{const d=document.querySelector('.fi-d').getBoundingClientRect();return [d.bottom<=innerHeight+1,d.top>=0,d.height>120]})()");ck(f'{nm}: a tapped fighter comes up from below',all(r),r);pg.locator('.fi-x').tap();pg.wait_for_timeout(500);ck(f'{nm}: and closes',pg.evaluate("getComputedStyle(document.querySelector('.fi-d')).visibility")=='hidden')
        for js,sel in(("brPick([4]);0",'.csel'),("brIntro([4,50]);0",'.xb-load'),("brMapSel([4,50]);0",'.xb-map')):
            pg.evaluate(js);pg.wait_for_timeout(1500);r=pg.evaluate("""s=>{const R=document.querySelector(s),B=document.getElementById('arBody'),g=R.querySelector('.cs-go,.xb-bot .pri').getBoundingClientRect(),top=document.elementFromPoint(g.left+g.width-8,g.top+g.height/2);const q=R.getBoundingClientRect();return [getComputedStyle(B).overflowX==='hidden'&&q.width<=innerWidth+1&&g.right<=innerWidth+1,g.bottom<=innerHeight+1&&g.top>0,!!top&&!!top.closest('.cs-go,.pri'),R.querySelectorAll('.pre-st li').length===3]}""",sel);ck(f'{nm} {sel}: fits, and the main button is in view with nothing over it',all(r),r)
        ck(f'{nm}: no errors',not pg.er,pg.er[:3]);pg.context.close()
    # ---- briefing, English
    pg=page(b,init="localStorage.setItem('g49vsOff','0');localStorage.setItem('pcmLang','en');");enter(pg);th=[]
    for x in T:go(pg,x);pg.wait_for_timeout(300);th+=pg.evaluate("[...document.querySelectorAll('.bu-m *')].filter(e=>!e.children.length&&/[\\u0E01-\\u0E5B]/.test(e.textContent)&&!e.closest('.bu-ft,.fi-dd,.bu-lg,.bu-mp')&&e.offsetParent).map(e=>e.textContent.trim())")
    ck('English: no Thai left on the pages',not th,sorted(set(th))[:12]);pg.evaluate("BRM.setMode('dom');BR_MAP='storm';BRM.start([4,50,20,70]);0");pg.wait_for_selector('.pre-br');r=pg.evaluate("(()=>{const d=document.querySelector('.pre-br').getBoundingClientRect();return [d.bottom<=innerHeight,document.querySelectorAll('.pre-br dt').length]})()");ck('briefing: the goal and the arena are named',r==[True,2],r);pg.context.close();b.close()
print(f'{n-bad}/{n} passed');sys.exit(bad>0)
