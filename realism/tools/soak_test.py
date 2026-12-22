"""Long matches, many restarts, low quality, WebGL loss and cost per frame of the Phaser build. Emulated Chromium with software rendering:
 memory and object counts are meaningful, milliseconds are only useful compared with the old engine on the same machine. usage: soak_test.py [restarts] [long match seconds]"""
from playwright.sync_api import sync_playwright
import sys
R=int(sys.argv[1]) if len(sys.argv)>1 else 40;LONG=int(sys.argv[2]) if len(sys.argv)>2 else 900;n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,x,flush=True)
CNT="(()=>{const g=__rlmPhaser;return{obj:g.scene.getScenes(true).reduce((s,q)=>s+q.children.list.length,0),tex:Object.keys(g.textures.list).length,scenes:g.scene.getScenes(true).length,btn:__rlmHud.k.tx.size+__rlmMenu.k.tx.size}})()"
RUN="(secs)=>{const S=RLM_SIM,g=__rlmPhaser,G=S.G,n=Math.round(secs*60);let i=0;for(;i<n&&!S.G.over;i++)S.step(16.67);return i/60}"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--js-flags=--expose-gc','--enable-precise-memory-info'])
    pg=b.new_page(viewport={'width':1100,'height':640});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto('http://localhost:8797/realism/play.html?n=4');pg.wait_for_function('window.__rlmMenu');pg.wait_for_timeout(1500);cd=pg.context.new_cdp_session(pg)
    heap=lambda:(pg.evaluate("gc&&gc()"),cd.send('HeapProfiler.collectGarbage'),pg.evaluate("performance.memory.usedJSHeapSize/1e6"))[2];maps=pg.evaluate("RLM_MAPLIST");modes=['tdm','sd','dom','hp','kc','gg','ls','ffa']
    def match(i,secs=8): pg.evaluate("([m,k])=>{const S=RLM_SIM;S.ui.openPerks();S.cfg.mode=m;S.cfg.map=k;S.ui.deploy()}",[modes[i%8],maps[i%10]]);pg.wait_for_timeout(260);pg.evaluate(RUN,secs);pg.wait_for_timeout(160)
    for i in range(12): match(i)
    h0=heap();c0=pg.evaluate(CNT)
    for i in range(12,12+R): match(i)
    h1=heap();c1=pg.evaluate(CNT);ck(f'{R} restarts over all maps and modes: memory does not climb (< 12 MB)',h1-h0<12,f'{h0:.1f} -> {h1:.1f} MB');ck('restarts: Phaser objects, textures and scenes do not pile up',c1['obj']<c0['obj']*1.35 and c1['tex']<=c0['tex']+30 and c1['scenes']==c0['scenes'],(c0,c1));ck('one Phaser game, one canvas',pg.evaluate("document.querySelectorAll('canvas').length")==1)
    pg.evaluate("()=>{const S=RLM_SIM;S.ui.openPerks();S.cfg.mode='tdm';S.cfg.map='quarry';S.ui.deploy();S.G.lim=1e9;S.G.cap=1e9}");t=0;hs=[]
    while t<LONG: t+=pg.evaluate(RUN,60);pg.wait_for_timeout(120);hs.append(heap())
    s=pg.evaluate("(()=>{const G=RLM_SIM.G;return Object.entries(G).filter(([k,v])=>Array.isArray(v)).map(([k,v])=>[k,v.length]).sort((a,b)=>b[1]-a[1])[0]})()");ck(f'{round(t)} s match: memory settles',max(hs[-3:])-hs[2]<12,f'{hs[0]:.1f} .. {hs[-1]:.1f} MB');ck('long match: no list grows without end',s[1]<800,s)
    f=pg.evaluate("""()=>{const S=RLM_SIM,g=__rlmPhaser,o={};S.ui.openPerks();S.cfg.mode='tdm';S.cfg.map='yard';S.ui.deploy();for(let i=0;i<300;i++)S.step(16.67);let t=performance.now();for(let i=0;i<600;i++)S.step(16.67);o.rules=(performance.now()-t)/600;
      for(const k of['Match','Hud','Touch','Night','Input','Menu']){const c=g.scene.getScene(k);if(!c||!c.update)continue;const st=S.step;t=performance.now();for(let i=0;i<120;i++)c.update(i*16,16.67);o[k]=(performance.now()-t)/120}return o}""");print('     ms per frame, script only (no GPU):',{k:round(v,2) for k,v in f.items()});ck('rules cost under 2 ms per frame here',f['rules']<2,round(f['rules'],2))
    pg.evaluate("__rlmHud.k.G.length");lost=pg.evaluate("""async()=>{const g=__rlmPhaser,gl=g.renderer.gl;if(!gl)return'canvas';const e=gl.getExtension('WEBGL_lose_context');if(!e)return'none';e.loseContext();await new Promise(r=>setTimeout(r,600));e.restoreContext();await new Promise(r=>setTimeout(r,1500));const t=RLM_SIM.G.t;await new Promise(r=>setTimeout(r,600));return[g.renderer.contextLost,RLM_SIM.G.t>t||RLM_SIM.G.over]}""");ck('graphics context lost and restored: game goes on',lost in('canvas','none') or (lost[0] is False and lost[1]),lost);ck('no page errors',not er,er[:3]);pg.close()
    # a slow device: quality drops, rules stay
    pg=b.new_context(viewport={'width':844,'height':390},device_scale_factor=2,has_touch=True,is_mobile=True).new_page();pg.goto('http://localhost:8797/realism/play.html?n=2&touch=1');pg.wait_for_function('window.__rlmMenu');pg.wait_for_timeout(900);pg.evaluate("RLM_SIM.ui.deploy()");w0=pg.evaluate("document.querySelector('canvas').width");pg.evaluate("()=>{for(let i=0;i<130;i++)RLM_SIM.step(40)}");pg.wait_for_timeout(500);w1=pg.evaluate("document.querySelector('canvas').width");L=pg.evaluate("[__rlmTouch.layout().W,__rlmHud.k.W,RLM_SIM.lowFx]");ck('slow device: sharpness drops, layout stays',w0>=844 and w1==844 and L[0]==844 and L[1]==844 and L[2],(w0,w1,L));b.close()
print(n,'checks',bad,'failed')
