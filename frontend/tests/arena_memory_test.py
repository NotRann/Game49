"""Nothing of a finished match stays: after leaving, match, renderer and scene can be collected, and the data of the page does not grow from match to match. Emulated Chromium with a software renderer: says nothing about the memory of a real phone. arena_memory_test.py [http://localhost:8797]"""
import sys,os
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_load_test.py')).read();exec(s[:s.index("OVER=")]);n=bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=go(b,960,540);pg.evaluate("afST().opt.q='low';window.WR=[]");cd=pg.context.new_cdp_session(pg);H=[]
    for k in ('yard','bocage','deepearth','orbit','yard'):
        begin(pg,k);pg.wait_for_function("afST().G&&afST().G.A.M.cd<2.95");pg.evaluate("()=>{const G=afST().G;WR.push([G,G.A,G.R,G.A.range.scene()].map(o=>new WeakRef(o)));G.A.M.cd=0;G.frame(.016)}");pg.wait_for_timeout(1200);leave(pg);pg.wait_for_timeout(2500)
        for i in range(4): cd.send('HeapProfiler.collectGarbage');pg.wait_for_timeout(200)
        h=cd.send('Runtime.getHeapUsage');H.append(round((h['usedSize']+h.get('backingStorageSize',0))/1e6))
    r=pg.evaluate("WR.map(w=>w.map(x=>x.deref()?1:0).join(''))");ck('five matches left, nothing of any of them kept: session, match, renderer, scene',all(x=='0000' for x in r),r);ck('the data of the page grows by less than 6 MB a match',H[-1]-H[0]<24,H);print('     MB:',H)
    begin(pg,'yard');pg.wait_for_function("afST().G&&afST().G.A.M.cd<2.95");m=pg.evaluate("()=>{const G=afST().G;G.A.M.cd=0;G.frame(.016);const c=document.createElement('canvas');c.width=32;c.height=18;const x=c.getContext('2d');x.drawImage(G.R.domElement,0,0,32,18);const d=x.getImageData(0,0,32,18).data,S=new Set();for(let i=0;i<d.length;i+=4)S.add((d[i]>>4)+','+(d[i+1]>>4)+','+(d[i+2]>>4));return S.size}");ck('the match after them is drawn as ever: shared materials still work',m>12,m);ck('no errors',not pg.er,pg.er);b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
