"""Bot-match sweep: same seeded match in the production build and the Phaser build, every frame compared, plus navigation health.
usage: map_sweep.py seconds seed n  map[:variant]:mode ...   ("all" = 10 maps x 8 modes std, "vars" = every variant in tdm)
Canvas drawing is stubbed (state only). The human slot gets no input, unless PLAY=1: then a fixed script of real key and mouse events
moves, aims, fires, reloads, swaps, heals and uses every lethal, tactical, field upgrade and killstreak, the same in both builds."""
from playwright.sync_api import sync_playwright
import sys,os
PLAY=int(os.environ.get('PLAY','0'))
SECS,SEED,N=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);ARG=sys.argv[4:];BASE='http://localhost:8797/'
INIT="""(()=>{let s=1,s2=999;const r2=()=>{s2=s2+0x6D2B79F5|0;let t=Math.imul(s2^s2>>>15,1|s2);return((t^t>>>14)>>>0)/4294967296};
window.__seed=v=>{s=v};Error.stackTraceLimit=30;Math.random=()=>{if(window.__phase===2&&/at (render|mini|draw\\w*|visSync|snd|nz|ac) /.test(new Error().stack))return r2();s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
window.__q=[];window.requestAnimationFrame=cb=>{__q.push(cb);return 1};let T=0;performance.now=()=>T;
const st=window.setTimeout.bind(window),ct=window.clearTimeout.bind(window);let V=[],id=1e6;
window.setTimeout=(f,ms,...a)=>{if(!window.__phase)return st(f,ms,...a);V.push({id:++id,at:T+(ms||0),f:()=>typeof f==='function'?f(...a):0});return id};
window.clearTimeout=i=>{V=V.filter(v=>v.id!==i);ct(i)};
window.__adv=t=>{T=t;for(;;){V.sort((a,b)=>a.at-b.at||a.id-b.id);if(!V.length||V[0].at>T)break;V.shift().f()}};
window.__end=[];addEventListener('message',e=>{if(e.data&&e.data.rlm==='end')__end.push(e.data.res)});
const pm=window.postMessage.bind(window);window.postMessage=(m,...a)=>{if(m&&m.rlm==='end'){__end.push(JSON.parse(JSON.stringify(m.res)));return}return pm(m,...a)};
window.__H=[];window.__sig=()=>{const G=window.RLM_SIM?RLM_SIM.G:__rlm.G();return JSON.stringify([G.t,G.A,G.B,G.over,G.sd?[G.sd.r,G.sd.st,G.sd.t,G.sd.pl,G.sd.df]:0,G.ob?[G.ob.cur,G.ob.rot,G.ob.pts&&G.ob.pts.map(p=>[p.p,p.o])]:0,G.bul.length,G.gren.length,G.night?[G.night.v,G.night.power,G.night.L.map(l=>l.off||l.hp||0),(G.night.sl||[]).map(l=>l.a||l.ang||0)]:0,G.acts.map(a=>[a.x,a.y,a.ang,a.hp,a.k,a.d,a.dead?1:0,a.cur,a.lv||0,a.nvg||0]),window.__PLAY?[G.p.shots,G.p.hits,G.p.dmg,G.p.heads,G.p.rl,G.p.sw,G.p.mel,G.p.st,G.p.med,G.p.gr,G.p.ksq,G.p.slots.map(q=>q&&[q.mag,q.res]),G.mines.length,G.smoke.length,G.fire.length,G.turrets.length,G.bul.map(q=>[q.x,q.y,q.dmg])]:0])};
window.__trk=(G,t)=>{const E=(window.RLM_SIM?RLM_SIM:__rlm).ENV.E,cov=(window.RLM_SIM?RLM_SIM.coverAt:__rlm.coverAt),S=__S;for(const a of G.acts){if(a.isP)continue;if(!(a.x>=12&&a.x<=1988&&a.y>=12&&a.y<=1228))S.oob++;
  if(a.dead){a._w=null;continue}for(const h of E.hid)if(h.room&&!h.open&&a.x>h.room[0]+14&&a.x<h.room[0]+h.room[2]-14&&a.y>h.room[1]+14&&a.y<h.room[1]+h.room[3]-14)S.sealed++;
  if(cov(a.x,a.y,4))S.wall++;if(!a._w||Math.hypot(a.x-a._w.x,a.y-a._w.y)>30)a._w={x:a.x,y:a.y,t};else if(t-a._w.t>S.max){S.max=t-a._w.t;S.at=[Math.round(a.x),Math.round(a.y)]}
  a._d=(a._d||0);if(a._l)S.dist+=Math.hypot(a.x-a._l[0],a.y-a._l[1])<20?Math.hypot(a.x-a._l[0],a.y-a._l[1]):0;a._l=[a.x,a.y];S.n++}};
window.__play=(G,f)=>{if(f===0){let s=4242;window.__pr=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);return((t^t>>>14)>>>0)/4294967296};window.__held={};window.__used={}}
 const cv=document.querySelector('#phaser canvas')||document.getElementById('cv'),K=(c,d)=>{const e=new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,keyCode:c.charCodeAt(c.length-1),bubbles:true});(document.activeElement||document.body).dispatchEvent(e)},tap=c=>{K(c,1);K(c,0)},M=(t,o)=>cv.dispatchEvent(new MouseEvent(t,Object.assign({bubbles:true,button:0},o))),p=G.p,Q=window.RLM_SIM||__rlm;
 if(f%40===0)for(const c of ['KeyW','KeyA','KeyS','KeyD']){const w=__pr()<.4;if(!!__held[c]!==w){__held[c]=w;K(c,w)}}
 if(f%4===0){const e=G.acts.filter(a=>!a.dead&&a.team!==p.team).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];const r=cv.getBoundingClientRect(),c=Q.cam&&typeof Q.cam==='function'?Q.cam():Q.cam,VW=Math.max(420,Math.round(Math.sqrt(620000*r.width/r.height))),VH=VW*r.height/r.width,hit=__pr()<.8&&e,x=hit?(e.x-c.x)/VW*r.width:__pr()*1100,y=hit?(e.y-c.y)/VH*r.height:__pr()*640;M('mousemove',{clientX:Math.max(2,Math.min(1090,x)),clientY:Math.max(2,Math.min(630,y))})}
 if(f%25===5){const d=__pr()<.65;M(d?'mousedown':'mouseup',{clientX:600,clientY:320})}
 const L=window.__kits;if(f%90===30&&!p.dead){const i=(f-30)/90;p.gr.le={k:L.le[i%L.le.length],n:2};p.gr.ta={k:L.ta[i%L.ta.length],n:2};Object.assign(p.gr.fu,{k:L.fu[i%L.fu.length],ch:1,cd:0});p.ksq=[L.ks[i%L.ks.length]];p.med={band:2,tq:1,splint:1,pain:1,ifak:1}}
 if(f%90===40)tap(L.key.le);if(f%90===55)tap(L.key.ta);if(f%90===65)tap(L.key.fu);if(f%90===75)tap(L.key.ks);
 if(f%333===0)tap(L.key.rl);if(f%170===0)tap(L.swap[Math.floor(__pr()*L.swap.length)]);if(f%230===0)tap(L.med[Math.floor(__pr()*L.med.length)]);
 if(f%90===76&&!p.dead){__used[L.le[((f-76)/90)%L.le.length]]=1}window.__PS=[p.shots,p.hits,p.k,p.d,p.med&&p.med.band]};
window.__run=(phaser,from,n)=>{for(let f=from;f<from+n;f++){__adv((f+1)*16);if(window.__PLAY)__play(window.RLM_SIM?RLM_SIM.G:__rlm.G(),f-__F);if(phaser){RLM_SIM.step(16);__rlmScene.visSync(RLM_SIM.G)}else{const c=__q.splice(0);c.forEach(g=>g((f+1)*16))}
 const G=window.RLM_SIM?RLM_SIM.G:__rlm.G();__H.push(__sig());if((f&7)===0)__trk(G,G.t);if(G.over){__adv((f+1)*16+2000);return 1}}return 0};})();"""
