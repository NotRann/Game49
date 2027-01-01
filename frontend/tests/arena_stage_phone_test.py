"""The modes that move on (Operation, Breakthrough, Attack and Defend), on a phone, with the page drawing by itself: in every stage of every map the HUD goes on being drawn, the buttons are there, the rings lie where the objectives are, and the work on an apparatus is done with a finger on the button. arena_stage_phone_test.py [http://localhost:8797] [mode:map …]. Emulated Chromium: no real phone"""
import sys,json
from playwright.sync_api import sync_playwright
a=sys.argv[1:];U=(a.pop(0) if a and a[0].startswith('http') else 'http://localhost:8797')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:900],flush=True)
S="PCM.arenafps._state()"
ST="()=>{const s=%s,M=s.G&&s.G.A.M,a=M&&M.as,r=document.getElementById('pcmAF');if(!a||r.dataset.play!=='1'||r.querySelector('.as-t'))return null;M.P.forEach(b=>{if(b.i){b.dead=999;b.hp=0}});M.P[0].hp=150;return [a.i,a.ph,a.stage().k,a.S.length,!!M.over,M.cd>0,M.w.m.k]}"%S
WON="()=>{const a=%s.G.A.M.as,k=a.stage().k;if(k==='relay')return;a.Z.forEach(z=>{z.own=a.atk;z.k=0;z.by=-1});a.hold[a.atk]=999;if(a.kills)a.kills[a.atk]=999;if(a.cart){a.cart.s=a.cart.W.len-.05;const b=a.cart,m=%s.G.A.me;m.x=b.x-Math.cos(b.a)*3;m.z=b.z-Math.sin(b.a)*3}}"%(S,S)
LOOK="""()=>{const A=%s.G.A,z=document.querySelector('.af-tc'),B=[...z.querySelectorAll(':scope>button')].filter(b=>{const q=b.getBoundingClientRect(),c=getComputedStyle(b);return q.width&&c.visibility==='visible'&&c.opacity>.1&&!b.classList.contains('no')&&!b.classList.contains('hid')}).map(b=>b.dataset.tb);const e=document.querySelector('.af-gm');return {B,goal:e.innerText,t:document.querySelector('.af-top').innerText}}"""%S
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);todo=a
    if not todo:
        c=b.new_context();pg=c.new_page();pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached')
        todo=pg.evaluate("()=>{const E=PCM.arenafps._eng();return ['ops','brk'].flatMap(k=>E.ARENA_MAPS.filter(m=>E.arenaFits(m,k)).map(m=>k+':'+m.k))}");c.close();ck('operations and breakthroughs to go through',len(todo)>1,todo);print('   ',todo)
    for spec in todo:
        mode,mp=spec.split(':');c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:160]+' '+(e.stack or '')[:400]));pg.set_default_timeout(150000)
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9');Element.prototype.requestPointerLock=()=>Promise.resolve();localStorage.setItem('pcmArena',JSON.stringify({opt:{mode:'%s',map:'%s',q:'low',bots:3,side9:'0',intro:0}}))"%(mode,mp))
        pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("document.querySelector('[data-a=go]').click()");cdp=c.new_cdp_session(pg)
        seen=set();miss=[];work=[];N=0
        for t in range(260):
            q=pg.evaluate(ST)
            if q is None: pg.wait_for_timeout(400);continue
            i,ph,k,N,over,wait,w=q
            if over: break
            if ph!='live' or i in seen or wait:
                if wait: pg.evaluate("()=>{%s.G.A.M.cd=0}"%S)
                elif ph=='shift': pg.evaluate("()=>{const a=%s.G.A.M.as;a.sh=Math.min(a.sh,.3)}"%S)
                pg.wait_for_timeout(300);continue
            seen.add(i)
            # a mark of its own in the HUD: it has to be painted over
            pg.evaluate("()=>{const A=%s.G.A;A.me.dead=0;A.me.hp=77}"%S);pg.wait_for_timeout(900);r=pg.evaluate(LOOK);hp=pg.evaluate("[...document.querySelectorAll('#pcmAF .hu-me, #pcmAF .af-hp')].map(e=>e.innerText).join(' ')")
            lack=[x for x in('f','ads','jump','slide','rl','sw','ps') if x not in r['B']]
            if lack or not r['goal'] or not hp or '150' in hp: miss.append((i,k,lack,r['goal'],hp))
            if k=='relay':
                pg.evaluate("()=>{const A=%s.G.A,z=A.M.as.Z[0],m=A.me;const N=A.M.nav,n=N.close(z.x+1.2,z.y,z.z+1.2),q=n>=0?N.N[n]:z;m.x=q.x;m.z=q.z;m.y=q.y+.05;m.vx=m.vz=0}"%S);pg.wait_for_timeout(900)
                u=pg.evaluate("()=>{const e=document.querySelector('.af-tc .us'),q=e.getBoundingClientRect();return [e.className,e.innerText,q.x+q.width/2,q.y+q.height/2]}");cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':u[2],'y':u[3],'id':1}]});pg.wait_for_timeout(1500);k0=pg.evaluate("()=>{const a=%s.G.A.M.as,z=a.Z[0],v=z.k;z.k=Math.max(z.k,.97);return [v,a.use&&a.use.i]}"%S)
                for _ in range(40):
                    pg.wait_for_timeout(250);v=pg.evaluate(ST)
                    if v is None or v[1]!='live' or v[0]!=i: break
                cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});v=pg.evaluate(ST);work.append((i,'no' not in u[0].split(),u[1],k0,v));
                if v and v[0]==i and v[1]=='live': break
            else: pg.evaluate(WON)
        ck(f'{spec}: all {N} stages drawn, with their buttons and the goal',len(seen)==N and not miss,(sorted(seen),miss,q));
        if work: ck(f'{spec}: the work on the apparatus with a finger on the button',all(x[1] and x[2].strip()=='ค้างไว้' and x[3][0]>0 and x[3][1]==0 and (x[4] is None or x[4][4] or x[4][1]!='live' or x[4][0]!=x[0]) for x in work),work)
        ck(f'{spec}: no error on the page',not er,er[:2]);c.close()
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
