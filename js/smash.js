/* smash.js v1 — "Smash 49": platform fighter (damage % -> knockback -> ring out). 1v1 / FFA4 vs bots.
   Each character gets a named skill + ult from its Brawl kit; behaviour archetype picked from Link role + name hash. */
(function(){
if(window.SM&&window.SM.v>=2)return;
if(window.SM)return;
const W=800,H=450,TAU=Math.PI*2;let GR=1500;
let PL=[{x:190,y:330,w:420,h:20,solid:1},{x:250,y:240,w:110,h:8},{x:440,y:240,w:110,h:8}];
const MAPS=[
 {id:'court',n:'สนามหลัก',pl:[[190,330,420,20,1],[250,240,110,8],[440,240,110,8]]},
 {id:'twin',n:'เกาะคู่',pl:[[90,340,250,20,1],[460,340,250,20,1],[330,250,140,8],[40,230,90,8],[670,230,90,8]]},
 {id:'tower',n:'หอคอย',pl:[[300,345,200,20,1],[170,275,120,8],[510,275,120,8],[320,205,160,8],[230,135,100,8],[470,135,100,8]]},
 {id:'bridge',n:'สะพานยาว',pl:[[110,335,580,14,1],[360,235,80,8,'m']],mv:1},
 {id:'sky',n:'เกาะลอยฟ้า',pl:[[330,325,140,16,1],[150,270,100,8],[550,270,100,8],[340,200,120,8,'m'],[40,190,80,8],[680,190,80,8]]},
 {id:'arena',n:'ลานเคลื่อนที่',pl:[[250,335,300,20,1],[110,255,100,8,'m'],[590,255,100,8,'m'],[350,175,100,8]]}];
const THEMES=[
 {n:'ราตรี',s:['#150f3a','#2a1f5c','#0f172a'],m1:'#1a1340',m2:'#241a4d',moon:'254,243,199',tint:'rgba(0,0,0,0)',gr:'#4ade80',st:1},
 {n:'อาทิตย์ตก',s:['#3b0764','#be185d','#7c2d12'],m1:'#431407',m2:'#7c2d12',moon:'253,186,116',tint:'rgba(251,146,60,.18)',gr:'#a3e635',st:0},
 {n:'รุ่งอรุณ',s:['#0c4a6e','#0ea5e9','#fde68a'],m1:'#0f766e',m2:'#155e75',moon:'255,251,235',tint:'rgba(125,211,252,.12)',gr:'#4ade80',st:0},
 {n:'พายุ',s:['#0f172a','#334155','#1e293b'],m1:'#1e293b',m2:'#273449',moon:'148,163,184',tint:'rgba(100,116,139,.2)',gr:'#94a3b8',st:0},
 {n:'ภูเขาไฟ',s:['#1c0a0a','#7f1d1d','#431407'],m1:'#2a0a0a',m2:'#450a0a',moon:'252,165,165',tint:'rgba(239,68,68,.15)',gr:'#fb923c',st:0}];
const GRAV=[{n:'',g:1500,w:60},{n:'แรงโน้มถ่วงต่ำ',g:1150,w:20},{n:'แรงโน้มถ่วงสูง',g:1800,w:20}];
const pickW=a=>{let r=Math.random()*a.reduce((x,y)=>x+y.w,0);for(const o of a){r-=o.w;if(r<=0)return o}return a[0]};
let MAPSEL='rnd';
function genMap(id){const m=id&&id!=='rnd'?MAPS.find(x=>x.id===id):MAPS[Math.floor(Math.random()*MAPS.length)];const mir=Math.random()<.5;
  const pl=m.pl.map(a=>{let x=a[0],w=a[2];if(a[4]!==1){w=Math.round(w*rnd(.88,1.18));x+=rnd(-22,22)}else{w=Math.round(w*rnd(.94,1.08));x=a[0]-(w-a[2])/2}
    let y=a[1]+(a[4]===1?0:rnd(-12,12));if(mir)x=W-x-w;
    const p={x,y,w,h:a[3],solid:a[4]===1?1:0};
    if(a[4]==='m'||(a[4]!==1&&Math.random()<.22&&m.id!=='court')){p.ox=x;p.amp=rnd(45,100);p.sp=rnd(.7,1.4);p.ph=rnd(0,6)}else if(!p.solid&&Math.random()<.4){p.brk=1;p.hp=p.mhp=22}return p});
  const th=THEMES[Math.floor(Math.random()*THEMES.length)],gv=pickW(GRAV);
  return {id:m.id,pl,th,gv,label:`${m.n} · ${th.n}${gv.n?' · '+gv.n:''}`}}
function MN(x){let b=null,bd=1e9;for(const p of PL)if(p.solid){const d=Math.abs(p.x+p.w/2-x);if(d<bd){bd=d;b=p}}return b||PL[0]}
const ZONE={l:-130,r:W+130,t:-170,b:H+110};
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const POOL={ctrl:['pull','freeze','wave'],ender:['proj','arc','dash'],heal:['heal','buff','wave'],summ:['summon','trap','proj'],buff:['buff','heal','wave'],guard:['shield','counter','wave'],eng:['dash','launch','pull'],deb:['freeze','arc','trap'],trap:['trap','arc','summon'],wild:['proj','dash','shield','summon','launch','freeze']};
const ULT={ctrl:'hole',ender:'beam',heal:'blast',summ:'rain',buff:'blast',guard:'blast',eng:'multi',deb:'rain',trap:'hole',wild:'beam'};
const SKN={proj:'ลูกพลัง',arc:'ลูกระเบิด',dash:'พุ่งชน',wave:'คลื่นกระแทก',pull:'ดึงเข้า',launch:'ฟาดขึ้น',shield:'โล่สะท้อน',heal:'ฟื้นพลัง',trap:'กับดัก',summon:'เรียกผู้ช่วย',counter:'สวนกลับ',buff:'เร่งพลัง',freeze:'หน่วงเวลา'};
function skillOf(p){
  let role='wild',sec=null;try{const r=LK.of(p);role=r.main;sec=r.sec}catch(e){}
  const pool=POOL[role].concat(sec?POOL[sec].slice(0,1):[]);const h=hash(p.name);
  const kind=pool[h%pool.length];let kit=null;try{kit=brKit(p)}catch(e){}
  const ab=(kit&&kit.ab)||{},ul=(kit&&kit.ul)||{};
  return {role,kind,ult:ULT[role],cd:4+(h>>3)%30/10,pw:.85+((h>>6)%40)/100,
    sn:ab.n||ab.t||SKN[kind],si:ab.ic||'✨',un:ul.n||'ไม้ตาย',ui:ul.ic||'💥'}}
function statsOf(p){let cl='mark';try{cl=brClassOf(p)}catch(e){}
  return {front:{w:1.3,sp:.9},assn:{w:.8,sp:1.2},mark:{w:.95,sp:1},blast:{w:1.05,sp:.95},ctrl:{w:.95,sp:1},sup:{w:.9,sp:1.05},summ:{w:.9,sp:1},trap:{w:1,sp:.95}}[cl]||{w:1,sp:1}}

const rnd=(a,b)=>a+Math.random()*(b-a);
let S=null;const IC={};
let AC=null,MUTE=false;try{MUTE=localStorage.getItem('smMute')==='1'}catch(e){}
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f0,f1,d,type,v,t0){const a=ac();if(!a||MUTE||(S&&S.sim))return;try{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(t0||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.setValueAtTime(v||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.03)}catch(e){}}
function noise(d,v,fq,t0){const a=ac();if(!a||MUTE||(S&&S.sim))return;try{const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const o=a.createBufferSource();o.buffer=b;const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=fq||2000;const g=a.createGain();g.gain.value=v||.15;o.connect(fl);fl.connect(g);g.connect(a.destination);o.start(a.currentTime+(t0||0))}catch(e){}}
let sfxT={};const lim=(k,ms)=>{const n=performance.now();if(n-(sfxT[k]||0)<ms)return false;sfxT[k]=n;return true};
const SFX={
 hit(p){if(!lim('hit',40))return;noise(.08+p*.1,.18+p*.25,1800+p*2500);tone(190-p*80,50,.12+p*.1,'square',.1+p*.12)},
 swing(){if(lim('sw',60))noise(.06,.07,3500)},
 jump(){if(lim('j',50))tone(260,520,.12,'triangle',.09)},
 jump2(){if(lim('j2',50))tone(380,760,.14,'triangle',.08)},
 land(){if(lim('ld',80))noise(.05,.06,600)},
 skill(){tone(300,900,.22,'sawtooth',.07);noise(.12,.08,2800)},
 shield(){tone(700,1100,.18,'sine',.08);tone(1400,900,.2,'sine',.05)},
 heal(){tone(520,780,.14,'sine',.09);tone(780,1040,.18,'sine',.08,.1)},
 boom(){noise(.45,.3,700);tone(120,35,.5,'sawtooth',.16)},
 ult(){tone(180,1200,.5,'sawtooth',.09);tone(90,45,.6,'square',.1);noise(.5,.2,2200)},
 ko(){noise(.5,.28,900);tone(420,60,.6,'sawtooth',.14);tone(200,40,.7,'square',.1,.05)},
 ready(){tone(660,990,.15,'triangle',.08);tone(990,1320,.2,'triangle',.07,.12)},
 go(){tone(520,780,.1,'square',.07)}};
/* ---- settings (touch layout, haptics, effects quality) ---- */
const CFG={op:.65,sz:1,hand:'R',preset:'std',hap:1,fx:'auto'};
try{Object.assign(CFG,JSON.parse(localStorage.getItem('smCfg')||'{}'))}catch(e){}
const saveCfg=()=>{try{localStorage.setItem('smCfg',JSON.stringify(CFG))}catch(e){}};
const LOWDEV=(()=>{try{return(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=2}catch(e){return false}})();
let AUTOLOW=false;const fxq=()=>CFG.fx==='low'?.45:CFG.fx==='high'?1:(LOWDEV||AUTOLOW)?.5:1;
const buzz=p=>{try{if(CFG.hap&&navigator.vibrate)navigator.vibrate(p)}catch(e){}};
/* ---- pooled particles: fixed array, swap-remove, no per-frame allocation ---- */
const POOLN=360,PP=[];for(let i=0;i<POOLN;i++)PP.push({x:0,y:0,vx:0,vy:0,t:0,t0:1,c:'',s:1,g:0,k:'s',im:null});let PN=0;
function P(x,y,vx,vy,t,c,s,g,k,imS){if(PN>=POOLN)return;const p=PP[PN++];p.x=x;p.y=y;p.vx=vx;p.vy=vy;p.t=t;p.t0=t;p.c=c;p.s=s;p.g=g;p.k=k;p.im=imS||null}
function pstep(dt){for(let i=0;i<PN;){const p=PP[i];p.t-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t<=0){PN--;const l=PP[PN];PP[PN]=p;PP[i]=l}else i++}}
const CN=n=>Math.max(1,Math.round(n*fxq()));
function spark(x,y,dx,dy,n,col){if(!S||S.sim)return;n=CN(n);for(let i=0;i<n;i++){const a=Math.atan2(dy,dx)+rnd(-.9,.9),v=rnd(120,420);P(x,y,Math.cos(a)*v,Math.sin(a)*v,rnd(.25,.5),col||'#fff',rnd(1.5,3.5),300,'s')}}
function dust(x,y,n,col){if(!S||S.sim)return;n=CN(n);for(let i=0;i<n;i++)P(x+rnd(-8,8),y,rnd(-60,60),rnd(-50,-10),rnd(.3,.55),col||'rgba(203,213,225,.7)',rnd(2,5),-20,'d')}
function pburst(x,y,n,col,v0){if(!S||S.sim)return;n=CN(n);for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(40,v0||300);P(x,y,Math.cos(a)*v,Math.sin(a)*v,rnd(.4,.9),col,rnd(2,5),200,'s')}}
/* ---- combat effects (visual only) ---- */
function fxHit(x,y,dx,dy,pw,col){if(!S||S.sim)return;const L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
  P(x,y,0,0,.12+pw*.06,'#fff',12+pw*26,0,'f');                                   // impact flash
  for(let i=CN(2+pw*5);i>0;i--){const a=Math.atan2(uy,ux)+rnd(-.5,.5),v=rnd(260,620);P(x,y,Math.cos(a)*v,Math.sin(a)*v,rnd(.1,.2),pw>.6?'#fde047':'#fff',rnd(10,22),0,'l')}   // directional streaks
  if(pw>.5){P(x,y,0,0,.3,'rgba(255,255,255,.9)',34+pw*40,0,'r');if(pw>.85)P(x,y,0,0,.42,'rgba(253,224,71,.9)',60+pw*50,0,'r')}   // heavy shockwave (+ second ring on the hardest hits)
}
function fxBlock(x,y,dx,col){if(!S||S.sim)return;P(x+dx*8,y,0,0,.22,col||'rgba(103,232,249,.95)',26,0,'r');spark(x+dx*8,y,dx,-.2,6,'#67e8f9')}
function fxLand(x,y,pw){if(!S||S.sim)return;for(let i=CN(3+pw*3);i>0;i--){const d=i%2?1:-1;P(x+d*3,y-1,d*rnd(40,130),rnd(-16,-4),rnd(.25,.45),'rgba(203,213,225,.6)',rnd(3,6),-10,'d')}P(x,y-1,0,0,.22,'rgba(226,232,240,.5)',16+pw*14,0,'e')}
function fxJump(x,y,air){if(!S||S.sim)return;if(air){P(x,y,0,0,.25,'rgba(147,197,253,.85)',22,0,'r')}else{for(let i=CN(3);i>0;i--){const d=i%2?1:-1;P(x+d*2,y-1,d*rnd(30,90),rnd(-12,-2),rnd(.2,.4),'rgba(203,213,225,.55)',rnd(2.5,5),-8,'d')}P(x,y-1,0,0,.18,'rgba(226,232,240,.45)',12,0,'e')}}
function fxKO(x,y,col){if(!S||S.sim)return;P(x,y,0,0,.5,'rgba(255,255,255,.95)',90,0,'r');P(x,y,0,0,.7,col,150,0,'r');P(x,y,0,0,.25,'#fff',70,0,'f');for(let i=CN(14);i>0;i--){const a=rnd(0,TAU),v=rnd(400,900);P(x,y,Math.cos(a)*v,Math.sin(a)*v,rnd(.2,.4),i%2?'#fde047':'#fff',rnd(14,30),0,'l')}pburst(x,y,34,col,480)}
const im=s=>{if(!IC[s]){const i=new Image();i.src=s;IC[s]=i}return IC[s]};


function mk(p,i,bot,n){const sk=skillOf(p),st=statsOf(p);
  const mm=MN(W/2),cxm=mm.x+mm.w/2,sp0=Math.min(160,mm.w/2-28),sx=cxm+(n===2?[-.8,.8][i]:[-1,-.33,.33,1][i])*sp0;
  return {p,i,bot,sk,w:st.w,sp:st.sp,x:sx,y:200,vx:0,vy:0,face:i%2?-1:1,pct:0,stocks:3,jumps:2,ground:0,stun:0,inv:1.5,atk:0,atkCd:0,skCd:2,ult:0,buff:0,shield:0,counter:0,slow:0,freeze:0,alive:1,res:0,ai:{t:0,mx:0,jmp:0,at:0,sk:0},k:{l:0,r:0,j:0,a:0,s:0,u:0},kills:0}}

function start(ids,ffa,sim,mapId){
  const n=ffa?4:2,pl=ids.slice(0,n);
  const gm=genMap(mapId);PL=gm.pl;GR=gm.gv.g;
  const ENV={i:-1,s:-1,ult:0,pct:0,buff:0,kills:0,sk:{pw:1},w:1,st:{},k:{}};
  PN=0;S={env:ENV,as:[],ev:{next:rnd(8,12),cur:null},wind:null,map:gm,pa:[],zp:0,hurtFx:0,cam:{x:W/2,y:H/2,z:1},fz:0,f:pl.map((id,i)=>mk(RGP[id],i,i>0,n)),pj:[],tr:[],su:[],fx:[],t:0,over:null,sim:!!sim,ffa:!!ffa,shake:0};
  {const cand=PL.filter(p=>p.w>=70),n=3;for(let i=0;i<n&&cand.length;i++){const p=cand[Math.floor(Math.random()*cand.length)],barrel=Math.random()<.4;S.as.push({kind:barrel?'barrel':'crate',hp:barrel?10:12,x:p.x+rnd(16,p.w-16),y:p.y,vy:0,sup:p,ox:0,dead:0});const a=S.as[S.as.length-1];a.ox=a.x-p.x}}
  if(!sim)S.fx.push({k:'txt',x:W/2,y:110,s:gm.label,t:2.2});}
function breakAsset(a,src){if(a.dead)return;a.dead=1;pburst(a.x,a.y-12,a.kind==='barrel'?22:12,a.kind==='barrel'?'#fb923c':'#d6a066',260);
  if(a.kind==='barrel'){SFX.boom();burst(src||S.env,a.x,a.y-12,85,12,430)}
  else{SFX.hit(.5);const L=['heal','ult','buff'][Math.floor(Math.random()*3)];if(src&&src.i>=0){if(L==='heal'){src.pct=Math.max(0,src.pct-15);S.fx.push({k:'txt',x:a.x,y:a.y-30,s:'💚 −15%',t:.9})}else if(L==='ult'){src.ult=Math.min(100,src.ult+35);S.fx.push({k:'txt',x:a.x,y:a.y-30,s:'💥 +35',t:.9})}else{src.buff=4;S.fx.push({k:'txt',x:a.x,y:a.y-30,s:'⚡ เร่งพลัง',t:.9})}SFX.heal()}}}
function dmgAsset(src,x,y,r,dmg){if(!S||!S.as)return;for(const a of S.as){if(a.dead)continue;if(Math.hypot(a.x-x,a.y-12-y)<r+14){a.hp-=dmg;S.fx.push({k:'hit',x:a.x,y:a.y-12,t:.2});if(a.hp<=0)breakAsset(a,src)}}
  for(const p of PL){if(p.brk&&!(p.gone>0)&&x>p.x-r&&x<p.x+p.w+r&&Math.abs(y-p.y)<r+10){p.hp-=dmg;if(p.hp<=0){p.gone=7;pburst(p.x+p.w/2,p.y,16,'#a8855a',200);SFX.boom()}}}}
function envStep(dt){
  if(S.as)for(const a of S.as){if(a.dead)continue;if(a.sup&&a.sup.gone>0)a.sup=null;
    if(a.sup){a.x=a.sup.x+a.ox;a.y=a.sup.y}else{a.vy+=GR*.7*dt;const py=a.y;a.y+=a.vy*dt;for(const p of PL){if(p.gone>0)continue;if(a.vy>=0&&py<=p.y+2&&a.y>=p.y&&a.x>p.x&&a.x<p.x+p.w){a.y=p.y;a.vy=0;a.sup=p;a.ox=a.x-p.x}}if(a.y>H+160)a.dead=1}}
  for(const p of PL)if(p.gone>0){p.gone-=dt;if(p.gone<=0){p.gone=0;p.hp=p.mhp}}
  const E=S.ev;E.next-=dt;
  if(!E.cur&&E.next<=0){const k=['meteor','wind','supply','bolt'][Math.floor(Math.random()*4)];E.cur={k,t:0,n:0};E.next=rnd(14,22);
    const nm={meteor:'☄️ ฝนดาวตก!',wind:'🌬️ ลมแรง!',supply:'📦 เสบียงตกลงมา!',bolt:'⚡ ฟ้าผ่า! ระวังวงเตือน'}[k];S.fx.push({k:'banner',s:nm,t:1.5,c:3});SFX.ready();
    if(k==='wind')S.wind={d:Math.random()<.5?-1:1,t:5};
    if(k==='supply'){const sol=PL.filter(p=>p.solid&&!p.gone),q=sol[Math.floor(Math.random()*sol.length)]||PL[0],b=Math.random()<.35;S.as.push({kind:b?'barrel':'crate',hp:b?10:12,x:q.x+rnd(20,q.w-20),y:-30,vy:0,sup:null,ox:0,dead:0});E.cur=null}}
  const C=E.cur;if(C){C.t+=dt;
    if(C.k==='meteor'){C.n+=dt;if(C.n>.28){C.n=0;S.pj.push({x:rnd(40,W-40),y:-30,vx:rnd(-40,40),vy:380,r:13,dmg:9,kb:320,o:S.env,life:3,g:260,col:'#f97316',bomb:1,burstR:58})}if(C.t>5)E.cur=null}
    else if(C.k==='wind'){if(C.t>5)E.cur=null}
    else if(C.k==='bolt'){if(!C.tg){const l=S.f.filter(f=>f.alive&&f.res<=0);const t=l[Math.floor(Math.random()*l.length)];C.tg=t?t.x:W/2;C.n=0}C.n+=dt;
      if(C.n<1&&((C.t*8)|0)%2===0&&!S.sim)P(C.tg+rnd(-14,14),rnd(-20,H-60),0,0,.15,'#fde047',3,0,'s');
      if(C.n>=1){const fy=floorBelow(C.tg,-100)??H-100;burst(S.env,C.tg,fy-10,72,14,540);S.shake=9;S.flash=.3;SFX.boom();S.fx.push({k:'ring',x:C.tg,y:fy,r:80,t:.4});E.cur=null}}}
  if(S.wind){S.wind.t-=dt;for(const f of S.f)if(f.alive&&f.res<=0&&!f.dash)f.vx+=S.wind.d*(f.ground?150:300)*dt/f.w;if(!S.sim&&Math.random()<.5)P(S.wind.d>0?-40:W+40,rnd(0,H),S.wind.d*rnd(500,800),rnd(-20,20),.9,'rgba(255,255,255,.55)',2,0,'s');if(S.wind.t<=0)S.wind=null}}

function ground(f){let on=null;for(const p of PL){if(p.gone>0)continue;if(f.x>p.x-6&&f.x<p.x+p.w+6){const top=p.y;if(f.vy>=0&&f.y<=top+6+f.vy*.02&&f.y>=top-14-Math.abs(f.vy)*.03){if(p.solid||!f.drop)on=p}}}return on}

function hit(src,t,dmg,kb,dx,dy,st){
  if(!t.alive||t.inv>0||t.res>0)return;
  if(t.counter>0){t.counter=0;t.inv=.4;src.stun=Math.max(src.stun,.7);src.vx=-dx*420;src.vy=-260;SFX.boom();S.fz=.1;fxBlock(t.x,t.y-20,dx);t.blkT=.3;buzz(t===S.f[0]?[10,20,10]:0);S.fx.push({k:'txt',x:t.x,y:t.y-40,s:'สวนกลับ!',t:.7});return}
  if(t.shield>0){t.shield-=dmg*.25;S.fx.push({k:'txt',x:t.x,y:t.y-40,s:'🛡️',t:.4});SFX.shield();fxBlock(t.x,t.y-20,dx);t.blkT=.25;if(t===S.f[0])buzz(8);return}
  const d=dmg*(src.buff>0?1.3:1);t.pct+=d;
  const v=(kb+t.pct*3.4)/t.w;const L=Math.hypot(dx,dy)||1;
  t.vx=dx/L*v;t.vy=dy/L*v;t.stun=Math.min(.9,.15+v/1600);t.ground=0;t.last=src;
  src.ult=Math.min(100,src.ult+d*.9);t.ult=Math.min(100,t.ult+d*.5);
  if(st==='freeze')t.freeze=1.2;
  S.fx.push({k:'hit',x:t.x,y:t.y-18,t:.25});S.shake=Math.max(S.shake,Math.min(8,v/160)*(fxq()>.6?1:.6));t.hurtT=.32;t.hurtDir=dx>=0?1:-1;
  const pw=Math.min(1,v/900);S.fz=Math.max(S.fz||0,pw<.35?.05:pw<.75?.1:.14);spark(t.x,t.y-18,dx,dy,4+Math.round(pw*10),pw>.6?'#fde047':'#fff');fxHit(t.x,t.y-18,dx,dy,pw);SFX.hit(pw);if(t===S.f[0])buzz(pw>.6?[20,25,20]:pw>.3?14:8);else if(src===S.f[0])buzz(6);}

function near(f){let b=null,bd=1e9;for(const o of S.f){if(o===f||!o.alive||o.res>0)continue;const d=Math.hypot(o.x-f.x,o.y-f.y);if(d<bd){bd=d;b=o}}return b}
function burst(f,x,y,r,dmg,kb,pull,st){dmgAsset(f,x,y,r,dmg*.9);for(const o of S.f){if(o===f||!o.alive)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<r+16){if(pull){o.vx+=(x-o.x)*4;o.vy+=(y-o.y)*3;o.stun=.3;o.pct+=dmg*.3}else hit(f,o,dmg,kb,o.x-x||f.face,-.6,st)}}S.fx.push({k:'ring',x,y,r,t:.35});pburst(x,y,Math.min(26,6+r/6),'#fbbf24',r*2.4);if(r>=90)SFX.boom()}

