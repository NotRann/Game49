"""REALISM malfunctions: off by default in both engines, bots and player clear their guns, rounds stay in order. The two engines do not play identical bot matches (they differ after a second with or without this option), so each is checked by itself. Emulated Chromium, software renderer."""
import json,sys
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:900],flush=True)
INIT=r"""(()=>{let s=12345,s2=999;const r2=()=>{s2=s2+0x6D2B79F5|0;let t=Math.imul(s2^s2>>>15,1|s2);return((t^t>>>14)>>>0)/4294967296};window.__seed=v=>{s=v};window.__rc=0;Math.random=()=>{if(/at (render|mini) /.test(new Error().stack))return r2();window.__rc++;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296};window.__q=[];window.requestAnimationFrame=cb=>{window.__q.push(cb);return 1};let T=0;performance.now=()=>T;window.__setT=v=>{T=v}})();"""
SIG="""()=>{const G=(window.RLM_SIM?RLM_SIM.G:__rlm.G());return JSON.stringify([+G.t.toFixed(3),G.A,G.B,G.acts.map(a=>[Math.round(a.x),Math.round(a.y),Math.round(a.hp),a.k,a.d,a.dead?1:0,a.slots[a.cur].mag|0,a.slots[a.cur].jam||''])])}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    def start(tag,jam,rate=None):
        c=b.new_context(viewport={'width':1100,'height':640});pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.add_init_script(INIT);pg.goto('http://localhost:8797/'+{'legacy':'realism.html','phaser':'realism/play.html'}[tag]+'?n=2');pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_timeout(1500)
        if tag=='phaser':pg.evaluate("__rlmPhaser.loop.sleep()")
        if rate:pg.evaluate("(r)=>{JAM.RATE[1]=r}",rate)
        pg.evaluate("()=>{__seed(777);const r=window.__rlm;r.start(Object.assign(r.demoCfg(2),{seed:11}))}");pg.evaluate('__seed(4242)')
        if jam and tag=='legacy':pg.check('#oJam')
        pg.click('#bGo') if tag=='legacy' else pg.evaluate('()=>{RLM_SIM.ui.UI.o.jam='+str(jam)+';RLM_SIM.ui.deploy()}')
        if tag=='legacy':pg.evaluate('()=>{__setT(0);const c=__q.splice(0);c.forEach(f=>f(0))}')
        else:pg.evaluate('()=>{RLM_SIM.step(0);__rlmScene.visSync(RLM_SIM.G)}')
        pg.tag=tag;pg.f=0;return pg
    def run(pg,n):
        L=[]
        for _ in range(n):
            pg.f+=1
            if pg.tag=='legacy':pg.evaluate("(t)=>{__setT(t);const c=__q.splice(0);c.forEach(f=>f(t))}",pg.f*16)
            else:pg.evaluate("()=>{RLM_SIM.step(16);__rlmScene.visSync(RLM_SIM.G)}")
            L.append(pg.evaluate(SIG))
        return L
    for jam in (0,1):
        for tag in ('legacy','phaser'):
            pg=start(tag,jam);pg.evaluate("()=>{const R=JAM.roll;window.__n=0;JAM.roll=function(k,l,s,n,left){if(!l)return R.apply(this,arguments);const g=this.of(k);if(!g||++window.__n%5)return'';const K=Object.keys(g.o),q=K[(window.__n/5|0)%K.length];return this.before(q)||left>0?q:''}}")
            o=pg.evaluate("(window.RLM_SIM?RLM_SIM.opt:__rlm.OPT()).jam|0");L=[json.loads(x)[3] for x in run(pg,2600)];on=sum(1 for i in range(1,len(L)) for a,b in zip(L[i-1],L[i]) if b[7] and not a[7]);off=sum(1 for i in range(1,len(L)) for a,b in zip(L[i-1],L[i]) if a[7] and not b[7]);kinds=sorted({a[7] for f in L for a in f if a[7]});bot=sum(1 for i in range(1,len(L)) for k,(a,b) in enumerate(zip(L[i-1],L[i])) if k and a[7] and not b[7] and not b[5]);neg=any(a[6]<0 for f in L for a in f)
            ck(f'{tag}, option {"on (every fifth shot, for the test)" if jam else "off"}: a 40 second bot match without errors, '+('guns fail and the bots clear them' if jam else 'no gun fails'),not pg.er and o==jam and not neg and ((on>3 and bot>1) if jam else on==0),(on,off,bot,kinds,pg.er));pg.context.close()
    for tag in ('legacy','phaser'):
        pg=start(tag,1,0);run(pg,30);r=pg.evaluate("""(tag)=>{const S=window.RLM_SIM,G=S?S.G:__rlm.G(),p=G.p,g=p.slots[p.cur],step=(n)=>{for(let i=0;i<n;i++){if(S)S.step(16);else{window.__tt=(window.__tt||60000)+16;__setT(window.__tt);const c=__q.splice(0);c.forEach(f=>f(window.__tt))}}};p.inv=999;const o=[];for(const k of ['stove','feed']){p.rl=0;p.cd=0;g.mag=10;g.jam=k;const res=g.res;const E=[];(S?S.keyDown:null);const fire=S?S.fire||null:null;__rlm.startReload(p);E.push(+(p.jc||0).toFixed(1),p.rl);let n=0;while(g.jam&&n++<400){p.hp=p.mhp;step(1)}o.push([k,E,+(n*.016).toFixed(1),g.mag,g.res===res,g.jam])}return o}""",tag)
        ck(f'{tag}: the reload button clears the gun in its own time, keeps the magazine and only drops the jammed round',[x[3] for x in r]==[10,9] and all(x[1][0]>0 and x[1][1]==0 and x[4] and not x[5] for x in r) and r[0][2]<r[1][2],r);pg.context.close()
    b.close()
print(f'{n-bad}/{n} passed');sys.exit(bad>0)
