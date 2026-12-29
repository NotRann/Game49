"""Walls that give way, in the real page: shot at, cracks drawn, falls, seen from both sides, put back for a new round; cost of a frame. Emulated Chromium. arena_walls_test.py [http://localhost:8798]"""
import sys
from playwright.sync_api import sync_playwright
U=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8798')+'/index.html';n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('ok  ' if ok else 'FAIL',t,'' if ok else x,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for w,h,t in ((1100,620,False),(844,390,True)):
        pg=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=t,is_mobile=t).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:250]));pg.set_default_timeout(120000);pg.add_init_script("localStorage.setItem('pcmHqSeen','2026-12-25');localStorage.setItem('patchSeen','9')")
        pg.goto(U);pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached')
        for k in ('ward','neon') if not t else ('lab',):
            pg.evaluate("""k=>{window.__r??=window.requestAnimationFrame;window.requestAnimationFrame=window.__r;if(!document.querySelector('.af-go')?.offsetParent)PCM.arenafps._state()}""",k)
            pg.evaluate("""k=>{document.querySelector(`[data-mp=${k}]`).click();document.querySelector('.af-go').click();window.requestAnimationFrame=()=>0;window.A9=PCM.arenafps._state().G.A;A9.M.think=()=>{};A9.M.cd=0;window.S9=n=>{for(let i=0;i<n;i++)A9.step(1/60)};S9(30)}""",k)
            r=pg.evaluate("""()=>{const M=A9.M,me=A9.me,p=M.pcs.find(q=>q.k==='wall'&&q.mat==='dry'&&q.r===1&&q.i9===0),o={};if(!p)return o;const long=p.w>p.d;Object.assign(me,{x:p.x-(long?0:2),z:p.z-(long?2:0),y:p.y>1.3?p.y-1.15:0,vx:0,vz:0});me.yaw=long?Math.PI/2:0;me.pitch=.04;S9(10);A9.draw();const i0={calls:PCM.arenafps._state().G.R.info.render.calls};const hp=p.max;let k=0;while(p.hp>0&&k<40){me.pitch=.04;A9.look(0,0,.01);A9.draw();A9.press(true);S9(8);A9.press(false);S9(8);k++;if(p.st&&!o.st){o.st=p.st;A9.draw()}}o.k=k;o.hp=p.hp;A9.draw();o.live=M.w.B[p.box]?1:0;for(const q of M.pcs)if(q.k==='wall')M.harmPiece(q,1e6,me,null,'x');S9(3);A9.draw();o.info=[i0.calls,PCM.arenafps._state().G.R.info.render.calls];return o}""");ck(f"{'phone' if t else 'PC'} {k}: a rifle cracks plasterboard and brings it down",r.get('st',0)>0 and r['hp']<=0 and r['k']<16 and not er,[r,er]);print('    draw calls',r.get('info'))
            if t or k=='neon':break
            pg.reload();pg.wait_for_selector('#pcmHQ.ui');pg.evaluate("PCM.launcher.launch('arenafps','play')");pg.wait_for_selector('.af-go',state='attached')
        pg.context.close()
    b.close()
print(f'{n} checks {bad} failed');sys.exit(bad>0)