function doAtk(f){if(f.atkCd>0||f.stun>0||f.freeze>0)return;const ty=f.cr?'low':(!f.ground?'high':'mid');f.atkT=ty;f.atk=ty==='low'?.22:.2;f.atkCd=ty==='low'?.4:ty==='high'?.38:.34;f.atkHit=0;f.atkMax=f.atk;SFX.swing();if(ty!=='mid')S.fx.push({k:'txt',x:f.x,y:f.y-58,s:ty==='low'?'⬇ ล่าง':'⬆ สูง',t:.5})}
function doSkill(f){if(f.skCd>0||f.stun>0||f.freeze>0)return;const k=f.sk.kind,pw=f.sk.pw,d=f.face;f.skCd=f.sk.cd;f.castT=.34;f.castU=0;if(k==='heal')SFX.heal();else if(k==='shield'||k==='counter')SFX.shield();else SFX.skill();
  S.fx.push({k:'txt',x:f.x,y:f.y-52,s:f.sk.si+' '+f.sk.sn,t:.8});
  const pj=(o)=>S.pj.push(Object.assign({x:f.x+d*20,y:f.y-18,vx:d*420,vy:0,r:10,dmg:7*pw,kb:240,o:f,life:1.6,g:0,col:'#fde047',pierce:0},o));
  switch(k){
    case'proj':pj({dmg:8*pw,vx:d*520});break;
    case'arc':pj({vx:d*300,vy:-300,g:600,r:12,bomb:1,dmg:9*pw,col:'#fb923c'});break;
    case'dash':f.dash=.25;f.vx=d*820;f.vy=0;f.dashDmg=1;break;
    case'wave':burst(f,f.x,f.y-4,90*pw,8*pw,300);break;
    case'pull':{const o=near(f);if(o)pj({vx:d*620,r:14,pull:1,dmg:4,col:'#a78bfa',life:1});break}
    case'launch':{for(const o of S.f)if(o!==f&&o.alive&&Math.abs(o.x-(f.x+d*30))<44&&o.y<f.y+10&&o.y>f.y-90)hit(f,o,9*pw,520,0,-1);f.vy=-380;S.fx.push({k:'ring',x:f.x+d*28,y:f.y-30,r:36,t:.3});break}
    case'shield':f.shield=2.8;break;
    case'heal':f.pct=Math.max(0,f.pct-18*pw);S.fx.push({k:'txt',x:f.x,y:f.y-70,s:'💚 −'+Math.round(18*pw)+'%',t:.9});break;
    case'trap':S.tr.push({x:f.x+d*30,y:f.y,o:f,life:9,dmg:11*pw});break;
    case'summon':S.su.push({x:f.x,y:f.y-50,o:f,life:5,t:0,dmg:3.5*pw});break;
    case'counter':f.counter=.7;break;
    case'buff':f.buff=4;break;
    case'freeze':burst(f,f.x+d*60,f.y-10,80,3,60,0,'freeze');break}}
function doUlt(f){if(f.ult<100||f.stun>0||f.freeze>0)return;f.ult=0;f.inv=Math.max(f.inv,.4);f.castT=.7;f.castU=1;buzz([30,30,60]);const d=f.face,u=f.sk.ult;
  S.fx.push({k:'banner',s:f.sk.ui+' '+f.sk.un,t:1.1,c:f.i});S.shake=9;S.fz=.18;S.flash=.35;SFX.ult();pburst(f.x,f.y-20,26,'#fde047',380);
  if(u==='beam')S.pj.push({x:f.x,y:f.y-20,vx:d*900,vy:0,r:26,dmg:22,kb:620,o:f,life:1.1,g:0,col:'#f0abfc',pierce:1,hits:new Set()});
  else if(u==='blast'){burst(f,f.x,f.y-10,150,20,600)}
  else if(u==='multi'){const o=near(f);if(o){f.ultSt={t:0,n:0,o}}else burst(f,f.x,f.y,110,18,500)}
  else if(u==='rain'){f.rain={n:10,t:0}}
  else if(u==='hole'){const o=near(f);const hx=o?o.x:f.x+d*140,hy=o?o.y-10:f.y;S.tr.push({hole:1,x:hx,y:hy,o:f,life:1.5,t:0})}}

