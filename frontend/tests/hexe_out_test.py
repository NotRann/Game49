"""he.exe stays inside its own game: ten minutes on the other pages, for every state of the story, change no photo, name, title and put nothing over the page. The story still opens. hexe_out_test.py [http://localhost:8798]"""
import sys,json
from playwright.sync_api import sync_playwright
U=next((a for a in sys.argv[1:] if a.startswith('http')),'http://localhost:8798')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else x,flush=True)
WATCH="""()=>{window.HX9=[];const ph=e=>e.tagName==='CANVAS'||/^(hd-|p2-|hz|eye-o|p2t|hd51)/.test(String(e.className||''))||/^(p2red|p2a)/.test(e.id||'');new MutationObserver(L=>{for(const m of L){if(m.type==='childList')for(const e of m.addedNodes)if(e.nodeType===1&&ph(e)&&!e.closest('#pcmHQ'))HX9.push(['add',e.tagName,String(e.className),e.id]);if(m.type==='attributes'&&m.target.tagName==='IMG'&&m.attributeName==='src'&&(m.target.getAttribute('src')||'').startsWith('data:image/png'))HX9.push(['img',m.target.alt])}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});window.T9=document.title;0}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for nm,ls in (('never played',{}),('in the middle',{'hxProg':{'n':4}}),('Part 1 done, #51 won',{'hxProg':{'n':6,'n6':1}}),('Part 2 under way',{'hxProg':{'n':6,'n6':1},'p2':{'act':1},'p2Play':1})):
        c=b.new_context(viewport={'width':1280,'height':720},service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.clock.install();pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-27');localStorage.setItem('patchSeen','9');"+''.join(f"if(!localStorage.getItem({json.dumps(k)}))localStorage.setItem({json.dumps(k)},{json.dumps(json.dumps(v))});" for k,v in ls.items()));pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.clock.run_for(3000);pg.evaluate(WATCH)
        pg.evaluate("()=>{const h=document.getElementById('pcmHQ');h&&(h.style.display='none');const s=document.getElementById('start');s&&s.click()}")
        for i in range(40): pg.clock.fast_forward(15000);pg.clock.run_for(120);pg.mouse.move(300+i*9,300);pg.mouse.wheel(0,700 if i%2 else -700)
        r=pg.evaluate("[HX9.slice(0,5),document.title===T9,typeof hdGT,hxInvLv(),p2Act(),document.body.className]");ck(f'{nm}: ten minutes, nothing on the page is touched',not r[0] and r[1] and r[2]=='undefined' and r[3]==0 and r[4]==0 and 'hd-' not in r[5],r)
        pg.evaluate("()=>{hxOpen()}");pg.clock.run_for(1500);ck(f'{nm}: the story itself still opens',pg.evaluate("!!document.querySelector('.hx canvas')"));ck(f'{nm}: no errors',not [e for e in er if 'textContent' not in e],er[:3]);c.close()
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
