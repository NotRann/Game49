"""CAREER: opened from the level in the corner and from the menu, numbers are those of their owners, nothing is made up, the soldier is given back, and the way home. Emulated Chromium. career_test.py [http://localhost:8798] [-p DIR]"""
import sys,json
from playwright.sync_api import sync_playwright
U=next((a for a in sys.argv[1:] if a.startswith('http')),'http://localhost:8798');PIC=sys.argv[sys.argv.index('-p')+1] if '-p' in sys.argv else '';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:700],flush=True)
SAVE={'v':1,'n':12,'w':7,'k':180,'d':60,'hs':21,'best':{},'ca':{'since':2,'a':31,'t':4380,'dr':1,'sh':1000,'ht':312,'dmg':21000,'best':34},'hist':[{'t':1767000000000,'m':'district','o':'tdm','r':1,'k':20,'d':6,'a':3,'s':2450,'pk':'','du':412,'g':'ar|AK-47'},{'t':1766990000000,'m':'yard','o':'ffa','r':-1,'k':9,'d':14,'a':0,'s':900,'du':300,'g':'smg|MP5'}],'opt':{}}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w=1280,h=720,touch=False,save=SAVE,stage=False):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch);pg=c.new_page();pg.set_default_timeout(90000);pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]))
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9');"+("window.CAREER_STAGE=1;" if stage else '')+("localStorage.getItem('pcmArena')||localStorage.setItem('pcmArena',%s)"%json.dumps(json.dumps(save)) if save else ''));pg.goto(U+'/index.html?v=ca');pg.evaluate("void(window.PCM&&PCM.late&&PCM.late.ready)");pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_function('window.PROF');pg.wait_for_timeout(500);return pg
    def op(pg): pg.click('#hqProf');pg.wait_for_selector('#pcmCR.on');pg.wait_for_function("document.querySelectorAll('#pcmCR .cr-m').length>0||document.querySelector('#pcmCR').textContent.includes('ยังไม่มี')")
    pg=go(stage=bool(PIC));t=pg.inner_text('#hqProf');L=pg.evaluate("PROF.read().L");ck('the corner shows the level of the player',f'Lv {L}' in t,t)
    before=pg.evaluate("JSON.stringify(Object.entries(localStorage).sort())");op(pg);PIC and (pg.wait_for_function("document.querySelector('.cr-st canvas')",timeout=60000),pg.wait_for_timeout(6000));pg.wait_for_timeout(900)
    if PIC: pg.screenshot(path=PIC+'/ca_desk.png')
    t=pg.inner_text('#pcmCR');P=pg.evaluate("PROF.read()");O=pg.evaluate("OPS.rankOf(OPS.state().xp||0)");A=pg.evaluate("(()=>{const L=(0,eval)('achState')();return[L.filter(a=>a.ok).length,L.length]})()")
    ck('level, title, rank and achievements are those of their owners',str(P['L']) in t and P['title'] in t and str(O['r']) in t and f'{A[0]}/{A[1]}' in t,(P['title'],O,A));ck('matches of the arena: 180 out, 60 lost, 3.00, 58 %',all(q in t for q in('180','60','3.00','58%')),t[:500]);ck('it says that nothing of this is online',"ยังไม่ออนไลน์" in t and 'เจอบอท' in t)
    ck('the last two matches with the names of their places',pg.evaluate("document.querySelectorAll('#pcmCR .cr-m').length")==2 and '20/6/3' in t,t[-600:])
    pg.click("#pcmCR .cr-tb [data-tb='s']");t=pg.inner_text('#pcmCR .cr-b');ck('statistics: accuracy 31 %, 1 hour 13 minutes, and from when they are counted','31%' in t and '1 ชม. 13 นาที' in t and '10 แมตช์' in t and 'ยังไม่มีอันดับเพื่อน' in t,t[:700])
    if PIC: pg.screenshot(path=PIC+'/ca_stat.png')
    pg.click("#pcmCR .cr-tb [data-tb='a']");k=pg.evaluate("document.querySelectorAll('#pcmCR .cr-i').length");ck('all achievements and badges',k>=A[1],k)
    pg.click("#pcmCR .cr-tb [data-tb='c']");ck('titles can be chosen, and the card knows',pg.evaluate("(()=>{const b=[...document.querySelectorAll('#pcmCR [data-ti]')];b[0].click();return PROF.read().title===b[0].dataset.ti})()"))
    if PIC: pg.screenshot(path=PIC+'/ca_cus.png')
    pg.keyboard.press('Escape');pg.wait_for_timeout(500);s=pg.evaluate("[!!document.querySelector('#pcmCR'),document.querySelectorAll('canvas').length,!!document.querySelector('#pcmHQ')]");ck('Escape: back in the menu, page and soldier are gone',s[0] is False and s[2],s)
    after=pg.evaluate("JSON.stringify(Object.entries(localStorage).filter(([k])=>!['profile','g49_shared'].includes(k)).sort())");ck('looking changes nothing that is saved',json.loads(after)==[q for q in json.loads(before) if q[0] not in('profile','g49_shared')],[q for q in json.loads(after) if q not in json.loads(before)])
    pg.click(".hq-sec2 [data-x='career']");pg.wait_for_selector('#pcmCR.on');pg.go_back();pg.wait_for_timeout(700);ck('from the menu too; the back button of the browser closes it',pg.evaluate("!document.querySelector('#pcmCR')&&!!document.querySelector('#pcmHQ')"))
    op(pg);pg.click("#pcmCR [data-go='pass']");pg.wait_for_timeout(1800);ck('to the season: this page is gone',pg.evaluate("!document.querySelector('#pcmCR')&&!!document.querySelector('#g49bp')"));ck('no errors',not pg.er,pg.er);pg.context.close()
    pg=go(save=None);op(pg);t=pg.inner_text('#pcmCR');ck('nobody has played yet: nothing is invented','จบหนึ่งแมตช์' in t and 'ยังไม่มี' in t,t[:400]);ck('no errors',not pg.er,pg.er);pg.context.close()
    for w,h in((390,844),(844,390),(1920,1080),(1024,768)):
        pg=go(w,h,w<900 or h<500);op(pg);pg.wait_for_timeout(500);r=pg.evaluate("(()=>{const R=document.querySelector('#pcmCR'),o=[];for(const e of R.querySelectorAll('.cr-b *,.cr-h *')){const c=e.getBoundingClientRect();if(c.width&&c.right>innerWidth+1&&!e.closest('.cr-tb'))o.push(e.className||e.tagName)}return{o,w:Math.max(...[...R.querySelectorAll('.cr-b,.cr-h')].map(e=>e.getBoundingClientRect().right)),s:Math.min(...[...R.querySelectorAll('small,.cr-sm,em')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}})()");ck(f'{w}x{h}: nothing runs off the side, no text under 13',not r['o'] and r['w']<=w and r['s']>=13,r)
        if PIC: pg.screenshot(path=f'{PIC}/ca_{w}.png')
        pg.context.close()
    b.close()
print(n,'checks',bad,'failed')
