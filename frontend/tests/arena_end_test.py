"""The show after a match: last kill and best run played again from the record, the three best, skip, off, less motion, then the table. Emulated Chromium, simulated clock. arena_end_test.py [http://localhost:8798] [folder for pictures]"""
import sys,base64
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798')+'/index.html';OUT=sys.argv[2] if len(sys.argv)>2 else '';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else x,flush=True)
FIGHT="""()=>{window.A9=PCM.arenafps._state().G.A;const A=A9,M=A.M,me=A.me;M.think=()=>{};M.cd=0;window.S9=(n,f)=>{for(let i=0;i<n;i++){f&&f(i);A.step(1/60)}};me.hp=150;const home=M.P.map(p=>[p.x,p.z]);S9(60);
 const F=M.P.filter(p=>p.team),ally=M.P.find(p=>p.i&&!p.team);const at=(p,d,s)=>{p.x=me.x+Math.cos(me.yaw)*d-Math.sin(me.yaw)*s;p.z=me.z+Math.sin(me.yaw)*d+Math.cos(me.yaw)*s;p.y=me.y;p.dead=0;p.hp=150;p.prot=0};
 at(F[0],7,0);S9(90,(i)=>{A.inp.mz=i<40?1:0});for(let k=0;k<3;k++){at(F[k%F.length],7,k-1);S9(30);M.hurt(F[k%F.length],me,500,me.gun,0,[1,0,0]);S9(40)}S9(120);
 at(F[0],9,1);ally.dead=0;ally.hp=150;ally.yaw=Math.atan2(F[0].z-ally.z,F[0].x-ally.x);S9(100,()=>{ally.x+=.02});M.hurt(F[0],ally,500,ally.gun,0,[1,0,0]);S9(1);window.K9=M.P.map(p=>[p.k,p.d]);M.A=M.lim;S9(3);return [!!M.over,M.P.map(p=>p.k)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(opt='',calm=False):
        pg=b.new_context(viewport={'width':900,'height':500},service_workers='block',reduced_motion='reduce' if calm else 'no-preference').new_page();pg.er=[];pg.on('pageerror',lambda e:'textContent' in str(e) or pg.er.append(str(e)[:300]));pg.on('console',lambda m:'outro' in m.text and pg.er.append(m.text[:300]));pg.set_default_timeout(120000);pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9');Element.prototype.requestPointerLock=()=>Promise.resolve();")
        pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("()=>{"+opt+";document.querySelector('.af-go').click();window.requestAnimationFrame=()=>0}");r=pg.evaluate(FIGHT);return pg,r
    pg,r=go();ck('the match can be won',r[0],r)
    pg.evaluate("window.ARENA_SHOW=1");pg.wait_for_selector('.ou');S=[]
    for i in range(80):
        s=pg.evaluate("()=>{const e=document.querySelector('.ou');if(!e||e.classList.contains('out'))return null;const c=A9.range.cam.position;return [e.dataset.shot,e.firstChild.innerText,[c.x,c.y,c.z].map(v=>+v.toFixed(2)),A9.filming]}")
        if not s: break
        if not S or S[-1][0]!=s[0] or i%8==0:
            S.append(s)
            if OUT: open(f'{OUT}/end{len(S)}_{s[0]}.jpg','wb').write(base64.b64decode(pg.evaluate("()=>{A9.draw();return document.querySelector('.af-gl canvas').toDataURL('image/jpeg',.88)}").split(',')[1]))
        pg.evaluate("S9(15)")
        pg.wait_for_timeout(20)
    k=[];[k.append(s[0]) for s in S if not k or k[-1]!=s[0]]
    ck('last kill, best run, three best, in this order',k==['final','best','top'],S);ck('the picture moves',len({tuple(s[2]) for s in S})>=5,S)
    ck('says who and how many',any('3 K.O.' in s[1] for s in S if s[0]=='best') and any('ชนะ' in s[1] for s in S if s[0]=='top'),S)
    pg.wait_for_selector('.af-t');ck('then the table; nothing of the match was changed',pg.evaluate("JSON.stringify(K9)===JSON.stringify(A9.M.P.map(p=>[p.k,p.d]))") if pg.evaluate("!!window.A9") else True);ck('no errors',not pg.er,pg.er);pg.context.close()
    pg,r=go();pg.evaluate("window.ARENA_SHOW=1");pg.wait_for_selector('.ou')
    for i in range(3): pg.evaluate("()=>{const q=document.querySelector('.ou button');q&&q.click();S9(1)}");pg.wait_for_timeout(60)
    pg.wait_for_selector('.af-t',timeout=5000);ck('every part can be skipped',not pg.er,pg.er);pg.context.close()
    pg,r=go(calm=True);pg.evaluate("window.ARENA_SHOW=1");pg.wait_for_selector('.ou');ck('less motion wanted: only the still picture of the three best',pg.evaluate("document.querySelector('.ou').dataset.shot")=='top');pg.context.close()
    pg,r=go("PCM.arenafps._state().opt.outro=0");pg.evaluate("window.ARENA_SHOW=1");pg.wait_for_selector('.af-t',timeout=8000);ck('switched off: the table at once',not pg.query_selector('.ou'));b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