STUB="""()=>{const P=CanvasRenderingContext2D.prototype;for(const k of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage','fillText','strokeText'])P[k]=()=>{};window.__F=0;window.__one=(ph,cfg,seed,secs)=>{__phase=1;__H.length=0;__end.length=0;window.__sdr=0;window.__S={oob:0,sealed:0,wall:0,max:0,at:0,dist:0,n:0};const F=__F,pr=()=>{const c=__q.splice(0);c.forEach(g=>g(F*16))};__adv(F*16);if(!ph)pr();if(__rlm.snd)__rlm.snd('click',0);for(const c of ['KeyW','KeyA','KeyS','KeyD'])document.body.dispatchEvent(new KeyboardEvent('keyup',{code:c,key:c,keyCode:c.charCodeAt(3),bubbles:true}));(document.querySelector('#phaser canvas')||document.getElementById('cv')).dispatchEvent(new MouseEvent('mouseup',{bubbles:true,button:0}));__seed(777);__rlm.start(Object.assign(__rlm.demoCfg(cfg.n),cfg,{seed}));__seed(seed*31+7);(document.querySelector('#phaser canvas')||document.getElementById('cv')).dispatchEvent(new MouseEvent('mousemove',{clientX:800,clientY:320,bubbles:true}));(window.RLM_SIM&&RLM_SIM.ui?RLM_SIM.ui.deploy():document.getElementById('bGo').click());__phase=2;
 const Q=window.RLM_SIM||__rlm;if(!ph)pr();if(ph){RLM_SIM.step(0);__rlmScene.visSync(RLM_SIM.G)}let over=0,f=F,end=F+Math.round(secs*62.5);while(f<end&&!over){over=__run(ph,f,100);f+=100}__F=f+10;__phase=1;const G=window.RLM_SIM?RLM_SIM.G:__rlm.G();
 let h=0;const H=__H.map(s=>{for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h});return{H,end:__end.slice(),over,kills:G.acts.reduce((s,a)=>s+a.k,0),A:G.A,B:G.B,S:__S,ps:window.__PS,used:Object.keys(window.__used||{}),mode:G.mode,v:Q.ENV.E.v,opened:Q.ENV.E.hid.filter(q=>q.open).map(q=>q.id)}}}"""