function sim(f,dt){
  if(!f.alive)return;
  if(f.res>0){f.res-=dt;if(f.res<=0){f.alive=1;f.inv=2}return}
  for(const k of['inv','atkCd','skCd','buff','shield','counter','freeze','hurtT','blkT','landT','jmpT','castT'])if(f[k]>0)f[k]-=dt;
  f.atk=Math.max(0,f.atk-dt);f.stun=Math.max(0,f.stun-dt);
  const K=f.k;f.cr=!!(K.dn&&f.ground&&f.stun<=0&&!f.dash&&f.freeze<=0);f.crT=K.dn?(f.crT||0)+dt:0;
  const sp=210*f.sp*(f.buff>0?1.3:1)*(f.freeze>0?.4:1)*(f.cr?.3:1);
  if(f.dash>0){f.dash-=dt;for(const o of S.f)if(o!==f&&o.alive&&f.dashDmg&&Math.hypot(o.x-f.x,o.y-f.y)<34){hit(f,o,10*f.sk.pw,420,f.face,-.5);f.dashDmg=0}}
  else if(f.stun<=0){const mv=(K.r-K.l);if(f.freeze<=0||mv){f.vx+=((mv*sp)-f.vx)*Math.min(1,(f.ground?14:5)*dt)}if(mv)f.face=mv>0?1:-1;
    if(K.j){K.j=0;f.jb=.13}
    if(f.jb>0){f.jb-=dt;if(f.ground||f.coy>0){f.vy=-530;f.ground=0;f.coy=0;f.jb=0;f.jumps=1;SFX.jump();fxJump(f.x,f.y,false);f.jmpT=.1}else if(f.jumps>0&&(f.air||0)>.06){f.jumps--;f.vy=-500;f.jb=0;S.fx.push({k:'ring',x:f.x,y:f.y,r:20,t:.22});SFX.jump2();fxJump(f.x,f.y-4,true)}}
    if(K.dn&&!f.ground&&f.vy>-100)f.vy=Math.max(f.vy,640);
    if(K.a){K.a=0;doAtk(f)}if(K.s){K.s=0;doSkill(f)}if(K.u){K.u=0;doUlt(f)}}
  else{K.j=K.a=K.s=K.u=0}
  if(f.atk>0&&!f.atkHit&&f.atk<.14){f.atkHit=1;const ty=f.atkT||'mid',b=f.buff>0?2:0,pw=f.sk.pw,d=f.face;
    if(ty==='mid'){dmgAsset(f,f.x+d*26,f.y-20,30,5);for(const o of S.f)if(o!==f&&o.alive&&Math.abs(o.x-(f.x+d*26))<34&&Math.abs(o.y-f.y)<40)hit(f,o,(5+b)*pw,230,d,-.35)}
    else if(ty==='high'){dmgAsset(f,f.x+d*24,f.y-42,34,5);for(const o of S.f)if(o!==f&&o.alive&&!o.cr&&Math.abs(o.x-(f.x+d*22))<40&&o.y>f.y-85&&o.y<f.y+64)hit(f,o,(6+b)*pw,300,d*.45,-1)}
    else{dmgAsset(f,f.x+d*30,f.y-8,26,4);for(const o of S.f)if(o!==f&&o.alive&&o.ground&&Math.abs(o.x-(f.x+d*30))<46&&Math.abs(o.y-f.y)<14){hit(f,o,(4.5+b)*pw,150,d,-.12);o.stun=Math.max(o.stun,.55)}}}
  f.vy+=GR*dt;if(f.vy>900)f.vy=900;f.drop=K.dn===2||(K.dn&&f.crT>.28);
  if(f.on&&f.ground&&f.on.dx)f.x+=f.on.dx;const py=f.y,wasG=f.ground;f.x+=f.vx*dt;f.y+=f.vy*dt;f.ground=0;
  for(const p of PL){if(p.gone>0)continue;if(f.vy>=0&&py<=p.y+2&&f.y>=p.y&&f.x>p.x-6&&f.x<p.x+p.w+6&&(p.solid||!f.drop)){f.on=p;f.y=p.y;if(!wasG&&f.vy>260){dust(f.x,f.y,5);fxLand(f.x,f.y,Math.min(1,f.vy/700));f.landT=.16;SFX.land()}f.vy=0;f.ground=1;f.jumps=1}}
  if(f.ground){f.coy=.09;f.air=0}else{f.coy=Math.max(0,(f.coy||0)-dt);f.air=(f.air||0)+dt}
  if(f.stun>0&&Math.hypot(f.vx,f.vy)>520&&((S.t*40)|0)%2===0)P(f.x,f.y-20,0,0,.25,['#38bdf8','#f87171','#4ade80','#facc15'][f.i],15,0,'a',f.p.img);if(!S.sim)P(f.x,f.y-20,-f.vx*.15,-f.vy*.15,.18,'rgba(255,255,255,.55)',10+Math.min(14,Math.hypot(f.vx,f.vy)/80),0,'l');
  if(f.stun>0&&f.ground)f.vx*=.9;
  if(f.ultSt){const U=f.ultSt;U.t+=dt;if(U.t>.18){U.t=0;U.n++;const o=U.o;if(o&&o.alive){f.x=o.x-f.face*28;f.y=o.y;f.face=o.x>f.x?1:-1;hit(f,o,U.n>=4?9:5,U.n>=4?640:120,f.face,U.n>=4?-.7:-.15);f.vy=0}if(U.n>=4)f.ultSt=null}f.inv=Math.max(f.inv,.2)}
  if(f.rain){const R=f.rain;R.t+=dt;if(R.t>.12){R.t=0;R.n--;S.pj.push({x:f.x+f.face*rnd(30,220),y:-20,vx:rnd(-20,20),vy:420,r:14,dmg:8,kb:300,o:f,life:2,g:300,col:'#f97316',bomb:1,burstR:50});if(R.n<=0)f.rain=null}}
  if(f.x<ZONE.l||f.x>ZONE.r||f.y>ZONE.b||f.y<ZONE.t){die(f)}
}
function die(f){f.stocks--;S.fx.push({k:'ko',x:Math.max(30,Math.min(W-30,f.x)),y:Math.max(30,Math.min(H-30,f.y)),t:.7});S.shake=10*(fxq()>.6?1:.6);S.fz=.16;S.flash=.25;S.zp=.1;SFX.ko();fxKO(Math.max(10,Math.min(W-10,f.x)),Math.max(10,Math.min(H-10,f.y)),['#38bdf8','#f87171','#4ade80','#facc15'][f.i]);if(f===S.f[0])buzz([60,40,120]);pburst(Math.max(10,Math.min(W-10,f.x)),Math.max(10,Math.min(H-10,f.y)),30,['#38bdf8','#f87171','#4ade80','#facc15'][f.i],420);
  if(f.last&&f.last!==f)f.last.kills++;
  f.pct=0;f.vx=f.vy=0;f.stun=0;f.ultSt=null;f.rain=null;f.dash=0;f.buff=f.shield=f.counter=f.freeze=0;
  if(f.stocks<=0){f.alive=0;f.res=0}else{{const sol=PL.filter(p=>p.solid),q=sol[Math.floor(Math.random()*sol.length)]||PL[0];f.x=q.x+q.w/2+rnd(-q.w*.25,q.w*.25)}f.y=-40;f.res=0;f.inv=2.5;f.jumps=1}
  const left=S.f.filter(o=>o.stocks>0);if(left.length<=1&&!S.over)S.over={w:left[0]||null,t:0}}

function bot(f,dt){
  const A=f.ai,K=f.k;A.t-=dt;if(A.t>0)return;A.t=.09+Math.random()*.06;K.l=K.r=0;K.dn=0;
  if(!f.alive||f.res>0)return;const o=near(f);if(!o)return;
  const m=MN(f.x),onStage=f.x>m.x-10&&f.x<m.x+m.w+10;
  if(!onStage||f.y>m.y+30){const cx=m.x+m.w/2;if(f.x<cx)K.r=1;else K.l=1;if((f.vy>0||f.y>m.y)&&Math.random()<.5)K.j=1;if(f.sk.kind==='dash'&&f.y>m.y+60&&Math.random()<.2)K.s=1;return}
  const dx=o.x-f.x,dy=o.y-f.y,ad=Math.abs(dx);
  const edge=(f.x<m.x+30&&dx<0)||(f.x>m.x+m.w-30&&dx>0);
  if(ad>34&&!(edge&&f.pct>60)){if(dx>0)K.r=1;else K.l=1}else if(ad<20){if(dx>0)K.l=1;else K.r=1}
  if(f.face!==Math.sign(dx)&&ad>10&&!K.l&&!K.r){f.face=Math.sign(dx)}
  if(ad<46&&Math.abs(dy)<40&&Math.random()<.7)K.a=1;
  if(ad<260&&Math.abs(dy)<70&&Math.random()<.18)K.s=1;
  if(f.sk.kind==='heal'||f.sk.kind==='buff'||f.sk.kind==='shield'||f.sk.kind==='counter'){K.s=(f.pct>40||ad<80)&&Math.random()<.25?1:0}
  if(f.ult>=100&&ad<300&&Math.random()<.5)K.u=1;
  if(dy<-50&&Math.random()<.35)K.j=1;if(dy>40&&f.ground&&f.y<m.y-10)K.dn=2;
  if(ad<54&&Math.abs(dy)<30&&f.ground){if(o.cr&&Math.random()<.6){K.dn=1;K.a=1}else if(!o.cr&&o.ground&&Math.random()<.12){K.dn=1;K.a=1}}
  else if(ad<60&&dy<-30&&o.y>f.y-85&&Math.random()<.25){K.j=1;K.a=1}
  for(const p of S.pj)if(p.o!==f&&!p.bomb&&Math.abs(p.x-f.x)<150&&Math.sign(f.x-p.x)===Math.sign(p.vx)&&Math.abs(p.y-(f.y-18))<26&&Math.random()<.55)K.dn=1;
  if(o.res>0)K.l=K.r=0}

function proj(dt){
  S.pj=S.pj.filter(p=>{p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.pull&&p.life>0)for(const a of S.as){if(!a.dead&&Math.hypot(a.x-p.x,a.y-12-p.y)<p.r+14){dmgAsset(p.o,a.x,a.y-12,2,p.dmg*.8);if(!p.pierce)p.life=0;break}}
    
    for(const o of S.f){if(o===p.o||!o.alive||o.res>0)continue;if(p.hits&&p.hits.has(o))continue;if(o.cr&&p.y<o.y-12&&!p.bomb)continue;if(Math.hypot(o.x-p.x,o.y-p.y)<p.r+16){
      if(o.shield>0&&!p.pierce){p.o=o;p.vx*=-1;p.life=1;S.fx.push({k:'txt',x:o.x,y:o.y-40,s:'สะท้อน!',t:.4});continue}
      if(p.pull){o.vx=-Math.sign(p.vx)*480;o.vy=-60;o.stun=.4;o.pct+=p.dmg;p.life=0}
      else{hit(p.o,o,p.dmg,p.kb,Math.sign(p.vx)||1,-.4);if(p.bomb)burst(p.o,p.x,p.y,p.burstR||55,p.dmg*.6,260);if(p.hits)p.hits.add(o);else p.life=0}}}
    if(p.bomb&&p.life>0){for(const pl of PL){if(pl.gone>0)continue;if(p.vy>0&&p.x>pl.x&&p.x<pl.x+pl.w&&p.y>pl.y-4&&p.y<pl.y+14){burst(p.o,p.x,pl.y,p.burstR||55,p.dmg,260);p.life=0}}}
    return p.life>0&&p.x>-200&&p.x<W+200&&p.y<H+200});
  S.tr=S.tr.filter(t=>{t.life-=dt;if(t.hole){t.t+=dt;for(const o of S.f)if(o!==t.o&&o.alive){const d=Math.hypot(o.x-t.x,o.y-t.y);if(d<170){o.vx+=(t.x-o.x)*6*dt;o.vy+=(t.y-o.y)*6*dt}}if(t.life<=0)burst(t.o,t.x,t.y,100,18,560);return t.life>0}
    for(const o of S.f)if(o!==t.o&&o.alive&&o.res<=0&&Math.hypot(o.x-t.x,o.y-t.y)<24){hit(t.o,o,t.dmg,320,o.x-t.x||1,-1);S.fx.push({k:'ring',x:t.x,y:t.y,r:40,t:.3});return false}return t.life>0});
  S.su=S.su.filter(s=>{s.life-=dt;s.t+=dt;s.x+=(s.o.x-s.o.face*30-s.x)*dt*3;s.y+=(s.o.y-60-s.y)*dt*3;if(s.t>.7){s.t=0;const o=near(s.o);if(o)S.pj.push({x:s.x,y:s.y,vx:Math.sign(o.x-s.x)*480,vy:(o.y-s.y)*1.2,r:7,dmg:s.dmg,kb:150,o:s.o,life:1.1,g:0,col:'#93c5fd'})}return s.life>0})}

function partStep(dt){pstep(dt);if(S.zp>0)S.zp=Math.max(0,S.zp-dt*.5);if(S.hurtFx>0)S.hurtFx-=dt}
function camStep(dt){const L=S.f.filter(f=>f.alive&&f.res<=0&&f.x>-60&&f.x<W+60);if(!L.length)return;let a=1e9,b=-1e9,c=1e9,d=-1e9,lead=0;L.forEach(f=>{a=Math.min(a,f.x);b=Math.max(b,f.x);c=Math.min(c,f.y-40);d=Math.max(d,f.y);lead+=f.vx});lead=Math.max(-40,Math.min(40,lead/L.length*.1));
  const vw=S.vw||W,vh=S.vh||H,por=S.por;let tz=Math.max(por?.7:1,Math.min(1.35,Math.min(vw/(b-a+(por?200:330)),vh/(d-c+230)))),tx=Math.max(W/2-(por?230:110),Math.min(W/2+(por?230:110),(a+b)/2+lead)),ty=Math.max(H/2-70,Math.min(H/2+50,(c+d)/2));
  const w=S.over&&S.over.w;if(w&&w.alive&&w.res<=0){tx=Math.max(W/2-200,Math.min(W/2+200,w.x));ty=w.y-26;tz=Math.min(1.55,tz*1.3)}
  const k=Math.min(1,dt*(w?2.2:4));S.cam.x+=(tx-S.cam.x)*k;S.cam.y+=(ty-S.cam.y)*k;S.cam.z+=(tz-S.cam.z)*k}
