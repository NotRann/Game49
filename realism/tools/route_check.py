"""Do bots really use a hidden entrance once it is open - and never before? For every hidden entrance, in both builds:
bot on one side, its only target on the other; run 10 s sealed, then break the panels with real weapon damage through the engine and run again."""
from playwright.sync_api import sync_playwright
JS=r"""([ph,map,hi,nv])=>{const r=__rlm,Q=window.RLM_SIM||r;window.__sdr=0;r.start(Object.assign(r.demoCfg(1),{seed:4,mode:'tdm',map,nv,novar:1}));(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.deploy():document.getElementById('bGo').click());const G=r.G(),E=r.ENV.E,h=E.hid[hi],bot=G.acts[1],p=G.p,o={id:h.id};
 const inR=(x,y)=>h.room&&x>h.room[0]-2&&x<h.room[0]+h.room[2]+2&&y>h.room[1]-2&&y<h.room[1]+h.room[3]+2;
 const side=e=>{const c=e.c,L=c.w>=c.h,m=[c.x+c.w/2,c.y+c.h/2];return L?[[m[0],m[1]-40],[m[0],m[1]+40]]:[[m[0]-40,m[1]],[m[0]+40,m[1]]]};
 const S=h.room?[h.ents[0],h.ents[1]].map(e=>side(e).find(q=>!inR(q[0],q[1]))):side(h.ents[0]);
 const step=()=>{if(ph){RLM_SIM.step(16);__rlmScene.visSync(RLM_SIM.G)}else{window.__T=(window.__T||0)+16;const c=__q.splice(0);c.forEach(f=>f(__T))}};
 const run=()=>{let used=0,inside=0,near=1e9;for(let i=0;i<620;i++){p.hp=p.mhp=1e6;bot.hp=bot.mhp=1e6;p.x=S[1][0];p.y=S[1][1];if(i===0){bot.x=S[0][0];bot.y=S[0][1];bot.ai.det=0;bot.vx=bot.vy=0}for(const g of bot.slots)if(g&&!g.melee){g.mag=0;g.res=0}bot.gr.le.n=bot.gr.ta.n=0;bot.ksq=[];G.crates.length=0;G.drops.length=0;p.inv=1;bot.inv=1;step();
   if(h.room?inR(bot.x,bot.y)&&bot.x>h.room[0]+16&&bot.x<h.room[0]+h.room[2]-16&&bot.y>h.room[1]+16&&bot.y<h.room[1]+h.room[3]-16:h.ents.some(e=>bot.x>e.c.x-4&&bot.x<e.c.x+e.c.w+4&&bot.y>e.c.y-4&&bot.y<e.c.y+e.c.h+4))inside++;near=Math.min(near,Math.hypot(bot.x-p.x,bot.y-p.y));if(near<60&&inside)break}return{inside,near:Math.round(near)}};
 o.sealed=run();
 /* shoot the panels: real bullets from the player's own gun through the normal bullet path */
 let shots=0;for(const e of h.ents.slice(0,2)){const c=e.c,L=c.w>=c.h,q=side(e).find(s=>!inR(s[0],s[1]))||side(e)[0],hp0=c.hp;let stages=new Set();for(let k=0;k<400&&c.hp>0;k++){const dx=c.x+c.w/2-q[0],dy=c.y+c.h/2-q[1],l=Math.hypot(dx,dy);G.bul.push({x:q[0],y:q[1],sx:q[0],sy:q[1],vx:dx/l*900,vy:dy/l*900,l:.5,dmg:28,o:p,k:'t',rng:900,pen:0,pp:0});shots++;stages.add(c.hp<c.mhp*.33?3:c.hp<c.mhp*.66?2:1);p.x=60;p.y=60;bot.x=60;bot.y=1180;step();step();step();step()}e._st=stages.size}
 o.shots=shots;o.stages=h.ents.slice(0,2).map(e=>e._st);o.open=h.open;o.solid=h.ents.slice(0,2).some(e=>r.cover().includes(e.c));
 o.after=run();return o}"""
INIT="window.__q=[];window.__hold=0;const _r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>window.__hold?(window.__q.push(cb),1):_r(cb);"
n=bad=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    for tag,url in (('production','realism.html'),('phaser','realism/play.html')):
        pg=b.new_context(viewport={'width':1100,'height':640}).new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.add_init_script(INIT);pg.goto('http://localhost:8797/'+url+'?n=1');pg.wait_for_function('window.__rlm&&__rlm.ENV'+('&&window.__rlmScene' if tag=='phaser' else ''),polling=100);pg.wait_for_timeout(2500)
        if tag=='phaser': pg.evaluate('()=>{__rlmPhaser.loop.sleep()}')
        else: pg.evaluate("()=>{__hold=1}");pg.wait_for_timeout(200);pg.evaluate("()=>{__T=performance.now()}")
        for k in pg.evaluate('RLM_MAPLIST'):
            for i in range(pg.evaluate("k=>__rlm.ENV.ex(k).hid.length",k)):
                o=pg.evaluate(JS,[tag=='phaser',k,i,'std']);g=o['open'] and not o['solid'] and o['sealed']['inside']==0 and o['after']['inside']>0 and o['after']['near']<75 and min(o['stages'])>=3
                n+=1;bad+=not g;print('PASS' if g else 'FAIL',tag,o,flush=True)
        print(tag,'errors',er[:3])
    b.close()
print('ROUTES',n,'checks',bad,'failed')
