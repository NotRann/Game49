"""MORE GAMES and STORY: every door opened and the game behind it started, back out again, unlock rules, saves, layout, English. Emulated Chromium only.
Not covered: he.exe Part 2 in 3D (three.js comes from a CDN), playing a story to its end, real devices."""
import sys,os,json
from playwright.sync_api import sync_playwright
try:
    sys.path.insert(0,'/tmp');from fontroute import fonts
except Exception:
    fonts=lambda pg:None
URL=os.environ.get('GAME','http://localhost:8797');n=bad=0
def ck(name,ok,info=''):
    global n,bad;n+=1;bad+=not ok;print(('PASS ' if ok else 'FAIL ')+name,'' if ok else info,flush=True)
BASE="localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');"
RDY="!!window.SHUB&&!!window.MHUB&&!!window.PCM&&document.readyState==='complete'"
def page(b,S={},w=1280,h=760,t=False,q='',init='',block=None):
    c=b.new_context(viewport={'width':w,'height':h},is_mobile=t,has_touch=t);pg=c.new_page();fonts(pg);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:250]));pg.on('console',lambda m:pg.er.append(m.text[:200]) if m.type=='warning' and any(x in m.text for x in('more','story')) else None);pg.on('dialog',lambda d:d.accept())
    if block:pg.route(block,lambda r:r.abort())
    pg.add_init_script("if(!sessionStorage.sd){sessionStorage.sd='1';"+BASE+''.join(f"localStorage.setItem({json.dumps(k)},{json.dumps(v if isinstance(v,str) else json.dumps(v))});" for k,v in S.items())+"}"+init);load(pg,q,bool(block));return pg