function step(dt){if(!S||S.over&&S.over.t>2)return;
  if(S.flash>0)S.flash-=dt;partStep(dt);
  if(S.fz>0){S.fz-=dt;return}
  S.t+=dt;if(!S.sim)camStep(dt);
  envStep(dt);
  for(const p of PL)if(p.amp){const nx=p.ox+Math.sin(S.t*p.sp+p.ph)*p.amp;p.dx=nx-p.x;p.x=nx}
  for(const f of S.f){if(f.bot&&!S.over)bot(f,dt);sim(f,dt)}
  proj(dt);S.fx=S.fx.filter(e=>(e.t-=dt)>0);S.shake=Math.max(0,S.shake-dt*30);
  if(S.over)S.over.t+=dt;if(S.t>240&&!S.over){const b=S.f.slice().sort((a,c)=>(c.stocks-a.stocks)||(a.pct-c.pct))[0];S.over={w:b,t:0}}}

/* ---------- UI ---------- */
let root,cv,cx,raf=0,last=0,OBS=false;try{OBS=localStorage.getItem('smObs')==='1'}catch(e){}
const CSS=`#smRoot{position:fixed;inset:0;z-index:9990;background:#070b18;color:#fff;font-family:system-ui,"Noto Sans Thai",sans-serif;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none;--ub:clamp(50px,13vmin,78px);--sc:1;--op:.65;--gap:1.3;--u:calc(var(--ub)*var(--sc))}
#smRoot *{box-sizing:border-box}
#smRoot.play{touch-action:none}
#smRoot canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#smRoot button{font-family:inherit;color:#fff;cursor:pointer}
#smRoot .sm-ctl{position:absolute;inset:0;pointer-events:none;z-index:3;touch-action:none}
#smRoot .sm-ctl>*{pointer-events:auto}
#smRoot .sm-jz{position:absolute;left:0;bottom:0;width:48%;height:66%;touch-action:none}
#smRoot.lh .sm-jz{left:auto;right:0}
#smRoot .sm-jb{position:absolute;width:calc(var(--u)*2.15);height:calc(var(--u)*2.15);border-radius:50%;border:2px solid rgba(148,163,184,.7);background:radial-gradient(circle,rgba(15,23,42,.2),rgba(15,23,42,.55));transform:translate(-50%,-50%);transition:opacity .15s;opacity:calc(var(--op)*.85);color:rgba(226,232,240,.7);font-size:calc(var(--u)*.28)}
#smRoot .sm-jb.on{opacity:1}
#smRoot .sm-jb b{position:absolute;font-weight:400}
#smRoot .sm-jb .u{top:4%;left:50%;transform:translateX(-50%)}#smRoot .sm-jb .d{bottom:4%;left:50%;transform:translateX(-50%)}#smRoot .sm-jb .l{left:7%;top:50%;transform:translateY(-50%)}#smRoot .sm-jb .r{right:7%;top:50%;transform:translateY(-50%)}
#smRoot .sm-jk{position:absolute;left:50%;top:50%;width:calc(var(--u)*.95);height:calc(var(--u)*.95);margin:calc(var(--u)*-.475) 0 0 calc(var(--u)*-.475);border-radius:50%;background:rgba(248,250,252,.85);border:2px solid #fde047;box-shadow:0 2px 10px rgba(0,0,0,.5)}
#smRoot .sm-b{position:absolute;border-radius:50%;border:2px solid rgba(148,163,184,.8);background:rgba(15,23,42,.6);color:#fff;font-size:calc(var(--u)*.4);touch-action:none;padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;opacity:var(--op);transition:transform .06s,background .06s}
#smRoot .sm-b small{font-size:calc(var(--u)*.17);opacity:.9;margin-top:1px}
#smRoot .sm-b.on,#smRoot .sm-b:active{background:rgba(253,224,71,.38);border-color:#fde047;transform:scale(.92);opacity:1}
#smRoot .sm-b.rd{border-color:#fde047;box-shadow:0 0 14px #fde047}
#smRoot .sm-b[data-smt=a]{width:calc(var(--u)*1.18);height:calc(var(--u)*1.18);right:calc(10px + env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom))}
#smRoot .sm-b[data-smt=j]{width:var(--u);height:var(--u);right:calc(var(--u)*var(--gap) + 12px + env(safe-area-inset-right));bottom:calc(10px + env(safe-area-inset-bottom))}
#smRoot .sm-b[data-smt=s]{width:var(--u);height:var(--u);right:calc(10px + env(safe-area-inset-right));bottom:calc(var(--u)*var(--gap) + 16px + env(safe-area-inset-bottom))}
#smRoot .sm-b[data-smt=u]{width:calc(var(--u)*.92);height:calc(var(--u)*.92);right:calc(var(--u)*var(--gap)*.95 + 12px + env(safe-area-inset-right));bottom:calc(var(--u)*var(--gap) + 20px + env(safe-area-inset-bottom))}
#smRoot.lh .sm-b[data-smt=a]{right:auto;left:calc(10px + env(safe-area-inset-left))}
#smRoot.lh .sm-b[data-smt=j]{right:auto;left:calc(var(--u)*var(--gap) + 12px + env(safe-area-inset-left))}
#smRoot.lh .sm-b[data-smt=s]{right:auto;left:calc(10px + env(safe-area-inset-left))}
#smRoot.lh .sm-b[data-smt=u]{right:auto;left:calc(var(--u)*var(--gap)*.95 + 12px + env(safe-area-inset-left))}
#smRoot[data-pre=wide]{--gap:1.55}#smRoot[data-pre=compact]{--gap:1.12}
#smRoot .sm-x{width:44px;height:44px;border-radius:12px;border:1px solid #64748b;background:rgba(15,23,42,.8);font-size:16px;padding:0;flex:none}
#smRoot .sm-tp{position:absolute;z-index:6;top:calc(8px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));display:flex;gap:6px;opacity:.9}
#smRoot .sm-tp .sm-ob{width:auto;padding:0 10px;font-size:12px}
#smRoot .sm-rot{position:absolute;z-index:30;inset:0;background:rgba(7,11,24,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px}
#smRoot .sm-rot .ph{font-size:64px;animation:smrot 1.8s ease-in-out infinite}
@keyframes smrot{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(-90deg)}}
@media (orientation:portrait){#smRoot{--ub:clamp(50px,15vw,76px)}}
/* menus */
#smRoot .sm-scr{position:absolute;inset:0;display:flex;flex-direction:column;background:radial-gradient(120% 90% at 50% 0%,#17254a,#070b18 70%);animation:smin .22s ease-out}
@keyframes smin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#smRoot .sm-hd{display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) calc(12px + env(safe-area-inset-right)) 6px calc(12px + env(safe-area-inset-left));flex:none}
#smRoot .sm-hd h2{margin:0;font-size:clamp(16px,4.6vmin,22px);flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#smRoot .sm-dots{display:flex;gap:5px}#smRoot .sm-dots i{width:8px;height:8px;border-radius:50%;background:#334155}#smRoot .sm-dots i.on{background:#fde047}
#smRoot .sm-body{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:4px calc(12px + env(safe-area-inset-right)) 8px calc(12px + env(safe-area-inset-left))}
#smRoot .sm-foot{flex:none;display:flex;gap:8px;padding:8px calc(12px + env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left));background:linear-gradient(transparent,rgba(7,11,24,.95) 35%)}
#smRoot .sm-btn{min-height:48px;padding:0 18px;border-radius:14px;border:1.5px solid #64748b;background:#1e293b;color:#fff;font-size:15px;font-weight:700;flex:1}
#smRoot .sm-btn.pri{border-color:#fde047;background:linear-gradient(#a16207,#713f12)}
#smRoot .sm-btn:disabled{opacity:.4}
#smRoot .sm-btn.on{border-color:#fde047;background:#713f12}
#smRoot .sm-big{display:flex;flex-direction:column;gap:12px;max-width:420px;width:100%;margin:auto}
#smRoot .sm-big .sm-btn{min-height:58px;font-size:17px;text-align:left;padding:0 20px}
#smRoot .sm-logo{font-size:clamp(28px,9vmin,46px);font-weight:900;letter-spacing:2px;text-align:center;background:linear-gradient(#fde047,#f97316);-webkit-background-clip:text;background-clip:text;color:transparent;margin:0 0 4px}
#smRoot .sm-sub{font-size:12px;opacity:.75;text-align:center;margin-bottom:6px}
#smRoot .sm-sel{display:grid;grid-template-columns:minmax(0,1fr) minmax(190px,32%);gap:10px;height:100%}
#smRoot .sm-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:7px;align-content:start;grid-auto-rows:max-content;overflow-y:auto;touch-action:pan-y;padding-bottom:4px;min-height:0}
#smRoot .sm-t{display:flex;flex-direction:column;height:auto;position:relative;border-radius:12px;overflow:hidden;border:2px solid #263248;background:#0f172a;padding:0;text-align:center;font-size:11px;min-height:0;transition:transform .1s}
#smRoot .sm-t img{width:100%;aspect-ratio:1;object-fit:cover;display:block;flex:none}
#smRoot .sm-t span{display:block;padding:3px 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#smRoot .sm-t.on{border-color:#fde047;transform:scale(1.04);box-shadow:0 0 14px rgba(253,224,71,.45)}
#smRoot .sm-info{background:rgba(15,23,42,.8);border:1px solid #334155;border-radius:14px;padding:10px;overflow-y:auto;min-height:0;font-size:12.5px;line-height:1.5}
#smRoot .sm-info img{width:84px;height:84px;border-radius:14px;object-fit:cover;float:left;margin:0 10px 6px 0;border:2px solid #fde047}
#smRoot .sm-info h3{margin:0 0 2px;font-size:16px}
#smRoot .sm-bar{height:6px;background:#1e293b;border-radius:3px;margin:3px 0 7px;overflow:hidden}#smRoot .sm-bar i{display:block;height:100%;background:#38bdf8}
#smRoot .sm-seg{display:flex;gap:8px;margin:8px 0;flex-wrap:wrap}#smRoot .sm-seg .sm-btn{flex:1 1 140px}
#smRoot h4{margin:14px 0 4px;font-size:13px;color:#fde047;letter-spacing:.5px}
#smRoot .sm-st{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
#smRoot .sm-sc{border-radius:12px;border:2px solid #263248;background:linear-gradient(135deg,#1e293b,#0f172a);padding:0;min-height:76px;text-align:left;overflow:hidden;position:relative;font-size:13px;font-weight:700}
#smRoot .sm-sc span{position:absolute;left:10px;bottom:8px;text-shadow:0 1px 4px #000}#smRoot .sm-sc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.7}
#smRoot .sm-sc.on{border-color:#fde047;box-shadow:0 0 14px rgba(253,224,71,.45)}
#smRoot .sm-ov{position:absolute;inset:0;z-index:20;background:rgba(3,6,16,.78);display:flex;align-items:center;justify-content:center;padding:calc(10px + env(safe-area-inset-top)) 12px calc(10px + env(safe-area-inset-bottom));animation:smin .18s}
#smRoot .sm-card{background:#0f172a;border:1px solid #475569;border-radius:18px;padding:14px;width:min(94vw,440px);max-height:100%;overflow-y:auto;touch-action:pan-y;display:flex;flex-direction:column;gap:9px}
#smRoot .sm-card h3{margin:0;font-size:19px;text-align:center}
#smRoot .sm-row{display:flex;align-items:center;gap:10px;font-size:13px}#smRoot .sm-row label{flex:0 0 88px}
#smRoot .sm-row input[type=range]{flex:1;min-width:0;height:34px;accent-color:#fde047}
#smRoot .sm-res{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
#smRoot .sm-rc{background:#111c33;border:2px solid #263248;border-radius:12px;padding:8px;text-align:center;font-size:12px}#smRoot .sm-rc.w{border-color:#fde047}
#smRoot .sm-rc img{width:54px;height:54px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 4px}
@media (orientation:portrait){#smRoot .sm-sel{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}#smRoot .sm-info{max-height:34vh}}
@media (max-height:430px) and (orientation:landscape){#smRoot .sm-btn{min-height:44px}#smRoot .sm-big .sm-btn{min-height:46px;font-size:15px}#smRoot .sm-big{gap:8px}#smRoot .sm-logo{font-size:26px}#smRoot .sm-t{min-height:0}#smRoot .sm-gr{grid-template-columns:repeat(auto-fill,minmax(64px,1fr))}}`;
const SAFE={css:0,t:0};
function measureSafe(){try{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top)';document.body.appendChild(d);SAFE.css=parseFloat(getComputedStyle(d).paddingTop)||0;d.remove()}catch(e){}}
const $=(sel,el)=>(el||root).querySelector(sel);
const isTouch=()=>{try{return matchMedia('(pointer:coarse)').matches||('ontouchstart' in window)}catch(e){return false}};
const portrait=()=>innerHeight>innerWidth*1.05;
const roleN=sk=>{try{return LK.ROLES[sk.role].n}catch(e){return sk.role}};
let UI={step:'main',sel:null,ffa:false};
const listChars=()=>RGP.map((p,i)=>({p,i})).filter(x=>!x.p.pcm&&!x.p.codeOnly);
function scr(title,body,foot,step,back){const dots=['sel','match','stage'].map((k,i)=>`<i class="${['sel','match','stage'].indexOf(step)>=i?'on':''}"></i>`).join('');
  root.className='';root.classList.toggle('lh',CFG.hand==='L');
  root.innerHTML=`<div class="sm-scr"><div class="sm-hd">${back?'<button class="sm-x" data-act="back" aria-label="Back">‹</button>':''}<h2>${title}</h2>${['sel','match','stage'].includes(step)?`<div class="sm-dots">${dots}</div>`:''}<button class="sm-x" data-smx aria-label="Close">✕</button></div><div class="sm-body">${body}</div>${foot?`<div class="sm-foot">${foot}</div>`:''}</div>`;
  $('[data-smx]').onclick=close;const bk=$('[data-act=back]');if(bk)bk.onclick=back}
function pickUI(){UI.step='main';
  scr('🥊 Smash 49',`<div class="sm-big"><div class="sm-logo">SMASH 49</div><div class="sm-sub">ยิ่งโดนตียิ่งกระเด็นไกล · ตกขอบเสียสต็อก · ทุกตัวมีสกิลและไม้ตายเฉพาะตัว</div>
    <button class="sm-btn pri" data-go="sel">▶ เริ่มเล่น<br><small style="font-weight:400;opacity:.8">เลือกตัวละคร · โหมด · สนาม</small></button>
    <button class="sm-btn" data-go="ctl">🎮 ตั้งค่าปุ่มสัมผัส</button><button class="sm-btn" data-go="how">❓ วิธีเล่น</button><button class="sm-btn" data-smx2>✕ กลับเมนูเกม</button></div>`,'',null,null);
  $('[data-smx2]').onclick=close;$('[data-go=sel]').onclick=selUI;$('[data-go=ctl]').onclick=()=>ctlPanel(()=>{});$('[data-go=how]').onclick=howUI}
function howUI(){const ov=document.createElement('div');ov.className='sm-ov';ov.innerHTML=`<div class="sm-card"><h3>วิธีเล่น</h3><div style="font-size:13px;line-height:1.6">• ตีให้อีกฝ่ายได้ดาเมจ % — ยิ่งสูงยิ่งกระเด็นไกล<br>• ตกออกนอกขอบจอเสียสต็อก 1 จาก 3 · เหลือคนสุดท้ายชนะ<br>• <b>👊 โจมตี</b> (กดค้างทิศล่างเพื่อโจมตีต่ำ · กลางอากาศโจมตีสูง)<br>• <b>⤒ กระโดด</b> (กระโดดสองชั้นได้) · <b>✨ สกิล</b> · <b>💥 ไม้ตาย</b> (เมื่อเต็มแถบ)<br>• คีย์บอร์ด: ←→/A D เดิน · ↑/W/Space กระโดด · ↓/S ย่อ · J โจมตี · K สกิล · L ไม้ตาย · Esc หยุดเกม</div><button class="sm-btn pri" data-ok>ตกลง</button></div>`;root.appendChild(ov);ov.querySelector('[data-ok]').onclick=()=>ov.remove()}
function selUI(){UI.step='sel';const list=listChars();
  scr('เลือกตัวละคร',`<div class="sm-sel"><div class="sm-gr">${list.map(x=>`<button class="sm-t${UI.sel===x.i?' on':''}" data-smi="${x.i}"><img loading="lazy" src="${x.p.img}" alt=""><span>${x.p.name.split(' ')[0]}</span></button>`).join('')}</div><aside class="sm-info" id="smInfo">แตะตัวละครเพื่อดูข้อมูล</aside></div>`,`<button class="sm-btn pri" data-smnext ${UI.sel==null?'disabled':''}>ถัดไป ›</button>`,'sel',pickUI);
  const info=i=>{const p=RGP[i],sk=skillOf(p),st=statsOf(p);$('#smInfo').innerHTML=`<img src="${p.img}" alt=""><h3>${p.name}</h3><div style="opacity:.8">${roleN(sk)}</div><div style="clear:both"></div><div><b>${sk.si} ${sk.sn}</b> <span style="opacity:.7">(${SKN[sk.kind]})</span></div><div><b>${sk.ui} ${sk.un}</b> <span style="opacity:.7">ไม้ตาย</span></div><div style="margin-top:6px">น้ำหนัก<div class="sm-bar"><i style="width:${Math.min(100,st.w*60)}%"></i></div>ความเร็ว<div class="sm-bar"><i style="width:${Math.min(100,st.sp*60)}%;background:#4ade80"></i></div></div>`};
  if(UI.sel!=null)info(UI.sel);
  root.querySelectorAll('[data-smi]').forEach(b=>b.onclick=()=>{UI.sel=+b.dataset.smi;root.querySelectorAll('[data-smi]').forEach(x=>x.classList.toggle('on',x===b));info(UI.sel);const n=$('[data-smnext]');n.disabled=false});
  $('[data-smnext]').onclick=()=>{if(UI.sel!=null)matchUI()}}
function matchUI(){UI.step='match';
  scr('ตั้งค่าแมตช์',`<h4>โหมด</h4><div class="sm-seg"><button class="sm-btn${UI.ffa?'':' on'}" data-smm="0">⚔ 1v1<br><small style="font-weight:400">สู้ตัวต่อตัว</small></button><button class="sm-btn${UI.ffa?' on':''}" data-smm="1">💥 FFA 4 คน<br><small style="font-weight:400">ทุกคนสู้กันเอง</small></button></div>
    <h4>ผู้เล่น</h4><div class="sm-seg"><button class="sm-btn${OBS?'':' on'}" data-smo="0">🎮 ฉันควบคุมเอง</button><button class="sm-btn${OBS?' on':''}" data-smo="1">👁️ Observe (บอทเล่นแทน)</button></div>
    <div style="font-size:12px;opacity:.75;line-height:1.6;margin-top:8px">กติกา: สต็อกคนละ 3 · เวลา 4 นาที (หมดเวลาตัดสินด้วยสต็อกและ %) · แต่ละแมตช์สุ่มรูปแบบแท่นและอีเวนต์ใหม่</div>`,`<button class="sm-btn pri" data-smnext>ถัดไป ›</button>`,'match',selUI);
  root.querySelectorAll('[data-smm]').forEach(b=>b.onclick=()=>{UI.ffa=b.dataset.smm==='1';root.querySelectorAll('[data-smm]').forEach(x=>x.classList.toggle('on',x===b))});
  root.querySelectorAll('[data-smo]').forEach(b=>b.onclick=()=>{OBS=b.dataset.smo==='1';try{localStorage.setItem('smObs',OBS?'1':'0')}catch(e){}root.querySelectorAll('[data-smo]').forEach(x=>x.classList.toggle('on',x===b))});
  $('[data-smnext]').onclick=stageUI}
function stageUI(){UI.step='stage';
  scr('เลือกสนาม',`<div class="sm-st"><button class="sm-sc${MAPSEL==='rnd'?' on':''}" data-smmap="rnd"><span>🎲 สุ่มสนาม</span></button>${MAPS.map(m=>`<button class="sm-sc${MAPSEL===m.id?' on':''}" data-smmap="${m.id}" style="background:linear-gradient(135deg,hsl(${hash(m.id)%360},40%,24%),#0f172a)"><img src="img/sm/${m.id}.jpg" alt="" onerror="this.remove()"><span>${m.n}</span></button>`).join('')}</div><div style="font-size:12px;opacity:.7;margin-top:10px">ทุกแมตช์สุ่มตำแหน่งแท่น · แท่นเคลื่อนที่ · ธีมฟ้า · แรงโน้มถ่วง</div>`,`<button class="sm-btn pri" data-smgo>⚔ เริ่มต่อสู้</button>`,'stage',matchUI);
  root.querySelectorAll('[data-smmap]').forEach(b=>b.onclick=()=>{MAPSEL=b.dataset.smmap;root.querySelectorAll('[data-smmap]').forEach(x=>x.classList.toggle('on',x===b))});
  $('[data-smgo]').onclick=()=>{if(UI.sel==null)return;const pool=listChars().map(x=>x.i).filter(i=>i!==UI.sel).sort(()=>Math.random()-.5);run([UI.sel,...pool],UI.ffa)}}
/* touch-control settings (shared by main menu and pause menu) */
function applyCfg(){if(!root)return;root.style.setProperty('--op',CFG.op);root.style.setProperty('--sc',CFG.sz);root.classList.toggle('lh',CFG.hand==='L');root.dataset.pre=CFG.preset;const jb=$('[data-smjb]');if(jb&&root._idle)root._idle()}
function ctlPanel(done){const ov=document.createElement('div');ov.className='sm-ov';ov.style.zIndex=40;
  const seg=(k,opts)=>opts.map(o=>`<button class="sm-btn${CFG[k]===o[0]?' on':''}" data-k="${k}" data-v="${o[0]}" style="min-height:42px;font-size:13px;padding:0 8px">${o[1]}</button>`).join('');
  ov.innerHTML=`<div class="sm-card"><h3>🎮 ตั้งค่าปุ่มสัมผัส</h3>
   <div class="sm-row"><label>ความโปร่งใส</label><input type="range" min="25" max="100" value="${Math.round(CFG.op*100)}" data-r="op"></div>
   <div class="sm-row"><label>ขนาดปุ่ม</label><input type="range" min="75" max="135" value="${Math.round(CFG.sz*100)}" data-r="sz"></div>
   <div class="sm-row"><label>มือที่ถนัด</label><div class="sm-seg" style="margin:0;flex:1">${seg('hand',[['R','ขวา'],['L','ซ้าย']])}</div></div>
   <div class="sm-row"><label>ตำแหน่งปุ่ม</label><div class="sm-seg" style="margin:0;flex:1">${seg('preset',[['std','มาตรฐาน'],['wide','กว้าง'],['compact','ชิด']])}</div></div>
   <div class="sm-row"><label>สั่น</label><div class="sm-seg" style="margin:0;flex:1">${seg('hap',[[1,'เปิด'],[0,'ปิด']])}</div></div>
   <div class="sm-row"><label>เอฟเฟกต์</label><div class="sm-seg" style="margin:0;flex:1">${seg('fx',[['auto','อัตโนมัติ'],['high','สูง'],['low','ประหยัด']])}</div></div>
   <div style="font-size:11px;opacity:.65">การสั่นใช้ได้เฉพาะเบราว์เซอร์ที่รองรับ (iPhone Safari ไม่รองรับ) · บันทึกอัตโนมัติ</div><button class="sm-btn pri" data-ok>เสร็จ</button></div>`;
  root.appendChild(ov);const refresh=()=>{ov.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',String(CFG[b.dataset.k])===b.dataset.v))};
  ov.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{CFG[r.dataset.r]=+r.value/100;saveCfg();applyCfg()});
  ov.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;CFG[k]=(k==='hap')?+v:v;saveCfg();applyCfg();refresh();if(k==='hap'&&CFG.hap)buzz(30)});
  ov.querySelector('[data-ok]').onclick=()=>{ov.remove();done&&done()}}
