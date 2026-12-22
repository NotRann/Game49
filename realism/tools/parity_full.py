"""Full-match parity: realism.html vs realism/play.html, same seed, fixed 16 ms step, played until the match ends.
usage: parity_full.py mode map nightVariant|- seed [maxSeconds] [n]
Compares UNROUNDED state every frame (all actors, bullets, grenades, score, objective, night lights) and the final {rlm:'end'} payload.
setTimeout is virtualised onto match time so wall-clock speed cannot affect the outcome. Canvas2D drawing is stubbed (state only: says nothing about visuals).
The player actor receives no input, so player-only code paths (aim, manual reload, equipment keys) are NOT exercised."""
from playwright.sync_api import sync_playwright
import sys
MODE,MAP,NV,SEED=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4])
MAXS=int(sys.argv[5]) if len(sys.argv)>5 else 400; N=int(sys.argv[6]) if len(sys.argv)>6 else 2
BASE='http://localhost:8797/'
INIT="""(()=>{let s=1,s2=999;const r2=()=>{s2=s2+0x6D2B79F5|0;let t=Math.imul(s2^s2>>>15,1|s2);return((t^t>>>14)>>>0)/4294967296};
window.__seed=v=>{s=v};Error.stackTraceLimit=30;Math.random=()=>{if(window.__phase===2&&/at (render|mini|draw\\w*|visSync) /.test(new Error().stack))return r2();s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
window.__q=[];window.requestAnimationFrame=cb=>{__q.push(cb);return 1};let T=0;performance.now=()=>T;
const st=window.setTimeout.bind(window),ct=window.clearTimeout.bind(window);let V=[],id=1e6;
window.setTimeout=(f,ms,...a)=>{if(!window.__phase)return st(f,ms,...a);V.push({id:++id,at:T+(ms||0),f:()=>typeof f==='function'?f(...a):0});return id};
window.clearTimeout=i=>{V=V.filter(v=>v.id!==i);ct(i)};
window.__adv=t=>{T=t;for(;;){V.sort((a,b)=>a.at-b.at||a.id-b.id);if(!V.length||V[0].at>T)break;V.shift().f()}};
window.__end=[];addEventListener('message',e=>{if(e.data&&e.data.rlm==='end')__end.push(e.data.res)});
const pm=window.postMessage.bind(window);window.postMessage=(m,...a)=>{if(m&&m.rlm==='end'){__end.push(JSON.parse(JSON.stringify(m.res)));return}return pm(m,...a)};
window.__H=[];window.__sig=()=>{const G=window.RLM_SIM?RLM_SIM.G:__rlm.G();return JSON.stringify([G.t,G.A,G.B,G.over,G.sd?[G.sd.r,G.sd.st,G.sd.t,G.sd.pl,G.sd.df]:0,G.ob?[G.ob.cur,G.ob.rot,G.ob.pts&&G.ob.pts.map(p=>[p.p,p.o])]:0,G.bul.length,G.gren.length,G.night?[G.night.v,G.night.power,G.night.L.map(l=>l.off||l.hp||0),(G.night.sl||[]).map(l=>l.a||l.ang||0)]:0,G.acts.map(a=>[a.x,a.y,a.ang,a.hp,a.k,a.d,a.dead?1:0,a.cur,a.lv||0,a.nvg||0])])};
window.__run=(phaser,from,n)=>{for(let f=from;f<from+n;f++){__adv((f+1)*16);if(phaser){RLM_SIM.step(16);__rlmScene.visSync(RLM_SIM.G)}else{const c=__q.splice(0);c.forEach(g=>g((f+1)*16))}
 const G=window.RLM_SIM?RLM_SIM.G:__rlm.G();__H.push(__sig());if(G.over){__adv((f+1)*16+2000);return 1}}return 0};})();"""
STUB="""()=>{const P=CanvasRenderingContext2D.prototype;for(const k of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage','fillText','strokeText'])P[k]=()=>{}}"""
out={}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for tag,url in (('legacy','realism.html'),('phaser','realism/play.html')):
        pg=b.new_context(viewport={'width':1100,'height':640}).new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        pg.add_init_script(INIT);pg.goto(f'{BASE}{url}?n={N}&mode={MODE}&map={MAP}');pg.wait_for_function('window.__rlm&&__rlm.G!==undefined',polling=100);pg.wait_for_timeout(1200)
        ph=tag=='phaser'
        if ph: pg.evaluate('()=>{__rlmPhaser.loop.sleep()}')
        pg.evaluate(STUB)
        cfg="Object.assign(__rlm.demoCfg(%d),{seed:%d,mode:'%s',map:'%s'%s})"%(N,SEED,MODE,MAP,'' if NV=='-' else ",nv:'%s'"%NV)
        pg.evaluate("()=>{__phase=1;__seed(777);__rlm.start(%s)}"%cfg)
        pg.evaluate("()=>{__seed(%d);document.getElementById('cv').dispatchEvent(new MouseEvent('mousemove',{clientX:800,clientY:320,bubbles:true}));(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.deploy():document.getElementById('bGo').click());__phase=2}"%(SEED*31+7))
        if ph: pg.evaluate("()=>{RLM_SIM.step(0);__rlmScene.visSync(RLM_SIM.G)}")
        else: pg.evaluate("()=>{const c=__q.splice(0);c.forEach(f=>f(0))}")
        f=0;over=0
        while f<MAXS*62.5 and not over:
            over=pg.evaluate('([a,f,n])=>__run(a,f,n)',[ph,f,500]);f+=500
        out[tag]=dict(H=pg.evaluate('__H'),end=pg.evaluate('__end'),errs=errs,over=over,v=pg.evaluate("()=>{const G=window.RLM_SIM?RLM_SIM.G:__rlm.G();return [G.mode,G.night&&G.night.v,G.acts.length,G.acts.reduce((s,a)=>s+a.k,0)]}"))
    b.close()
L,P=out['legacy'],out['phaser'];n=min(len(L['H']),len(P['H']))
bad=next((i for i in range(n) if L['H'][i]!=P['H'][i]),None)
ok=bad is None and len(L['H'])==len(P['H']) and L['end']==P['end'] and not L['errs'] and not P['errs']
print('FULL',MODE,MAP,NV,'seed',SEED,'frames',len(L['H']),len(P['H']),'%.0fs'%(len(L['H'])*.016),'ended',L['over'],P['over'],'info',L['v'],'end',L['end'],P['end'],'PASS' if ok else 'FAIL')
if bad is not None: print('  first diff frame',bad,'\n  L',L['H'][bad][:500],'\n  P',P['H'][bad][:500])
if L['errs'] or P['errs']: print('  errs',L['errs'][:2],P['errs'][:2])
