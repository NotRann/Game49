from playwright.sync_api import sync_playwright
import json,sys
MODE=sys.argv[1] if len(sys.argv)>1 else 'tdm';MAP=sys.argv[2] if len(sys.argv)>2 else 'yard';SECS=int(sys.argv[3]) if len(sys.argv)>3 else 40;SEED=int(sys.argv[4]) if len(sys.argv)>4 else 11
INIT="""
(()=>{let s=12345;let s2=999;const r2=()=>{s2=s2+0x6D2B79F5|0;let t=Math.imul(s2^s2>>>15,1|s2);return((t^t>>>14)>>>0)/4294967296};window.__seed=v=>{s=v};window.__rc=0;Math.random=()=>{if(/at (render|mini|snd|nz|ac) /.test(new Error().stack))return r2();window.__rc++;s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
window.__q=[];window.requestAnimationFrame=cb=>{window.__q.push(cb);return 1};
const pn=performance.now.bind(performance);let T=0;performance.now=()=>T;window.__setT=v=>{T=v};})();
"""
SIG="""()=>{const G=(window.RLM_SIM?RLM_SIM.G:__rlm.G());return JSON.stringify({t:+G.t.toFixed(3),A:G.A,B:G.B,o:G.over?1:0,sd:G.sd?[G.sd.r,G.sd.st,G.sd.pl,G.sd.df,+(G.sd.t||0).toFixed(2)]:0,ob:G.ob?[+(G.ob.tk||0).toFixed(2),G.ob.zi,G.ob.pt&&G.ob.pt.map(x=>+x.toFixed(1))]:0,acts:G.acts.map(a=>[Math.round(a.x),Math.round(a.y),Math.round(a.hp),a.k,a.d,a.dead?1:0])})}"""
res={}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for tag,url in (('legacy','realism.html'),('phaser','realism/play.html')):
        ctx=b.new_context(viewport={'width':1100,'height':640}); pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        pg.add_init_script(INIT)
        pg.goto('http://localhost:8797/'+url+'?n=2&mode='+MODE+'&map='+MAP); pg.wait_for_timeout(1000)
        if tag=='phaser': pg.evaluate("__rlmPhaser.loop.sleep()")
        pg.evaluate("()=>{__seed(777);const r=window.__rlm;r.start(Object.assign(r.demoCfg(2),{seed:%d}))}"%SEED)
        pg.evaluate('__seed(4242)'); pg.click('#bGo')
        sigs=[]
        if tag=='legacy': pg.evaluate('()=>{__setT(0);const c=__q.splice(0);c.forEach(f=>f(0))}')
        else: pg.evaluate('()=>{RLM_SIM.step(0);__rlmScene.visSync(RLM_SIM.G)}')
        fr=[]
        for sec in range(1,SECS+1):
            for f in range(60):
                if tag=='legacy': pg.evaluate("(t)=>{__setT(t);const c=__q.splice(0);c.forEach(f=>f(t))}", ((sec-1)*60+f+1)*16)
                else: pg.evaluate("()=>{RLM_SIM.step(16);__rlmScene.visSync(RLM_SIM.G)}")
                fr.append(pg.evaluate('()=>[__rc,('+SIG+')()]'))
            sigs.append(json.loads(pg.evaluate(SIG)))
        res[tag]=sigs;res[tag+'_fr']=fr; print(tag,errs[:2]); ctx.close()
    b.close()
for i,(x,y) in enumerate(zip(res['legacy_fr'],res['phaser_fr'])):
    d0x=res['legacy_fr'][0][0];d0y=res['phaser_fr'][0][0]
    if x[0]-d0x!=y[0]-d0y or x[1]!=y[1]:
        print('first frame diff',i,'rc delta',x[0]-d0x,y[0]-d0y);xa=json.loads(x[1]);ya=json.loads(y[1]);print([(j,p,q) for j,(p,q) in enumerate(zip(xa['acts'],ya['acts'])) if p!=q][:3]);break
for i,(a,c) in enumerate(zip(res['legacy'],res['phaser'])):
    print(i+1,'t',a['t'],c['t'],'score',a['A'],a['B'],c['A'],c['B'],'match' if a==c else 'DIFF')

a,c=res['legacy'][0],res['phaser'][0]
if a!=c:
    print([ (i,x,y) for i,(x,y) in enumerate(zip(a['acts'],c['acts'])) if x!=y][:4])

m=sum(1 for a,c in zip(res['legacy'],res['phaser']) if a==c);print('PARITY',MODE,MAP,'seed',SEED,'secs',SECS,'seconds-matching',m,'/',len(res['legacy']),'PASS' if m==len(res['legacy']) else 'FAIL')
