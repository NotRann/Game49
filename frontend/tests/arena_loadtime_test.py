# opening ARENA FPS: every module is asked for ahead and once, the page can be pressed before the soldier behind it is built, a match begins on every entry, no shader twice, old versions leave the cache
import sys,os,json
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797');n=bad=0
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_fps_test.py')).read().split('\n');exec([l for l in src if l.startswith('INIT=')][0])
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:600],flush=True)
OPT={'opt':{'mode':'tdm','map':'yard','q':'low','bots':9,'intro':0,'p':'ar|Colt M4A1','s':'hg|Glock 17','me':'me|Combat Knife'}}
PLAY="""async()=>{const W=async(f,l)=>{const t=performance.now();while(performance.now()-t<l){try{if(f())return Math.round(performance.now()-t)}catch(e){}await new Promise(r=>setTimeout(r,8))}return -1};const t0=performance.now();PCM.launcher.launch('arenafps','play');const seen=!!document.querySelector('[data-pcm-engine^=arenafps]')||await W(()=>document.querySelector('[data-pcm-engine^=arenafps],#pcmAF'),3000)>=0;const menu=await W(()=>document.querySelector('.af-m .af-go'),60000);const early=!PCM.arenafps._lob().stage;const st=await W(()=>PCM.arenafps._lob().stage,30000);document.querySelector('.af-m .af-go').click();const go=await W(()=>PCM.arenafps._state().G&&document.getElementById('pcmAF').dataset.play==='1'&&!document.querySelector('.sh:not(.out)'),60000);const s=PCM.arenafps._state();const K=go<0?[]:s.G.R.info.programs.map(p=>p.cacheKey);return {seen,menu,early,st,go,progs:K.length,twice:K.length-new Set(K).size,load:PCM.arenafps._load()}}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':900,'height':560},service_workers='block');pg=c.new_page();pg.set_default_timeout(150000);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    asked=[];pg.on('request',lambda r:'/arsenal/' in r.url and '.js' in r.url and asked.append(r.url.split('/arsenal/')[1]))
    pg.add_init_script(INIT+";window.GLFAST=1;window.ARENA_SHOW=1;localStorage.setItem('pcmGsJam','off');if(!localStorage.pcmArena)localStorage.setItem('pcmArena',"+json.dumps(json.dumps(OPT))+")")
    pg.goto(U+'/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(1500);early=list(asked)
    r=pg.evaluate(PLAY);F=[f+'.js' for f in pg.evaluate('PCM.arenaFiles()')];got=sorted({a.split('?')[0] for a in asked})
    ck('the click is answered at once',r['seen'])
    ck('every module the arena needs is on the list that is asked for ahead',not [g for g in got if g not in F and g.endswith('.js') and not g.startswith('sound_worker')],[g for g in got if g not in F])
    ck('nothing on the list is unused',not [f for f in F if f not in got],[f for f in F if f not in got])
    ck('one version of each',len({a.split('?')[0] for a in asked})==len(set(asked)),[a for a in set(asked) if sum(q.split('?')[0]==a.split('?')[0] for q in set(asked))>1])
    ck('the page can be pressed before the soldier behind it stands',r['early'] and r['menu']>=0 and r['st']>=0,r)
    ck('the match begins',r['go']>0,r['go']);ck('no shader is made twice',r['progs']>20 and r['twice']==0,[r['progs'],r['twice']])
    ck('each piece of the loading is timed',[q['k'] for q in r['load']]==['gl','map','arms','warm','look'],r['load'])
    before=len(asked);h=[];go=[]
    for k in range(4):
        pg.evaluate('PCM.arenafps.close()');pg.wait_for_timeout(600);h.append(pg.evaluate("document.querySelectorAll('canvas').length"));go.append(pg.evaluate(PLAY)['go'])
    ck('left and entered four times more: a match every time',all(g>0 for g in go),go);ck('no file is fetched again',len([a for a in asked[before:] if 'worker' not in a])==0,asked[before:][:5]);ck('no canvas stays behind',len(set(h))==1,h);ck('no errors',not er,er[:3]);c.close()
    # the store of the service worker
    c=b.new_context();pg=c.new_page();pg.set_default_timeout(60000);pg.goto(U+'/index.html');pg.evaluate("async()=>{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready}");pg.wait_for_timeout(1500);pg.reload();pg.wait_for_timeout(2500)
    k=pg.evaluate("""async()=>{for(const v of ['t1','t2','t3','t4','t5']){await fetch('arsenal/arena_edge.js?v='+v);await new Promise(r=>setTimeout(r,250))}const c=await caches.open('g49-v3');return (await c.keys()).filter(q=>/arena_edge/.test(q.url)).map(q=>q.url.split('v=')[1])}""")
    ck('old versions of a file leave the store, the newest stay',k==['t3','t4','t5'],k);b.close()
print(n,'checks',bad,'failed');sys.exit(1 if bad else 0)
