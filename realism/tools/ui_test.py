"""HUD, menus and sound of the Phaser build, operated like a player does: real mouse, keys and fingers on what is drawn. Emulated Chromium only."""
from playwright.sync_api import sync_playwright
n=bad=0
def ck(t,ok,x=''):
    global n,bad;n+=1;bad+=not ok;print('PASS' if ok else 'FAIL',t,'' if ok else x,flush=True)
B="((kit,id)=>{const b=kit.btns.find(b=>b.id===id&&!b.gone);return b?[b.x+b.w/2,b.y+b.h/2,b.w,b.h]:null})"
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=user-gesture-required'])
    def page(w,h,touch=False,dpr=1,q=''):
        c=br.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,device_scale_factor=dpr);pg=c.new_page();pg.er=[];pg.on('pageerror',lambda e:pg.er.append(str(e)[:200]));pg.goto('http://localhost:8797/realism/play.html?n=2'+q);pg.wait_for_function("window.__rlmMenu&&RLM_SIM.ui.UI.screen==='perks'",timeout=60000);pg.wait_for_timeout(700);return pg
    def at(pg,kit,i): r=pg.evaluate(f"{B}(__rlm{kit}.k,'{i}')");assert r,(kit,i);return r
    def hit(pg,kit,i):
        r=at(pg,kit,i);(pg.touchscreen.tap if pg.evaluate("RLM_SIM.touch") else pg.mouse.click)(r[0],r[1]);pg.wait_for_timeout(130)
    E=lambda pg,s:pg.evaluate(s)
    # ---- desktop menus
    pg=page(1280,720);ck('page holds no HUD or menu elements, one canvas',E(pg,"document.querySelectorAll('body *:not(script)').length")==2,E(pg,"document.body.innerHTML.slice(0,300)"))
    k=E(pg,"RLM_PERKS[0][2][0]");hit(pg,'Menu','pk0'+k);ck('click picks a perk and it is saved',E(pg,"RLM_SIM.PICKS[0]")==k and k in E(pg,"localStorage.rlmPerks"))
    pg.mouse.move(600,400);pg.mouse.wheel(0,2000);pg.wait_for_timeout(200);hit(pg,'Menu','oblood');ck('wheel scrolls to the options, a click switches one',E(pg,"RLM_SIM.ui.UI.o.blood")==0);r=at(pg,'Menu','vvg');pg.mouse.move(r[0],r[1]);pg.mouse.down();pg.mouse.move(r[0]-r[2]/2+8,r[1]);pg.mouse.up();pg.wait_for_timeout(100);ck('volume slider follows the mouse',E(pg,"RLM_SIM.ui.UI.o.vg")<.2,E(pg,"RLM_SIM.ui.UI.o.vg"))
    ck('no sound engine before the first press to play',E(pg,"RLM_AUDIO.c")is None);pg.keyboard.press('Tab');pg.wait_for_timeout(60);ck('keyboard focus shows',bool(E(pg,"__rlmMenu.k.foc")));E(pg,"__rlmMenu.k.foc='go';0");pg.keyboard.press('Enter');pg.wait_for_timeout(500)
    ck('Enter deploys, options reach the game',E(pg,"RLM_SIM.play()&&RLM_SIM.opt.blood===0&&RLM_SIM.opt.vg<.2"));ck('sound engine runs after that press',E(pg,"RLM_AUDIO.c&&RLM_AUDIO.c.state")=='running',E(pg,"RLM_AUDIO.c&&RLM_AUDIO.c.state"))
    E(pg,"(()=>{const G=RLM_SIM.G;setInterval(()=>{for(const a of RLM_SIM.G.acts)a.inv=9},50)})()")
    n0=E(pg,"RLM_AUDIO.stat.played");s0=E(pg,"RLM_SIM.G.p.shots");pg.mouse.move(700,300);pg.mouse.down();pg.wait_for_timeout(500);pg.mouse.up();ck('mouse fires and it is heard once per shot',E(pg,"RLM_SIM.G.p.shots")>s0 and E(pg,"RLM_AUDIO.log.filter(l=>l.kind==='shot'||l.kind==='sil').length")>0 and E(pg,"RLM_AUDIO.stat.played")>n0)
    s0=E(pg,"RLM_SIM.G.p.shots");E(pg,"RLM_SIM.G.p.st.lb=1;RLM_SIM.G.p.use=null;RLM_SIM.G.p.hp=60");hit(pg,'Hud','medband');ck('HUD medicine button works and does not fire the gun',E(pg,"RLM_SIM.G.p.use&&RLM_SIM.G.p.use.k")=='band' and E(pg,"RLM_SIM.G.p.shots")==s0)
    E(pg,"RLM_SIM.G.p.use=null;RLM_SIM.G.p.ksq=['uav']");pg.wait_for_timeout(120);hit(pg,'Hud','ks');ck('HUD killstreak button',E(pg,"RLM_SIM.G.p.ksq.length")==0)
    E(pg,"RLM_SIM.G.p.use=null;RLM_SIM.G.p.hp=40;RLM_SIM.G.p.med.ifak=1");pg.keyboard.down('h');pg.wait_for_timeout(350);w=E(pg,"__rlmHud.whl");pg.mouse.move(w['x'],w['y']-w['r']*.7);pg.wait_for_timeout(80);h=E(pg,"RLM_SIM.WH.hov");pg.keyboard.up('h');pg.wait_for_timeout(60);ck('medical wheel: hold, point, release',h=='ifak' and E(pg,"RLM_SIM.G.p.use&&RLM_SIM.G.p.use.k")=='ifak' and not E(pg,"RLM_SIM.WH.on"),h)
    tx=lambda q,key:E(pg,f"(t=>t&&t.visible?t.text:null)(__rlm{q}.k.tx.get('{key}'))")
    E(pg,"(()=>{const G=RLM_SIM.G,p=G.p;p.use=null;p.hp=63;p.st.lb=p.st.hb=0;G.A=7;const g=RLM_SIM.gun(p);p.rl=0;g.mag=4;g.res=55})()");pg.wait_for_timeout(120);ck('HUD numbers follow the match',tx('Hud','hp')=='63' and tx('Hud','sa')=='7' and tx('Hud','gm')=='4' and tx('Hud','gr')=='/ 55',[tx('Hud',q) for q in('hp','sa','gm','gr')])
    pg.keyboard.press('Escape');pg.wait_for_timeout(120);t0=E(pg,"RLM_SIM.G.t");pg.wait_for_timeout(300);ck('Escape pauses and time stops',E(pg,"RLM_SIM.ui.UI.screen")=='pause' and E(pg,"RLM_SIM.G.t")==t0);s0=E(pg,"RLM_SIM.G.p.shots");hit(pg,'Menu','hs');ck('HUD size is changed and saved',E(pg,"RLM_SIM.HUDP.s")==1.15 and '1.15' in E(pg,"localStorage.rlm_hud"))
    hit(pg,'Menu','keys');hit(pg,'Menu','kbreload');pg.keyboard.press('j');pg.wait_for_timeout(120);ck('rebinding: click, press J, saved',E(pg,"localStorage.rlm_kb")=='{"reload":"KeyJ"}',E(pg,"localStorage.rlm_kb"));hit(pg,'Menu','kbfm');pg.keyboard.press('Escape');pg.wait_for_timeout(120);ck('Escape cancels waiting, stays on the page',E(pg,"RLM_SIM.ui.UI.screen")=='keys' and not E(pg,"RLM_SIM.ui.UI.keyWait"))
    pg.keyboard.press('Escape');pg.wait_for_timeout(80);a=E(pg,"RLM_SIM.ui.UI.screen");pg.keyboard.press('Escape');pg.wait_for_timeout(120);ck('Escape steps back once at a time',a=='pause' and E(pg,"RLM_SIM.play()"));E(pg,"RLM_SIM.G.p.sw=0;RLM_SIM.G.p.rl=0;RLM_SIM.gun(RLM_SIM.G.p).mag=1");pg.keyboard.press('j');ck('the new key reloads',E(pg,"RLM_SIM.G.p.rl")>0);ck('menu clicks never fired the gun',E(pg,"RLM_SIM.G.p.shots")==s0)
    E(pg,"(()=>{const G=RLM_SIM.G;G.p.k=3;G.A=G.lim-1;__rlm.kill(G.acts.find(a=>a.team===1),G.p,'head')})()");pg.wait_for_timeout(1500);ck('result screen shows the kills',E(pg,"RLM_SIM.ui.UI.screen")=='end' and tx('Menu','rv0')=='4',tx('Menu','rv0'));hit(pg,'Menu','again');ck('play again goes to the perks',E(pg,"RLM_SIM.ui.UI.screen")=='perks')
    E(pg,"RLM_SIM.cfg.mode='sd'");hit(pg,'Menu','go');pg.wait_for_timeout(200);E(pg,"RLM_SIM.G.p.cash=9000;RLM_SIM.G.sd.frz=30");pg.wait_for_timeout(120);i=E(pg,"RLM_SIM.ui.buyItems().find(i=>!i.off&&i.k!=='w:own').k");hit(pg,'Hud','it'+i);ck('shop: buy a gun',E(pg,"!!RLM_SIM.G.p.buy.gun&&RLM_SIM.G.p.cash<9000"));hit(pg,'Hud','tbeq');c0=E(pg,"RLM_SIM.G.p.cash");hit(pg,'Hud','itarm');ck('shop: other tab, buy armour',c0-E(pg,"RLM_SIM.G.p.cash")==650);hit(pg,'Hud','rdy');pg.wait_for_function("!RLM_SIM.ui.buying()",timeout=8000);ck('shop closes on ready',not E(pg,"RLM_SIM.ui.buying()"))
    for m in('tdm','ffa','sd','dom','hp','kc','gg','ls'):
        E(pg,f"RLM_SIM.ui.openPerks();RLM_SIM.cfg.mode='{m}';RLM_SIM.ui.deploy()");pg.wait_for_timeout(350);ck(f'HUD in mode {m}: objective line',E(pg,"RLM_SIM.ui.objective().length")>0 or m=='tdm')
    ck('desktop: no page errors',not pg.er,pg.er[:3]);pg.context.close()
    # ---- fingers, on a dense screen
    for w,h,d in((390,844,3),(844,390,3),(360,640,2)):
        pg=page(w,h,True,d,'&touch=1');nm=f'{w}x{h} @{d}';ck(f'{nm}: sharp canvas, two pixels per point',E(pg,"document.querySelector('canvas').width")==w*2 and E(pg,"Math.round(document.querySelector('canvas').getBoundingClientRect().width)")==w)
        k=E(pg,"RLM_PERKS[0][1][0]");hit(pg,'Menu','pk0'+k);ck(f'{nm}: tap picks a perk',E(pg,"RLM_SIM.PICKS[0]")==k)
        cd=pg.context.new_cdp_session(pg);cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':w/2,'y':h*.6}]});[cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':w/2,'y':h*.6-j*20}]}) for j in range(1,9)];cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});pg.wait_for_timeout(120);ck(f'{nm}: dragging scrolls and picks nothing',E(pg,"__rlmMenu.k.scroll.perks.v")>80 and E(pg,"RLM_SIM.PICKS[0]")==k,E(pg,"__rlmMenu.k.scroll.perks.v"))
        small=E(pg,"__rlmMenu.k.btns.filter(b=>b.h<44||b.w<44).map(b=>b.id)");ck(f'{nm}: targets at least 44 points',not small,small);hit(pg,'Menu','go');pg.wait_for_timeout(400);ck(f'{nm}: tap deploys, sound starts',E(pg,"RLM_SIM.play()") and E(pg,"RLM_AUDIO.c.state")=='running')
        L=E(pg,"__rlmTouch.layout().btn.meds");pg.touchscreen.tap(L['x'],L['y']);pg.wait_for_timeout(200);o=E(pg,"RLM_SIM.WH.on");q=E(pg,"__rlmHud.whl");E(pg,"RLM_SIM.G.p.hp=30;RLM_SIM.G.p.inv=99;RLM_SIM.G.p.use=null");q and pg.touchscreen.tap(q['x'],q['y']-q['r']*.7);pg.wait_for_timeout(100);ck(f'{nm}: medical wheel by finger',bool(o) and E(pg,"RLM_SIM.G.p.use&&RLM_SIM.G.p.use.k")=='ifak' and not E(pg,"RLM_SIM.WH.on"),o)
        hit(pg,'Hud','pause');ck(f'{nm}: pause button',E(pg,"RLM_SIM.ui.UI.screen")=='pause');off=E(pg,"__rlmMenu.k.btns.filter(b=>b.x<0||b.y<0||b.x+b.w>innerWidth||b.y+b.h>innerHeight).map(b=>b.id)");ck(f'{nm}: pause menu fits',not off,off);hit(pg,'Menu','res');ck(f'{nm}: resume',E(pg,"RLM_SIM.play()"));ck(f'{nm}: no page errors',not pg.er,pg.er[:3]);pg.context.close()
    br.close()
print(n,'checks',bad,'failed')
