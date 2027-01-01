"""Looking at the gun in a match, on a computer and on a phone: the key (tap, tap again, hold), the buttons that are only there meanwhile, the empty gun, breaking off by firing, reloading, running and changing; nothing left on the screen or on the gun. arena_inspect_test.py"""
import sys,json
from playwright.sync_api import sync_playwright
n=bad=0;A="PCM.arenafps._state().G.A"
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:700],flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for phone in(False,True):
        T='phone: ' if phone else 'computer: ';c=b.new_context(viewport={'width':844,'height':390} if phone else {'width':1100,'height':620},has_touch=phone,is_mobile=phone,service_workers='block');pg=c.new_page();pg.set_default_timeout(150000);er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:m.type in('error','warning') and ('inspection' in m.text or 'THREE' in m.text and 'KHR_parallel' not in m.text) and er.append(m.text[:300]));pg.route(lambda u:'localhost' not in u,lambda r:r.abort())
        pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9');Element.prototype.requestPointerLock=()=>Promise.resolve();localStorage.setItem('pcmArena',JSON.stringify({opt:{mode:'tdm',map:'yard',q:'low',bots:1,ev:0,full:0}}))")
        pg.goto('http://localhost:8797/index.html');pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("document.querySelector('[data-a=go]').click()");pg.wait_for_function("()=>PCM.arenafps._state().G&&%s.M"%A);pg.wait_for_timeout(1200)
        pg.evaluate("()=>{const A=%s;A.M.cd=0;setInterval(()=>{const G=PCM.arenafps._state().G;if(!G)return;G.A.M.P.forEach(b=>{if(b.i){b.dead=99;b.hp=0;b.y=-50}});G.A.me.hp=150;G.A.me.dead=0},40)}"%A);pg.wait_for_timeout(900)
        S=lambda:pg.evaluate("()=>{const A=%s,r=A.range,s=r.state(),d=r.showcase.dump(r._gun()),b=document.querySelector('.in9'),t=document.querySelector('.in9t');return {st:s.st,k:r.kind,ammo:s.ammo,id:s.id,shots:s.shots,on:d?d.on:0,worn:d?d.worn:0,bar:b.classList.contains('on')?b.innerText:'',tag:t.classList.contains('on')?t.innerText:'',insp:document.getElementById('pcmAF').dataset.insp,L:A.looks()}}"%A)
        def wait(f,ms=9000):
            for _ in range(ms//150):
                r=S()
                if f(r):return r
                pg.wait_for_timeout(150)
            return r
        if phone:
            go=lambda k:(pg.locator(f'.in9 button[data-i="{k}"]').dispatch_event('pointerdown'));pg.evaluate("()=>%s.inspect()"%A);r=wait(lambda r:r['st']=='inspect' and r['bar']);ck(T+'the button in the menu: the look begins, and the others can be chosen',r['k']==0 and 'ผ่ากลไก' in r['bar'] and 'แยกชิ้นส่วน' in r['bar'],r);h=pg.evaluate("()=>[...document.querySelectorAll('.in9 button')].map(b=>b.getBoundingClientRect()).every(r=>r.height>=44&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight)");ck(T+'buttons large enough and on the screen',h);bb=pg.locator('.in9 button[data-i="5"]').bounding_box();pg.touchscreen.tap(bb['x']+bb['width']/2,bb['y']+bb['height']/2)
        else:
            pg.keyboard.press('i');r=wait(lambda r:r['st']=='inspect' and r['bar']);ck(T+'a tap on the key: the whole gun',r['k']==0 and r['bar'],r);pg.keyboard.press('i');r=wait(lambda r:r['k']==5);ck(T+'again: the gun cut open',r['k']==5,r);pg.evaluate("()=>%s.range.stop()"%A);pg.wait_for_timeout(600);pg.keyboard.down('i');pg.wait_for_timeout(700);pg.keyboard.up('i')
        r=wait(lambda r:r['k']==5 and r['worn'] and r['tag'],12000);ck(T+'the gun is cut open, and a piece is named',r['k']==5 and r['worn']==1 and r['tag'] and r['insp']=='2',r);pg.screenshot(path=f'/tmp/k{int(phone)}a.jpg',type='jpeg',quality=78)
        if phone:bb=pg.locator('.in9 button[data-i="6"]').bounding_box();pg.touchscreen.tap(bb['x']+bb['width']/2,bb['y']+bb['height']/2)
        else:pg.keyboard.down('i');pg.wait_for_timeout(600);pg.keyboard.up('i')
        r=wait(lambda r:r['k']==6 and r['tag'],12000);ck(T+'the gun in pieces',r['k']==6 and r['on']==1 and r['tag'],r);pg.screenshot(path=f'/tmp/k{int(phone)}b.jpg',type='jpeg',quality=78);a0=r['ammo']
        pg.evaluate("()=>{const A=%s;A.trigger?A.trigger(true):A.range.trigger(true);setTimeout(()=>{A.trigger?A.trigger(false):A.range.trigger(false)},900)}"%A);r=wait(lambda r:r['st']!='inspect' and not r['on'],3000);ck(T+'firing breaks it off: whole again, nothing left on the screen',not r['on'] and not r['worn'] and not r['bar'] and not r['tag'] and r['insp']=='',r);pg.wait_for_timeout(1400);r=S();ck(T+'and the gun fires',r['ammo']<a0,(a0,r))
        pg.evaluate("()=>{const A=%s;A.inspect(5)}"%A);wait(lambda r:r['worn'],6000);pg.evaluate("()=>%s.reload()"%A);r=wait(lambda r:r['st']=='reload' and not r['on'],1500);ck(T+'reloading breaks it off',r['st']=='reload' and not r['on'],r);ck(T+'no look at the gun during a reload',pg.evaluate("()=>{const A=%s;A.inspect();A.inspect(5);return A.range.state().st}"%A)=='reload');r=wait(lambda r:r['st']=='idle',9000)
        pg.evaluate("()=>{const A=%s;A.range.setAmmo(0);A.inspect()}"%A);r=wait(lambda r:r['st']=='inspect' and r['bar'],3000);ck(T+'an empty gun is looked at as an empty gun',r['k']==4 and r['ammo']==0 and 'ปืนว่าง' in r['bar'],r);pg.wait_for_timeout(1500);r=S();ck(T+'nothing is loaded by it',r['ammo']==0,r);pg.evaluate("()=>%s.range.stop()"%A);pg.wait_for_timeout(500)
        r=pg.evaluate("()=>{const A=%s;A.me.slide=.5;const a=A.inspect(5);A.me.slide=0;return a}"%A);ck(T+'not in a slide',r is False,r);ck(T+'no error on the page',not er,er[:3]);c.close()
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
