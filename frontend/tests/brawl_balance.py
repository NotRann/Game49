"""Brawl bot-fight simulations. usage: brawl_balance.py base|now|tune [opponents] [out.json]
base = old combat (brsig=0), now = current, tune = adjust js/brsig_tune.js toward the old win rates (pulled halfway toward the average of the character's group)."""
from playwright.sync_api import sync_playwright
from concurrent.futures import ProcessPoolExecutor
import sys,json,re,math,os
JS="""([part,parts,N,seed])=>{const P=RGP.filter(p=>!p.npc&&!p.betaS&&!p.custom&&BR_K[p.name]),M=['class','court','dorm'].filter(m=>BR_MAPS[m]);if(!M.length)M.push(...Object.keys(BR_MAPS).slice(0,2));const o={};let s=seed;const r=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const time=[];P.forEach((p,i)=>{if(i%parts!==part)return;let w=0,n=0;for(let k=0;k<N;k++){const q=P[(i+1+Math.floor((k+r())*(P.length-1)/N))%P.length];if(q===p)continue;const T0=performance.now();const R=brSimFight(k%2?p.i:q.i,k%2?q.i:p.i,M[k%M.length]);time.push(performance.now()-T0);n++;if(R.w===p.i)w++}o[p.name]=[w/n,n,EARNED().includes(p.name)?1:0]});return{o,ms:time.reduce((a,b)=>a+b,0)/time.length}}"""
def run(a):
    part,parts,N,seed,off=a
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page();W=[];pg.on('console',lambda m:W.append(m.text[:200]) if m.type=='warning' and('brsig' in m.text or 'sig ' in m.text) else None)
        if off: pg.add_init_script("localStorage.setItem('brsig','0')")
        pg.goto('http://localhost:8797/index.html?v=bal');pg.wait_for_function("window.V27&&window.EARNED&&typeof brSimFight==='function'&&document.readyState==='complete'",timeout=60000);pg.wait_for_timeout(1500);r=pg.evaluate(JS,[part,parts,N,seed]);b.close();return r,W
def measure(N,seed,off):
    with ProcessPoolExecutor(2) as x: R=list(x.map(run,[(i,4,N,seed+i,off) for i in range(4)]))
    o={};W=set()
    for r,w in R: o.update(r['o']);W|=set(w)
    print('fights ms',[round(r['ms'],1) for r,_ in R],'warnings',list(W)[:12],flush=True);return o
if __name__=='__main__':
    m=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 30;out=sys.argv[3] if len(sys.argv)>3 else '/tmp/bal_%s.json'%m
    if m in('base','now'): o=measure(N,7,m=='base');json.dump(o,open(out,'w'),ensure_ascii=False);print(len(o))
    else:
        B=json.load(open('/tmp/bal_base.json'));g={k:[v[0] for v in B.values() if v[2]==k] for k in(0,1)};av={k:sum(v)/len(v) for k,v in g.items()}
        F=os.path.join(os.path.dirname(__file__),'../../js/brsig_tune.js');t=json.loads(re.search(r'=(\{.*\});',open(F,encoding='utf8').read()).group(1))
        names=json.load(open('/tmp/names.json'));L=lambda p:math.log(max(.03,min(.97,p))/(1-max(.03,min(.97,p))))
        for it in range(int(sys.argv[3]) if len(sys.argv)>3 else 4):
            o=measure(N,100+it*17,False);e=0
            for n in names:
                tg=(B[n][0]+av[B[n][2]])/2;d=L(tg)-L(o[n][0]);e+=abs(tg-o[n][0]);t[n]=round(max(.3,min(3,t.get(n,1)*math.exp(d*(.3 if it<2 else .2)))),3)
            print('round',it,'mean gap',round(e/len(names),3),flush=True)
            open(F,'w',encoding='utf8').write('/* damage multipliers per character, written by frontend/tests/brawl_balance.py from bot-fight simulations */\nwindow.BRSIG_TN='+json.dumps(t,ensure_ascii=False)+';\n')
