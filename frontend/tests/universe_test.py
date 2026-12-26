"""The register of the two universes (js/universe.js) against what is really in the game: every kind has records, none twice, everything that can be started is listed, new patch notes name their universe. universe_test.py [http://localhost:8798] [--table]"""
import sys,json
from playwright.sync_api import sync_playwright
U=next((a for a in sys.argv[1:] if a.startswith('http')),'http://localhost:8798')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else x,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_context(service_workers='block').new_page();pg.set_default_timeout(120000);er=[];pg.on('pageerror',lambda e:'textContent' in str(e) or er.append(str(e)[:200]));pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(800)
    r=pg.evaluate("""async()=>{const t=await(await fetch('frontend/pcm_launcher.js')).text(),v=/arena\\.js\\?v=(\\d+)/.exec(t)[1],E=await import(new URL('arsenal/viewer.min.js?v='+v,document.baseURI).href);const K=PCM_UNIVERSE;K.arena={maps:[...E.ARENA_MAPS,...E.ARENA_COURSES].map(m=>m.k),gear:Object.keys(E.ARENA_GEAR),streaks:Object.keys(E.ARENA_STREAKS||E.STREAKS||{})};const a=K.audit();return {a,ids:K.IDS,exp:Object.keys(E).filter(k=>/STREAK/i.test(k)),of:[K.of('play','brawl|hub'),K.of('play','realism|qm'),K.of('play','more|mini'),K.of('play','more|modes'),K.of('play','realism|breach'),K.of('play','campaign|q6'),K.of('firearm','ar|AK-47'),K.of('arena-map','yard'),K.of('person','nobody')],pn:PN_LIST.slice(0,30).filter(p=>parseFloat(p.v)>=3.64&&p.v.split('.').length===2&&!['O','R','both'].includes(p.u)).map(p=>p.v)}}""")
    a=r['a'];ck('exactly two universes',r['ids']==['PCM_ORIGINAL','PCM_REALISM_ARENA'],r['ids']);ck('every kind is found in the game',all(v['n']>0 for v in a['n'].values()),[a['n'],r['exp']]);ck('no record twice',not a['twice'],a['twice']);ck('everything that can be started is in the register',not a['missing'],a['missing']);ck('answers, and says nothing of what it does not know',r['of']==['PCM_ORIGINAL','PCM_REALISM_ARENA','PCM_ORIGINAL','PCM_ORIGINAL','PCM_REALISM_ARENA','PCM_ORIGINAL','PCM_REALISM_ARENA','PCM_REALISM_ARENA',''],r['of']);ck('patch notes from v3.64 on name their universe',not r['pn'],r['pn']);ck('no errors',not er,er)
    if '--table' in sys.argv: print(json.dumps(a,indent=1))
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
