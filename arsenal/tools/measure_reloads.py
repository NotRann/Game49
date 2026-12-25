"""Measures how long every reload really takes, in the running range, and writes arsenal/reload_times.js. Needs a server on the repository: measure_reloads.py [part of an id]. Run it again after reload animations or times have changed. About 12 minutes."""
import json,sys
from playwright.sync_api import sync_playwright
only=sys.argv[1] if len(sys.argv)>1 else ''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    ids=None;out={};i=0
    while True:
        c=b.new_context(viewport={'width':400,'height':300},service_workers='block');pg=c.new_page();pg.set_default_timeout(280000);pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');localStorage.setItem('pcmGsJam','off');localStorage.setItem('pcmGsStress','off');Element.prototype.requestPointerLock=()=>Promise.resolve()");pg.goto('http://localhost:8798/index.html');pg.wait_for_selector('#pcmHQ.ui',timeout=60000);pg.click('#pcmHQ [data-x=range]');pg.wait_for_function("PCM.range&&PCM.range._G()");pg.wait_for_timeout(300)
        pg.evaluate("""()=>{window.requestAnimationFrame=()=>0;const A=PCM.range._G().A,R=A.range;window.ENG=null;import(new URL('arsenal/viewer.min.js?v=1',document.baseURI).href).then(m=>{ENG=m});
        window.M9=(id)=>{const w=OPX_DATA.WP.find(w=>w[2]+'|'+w[0]===id),mk=(rl,mg)=>{const f=GSM.fire(id,{}),a=ENG.arcade(w);f.rl=a.rl*(f.rl/(w[8]||f.rl))*rl;f.mag+=mg;if(a.si)f.semiT=a.si;return f},dt=1/100,run=(f,n,fast)=>{A.wield(0,id,f,'x');A.economy(true);const p=R.pack(0);R.unpack(0,{...p,n,ch:null,mags:p.hand?[]:[f.mag,f.mag],res:p.hand?99:0,noMag:0});if(n===0&&p.ch)0;for(let i=0;i<20;i++)R.step(dt);R.reload(0,fast);let t=0,s=R.state();if(s.st!=='reload')return -1;while(R.state().st==='reload'&&t<40){R.step(dt);t+=dt}return +t.toFixed(2)};
          const b0=mk(1,0),one=Math.ceil(b0.mag/2),q=(rl,mg)=>{const m=mk(rl,mg).mag;return [m>1?run(mk(rl,mg),one,0):-1,m>1?run(mk(rl,mg),one,1):-1,run(mk(rl,mg),0,0)]};const a=q(1,0),h=R.pack(0).hand;return {cap:b0.mag,hand:h,rl:+b0.rl.toFixed(3),a,r:q(1.4,0),s:q(.7,0),m:h&&b0.mag>1?q(1,2):0}};0}""");pg.wait_for_function("ENG")
        if ids is None: ids=[x for x in pg.evaluate("OPX_DATA.WP.filter(w=>!['me','ln'].includes(w[2])).map(w=>w[2]+'|'+w[0])") if only in x]
        for x in ids[i:i+60]:
            try: out[x]=pg.evaluate("M9",x)
            except Exception as e: print('ERR',x,str(e)[:200],flush=True)
        i+=60;c.close();json.dump(out,open('/tmp/meas.json','w'),ensure_ascii=False);print(i,len(out),flush=True)
        if i>=len(ids):break
    b.close()

import json
m=json.load(open('/tmp/meas.json'))
o='/* made by arsenal/tools/measure_reloads.py — do not edit. Seconds from the start of a reload until the gun can fire, measured from the running hands (factory parts, no stress, no faults).\n   cap, hand: loaded by hand; rl: configured time it was measured with; a: [half full, keeps the magazine | half full, throws it away | empty]; r, s: the same with a configured time x1.4 and x0.7; m: with two more rounds to load. -1: cannot be done */\nexport default {\n'
o+=',\n'.join(json.dumps(k,ensure_ascii=False)+': '+json.dumps(v,separators=(',',':')).replace('"','') for k,v in m.items())+'\n};\n'
open('arsenal/reload_times.js','w').write(o)
