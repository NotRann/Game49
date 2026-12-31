"""The five compact water arenas in the real page, each by itself, with keys and with the stick and buttons of a phone: chosen in the menu, picture, looks, along a panel and firing from it, off it into the water, dive, back onto dry ground, computer players for a minute, English. Emulated Chromium, stepped clock: says nothing about feel or speed on a phone.
arena_water_test.py [http://localhost:8797] [--only key] [--pics DIR]"""
import sys,os,base64
from playwright.sync_api import sync_playwright
A=[a for a in sys.argv[1:] if a[0]=='h'];U=(A[0] if A else 'http://localhost:8797')+'/index.html?v=wt';opt=lambda k:sys.argv[sys.argv.index(k)+1] if k in sys.argv else '';PICS=opt('--pics');n=bad=0;D=os.path.dirname(os.path.abspath(__file__))
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:700],flush=True)
T=open(D+'/arena_lowtide_test.py').read();exec([l for l in T.split('\n') if l.startswith('INIT=')][0]);STEP=T.split('STEP="""')[1].split('"""')[0]
TOOLS="""()=>{const z=document.querySelector('.af-tc'),fire=(el,t,x,y,id)=>(document.elementFromPoint(x,y)||el).dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:x,clientY:y,bubbles:true,cancelable:true,pointerType:'touch'})),mid=e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]};window.STK=(d)=>{const J=z&&z.querySelector('.af-js');if(!J){KEY('KeyW',d>0);return}const [x,y]=STK.c||(STK.c=mid(J));if(d>0){fire(J,'pointerdown',x,y,1);fire(J,'pointermove',x,y-d,1)}else fire(J,'pointerup',x,y,1)};
window.BTN=(k,d)=>{const b=z&&z.querySelector('[data-tb='+k+']');if(!b){KEY({jump:'Space',slide:'KeyC'}[k],d);return}if(d)BTN[k]=mid(b);const [x,y]=BTN[k];const r=b.getBoundingClientRect();b.dispatchEvent(new PointerEvent(d?'pointerdown':'pointerup',{pointerId:k==='jump'?7:8,clientX:x,clientY:y,bubbles:true,cancelable:true,pointerType:'touch'}))};
/* along the panel. what: 'on' to the other end, firing from it · 'dive' let go over the water with the crouch button */
window.RUNW=(q,what)=>{const M=A9().M,me=A9().me,o={wall:0,shots:0,end:''},s0=M.shoot;let far0=0;PUT(q[0],q[1],q[2],{yaw:q[3],on:true});afRun(12);const mag=()=>A9().ammo?0:0;STK(60);let was=0;for(let i=0;i<330;i++){const past=me[q[4]]>q[5];if(past&&!o.wall&&me.on&&!was){BTN('jump',1);was=i+1}if(was&&i===was+5)BTN('jump',0);if(me.wr){if(!o.wall)far0=me[q[4]];o.wall++;o.far=Math.abs(me[q[4]]-far0)}if(what==='dive'&&o.wall===22){BTN('slide',1);o.let=1}afRun(1);if(me.sw){o.end='water';break}if(o.wall&&me.on&&!me.wr){o.end='ground';break}}BTN('jump',0);if(o.let&&what!=='dive')BTN('slide',0);if(what==='dive'){STK(0);let low=9;for(let i=0;i<80;i++){afRun(1);low=Math.min(low,me.y)}BTN('slide',0);o.low=low;o.uw=me.uw}STK(0);o.at=[me.x,me.y,me.z].map(v=>+v.toFixed(1));o.y=me.y;return o};
/* out of the water: up with the jump button, forward to an edge */
window.OUTW=()=>{const me=A9().me,s=[me.x,me.y,me.z];let best=0;for(let a=0;a<8&&!best;a++){PUT(s[0],s[1],s[2],{yaw:a*Math.PI/4,sw:1,uw:1,cr:1});BTN('jump',1);for(let i=0;i<150&&!(me.y>-1);i++)afRun(1);BTN('jump',0);STK(60);for(let i=0;i<260;i++){if(i%40===0)BTN('jump',1);if(i%40===4)BTN('jump',0);afRun(1);if(me.on&&me.y>-.15&&!me.sw){best=a+1;break}}BTN('jump',0);STK(0)}return [best,+me.y.toFixed(2)]};0}"""
KEYS=['floodline','pressure','undertow','deepsignal','highwater'];ONLY=opt('--only')
RUN={'floodline':[-19.3,.3,-.62,0,'x',-18.3],'pressure':[-21.6,.1,-13.95,0,'x',-20.2],'undertow':[-15.6,.1,-7.95,0,'x',-14.1],'deepsignal':[-9.4,.1,-5.1,0,'x',-8],'highwater':[-22,.25,-.62,0,'x',-20.4]}
TH="q=>{const o=[],w=document.createTreeWalker(document.querySelector(q),4);let n;while(n=w.nextNode()){if(/[\\u0e01-\\u0e59]/.test(n.nodeValue)&&n.parentNode.getClientRects().length)o.push(n.nodeValue.trim())}return o}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for t,en in ((False,False),(True,True)):
        c=b.new_context(viewport={'width':844,'height':390} if t else {'width':1000,'height':600},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:250]));pg.on('console',lambda m:('arena' in m.text or 'THREE' in m.text) and m.type in('warning','error') and er.append(m.text[:250]));pg.set_default_timeout(400000);pg.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url else r.abort());pg.add_init_script(INIT+(";localStorage.setItem('pcmLang','en')" if en else ''));pg.goto(U,wait_until='domcontentloaded');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate(STEP);hw='phone' if t else 'keys'
        for k in KEYS:
            if ONLY and k!=ONLY: continue
            nm=f'{k} ({hw})';th=pg.evaluate("k=>[...document.querySelectorAll('[data-mp='+k+']')].map(b=>b.innerText).filter(t=>/[\\u0e01-\\u0e59]/.test(t))",k)
            pg.evaluate(f"document.querySelector('[data-mo=tdm]').click();document.querySelector('[data-mp={k}]').click();0")
            if en: th+=[x for x in pg.evaluate(TH,'.af-go') ]
            pg.evaluate("document.querySelector('[data-a=go]').click();afHalt();afRun(200);HEAR();0")
            if not t: pg.evaluate("LOCK()")
            pg.evaluate(TOOLS);pg.evaluate("STK.c=0;0")
            r=pg.evaluate("""async k=>{const A=A9(),M=A.M,i=afST().G.R.info;i.autoReset=false;i.reset();A.step(1/60);A.draw();return {map:M.w.m.k,wat:!!M.w.water,run:M.w.aero&&M.w.aero.pack===0,pic:(await fetch('img/map/arena/'+k+'.jpg')).ok&&(await fetch('img/map/arena/'+k+'_night.jpg')).ok,calls:i.render.calls,tris:i.render.triangles}}""",k)
            ck(nm+': starts from the menu, has pictures, water and panels',r['map']==k and r['wat'] and r['run'] and r['pic'] and r['calls']<260,r)
            if PICS: open(f'{PICS}/{k}_{hw}.png','wb').write(pg.screenshot())
            pg.evaluate("A9().M.think=()=>{};A9().M.tl=1e9;0")
            r=pg.evaluate("q=>RUNW(q,'on')",RUN[k]);ck(nm+': along the panel, over the water, to the far side',r['wall']>18 and r.get('far',0)>3 and r['end'] in('ground','water'),r)
            r=pg.evaluate("q=>RUNW(q,'dive')",RUN[k]);ck(nm+': lets go of the panel and is under water',r['wall']>10 and r['end']=='water' and r['low']<-1.1,r)
            r=pg.evaluate("OUTW()");ck(nm+': out of the water with stick and jump',r[0]>0,r)
            r=pg.evaluate("""q=>{const A=A9(),me=A.me,M=A.M;PUT(q[0],q[1],q[2],{yaw:q[3],on:true});if(me.gun.startsWith('hg|'))A.swap(0);afRun(80);let w=0,gun='';const E9={},h=M.say;M.say=(k,o)=>{if(me.wr)E9[k]=(E9[k]||0)+1;return h(k,o)},FI=d=>{const z=document.querySelector('.af-tc'),f=z&&z.querySelector('[data-tb=f]');if(f){const r=f.getBoundingClientRect();f.dispatchEvent(new PointerEvent(d?'pointerdown':'pointerup',{pointerId:11,clientX:r.x+9,clientY:r.y+9,bubbles:true,cancelable:true,pointerType:'touch'}))}else (d?afST().G.R.domElement:document).dispatchEvent(new MouseEvent(d?'mousedown':'mouseup',{button:0,bubbles:true,cancelable:true}))};let dn=0;const am=()=>A.range.state().ammo,I0=am();let I1;STK(60);let was=0;for(let i=0;i<200;i++){if(me[q[4]]>q[5]&&!was&&me.on){BTN('jump',1);was=i+1}if(was&&i===was+5)BTN('jump',0);if(me.wr){w++;gun=me.gun;if(!dn){dn=1;FI(1)}}afRun(1);if(me.wr)I1=am();if(w&&!me.wr)break}FI(0);STK(0);M.say=h;return {w,gun,I0,I1}}""",RUN[k]);ck(nm+': the rifle fires from the panel',r['w']>10 and r['gun'].startswith('ar|') and r['I1']<r['I0'],r)
            if en:
                pg.evaluate("PCM.arenafps._paint()");th+=pg.evaluate(TH,'.af-hud');ck(nm+': in English',not th,th[:6])
            pg.evaluate("window.requestAnimationFrame=window.__raf;PCM.arenafps.back();document.querySelector('#pcmAF [data-a=menu]').click()")
            if not t:
                pg.evaluate(f"document.querySelector('[data-mp={k}]').click();document.querySelector('[data-a=go]').click();afHalt();afRun(200);HEAR();0")
                r=pg.evaluate("""()=>{const M=A9().M;A9().me.prot=1e9;let sw=0;afRun(3600,(A,i)=>{if(i%60===0)sw+=M.P.filter(p=>p.bot&&p.sw).length});return {k:M.P.reduce((s,p)=>s+p.k,0),sw,dr:EV9.filter(e=>e[0]==='kill'&&e[3]==='water').length}}""");ck(nm+': a minute with computer players',r['k']>3 and r['dr']==0,r)
                pg.evaluate("window.requestAnimationFrame=window.__raf;PCM.arenafps.back();document.querySelector('#pcmAF [data-a=menu]').click()")
            ck(nm+': no errors',not er,er[:3]);er.clear()
        c.close()
    b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