const KEYS={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'j',w:'j',' ':'j',ArrowDown:'dn',s:'dn',j:'a',k:'s',l:'u'};
function kd(e){if(!S||S.sim||!root)return;if((e.key==='Escape'||e.key==='p')&&root.classList.contains('play')){e.preventDefault();togglePause();return}if(S.paused)return;const k=KEYS[e.key]||KEYS[(e.key||'').toLowerCase()];if(!k)return;const f=S.f[0];if(f.bot)return;f.k[k]=1;e.preventDefault()}
function ku(e){if(!S||!root)return;const k=KEYS[e.key]||KEYS[(e.key||'').toLowerCase()];if(k==='l'||k==='r'||k==='dn')S.f[0].k[k]=0}
function clearInput(){if(S){const K=S.f[0].k;K.l=K.r=K.dn=K.j=K.a=K.s=K.u=0}}
function togglePause(force){if(!S||!root||S.over)return;const want=force==null?!S.paused:force;if(want===!!S.paused)return;S.paused=want;clearInput();
  let ov=$('.sm-pm');if(ov)ov.remove();if(!want){last=performance.now();return}
  ov=document.createElement('div');ov.className='sm-ov sm-pm';ov.innerHTML=`<div class="sm-card"><h3>⏸ หยุดเกม</h3><button class="sm-btn pri" data-r="res">▶ เล่นต่อ</button><button class="sm-btn" data-r="ctl">🎮 ตั้งค่าปุ่มสัมผัส</button><button class="sm-btn" data-r="snd">${MUTE?'🔇 เสียง: ปิด':'🔊 เสียง: เปิด'}</button><button class="sm-btn" data-r="rs">🔁 เริ่มแมตช์ใหม่</button><button class="sm-btn" data-r="menu">🏠 กลับเมนู Smash</button></div>`;root.appendChild(ov);
  ov.querySelector('[data-r=res]').onclick=()=>togglePause(false);ov.querySelector('[data-r=ctl]').onclick=()=>ctlPanel();
  ov.querySelector('[data-r=snd]').onclick=e=>{MUTE=!MUTE;try{localStorage.setItem('smMute',MUTE?'1':'0')}catch(x){}e.target.textContent=MUTE?'🔇 เสียง: ปิด':'🔊 เสียง: เปิด';const m=$('[data-smmu]');if(m)m.textContent=MUTE?'🔇':'🔊'};
  ov.querySelector('[data-r=rs]').onclick=()=>rematch();ov.querySelector('[data-r=menu]').onclick=()=>{S=null;cancelAnimationFrame(raf);pickUI()}}
function rematch(){const me=S.f[0];const ids=[RGP.indexOf(me.p),...RGP.map((p,i)=>i).filter(i=>RGP[i]!==me.p&&!RGP[i].pcm&&!RGP[i].codeOnly).sort(()=>Math.random()-.5)];run(ids,S.ffa)}
function checkOrient(){if(!root||!S||!root.classList.contains('play'))return;const need=isTouch()&&portrait()&&!S.portOK;let ov=$('.sm-rot');
  if(need&&!ov){ov=document.createElement('div');ov.className='sm-rot';const canLock=!!(screen.orientation&&screen.orientation.lock&&document.documentElement.requestFullscreen);
    ov.innerHTML=`<div class="ph">📱</div><div style="font-size:19px;font-weight:800">หมุนเครื่องเป็นแนวนอน</div><div style="font-size:13px;opacity:.8;max-width:300px;line-height:1.6">Smash เล่นสบายที่สุดในแนวนอน เกมหยุดไว้ให้ระหว่างนี้</div>${canLock?'<button class="sm-btn" data-lock style="flex:none;max-width:300px;width:100%">ลองล็อกแนวนอน</button>':''}<button class="sm-btn pri" data-stay style="flex:none;max-width:300px;width:100%">เล่นแนวตั้งต่อ</button><div data-lm style="font-size:11px;opacity:.7"></div>`;root.appendChild(ov);S.rotPause=!S.paused;S.paused=true;clearInput();
    ov.querySelector('[data-stay]').onclick=()=>{S.portOK=1;checkOrient()};const lk=ov.querySelector('[data-lock]');if(lk)lk.onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){ov.querySelector('[data-lm]').textContent='เบราว์เซอร์นี้ไม่รองรับการล็อกหน้าจอ — หมุนเครื่องเอง'}}}
  else if(!need&&ov){ov.remove();if(S.rotPause){S.paused=false;S.rotPause=0;last=performance.now()}}}
