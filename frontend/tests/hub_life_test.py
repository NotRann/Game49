"""The character page (belt and personnel folder) is gone while a mode or the main menu covers it, and comes back when it is opened. Emulated Chromium. hub_life_test.py [http://localhost:8797]"""
import sys
from playwright.sync_api import sync_playwright
U=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:600],flush=True)
S="()=>({off:document.body.classList.contains('hub-off'),dz:!!document.querySelector('#stage .dz'),app:document.getElementById('app').getClientRects().length,bar:[...document.querySelectorAll('.a-bar')].filter(e=>e.getClientRects().length).length,hq:!!document.getElementById('pcmHQ'),fr:!!document.getElementById('rlm-fr'),of:getComputedStyle(document.body).overflowY,cur:(0,eval)('cur')})"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go():
        c=b.new_context(viewport={'width':1280,'height':720});pg=c.new_page();pg.set_default_timeout(90000);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]))
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9')");pg.goto(U+'/index.html?v=hl');pg.wait_for_selector('#pcmHQ.ui');return pg
    T="document.getElementById('track').style.cssText"
    def moves(pg): a=pg.evaluate(T);pg.wait_for_timeout(700);return a!=pg.evaluate(T)
    gone=lambda s:s['off'] and not s['app'] and not s['bar']
    pg=go();ck('main menu: the character page is not drawn and its belt stands still',gone(pg.evaluate(S)) and not moves(pg),pg.evaluate(S))
    op=lambda:(pg.evaluate("document.querySelector('.hq-n[data-k=operators]').click()"),pg.wait_for_timeout(700),pg.evaluate("ARC.go('file',{n:PEOPLE[1].name,k:'id'})"),pg.wait_for_timeout(900))
    op();s=pg.evaluate(S);ck('A, B: the archive opens, a folder with it, the belt turns',not s['off'] and s['dz'] and s['app'] and s['bar'] and moves(pg),s)
    pg.evaluate("document.querySelectorAll('#track .thumb')[5].click()");pg.wait_for_timeout(900);who=pg.evaluate("(0,eval)('cur')")
    pg.evaluate("PCM.hq.show()");pg.wait_for_timeout(900);pg.evaluate("PCM.launcher.launch('realism','legacy');0");pg.wait_for_selector('#oph');pg.wait_for_timeout(900);s=pg.evaluate(S);ck('C: REALISM opens: page, folder and belt are gone',gone(s) and not s['dz'] and not moves(pg),s)
    for v in ('m:tdm','n:1','go'): pg.evaluate("v=>document.querySelector('#oph [data-v=\"'+v+'\"]').click()",v);pg.wait_for_timeout(500)
    for i in range(12):
        if pg.evaluate("!!document.getElementById('rlm-fr')"): break
        pg.evaluate("()=>{for(const v of ['rnd','go','skip','dep','start']){const e=[...document.querySelectorAll('#arBody [data-v]')].find(x=>x.dataset.v===v&&!x.disabled);if(e){e.click();return v}}const d=[...document.querySelectorAll('button')].filter(x=>x.getClientRects().length&&/เริ่ม|พร้อม|DEPLOY|ลงสนาม|ข้าม|ต่อไป/i.test(x.innerText));d.length&&d[d.length-1].click()}");pg.wait_for_timeout(900)
    s=pg.evaluate(S);ck('D: the match is there, nothing of the archive behind it',s['fr'] and gone(s) and not s['dz'],s)
    if s['fr']:
        fr=next(f for f in pg.frames if 'realism' in f.url);pg.wait_for_timeout(9000);k0=pg.evaluate("(0,eval)('cur')");pg.keyboard.press('ArrowRight');pg.evaluate("document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}))");pg.wait_for_timeout(400)
        s=pg.evaluate(S);top=pg.evaluate("[[40,40],[640,360],[1240,700]].map(([x,y])=>(document.elementFromPoint(x,y)||{}).id)");ck('E: while it is played: still gone, arrow keys turn no folder, every place on the screen is the match',gone(s) and not s['dz'] and s['cur']==k0 and top==['rlm-fr']*3,[s,k0,top])
        pg.keyboard.press('Escape');pg.wait_for_timeout(700);s=pg.evaluate(S);tx=fr.evaluate("document.body.innerText.length");ck('F: pause',gone(s) and tx>0,s);pg.screenshot(path='/tmp/hub_pause.png')
        fr.evaluate("parent.postMessage({rlm:'exit'},'*')");pg.wait_for_timeout(1500);s=pg.evaluate(S);ck('G: the match is left: its frame is gone, the archive stays away',not s['fr'] and not s['dz'] and gone(s),s)
        pg.evaluate("closeArena&&closeArena()");pg.evaluate("()=>{const o=document.getElementById('oph');o&&o.remove()}");pg.wait_for_selector('#pcmHQ',timeout=20000);pg.wait_for_timeout(1200);s=pg.evaluate(S);ck('H: the main menu, no folder opened by itself',s['hq'] and gone(s) and not s['dz'],s)
        op();pg.wait_for_timeout(2800);s=pg.evaluate(S);ck('I, J: opened by hand it works again: folder, belt, scrolling, another person',not s['off'] and s['dz'] and s['bar'] and s['of']!='hidden' and moves(pg),s);pg.evaluate("document.querySelectorAll('#track .thumb')[8].click()");pg.wait_for_timeout(900);s2=pg.evaluate(S);ck('a click on the belt opens the next folder',s2['cur']!=s['cur'] and s2['dz'],[s['cur'],s2['cur']])
        tb=pg.evaluate("()=>{const B=[...document.querySelectorAll('.dz-tabs button')];B[1].click();return document.querySelector('.dz-p[data-on]')?.dataset.kind}");ck('its pages turn',tb=='bio',tb)
    ck('no page errors',not pg.er,pg.er[:3]);pg.close()
    for name,js,sel in (('ARENA FPS',"PCM.openArena();0",'#pcmAF'),('BRAWL',"PCM.launcher.launch('brawl','hub');0",'#arena:not([hidden])'),('campaign',"PCM.launcher.launch('campaign','story');0",'#arena:not([hidden])')):
        pg=go();pg.evaluate("document.querySelector('.hq-n[data-k=operators]').click()");pg.wait_for_timeout(700);pg.evaluate("ARC.go('file',{n:PEOPLE[1].name,k:'id'})");pg.wait_for_timeout(700);pg.evaluate("PCM.hq.show()");pg.wait_for_timeout(700);pg.evaluate(js);pg.wait_for_selector(sel);pg.wait_for_timeout(1500);s=pg.evaluate(S);ck(name+' straight from the menu: the archive is gone',gone(s) and not s['dz'] and not moves(pg) and not pg.er,[s,pg.er[:2]]);pg.close()
    # a phone
    c=b.new_context(viewport={'width':390,'height':780},has_touch=True,is_mobile=True);pg=c.new_page();pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9')");pg.goto(U+'/index.html?v=hl');pg.wait_for_selector('#pcmHQ.ui');s0=pg.evaluate(S);op();s=pg.evaluate(S);ck('phone: gone under the menu, there when opened',gone(s0) and s['dz'] and s['app'],[s0,s]);b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
