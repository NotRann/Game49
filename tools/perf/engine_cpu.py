"""What each engine costs the processor for the same picture, without a graphics card: everything is called, only the drawing itself is left out. engine_cpu.py <folder with node_modules of the engines> [loads] . Says nothing about frame rates"""
import sys,os,json
from playwright.sync_api import sync_playwright
N=sys.argv[1]+'/node_modules/'
def cdn(r):
    u=r.request.url
    if 'localhost' in u:return r.continue_()
    if 'cdn.jsdelivr.net/npm/' in u:
        p=u.split('/npm/')[1].split('?')[0];n,rest=p.split('/',1);f=N+n.split('@')[0]+'/'+rest
        if os.path.exists(f):return r.fulfill(path=f,headers={'access-control-allow-origin':'*','content-type':'text/javascript'})
    r.abort()
INIT="""window.__n=[0,0];window.__L=[];{const r0=window.requestAnimationFrame.bind(window);let at=-1;window.requestAnimationFrame=f=>r0(t=>{if(t!==at){at=t;__L.push(0)}const a=performance.now();try{f(t)}finally{__L[__L.length-1]+=performance.now()-a}})}{const no=(P,L)=>{for(const k of L)if(P&&P[k]){const f=P[k];P[k]=function(a,b,c,d,e){if(!window.__off)return f.apply(this,arguments);__n[0]++}}};no(window.WebGL2RenderingContext&&WebGL2RenderingContext.prototype,['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','drawRangeElements','clear','clearBufferfv','clearBufferfi']);no(window.GPURenderPassEncoder&&GPURenderPassEncoder.prototype,['draw','drawIndexed'])}"""
with sync_playwright() as p:
    for l in (sys.argv[2:] or ['small','large','extreme']):
        for k in os.environ.get('E','').split() or ['three-webgl','three-webgpu','babylon-webgl','babylon-webgpu','playcanvas-webgl','playcanvas-webgpu']:
            b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-unsafe-webgpu','--enable-features=Vulkan','--use-webgpu-adapter=swiftshader','--js-flags=--expose-gc','--disable-dev-shm-usage'])
            try:
                g=b.new_context(viewport={'width':320,'height':180},service_workers='block').new_page();g.set_default_timeout(60000);g.route('**/*',cdn);g.on('console',lambda m:os.environ.get('V') and m.type in('error','warning') and print('  ',m.text[:300]));g.add_init_script(INIT);g.goto(f'http://localhost:8797/lab/engines/bench.html?l={l}&e={k}');g.wait_for_function('window.READY||window.FAILED');g.evaluate('window.__off=1');g.wait_for_timeout(4000)
                r=g.evaluate("""async()=>{__L.length=0;__n[0]=0;await new Promise(r=>setTimeout(r,9000));const L=__L.slice(2,-2),c=__n[0]/__L.length;L.sort((a,b)=>a-b);const q=x=>+L[Math.floor(L.length*x)].toFixed(2);return {median:q(.5),p95:q(.95),p99:q(.99),calls:Math.round(c),pictures:L.length,heapMB:Math.round(performance.memory.usedJSHeapSize/1048576)}}""");print(l,k,json.dumps(r),flush=True)
            except Exception as e:print(l,k,'FAILED',str(e)[:160].replace('\n',' '),flush=True)
            b.close()
