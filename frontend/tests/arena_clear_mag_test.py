"""See-through magazines in a match: thrown away, lying on the ground, picked up again, in the hands of computer players. arena_clear_mag_test.py [http://localhost:8798]"""
import sys
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:900],flush=True)
INIT="localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');/* a locked pointer makes the headless browser itself fill the memory */Element.prototype.requestPointerLock=()=>Promise.resolve();"
STEP="""window.afST=()=>PCM.arenafps._state();window.afRun=(n,f)=>{const G=afST().G;for(let i=0;i<n&&G;i++){f&&f(G.A,i);G.A.step(1/60)}};window.afHalt=()=>{window.__raf=window.__raf||window.requestAnimationFrame;window.requestAnimationFrame=()=>0};window.shotc=()=>{afST().G.A.draw();return document.querySelector('.af-gl canvas').toDataURL('image/jpeg',.8)};window.afLum=()=>{afST().G.A.draw();const c=document.querySelector('.af-gl canvas'),k=document.createElement('canvas');k.width=40;k.height=24;const x=k.getContext('2d');x.drawImage(c,0,0,40,24);const d=x.getImageData(0,0,40,24).data;let s=0,q=new Set();for(let i=0;i<d.length;i+=4){s+=d[i]+d[i+1]+d[i+2];q.add((d[i]>>4)*256+(d[i+1]>>4)*16+(d[i+2]>>4))}return[Math.round(s/d.length*4/3),q.size]};0"""
H="""()=>{window.K9=(c,d)=>document.body.dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true,cancelable:true}));window.A9=()=>afST().G.A;
window.sum=a=>a.reduce((x,y)=>x+y,0);window.TOT=()=>{const b=A9().bag();return b.n+sum(b.mags)+b.res};window.GND=()=>A9().M.drops.reduce((a,d)=>a+(d.n||0)+sum(d.mags||[])+(d.res||0),0);
/* the player alone in a quiet corner, everybody else out of the way */
window.QUIET=()=>{const A=A9(),M=A.M;M.cd=0;M.think=()=>{};M.P.forEach((p,i)=>{if(i)Object.assign(p,{x:0,y:60+i*3,z:0,vy:0,prot:9999})});M.drops=[];const S=M.w.m.spawns[0];M.home=[S[0],S[1],S[2]];Object.assign(A.me,{prot:0,hp:150,vx:0,vz:0})};
window.DIE=()=>{const A=A9();A.me.prot=0;A.me.hp=150;A.M.hurt(A.me,A.M.P[1],999,'ar|AK-47',0,[0,1,0])};window.WAITR=()=>{let i=0;while(A9().range.busy()&&i++<900)A9().step(1/60);return i/60};window.SHOOT=k=>{const A=A9();for(let i=0;i<k;i++){const a=A.bag().n;let j=0;A.trigger(true);while(A.bag().n===a&&j++<60)A.step(1/60);A.trigger(false);let q=0;while((A.range.busy()||q<14)&&q++<200)A.step(1/60)}return A.bag().n};0}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w,h,t,opt=None,mode='tdm',map='yard'):
        import json
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.c9=c;pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:400]));pg.on('console',lambda m:('arena' in m.text or 'THREE' in m.text) and m.type in('warning','error') and pg.er.append(m.text[:300]));pg.set_default_timeout(120000)
        o={'mode':mode,'map':map,'p':'ar|Colt M4A1','s':'hg|Glock 17','auto':0,**(opt or {})};pg.add_init_script(INIT+"if(!sessionStorage.t9){sessionStorage.t9=1;localStorage.setItem('pcmArena',JSON.stringify({v:1,opt:%s}))}"%json.dumps(o));pg.goto(U);pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate(STEP);pg.evaluate(H);pg.evaluate("window.DEV=Object.assign(window.DEV||{},{on:true});DEV.flags=Object.assign(DEV.flags||{},{rlAll:true});PCM.arenafps._state().G||document.querySelector('[data-mo='+PCM.arenafps._state().opt.mode+']').click();0");return pg
    def start(pg,q=True):
        pg.evaluate("document.querySelector('.af-m [data-a=go]').click();afHalt();0");pg.evaluate("afRun(20)")
        if q:pg.evaluate("QUIET();afRun(80)")
    pg=go(1000,640,False,{'p':'ar|HK G36'});start(pg)
    ALL="""window.CLRS=()=>{const S=A9().range.scene?A9().range._w(1).root:null;let r=S;while(r&&r.parent)r=r.parent;const o=[];r&&r.traverse(e=>{if(e.userData.clr){let v=1,q=e,own=0;while(q){if(!q.visible)v=0;if(q===S)own=1;q=q.parent}o.push({own,v,n:e.children[0].visible?e.children[0].count:0,o:e,k:e.children.length})}});return o};0"""
    pg.evaluate(ALL)
    r=pg.evaluate("""()=>{const A=A9(),o={};SHOOT(7);o.n=A.bag().n;o.gun=CLRS().filter(c=>c.own&&c.v).map(c=>c.n);K9('KeyR',1);K9('KeyR',0);A.step(1/60);A.step(1/60);K9('KeyR',1);K9('KeyR',0);WAITR();for(let i=0;i<60;i++)A.step(1/60);const d=A.M.drops[0];o.d=d&&[d.k,d.id,d.n];o.ground=CLRS().filter(c=>!c.own&&c.v).map(c=>c.n);o.bag=A.bag();A.draw();
      A.me.y+=6;A.me.x+=4;A.step(1/60);for(let i=0;i<3;i++)A.step(1/60);Object.assign(A.me,{x:d.x,y:d.y,z:d.z,vy:0});for(let i=0;i<20;i++)A.step(1/60);o.left=CLRS().filter(c=>!c.own&&c.v).length;o.mags=A.bag().mags;A.reload(0,0);return o}""")
    ck('in the gun: rounds in the picture = rounds in the magazine',r['gun']==[r['n']-1],(r['gun'],r['n']))
    ck('thrown away: the magazine on the ground shows what is left in it',r['d'] and r['ground'] and r['ground'][0]==r['d'][2]==r['n']-1,(r['d'],r['ground']))
    ck('picked up: gone from the ground, its rounds are in the pouch',r['left']==len(r['ground'])-1 and r['n']-1 in r['mags'],(r['left'],r['mags']))
    r=pg.evaluate("""()=>{const A=A9(),M=A.M,E=M.P[1],o=[];while(A.range.busy())A.step(1/60);for(let i=0;i<120;i++)A.step(1/60);M.drops=[];A.step(1/60);E.prot=9999;E.gun='ar|SIG SG 550';for(const n of [30,17,3,0]){E.bot.mag=n;for(let i=0;i<4;i++){E.bot.mag=n;A.step(1/60)}o.push([n,E.bot.mag,CLRS().filter(c=>!c.own).map(c=>[c.n,c.k])])}return o}""")
    ck('a computer player: the magazine empties as he shoots, drawn in the simple form',all(any(q[0]==x[1] and q[1]==3 for q in x[2]) for x in r),r)
    r=pg.evaluate("""()=>{const A=A9(),M=A.M;M.drops=[];const k=()=>CLRS().length,a=k();for(let j=0;j<14;j++){M.put({k:'mag',id:'ar|HK G36',cap:30,n:j},A.me,{force:1})}for(let i=0;i<4;i++)A.step(1/60);const b=k(),on=CLRS().filter(c=>!c.own).map(c=>c.n);M.drops=[];A.step(1/60);return[a,b,k(),on.join()]}""")
    ck('many on the ground, each with its own number, and all of them are cleared away',r[2]==r[0] and r[1]>r[0]+8,r)
    ck('no page errors',not pg.er,pg.er[:4]);b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
