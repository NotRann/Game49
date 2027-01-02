"""Firing range: a way out on a computer, stations to refill and to open the Gunsmith; an empty magazine changes as quickly with one press as with two; no brass in energy weapons."""
import sys,os
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797');n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else x)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w,h,m=False):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=m,is_mobile=m,service_workers='block');pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:300]));pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')");pg.goto(U+'/index.html?v=rs');pg.wait_for_selector('#pcmHQ.ui',timeout=30000);pg.evaluate('async()=>{if(window.PCM&&PCM.late)await PCM.late.ready}');pg.wait_for_timeout(600);pg.evaluate("document.querySelector('[data-x=range]').click();0");wait(pg);return pg
    def wait(pg):
        pg.wait_for_function("()=>window.PCM&&PCM.range&&PCM.range._state&&PCM.range._state().G&&document.querySelector('#pcmPG .pg-ms')",timeout=90000);pg.wait_for_timeout(1500)
    A="PCM.range._state().G.A"
    pg=go(1280,720)
    AT="([x,z,y])=>{const A="+A+";Object.assign(A.me,{x,z,y:0,yaw:y,pitch:-.12,vx:0,vz:0});A.look(0,0);for(let i=0;i<10;i++)A.step(1/60)}"
    pg.evaluate(AT,[-69.9,4.4,3.1416]);pg.wait_for_timeout(300);r=[pg.inner_text('.pg-pk'),pg.evaluate(A+".fac.station().k")]
    pg.evaluate("()=>{const A="+A+";A.economy(true);A.trigger(true);for(let i=0;i<50;i++)A.step(1/60);A.trigger(false);A.me.gear.l.n=0}");n0=pg.evaluate(A+".bag().n");pg.screenshot(path='/tmp/st_refill.png');pg.keyboard.press('KeyF' if 'F' in r[0].split('·')[0] else r[0].split('·')[0].replace('กด','').strip().replace('E','KeyE'));pg.wait_for_timeout(300)
    r2=pg.evaluate("()=>{const A="+A+";return [A.bag().n,A.bag().cap,A.me.gear.l.n]}");ck('refill station: a prompt in front of it, one press fills the gun and the grenades',r[1]=='refill' and 'เติม' in r[0] and n0<r2[1] and r2[0]>=r2[1] and r2[2]>0,(r,n0,r2))
    pg.evaluate(AT,[-60,4.4,0]);pg.wait_for_timeout(200);ck('away from it there is no prompt',pg.evaluate(A+".fac.station()")is None)
    pg.evaluate(AT,[-69.8,-4.4,3.1416]);pg.wait_for_timeout(300);t=pg.inner_text('.pg-pk');pg.screenshot(path='/tmp/st_gs.png')
    pg.keyboard.press('Escape');pg.wait_for_timeout(400);v=pg.evaluate("[...document.querySelectorAll('.pg-ex button')].map(e=>[e.dataset.a,e.getClientRects().length>0])");pg.screenshot(path='/tmp/st_pan.png');ck('Escape opens the panel; it has back, refill, Gunsmith and exit at the bottom',v==[['play',True],['refill',True],['gs',True],['exit',True]],v)
    g0=pg.evaluate(A+".me.gun");pg.click('.pg-ex [data-a=gs]');pg.wait_for_function("()=>document.querySelector('#pcmArs[data-m=gs]')&&!document.getElementById('pcmPG')",timeout=60000);pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/st_gsopen.png');pg.evaluate("[...document.querySelectorAll('#pcmArs .ars-bk')].find(e=>e.getClientRects().length).click()");wait(pg);ck('the workbench opens the Gunsmith with the gun in the hands, closing it comes back to the range with the same gun','GUNSMITH' in t and pg.evaluate(A+".me.gun")==g0,(t,g0))
    r=pg.evaluate("""()=>{const A="""+A+""",o={};const S=n=>{for(let i=0;i<n;i++)A.step(1/60)},t=(two,empty)=>{A.range.ammo();S(30);A.range.setAmmo(empty?0:9);S(5);A.reload();if(two){S(8);A.reload(0,1)}let k=0;S(1);while(A.range.busy()&&k<600){S(1);k++}return k+(two?9:1)};S(60);o.e1=t(0,1);o.e2=t(1,1);o.p1=t(0,0);o.p2=t(1,0);return o}""");ck('empty magazine: one press or two take the same time; with rounds left two are still quicker',abs(r['e1']-r['e2'])<=2 and r['p2']<r['p1'],r)
    r=pg.evaluate("""()=>{const A="""+A+""",o={};for(const id of ['ar|Ionfall C11','smg|Stormcell V','hg|Lantern E2','sn|MORS','ar|Hornbill KR6','ar|Colt M4A1']){A.range.set(0,GSM.fire(id,{}));A.range.show(0);for(let i=0;i<30;i++)A.range.step(1/60);let br=0;A.range.scene().traverse(m=>{if(m.isMesh&&m.userData.part==='round'&&m.material.name==='brs'){let p=m,v=true;while(p){if(!p.visible)v=false;p=p.parent}if(v)br++}});o[id]=br}return o}""");ck('no brass in energy, magnetic and caseless weapons, brass in an ordinary rifle',all(r[k]==0 for k in r if 'M4A1' not in k) and r['ar|Colt M4A1']>0,r)
    pg.keyboard.press('Escape');pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#pcmPG').dataset.p==='1'||document.querySelector('.pg-top [data-a=menu]').click()");pg.wait_for_timeout(200);pg.click('.pg-ex [data-a=exit]');pg.wait_for_timeout(900);ck('exit leads back to the main menu',pg.evaluate("!document.getElementById('pcmPG')&&PCM.hq.state().visible"));ck('no errors',not pg.er,pg.er)
    pg=go(844,390,True);pg.evaluate("document.querySelector('.pg-top [data-a=menu]').click()");pg.wait_for_timeout(400);v=pg.evaluate("(()=>{const e=document.querySelector('.pg-ex [data-a=exit]').getBoundingClientRect();return [e.bottom,innerHeight,e.height]})()");pg.screenshot(path='/tmp/st_m.png');ck('phone: the exit is on the screen',v[0]<=v[1] and v[2]>=40,v)
print(f'{n} checks {bad} failed');sys.exit(bad>0)