function run(ids,ffa){start(ids,ffa,false,MAPSEL);S.f[0].bot=OBS;measureSafe();root.className='play';root.dataset.pre=CFG.preset;
  root.innerHTML=`<canvas></canvas><div class="sm-tp"><button class="sm-x sm-ob" data-smob>👁️ Observe</button><button class="sm-x" data-smmu>🔊</button><button class="sm-x" data-smps aria-label="Pause">⏸</button></div><div class="sm-ctl"><div class="sm-jz" data-smjz><div class="sm-jb" data-smjb><b class="u">▲</b><b class="d">▼</b><b class="l">◀</b><b class="r">▶</b><div class="sm-jk"></div></div></div><button class="sm-b" data-smt="j">⤒<small>กระโดด</small></button><button class="sm-b" data-smt="a">👊<small>โจมตี</small></button><button class="sm-b" data-smt="s" id="smS">✨<small>สกิล</small></button><button class="sm-b" data-smt="u" id="smU">💥<small>ไม้ตาย</small></button></div>`;
  applyCfg();cv=$('canvas');cx=cv.getContext('2d');fit();TX=null;
  const ob=$('[data-smob]'),mu=$('[data-smmu]'),ctl=$('.sm-ctl');
  const setOb=v=>{OBS=v;try{localStorage.setItem('smObs',v?'1':'0')}catch(e){}S.f[0].bot=!!v;ob.style.borderColor=v?'#fde047':'#64748b';ob.style.color=v?'#fde047':'#fff';ctl.style.opacity=v?.35:1;ctl.style.pointerEvents=v?'none':'auto';if(v)S.f[0].k={l:0,r:0,j:0,a:0,s:0,u:0}};
  ob.onclick=()=>setOb(!OBS);setOb(OBS);$('[data-smps]').onclick=()=>togglePause(true);
  const sm=()=>{mu.textContent=MUTE?'🔇':'🔊'};sm();mu.onclick=()=>{MUTE=!MUTE;try{localStorage.setItem('smMute',MUTE?'1':'0')}catch(e){}sm();ac()};ac();SFX.go();
  root.addEventListener('contextmenu',e=>e.preventDefault());root.addEventListener('gesturestart',e=>e.preventDefault());
  root.querySelectorAll('[data-smt]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();if(S.paused)return;S.f[0].k[b.dataset.smt]=1;b.classList.add('on');if(CFG.hap)buzz(8)});['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>b.classList.remove('on')))});
  {const zn=$('[data-smjz]'),jb=$('[data-smjb]'),jk=jb.querySelector('.sm-jk');let pid=null,ox=0,oy=0,latch=0;
    const idle=()=>{const r=zn.getBoundingClientRect(),w=jb.offsetWidth||120;jb.style.left=(root.classList.contains('lh')?r.width-16-w/2:16+w/2)+'px';jb.style.top=(r.height-18-w/2)+'px';jk.style.transform='';jb.classList.remove('on')};root._idle=idle;
    const clr=()=>{const K=S&&S.f[0].k;if(K){K.l=K.r=K.dn=0}latch=0;idle()};
    const upd=e=>{const w=jb.offsetWidth||120,R=w*.42;let vx=(e.clientX-ox)/R,vy=(e.clientY-oy)/R;const m=Math.hypot(vx,vy);if(m>1){vx/=m;vy/=m}
      jk.style.transform=`translate(${vx*R}px,${vy*R}px)`;const K=S.f[0].k;K.l=vx<-.3?1:0;K.r=vx>.3?1:0;K.dn=vy>.55&&Math.abs(vx)<.8?1:0;
      if(vy<-.6&&Math.abs(vx)<.9){if(!latch){latch=1;K.j=1}}else if(vy>-.3)latch=0};
    zn.addEventListener('pointerdown',e=>{if(pid!==null||S.paused)return;e.preventDefault();pid=e.pointerId;try{zn.setPointerCapture(pid)}catch(x){}const r=zn.getBoundingClientRect();jb.classList.add('on');ox=e.clientX;oy=e.clientY;jb.style.left=(e.clientX-r.left)+'px';jb.style.top=(e.clientY-r.top)+'px';jk.style.transform=''});
    zn.addEventListener('pointermove',e=>{if(e.pointerId===pid)upd(e)});
    ['pointerup','pointercancel','lostpointercapture'].forEach(t=>zn.addEventListener(t,e=>{if(e.pointerId!==pid)return;pid=null;clr()}));
    idle();addEventListener('resize',idle)}
  const s0=S.f[0].sk;$('#smS').firstChild.nodeValue=s0.si;$('#smU').firstChild.nodeValue=s0.ui;
  S.paused=false;checkOrient();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function fit(){if(!root)return;const v=window.visualViewport;if(v&&(Math.abs(v.width-innerWidth)>2||Math.abs(v.height-innerHeight)>2)){root.style.inset='auto';root.style.left=v.offsetLeft+'px';root.style.top=v.offsetTop+'px';root.style.width=v.width+'px';root.style.height=v.height+'px'}else{root.style.inset='0';root.style.left=root.style.top=root.style.width=root.style.height=''}rs()}
function rs(){if(!cv)return;const d=Math.min(2,devicePixelRatio||1),r=cv.getBoundingClientRect();cv.width=r.width*d;cv.height=r.height*d;SAFE.t=SAFE.css*d;checkOrient()}
let fAcc=0,fN=0;
function loop(t){if(!S||!root)return;let dt=Math.min(.05,(t-last)/1000);last=t;
  if(!S.paused){if(S.over)dt*=.5;S.dd=dt;let a=dt;while(a>0){const s=Math.min(a,1/90);step(s);a-=s}
    fAcc+=dt;fN++;if(fN>=120){if(fAcc/fN>.034&&!AUTOLOW&&CFG.fx==='auto')AUTOLOW=true;fAcc=0;fN=0}}
  draw();const f=S.f[0];const su=$('#smU');su&&su.classList.toggle('rd',f.ult>=100);const ss=$('#smS');if(ss)ss.style.opacity=f.skCd>0?.5:1;
  if(S.over&&S.over.t>1.6&&!S.shown){S.shown=1;result()}
  raf=requestAnimationFrame(loop)}
function result(){const w=S.over.w,me=S.f[0],ov=document.createElement('div');ov.className='sm-ov';ov.style.zIndex=25;clearInput();
  const title=w===me?'🏆 ชนะ!':w?'แพ้ · '+w.p.name.split(' ')[0]+' ชนะ':'เสมอ';SFX.ready();if(w===me)buzz([40,40,40,40,90]);
  const rows=S.f.map(f=>`<div class="sm-rc${f===w?' w':''}"><img src="${f.p.img}" alt=""><b>${f.p.name.split(' ')[0]}</b><div>${f===w?'👑 ':''}${f.i===0&&!f.bot?'P1':f.bot?'CPU':'P'+(f.i+1)}</div><div>⚔ ${f.kills} KO</div><div>${'●'.repeat(Math.max(0,f.stocks))||'—'} · ${Math.round(f.pct)}%</div></div>`).join('');
  ov.innerHTML=`<div class="sm-card"><h3 style="font-size:24px">${title}</h3><div class="sm-res">${rows}</div><div style="font-size:12px;opacity:.75;text-align:center">เวลาแมตช์ ${Math.floor(S.t/60)}:${String(Math.floor(S.t%60)).padStart(2,'0')}</div><button class="sm-btn pri" data-smre>🔁 เล่นอีกรอบ</button><div class="sm-seg" style="margin:0"><button class="sm-btn" data-smpk>🎲 เปลี่ยนตัว/ตั้งค่า</button><button class="sm-btn" data-smmenu>🏠 เมนู Smash</button></div></div>`;
  root.appendChild(ov);ov.querySelector('[data-smre]').onclick=rematch;ov.querySelector('[data-smpk]').onclick=()=>{S=null;cancelAnimationFrame(raf);selUI()};ov.querySelector('[data-smmenu]').onclick=()=>{S=null;cancelAnimationFrame(raf);pickUI()}}
let TX=null;
function mkTex(){const mk=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c};
  const br=mk(64,40,(g,w,h)=>{g.fillStyle='#3b4358';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=20)for(let x=-(y/20%2)*16;x<w;x+=32){g.fillStyle=`hsl(222,16%,${30+((x*7+y*3)%9)}%)`;g.fillRect(x+1,y+1,30,18);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+1,y+1,30,2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+1,y+17,30,2)}});
  const wd=mk(48,8,(g,w,h)=>{g.fillStyle='#7c5a3a';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=12){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,0,1,h)}g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,0,w,2)});
  const m1=[],m2=[];for(let i=0;i<9;i++){m1.push(60+((i*97)%140));m2.push(40+((i*53)%90))}
  const stars=[];for(let i=0;i<70;i++)stars.push([(i*379)%1000,(i*191)%380,.5+((i*7)%10)/10]);
  TX={br:cx.createPattern(br,'repeat'),wd:cx.createPattern(wd,'repeat'),m1,m2,stars}}

/* ================= character rig (procedural animation around the existing portrait art) ================= */
const ROLEP={ender:'blade',ctrl:'staff',heal:'orb',summ:'book',buff:'fist',guard:'shield',eng:'wrench',deb:'scythe',trap:'mine',wild:'feather'};
function lookOf(f){const p=f.p;if(p._lk)return p._lk;const h=hash(p.name),hue=h%360,h2=(h>>>9)%360;
  return p._lk={body:`hsl(${hue},52%,42%)`,body2:`hsl(${hue},48%,24%)`,acc:`hsl(${(hue+140)%360},85%,62%)`,pants:`hsl(${h2},30%,24%)`,pants2:`hsl(${h2},30%,15%)`,sty:(h>>>5)%4,hs:(h>>>3)%3,sc:1.08+((h>>>13)%11)/100,prop:ROLEP[f.sk.role]||'blade',ini:(p.name||'?').trim().charAt(0)}}
function poseOf(f){const sp=Math.abs(f.vx);
  if(S.over&&S.over.w===f)return'win';if(f.stun>0&&Math.hypot(f.vx,f.vy)>480)return'knock';if(f.stun>0||f.hurtT>0)return'hurt';
  if(f.castT>0)return f.castU?'ult':'cast';if(f.atk>0)return f.atkT==='high'?'atkH':f.atkT==='low'?'atkL':'atkM';
  if(f.shield>0||f.counter>0||f.blkT>0)return'block';if(f.dash>0)return'dash';if(f.cr)return'crouch';
  if(!f.ground)return f.vy<-40?'rise':f.vy>40?'fall':'air';if(f.landT>0)return'land';return sp>150?'run':sp>30?'walk':'idle'}
const POSE0={lean:.05,th1:.15,kn1:.1,th2:-.15,kn2:.1,s1:.3,e1:.9,s2:-.2,e2:.8,sq:1,hd:0,yo:0};
function poseTarget(f,st,o){const t=S.t,ph=t*(st==='run'?17:10)+f.i*1.7,u=f.atkMax?1-f.atk/f.atkMax:0,e=u<.35?u/.35:1;
  o.lean=.05;o.th1=.15;o.kn1=.1;o.th2=-.15;o.kn2=.1;o.s1=.3;o.e1=.9;o.s2=-.2;o.e2=.8;o.sq=1;o.hd=0;o.yo=0;
  switch(st){
   case'idle':o.sq=1+Math.sin(t*3+f.i)*.018;o.s1=.3+Math.sin(t*3)*.05;break;
   case'walk':case'run':{const a=st==='run'?.95:.55,r=st==='run';o.lean=r?.28:.1;o.th1=Math.sin(ph)*a;o.kn1=Math.max(0,-Math.cos(ph))*(r?1.3:.8);o.th2=-Math.sin(ph)*a;o.kn2=Math.max(0,Math.cos(ph))*(r?1.3:.8);o.s1=-Math.sin(ph)*(r?1:.6);o.e1=r?1.2:.5;o.s2=Math.sin(ph)*(r?1:.6);o.e2=r?1.2:.5;o.yo=-Math.abs(Math.sin(ph))*(r?2.5:1.2);break}
   case'crouch':o.sq=.8;o.th1=.9;o.kn1=1.6;o.th2=-.4;o.kn2=1.4;o.lean=.35;o.s1=.7;o.e1=1;break;
   case'rise':o.th1=.7;o.kn1=1.1;o.th2=-.3;o.kn2=.9;o.s1=2.1;o.e1=.2;o.s2=-1.7;o.e2=.3;o.lean=-.05;o.sq=1.06;break;
   case'fall':o.th1=.4;o.kn1=.3;o.th2=-.45;o.kn2=.3;o.s1=1.7;o.e1=.2;o.s2=-1.6;o.e2=.2;o.lean=.04;o.sq=1.03;break;
   case'air':o.th1=.5;o.kn1=.6;o.th2=-.35;o.kn2=.6;o.s1=1.9;o.s2=-1.4;break;
   case'land':o.sq=.84;o.th1=.7;o.kn1=1.3;o.th2=-.5;o.kn2=1.2;o.lean=.25;o.s1=.9;o.s2=-.5;break;
   case'atkM':o.lean=.05+.3*e;o.s1=.4+1.2*e;o.e1=.9-.9*e;o.s2=-.7;o.th1=.5*e+.15;o.kn1=.2;o.th2=-.5*e;break;
   case'atkH':o.lean=-.12;o.s1=.8+2.2*e;o.e1=.3;o.th1=.9;o.kn1=1.2;o.th2=-.2;o.s2=-.6;o.yo=-3*e;break;
   case'atkL':o.sq=.82;o.lean=.4;o.th1=.3+1.25*e;o.kn1=.15;o.th2=-.5;o.kn2=1.5;o.s1=.5;o.s2=-.9;break;
   case'hurt':o.lean=-.38;o.hd=-.3;o.s1=-.9;o.s2=-1.2;o.e1=.4;o.e2=.4;o.th1=.4;o.th2=-.3;o.sq=.96;break;
   case'knock':o.lean=-.5;o.s1=2.1;o.s2=-2.1;o.th1=.9;o.th2=-.9;o.kn1=.4;o.kn2=.4;break;
   case'block':o.lean=.12;o.sq=.93;o.s1=1.25;o.e1=1.9;o.s2=1.05;o.e2=1.8;o.th1=.35;o.kn1=.6;o.th2=-.35;o.kn2=.6;break;
   case'cast':o.lean=-.05;o.s1=1.9;o.e1=.1;o.s2=1.4;o.e2=.3;o.sq=1.02;break;
   case'ult':o.lean=-.12;o.s1=2.7;o.s2=-2.7;o.e1=.1;o.e2=.1;o.yo=-3-Math.sin(t*20)*1.2;o.sq=1.06;o.th1=.3;o.th2=-.3;break;
   case'dash':o.lean=.55;o.th1=1.2;o.kn1=.2;o.th2=-1.1;o.kn2=.2;o.s1=-1.5;o.e1=.1;o.s2=-1.2;o.e2=.1;break;
   case'win':o.s1=2.9;o.s2=-2.5;o.e1=.2;o.e2=.3;o.yo=-Math.abs(Math.sin(t*6))*6;o.lean=-.08;break}}