def load(pg,q='',old=False):pg.goto(URL+'/index.html'+q);pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_function(RDY if not old else "!!window.PCM&&!!window.V27&&document.readyState==='complete'",timeout=60000);pg.wait_for_timeout(2300);pg.add_style_tag(content='#bpXP,.v27rv,.v27led{display:none!important}')
def more(pg,a='modes'):pg.evaluate("a=>{PCM.launcher.launch('more',a);0}",a);pg.wait_for_selector('.mgames');pg.wait_for_timeout(250)
def story(pg):pg.evaluate("PCM.launcher.launch('campaign','story');0");pg.wait_for_selector('.sarch');pg.wait_for_timeout(250)
def click(pg,s,i=0,to=8000):pg.wait_for_function("([s,i])=>document.querySelectorAll(s).length>i",arg=[s,i],timeout=to);pg.evaluate("([s,i])=>document.querySelectorAll(s)[i].click()",[s,i]);pg.wait_for_timeout(180)
has=lambda pg,s:pg.locator(s).count()>0
snap=lambda pg:pg.evaluate("Object.fromEntries(Object.entries(localStorage))")
def back(pg):pg.click('#arX');pg.wait_for_timeout(300)
hq=lambda pg:pg.evaluate("PCM.hq.state().visible")
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    # =============== MORE GAMES
    pg=page(b);ck('PLAY keeps four destinations, renamed',pg.evaluate("PCM.engines.list().map(e=>e.displayName)")==['REALISM','BRAWL','STORY · CAMPAIGN','MORE GAMES'],pg.evaluate("PCM.engines.list().map(e=>e.displayName)"))
    more(pg);K=pg.evaluate("MHUB.list.map(x=>x.k)");ck('eighteen games on the shelf, each once',pg.evaluate("[...document.querySelectorAll('.gx-o')].map(e=>e.dataset.k).sort().join()")==','.join(sorted(K)) and len(K)==18,K);ck('no arcade game, no Breach',not any(x in pg.inner_text('.mgames') for x in('Penalty','Boss Assault','BREACH')))
    s0=snap(pg)
    for c,m in(('cards',7),('mini',7),('strat',2),('lab',2)):click(pg,f'[data-c={c}]');ck(f'category {c}: {m} games',pg.locator('.gx-o').count()==m)
    click(pg,'[data-c=""]');pg.fill('#gxQ','ฟุตบอล');pg.wait_for_timeout(80);ck('search',pg.evaluate("[...document.querySelectorAll('.gx-o')].map(e=>e.dataset.k).sort().join()")=='fb,online');pg.fill('#gxQ','');s1=snap(pg);ck('looking around changes no save',{k for k in s1 if s0.get(k)!=s1[k]}==set(),{k for k in s1 if s0.get(k)!=s1[k]})
    START={'vsbot':([('[data-q=s1]',0),('[data-q=go]',0),('#dRand',0),('#dOk',0)],"!!RB&&RB.mode==='cpu'"),'online':([],"NET.game==='card'&&!!document.getElementById('netMk')"),'local':([('[data-q=s1]',0),('[data-q=go]',0),('#dRand',0),('#dOk',0)],"/ผู้เล่น 2/.test(arBody.innerText)"),
     'rogue':([('#rgRand',0),('#rgGo',0)],"!!RS&&RS.team.length>0"),'tower':([('#dRand',0),('#dOk',0)],"!!T&&T.team.length===3"),'auto':([('#arBody [data-v="0"]',0)],"!!AC&&AC.round===1&&!!AC.env"),'tcg':([],"document.body.classList.contains('tcg-open')"),
     'cmd':([('#cm [data-m="0"]',0)],"!!document.querySelector('#cm canvas,#cm .cm-g,#cm [data-c],#cm svg')||!/ภารกิจ 12/.test(document.getElementById('cm').innerText)"),'td':([('#hC',0)],"/แมพ/.test(arBody.innerText)"),'m3':([('[data-a=rnd]',0),('[data-a=go]',0)],"!!M3G"),'ww':([('#mnGo',0)],"!!window.wlOpen"),
     'fb':([('.fb-pk',0),('.fb-pk',1),('.fb-pk',2),('[data-v=go]',0)],"!!FB"),'dle':([],"!!document.querySelector('#dl input')"),'wr':([('#wr [data-s="0"]',0)],"!/กะ 10/.test(document.getElementById('wr').innerText)"),'hell':([('.sim-pick .sp',0),('[data-v=go]',0)],"!!HW"),'dorm':([('dorm',i) for i in range(6)]+[('[data-v=go]',0)],"!!DM&&DM.res.length===6")}
    for k in K:
        if k in('dg','lw'):continue
        try:
            click(pg,f'.gx-o[data-k={k}]');pg.wait_for_timeout(500);S,J=START[k]
            for s,i in S:
                if s=='dorm':
                    # six different people; tiles without a number are copies made for grouping
                    pg.evaluate("i=>[...new Set([...document.querySelectorAll('.sim-pick .sp[data-v]:not(.lk)')].map(e=>+e.dataset.v))].sort((a,b)=>a-b).slice(i,i+1).forEach(v=>document.querySelector(`.sim-pick .sp[data-v=\"${v}\"]`).click())",i);pg.wait_for_timeout(150);continue
                click(pg,s,i)
            pg.wait_for_timeout(700);ok=pg.evaluate(J);ck(f'{k}: opens and starts',bool(ok),pg.inner_text('#arBody')[:160])
        except Exception as e:ck(f'{k}: opens and starts',False,str(e)[:300])
        ov=pg.evaluate("(()=>{const e=['#cm #cmX','#wr #wrX','#dl #dlX','#tcg .tg-x'].map(q=>document.querySelector(q)).find(x=>x&&x.offsetParent!==null);if(e){e.click();return 1}const w=document.querySelector('.wl');return 0})()");pg.wait_for_timeout(500)
        if k=='ww':
            x=pg.evaluate("(()=>{const o=[...document.body.children].filter(e=>e.id==='wl'||/^wl/.test(e.className||''));const t=o[0]&&[...o[0].querySelectorAll('button')].find(b=>/✕|ออก/.test(b.textContent));if(t)t.click();return [o.map(e=>e.id+'.'+e.className),!!t]})()");pg.wait_for_timeout(500)
        if pg.locator('.mgames').count()==0:back(pg)
        ck(f'{k}: back leads to More Games',has(pg,'.mgames') and pg.evaluate("!arena.hidden&&!document.body.classList.contains('tcg-open')"),pg.inner_text('#arBody')[:100])
        if not has(pg,'.mgames'):pg.evaluate("NH.more();0")
    ck('runs in progress are offered: Dorm Manager and Hell Week',has(pg,'.gx-n [data-sv]') and pg.evaluate("svList().map(x=>x[0])").__contains__('dorm'),pg.evaluate("svList().map(x=>x[0])"))
    w0=pg.evaluate("svGet('dorm').res.map(r=>r.p&&r.p.name||r.name).join()");load(pg);more(pg);ck('after a reload the run is still there',has(pg,'.gx-b [data-sv=dorm]'));click(pg,'.gx-b [data-sv=dorm]');ck('and goes on with the same people',pg.evaluate("DM.res.map(r=>r.p&&r.p.name||r.name).join()")==w0 and not has(pg,'.mgames'));back(pg);ck('back from a resumed run',has(pg,'.mgames'))
    pg.evaluate("arBody.scrollTop=900;0");y=pg.evaluate("arBody.scrollTop");click(pg,'.gx-o[data-k=m3]');back(pg);ck('the shelf is where it was left',abs(pg.evaluate("arBody.scrollTop")-y)<40,(y,pg.evaluate("arBody.scrollTop")))
    back(pg);pg.wait_for_timeout(1000);ck('back from the shelf leads to the main menu',hq(pg));more(pg,'mini');ck('the old Mini Games link opens that category',pg.evaluate("document.querySelector('[data-c=mini]').getAttribute('aria-pressed')")=='true' and pg.locator('.gx-o').count()==7);click(pg,'.gx-o[data-k=fb]');back(pg);ck('back inside that link',has(pg,'.mgames'));back(pg);pg.wait_for_timeout(1000);ck('and to the main menu',hq(pg));ck('no errors',not pg.er,pg.er[:4]);pg.context.close()
    for k,u in(('dg','dungeon.html'),('lw','lanewar.html')):
        pg=page(b);more(pg);click(pg,f'.gx-o[data-k={k}]');pg.wait_for_timeout(1500);ck(f'{k}: opens its page',u in pg.url and len(pg.inner_text('body'))>80,pg.url);h=pg.evaluate("[...document.querySelectorAll('a,button')].filter(e=>/index\\.html/.test(e.outerHTML)||/กลับ|ออก/.test(e.textContent)).length");ck(f'{k}: the page has a way back',h>0);pg.context.close()
    pg=page(b,q='?home=classic');pg.evaluate("document.getElementById('g49home')&&document.getElementById('g49home').remove();NH.battle();0");pg.wait_for_timeout(300);click(pg,'[data-k=mini]');ck('classic home: Mini Games opens the shelf',has(pg,'.mgames'));back(pg);ck('classic home: back to the battle page',has(pg,'[data-k=brawlhub]'));click(pg,'[data-k=cardtb]');ck('classic home: the card page is the card category',pg.evaluate("document.querySelector('[data-c=cards]').getAttribute('aria-pressed')")=='true');pg.context.close()
    pg=page(b,block='**/js/moregames.js*');pg.evaluate("NH.mini();0");pg.wait_for_timeout(300);ck('without the file the old mini game page is shown',pg.locator('.nm-t').count()==7);pg.context.close()
    # =============== STORY
    pg=page(b);story(pg);tx=pg.inner_text('.sarch');ck('new player: starts at Q1',pg.evaluate("SHUB.next().k")=='q' and 'START STORY' in tx);ck('six stories in their order',pg.evaluate("[...document.querySelectorAll('.sx-f')].map(e=>e.dataset.f)")==['q','hexe','kardia','lt','li','q6'])
    allt=''
    for f in('q','hexe','kardia','lt','li','q6'):click(pg,f'[data-f={f}]');allt+=pg.inner_text('.sarch')
    for f in('hexe','kardia','lt','li'):click(pg,f'[data-t={f}]');allt+=pg.inner_text('.sarch')
    SP=['THE INSPECTOR','NO VACANCY','AFTER HOURS','MISSING FRAMES','PLAYBACK','THE HOST','FALSE ADDRESS','PREVIOUS OPERATOR','THE AFTERMATH','SWITCHBOARD','EXCHANGE','MORNING AFTER','Storage Room','The Knock','Count Again','Borrowed Face','ราคาศูนย์','หอคอยสีขาว','แถวเท่ากัน','ชั้นหนังสือ','ความจริง','THE NEXT LINE','เก้าอี้ว่าง']
    ck('new player: nothing that was not reached is named',not [x for x in SP if x in allt],[x for x in SP if x in allt]);ck('Q6 says which missions exist','ภารกิจ 9–15' in allt)
    pg.evaluate("hxLive=()=>false;NH.story();0");pg.wait_for_timeout(200);tx=pg.inner_text('.sarch');ck('he.exe stays ??? before its time','???' in tx and 'he.exe' not in tx.lower() and pg.locator('[data-f=hexe]').is_disabled());pg.context.close()
    MID={'kd1':{'ch':3,'flags':{},'party':[]},'hxProg':{'n':2},'g49_q6':{'v':1,'created':1,'updated':2,'progress':{'missions':{'m01':{'done':True,'rank':'A','score':900},'m02':{'done':True,'rank':'B','score':700}},'act':1,'unlocked':['m01']},'tapes':['a','b'],'endings':[],'ending':None,'part2':{'done':False}},'g49_lt':{'act':2,'reunion':14,'endings':[],'diary':3},'g49_q5':{'held':12,'tot':58,'vig':1,'kp':1,'yr':2,'end':None}}
    pg=page(b,MID);story(pg);s0=snap(pg)
    d={}
    for f in('q','hexe','kardia','lt','li','q6'):click(pg,f'[data-f={f}]');d[f]=pg.inner_text('.sx-d');ck(f'{f}: its file opens beside the timeline',pg.evaluate("f=>document.querySelector('.sx-side .sx-d').dataset.d===f",f))
    st=lambda f:pg.evaluate("f=>SHUB.files().find(x=>x.k===f).steps.map(g=>(g.s||[]).map(s=>s.s).join(''))",f)
    ck('he.exe: two nights done, on the third',st('hexe')[0]=='okokonnono',st('hexe'));ck('Kardia: chapters 1 and 2 done, on 3; only their titles',st('kardia')==['okokonnonono'] and 'หอคอยสีขาว' in d['kardia'] and 'แถวเท่ากัน' not in d['kardia'],st('kardia'));ck('Last Thread: act 2, 14 of 40 names',st('lt')==['okonnono'] and '14/40' in d['lt']);ck('Last Ink: 12 of 58','12/58' in d['li']);ck('Q6: two done with their ranks, on the third, the rest unnamed',st('q6')==['okokonnonononono'] and 'NO VACANCY' in d['q6'] and 'AFTER HOURS' not in d['q6'] and 'อันดับ A' in d['q6'],st('q6'))
    ck('perspectives: three met, one sealed',pg.evaluate("[...document.querySelectorAll('.sx-wh li')].map(e=>e.className).join('|')")=='|||lk' and 'AFTERMATH' not in pg.inner_text('.sarch'));s1=snap(pg);ck('looking through the files changes no save',{k for k in s1 if s0.get(k)!=s1[k]}==set(),{k for k in s1 if s0.get(k)!=s1[k]})
    r={}
    for f in('hexe','kardia','lt','li'):click(pg,f'[data-t={f}]');r[f]=pg.inner_text('.sx-rc')
    ck('recaps: each tells its own part and stops there','คืนที่ 2' in r['hexe'] and 'คืนที่ 3' not in r['hexe'] and 'บทที่ 3' in r['kardia'] and 'บทที่ 4 ·' not in r['kardia'] and len(r['lt'])>200 and len(r['li'])>150,{k:v[:80] for k,v in r.items()})
    click(pg,'[data-f=kardia]');click(pg,'.sx-d .sx-go');pg.wait_for_selector('#kd',timeout=15000);pg.wait_for_timeout(1200);ck('Kardia opens and offers to go on',pg.evaluate("!!window.KD||!!window.kdOpen") and len(pg.inner_text('#kd'))>20,pg.inner_text('#kd')[:100]);pg.evaluate("(document.getElementById('kdQ')||document.getElementById('kdX')).click()");pg.wait_for_timeout(700);ck('leaving Kardia: the archive is there',not has(pg,'#kd') and has(pg,'.sarch') and pg.evaluate("!arena.hidden"))
    pg.evaluate("NH.story();0");ck('Continue follows the story opened last',pg.evaluate("SHUB.next().k")=='kardia' and 'CONTINUE STORY' in pg.inner_text('.sx-hero'))
    click(pg,'[data-f=hexe]');click(pg,'.sx-d .sx-go');pg.wait_for_timeout(700);ck('he.exe opens',has(pg,'.hx canvas'));pg.evaluate("document.querySelector('.hx-q').click()");pg.wait_for_timeout(2600);ck('leaving he.exe: the archive is there',not has(pg,'.hx') and has(pg,'.sarch'))
    click(pg,'[data-x]');pg.wait_for_timeout(200);ck('he.exe story reader opens',has(pg,'.hxs'));click(pg,'[data-st=back]');ck('and leads back',has(pg,'.sarch'))
    click(pg,'[data-f=q]');click(pg,'.sx-d .sx-go');ck('Q1 opens the game’s mode page',has(pg,'.nh-battle [data-k=brawlhub]'));back(pg);ck('back leads to the archive',has(pg,'.sarch'))
    back(pg);pg.wait_for_timeout(1000);ck('back from the archive leads to the main menu',hq(pg));k0={k:snap(pg)[k] for k in MID};ck('story saves are as they were',all(json.loads(k0[k])==v for k,v in MID.items() if k!='kd1') and json.loads(k0['kd1'])['ch']==3,{k:k0[k][:80] for k in k0});ck('no errors',not pg.er,pg.er[:4]);pg.context.close()
    for f,u,tn in(('lt','lastthread.html','g49_lt'),('li','lastink.html','g49_q5'),('q6','q6/index.html','g49_q6')):
        pg=page(b,MID);story(pg);click(pg,f'[data-f={f}]');click(pg,'.sx-d .sx-go');pg.wait_for_timeout(5000 if f=='q6' else 2500);ck(f'{f}: opens its own page',u in pg.url and pg.evaluate("document.querySelectorAll('canvas,button').length>0"),pg.url)
        if f=='q6':
            m=pg.evaluate("JSON.parse(localStorage.g49_q6).progress.missions");ck('q6: finds its two finished missions',m['m01']['done'] and m['m02']['done'] and len(m)==2,m);pg.screenshot(path='/tmp/bh/q6open.png')
        load(pg);story(pg);ck(f'{f}: afterwards Continue points to it',pg.evaluate("SHUB.next().k")==f,pg.evaluate("SHUB.next().k"));pg.context.close()
    M=lambda k:{'m%02d'%i:{'done':True,'rank':'S','score':1} for i in range(1,k+1)};Q=lambda k,**x:dict({'v':1,'progress':{'missions':M(k)},'tapes':[],'endings':[]},**x)
    END=dict(MID,hxProg={'n':6},p2={'act':6,'ending':'A','code':1},kdEndings={'break-low':1,'witness-mid':2},g49_lt={'act':4,'reunion':40,'endings':['take'],'diary':9},g49_q5={'held':58,'tot':58,'vig':4,'kp':4,'yr':9,'end':'x','line':'l'},g49_q6=Q(8))
    pg=page(b,END);story(pg);tx=pg.inner_text('.sarch');F=pg.evaluate("SHUB.files().map(f=>f.st)");ck('everything finished is marked so',F==['new','done','done','done','done','open'] or F==['open','done','done','done','done','open'],F);ck('endings: only those reached, by name','ท้องฟ้าเปิด' in tx and 'ลูกศิษย์' in tx and 'กลไกนาฬิกา' not in tx and '2/11' in tx and '1/3' in tx);ck('Q6 with all playable missions done says so','ผ่านครบ 8 ภารกิจ' in tx)
    click(pg,'[data-f=hexe]');x=pg.evaluate("[...document.querySelectorAll('.sx-xb button')].map(e=>e.innerText)");ck('he.exe finished: acts 3 to 5 can be replayed',sum('เล่นซ้ำ' in i for i in x)==3,x);pg.context.close()
    for q,t,no in((Q(15,ending='final_edit'),'THE MORNING AFTER','BETA'),(Q(15,ending='final_edit',part2={'done':True}),'NO ACTIVE TRANSMISSION','THE MORNING AFTER'),(Q(15),'THE DEAD FREQUENCY','THE MORNING AFTER'),(Q(14,ending='final_edit'),'THE DEAD FREQUENCY','THE MORNING AFTER')):
        pg=page(b,{'g49_q6':q});story(pg);z=pg.inner_text('[data-f=q6]');ck(f"Q6 rule: {len(q['progress']['missions'])} missions, ending {q.get('ending')}, Part II {bool(q.get('part2'))} → {t}",t in z and no not in pg.inner_text('.sarch'),z);pg.context.close()
    pg=page(b,dict(MID,hxProg={'n':6},p2={'act':2,'code':1}));story(pg);click(pg,'[data-f=hexe]');z=pg.inner_text('.sx-d');ck('Part 2: act 1 done, on act 2, the others unnamed','Three Notes' in z and 'The Knock' not in z,z[:200]);click(pg,'.sx-d .sx-go');pg.wait_for_timeout(500);ck('Part 2 starts at that act',pg.evaluate("localStorage.p2Play==='1'&&JSON.parse(localStorage.p2).act===2&&arena.hidden"));pg.context.close()
    pg=page(b,MID,block='**/js/storyhub.js*');pg.evaluate("NH.story();0");pg.wait_for_timeout(300);ck('without the file the old story page is shown',pg.locator('.nh-tl .nh-t').count()==6);pg.context.close()
    pg=page(b,{'g49_q6':'{broken','kd1':'null','g49_lt':'[]','p2':'5','wardMeta':'x','dle':'[]','tdSave':'null'});story(pg);ck('damaged saves do not break the archive',pg.locator('.sx-f').count()==6);back(pg);pg.wait_for_timeout(900);more(pg);ck('nor the shelf',pg.locator('.gx-o').count()==18);pg.context.close()
    # =============== layout
    J="""r=>{const B=document.getElementById('arBody'),R=document.querySelector(r),o={},vis=e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0&&getComputedStyle(e).visibility!=='hidden'},sc=e=>{let p=e.parentElement;while(p&&p!==B){if(/auto|scroll/.test(getComputedStyle(p).overflowX)&&p.scrollWidth>p.clientWidth+1)return true;p=p.parentElement}return false};if(B.scrollWidth>B.clientWidth)o.over=B.scrollWidth-B.clientWidth;const C=[...R.querySelectorAll('button,input')].filter(vis);
     const s=C.filter(e=>e.getBoundingClientRect().height<43).map(e=>e.textContent.slice(0,20));if(s.length)o.small=s;const f=C.filter(e=>{const q=e.getBoundingClientRect();return !sc(e)&&(q.left<-1||q.right>innerWidth+1)}).map(e=>e.textContent.slice(0,20));if(f.length)o.off=f;const c=[...R.querySelectorAll('h1,h2,h3,b,p,small')].filter(e=>vis(e)&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline').map(e=>e.textContent.slice(0,24));if(c.length)o.clip=c.slice(0,4);
     const L=[...R.querySelectorAll('.gx-b,.sx-li,.sx-d .sx-sp li,.sx-re li,.sx-wh li,.gx-p')].filter(vis),h=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){if(L[i].contains(L[j])||L[j].contains(L[i]))continue;const a=L[i].getBoundingClientRect(),d=L[j].getBoundingClientRect();if(L[i].closest('.sx-d')||L[j].closest('.sx-d'))if(L[i].closest('.sx-d')!==L[j].closest('.sx-d'))continue;if(Math.min(a.right,d.right)-Math.max(a.left,d.left)>2&&Math.min(a.bottom,d.bottom)-Math.max(a.top,d.top)>2)h.push(L[i].textContent.slice(0,12)+'×'+L[j].textContent.slice(0,12))}if(h.length)o.hit=h.slice(0,3);return o}"""
    for nm,w,h,t in(('desktop',1280,760,0),('wide',1920,1080,0),('laptop',1024,640,0),('tablet',820,1180,1),('phone',390,844,1),('small phone',360,640,1),('phone sideways',844,390,1)):
        pg=page(b,dict(MID,svDorm={'week':4,'res':[1,2],'money':1}),w,h,bool(t));more(pg);g=pg.evaluate(J,'.mgames');ck(f'{nm}: More Games fits',not g,json.dumps(g,ensure_ascii=False)[:400]);back(pg);pg.wait_for_timeout(900);story(pg);G={}
        for f in('hexe','q6'):
            (pg.locator(f'[data-f={f}]').tap() if t else pg.locator(f'[data-f={f}]').click());pg.wait_for_timeout(500);g=pg.evaluate(J,'.sarch')
            if g:G[f]=g
            if w<900 and not pg.evaluate("f=>!!document.querySelector('.sx-li .sx-d[data-d='+f+']')",f):G[f]='not under its row'
        ck(f'{nm}: Story fits, with a file open',not G,json.dumps(G,ensure_ascii=False)[:400])
        if w<900:pg.locator('[data-f=q6]').tap();pg.wait_for_timeout(200);ck(f'{nm}: a second tap closes the file',not has(pg,'.sx-d'))
        ck(f'{nm}: no errors',not pg.er,pg.er[:3]);pg.context.close()
    pg=page(b,MID,init="localStorage.setItem('pcmLang','en');");th=[];TH="r=>[...document.querySelectorAll(r+' *')].filter(e=>!e.children.length&&/[\\u0E01-\\u0E5B]/.test(e.textContent)&&e.offsetParent&&!e.closest('.sx-rc,.sx-xb')).map(e=>e.textContent.trim())"
    more(pg);pg.wait_for_timeout(500);th+=pg.evaluate(TH,'.mgames');back(pg);pg.wait_for_timeout(900);story(pg)
    for f in('q','hexe','kardia','lt','li','q6'):click(pg,f'[data-f={f}]');pg.wait_for_timeout(250);th+=pg.evaluate(TH,'.sarch')
    ck('English: no Thai left on the two pages (recaps excepted)',not th,sorted(set(th))[:40]);pg.context.close();b.close()
print(f'{n-bad}/{n} passed');sys.exit(bad>0)
