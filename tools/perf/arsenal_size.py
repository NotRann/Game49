"""Does a bigger arsenal cost anything? arsenal_size.py URL-of-old URL-of-new [rounds]. In turn, a fresh page each time: seconds to the menu, to the open arsenal, to the gunsmith of the same rifles, memory; software renderer, for comparing two versions only."""
import sys,json,time,statistics as S
from playwright.sync_api import sync_playwright
U=sys.argv[1:3];N=int(sys.argv[3]) if len(sys.argv)>3 else 4;R=[{},{}]
L="['ar|AK-47','ar|Colt M4A1','smg|HK MP5A3','br|M14','lmg|M60','sn|Remington 700','sg|Remington 870','hg|Glock 17','mk|SKS','ar|HK G36']"
with sync_playwright() as p:
    for k in range(N*2):
        i=k%2;b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-precise-memory-info','--js-flags=--expose-gc']);c=b.new_context(viewport={'width':844,'height':390},service_workers='block');g=c.new_page();g.set_default_timeout(120000);g.route(lambda u:'localhost' not in u,lambda r:r.abort());n=[0]
        def got(r):
            try:n[0]+=int(r.headers.get('content-length',0))
            except Exception:pass
        g.on('response',got);g.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9')");t=time.time();g.goto(U[i]+'/index.html');g.wait_for_selector('#pcmHQ.ui');o={'menu s':time.time()-t,'menu MB':n[0]/1e6};g.evaluate('async()=>{await PCM.late.ready}');g.wait_for_timeout(1500);o['late MB']=n[0]/1e6;heap="()=>{gc();return performance.memory.usedJSHeapSize/1e6}";o['menu heap MB']=g.evaluate(heap)
        t=time.time();g.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click();0");g.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().gl&&PCM.arsenal._state().gl.tris>400");o['arsenal s']=time.time()-t;g.wait_for_timeout(800);o['gun change ms']=g.evaluate("async()=>{const v=PCM.arsenal._view();await v.load('ar|AK-12K',{});const a=performance.now();for(const i of "+L+"){await v.load(i,{});v.draw()}return (performance.now()-a)/10}");o['arsenal heap MB']=g.evaluate(heap);b.close()
        for q,v in o.items():R[i].setdefault(q,[]).append(v)
print("gun change, every run",[[round(v) for v in r["gun change ms"]] for r in R])
print('| | before | after |\n|---|---|---|')
for q in R[0]:print(f"| {q} | {S.median(R[0][q]):.2f} | {S.median(R[1][q]):.2f} |")
