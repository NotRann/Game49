"""Ammunition and shotgun mechanics in the Gunsmith range: every firearm loads, fires, reloads and runs dry with the rounds of ammo_data.js; every shotgun works like its own mechanism; two-barrel guns keep each chamber. Headless Chromium, emulated phone."""
import sys,json
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print(('PASS ' if ok else 'FAIL ')+t,x if not ok else '',flush=True)
def go(b,w,h,t,sel='.fp-go'):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,device_scale_factor=1);pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.on('console',lambda m:m.type in('error','warning') and 'THREE' in m.text and pg.er.append(m.text[:300]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam',localStorage.getItem('pcmGsJam')||'off')");pg.goto('http://localhost:8797/index.html?v=in');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=90000);pg.evaluate("PCM.arsenal._view().quality('low')");pg.wait_for_timeout(500);pg.click(sel);pg.wait_for_timeout(900);return pg

PRE="""()=>{window.AT={F:PCM.arsenal._fp(),st(n,d){for(let i=0;i<n;i++)AT.F.step(d||1/60)},put(id,att){const F=AT.F;F.set(0,GSM.fire(id,att||{}));F.show(0);F.pose('hip');F.reset();F.show(0);AT.st(30);return F.state()},all(){const s=AT.F.state();return s.ammo+s.res},rest(max){let k=0;while(AT.F.state().st!=='idle'&&k++<(max||2400))AT.F.step(1/60);return k/60},pull(){const F=AT.F;F.trigger(true);AT.st(2);F.trigger(false);const s=F.state();return s}};AT.st(1)}"""
EV="""(ids)=>{const F=AT.F,out={};for(const id of ids){const r=AMMO.row(id),e=[],s=AT.put(id);if(s.ammo!==r.cap||s.mag!==r.cap)e.push(['start',s.ammo,s.mag,r.cap]);if(s.res!==AMMO.reserve(id))e.push(['spare',s.res,AMMO.reserve(id)]);
 const t0=AT.all();let shots=0,k=0;while(F.state().ammo>0&&k++<420){const a=F.state().ammo;F.once();if(F.state().ammo===a-1)shots++;else if(F.state().ammo!==a)e.push(['step',a,F.state().ammo]);AT.rest(200);AT.st(12)}if(shots!==r.cap)e.push(['shots',shots]);if(F.state().ammo<0)e.push('negative');F.once();AT.st(3);if(F.state().ammo!==0)e.push(['fired empty',F.state().ammo]);
 F.reload(0);let lo=1e9,hi=0,q=0;while(F.state().st==='reload'&&q++<2600){F.step(1/60);const a=AT.all();lo=Math.min(lo,a);hi=Math.max(hi,a)}const z=F.state();if(z.ammo!==Math.min(r.cap,t0-r.cap))e.push(['reload',z.ammo,r.cap]);if(AT.all()!==t0-shots)e.push(['sum',AT.all(),t0-shots]);if(hi>t0-shots)e.push(['duplicated on the way',hi,t0-shots]);
 if(r.cap>1&&!['belt','cyl'].includes(r.feed)){F.setAmmo(1);const b=AT.all();F.reload(0);AT.rest();const y=F.state();const w=r.hand?Math.min(r.cap+(r.chamber?1:0),b):r.cap+(r.chamber?1:0);if(y.ammo!==w&&!(r.hand&&y.ammo===Math.min(r.cap,b)&&!['tube','twin'].includes(r.feed)))e.push(['partly loaded',y.ammo,w]);if(AT.all()!==b)e.push(['partly sum',AT.all(),b])}
 F.set(1,GSM.fire('hg|Glock 17',{}));F.setAmmo(Math.max(1,r.cap>>1));const c=AT.all();F.swap();AT.rest();F.swap();AT.rest();if(AT.all()!==c||F.state().id!==id)e.push(['switching',AT.all(),c]);if(e.length)out[id]=e}return out}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']);pg=go(b,390,844,True);pg.evaluate(PRE)
    ids=pg.evaluate("AMMO.ids");bad_={};quick='quick' in sys.argv
    for i in range(0,0 if quick else len(ids),10):bad_.update(pg.evaluate(EV,ids[i:i+10]))
    ck(f'{len(ids)} firearms: start full, one round a shot, dry at zero, reload from the spare rounds, nothing appears or disappears, switching keeps the count',len(ids)==400 and not bad_,dict(list(bad_.items())[:14]) if bad_ else '')
    r=pg.evaluate("""()=>{const e=[];let c=0;for(const id of AMMO.ids)for(const s of ['mag','pmag'])(OPX_DATA.A[s]||[]).forEach((a,i)=>{const f=GSM.fire(id,{[s]:i}),w=GSM.sheet(id,{[s]:i}).rows.find(r=>r.k==='mag').b;c++;if(f.mag!==w||w!==AMMO.cap(id,{[s]:i}))e.push([id,s,i,f.mag,w])});return[c,e]}""");ck(f'{r[0]} magazine parts: the number on the sheet is the number in the gun',not r[1],r[1][:6])
    A=pg.evaluate("""()=>{const o={},F=AT.F;for(const id of AMMO.acts){const s=AT.put(id),L=[],a={act:s.act,modes:s.modes,cap:s.mag,feed:AMMO.row(id).feed};
      for(let i=0;i<4&&F.state().ammo>0;i++){const n=F.state().ammo,c=F.state().cur;AT.pull();const q=F.state();L.push([n-q.ammo,q.st]);let pump=0,lev=0;while(F.state().st==='cycle'){F.step(1/60);pump=Math.min(pump,F.state().parts.pump);lev=Math.min(lev,F.state().parts.lever)}L[i].push(+pump.toFixed(1),+lev.toFixed(1));AT.st(24)}a.L=L;
      AT.put(id);F.trigger(true);AT.st(90);F.trigger(false);a.hold=s.mag-F.state().ammo;AT.rest();
      if(s.modes.includes('both')){AT.put(id);F.mode();AT.pull();AT.st(6);a.both=2-F.state().ammo}
      if(s.modes.includes('pump')){AT.put(id);F.mode();AT.pull();a.pumped=F.state().st;AT.rest()}o[id]=a}return o}""")
    json.dump(A,open('/tmp/shotguns.json','w'))
    for k,a in A.items():
        e=[];one=all(x[0]==1 for x in a['L'])
        if not one:e.append('rounds per pull')
        strokes=[x[2]<-5 for x in a['L']];lev=[x[3]<-.5 for x in a['L']];act=a['act']
        if act=='pump' and not all(strokes):e.append('stroke missing')
        if act=='twin' and strokes!=[False,True,False,True]:e.append(['stroke after every second shot',strokes])
        if act=='lever' and not all(lev):e.append('lever')
        if act in('semi','cyl','hybrid','auto','ou','sxs','tri') and any(strokes):e.append('pumped by itself')
        if act=='auto' and a['hold']<4:e.append(['held',a['hold']])
        if act!='auto' and a['hold']!=1:e.append(['held',a['hold']])
        if act=='sxs' and a.get('both')!=2:e.append(['both barrels',a.get('both')])
        if act=='hybrid' and a.get('pumped')!='cycle':e.append('no pump mode')
        ck(f"{k.split('|')[1]}: {act}, {a['cap']} in {a['feed']}, held trigger 1.5 s = {a['hold']}",not e,[e,a])
    B="""([id,ch,act])=>{const F=AT.F,s=AT.put(id),w=F._w(1);const o={};w.ch=ch.slice();w.ammo=ch.filter(c=>c==='live').length;const res=w.res,A=F.sound;const m=A.log.length?A.log[A.log.length-1].i:0;let brk=0,shotOpen=0,k=0;const seen=[];F.reload(0);
      while(F.state().st==='reload'&&k++<1500){F.step(1/60);const q=F.state();const j=q.ch.join();if(seen[seen.length-1]!==j)seen.push(j);if(act==='stop'&&q.ammo>0&&!o.stop&&q.opened){F.trigger(true);F.step(1/60);F.trigger(false);o.stop=1}if(act==='swap'&&q.u>.62){F.set(1,GSM.fire('hg|Glock 17',{}));F.swap();AT.rest();F.swap();AT.rest();break}if(q.opened){const n=q.shots;F.once();if(F.state().shots!==n)shotOpen++}}AT.rest();
      const z=F.state();const L9=A.log.slice(),n9=z.shots;F.once();const fires=F.state().shots===n9+1;return{fires,ch:z.ch,ammo:z.ammo,used:res-z.res,seen,shotOpen,opened:z.opened,t:k/60,snd:L9.filter(e=>e.i>m).map(e=>e.k).filter(x=>['breakopen','hulls','shellin','breakshut','shot'].includes(x))}}"""
    for id in ['sg|Citori 725 (MWII)','sg|Citori 725 (MWII)','sg|Stevens DB']:
        nm=id.split('|')[1];g=lambda ch,act='':pg.evaluate(B,[id,ch,act]);x=g(['spent','spent']);ck(f'{nm}: both fired, both replaced',x['ch']==['live','live'] and x['used']==2 and x['snd']==['breakopen','hulls','shellin','shellin','breakshut'] and x['seen'][:2]==['spent,spent',','],x);t2=x['t']
        x=g(['spent','live']);ck(f'{nm}: first barrel fired, its hull leaves and the other live shell stays',x['ch']==['live','live'] and x['used']==1 and x['seen'][0]=='spent,live' and x['seen'][1]==',live' and x['t']<t2,x)
        x=g(['live','spent']);ck(f'{nm}: second barrel fired',x['ch']==['live','live'] and x['used']==1 and x['seen'][1]=='live,',x)
        x=g(['live','live']);ck(f'{nm}: both live, nothing is opened or thrown away',x['ch']==['live','live'] and x['used']==0 and not x['snd'],x)
        x=g(['spent','spent'],'stop');ck(f'{nm}: stopped after the first shell, one is in',x['ammo']==1 and x['used']==1 and not x['opened'] and x['snd'].count('shellin')==1,x)
        x=g(['spent','spent'],'swap');ck(f'{nm}: switched away in the middle, count stays honest',x['used']==x["ammo"] and not x["opened"] and x["fires"],x);ck(f'{nm}: does not fire while open',not x['shotOpen'],x)
    x=pg.evaluate(B,['hg|TP-82',['spent','spent','live'],'']);ck('TP-82: three barrels, the live rifle round stays',x['ch']==['live']*3 and x['used']==2,x)
    x=pg.evaluate("""()=>{const F=AT.F;AT.put('sg|Mossberg 590');F.setAmmo(3);const r=F.state().res;F.reload(0);let k=0;while(F.state().ammo<5&&k++<900)F.step(1/60);F.trigger(true);F.step(1/60);F.trigger(false);AT.rest();const a=F.state();F.reload(0);AT.rest();const b=F.state();return[a.ammo,r-a.res,b.ammo,r-b.res]}""");ck('tube gun: stopped after two or three shells, then continued to full + 1 in the chamber',x[0] in(5,6) and x[1]==x[0]-3 and x[2]==9 and x[3]==6,x)
    x=pg.evaluate("""()=>{const F=AT.F;AT.put('sg|Stevens DB');const w=F._w(1);w.res=1;w.ch=['spent','spent'];w.ammo=0;F.reload(0);AT.rest();const a=F.state();w.ch=['spent','spent'];w.ammo=0;F.reload(0);AT.rest();const b=F.state();return[a.ammo,a.res,b.ammo,b.res]}""");ck('one shell left: one barrel is loaded; an empty pocket is refilled only then',x==[1,0,2,22],x)
    x=pg.evaluate("""()=>{const F=AT.F,o={};for(const [id,s,n] of [['ar|Colt M4A1','las',7],['hg|Glock 17','plas',5]])for(let i=0;i<n;i++){AT.put(id,{[s]:i});F.beam(true);AT.st(30);const b=F.state().beam,e=AMMO.emit({[s]:i});o[s+i]=(b.has===((e&3)?1:0)+((e&4)?2:0))&&(!!b.dot===!!(e&3))&&b.light===!!(e&4)&&(!b.dot||Math.hypot(b.dot[0],b.dot[1])<.4);F.beam(false);AT.st(2);const c=F.state().beam;if(c.dot||c.light)o[s+i]='stays on'}
      AT.put('ar|Colt M4A1',{las:1});F.beam(true);AT.st(20);const a=F.state().beam.dot;F.look(200,0);AT.st(40);const b=F.state().beam.dot;F.reset();F.show(0);AT.put('ar|Colt M4A1',{});AT.st(5);const n=F.state().beam;return[o,Math.abs(a[0]-b[0]),n.has,!!n.dot]}""");ck('laser units and lights: each sends out its own beam or light, the dot sits where the gun points, follows the aim and can be switched off',all(v is True for v in x[0].values()) and x[1]>1 and x[2]==0 and not x[3],x)
    pg.evaluate("AT.put('sg|DP-12')");pg.wait_for_timeout(300);x=pg.evaluate("[document.querySelector('.fp-am').textContent,document.querySelector('.fp-s').textContent]");ck('screen shows loaded, capacity and spare rounds',x[0].startswith('14') and 'จาก 14' in x[0] and 'สำรอง 28' in x[0],x)
    pg.screenshot(path='/tmp/rl/ammo_ui.png');ck('no page errors',not pg.er,pg.er[:4]);b.close()
print(f'{n-bad}/{n} passed');sys.exit(bad>0)