MODES=['tdm','ffa','sd','dom','hp','kc','gg','ls'];fails=0;tot=0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);P={};E={}
    for tag,url in (('L','realism.html'),('P','realism/play.html')):
        pg=b.new_context(viewport={'width':1100,'height':640}).new_page();E[tag]=[];pg.on('pageerror',lambda e,t=tag:E[t].append(str(e)[:200]))
        pg.add_init_script(INIT);pg.goto(BASE+url+'?n=2');pg.wait_for_function('window.__rlm&&__rlm.ENV'+('&&window.__rlmScene' if tag=='P' else ''),polling=100);pg.wait_for_timeout(2500)
        if tag=='P': pg.evaluate('()=>{for(let i=1;i<5;i++)__rlmPhaser.step(i*16,16);if(!window.__rlmInput)throw Error("no input scene");__rlmPhaser.loop.sleep()}')
        pg.evaluate(STUB);P[tag]=pg
        pg.evaluate("v=>{window.__PLAY=v;window.__used={};window.__PS=0;window.__kits={le:['frag','semtex','claymore','prox','c4','thermite','molotov','knife'],ta:['flash','stun','smoke','snap','hb','decoy','gas','stim','nvg'],fu:['medkit','ammo','cover','trophy','silence','drone','radar','rage'],ks:['uav','auav','cuav','radar','care','airdrop','cluster','mortar','airstrike','vtol','cruise','cmine','bdrone','sentry','sturret','jugg','emp'],key:{le:'KeyG',ta:'KeyT',fu:'KeyF',ks:'KeyX',rl:'KeyR'},swap:['Digit1','Digit2','Digit3','KeyQ','KeyB'],med:['Digit4','Digit5','Digit6','Digit7','Digit8']}}",PLAY)
    ml=P['L'].evaluate("RLM_MAPLIST.map(k=>[k,Object.keys(__rlm.ENV.ex(k).vars)])");J=[]
    for a in ARG:
        if a=='all': J+=[(k,'std',m) for k,_ in ml for m in MODES]
        elif a=='vars': J+=[(k,v,'tdm') for k,vs in ml for v in vs]
        else:
            q=a.split(':');J.append((q[0],q[1] if len(q)>2 else 'std',q[-1]))
    for k,v,m in J:
        n=1 if m in('ffa','gg','ls') else N;r={}
        for t in 'LP':
            r[t]=P[t].evaluate("([ph,c,s,x])=>__one(ph,c,s,x)",[t=='P',{'n':4 if m in('ffa','gg') else n,'mode':m,'map':k,'nv':v},SEED,SECS])
        L,Q=r['L'],r['P'];same=L['H']==Q['H'] and L['end']==Q['end'];S=L['S'];bad=[]
        if not same: bad.append('PARITY@%s'%next((i for i,(x,y) in enumerate(zip(L['H'],Q['H'])) if x!=y),'len'))
        if L['v']!=v: bad.append('variant')
        if not PLAY and (S['oob'] or S['sealed'] or S['wall']>S['n']*.01): bad.append('nav %s'%S)
        if not PLAY and m in('tdm','ffa','kc') and S['max']>12: bad.append('stuck %.0fs at %s'%(S['max'],S['at']))
        if PLAY and not L['ps'][0]: bad.append('player never fired')
        tot+=1;fails+=bool(bad)
        print(f"{k:12} {v:9} {m:3} frames {len(L['H']):5} kills {L['kills']:3} score {L['A']}:{L['B']} ended {int(bool(L['over']))} still {S['max']:.1f}s speed {S['dist']/max(1,S['n'])/.128:.0f}px/s opened {L['opened']} {('player shots/hits/kills/deaths/bandages %s '%L['ps']) if PLAY else ''}{'ok' if not bad else 'BAD '+str(bad)}",flush=True)
    print('page errors',E);b.close()
print('SWEEP',tot,'runs',fails,'bad','PASS' if not fails and not E['L'] and not E['P'] else 'FAIL')
