"""PCM Performance Lab: every test runs through in the real game, the report is complete, the player's save stays as it was, two reports can be compared, the overlay goes on and off. lab_test.py [names]"""
import sys,json
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,d=''):
    global n,bad;n+=1;bad+=not ok;print(('ok   ' if ok else 'FAIL ')+t,'' if ok else str(d)[:600],flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':480,'height':300},service_workers='block');pg=c.new_page();pg.set_default_timeout(900000);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.route(lambda u:'localhost' not in u,lambda r:r.abort())
    pg.goto('http://localhost:8797/lab/index.html');pg.evaluate("localStorage.setItem('pcmArena','{\"mine\":1}');localStorage.setItem('zz','7')");before=pg.evaluate("JSON.stringify(Object.entries(localStorage).sort())")
    keys=sys.argv[1:] or pg.evaluate("[...document.querySelectorAll('#sc input')].map(e=>e.value)");pg.select_option('#q','vlow');pg.select_option('#len','.4')
    for k in keys:
        r=pg.evaluate("async k=>{const r=await LAB.go([k]);return r}",k);x=r['results'][0];ck(k+' runs through',x['ok'],x);
        if x['ok']:print('    ',x['frames'],'pictures',x['fps'],'calls',x['drawCalls'] and x['drawCalls']['avg'],'render',x['render'],x.get('match'),x.get('scene'),x['notes'],x['errors']);ck(k+': no errors in the game',not x['errors'],x['errors'])
    ck('the save is as it was',pg.evaluate("JSON.stringify(Object.entries(localStorage).sort())")==before);ck('the report says that no graphics card was used',r['machine']['software'] and any('SOFTWARE' in w for w in r['warnings']),r['warnings']);ck('version and commit',r['version']['game'] and r['version']['commit'],r['version'])
    c2=pg.evaluate("r=>{const q=JSON.parse(JSON.stringify(r)),x=q.results[0];x.fps.avg*=1.3;x.fps.low1*=.7;x.frameMs.p99=x.frameMs.p99*1.5+9;const a=LAB.compare(r,q),z=LAB.compare(r,r);q.settings.quality='ultra';return [a.out[0].hid,a.worse,a.better,z.worse+z.better,LAB.compare(r,q).why.length]}",r);ck('comparison: a worse low is shown beside a better average, equal reports show nothing, other conditions are named',c2[0] and c2[1]>=2 and c2[2]>=1 and c2[3]==0 and c2[4]==1,c2)
    pg.screenshot(path='/tmp/lab.png',full_page=True)
    pg.goto('http://localhost:8797/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(500);pg.keyboard.press('Control+Shift+P');pg.wait_for_function("()=>PCM._ov&&PCM._ov.isOn()");pg.wait_for_timeout(2500);t=pg.evaluate("[...document.querySelectorAll('body>div')].pop().textContent");ck('overlay in the menu','FPS' in t and 'heap' in t,t);pg.keyboard.press('Control+Shift+P');pg.wait_for_timeout(200);ck('overlay goes away, and the browser has its own calls back',pg.evaluate("!PCM._ov.isOn()&&/native/.test(String(requestAnimationFrame))"));ck('no errors',not er,er);b.close()
print(f'{n} checks {bad} failed')
