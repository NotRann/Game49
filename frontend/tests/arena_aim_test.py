"""The aiming times on the screen against the hands in the match: standing, running, tactical sprint, slide, after a swap, letting down, walking aimed. Emulated Chromium, simulated clock. arena_aim_test.py [http://localhost:8798]"""
import sys
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('ok  ' if ok else 'FAIL',t,'' if ok else x,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_context(viewport={'width':1100,'height':620},service_workers='block').new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:250]));pg.set_default_timeout(120000);pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')")
    pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached')
    pg.evaluate("()=>{document.querySelector('.af-go').click();window.requestAnimationFrame=()=>0;window.A9=PCM.arenafps._state().G.A;A9.M.think=()=>{};A9.M.cd=0;window.S9=n=>{for(let i=0;i<n;i++)A9.step(1/240)};S9(400)}")
    r=pg.evaluate("""()=>{const me=A9.me,M=A9.M,o={},c0=[me.x,me.z];const back=()=>{me.x=c0[0];me.z=c0[1];me.vx=me.vz=0};
      const up=()=>{let k=0;A9.ads(true);while(k<600&&A9.aim<.999){S9(1);k++}return k/240},down=()=>{let k=0;A9.ads(false);while(k<600&&A9.aim>.001){S9(1);k++}return k/240};
      const clear=()=>{let best=0,bv=0;for(let a=0;a<6.28;a+=.2){const h=M.w.ray([me.x,me.y+1,me.z],[Math.cos(a),0,Math.sin(a)],40),d=typeof h==='number'?h:h&&typeof h==='object'?(Object.values(h).find(v=>typeof v==='number')??40):40;if(d>bv){bv=d;best=a}}me.yaw=best;return bv};o.free=clear();
      for(let g=0;g<2;g++){S9(300);const A=A9.aims,q={gun:me.gun,A,t:{},f:{}};q.t.in=up();q.t.out=down();S9(60);
        for(const k of ['run','tac','slide']){back();clear();A9.inp.mz=1;if(k==='tac')A9.inp.tac=1;S9(200);if(k==='slide'){A9.inp.slide=1;A9.inp.crouch=true;S9(20)}q.v=me.slide;q.t[k]=up();q.f[k]=me.from9;A9.ads(false);A9.inp.crouch=false;A9.inp.slide=0;A9.inp.mz=0;A9.inp.tac=0;S9(400)}
        back();A9.inp.mz=1;A9.ads(true);S9(160);q.walk=Math.hypot(me.vx,me.vz);q.full=6.5*M.arcFor(me,me.gun).mv;A9.inp.mz=0;A9.ads(false);S9(100);
        o['g'+g]=q;if(!g){A9.swap(1);let d9=0;while(d9<400&&A9.range.state().st==='swap'){S9(1);d9++}o.draw=d9/240;A9.ads(true);let z=0;while(z<900&&A9.aim<.999){S9(1);z++}o.sw=[z/240,A9.aims.swap,me.from9];A9.ads(false)}}return o}""")
    for g in ('g0','g1'):
        q=r[g];A=q['A'];near=lambda k:abs(q['t'][k]-A[k])<.02
        ck(q['gun']+': up and down in the time shown',near('in') and near('out'),[q['t'],A])
        ck(q['gun']+': from a run, tactical sprint and slide in the time shown',all(near(k) and q['f'][k]==k for k in('run','tac','slide')),[q['t'],q['f'],A])
        ck(q['gun']+': walks aimed at the speed shown',abs(q['walk']-q['full']*A['aw'])<.15,[q['walk'],q['full']*A['aw']])
    ck('the change of guns itself takes a third of a second to a second',.3<r['draw']<1.1,r['draw']);ck('after a swap in the time shown',abs(r['sw'][0]-r['sw'][1])<.03 and r['sw'][2]=='swap',r['sw']);ck('no errors',not er,er)
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
