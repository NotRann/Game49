"""The kits that belong to a single gun, in a running match: every kind of trick fitted through the loadout screen, fired and measured; the list of the Gunsmith; and a sample of other guns for errors. Rules, numbers and shapes of all of them: arsenal/tools/arena_aftermarket_check.sh. Emulated Chromium, stepped clock. arena_signature_test.py [http://localhost:8797] [picture folder]"""
import sys,os,re,json
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';OUT=sys.argv[2] if len(sys.argv)>2 else '';n=bad=0
D=os.path.dirname(os.path.abspath(__file__));src=open(os.path.join(D,'arena_fps_test.py')).read().split('\n');exec([l for l in src if l.startswith('INIT=')][0]);exec([l for l in src if l.startswith('STEP=')][0])
l2=open(os.path.join(D,'arena_loadout_test.py')).read();H=l2[l2.index('H="""')+5:];H=H[:H.index('"""')]
af=open(os.path.join(D,'arena_aftermarket_test.py')).read();i=af.index('()=>{window.WEAR=');WEAR=af[i:af.index('"""',i)]
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:700],flush=True)
SIG=[json.loads(re.sub(r'([{,])(\w+):',r'\1"\2":',m)) for m in re.findall(r'^  (\[.*\]),?$',open(os.path.join(D,'../../arsenal/src/signature_data.js')).read(),re.M)];BY={q[0]:q for q in SIG}
import unicodedata
kid=lambda g:'u-'+g.split('|')[0]+'-'+re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',g.split('|')[1]).lower())
RUN="""([k,g,o9])=>{const o=WEAR(k,g),A=A9(),M=A.M,me=A.me;QUIET();o.ev={};const say=M.say;let t0=0;o.d=[];M.say=function(q,x){o.ev[q]=(o.ev[q]||0)+1;if(q==='dmg'&&x.a===0)o.d.push([+(M.t-t0).toFixed(2),x.i,x.d]);return say.apply(this,arguments)};
 const F=M.P.filter(p=>p.team&&p.i),T=F[0],T2=F[1],st=M.w.m.spawns.flat();M.P.forEach(p=>{if(p.i&&p!==T&&p!==T2){p.dead=1e6;p.hp=0}});let a=0,best=0;for(const q of st){const y=M.w.ground(q[0],q[1],9,.2);for(let r=0;r<6.28;r+=.15){const h=M.w.ray([q[0],y+1.2,q[1]],[Math.cos(r),0,Math.sin(r)],60),l=h?h[0]:60;if(l>best){best=l;a=r;me.x=q[0];me.y=y;me.z=q[1]}}}const d=Math.min(o9.d||7,best-3);o.dist=d;
 const Y0=me.y,X0=me.x,Z0=me.z,hp=o9.hp||1e5,at=(P,q,s)=>Object.assign(P,{x:me.x+Math.cos(a)*q-Math.sin(a)*s,z:me.z+Math.sin(a)*q+Math.cos(a)*s,y:Y0,vx:0,vy:0,vz:0,dead:0,prot:0,armor:0});let kill=!!o9.kill;const pin=()=>{if(!(kill&&T.dead>0)){at(T,d,0);if(!kill)T.hp=hp}if(o9.two){at(T2,o9.two==='line'?d+2:d,o9.two==='line'?0:1.6);T2.hp=1e5}else{T2.dead=1e6;T2.hp=0}me.yaw=a;me.pitch=-Math.atan2(.5,d);me.x=X0;me.z=Z0;me.vx=o9.move?3:0;me.vz=0;if(o9.slide){me.y=Y0+.3;me.vy=3;me.on=false}else me.y=Y0;A.look(0,0)};
 A.ads(true);for(let i=0;i<(o9.wait||150);i++){pin();A.step(1/60)}o.n1=A.bag().n;t0=M.t;const s0=(M.stat(me,me.gun)||{}).n||0;if(o9.empty)A.range.spend(Math.max(0,A.bag().n-o9.empty));if(kill){T.hp=20}const gap=o9.gap||0;let left=o9.shots||6;o.sig=[];for(let i=0;i<(o9.steps||400)&&left>0;i++){pin();const b=M.stat(me,me.gun).n;A.trigger(true);A.step(1/60);A.trigger(false);if(M.stat(me,me.gun).n>b){left--;o.sig.push(A.fic?A.fic.sig:'');for(let j=0;j<gap;j++){pin();A.step(1/60)}}}o.st=[T.chill||0,T.stun||0,T.fire9?1:0];for(let i=0;i<(o9.after||90);i++){pin();A.step(1/60)}o.shots=M.stat(me,me.gun).n-s0;o.n2=A.bag().n;o.steps=M.arcMe[g].steps;o.base=M.arcOf(g).steps;M.say=say;A.ads(false);return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':1280,'height':720},service_workers='block');pg=c.new_page();pg.er=[];pg.set_default_timeout(90000);pg.on('pageerror',lambda e:'textContent' in str(e) or pg.er.append(str(e)[:300]));pg.on('console',lambda m:'arena' in m.text and m.type in('warning','error') and pg.er.append(m.text[:300]))
    pg.add_init_script(INIT+";localStorage.setItem('pcmGsJam','off');if(!localStorage.pcmArena)localStorage.setItem('pcmArena',"+json.dumps(json.dumps({'opt':{'mode':'tdm','map':'site','p':'ar|Colt M4A1','s':'hg|Glock 17','me':'me|Combat Knife'}}))+")");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate(STEP);pg.evaluate(H);pg.evaluate('PCM.arenafps._menu&&PCM.arenafps._menu()');pg.evaluate("document.querySelector('.af-m [data-a=go]').click();afHalt();0");pg.evaluate("afRun(20)");pg.evaluate("CALM();afRun(60)");pg.evaluate(WEAR)
    def go(g,**o):
        r=pg.evaluate(RUN,[kid(g),g,o]);r['x']=[q[2] for q in r['d']];return r
    med=lambda L:sorted(L)[len(L)//2] if L else 0
    r=go('ar|Colt M4A1',shots=6);ck('the kit of this gun stands first and says that it is only for it','เฉพาะปืนกระบอกนี้' in r['txt'] and 'Old Reliable' in r['txt'] and r['on'],r['txt'][:90]);ck('RAMP: each hit in a row is stronger, four times at most, and the hands see how much',r['x'][0]<r['x'][1]<r['x'][2]<r['x'][3] and r['sig'][3].startswith('+'),[r['x'],r['sig']])
    r=go('ar|SIG MCX (BO7)',shots=14);ck('NTH: every seventh is the strong one',len(r['x'])==14 and all((v>med(r['x'])*1.7)==(i%7==6) for i,v in enumerate(r['x'])),[r['x'],r['sig'][:8]])
    r=go('hg|Glock 17',shots=8,empty=8);ck('LAST: the end of the magazine is stronger',len(r['x'])>=8 and r['x'][7]>r['x'][0]*1.4,r['x'])
    r=go('ar|FN FAL',shots=3);ck('OPEN: the first shot after a pause is stronger',r['x'][0]>r['x'][1]*1.3,r['x'])
    r=go('ar|FN SCAR-L',shots=2,hp=1000);r2=go('ar|FN SCAR-L',shots=2,hp=55);ck('FIN: against somebody who is nearly down',r2['x'] and r2['x'][0]>r['x'][0]*1.3 or r2['x'][0]>=55,[r['x'],r2['x']])
    r=go('ar|IWI Galil ACE',shots=2,hp=400);r2=go('ar|IWI Galil ACE',shots=2,hp=140);ck('FULL: the hit that opens',r['x'][0]>r2['x'][0]*1.2,[r['x'],r2['x']])
    r=go('smg|Beretta PMX',shots=2);r2=go('smg|Beretta PMX',shots=2,slide=1);ck('SLID: out of a slide',r2['x'] and r2['x'][0]>r['x'][0]*1.2,[r['x'],r2['x']])
    r=go('ar|Han 86',shots=2);r2=go('ar|Han 86',shots=2,move=1);ck('STILL: standing still counts, moving does not',r['x'][0]>r2['x'][0]*1.2 if r2['x'] else False,[r['x'],r2['x']])
    r=go('ar|DS20 Mirage',shots=2,d=4);ck('FAN: one shot, several bullets side by side',r['shots']>=2 and len(r['x'])==3*r['shots'],[r['shots'],r['x']])
    r=go('smg|SIG Sauer MPX',shots=3,two='side');I=set(q[1] for q in r['d']);ck('ARC: jumps to the man beside him, weaker',len(I)==2 and r['ev'].get('arc9',0)>=2,[r['d'][:6],r['ev'].get('arc9')])
    r=go('ar|AK-12K',shots=1,after=80);ck('STICK: goes off later',r['ev'].get('pop')==1 and len(r['d'])>=2 and .5<r['d'][-1][0]-r['d'][0][0]<.75,[r['d'],r['ev'].get('pop')])
    r=go('ar|AK-47',shots=1,after=150);ck('BURN: goes on burning',r['st'][2]==1 and len(r['x'])>=3,r['x'])
    r=go('ar|Peacekeeper Mk1',shots=1);ck('SLOW: the one who is hit is slow',r['st'][0]>.3,r['st'])
    r=go('ar|ShAK-12',shots=1);ck('STUN: and dazed',r['st'][1]>.15,r['st'])
    r=go('ar|OTs-14 Groza',shots=1);ck('POP: bursts where it lands',r['ev'].get('pop')==1 and len(r['x'])>=2,r['x'])
    r=go('ar|AK-74N',shots=2,two='line',d=5);I=[q[1] for q in r['d']];ck('PIERCE: goes on into the one behind, weaker',len(set(I))==2 and r['d'][1][2]<r['d'][0][2],r['d'][:4])
    r=go('ar|EGRT-17',shots=1,kill=1,empty=5);ck('FEED: a kill puts rounds back into the magazine, no more than it holds',r['ev'].get('feed9')==1 and r['n2']>5,[r['n2'],r['ev'].get('feed9')])
    r=go('ar|Cronen Osprey',shots=1);ck('REV: weaker near, stronger far',r['steps'][0][1]<r['steps'][-1][1],r['steps'])
    r=go('ar|Hyeon Burst',shots=3);ck('BURST and RAMP together',r['shots']>=3 and len(r['x'])>=3 and r['x'][2]>r['x'][0],[r['shots'],r['x']])
    r=go('sg|DP-12',shots=1);ck('TWIN on a shotgun: both barrels',len(r['x'])>=4 or r['x'] and r['x'][0]>60,r['x'][:6])
    if OUT:
        os.makedirs(OUT,exist_ok=True)
    e0=len(pg.er);L=[q[0] for q in SIG][5::17];R={}
    for g in L:
        try: r=go(g,shots=2,after=5);R[g]=r['gun']==g and r['shots']>=1
        except Exception as e: R[g]='not listed' if "reading 'click'" in str(e) else str(e)[:120]
        if OUT and len(R)<13: pg.evaluate("()=>{A9().draw()}");pg.screenshot(path=f"{OUT}/sig_{re.sub('[^a-z0-9]','',g.lower())}.jpg",type='jpeg',quality=80)
    ck(f'{len(L)} other guns with their own kits: in the hands and firing',all(v is True or v=='not listed' for v in R.values()) and list(R.values()).count(True)>12,{g:v for g,v in R.items() if v is not True});ck('no errors',not pg.er,pg.er[:3]);b.close()
print(f'{n} checks {bad} failed');sys.exit(1 if bad else 0)
