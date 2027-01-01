"""The lifts of SKYLINE on the page, on a phone with a finger and with the key on a computer: what the screen says, calling, choosing, riding, cutting the power, the pictures. arena_cabs_test.py [http://localhost:8797]"""
import sys,json
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8797')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else str(x)[:700],flush=True)
A="PCM.arenafps._state().G.A"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def go(w,h,t):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=t,is_mobile=t,service_workers='block');pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.set_default_timeout(120000);pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9');Element.prototype.requestPointerLock=()=>Promise.resolve();localStorage.setItem('pcmArena',JSON.stringify({opt:{mode:'tdm',map:'skyline',q:'low',bots:3,intro:0,ev:0,full:0}}))")
        pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached');pg.evaluate("document.querySelector('[data-a=go]').click()");pg.wait_for_function("()=>{const s=PCM.arenafps._state();return s.G&&s.G.A&&s.G.A.M.cab&&document.getElementById('pcmAF').dataset.play==='1'}");pg.evaluate("()=>{const M=%s.M;M.cd=0;M.edgeStep=null;setInterval(()=>{M.P.forEach(b=>{if(b.i){b.dead=99;b.hp=0}});M.P[0].hp=150;M.P[0].dead=0},60)}"%A);pg.wait_for_timeout(600);pg.cdp=c.new_cdp_session(pg);return pg
    put=lambda pg,x,y,z,yaw:(pg.evaluate("([x,y,z,a])=>{const m=%s.me;Object.assign(m,{x,y,z,vx:0,vy:0,vz:0,yaw:a,pitch:0,on:true})}"%A,[x,y,z,yaw]),pg.wait_for_timeout(1300))
    st=lambda pg:pg.evaluate("()=>{const A=%s,q=A.M.cab.L[0],u=document.querySelector('.af-tc .us');return {ph:q.ph,fl:q.fl,y:q.y,sel:q.sel,off:q.off,me:A.me.y,say:document.querySelector('.af-ps').innerText,us:u&&!u.classList.contains('no')?u.innerText.trim():''}}"%A)
    pg=go(844,390,True)
    def press(ms):
        q=pg.evaluate("()=>{const r=document.querySelector('.af-tc .us').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}");pg.cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':q[0],'y':q[1],'id':1}]});pg.wait_for_timeout(ms);pg.cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});pg.wait_for_timeout(200)
    put(pg,-28.5,3.35,-17.2,-1.57);r=st(pg);ck('phone: before the doors of another floor the button says call',r['us']=='เรียก' and 'เรียกลิฟต์' in r['say'],r)
    press(20);r=st(pg);ck('a very short touch calls it',r['ph']!='idle' or 1 in pg.evaluate("%s.M.cab.L[0].q"%A),r)
    pg.wait_for_function("()=>{const q=%s.M.cab.L[0];return q.ph==='idle'&&q.fl===1}"%A);put(pg,-28.5,3.35,-19.6,1.57);r=st(pg);ck('inside the button says choose a floor',r['us']=='เลือกชั้น' and 'เลือกชั้น' in r['say'],r)
    press(160);a=st(pg);press(160);c=st(pg);ck('each touch takes the next floor, and the screen says which',a['sel']==2 and c['sel']==3 and 'ไปชั้น 3' in c['say'],(a,c))
    pg.wait_for_function("()=>{const q=%s.M.cab.L[0];return q.ph==='move'&&q.y>5}"%A);r=st(pg);ck('on the way: he rides, the screen says where to, there is nothing to press',abs(r['me']-r['y'])<.1 and 'ไปชั้น 3' in r['say'] and not r['us'],r);pg.screenshot(path='/tmp/cab1.jpg',type='jpeg',quality=70)
    pg.wait_for_function("()=>{const q=%s.M.cab.L[0];return q.ph==='idle'&&q.fl===3}"%A);r=st(pg);ck('he is on the third floor',abs(r['me']-9.92)<.05,r);pg.screenshot(path='/tmp/cab2.jpg',type='jpeg',quality=70)
    put(pg,-34.8,.05,-15.9,3.14);r=st(pg);ck('at the cabinet: hold',r['us']=='ค้างไว้' and 'ตัดระบบลิฟต์' in r['say'],r);press(1200);r=st(pg);ck('letting go early does nothing',not r['off'],r);q=pg.evaluate("()=>{const r=document.querySelector('.af-tc .us').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}");pg.cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':q[0],'y':q[1],'id':1}]})
    try: pg.wait_for_function("()=>%s.M.cab.L[0].off>0"%A,timeout=25000)
    except Exception: pass
    pg.cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});pg.wait_for_timeout(200);r=st(pg);ck('held long enough: the power is off, and he can restore it',r['off']>0 and 'เปิดระบบลิฟต์คืน' in r['say'],r);put(pg,-28.5,9.95,-17.2,-1.57);r=st(pg);ck('before the doors the screen says it is off and to take the stairs',r['say'].startswith('ลิฟต์ปิดอยู่') and not r['us'],r);ck('no error on the phone',not pg.er,pg.er[:3]);pg.context.close()
    pg=go(1200,700,False);put(pg,-28.5,.05,-19.6,1.57);r=st(pg);ck('computer: the key is named',r['say'].startswith('E') and 'เลือกชั้น' in r['say'],r);pg.keyboard.press('KeyE',delay=120);pg.wait_for_timeout(200);r=st(pg);ck('the key chooses',r['sel']==1,r);pg.wait_for_function("()=>{const q=%s.M.cab.L[0];return q.ph==='idle'&&q.fl===1}"%A);ck('and it goes there',abs(st(pg)['me']-3.32)<.05,st(pg));ck('no error on the computer',not pg.er,pg.er[:3]);b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
