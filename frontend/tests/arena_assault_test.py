# the modes that move across a place (arsenal/src/arena/assault.js), on the page: chosen in the menu, played to the end by computer players through the real screens, side, goal line, marks, work on the apparatus, the way from one world to the next, the report, lobby cards, phone
import sys,os,json
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 and sys.argv[1].startswith('http') else 'http://localhost:8797')+'/index.html';n=bad=0;SHOT='shot' in sys.argv
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_fps_test.py')).read().split('\n')
exec([l for l in src if l.startswith('INIT=')][0]);exec([l for l in src if l.startswith('STEP=')][0])
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:900],flush=True)
H="""()=>{window.A9=()=>afST().G.A;window.PNT=()=>PCM.arenafps._paint(0);window.TX=q=>{const e=document.querySelector('#pcmAF '+q);return e?e.textContent:null};
/* the player stands where he is; the others play */ window.AUTO=()=>{A9().M.cd=0};
window.RUNM=async(max,f)=>{let t=0;while(t<max){const A=A9();if(!A||!A.M)return 'gone';if(f(A.M))return t;for(let i=0;i<20;i++){A.M.step(1/30,{mx:0,mz:0});t+=1/30;if(f(A.M))break}A.step(1/240);PNT();if(Math.round(t*30)%300<20)await new Promise(r=>setTimeout(r,0))}return 'time'};0}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w=1200,h=720,t=False,opt=None):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.er=[];pg.c9=c;pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.on('console',lambda m:m.type in('warning','error') and ('arena' in m.text or 'scene' in m.text) and print('CON',m.text[:300],flush=True));pg.set_default_timeout(60000);pg.add_init_script(INIT+";if(!localStorage.pcmArena)localStorage.setItem('pcmArena',"+json.dumps(json.dumps({'opt':{'mode':'tdm','bots':7,'p':'ar|Colt M4A1','s':'hg|Glock 17','me':'me|Combat Knife','full':0,**(opt or {})}}))+")");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate(STEP);pg.evaluate(H);return pg
    pg=go()
    r=pg.evaluate("()=>{const E=PCM.arenafps._eng(),F=(k)=>E.ARENA_MAPS.filter(m=>E.arenaFits(m,k)).map(m=>m.k);return {m:['cp','pay','ad','brk','ops'].map(k=>[k,E.ARENA_MODES[k].n,F(k).length]),xl:E.ARENA_MAPS.filter(m=>E.arenaSize(m)==='xl').map(m=>m.k),tdm:F('tdm').filter(k=>['lasttrain','skyfall','fallensky'].includes(k)),btn:[...document.querySelectorAll('[data-mo]')].map(b=>b.dataset.mo)}}")
    ck('five modes with maps of their own',all(x[2]>0 for x in r['m']),r['m']);ck('three extra large battles',sorted(r['xl'])==['fallensky','lasttrain','skyfall'],r['xl']);ck('and they are not offered for team deathmatch',not r['tdm'],r['tdm'])
    def play(mode,map_,side,extra=''):
        pg.evaluate("([m,k,s])=>{const o=afST().opt;o.mode=m;o.map=k;o.side9=s;o.bots=7;%s}"%extra,[mode,map_,side]);pg.evaluate("PCM.arenafps._begin?PCM.arenafps._begin():document.querySelector('.af-m [data-a=go]').click()");pg.wait_for_function("()=>{const s=afST();return s.G&&s.G.A&&s.G.A.M&&s.G.A.M.as&&s.G.A.M.mode==='%s'}"%mode);pg.evaluate("afHalt&&afHalt()");pg.evaluate("AUTO()")
    # attack and defend
    play('ad','coldprotocol','0');pg.evaluate("()=>{A9().step(1/60);PNT()}")
    r=pg.evaluate("()=>{const M=A9().M;return {atk:M.as.atk,me:M.P[0].team,map:M.w.m.k,t:document.querySelector('#pcmAF').innerText.slice(0,900),g:TX('.af-gm')}}");ck('the side that was chosen is the side one plays',r['atk']==r['me'] and r['map']=='coldprotocol',r);ck('the line of the goal says side and stage',r['g'] and 'บุก' in r['g'] and 'ด่านนอก' in r['g'],r['g'])
    if SHOT: pg.screenshot(path='/tmp/sh/as1.png')
    r=pg.evaluate("RUNM(1500,M=>!!M.over)");q=pg.evaluate("()=>{const M=A9().M;return [M.over&&M.over.w,M.as.i,M.as.why]}");ck('it comes to an end',r!='time' and q[0],[r,q])
    pg.evaluate("()=>{for(let i=0;i<400;i++)A9()&&A9().step(1/60);PNT()}");pg.wait_for_selector('#pcmAF .rp-n',timeout=30000);t=pg.evaluate("document.querySelector('#pcmAF').innerText");ck('the report says side, stages and why',all(x in t for x in('ฝ่ายของคุณ','จบเพราะ')),t[:600])
    if SHOT: pg.screenshot(path='/tmp/sh/as2.png')
    pg.evaluate("PCM.arenafps._stop?PCM.arenafps._stop():0")
    # a battle through three worlds
    pg.c9.close();pg=go(opt={'map':'lasttrain','mode':'brk'});play('brk','lasttrain','0')
    pg.evaluate("()=>{const M=A9().M;M.P[0].k=7;M.P[0].d=2;M.P[0].score=777;window.W0=M}")
    r=pg.evaluate("""async()=>{const M=A9().M,as=M.as;let g=0;while(!as.go&&g++<12){const s=as.stage();for(const z of as.Z){z.own=as.atk;z.k=0}if(s.k==='kills')as.kills[as.atk]=999;M.step(1/30,{mx:0,mz:0});for(let i=0;i<30*9&&as.ph==='shift'&&!as.go;i++)M.step(1/30,{mx:0,mz:0});A9().step(1/240)}return [as.go,as.i,as.ph]}""");ck('the stages of the first world lead to the next world',r[0]=='ltcrash',r)
    pg.evaluate("()=>{window.requestAnimationFrame=window.__raf}");pg.evaluate("()=>{window.PR9=RUNM(8,M=>M.as.ph==='gone').then(()=>{A9()&&A9().step(1/240)}).catch(e=>{window.ER9=String(e&&e.stack)})}")
    pg.wait_for_function("()=>{const s=afST();return s.G&&s.G.A&&s.G.A.M&&s.G.A.M!==W0&&s.G.A.M.as}",timeout=90000);pg.evaluate("afHalt&&afHalt()")
    r=pg.evaluate("()=>{const M=A9().M,b=M.P[0];PNT();return {k:M.w.m.k,i:M.as.i,s:[b.k,b.d,b.score],atk:M.as.atk,team:b.team,ph:M.as.ph}}");ck('the next world is there, with the same side and everything he has done',r['k']=='ltcrash' and r['s'][0]>=7 and r['s'][2]>=777 and r['atk']==r['team'],r)
    pg.wait_for_timeout(1500);ck('the scene between the worlds is gone',pg.evaluate("!document.querySelector('#pcmAF .as-t')"))
    if SHOT: pg.evaluate("()=>{for(let i=0;i<30;i++)A9().step(1/60);PNT()}");pg.screenshot(path='/tmp/sh/as3.png')
    ck('one world is open at a time, not two',pg.evaluate("document.querySelectorAll('#pcmAF canvas').length")<12,pg.evaluate("document.querySelectorAll('#pcmAF canvas').length"))
    r=pg.evaluate("()=>{const W=OPX_DATA.WW2||{},M=A9().M;return M.P.filter(b=>b.gun&&!W[b.gun]&&!b.me).map(b=>b.gun).concat(W[A9().me.gun]?[]:['me '+A9().me.gun])}");ck('and in the next world everybody still carries weapons of those years',not r,r)
    pg.evaluate("AUTO()");r=pg.evaluate("RUNM(1800,M=>!!M.over||M.as.ph==='gone')");ck('and is played on',r not in('time','gone'),r);ck('no errors',not pg.er,pg.er[:4]);pg.c9.close()
    # the apparatus: held, not tapped
    pg=go(opt={'map':'coldprotocol','mode':'ad'});play('ad','coldprotocol','0');r=pg.evaluate("""()=>{const A=A9(),M=A.M,as=M.as;M.P[0].bot=null;M.think=()=>{};for(const z of as.Z)z.own=as.atk;for(let i=0;i<30*9;i++)M.step(1/30,{mx:0,mz:0});const z=as.Z[0],me=A.me;M.P.forEach((p,i)=>{if(i)Object.assign(p,{x:-50,z:38,y:0,prot:1e9})});Object.assign(me,{dead:0,x:z.x,z:z.z,y:0,hp:150,prot:1e9});for(let i=0;i<20;i++)A.step(1/60);PNT();const h=document.querySelector('#pcmAF').innerText.includes('ปลดล็อกดาวน์');A.use(true);for(let i=0;i<120;i++)A.step(1/60);const k=z.k;A.use(false);for(let i=0;i<60;i++)A.step(1/60);const k2=z.k;A.use(true);for(let i=0;i<60*40&&as.i===1&&as.ph==='live';i++)A.step(1/60);return [as.stage().k,h,k,k2,as.ph,as.i,z.x,me.x]}""");ck('the apparatus: the words say so, holding the key works on it, letting go stops it',r[1] and r[2]>.03 and abs(r[3]-r[2])<.03,r);ck('and when it is done the front moves',r[4]=='shift' or r[5]==2,r);ck('no errors there',not pg.er,pg.er[:4]);pg.c9.close()
    # orbit: no weight, then the ground
    pg=go(opt={'map':'fallensky','mode':'ops'});play('ops','fallensky','0');r=pg.evaluate("()=>{const M=A9().M;A9().step(1/60);PNT();return [M.zg?1:0,M.w.m.air.some(v=>v.id==='ejp'),M.as.stage().en]}");ck('FALLEN SKY begins without gravity, in the yard with the ejection port',r==[1,True,'THE DRY DOCK'],r)
    if SHOT: pg.screenshot(path='/tmp/sh/as4.png')
    pg.evaluate("()=>{window.W0=A9().M}");pg.evaluate("""()=>{const M=A9().M,as=M.as;for(let g=0;g<4&&!as.go;g++){for(const z of as.Z){z.own=as.atk}M.step(1/30,{mx:0,mz:0});for(let i=0;i<300&&as.ph==='shift'&&!as.go;i++)M.step(1/30,{mx:0,mz:0})}return as.go}""");pg.evaluate("()=>{window.requestAnimationFrame=window.__raf}");pg.evaluate("()=>{window.PR9=RUNM(8,M=>M.as.ph==='gone').then(()=>{A9()&&A9().step(1/240)}).catch(e=>{window.ER9=String(e&&e.stack)})}");pg.wait_for_function("()=>{const s=afST();return s.G&&s.G.A&&s.G.A.M&&s.G.A.M!==W0&&s.G.A.M.as}",timeout=90000);pg.evaluate("afHalt&&afHalt()")
    r=pg.evaluate("()=>{const A=A9(),M=A.M;M.cd=0;for(let i=0;i<60;i++)A.step(1/60);PNT();return [M.zg?1:0,M.w.m.k,M.as.stage().k,+A.me.y.toFixed(2),!!A.me.on]}");ck('and goes on the ground, with weight',r[:3]==[0,'fsground','kills'] and abs(r[3])<1,r)
    if SHOT: pg.screenshot(path='/tmp/sh/as5.png')
    ck('no errors on the way down',not pg.er,pg.er[:4]);pg.c9.close()
    # lobby and phone
    pg=go(844,390,True,{'map':'skyfall','mode':'pay'});r=pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1");ck('phone: nothing runs out of the menu',r);play('pay','skyfall','1');pg.evaluate("()=>{A9().step(1/60);PNT()}");r=pg.evaluate("()=>{const e=document.querySelector('#pcmAF .af-gm'),a=e.getBoundingClientRect();return [e.innerText,a.left>=0&&a.right<=innerWidth,A9().M.as.atk!==A9().M.P[0].team]}");ck('phone: the goal line fits, one defends when one chose to',r[1] and r[2] and 'รับ' in r[0],r)
    if SHOT: pg.screenshot(path='/tmp/sh/as6.png')
    ck('no errors on the phone',not pg.er,pg.er[:4]);b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
