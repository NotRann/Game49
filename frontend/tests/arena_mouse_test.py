"""The mouse of ARENA FPS on a PC: raw reports are asked for, a refusal falls back, the readout works, the picture keeps its size during a turn. Emulated Chromium: whether a hard flick feels whole on a real mouse cannot be told from here."""
import sys
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('ok  ' if ok else 'FAIL',t,'' if ok else x,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for no in (0,1):
        pg=b.new_context(viewport={'width':700,'height':400},service_workers='block').new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.set_default_timeout(120000)
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9');window.PL=[];Element.prototype.requestFullscreen=()=>Promise.reject();Element.prototype.requestPointerLock=function(o){PL.push(o&&o.unadjustedMovement?'raw':'plain');if(%d&&o)return Promise.reject(new DOMException('no','NotSupportedError'));window.LK=this;Object.defineProperty(document,'pointerLockElement',{get:()=>LK,configurable:true});setTimeout(()=>document.dispatchEvent(new Event('pointerlockchange')),0);return Promise.resolve()}"%no)
        pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("PCM.arenafps._state().opt.perf=1;document.querySelector('.af-go').click()");pg.wait_for_function("PCM.arenafps._state().G&&PL.length>0");pg.wait_for_timeout(1500)
        if not no:
            ck('raw reports asked for, once',pg.evaluate("PL")==['raw'],pg.evaluate("PL"))
            r=pg.evaluate("""async()=>{const G=PCM.arenafps._state().G,A=G.A,w=()=>new Promise(r=>requestAnimationFrame(r));A.M.cd=9;A.look(0,0);const y0=A.me.yaw;let t=0,l=y0;for(let i=0;i<6;i++){for(let j=0;j<40;j++)window.dispatchEvent(new MouseEvent('mousemove',{movementX:18,movementY:0}));await w();const d=((A.me.yaw-l+9.4248)%6.2832)-3.1416;t+=d;l=A.me.yaw}await w();const d=((A.me.yaw-l+9.4248)%6.2832)-3.1416;t+=d;return [t,document.querySelector('.af-pf').textContent]}""")
            want=6*40*18*.0022*pg.evaluate("PCM.arenafps._state().opt.sens")
            ck('a flick of 4,320 counts in six pictures arrives whole',abs(r[0]-want)<want*.02,[r,want]);ck('readout: pictures, longest, mouse','FPS' in r[1] and 'ms' in r[1] and 'เมาส์' in r[1] and 'ตรง' in r[1],r)
        else: ck('a browser without raw reports gets the ordinary way',pg.evaluate("PL")==['raw','plain'],pg.evaluate("PL"))
        ck('no errors',not pg.er,pg.er);pg.context.close()
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
