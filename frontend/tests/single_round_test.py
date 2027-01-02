"""Mistakes while loading single rounds, cases on the floor, tighter pellets while aiming, launcher numbers. Emulated Chromium. single_round_test.py [http://localhost:8798]"""
import sys
sys.argv=sys.argv
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797';n=bad=0
import os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_fps_test.py')).read().split('\n')
exec([l for l in src if l.startswith('INIT=')][0]);exec([l for l in src if l.startswith('STEP=')][0])
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:900],flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':1000,'height':640},service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.set_default_timeout(60000);pg.add_init_script(INIT+";localStorage.setItem('pcmGsJam','off')");pg.goto(U+'/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.click('#pcmHQ [data-x=range]');pg.wait_for_function("PCM.range&&PCM.range._G()")
    G=['sg|Remington 870','sg|Stevens DB','sg|IWI Tavor TS12','sg|M1887','mk|Winchester 1886','hg|Python (MW19)','mk|Mosin–Nagant','mk|Mauser Kar98k','sg|Olympia','ln|Milkor MGL','mk|SKS','sn|Remington 700']
    r=pg.evaluate("""([L])=>{window.requestAnimationFrame=()=>0;const D=OPX_DATA,A=PCM.range._G().A,R=A.range,out=[];
      for(const id of L){if(!D.WP.some(w=>w[2]+'|'+w[0]===id)){out.push([id,'missing']);continue}for(const att of id.startsWith('mk|M')||id.startsWith('sn')?[{},{opt:6}]:[{}]){
        const run=(how,stop)=>{A.wield(0,id,{...GSM.fire(id,att)},'x');R.unpack(0,{...R.pack(0),n:0,ch:null,res:60,noMag:0});for(let k=0;k<60;k++)R.step(.01);R.tire(how?.9:0,how||null);if(stop)R.setAmmo(1);R.reload(0);let t=0,last=R.state().ammo,mono=true,q=null,jump=0,fum=R.fum();while(R.state().st==='reload'&&t<40){R.step(1/120);t+=1/120;const s=R.state();if(s.ammo<last)mono=false;last=s.ammo;const w=R._w();if(q&&w.l){const d=Math.hypot(w.l[0]-q[0],w.l[1]-q[1],w.l[2]-q[2]);jump=Math.max(jump,d)}q=w.l;if(stop&&t>stop){R.trigger(true);R.trigger(false);stop=0}}return {t:+t.toFixed(2),n:last,mono,fum,jump:+jump.toFixed(2)}};
        out.push([id+(att.opt?' + scope':''),run(null),run('miss'),run('seat')])}}return out}""",[G])
    F=[x for x in r if x[1]!='missing'];print([x[0] for x in r if x[1]=='missing'])
    ck('every gun loaded round by round (also clips and speed loaders) can get one wrong, both ways',len(F)>=9 and all(x[2]['fum']=='miss1' and x[3]['fum']=='seat1' and not x[1]['fum'] for x in F),[(x[0],x[2]['fum'],x[3]['fum']) for x in F])
    ck('the mistake takes half a second more and the same number of rounds is loaded',all(.3<x[k]['t']-x[1]['t']<.9 and x[k]['n']==x[1]['n'] and x[k]['mono'] for x in F for k in (2,3)),[(x[0],x[1]['t'],x[2]['t'],x[3]['t'],x[1]['n'],x[2]['n'],x[3]['n']) for x in F])
    ck('the hand does not jump more than without a mistake',all(x[k]['jump']<=x[1]['jump']*1.25+.004 for x in F for k in (2,3)),[(x[0],x[1]['jump'],x[2]['jump'],x[3]['jump']) for x in F])
    r=pg.evaluate("""()=>{const A=PCM.range._G().A,R=A.range,o=[];for(const how of [null,'miss','seat']){A.wield(0,'sg|Remington 870',{...GSM.fire('sg|Remington 870',{})},'x');R.unpack(0,{...R.pack(0),n:1,ch:null,res:60,noMag:0});for(let k=0;k<60;k++)R.step(.01);R.tire(how?.9:0,how);R.reload(0);let t=0;while(t<2&&R.state().st==='reload'){R.step(1/60);t+=1/60}R.trigger(true);let u=0;while(R.state().st==='reload'&&u<9){R.step(1/60);u+=1/60}R.trigger(false);o.push([+u.toFixed(2),R.state().ammo])}return o}""")
    ck('pressing the trigger still ends the reload early',all(q[0]<2.2 and 1<q[1]<8 for q in r),r)
    # cases
    r=pg.evaluate("""()=>{const A=PCM.range._G().A,R=A.range,o={};R.tire(0,null);R.cases.clear();A.wield(0,'ar|Colt M4A1',{...GSM.fire('ar|Colt M4A1',{})},'x');for(let k=0;k<60;k++)A.step(1/60);A.trigger(true);for(let k=0;k<120;k++)A.step(1/60);A.trigger(false);for(let k=0;k<150;k++)A.step(1/60);o.shot=R.state().shots;o.n=R.cases.count();o.y=R.cases.list('brs').slice(0,3).map(e=>[+(e.y-A.me.y).toFixed(2),+Math.hypot(e.x-A.me.x,e.z-A.me.z).toFixed(1)]);for(let k=0;k<60*18;k++)A.step(1/60);o.later=R.cases.count();for(let k=0;k<60*10;k++)A.step(1/60);o.gone=R.cases.count();A.wield(0,'sg|Remington 870',{...GSM.fire('sg|Remington 870',{})},'x');for(let k=0;k<60;k++)A.step(1/60);A.trigger(true);A.step(1/60);A.trigger(false);for(let k=0;k<240;k++)A.step(1/60);o.sg=R.cases.count('red');return o}""")
    ck('cases lie on the floor near the shooter, are still there after 18 s and gone after 28',r['n']>=15 and r['later']==r['n'] and r['gone']==0 and all(abs(y)<.3 and d<4 for y,d in r['y']) and r['sg']==1,r)
    r=pg.evaluate("""async()=>{const e=await import([...performance.getEntriesByType('resource')].map(x=>x.name).find(x=>x.includes('viewer.min.js'))),D=OPX_DATA,w=D.WP.find(w=>w[0]==='Remington 870'),H=e.arenaHandling(w,{},D.A);return {p:[e.arenaPattern(H,0),e.arenaPattern(H,1)],L:D.WP.filter(w=>w[2]==='ln').map(w=>{const b=e.arenaBlast('ln|'+w[0]);return [w[0],b.kill,b.rows.length,b.rows[0][2]>b.rows[b.rows.length-1][2]]})}}""")
    ck('aiming makes the pellets a third tighter',abs(r['p'][1]/r['p'][0]-.68)<.001,r['p']);ck('every launcher has damage by distance, falling, and a direct hit that kills',len(r['L'])==16 and all(x[1]==(x[0] not in('Stormender','Tidewall W1','Swarm M6','Undertow G1')) and x[2]>1 and x[3] for x in r['L']),r['L'])
    ck('no errors',not er,er);b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
