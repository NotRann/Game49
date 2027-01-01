"""How much work the Gunsmith does: what every action costs the page, what every picture sends to the graphics chip, what stays in memory. Counts WebGL calls from outside, so two versions of the game can be compared. Software renderer: times of pictures are for comparing only, not what a phone or a PC shows.
gunsmith_perf.py http://localhost:8797 out.json [phone]"""
import sys,os,json
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));OUTJ=sys.argv[2];PH='phone' in sys.argv;URL=sys.argv[1];LOOPS=int(os.environ.get('LOOPS','12'))
F0=R+'/frontend/tests/gunsmith_ui_test.py';__file__=F0;s=open(F0).read();PI=open(R+'/arsenal/tools/gunsmith_perf.js').read();sys.argv=['x',URL,'','none']
exec(s[:s.index("    if 'pre' in PART:")].replace('pg.add_init_script(INIT+','pg.add_init_script(PI+";"+INIT+')+'''
    pg=go(844,390,True) if PH else go(1440,810);cd=pg.c9.new_cdp_session(pg);cd.send('Performance.enable');O={}
    pg.evaluate("""()=>{window.IDLE=async(q=350,max=30000)=>{let l=-1,t=performance.now(),s=t;for(;;){await new Promise(r=>setTimeout(r,40));const n=__P.d+__P.img;const k=performance.now();if(n!==l){l=n;t=k}if(k-t>q||k-s>max)return t}};
    window.ACT=async(f)=>{const P=__P;await IDLE();P.L.length=0;const a={...P},t=performance.now();f();const js=performance.now()-t;const e=await IDLE();await new Promise(r=>setTimeout(r,60));return {js:+js.toFixed(1),done:Math.round(Math.max(js,e-t)),long:P.L.reduce((x,y)=>Math.max(x,y),0),busy:P.L.reduce((x,y)=>x+y,0),draws:P.d-a.d,links:P.lp-a.lp,imgs:P.img-a.img}};
    window.RUN=async(ms)=>{const P=__P,a={...P},w=[];let l=performance.now(),t0=l;await new Promise(r=>{const f=()=>{const n=performance.now();w.push(n-l);l=n;n-t0<ms?requestAnimationFrame(f):r()};requestAnimationFrame(f)});const s=(w.length>3?w.slice(1):w).sort((x,y)=>x-y),n=w.length;return {fps:+(1000/(s.reduce((x,y)=>x+y,0)/s.length)).toFixed(1),p50:+s[s.length>>1].toFixed(1),p95:+s[Math.min(s.length-1,Math.floor(s.length*.95))].toFixed(1),d:P.d-a.d,t:P.t-a.t,up:P.up-a.up,uf:P.uf-a.uf,n}}}""")
    def mem():
        for _ in range(3):cd.send('HeapProfiler.collectGarbage')
        m={x['name']:x['value'] for x in cd.send('Performance.getMetrics')['metrics']};g=pg.evaluate("()=>[__P.buf,__P.tex,__P.prog]");return {'heapMB':round(m['JSHeapUsedSize']/1048576,1),'nodes':m['Nodes'],'listeners':m['JSEventListeners'],'buffers':g[0],'textures':g[1],'programs':g[2]}
    def act(k,q):
        try:O[k]=pg.evaluate("()=>ACT(()=>{%s})"%q)
        except Exception as e:O[k]={'X':str(e)[:200]}
        print(k,O[k],flush=True)
    def run(k,q,off='',ms=9000):
        pg.evaluate("()=>{%s;0}"%q);s0=pg.evaluate("IDLE(200,1500)");m0={x['name']:x['value'] for x in cd.send('Performance.getMetrics')['metrics']};r=pg.evaluate("RUN(%d)"%ms);m1={x['name']:x['value'] for x in cd.send('Performance.getMetrics')['metrics']};r['script']=round((m1['ScriptDuration']-m0['ScriptDuration'])*1000/r['n'],1);r['layout']=round((m1['LayoutDuration']-m0['LayoutDuration']+m1['RecalcStyleDuration']-m0['RecalcStyleDuration'])*1000/r['n'],2)
        for z in 'd','t','up','uf':r[z]=round(r[z]/r['n'])
        O[k]=r;print(k,r,flush=True)
        if off:pg.evaluate("()=>{%s;0}"%off)
    O['mem0']=mem();act('open loadout',"document.querySelector('.qz-rail [data-tb9=lo]').click()");act('open gunsmith',"LC('[data-lx=gs]')")
    act('other weapon 1',"LO9()._gc.setGun('ar|AK-47',{});LO9()._draw()");act('other weapon 2',"LO9()._gc.setGun('smg|HK MP5A3',{});LO9()._draw()");act('back to weapon 1',"LO9()._gc.setGun('ar|AK-47',{});LO9()._draw()");act('back to M4',"LO9()._gc.setGun('ar|Colt M4A1',{});LO9()._draw()")
    act('place: muzzle',"SLOT('muz')");act('part 1',"LC(FREE()[1])");act('part 2',"LC(FREE()[2])");act('place: sight',"SLOT('opt')");act('sight 1',"LC(FREE()[2])");act('sight 2',"LC(FREE()[3])")
    act('inside',"LC('[data-arsub=in]')");act('group spring',"LC('[data-argrp=spr]')");act('group trigger',"LC('[data-argrp=trg]')");act('group bolt',"LC('[data-argrp=bolt]')");act('choice inside',"LC('[data-argrp=spr]');LC(LA('[data-arin]')[1])");act('choice back',"LC(LA('[data-arin]')[0])");act('works only',"LC('[data-arlook=in]')");act('cutaway',"LC('[data-arlook=cut]')")
    act('apart',"LC('[data-argrp=spr]');const r=LQ('[data-arr=ex]');r.value=100;r.dispatchEvent(new Event('input',{bubbles:true}))");act('together',"const r=LQ('[data-arr=ex]');r.value=0;r.dispatchEvent(new Event('input',{bubbles:true}))")
    V="LO9()._ar.stage."
    run('frames: cutaway, works running',"LC('[data-arx=cyc]')","LC('[data-arx=cyc]')");run('frames: cutaway, turning',V+"turn(true)",V+"turn(false)");run('frames: at rest',"0")
    act('inspect',"LC('[data-ar=ins]');LC('[data-arlook=whole]')");run('frames: inspect, turning',V+"turn(true)",V+"turn(false)");act('part optic',"LC('[data-arp=optic]')");act('part receiver',"LC('[data-arp=receiver]')")
    act('showcase',"LC('[data-ar=shw]')");act('engineering',"LC('[data-ar=eng]');LC('[data-arsub=fit]')")
    O['mem1']=mem();print('mem1',O['mem1'],flush=True)
    for k in range(3):
        pg.evaluate("""async(n)=>{for(let i=0;i<n;i++){for(const id of ['ar|AK-47','smg|HK MP5A3','hg|Glock 17','sg|Remington 870','ar|Colt M4A1']){LO9()._gc.setGun(id,{});LO9()._draw();LC('[data-ar=eng]');LC('[data-arsub=in]');for(const g of LA('[data-argrp]').map(b=>b.dataset.argrp)){LC(`[data-argrp=${g}]`);await new Promise(r=>setTimeout(r,30))}LC('[data-ar=ins]');await new Promise(r=>setTimeout(r,30));LC('[data-ar=eng]');LC('[data-arsub=fit]')}LC('[data-a=lox]');document.querySelector('.qz-rail [data-tb9=lo]').click();LC('[data-lx=gs]')}}""",LOOPS//3);pg.evaluate("IDLE()");O['loop%d'%(k+1)]=mem();print('after',(k+1)*(LOOPS//3)*5,'weapons and',(k+1)*(LOOPS//3),'times closed',O['loop%d'%(k+1)],flush=True)
    act('close',"LC('[data-a=lox]')");act('open again',"document.querySelector('.qz-rail [data-tb9=lo]').click();LC('[data-lx=gs]')");O['err']=pg.er[:5];print(pg.er[:5]);json.dump(O,open(OUTJ,'w'),indent=0);b.close()
''')
