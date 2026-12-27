# frame rate on a PC: the page behind a match stands still, the first look through a scope is prepared, the scope costs what the level allows, the resolution gives way below 60 and comes back, "automatic" learns from the last match
import sys,os
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_train_test.py');s=open(F).read()
exec(s[s.index('import sys'):s.index("    OPEN=")].replace("pg.add_init_script(INIT","pg.add_init_script('window.RF={};{const q=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>{const k=((new Error().stack||\"\").split(\"\\\\\\\\n\")[2]||\"\").trim().replace(/.*\\\\/([a-z_0-9.]+)[?:].*/,\"$1\");RF[k]=(RF[k]||0)+1;return q(f)}}');pg.add_init_script(INIT")+'''
    ST="([q,p,g])=>{const o=PCM.arenafps._state().opt;o.map='yard';o.mode='tdm';o.bots=5;o.night=0;o.q=q;o.g=g||{};o.intro=0;if(p)o.p=p;PCM.arenafps._start()}"
    for w,h,t in [(1280,720,False),(844,390,True)]:
        pg=go(w,h,t);seen="()=>[...document.querySelectorAll('body>:not(#pcmAF)')].filter(e=>!/SCRIPT|STYLE|LINK/.test(e.tagName)&&e.getClientRects().length&&getComputedStyle(e).visibility==='visible'&&e.getBoundingClientRect().width*e.getBoundingClientRect().height>9000).map(e=>e.id||e.tagName).filter(x=>x!=='bpXP'&&x!=='DIV')"
        a=pg.evaluate(seen);pg.evaluate(ST,['vlow','',{}]);pg.wait_for_timeout(1200);b9=pg.evaluate(seen);mv=pg.evaluate("()=>document.getAnimations().filter(x=>x.playState==='running'&&x.effect.target.closest('.af-bk')).length");tr=pg.evaluate("()=>{const t=document.getElementById('track');return t?t.style.transform:''}");pg.wait_for_timeout(1500);tr2=pg.evaluate("()=>{const t=document.getElementById('track');return t?t.style.transform:''}")
        ck(('phone' if t else 'PC')+': the page behind is not drawn and does not move during a match',len(a)>2 and not b9 and mv==0 and tr==tr2,(a,b9,mv,tr==tr2))
        pg.evaluate("PCM.arenafps.close?PCM.arenafps.close():0");pg.wait_for_timeout(400);c=pg.evaluate(seen);ck('and is back afterwards',set(a)<=set(c) and pg.evaluate("!document.body.classList.contains('ingame')&&!document.querySelector('.af-bk')"),(a,c));ck('no errors',not pg.er,pg.er);pg.c9.close()
    for q in ('low','high'):
        pg=go(480,270,False);pg.evaluate(ST,[q,'sn|AI AWM',{}]);pg.evaluate("()=>{afHalt();const A=A9(),M=A.M;M.cd=0;M.think=()=>{};A.me.prot=1e9;for(let i=0;i<90;i++)A.step(1/60);A.draw()}")
        r=pg.evaluate("()=>{const G=afST().G,A=G.A,i=G.R.info,o={p0:i.programs.length,x0:i.memory.textures};A.ads(true);for(let k=0;k<40;k++){A.step(1/60);A.draw()}o.p1=i.programs.length;o.x1=i.memory.textures;o.aim=A.range.aim();const t=A.range.scopeRT;o.rt=[t.width,t.samples];const g=G.R.getContext();return o}");ck(q+': aiming through a scope for the first time builds no new pictures and at most two small shaders',r['p1']-r['p0']<=2 and r['x0']==r['x1'] and r['aim']>.95,r);ck(q+': the scope picture has the size of its level',r['rt']==({'low':[320,0],'high':[512,2]}[q]),r['rt'])
        d=pg.evaluate("shotc()");open('/tmp/scope_%s.png'%q,'wb').write(__import__('base64').b64decode(d.split(',')[1]));ck('no errors',not pg.er,pg.er);pg.c9.close()
    pg=go(640,360,False);pg.evaluate(ST,['high','',{}]);pg.evaluate("()=>{afHalt();A9().M.cd=0;A9().M.think=()=>{};A9().me.prot=1e9}")
    # a pretended graphics card: a picture takes a part that stays and a part that goes with the points
    SIM="([fix,px,n])=>{const G=afST().G;let s=[],t=0;const D=G.A.draw;for(let i=0;i<n;i++){const ms=Math.max(16.6,fix+px*G.scale*G.scale);G.pace(ms,1.5);G.frame(.016);s.push(+G.scale.toFixed(2))}return s}"
    pg.evaluate("()=>{const A=A9();A.draw=()=>{};A.step=()=>{}}")
    r=pg.evaluate(SIM,[4,20,12]);ck('41 pictures a second at full size: smaller until 60 are reached, not below six tenths',r[0]<1 and 4+20*r[-1]**2<=18.7 and min(r)>=.6,r)
    r=pg.evaluate(SIM,[4,8,120]);ck('and up again when there is room',r[-1]==1,r[::10]);r=pg.evaluate(SIM,[24,1,20]);ck('when fewer points do not help, the picture stays sharp',r[-1]>=.98,r);ck('no errors',not pg.er,pg.er);pg.c9.close()
    pg=go(640,360,False);r=pg.evaluate("()=>{const E=PCM.arenafps._eng();return [E.gfxAuto(false,{}),E.gfxAuto(false,{k:'mid'}),E.gfxAuto(true,{k:'low'}),E.gfxAuto(false,{k:'nonsense'})]}");ck('automatic: high at first on a PC, what was learned later, phones as before',r==['high','mid','mid','high'],r);pg.c9.close();b.close()
print(f'{n} checks {bad} failed')
''')
