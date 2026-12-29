"""The sound card decides the rate of the browser's audio: the range, the Arena and the first-person view must open at 44.1, 48 and 96 kHz, with weapon sound, and go on without sound when audio breaks. Emulated Chromium. audio_rate_test.py [http://localhost:8798]"""
import sys
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,str(x)[:500],flush=True)
RATE="(()=>{const X=window.AudioContext;window.__ac=[];window.AudioContext=window.webkitAudioContext=class extends X{constructor(o){super({...(o||{}),sampleRate:%d});__ac.push(this)}};Element.prototype.requestPointerLock=()=>Promise.resolve()})();"
BREAK="(()=>{const X=window.AudioContext;X.prototype.createConvolver=function(){throw new Error('no convolver here')};X.prototype.createBuffer=function(){throw new Error('no buffer here')};Element.prototype.requestPointerLock=()=>Promise.resolve()})();"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
    def go(js):
        c=b.new_context(viewport={'width':900,'height':560},service_workers='block');pg=c.new_page();pg.c9=c;pg.er=[];pg.set_default_timeout(60000);pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.on('console',lambda m:'sound off' in m.text and pg.er.append(m.text[:200]));pg.add_init_script(js+"localStorage.setItem('pcmHqSeen','2026-12-23');localStorage.setItem('patchSeen','9')");pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');return pg
    def rng(pg):
        pg.click('#pcmHQ [data-x=range]');pg.wait_for_function("PCM.range&&PCM.range._G()||document.querySelector('.pg-re')");ok=pg.evaluate("!!PCM.range._G()");return pg.evaluate("(()=>{const A=PCM.range._G().A;for(let i=0;i<30;i++)A.step(1/60);const n=A.bag().n;A.trigger(true);for(let i=0;i<20;i++)A.step(1/60);A.trigger(false);A.reload(0,0);for(let i=0;i<60;i++)A.step(1/60);return n-A.bag().n})()") if ok else pg.inner_text('.pg-ms')
    for r in(44100,48000,96000):
        pg=go(RATE%r);s=rng(pg);q=pg.evaluate("__ac.map(a=>a.sampleRate)");ck(f'{r} Hz: the firing range opens, shoots and reloads, no sound error',isinstance(s,int) and s>0 and not pg.er and r in q,(s,q[:4],pg.er));pg.c9.close()
    pg=go(RATE%48000);pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("document.querySelector('.af-go').click()");pg.wait_for_function("PCM.arenafps._state().G");pg.wait_for_timeout(500);ck('48000 Hz: an Arena match starts',pg.evaluate("PCM.arenafps._state().view")=='play' and not pg.er,pg.er);pg.c9.close()
    pg=go(RATE%48000);pg.evaluate("document.querySelector('.hq-n[data-k=arsenal]').click()");pg.wait_for_function("window.PCM&&PCM.arsenal&&PCM.arsenal._state().gl");pg.wait_for_timeout(500);pg.click('.ars-c [data-k=fp]');pg.wait_for_timeout(1200);ck('48000 Hz: "try firing" in the Arsenal opens',pg.evaluate("!!PCM.arsenal._state().fp") and not pg.er,pg.er);pg.c9.close()
    pg=go(BREAK);s=rng(pg);ck('audio broken altogether: the range still opens and shoots',isinstance(s,int) and s>0,(s,pg.er[:2]));pg.c9.close();b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
