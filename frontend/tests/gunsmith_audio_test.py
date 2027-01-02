"""Weapon audio: every registered weapon, every sound checked against the state of the animation in the same frame. Emulated phone and desktop, headless Chromium. Nobody listened: this proves timing, coverage and state, not taste."""
import sys,json
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print(('PASS ' if ok else 'FAIL ')+t,x if not ok else '',flush=True)
def go(b,w,h,t,sel='.fp-go'):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,device_scale_factor=1);pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.on('console',lambda m:m.type in('error','warning') and 'THREE' in m.text and pg.er.append(m.text[:300]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam',localStorage.getItem('pcmGsJam')||'off')");pg.goto('http://localhost:8797/index.html?v=in');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=90000);pg.evaluate("PCM.arsenal._view().quality('low')");pg.wait_for_timeout(500);pg.click(sel);pg.wait_for_timeout(900);return pg
RUN="""(ids)=>{const F=PCM.arsenal._fp(),A=F.sound,out={};let mark=0;
const take=()=>{const L=A.log.filter(e=>e.i>mark);if(L.length)mark=L[L.length-1].i;return L.map(e=>e.k)};
const look=()=>{const s=F.state(),w=F._w();return{u:+s.u.toFixed(3),m:Math.hypot(...(w.mag||[0])),h:s.hatch,st:s.st}};
const play=(max=1600)=>{const L=[];L.mv=null;let k=0,p=look();do{F.step(1/90);const q=look();if(L.mv==null&&q.m>.35)L.mv=q.u;for(const e of take())L.push([e,q.u,Math.min(p.m,q.m),q.h,Math.max(p.m,q.m)]);p=q}while(F.state().st!=='idle'&&++k<max);return L};
for(const id of ids){const r=out[id]={};F.set(0,GSM.fire(id,{}));F.show(0);F.pose('hip');F.reset();F.show(0);for(let i=0;i<60;i++)F.step(1/60);take();const s0=F.state();r.kind=s0.kind;r.man=s0.man;r.act=A.who().act;r.cal=A.who().cal;
 for(let i=0;i<150;i++)F.step(1/60);r.idle=take();
 if(s0.kind==='melee'){F.once();r.fire=play().map(x=>x[0]);F.inspect(0);r.look=play(2400).map(x=>x[0]);continue}
 F.setAmmo(1e9);F.once();r.fire=take().concat(play().map(x=>x[0]));for(let i=0;i<40;i++)F.step(1/60);take();
 const M=F.state().mag;if(M>1){F.setAmmo(Math.max(1,Math.floor(M/2)));take();F.reload(0);r.tac=play();r.mv=r.tac.mv;r.tacAmmo=[F.state().ammo,F.state().mag]}
 F.reload(1);r.emp=play();r.empAmmo=[F.state().ammo,F.state().mag,F.state().open];
 F.setAmmo(0);take();F.once();r.dry=take();F.reset();F.show(0);F.setAmmo(1e9);for(let i=0;i<20;i++)F.step(1/60);take();
 F.inspect(0);r.look=play(2400);
 if(M>1){F.setAmmo(Math.max(1,Math.floor(M/2)));F.reload(0);let k=0;while(F.state().u<.3&&F.state().st==='reload'&&k++<900)F.step(1/90);take();const was=F.state().st;F.swap();F.step(1/90);const L=[];for(let i=0;i<260;i++){F.step(1/60);for(const e of take())L.push(e)}r.cut=[was,L];F.swap();for(let i=0;i<260;i++)F.step(1/60);take()}
}return out}"""
HAND={'touch','grip','slip','cloth','sling','gear','draw','wood','rattle','drumroll','floor','slapmag','step','casing','ding'}
FWD={'chargefwd','boltrel','hkslap','slidefwd','sliderel','boltclose','pumpfwd','leverup'}
OK={'slide':{'slideback','slidefwd','sliderel'},'bolt':{'boltup','boltopen','boltclose','boltdown','chargeback','chargefwd'},'pump':{'pumpback','pumpfwd'},'lever':{'leverdown','leverup'},'revolver':{'cylopen','cylspin','cylshut'},'break':{'breakopen','breakshut'}}
ALLM=set().union(*OK.values())|{'chargeback','chargefwd','boltrel','hkslap'}
def first(L,k): return next((e for e in L if e[0]==k),None)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']);pg=go(b,900,560,False)
    ids=pg.evaluate("OPX_DATA.WP.map(w=>w[2]+'|'+w[0])");R={}
    for i in range(0,len(ids),12):R.update(pg.evaluate(RUN,ids[i:i+12]))
    json.dump(R,open('/tmp/audio_events.json','w'))
    G={k:v for k,v in R.items() if v['kind']!='melee'};MG={k:v for k,v in G.items() if v['kind']=='mag'}
    names=lambda L:[e[0] for e in L or []]
    ck(f'{len(R)} registered weapons answered',len(R)==len(ids)==443,len(R))
    q=[k for k,v in G.items() if not v['cal']];ck('every firearm has a cartridge',not q,q)
    q=[(k,v['fire'][:4]) for k,v in G.items() if sum(e in('shot','rocket','grenade','stringfire') for e in v['fire'])!=1];ck('one trigger pull, exactly one gunshot',not q,q[:6])
    q=[(k,v['idle']) for k,v in R.items() if v['idle']];ck('a weapon at rest is silent for 2.5 s',not q,q[:5])
    q=[(k,v['dry']) for k,v in G.items() if 'dry' not in v['dry'] or 'shot' in v['dry']];ck('empty weapon: hammer only, no gunshot',not q,q[:6])
    q=[]
    for k,v in G.items():
        al=OK.get(v['act'],{'chargeback','chargefwd','boltrel','hkslap'});
        w=(set(v['fire'])|set(names(v.get('tac')))|set(names(v['emp']))|set(names(v['look'])))&ALLM-al
        if v['kind']=='mgl':w-=OK['revolver']
        if w:q.append((k,v['act'],sorted(w)))
    ck('no sound of a mechanism the weapon does not have',not q,q[:12])
    q=[(k,names(v['tac'])) for k,v in MG.items() if v.get('tac') and (names(v['tac']).count('seat')!=1 or names(v['tac']).count('magout')!=1)];ck(f'{len(MG)} magazine weapons: one removal and one seating per reload',not q,q[:5])
    q=[(k,first(v['tac'],'seat')[1:3]) for k,v in MG.items() if v.get('tac') and first(v['tac'],'seat') and first(v['tac'],'seat')[2]>1.3];ck('the seating sound falls on the frame in which the magazine is home',not q,q[:6])
    q=[(k,first(v['tac'],'magout')[1:]) for k,v in MG.items() if v.get('tac') and first(v['tac'],'magout') and v['mv'] is not None and k not in('sn|ZRG 20mm','sn|DSR-50','smg|MGV-176') and abs(first(v['tac'],'magout')[1]-v['mv'])>.035];ck('the removal sound falls on the frame in which it starts to leave (not the 20 mm and the DSR-50: half full, their three-round magazine is already empty and simply drops after the click; MGV-176: known, its pan is twisted loose first)',not q,q[:6])
    q=[(k,sorted(set(names(v['tac']))&FWD)) for k,v in MG.items() if v.get('tac') and set(names(v['tac']))&FWD];ck('a reload with a round chambered works no bolt',not q,q[:6])
    q=[(k,names(v['emp'])) for k,v in MG.items() if sum(e in FWD for e in names(v['emp']))!=1 or [i for i,e in enumerate(v['emp']) if e[0] in FWD][-1]<[i for i,e in enumerate(v['emp']) if e[0]=='seat'][0]];ck('an empty reload chambers once, after the magazine is seated',not q,q[:5])
    q=[(k,v.get('tacAmmo'),v['empAmmo']) for k,v in G.items() if (v.get('tacAmmo') and v['tacAmmo'][0]<v['tacAmmo'][1]) or v['empAmmo'][0]<v['empAmmo'][1] or v['empAmmo'][2]];ck('ammunition and chamber are right after every reload',not q,q[:6])
    sl={k for k,v in MG.items() if 'hkslap' in names(v['emp'])};q=[k for k in sl if not any(x in k for x in('MP5','HK91','HK93','G3','Lachmann','CETME','RAPP'))];ck(f'HK slap only on roller-delayed HK patterns ({len(sl)})',sl and not q,q)
    q=[]
    for k,v in G.items():
        if v['kind']!='belt':continue
        for w in('tac','emp'):
            N=[e for e in names(v.get(w)) if e in('latch','coveropen','boxoff','boxon','belttray','covershut')];c=first(v[w],'covershut')
            if N!=['latch','coveropen','boxoff','boxon','belttray','covershut'] or c[3]>.25:q.append((k,w,N,c))
    ck('belt guns: latch, cover, box off, box on, belt in the tray, cover shut, in that order and with the cover really down',not q,q[:4])
    late={'seat','well','magout','boxon','boxoff','covershut','belttray','shellin','shellseat','boltrel','hkslap','slidefwd','sliderel','chargefwd','boltclose','cylshut','breakshut','loader','rocketin'}
    q=[(k,sorted(set(v['cut'][1])&late)) for k,v in G.items() if v.get('cut') and v['cut'][0]=='reload' and set(v['cut'][1])&late];ck(f"{sum(1 for v in G.values() if v.get('cut') and v['cut'][0]=='reload')} reloads broken off by a weapon switch: nothing of them is heard afterwards",not q,q[:5])
    q=[k for k,v in MG.items() if not set(names(v['tac'] if v.get('tac') else v['emp']))&{'touch','draw','grip'}];ck('hands are heard during reloads',not q,q[:6])
    q=[k for k,v in R.items() if not v['look']];ck('every inspection has its sounds',not q,q[:6])
    q=[(k,names(v['look'])) for k,v in MG.items() if names(v['look']).count('seat')!=names(v['look']).count('magout')];ck('inspections: a magazine that leaves comes back, one sound each',not q,q[:5])
    q=[(k,m,max(names(v.get(m)).count(x) for x in('rattle','drumroll','sling','cloth'))) for k,v in G.items() for m in('tac','emp') if v.get(m) and max(names(v[m]).count(x) for x in('rattle','drumroll','sling','cloth'))>9];ck('loose rounds and gear stay occasional',not q,q[:6])
    # techniques
    r=pg.evaluate("""()=>{const F=PCM.arsenal._fp(),A=F.sound,o={};for(const t of ['pouch','mar','ell','tac']){F.set(0,GSM.fire('ar|Colt M4A1',{}));F.show(0);F.reset();F.show(0);F.setAmmo(12);for(let i=0;i<30;i++)F.step(1/60);const m=A.log.length?A.log[A.log.length-1].i:0;F.tech(t);F.reload(0);let k=0;do F.step(1/90);while(F.state().st!=='idle'&&++k<1600);o[t]=A.log.filter(e=>e.i>m).map(e=>e.k)}F.tech('auto');return o}""")
    ck('married and L reloads: magazines touch, change over, the old one is put away',all('clack' in r[t] and r[t].count('seat')==1 and 'stow' in r[t] for t in('mar','ell')) and 'stow' in r['pouch'] and 'stow' not in r['tac'],r)
    # sustained fire, sprint, suppressor, rooms, distance, voices
    r=pg.evaluate("""async()=>{const F=PCM.arsenal._fp(),A=F.sound;A.unlock();F.set(0,GSM.fire('lmg|M60',{}));F.show(0);F.reset();F.show(0);const zz=(t)=>new Promise(r=>setTimeout(r,t));await zz(900);F.setAmmo(1e9);for(let i=0;i<4&&F.state().mode!=='auto';i++)F.mode();const m=A.log[A.log.length-1].i;F.trigger(true);let v=0;for(let i=0;i<120;i++){F.step(1/60);v=Math.max(v,A.voices());if(i%6==0)await zz(16)}F.trigger(false);const n=A.log.filter(e=>e.i>m&&e.k==='shot').length,used=150-F.state().ammo;const st=A.stats(),S={n,shots:F.state().mag-F.state().ammo,v,ctx:A.state(),st};
      F.reset();F.show(0);F.pose('sprint');F.move(true);for(let i=0;i<30;i++)F.step(1/60);const m2=A.log[A.log.length-1].i;for(let i=0;i<120;i++)F.step(1/60);S.run=A.log.filter(e=>e.i>m2).map(e=>e.k);F.move(false);F.pose('hip');
      F.set(0,GSM.fire('ar|Colt M4A1',{muz:1}));F.show(0);F.reset();F.show(0);F.once();S.sup1=A.log[A.log.length-1].sup||A.log.filter(e=>e.k==='shot').pop().sup;F.set(0,GSM.fire('ar|Colt M4A1',{muz:0}));F.show(0);F.reset();F.show(0);for(let i=0;i<30;i++)F.step(1/60);F.once();S.sup0=A.log.filter(e=>e.k==='shot').pop().sup;for(const k of ['small','hall','street','open','range'])A.room(k);A.place(200,.5,1);F.step(.3);F.once();A.place(0,0,0);return S}""")
    ck('sustained fire: one sound per round',r['n']==r['shots'] and r['n']>8,r);ck('voices stay under the limit',0<r['v']<=26,r['v']);ck('audio context runs',r['ctx']=='running',r['ctx']);ck('memory for eight weapons stays small',r['st']['bytes']<18e6,r['st'])
    ck('sprinting: steps, and gear in between',r['run'].count('step')>=4 and len(r['run'])<=r['run'].count('step')*3+3,r['run']);ck('changing the suppressor changes the profile',r['sup0']=='m0' and r['sup1']=='m1',(r['sup0'],r['sup1']))
    r=pg.evaluate("""async()=>{const F=PCM.arsenal._fp(),A=F.sound;F.trigger(false);F.stop();A.hush('gun');A.hush('mv');A.hush('fly');await new Promise(r=>setTimeout(r,900));F.set(0,GSM.fire('ar|AK-47',{}));F.show(0);F.reset();F.show(0);const f0=A.voices();F.setAmmo(9);F.reload(0);for(let i=0;i<70;i++)F.step(1/60);const a=A.voices();F.swap();await new Promise(r=>setTimeout(r,120));return[f0,a]}""");ck('voices are released',r[0]<=2,r)
    ck('no page errors',not pg.er,pg.er[:3]);pg.context.close()
    for nm,(w,h,t) in {'desktop':(1280,720,False),'phone':(390,844,True),'landscape':(844,390,True)}.items():
        pg=go(b,w,h,t);pg.evaluate("document.querySelector('[data-f=sound]').scrollIntoView()");pg.evaluate("document.querySelector('[data-f=sound]').click()");pg.wait_for_timeout(500);ov=pg.evaluate("()=>{const e=[...document.querySelectorAll('.au button,.au select,.au input')].filter(e=>e.getClientRects().length);const p=document.querySelector('.au').getBoundingClientRect();return{n:e.length,h:Math.min(...e.filter(x=>x.tagName!=='INPUT').map(x=>x.getBoundingClientRect().height)),out:e.filter(x=>!x.closest('.au-s')&&(x.getBoundingClientRect().right>innerWidth+1)).length,top:p.top/innerHeight,sc:document.documentElement.scrollWidth-innerWidth,opt:document.querySelectorAll('.au option').length}}");ck(f'{nm}: the sound studio lists every weapon and fits',ov['n']>25 and ov['h']>=44 and ov['out']==0 and ov['sc']<=1 and ov['opt']==443,ov)
        pg.click('[data-a=one]');pg.wait_for_timeout(400);l=pg.evaluate("PCM.arsenal._fp().sound.log.map(e=>e.k)");ck(f'{nm}: one shot plays',l.count('shot')==1,l[-6:]);pg.click('[data-a=emp]');pg.wait_for_timeout(4200);l=pg.evaluate("document.querySelector('.au-l').textContent");ck(f'{nm}: the reload is listed as it happens','แม็กเข้าที่' in l or 'แม็กออก' in l,l)
        pg.select_option('[data-a=w]','lmg|M60');pg.wait_for_timeout(700);ck(f'{nm}: another weapon can be chosen',pg.evaluate("PCM.arsenal._fp().state().id")=='lmg|M60');pg.click('[data-a=exit]');pg.wait_for_timeout(500);ck(f'{nm}: closing brings the player\'s own weapon back',pg.evaluate("PCM.arsenal._fp().state().id")!='lmg|M60' and not pg.get_attribute('#pcmArs','data-au'));ck(f'{nm}: no errors',not pg.er,pg.er[:3]);pg.screenshot(path=f'/tmp/au_{nm}.png') if 0 else None;pg.context.close()
    b.close()
print(f'{n-bad}/{n} passed');sys.exit(bad>0)
