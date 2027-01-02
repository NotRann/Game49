"""Firing range input: both mouse buttons together, aim and fire on keys, on both at once, rebinding, the tabbed panel, and the visible reload mistakes. Emulated Chromium only."""
import sys
from playwright.sync_api import sync_playwright
sys.path.insert(0,__file__.rsplit('/',1)[0])
B='http://localhost:8797/index.html?v=keys';n=bad=0;SH=sys.argv[1] if len(sys.argv)>1 else ''
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:500],flush=True)
def go(b,w,h,t):
    c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t);pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]))
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam',localStorage.getItem('pcmGsJam')||'off')");pg.goto(B);pg.wait_for_selector('#pcmHQ.ui',timeout=30000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.wait_for_timeout(400)
    pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400",timeout=30000)
    pg.evaluate("[...document.querySelectorAll('.ars-i')].find(x=>x.dataset.w==='ar|Colt M4A1').click()");pg.wait_for_timeout(500);pg.evaluate("document.querySelector('.fp-go').click()");pg.wait_for_function("PCM.arsenal._fp&&PCM.arsenal._fp()&&PCM.arsenal._fp().state().st==='idle'",timeout=20000);pg.wait_for_timeout(400);return pg
S="PCM.arsenal._fp().state()";st=lambda pg:pg.evaluate(S)
def held(pg,press,release,name):
    """aim first, then fire: is the gun up and are shots leaving; then both go down again"""
    pg.evaluate("PCM.arsenal._fp().reset()");pg.wait_for_timeout(250)
    press[0]();pg.wait_for_function(S+".ads>.9",timeout=20000);a=st(pg)['shots'];press[1]();pg.wait_for_function(f"{S}.shots>={a+3}",timeout=20000);m=st(pg)
    release[1]();pg.wait_for_timeout(300);s1=st(pg)['shots'];pg.wait_for_timeout(700);q=st(pg);ck(f'{name}: aims and fires together, letting go of the trigger keeps the sights up',m['pose']=='ads' and q['shots']==s1 and q['pose']=='ads',(m['pose'],a,m['shots'],s1,q['shots'],q['pose']))
    release[0]();pg.wait_for_function(S+".pose==='hip'",timeout=8000);ck(f'{name}: letting go of aim lowers it',True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=go(b,1280,720,False);K,M=pg.keyboard,pg.mouse;M.move(640,300)
    ck('the panel is closed at the start',pg.evaluate("()=>[...document.querySelectorAll('.fp-pan')].every(e=>!e.offsetParent)&&document.querySelectorAll('.fp-tabs button').length===6"))
    if SH:pg.screenshot(path=SH+'_pc0.png')
    rm=(lambda:M.down(button='right'),lambda:M.up(button='right'));lm=(lambda:M.down(),lambda:M.up());ek=(lambda:K.down('e'),lambda:K.up('e'));sp=(lambda:K.down('Space'),lambda:K.up('Space'))
    for nm,a,f in(('right + left mouse',rm,lm),('E + Space',ek,sp),('E + left mouse',ek,lm),('right mouse + Space',rm,sp)):held(pg,(a[0],f[0]),(a[1],f[1]),nm)
    pg.evaluate("PCM.arsenal._fp().reset()");M.down();pg.wait_for_function(S+".shots>0",timeout=9000);M.down(button='right');pg.wait_for_function(S+".ads>.9",timeout=9000);K.down('e');M.up(button='right');pg.wait_for_timeout(400);ck('the key still holds the aim when the mouse button is let go',st(pg)['pose']=='ads');K.up('e');M.up();pg.wait_for_timeout(300);ck('everything let go: nothing fires, sights down',st(pg)['pose']=='hip' and not pg.evaluate("document.querySelector('.fp-big .f').classList.contains('on')"))
    K.down('e');K.down('Space');pg.evaluate("window.dispatchEvent(new Event('blur'))");pg.wait_for_timeout(200);s=st(pg)['shots'];pg.wait_for_timeout(500);ck('leaving the window lets go of both',st(pg)['shots']==s and st(pg)['pose']=='hip');K.up('e');K.up('Space')
    # panel
    for t in('gun','rl','pose','env','key'):
        pg.click(f'[data-tab={t}]');r=pg.evaluate("()=>[...document.querySelectorAll('.fp-pan')].filter(e=>e.offsetParent).map(e=>e.dataset.t)");ck(f'tab {t} opens only its own part',r==[t],r)
        if SH:pg.screenshot(path=f'{SH}_pc_{t}.png')
    pg.click('[data-tab=key]');ck('pressing the open tab closes it',pg.evaluate("()=>[...document.querySelectorAll('.fp-pan')].every(e=>!e.offsetParent)"));K.press('c');a=pg.evaluate("document.querySelectorAll('.fp-pan.on').length");pg.click('.fp-tabs .tg');ck('C and the arrow open and close it',a==1 and pg.evaluate("document.querySelectorAll('.fp-pan.on').length")==0)
    # rebinding
    pg.click('[data-tab=key]');pg.click('[data-kb=aim]');K.press('Shift');pg.click('[data-kb=fire2]');K.press('v');pg.click('[data-tab=key]');M.move(640,300)
    held(pg,(lambda:K.down('Shift'),lambda:K.down('v')),(lambda:K.up('Shift'),lambda:K.up('v')),'rebound to Shift + V')
    pg.click('[data-tab=key]');pg.click('[data-kb=aim]');K.press('r');r=pg.evaluate("JSON.parse(localStorage.pcmFpKeys)");ck('a taken key changes places',r.get('aim')=='KeyR' and r.get('reload')=='ShiftLeft',r);pg.click('[data-kb=aimT]');pg.evaluate("PCM.arsenal._fp().reset()");K.press('r');pg.wait_for_timeout(500);x=st(pg)['pose'];K.press('r');pg.wait_for_timeout(300);ck('aim can be a toggle',x=='ads' and st(pg)['pose']=='hip',x);pg.click('[data-kb=def]');ck('factory keys come back',pg.evaluate("localStorage.pcmFpKeys")=='{}');K.press('c')
    # reload mistakes
    r=pg.evaluate("""()=>{const F=PCM.arsenal._fp(),st=(t)=>{for(let i=0;i<t*60;i++)F.step(1/60)};F.stress('full');F.reset();F.tire(0);F.setAmmo(30);F.trigger(1);st(3);F.trigger(0);const a=F.tire();let k=0,N=200;for(let i=0;i<N;i++){F.reset();F.setAmmo(0);F.tire(a);F.reload(1);if(F.fum())k++;F.reset()}return[a,k/N]}""");ck('one full magazine tires the arms enough for mistakes to be seen',r[0]>.4 and .15<r[1]<.55,r)
    pg.click('[data-tab=rl]');pg.evaluate("PCM.arsenal._fp().reset()");pg.click('[data-f=fum]');x=pg.evaluate("()=>{const F=PCM.arsenal._fp();for(let i=0;i<900&&F.state().st==='reload';i++){F.step(1/60);const t=document.querySelector('.fp-msg').textContent;if(t)return t}return''}");ck('the button shows a mistake and it is announced','แม็ก' in x,x)
    r=pg.evaluate("""()=>{const F=PCM.arsenal._fp(),o=[];for(const id of ['ar|Colt M4A1','smg|HK MP5A3','ar|AK-47','hg|Glock 17','lmg|RPK'])for(const t of ['auto','tac','pouch','mar','ell'])for(const how of ['miss','seat'])for(const full of [0,1]){F.set(0,GSM.fire(id,{}));F.show(0);F.reset();F.tech(t);F.setAmmo(full?0:5);for(let i=0;i<30;i++)F.step(1/60);const w=F._w(1),sum=w.ammo+w.res;F.tire(.9,how);F.reload(full);const f=F.fum();let l=null,j=0,k=0;while(F.state().st==='reload'&&k++<1500){F.step(1/60);const q=F._w();if(l)j=Math.max(j,Math.hypot(q.l[0]-l[0],q.l[1]-l[1],q.l[2]-l[2]));l=q.l}o.push([id,t,how,full,f===how,+j.toFixed(1),w.ammo>=w.mag,w.ammo+w.res<=sum])}F.tech('auto');return o}""");w=[x for x in r if not(x[4] and x[5]<9 and x[6] and x[7])];ck(f'{len(r)} mistakes on five guns with every technique: each one happens, the hand never jumps, the count stays right',not w,w[:8]);print('worst hand step',max(x[5] for x in r));pg.evaluate("()=>{const F=PCM.arsenal._fp();F.set(0,GSM.fire('ar|Colt M4A1',{}));F.show(0);F.reset();F.setAmmo(5);F.tire(1,'seat');F.reload(0);for(let i=0;i<150;i++)F.step(1/60)}")
    if SH:pg.screenshot(path=SH+'_fum.png')
    pg.wait_for_function(S+".st==='idle'",timeout=90000);ck('…and the reload still ends full',st(pg)['ammo']>=30,st(pg)['ammo']);ck('no page errors',not pg.er,pg.er);pg.context.close()
    for nm,w,h in(('phone',390,844),('landscape phone',844,390),('small phone',320,568)):
        pg=go(b,w,h,True)
        for t in('','gun','rl'):
            if t:pg.click(f'[data-tab={t}]');pg.wait_for_timeout(120)
            r=pg.evaluate("""()=>{const R=e=>e.getBoundingClientRect(),b=R(document.querySelector('.fp-bot')),g=R(document.querySelector('.fp-big')),q=R(document.querySelector('.fp-top .fp-am')),o=[];if(!(g.bottom<=b.top+1||g.left>=b.right-1))o.push('big over panel');if(b.bottom>innerHeight+1||b.top<0||g.top<q.bottom-1&&g.right>q.left)o.push('off or over ammo '+[b.top,g.top,q.bottom]);for(const e of document.querySelectorAll('.fp button'))if(e.offsetParent&&e.scrollWidth>e.clientWidth+1)o.push('cut '+e.textContent);return o}""");ck(f'{nm} {t or "closed"}: nothing overlaps or is cut',not r,r)
            if SH:pg.screenshot(path=f'{SH}_{w}_{t or "0"}.png')
        ck(f'{nm}: no errors',not pg.er,pg.er);pg.context.close()
    b.close();print(n-bad,'/',n)
