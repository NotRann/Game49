"""The game in English: the switch, no page errors, no half-translated phrases, coverage of the main screens, Thai untouched when it is off. Emulated Chromium. lang_test.py [http://localhost:8798]"""
import sys,re,os
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797');n=bad=0
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'arena_fps_test.py')).read().split('\n')
exec([l for l in src if l.startswith('INIT=')][0]);exec([l for l in src if l.startswith('STEP=')][0])
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:700],flush=True)
JS="""q=>{const o=[],r=document.querySelector(q);let all=0;const w=document.createTreeWalker(r,4);let n;while(n=w.nextNode()){const p=n.parentNode;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.tagName)||p.closest('[data-i18n=off]')||!p.getClientRects().length||!n.nodeValue.trim())continue;all++;if(/[ก-๙]/.test(n.nodeValue))o.push(n.nodeValue.trim())}return[all,o]}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(lang,w=1280,h=800,t=False,extra=''):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.set_default_timeout(60000);pg.add_init_script(INIT+(f";if(!localStorage.pcmLang)localStorage.setItem('pcmLang','{lang}');" if lang else '')+extra);pg.goto(U+'/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(700);return pg
    pg=go('');r=pg.evaluate("[PCM_LANG.get(),PCM_LANG.size(),!!document.querySelector('script[src*=\"lang/en\"]'),document.documentElement.lang]");t=pg.evaluate(JS,'#pcmHQ');ck('Thai is the default: no dictionary is loaded and nothing is changed',r==['th',0,False,'th'] and len(t[1])>8,r)
    pg.click('#hqLang');pg.wait_for_function("window.PCM_LANG&&PCM_LANG.get()==='en'");pg.wait_for_selector('#pcmHQ.ui');pg.wait_for_timeout(900);t=pg.evaluate(JS,'#pcmHQ');ck('the button on the main menu turns it to English and is remembered',t[1]==[] and pg.evaluate("localStorage.pcmLang")=='en',t)
    pg.evaluate("G49S.open()");pg.wait_for_timeout(600);L=pg.evaluate("[...document.querySelectorAll('#set49 *,[id*=set] *')].length");txt=pg.evaluate("document.body.innerText");ck('settings are in English',all(x in txt.lower() for x in['music volume','button sounds','theme']),L)
    ck('no errors',not pg.er,pg.er)
    r=pg.evaluate("""()=>{const T=PCM_LANG.t;return[T('เกิดใหม่ใน 2.6'),T('4 แม็ก · 120 นัด'),T('ชื่อคนไทย อะไรสักอย่างที่ไม่มีในพจนานุกรม'),T('ยิงไม่ได้เลยนะครับ'),T('plain 12'),T('ถึง 30 ม. 45')]}""");ck('numbers keep their places; an unknown phrase stays Thai as a whole',r[0]=='Respawn in 2.6' and '4 mags' in r[1] and '120 rounds' in r[1] and not re.search('[A-Za-z]',r[2]+r[3]) and r[4]=='plain 12' and '30' in r[5] and '45' in r[5],r)
    pg.close();pg=go('en');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("document.querySelectorAll('#pcmAF details').forEach(e=>e.open=true)");pg.wait_for_timeout(500);t=pg.evaluate(JS,'#pcmAF');names=[x for x in t[1] if 'Weapon loadout' not in x];ck('ARENA FPS menu, rules, rewards, keys: only the name of the character stays Thai',names==[],[t[0],names[:9]])
    T9=[]
    for q in ("document.querySelector('.af-nav [data-tb9=lo]').click()","document.querySelector('.af-lo [data-lx=kd]').click()","document.querySelector('.af-lo [data-ls=ta]').click();document.querySelector('.af-lo [data-lx=pick]').click()","document.querySelector('.af-lo [data-lx=back]').click();document.querySelector('.af-lo [data-ls=sk]').click();document.querySelector('.af-lo [data-lx=pick]').click()","document.querySelector('.af-lo [data-lx=back]').click();document.querySelector('.af-lo [data-ls=p]').click();document.querySelector('.af-lo [data-lx=pick]').click()"):
        pg.evaluate(q);pg.wait_for_timeout(400);T9+=pg.evaluate(JS,'.af-lo')[1]
    ck('loadout before a match, all pages',T9==[],T9);pg.evaluate("document.querySelector('.af-lo [data-a=lox]').click();document.querySelector('.af-m [data-a=go]').click()");pg.wait_for_function("PCM.arenafps._state().G");pg.wait_for_timeout(5000);t=pg.evaluate(JS,'.af-hud');ck('HUD during a match',t[1]==[],t);pg.keyboard.press('l');pg.wait_for_timeout(1200);t=pg.evaluate(JS,'.af-lo');ck('loadout page',t[1]==[],t)
    r=pg.evaluate("""()=>{const c=document.createElement('canvas').getContext('2d');c.font='20px sans-serif';const w=c.measureText('ปืนหลัก').width,v=c.measureText('Primary').width;return[w,v]}""");ck('text drawn on a canvas is translated too',r[0]==r[1],r);ck('no errors in a match',not pg.er,pg.er);pg.close()
    pg=go('en',extra=";window.Translator={create:async o=>({translate:async s=>'[mt] '+s.length})};localStorage.setItem('pcmLangAuto','1')");pg.wait_for_timeout(1500);r=pg.evaluate("[PCM_LANG.canAuto(),document.body.textContent.includes('[mt]'),document.querySelectorAll('[data-mt]').length]");ck('with a browser that can translate (a stand-in here) the rest is filled in and marked',r[0] and r[1] and r[2]>0,r);pg.close()
    b.close()
print(n,'checks',bad,'failed');sys.exit(bad>0)
