"""The hands on every item of 1939–1945 and of NEXUS: the finger is where it works, the item leaves once and at its moment, nothing jumps, every one is held up and thrown in its own way. In the firing range of the real page, emulated Chromium; it says nothing about how natural it looks. arena_gear2_test.py [http://localhost:8797] [-p DIR]"""
import sys
from playwright.sync_api import sync_playwright
PIC=sys.argv[sys.argv.index('-p')+1] if '-p' in sys.argv else ''
U=(sys.argv[1] if len(sys.argv)>1 and sys.argv[1][0]!='-' else 'http://localhost:8797')+'/index.html?v=eh';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:1100],flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_context(viewport={'width':900,'height':500}).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:250]));pg.set_default_timeout(120000)
    pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmArsLast','ar|Colt M4A1');Element.prototype.requestPointerLock=()=>Promise.resolve();");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click();0");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().cur==='ar|Colt M4A1'&&document.querySelector('#pcmArs canvas')");pg.evaluate("document.querySelector('.ars-c [data-k=pg]').click()");pg.wait_for_function("PCM.range&&PCM.range._G()")
    pg.evaluate("""()=>{window.requestAnimationFrame=()=>0;const A=window.A=PCM.range._G().A;window.M=A.M;window.RG=A.range;window.st=(n)=>{for(let i=0;i<n;i++)A.step(1/120)};window.ALL='frag,m26,semtex,drill,impact,thermite,molotov,c4,mine,knife,flash,stun,smoke,screen,gas,decoy,noise,snapshot,sensor,emp,jammer'.split(',');
    window.V3=(o)=>{const c=RG.cam;return o};window.cam9=(h)=>{const w=RG._w(true);w.g.updateWorldMatrix(true,false);const v=RG.cam.position.clone().set(...h).applyMatrix4(w.g.matrixWorld).applyMatrix4(RG.cam.matrixWorldInverse);return [v.x,v.y,v.z]};
    window.run=(k)=>{let t=0,n=0,jl=0,jr=0,pl=null,pr=null,gap=null,up=0;const ev=[];if(!RG.toss(k,{col:'white',on(w){ev.push([w,+t.toFixed(2)]);if(w==='go'||w==='press')n++}}))return null;while(RG.tossing()&&t<4){A.step(1/120);t+=1/120;const q=RG.tossing(),w=RG._w();if(q&&q.gap!=null)gap=q.gap;const a=cam9(w.l),c=cam9(w.r);if(pl){jl=Math.max(jl,Math.hypot(...a.map((v,i)=>v-pl[i])));jr=Math.max(jr,Math.hypot(...c.map((v,i)=>v-pr[i])))}pl=a;pr=c;if(w.reach!=null)up=Math.max(up,...[].concat(w.reach))}st(50);return {k,gap,ev:Object.fromEntries(ev),n,jl:+(jl*100).toFixed(1),jr:+(jr*100).toFixed(1),up:+(+up).toFixed(1),idle:RG.state().st,t:+t.toFixed(2)}};st(200)}""")
    pg.evaluate("async()=>{window.EN=await import(performance.getEntriesByType('resource').map(e=>e.name).find(n=>n.includes('viewer.min')));0}")
    for era in ('ww2','nexus'):
        L=pg.evaluate("e=>{EN.ERA.setLook(e);const L=Object.keys(EN.ARENA_GEAR).filter(k=>EN.ERA.gearOk(k,e));window.ALL=L;return L.map(k=>[k,EN.ARENA_GEAR[k].s,EN.ARENA_GEAR[k].style,EN.ARENA_GEAR[k].self||0])}",era);S={k:(a,c,f) for k,a,c,f in L}
        R=pg.evaluate("()=>ALL.map(run)");pg.evaluate("st(60)")
        ck(f'{era}, {len(L)} items: the finger or the second hand is where it works (under 1.6 cm)',all(r['gap'] is not None and r['gap']<1.6 for r in R),[(r['k'],r['gap'] and round(r['gap'],2)) for r in R if not r['gap'] or r['gap']>=1.6])
        T=lambda k:.70 if S[k][1]=='flick' else .95 if S[k][1] in('lob','low','set','self') else .82
        ck(f'{era}: each leaves once, at the moment of its kind',all(r['n']==1 and abs(r['ev'].get('go',9)-T(r['k']))<.03 for r in R),[(r['k'],r['ev']) for r in R if abs(r['ev'].get('go',9)-T(r['k']))>=.03][:4])
        ck(f'{era}: no hand jumps, both are back at the gun',all(r['jl']<9 and r['jr']<9 and r['idle']=='idle' for r in R),[(r['k'],r['jl'],r['jr']) for r in R if r['jl']>=9 or r['jr']>=9])
        r=pg.evaluate("""()=>{const o=[],R0=Math.random;Math.random=()=>.5;for(const k of ALL){RG.toss(k,{col:'white',on(){}});let i=0;const q=[];for(const u of[.3,.58]){while(RG.tossing()&&RG.tossing().u<u&&i++<400)A.step(1/120);const w=RG._w();q.push(...w.l.map(v=>v.toFixed(1)))}o.push([k,...q].join());let j=0;while(RG.tossing()&&j++<400)A.step(1/120);st(30)}Math.random=R0;return o}""");ck(f'{era}: every one is held up and drawn back in its own way',len(set(x.split(',',1)[1] for x in r))==len(L),len(set(x.split(',',1)[1] for x in r)))
        if PIC:
            for k,*_ in L:
                for i,u in enumerate((.31,.4,.6,.7)):
                    pg.evaluate("([k,u,i])=>{if(i===0)RG.toss(k,{col:'white',on(){}});let j=0;while(RG.tossing()&&RG.tossing().u<u&&j++<400)A.step(1/120);A.draw?A.draw():0}",[k,u,i]);pg.wait_for_timeout(30);pg.screenshot(path=f'{PIC}/{era}_{k}_{i}.png')
                pg.evaluate("()=>{let j=0;while(RG.tossing()&&j++<500)A.step(1/120);M.zones.length=0;M.pr.length=0;st(40)}")
    ck('no page errors',not er,er[:3]);b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
