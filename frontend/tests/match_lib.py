"""what the tests of the online matches share: test accounts, each in a browser of its own, and the stand-ins. Start first: in online/dev npm run auth · npm run db · npm run match, and a page server on 8797"""
import sys,json,os,time,urllib.request
from playwright.sync_api import sync_playwright
U='http://localhost:8797';HERE=os.path.dirname(os.path.abspath(__file__));SDK=os.path.join(HERE,'../../online/dev/node_modules/firebase/');AU='http://127.0.0.1:9099';DB='http://127.0.0.1:9000';MS=os.environ.get('MATCH','ws://127.0.0.1:8790');n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:1200],flush=True);return ok
def done():print(f'{n} checks {bad} failed',flush=True)
def http(m,u,b=None):
    with urllib.request.urlopen(urllib.request.Request(u,method=m,data=None if b is None else json.dumps(b).encode(),headers={'content-type':'application/json','Authorization':'Bearer owner'})) as f:return json.loads(f.read() or 'null')
def fresh():http('POST',DB+'/__reset');http('DELETE',AU+'/emulator/v1/projects/demo-pcm/accounts')
def launch(p):return p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
OPT={'q':'low','intro':0,'outro':0,'kc':0}
def dev(b,w=480,h=270,ls=None,ms=None,**k):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block',**k);c.route('https://www.gstatic.com/firebasejs/**',lambda r:r.fulfill(path=SDK+r.request.url.split('/')[-1],content_type='text/javascript',headers={'access-control-allow-origin':'*'}));c.route('https://fonts.g*/**',lambda r:r.abort())
    c.add_init_script("window.ARENA_PLAIN=1;Element.prototype.requestPointerLock=()=>{};Element.prototype.requestFullscreen=()=>Promise.reject();if(!localStorage.getItem('_seeded')){localStorage.setItem('_seeded','1');"+''.join(f"localStorage.setItem({json.dumps(a)},{json.dumps(v)});" for a,v in {'patchSeen':'9','pcmHqSeen':'2026-12-23','pcmOnEnv':json.dumps({'auth':AU,'db':DB,'match':ms or MS}),**(ls or {})}.items())+"}");return c
def page(c):
    pg=c.new_page();pg.set_default_timeout(60000);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]+' | '+str(getattr(e,'stack',''))[:500]));pg.on('console',lambda m:pg.er.append('console '+m.text[:300]) if m.type=='error' and 'Failed to load' not in m.text and 'ERR_' not in m.text else None);pg.goto(U+'/index.html');pg.wait_for_function("()=>window.PCM_ONLINE&&window.PCM_SOCIAL");return pg
def on(pg):pg.wait_for_function("()=>PCM_SOCIAL.state().on&&PCM_SOCIAL.state().line")
def player(b,hd,name,**k):
    pg=page(dev(b,**k));pg.wait_for_function("()=>PCM_ONLINE.state().st==='guest'&&document.querySelector('#pcmHQ.ui')");pg.evaluate("([h,n])=>PCM_ONLINE.register({email:h+'@x.test',handle:h,name:n,pw:'password9',keep:true})",[hd,name]);on(pg);return pg
def arena(pg,opt=None):
    pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached',timeout=120000);pg.evaluate("o=>{window.AF9=PCM.arenafps;window.afST=()=>AF9._state();window.NT=AF9._net();window.GA=()=>afST().G&&afST().G.A;window.G9=()=>GA()&&GA().M.net;Object.assign(afST().opt,o)}",{**OPT,**(opt or {})})
def online(pg):
    if not pg.evaluate('NT.open'):
        if not pg.query_selector('[data-qz=net]'):pg.evaluate("document.querySelector('.qz-rail [data-tb9=ho],.af-nav [data-tb9=ho]').click()")
        pg.click('[data-qz=net]')
    pg.wait_for_function("()=>NT.state.st==='idle'",timeout=20000)
def till(pg,js,ms=30000):
    try:pg.wait_for_function("()=>{"+("" if js.startswith('return') else "return ")+js+"}",timeout=ms);return True
    except Exception:return False
def inmatch(pg,ms=180000):return till(pg,"!!G9()&&NT.match&&NT.match.ready&&GA().me.dead<=0&&GA().M.cd<=0",ms)
def log():return http('GET','http://127.0.0.1:8790/log?key=test')
def srv(**o):return http('POST','http://127.0.0.1:8790/dev',o)
# the map of a room is chosen from pictures
def setmap(pg,m):pg.evaluate("m=>{const e=(AF9._eng9().ARENA_MAPS.find(q=>q.k===m).era||'now');document.querySelector('[data-on=maps]').click();document.querySelector(`[data-on=\"mera:${e}\"]`).click();document.querySelector(`[data-on=\"mp:${m}\"]`).click()}",m);till(pg,f"NT.state.room.set.map==='{m}'",5000)