function limb(c,x,y,a1,l1,a2,l2,w,col){const x1=x+Math.sin(a1)*l1,y1=y+Math.cos(a1)*l1,x2=x1+Math.sin(a2)*l2,y2=y1+Math.cos(a2)*l2;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.lineTo(x2,y2);c.stroke();return x2*1e4+y2}
function prop(c,k,x,y,a,L){c.save();c.translate(x,y);c.rotate(-a+Math.PI);   // a = hand direction (0 = down)
  c.strokeStyle='#e2e8f0';c.fillStyle=L.acc;c.lineWidth=2.4;c.lineCap='round';
  switch(k){case'blade':c.beginPath();c.moveTo(0,0);c.lineTo(0,-17);c.stroke();c.fillRect(-3,-3,6,2);break;
   case'staff':c.strokeStyle='#8b5e34';c.lineWidth=2.6;c.beginPath();c.moveTo(0,5);c.lineTo(0,-18);c.stroke();c.beginPath();c.arc(0,-19,3,0,TAU);c.fill();break;
   case'orb':c.beginPath();c.arc(0,-4,4.5,0,TAU);c.fill();c.globalAlpha=.4;c.beginPath();c.arc(0,-4,8,0,TAU);c.fill();break;
   case'book':c.fillStyle='#7c2d12';c.fillRect(-4,-9,8,10);c.fillStyle=L.acc;c.fillRect(-4,-9,2,10);break;
   case'fist':c.beginPath();c.arc(0,-1,5,0,TAU);c.fill();break;
   case'shield':c.beginPath();c.moveTo(-6,-10);c.lineTo(6,-10);c.lineTo(6,0);c.lineTo(0,6);c.lineTo(-6,0);c.closePath();c.fill();c.stroke();break;
   case'wrench':c.beginPath();c.moveTo(0,0);c.lineTo(0,-13);c.stroke();c.beginPath();c.arc(0,-15,3.5,0.5,5.8);c.stroke();break;
   case'scythe':c.strokeStyle='#8b5e34';c.beginPath();c.moveTo(0,4);c.lineTo(0,-18);c.stroke();c.strokeStyle='#e2e8f0';c.beginPath();c.arc(6,-18,7,Math.PI,Math.PI*1.7);c.stroke();break;
   case'mine':c.beginPath();c.arc(0,-3,4,0,TAU);c.fill();c.fillStyle='#ef4444';c.fillRect(-1,-9,2,3);break;
   default:c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(5,-10,0,-18);c.quadraticCurveTo(-3,-9,0,0);c.fill()}
  c.restore()}
function drawFighter(c,f,COLS){const L=lookOf(f),st=poseOf(f),R=f.rig||(f.rig=Object.assign({},POSE0)),T=f._pt||(f._pt={});poseTarget(f,st,T);
  const k=Math.min(1,(S.dd||.016)*(st==='knock'||st==='hurt'||st.startsWith('atk')?34:20));for(const q in T)R[q]+=(T[q]-R[q])*k;f.pose=st;
  const white=f.hurtT>.22,body=white?'#fff':L.body,body2=white?'#e2e8f0':L.body2,pants=white?'#fff':L.pants,pants2=white?'#e2e8f0':L.pants2;
  c.save();c.translate(f.x,f.y+R.yo);if(st==='knock'){c.translate(0,-20);c.rotate((f.vx>=0?1:-1)*S.t*14);c.translate(0,20)}
  c.scale(f.face*L.sc,L.sc*R.sq);
  const hipY=-18,sh=14.5,lx=Math.sin(R.lean)*sh,ly=hipY-Math.cos(R.lean)*sh;                    // shoulder position
  /* back limbs */
  limb(c,-1,hipY,R.th2,9,R.th2-R.kn2,9,5,pants2);limb(c,lx-1,ly+1,R.s2,8,R.s2+R.e2,8,4.2,body2);
  /* torso */
  const tg=c.createLinearGradient(0,ly,0,hipY);tg.addColorStop(0,body);tg.addColorStop(1,body2);c.fillStyle=tg;c.beginPath();c.moveTo(lx-7.5,ly);c.lineTo(lx+7.5,ly);c.lineTo(5.5,hipY);c.lineTo(-5.5,hipY);c.closePath();c.fill();
  c.fillStyle=L.acc;if(L.sty===0){c.fillRect(-5.5,hipY-3,11,2.2)}else if(L.sty===1){c.beginPath();c.arc(lx-6,ly+1,3.6,0,TAU);c.arc(lx+6,ly+1,3.6,0,TAU);c.fill()}else if(L.sty===2){c.fillStyle=body2;c.beginPath();c.moveTo(-5.5,hipY);c.lineTo(-11,hipY+13);c.lineTo(-1,hipY);c.fill();c.fillStyle=L.acc;c.fillRect(lx-1,ly,2,hipY-ly)}else{c.fillStyle=body2;c.beginPath();c.arc(lx-2,ly-1,8,Math.PI*.9,Math.PI*2.1);c.fill()}
  /* front leg */
  limb(c,1,hipY,R.th1,9,R.th1-R.kn1,9,5.4,pants);c.fillStyle='#0f172a';
  /* head (existing portrait art) */
  const hx=lx+Math.sin(R.lean+R.hd)*10.5,hy=ly-Math.cos(R.lean+R.hd)*10.5-3;
  c.save();c.translate(hx,hy);c.scale(f.face,1);c.rotate(R.lean*.5+R.hd);
  c.shadowColor=COLS[f.i];c.shadowBlur=f.ult>=100?14:4;c.fillStyle=COLS[f.i];c.beginPath();c.arc(0,0,13,0,TAU);c.fill();c.shadowBlur=0;
  c.save();c.beginPath();c.arc(0,0,11.4,0,TAU);c.clip();const I=im(f.p.img);if(I.complete&&I.naturalWidth)c.drawImage(I,-11.4,-11.4,22.8,22.8);else{c.fillStyle=L.body2;c.fillRect(-12,-12,24,24);c.fillStyle='#fff';c.font='700 14px system-ui';c.textAlign='center';c.fillText(L.ini,0,5)}c.restore();
  c.strokeStyle=L.acc;c.lineWidth=1.6;if(L.hs===1){c.beginPath();c.moveTo(-8,-9);c.lineTo(-10,-17);c.lineTo(-4,-12);c.moveTo(8,-9);c.lineTo(10,-17);c.lineTo(4,-12);c.stroke()}else if(L.hs===2){c.beginPath();c.ellipse(0,-15,8,2.4,0,0,TAU);c.stroke()}else{c.beginPath();c.arc(0,0,11.8,Math.PI*1.15,Math.PI*1.85);c.stroke()}
  c.restore();
  /* front arm + prop */
  const e=limb(c,lx+1,ly+1,R.s1,8,R.s1+R.e1,8,4.6,body),fx=Math.round(e/1e4),fy=e-fx*1e4;
  const hx2=lx+1+Math.sin(R.s1)*8+Math.sin(R.s1+R.e1)*8,hy2=ly+1+Math.cos(R.s1)*8+Math.cos(R.s1+R.e1)*8;
  c.fillStyle='#e8c9a8';c.beginPath();c.arc(hx2,hy2,2.6,0,TAU);c.fill();if(st!=='knock'&&st!=='hurt')prop(c,L.prop,hx2,hy2,R.s1+R.e1,L);
  c.restore();return st}
function ambient(c,px,TH){const t=S.t;c.save();c.fillStyle='#fff';
  for(let i=0;i<4;i++){const x=((t*(6+i*4)+i*260)%(W+700))-350-px*(.05+i*.03),y=34+i*54+Math.sin(t*.3+i)*6;c.globalAlpha=.05+.02*i;c.beginPath();c.ellipse(x,y,90+i*22,13+i*3,0,0,TAU);c.fill()}
  if(fxq()>.6){c.fillStyle=TH.st?'#fde68a':'#e2e8f0';for(let i=0;i<24;i++){const x=((i*131+t*(8+i%5*3))%(W+400))-200-px*.1,y=((i*71)%(H+120))-60+Math.sin(t*.6+i)*16,r=1+(i%3)*.6;c.globalAlpha=.2+.25*Math.abs(Math.sin(t*1.7+i));c.fillRect(x,y,r,r)}}
  c.restore()}
