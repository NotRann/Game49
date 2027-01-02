"""Reloads of an EMPTY weapon: two ways (A catch or slide stop, B handle or slide), always half a second longer than before v4.51, both ways exactly as long as each other; reloads of a half-full weapon as before.
   python3 frontend/tests/arena_empty_reload_test.py [http://localhost:8798]"""
import sys
from playwright.sync_api import sync_playwright
URL=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798').rstrip('/')
# seconds in v4.47 (configured times, factory parts): half full & magazine kept, half full & thrown away, empty
OLD={"ar|Colt M4A1": [2.8132, 1.406, 1.5294], "ar|FN SCAR-L": [2.8132, 1.5399, 1.6751], "ar|Daewoo K2": [2.8132, 1.473, 1.6022], "ar|L85A2": [2.7388, 1.8831, 1.9847], "ar|AK-47": [2.6401, 1.7324, 1.8494], "ar|FAMAS Valorisé": [2.5871, 1.7262, 1.8679], "smg|HK MP7 (MWII)": [2.7428, 1.406, 1.5734], "smg|HK UMP45": [2.7428, 1.4908, 1.5712], "smg|HK MP5A3": [2.7428, 1.4437, 1.8678], "smg|MP 40": [2.7428, 1.473, 1.6484], "smg|FN P90 (MWII)": [2.1, 1.764, 2.0815], "br|FN SCAR-H": [2.6841, 1.664, 1.9191], "br|SIG MCX-SPEAR": [2.8601, 1.664, 1.9191], "lmg|M60": [5, 4.2, 4.956], "lmg|MG 42": [5, 4.2, 4.956], "sg|Remington 870": [2.544, 1.8708, 3.555], "mk|KAC SR-25 (BO6)": [2.8718, 1.5399, 1.6751], "sn|Carrack .300": [3.3456, 2.175, 2.4269], "sn|AI AWM": [2.7611, 2.175, 2.3955], "sn|Karabiner 31": [3.1, 3.1, 4.3834], "hg|Glock 17": [1.9631, 0.918, 0.9695], "hg|Colt M1911A1": [2.0377, 0.9836, 0.9849], "hg|Luger P08": [2.1123, 1.0491, 1.0506], "hg|Python (MW19)": [3.6, 2.95, 2.95]}
TWO=['ar|Colt M4A1','ar|FN SCAR-L','ar|Daewoo K2','ar|L85A2','smg|HK MP7 (MWII)','smg|HK UMP45','br|FN SCAR-H','mk|KAC SR-25 (BO6)','sn|Carrack .300','hg|Glock 17','hg|Colt M1911A1']
ONE=['ar|AK-47','ar|FAMAS Valorisé','smg|HK MP5A3','smg|MP 40','lmg|M60','sg|Remington 870','sn|AI AWM','hg|Luger P08','hg|Python (MW19)']
JS="""()=>{const F=PCM.arsenal._fp();window.F9=F;window.put9=(id,b)=>{F.set(0,GSM.fire(id,b||{}));F.show(0);F.set(1,GSM.fire('hg|Glock 17',{}));F.reset()};
window.go9=(am,fast,v)=>{F.reset();F.pose('hip');F.setAmmo(am);for(let i=0;i<20;i++)F.step(1/60);F.emptyVar(v||null);F.reload(0,fast);return F.state().st==='reload'};
/* the clip says itself how long it is: share of it that four frames take */
window.len9=(am,fast,v)=>{if(!go9(am,fast,v))return 0;for(let i=0;i<4;i++)F.step(1/60);return +(4/60/F.state().u).toFixed(4)};
/* played through with the trigger held down */
window.run9=(v)=>{go9(0,0,v);const s0=F.state(),d=1/120,am=[s0.ammo],res=[s0.res],hv=[];let t=0,early=0,shots=s0.shots,gz=0,sg=0,last=null,jump=0,kinds={};F.trigger(true);while(F.state().st==='reload'&&t<20){F.step(d);t+=d;const s=F.state(),w=F._w();if(s.st!=='reload')break;if(s.shots!==shots)early++;if(s.ammo!==am[am.length-1])am.push(s.ammo);if(s.res!==res[res.length-1])res.push(s.res);if(w.act&&w.act.lh&&s.u>.4)kinds[w.act.lh[0]]=1;if(Math.abs(w.gaze[0])+Math.abs(w.gaze[1])>gz){gz=Math.abs(w.gaze[0])+Math.abs(w.gaze[1]);sg=w.gaze[0]}const p=F.where();if(last&&s.u>.05)jump=Math.max(jump,Math.hypot(p[0]-last[0],p[1]-last[1],p[2]-last[2]));last=p}
 const at=t;F.trigger(false);const e=F.where(),j9=Math.hypot(e[0]-last[0],e[1]-last[1],e[2]-last[2]);const a1=F.state().ammo;for(let i=0;i<90;i++)F.step(1/60);const n0=F.state().shots;F.once();for(let i=0;i<30;i++)F.step(1/60);const g=F._w().gaze;return {t:+at.toFixed(3),early,am,res,a1,mag:s0.mag,fired:F.state().shots-n0,gz:+gz.toFixed(3),sg:+sg.toFixed(3),end:+(Math.abs(g[0])+Math.abs(g[1])).toFixed(4),jump:+jump.toFixed(3),j9:+j9.toFixed(3),kinds:Object.keys(kinds),st:F.state().st}};
/* broken off by changing weapons at u, then back, loaded and fired */
window.cut9=(v,u)=>{go9(0,0,v);let i=0;while(F.state().st==='reload'&&F.state().u<u&&i++<2000)F.step(1/60);const a=F.state().ammo;F.swap();for(let i=0;i<150;i++)F.step(1/60);const o=F.state().id;F.swap();for(let i=0;i<150;i++)F.step(1/60);const b=F.state();if(b.ammo<b.mag){F.reload(0,0);for(let i=0;i<900&&F.state().st!=='idle';i++)F.step(1/60)}const c=F.state(),n=c.shots;for(let k=0;k<2;k++){/* the first pull may only close the bolt that was left open */F.once();for(let i=0;i<120;i++)F.step(1/60)}return {a,b:b.ammo,o,c:c.ammo,mag:c.mag,st:F.state().st,fired:F.state().shots-n}}}"""
ok=bad=0
def T(n,c,x=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1
    print(('ok  ' if c else 'FAIL ')+n+('' if c else '  '+str(x)[:300]),flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':900,'height':600},service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.set_default_timeout(90000)
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam','off');localStorage.setItem('pcmGsStress','off')");pg.goto(URL+'/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400");pg.evaluate("PCM.arsenal._view().quality('low')");pg.wait_for_timeout(500);pg.click('.fp-go');pg.wait_for_timeout(900);pg.evaluate(JS);ev=pg.evaluate
    for g,o in OLD.items():
        ev("g=>put9(g)",g);m=ev("Math.max(1,Math.floor(F9.state().mag/2))");n=ev("m=>[len9(m,0),len9(m,1),len9(0,0),len9(0,0,'A'),len9(0,0,'B')]",m)
        T(g+': empty +0.5 s, A = B, half full unchanged',abs(n[0]-o[0])<.002 and abs(n[1]-o[1])<.002 and all(abs(x-o[2]-.5)<.002 for x in n[2:]) and n[3]==n[4],[o,n])
    V=lambda g:ev("g=>{put9(g);const w=F9._w(true);return w.RP&&w.RP.vars||null}",g)
    for g in TWO: T(g+': has two ways',bool(V(g)))
    for g in ONE: T(g+': has one way',not V(g))
    for g in TWO:
        ev("g=>put9(g)",g);P=g.startswith('hg')
        for v in 'AB':
            r=ev("v=>run9(v)",v);w=[('slide' if P else 'charge')] if v=='B' else ([] if P else ['catch'])
            T(f'{g} {v}: played through in time',abs(r['t']-OLD.get(g,[0,0,r['t']-.5])[2]-.5)<.02,r)
            T(f'{g} {v}: ammunition once, no shot before the end, fires afterwards',r['early']==0 and len(r['am'])==2 and r['am'][1]==r['a1']==r['mag'] and len(r['res'])<=2 and r['fired']>=1 and r['st']!='reload',r)
            T(f'{g} {v}: hand on the right part',all(k in r['kinds'] for k in w) and (v=='B' or ('charge' not in r['kinds'] and 'slide' not in r['kinds'])),r)
            T(f'{g} {v}: head turns and comes back, no jump',.005<r['gz']<.27 and r['end']<.002 and r['jump']<.06 and r['j9']<.02,r)
    for g in ['ar|Colt M4A1','hg|Colt M1911A1','ar|AK-47','lmg|M60']:
        ev("g=>put9(g)",g)
        for v in 'AB':
            for u in (.2,.6,.72,.85):
                r=ev("([v,u])=>cut9(v,u)",[v,u]);T(f'{g} {v}: broken off at {u} by changing weapons',r['o']=='hg|Glock 17' and r['b'] in (0,r['mag']) and r['c']==r['mag'] and r['fired']>=1 and r['st']!='reload',r)
    ev("put9('ar|Colt M4A1')");s=ev("()=>{let s='';for(let i=0;i<600;i++){go9(0,0);s+=F9._w().v9}return s}");n=s.count('B')/len(s)
    T(f'by chance: A more often, B {n:.0%}',.19<n<.31 and 'BB' not in s and 'AAAAAAAAA' not in s,s[:80])
    T('a half-full weapon has no second way',ev("()=>{go9(9,0);return !F9._w().v9}"))
    n=ev("""()=>{const out=[];for(const id of ['ar|Colt M4A1','smg|HK MP7 (MWII)','br|FN SCAR-H'])for(let k=1;k<4;k++){const b={mag:k,opt:k,muz:k};put9(id,b);out.push([id,F9.state().mag,len9(0,0,'A'),len9(0,0,'B'),!!F9._w(true).RP.vars])}return out}""")
    T('with parts fitted A = B',all(x[2]==x[3]>0 for x in n) and len({x[1] for x in n if x[0]=='ar|Colt M4A1'})>1,n)
    T('no page errors',not er,er);b.close()
print(f'{ok+bad} checks {bad} failed');sys.exit(1 if bad else 0)