function floorBelow(x,y){let b=null;for(const p of PL)if(!(p.gone>0)&&x>p.x-4&&x<p.x+p.w+4&&p.y>=y-4&&(!b||p.y<b))b=p.y;return b}
function draw(){if(!TX)mkTex();const c=cx,cw=cv.width,ch=cv.height,por=ch>cw*1.05,sc=por?cw/(W*.62):Math.min(cw/W,ch/H*1.04),C=S.cam,z=C.z*(1+(S.zp||0));S.por=por;S.vw=cw/sc;S.vh=ch/sc;
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#0b1020';c.fillRect(0,0,cw,ch);
  const sx=S.shake?rnd(-S.shake,S.shake):0,sy=S.shake?rnd(-S.shake,S.shake):0;
  c.save();c.translate(cw/2+sx*sc,ch*(por?.4:.47)+sy*sc);c.scale(sc*z,sc*z);c.translate(-C.x,-C.y);
  /* sky + parallax */
  const g=c.createLinearGradient(0,-180,0,H+120);const TH=S.map.th;g.addColorStop(0,TH.s[0]);g.addColorStop(.55,TH.s[1]);g.addColorStop(1,TH.s[2]);c.fillStyle=g;c.fillRect(-260,-200,W+520,H+400);
  const px=(C.x-W/2);const BG=im('img/sm/'+S.map.id+'.jpg'),hasBG=BG.complete&&BG.naturalWidth>0;if(hasBG){const vwz=(S.vw||W)/z,vhz=(S.vh||H)/z,rw=vwz+300,rh=vhz+200,k=Math.max(rw/BG.naturalWidth,rh/BG.naturalHeight),dw=BG.naturalWidth*k,dh=BG.naturalHeight*k,cxm=C.x-px*.08,cym=C.y;c.drawImage(BG,cxm-dw/2,cym-dh/2,dw,dh);const sh=c.createLinearGradient(0,cym+vhz*.1,0,cym+vhz/2+100);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.3)');c.fillStyle=sh;c.fillRect(C.x-vwz/2-100,cym+vhz*.1,vwz+200,vhz)}
  if(!hasBG){c.fillStyle='#fff';if(TH.st)for(const t of TX.stars){c.globalAlpha=.35+.45*Math.abs(Math.sin(S.t*1.5+t[0]));c.fillRect(-200+(t[0]*1.1)-px*.03,-160+t[1],t[2]*1.6,t[2]*1.6)}c.globalAlpha=1;
  const mg=c.createRadialGradient(W*.78-px*.04,40,6,W*.78-px*.04,40,90);mg.addColorStop(0,`rgba(${TH.moon},.95)`);mg.addColorStop(.18,`rgba(${TH.moon},.9)`);mg.addColorStop(1,`rgba(${TH.moon},0)`);c.fillStyle=mg;c.fillRect(W*.78-px*.04-100,-60,200,200);
  const ridge=(arr,col,par,base)=>{c.fillStyle=col;c.beginPath();c.moveTo(-300,H+150);arr.forEach((h,i)=>c.lineTo(-300+i*(W+600)/(arr.length-1)-px*par,base-h));c.lineTo(W+300,H+150);c.closePath();c.fill()};
  ridge(TX.m2,TH.m2,.08,H-30);ridge(TX.m1,TH.m1,.16,H+20)}
  ambient(c,px,TH);
  /* blast zone hint */
  c.strokeStyle='rgba(248,113,113,.18)';c.lineWidth=2;c.setLineDash([8,8]);c.strokeRect(ZONE.l+60,ZONE.t+60,ZONE.r-ZONE.l-120,ZONE.b-ZONE.t-100);c.setLineDash([]);
  /* platforms */
  for(const p of PL){if(p.gone>0){c.globalAlpha=.12;c.strokeStyle='#fff';c.setLineDash([4,4]);c.strokeRect(p.x,p.y,p.w,p.h);c.setLineDash([]);c.globalAlpha=1;continue}c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=14;c.shadowOffsetY=6;c.fillStyle=p.solid?TX.br:TX.wd;c.fillRect(p.x,p.y,p.w,p.h);c.restore();
    c.fillStyle=p.solid?TX.br:TX.wd;c.fillRect(p.x,p.y,p.w,p.h);
    c.fillStyle=p.solid?TH.gr:'#d6b98a';c.save();c.fillStyle=TH.tint;c.fillRect(p.x,p.y,p.w,p.h);c.restore();c.fillStyle=p.solid?TH.gr:'#d6b98a';c.fillRect(p.x,p.y,p.w,p.solid?5:3);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(p.x,p.y,p.w,1.5);
    if(p.solid){c.fillStyle='#22c55e';for(let x=p.x+4;x<p.x+p.w;x+=9){c.fillRect(x,p.y+4,2,3+((x*7)%4))}const gr=c.createLinearGradient(0,p.y,0,p.y+p.h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=gr;c.fillRect(p.x,p.y,p.w,p.h)}}
  for(const p of PL){if(p.gone>0)continue;c.fillStyle='rgba(255,255,255,'+(.16+.07*Math.sin(S.t*2+p.x*.02))+')';c.fillRect(p.x,p.y-1,p.w,1.6);const sg=c.createLinearGradient(0,p.y+p.h,0,p.y+p.h+9);sg.addColorStop(0,'rgba(0,0,0,.38)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.fillRect(p.x+4,p.y+p.h,p.w-8,9)}
  for(const p of PL){if(p.brk&&!(p.gone>0)){c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1.5;const n=Math.ceil((1-p.hp/p.mhp)*5)+1;for(let i=0;i<n;i++){const x=p.x+(i+.5)*p.w/n;c.beginPath();c.moveTo(x,p.y);c.lineTo(x+4,p.y+p.h*.5);c.lineTo(x-2,p.y+p.h);c.stroke()}}}
  for(const a of S.as){if(a.dead)continue;c.save();c.translate(a.x,a.y);if(a.kind==='crate'){c.fillStyle='#a16207';c.fillRect(-11,-22,22,22);c.strokeStyle='#713f12';c.lineWidth=2;c.strokeRect(-11,-22,22,22);c.beginPath();c.moveTo(-11,-22);c.lineTo(11,0);c.moveTo(11,-22);c.lineTo(-11,0);c.stroke();c.fillStyle='rgba(255,255,255,.2)';c.fillRect(-11,-22,22,3)}
    else{c.fillStyle='#b91c1c';c.beginPath();c.roundRect?c.roundRect(-10,-24,20,24,4):c.rect(-10,-24,20,24);c.fill();c.fillStyle='#fde047';c.fillRect(-10,-16,20,4);c.fillStyle='#450a0a';c.fillRect(-10,-8,20,2);c.fillStyle='#fff';c.font='700 9px system-ui';c.textAlign='center';c.fillText('💥',0,-18)}
    if(a.hp<(a.kind==='barrel'?10:12)){c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=1.5;c.beginPath();c.moveTo(-3,-20);c.lineTo(2,-12);c.lineTo(-2,-4);c.stroke()}c.restore()}
  for(const t of S.tr){if(t.hole){const r=24+Math.sin(S.t*14)*4;const rg=c.createRadialGradient(t.x,t.y,2,t.x,t.y,r*2);rg.addColorStop(0,'#000');rg.addColorStop(.45,'#7c3aed');rg.addColorStop(1,'rgba(124,58,237,0)');c.fillStyle=rg;c.beginPath();c.arc(t.x,t.y,r*2,0,TAU);c.fill()}else{c.fillStyle='#450a0a';c.beginPath();c.ellipse(t.x,t.y,12,5,0,0,TAU);c.fill();c.fillStyle=(S.t*4|0)%2?'#f87171':'#fecaca';c.beginPath();c.arc(t.x,t.y-4,5,0,TAU);c.fill()}}
  for(const s of S.su){c.save();c.shadowColor='#93c5fd';c.shadowBlur=12;c.fillStyle='#bfdbfe';c.beginPath();c.arc(s.x,s.y+Math.sin(S.t*6)*3,7,0,TAU);c.fill();c.restore()}
  /* trails + particles under fighters */
  for(let q=0;q<PN;q++){const p=PP[q];if(p.k!=='a')continue;const I=im(p.im);c.globalAlpha=Math.max(0,p.t/p.t0)*.4;c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,18,0,TAU);c.fill();if(I.complete&&I.naturalWidth){c.save();c.beginPath();c.arc(p.x,p.y,16,0,TAU);c.clip();c.drawImage(I,p.x-16,p.y-16,32,32);c.restore()}}c.globalAlpha=1;
  for(const p of S.pj){c.save();c.shadowColor=p.col;c.shadowBlur=14;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(p.x,p.y,p.r*.45,0,TAU);c.fill();c.restore();
    c.strokeStyle=p.col;c.globalAlpha=.35;c.lineWidth=p.r*1.2;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.04,p.y-p.vy*.04);c.stroke();c.globalAlpha=1}
  const COL=['#38bdf8','#f87171','#4ade80','#facc15'];
  for(const f of S.f){if(!f.alive||f.res>0)continue;
    const fy=floorBelow(f.x,f.y);if(fy!=null){const d=Math.max(0,fy-f.y);c.fillStyle='rgba(0,0,0,'+Math.max(.08,.4-d/400)+')';c.beginPath();c.ellipse(f.x,fy+2,17-Math.min(8,d/25),4,0,0,TAU);c.fill()}
    if(f.inv>0&&((S.t*14)|0)%2)c.globalAlpha=.45;
    const stt=drawFighter(c,f,COL);
    c.save();c.translate(f.x,f.y);
    if(f.shield>0){c.strokeStyle='rgba(103,232,249,.9)';c.lineWidth=3;c.shadowColor='#67e8f9';c.shadowBlur=14;c.beginPath();c.arc(0,-24,32,0,TAU);c.stroke();c.shadowBlur=0}
    if(f.buff>0){c.strokeStyle='#fde047';c.lineWidth=2;c.shadowColor='#fde047';c.shadowBlur=12;c.beginPath();c.arc(0,-24,28,0,TAU);c.stroke();c.shadowBlur=0}
    if(f.freeze>0){c.fillStyle='rgba(186,230,253,.5)';c.beginPath();c.roundRect?c.roundRect(-14,-52,28,52,8):c.rect(-14,-52,28,52);c.fill()}
    if(f.stun>0&&stt!=='knock'){c.fillStyle='#fde047';c.font='12px sans-serif';c.textAlign='center';c.fillText('✦',Math.sin(S.t*14)*14,-62)}
    if(f.atk>0){const ty=f.atkT,u=f.atkMax?1-f.atk/f.atkMax:0,r=ty==='high'?30:26,cy=ty==='high'?-40:ty==='low'?-6:-24,a0=f.face>0?(ty==='high'?-1.6:-1.1):Math.PI-(ty==='high'?-.1:1.1),a1=f.face>0?(ty==='high'?.2:1.1):Math.PI+(ty==='high'?1.6:1.1);
      const col=ty==='low'?'125,211,252':ty==='high'?'253,224,71':'255,255,255';c.lineCap='round';
      for(let q=3;q>=0;q--){c.strokeStyle='rgba('+col+','+(.18+(3-q)*.22)*(1-u*.5)+')';c.lineWidth=3+q*3;c.beginPath();c.arc(f.face*10,cy,r+q*1.5,a0,a1);c.stroke()}}
    if(f.counter>0){c.font='16px sans-serif';c.textAlign='center';c.fillText('⚔️',0,-66)}
    c.restore();c.globalAlpha=1;
    c.font='700 10px system-ui';c.textAlign='center';c.fillStyle=COL[f.i];c.fillText(f.i===0?'P1':(f.bot?'CPU':'P'+(f.i+1)),f.x,f.y-70);
    if(f.x<-8||f.x>W+8||f.y<-8||f.y>H+8){const ax=Math.max(14,Math.min(W-14,f.x)),ay=Math.max(14,Math.min(H-14,f.y));c.fillStyle=COL[f.i];c.beginPath();c.arc(ax,ay,9,0,TAU);c.fill()}}
  for(let q=0;q<PN;q++){const p=PP[q],k=p.k;if(k==='a')continue;const u=Math.max(0,p.t/p.t0);c.globalAlpha=u;
    if(k==='s'){c.fillStyle=p.c;c.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}
    else if(k==='d'){c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,p.s*(1.6-u),0,TAU);c.fill()}
    else if(k==='f'){const r=p.s*(.55+.45*u);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,r*.55,0,TAU);c.fill();c.strokeStyle=p.c;c.lineWidth=2.5;c.beginPath();c.moveTo(p.x-r,p.y);c.lineTo(p.x+r,p.y);c.moveTo(p.x,p.y-r);c.lineTo(p.x,p.y+r);c.stroke()}
    else if(k==='l'){c.strokeStyle=p.c;c.lineWidth=2.6*u+.6;c.lineCap='round';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);c.stroke()}
    else if(k==='r'){c.strokeStyle=p.c;c.lineWidth=1.5+3*u;c.beginPath();c.arc(p.x,p.y,4+p.s*(1-u),0,TAU);c.stroke()}
    else if(k==='e'){const rx=3+p.s*(1-u);c.strokeStyle=p.c;c.lineWidth=2;c.beginPath();c.ellipse(p.x,p.y,rx,rx*.28,0,0,TAU);c.stroke()}}c.globalAlpha=1;
  c.textAlign='center';
  for(const e of S.fx){if(e.k==='ring'){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.beginPath();c.arc(e.x,e.y,e.r*(1.25-e.t),0,TAU);c.stroke()}
    else if(e.k==='hit'){c.fillStyle='#fff';c.globalAlpha=e.t*3;c.beginPath();c.arc(e.x,e.y,8+(.25-e.t)*70,0,TAU);c.fill();c.globalAlpha=1}
    else if(e.k==='txt'){c.fillStyle='#fff';c.font='700 13px system-ui';c.globalAlpha=Math.min(1,e.t*2);c.fillText(e.s,e.x,e.y-(1-e.t)*20);c.globalAlpha=1}
    else if(e.k==='ko'){c.save();c.translate(e.x,e.y);c.scale(1+(.7-e.t)*.6,1+(.7-e.t)*.6);c.fillStyle='#fde047';c.strokeStyle='#7c2d12';c.lineWidth=5;c.font='900 38px system-ui';c.strokeText('K.O.!',0,0);c.fillText('K.O.!',0,0);c.restore()}}
  c.restore();
  c.setTransform(1,0,0,1,0,0);
  for(const e of S.fx){if(e.k==='banner'){const y=ch*.22,h=Math.max(40,ch*.09);c.fillStyle='rgba(0,0,0,.62)';c.fillRect(0,y,cw,h);c.fillStyle=COL[e.c];c.fillRect(0,y,cw,3);c.font='900 '+Math.round(h*.55)+'px system-ui';c.textAlign='center';c.fillText(e.s,cw/2,y+h*.68)}}
  if(S.flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.5,S.flash*1.4)+')';c.fillRect(0,0,cw,ch)}
  /* vignette */
  const vg=c.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.4,cw/2,ch/2,Math.max(cw,ch)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=vg;c.fillRect(0,0,cw,ch);
  /* HUD (mobile-first: compact cards along the top edge, timer + match status centred) */
  const n=S.f.length,u=Math.max(.72,Math.min(1.15,Math.min(cw/900,ch/430))),pad=Math.round(6*u),top=Math.round(6*u)+(SAFE.t||0),hh=Math.round(50*u),tm=Math.max(0,240-S.t),mm=Math.floor(tm/60),ss=Math.floor(tm%60);
  const cwid=Math.round(Math.min((cw-pad*2-(S.por?0:Math.round(210*u)))/n,200*u));let cxs=S.por?pad:Math.round((cw-cwid*n)/2-(n>2?0:0));
  for(const f of S.f){const x=S.por?pad+f.i*(cw-pad*2)/n:cxs+f.i*cwid,w=(S.por?(cw-pad*2)/n:cwid)-pad;c.globalAlpha=f.stocks>0?1:.45;c.fillStyle='rgba(10,16,32,.78)';c.beginPath();c.roundRect?c.roundRect(x,top,w,hh,8*u):c.rect(x,top,w,hh);c.fill();c.fillStyle=COL[f.i];c.fillRect(x,top+6*u,3*u,hh-12*u);
    const I=im(f.p.img),ps=hh-12*u;c.save();c.beginPath();c.arc(x+10*u+ps/2,top+hh/2,ps/2,0,TAU);c.clip();if(I.complete&&I.naturalWidth)c.drawImage(I,x+10*u,top+6*u,ps,ps);else{c.fillStyle='#334155';c.fillRect(x+10*u,top+6*u,ps,ps)}c.restore();c.strokeStyle=COL[f.i];c.lineWidth=2;c.beginPath();c.arc(x+10*u+ps/2,top+hh/2,ps/2,0,TAU);c.stroke();
    const tx=x+16*u+ps,pc=f.pct,col=pc<40?'#fff':pc<90?'#fde047':pc<140?'#fb923c':'#ef4444';c.fillStyle=col;c.font='900 '+Math.round(21*u)+'px system-ui';c.textAlign='left';c.fillText(Math.round(pc)+'%',tx,top+hh*.74);
    c.font='700 '+Math.round(9.5*u)+'px system-ui';c.fillStyle='#cbd5e1';c.fillText((f.i===0&&!f.bot?'P1':f.bot&&f.i>0?'CPU':'P'+(f.i+1))+' · '+f.p.name.split(' ')[0].slice(0,9),tx,top+hh*.3);
    for(let q=0;q<3;q++){c.fillStyle=q<f.stocks?COL[f.i]:'rgba(148,163,184,.35)';c.beginPath();c.arc(tx+52*u+q*10*u,top+hh*.64,3.6*u,0,TAU);c.fill()}
    c.font='700 '+Math.round(10*u)+'px system-ui';c.fillStyle='#e2e8f0';c.textAlign='right';c.fillText('⚔'+f.kills,x+w-6*u,top+hh*.3);c.textAlign='left';
    c.fillStyle='#334155';c.fillRect(x+6*u,top+hh-5*u,w-12*u,3*u);c.fillStyle=f.ult>=100?'#fde047':'#a78bfa';c.fillRect(x+6*u,top+hh-5*u,(w-12*u)*f.ult/100,3*u);c.globalAlpha=1}
  /* timer + status */
  const tw=Math.round(86*u),tx0=S.por?cw/2-tw/2:cw-tw-pad-Math.round(130*u),ty0=top+hh+4*u;c.fillStyle='rgba(10,16,32,.7)';c.beginPath();c.roundRect?c.roundRect(S.por?cw/2-tw/2:cw/2-tw/2,ty0,tw,22*u,11*u):c.rect(cw/2-tw/2,ty0,tw,22*u);c.fill();
  c.textAlign='center';c.font='800 '+Math.round(13*u)+'px system-ui';c.fillStyle=tm<30?'#f87171':'#fff';c.fillText(mm+':'+(ss<10?'0':'')+ss,cw/2,ty0+16*u);
  c.font='600 '+Math.round(9*u)+'px system-ui';c.fillStyle='rgba(226,232,240,.8)';c.fillText((S.ffa?'FFA 4':'1v1')+' · '+(S.over?'FINISH':S.f[0].bot&&!OBS?'':OBS?'OBSERVE':'FIGHT'),cw/2,ty0+33*u);
}
function ui(){}
function onVis(){if(document.hidden&&S&&root&&root.classList.contains('play'))togglePause(true)}
function close(){try{removeEventListener('resize',fit);removeEventListener('orientationchange',fit);document.removeEventListener('visibilitychange',onVis);visualViewport.removeEventListener('resize',fit);visualViewport.removeEventListener('scroll',fit)}catch(e){}S=null;PN=0;cancelAnimationFrame(raf);if(root){root.remove();root=null}document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku)}
function open(){if(root)return;if(typeof RGP==='undefined'||!window.LK){alert('ยังโหลดไม่เสร็จ ลองใหม่อีกครั้ง');return}
  root=document.createElement('div');root.id='smRoot';document.body.appendChild(root);document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);addEventListener('resize',fit);addEventListener('orientationchange',fit);document.addEventListener('visibilitychange',onVis);try{visualViewport.addEventListener('resize',fit);visualViewport.addEventListener('scroll',fit)}catch(e){}measureSafe();fit();pickUI()}

const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#mBetaSm')){e.preventDefault();e.stopPropagation();open()}},true);
try{(function(){const B='<b style="display:inline-block;width:auto;background:#ef4444;color:#fff;border-radius:5px;padding:0 5px;font-size:9px;line-height:15px;margin-left:5px;vertical-align:middle;font-weight:800">BETA</b>';
  const _mb=menuBtns;menuBtns=function(){return Object.assign(_mb.apply(this,arguments),{mBetaSm:`<a class="ar-btn mv-c" id="mBetaSm" href="#" style="text-decoration:none;color:inherit"><span class="ic">🥊</span><span>Smash 49<small>ตีให้กระเด็นตกขอบ · ดาเมจ % · สกิลเฉพาะตัว</small></span></a>`})};
  {const I=MENU_GROUPS.battle.ids,i=I.indexOf('mMine');I.splice(i>=0?i:I.length,0,'h:🥊 Smash 49','mBetaSm')}})()}catch(e){}
window.SM={v:2,start,step,skillOf,get S(){return S},open,close,run};
})();
