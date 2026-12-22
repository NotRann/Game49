/* brdestruct.js — Brawl: fully destructible arena (opt-in map 'ruins'). Loaded after js/core.js, wraps brMapInit/brMapStep/brEvDraw; core.js is NOT edited.
 * Every obstacle on this map breaks. Durability depends on material: wood (lowest) < brick < concrete < metal (highest).
 * Obstacles live in B.obs (so the existing collision, line-of-sight and ray code just works); destroying one removes it from B.obs.
 * Determinism: layout is fixed (fractions of BR_W), damage comes only from sim state (projectile damage q.d, explosions in B.booms), debris uses a private PRNG
 * so the seeded fight stream is untouched. Existing maps never get B.dst, so they behave exactly as before. */
(function(){
/* ---- TUNING TABLE: all numbers in one place ---- */
const DST_MAT={
  wood:    {hp:60,  col:'#a0703c', dk:'#5b3b1e', name:'ไม้'},      // lowest
  brick:   {hp:140, col:'#b4533a', dk:'#6b2b1c', name:'อิฐ'},
  concrete:{hp:220, col:'#9ca3af', dk:'#4b5563', name:'คอนกรีต'},
  metal:   {hp:320, col:'#7b8794', dk:'#2b3440', name:'โลหะ'}       // highest
};
const DST_BOOM_DMG=80;      // damage an explosion deals to an obstacle at its centre (linear falloff to 25% at the edge)
const DST_MELEE_MUL=.6;     // melee fighters strike a touched obstacle for weapon damage x this ...
const DST_MELEE_CD=1.0;     // ... once per this many seconds, only while no enemy is within touching range
const DST_ABIL_MUL=.5;      // abilities/ultimates that hit an enemy splash nearby obstacles for this fraction of the hit
const DST_ABIL_R=55;        // splash radius around the hit enemy (obstacle edge distance)
const DST_ABIL_GATE=.3;     // an obstacle can take at most one ability splash per this many seconds (multi-hit ults)
const DST_PROJ_DEFAULT=10;  // used when a projectile has no numeric damage
/* [x,y,w,h,material] as fractions of the arena. Mirrored left/right so neither side is favoured. */
const DST_LAYOUT=(()=>{const L=[[.5,.5,.06,.22,'metal'],[.36,.3,.05,.16,'wood'],[.36,.7,.05,.16,'wood'],[.3,.5,.12,.05,'brick'],[.42,.15,.14,.045,'concrete'],[.42,.85,.14,.045,'concrete'],[.22,.28,.05,.05,'wood'],[.22,.72,.05,.05,'wood']];
  const out=[];L.forEach(([x,y,w,h,m])=>{out.push([x,y,w,h,m]);if(Math.abs(x-.5)>.001)out.push([1-x,y,w,h,m])});return out})();
let SEED=0x1234abcd;const R=()=>{SEED^=SEED<<13;SEED^=SEED>>>17;SEED^=SEED<<5;return((SEED>>>0)%1e6)/1e6};
window.DST_MAT=DST_MAT;window.DST_PAINT=window.DST_PAINT||{};
if(typeof BR_MAPS!=='undefined')BR_MAPS.ruins={n:'ซากกำแพง',ic:'🧱',bg:'#3f3a36',sz:480,d:'🧱 ทุกอย่างพังได้: ไม้พังง่ายสุด โลหะทนสุด กระสุนและระเบิดทำลายกำแพงและที่กำบัง'};
const stage=o=>o.hp>o.mhp*.66?0:o.hp>o.mhp*.33?1:2;
function inside(o,x,y){return Math.abs(x-o.x)<o.w/2&&Math.abs(y-o.y)<o.h/2}
function hurt(B,o,d){if(o.hp<=0||!(d>0))return;const s0=stage(o);o.hp-=d;
  if(o.hp<=0){o.hp=0;const i=B.obs.indexOf(o);if(i>=0)B.obs.splice(i,1);B.dst.destroyed++;B.dst.log.push({t:+B.time.toFixed(2),mat:o.mat});try{o.onBreak&&o.onBreak(B,o)}catch(e){}
    const M=DST_MAT[o.mat];for(let i=0;i<14;i++){const a=R()*6.283,sp=40+R()*150;B.dst.fx.push({x:o.x+(R()-.5)*o.w,y:o.y+(R()-.5)*o.h,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:.5+R()*.6,L:1.1,s:2+R()*3,c:R()<.5?M.col:M.dk})}
    B.dst.fx.push({x:o.x,y:o.y,vx:0,vy:0,l:.7,L:.7,s:Math.max(o.w,o.h)*.7,c:'#a8a29e',puff:1});B.shake=Math.max(B.shake||0,.12);
    if(!B.sim)try{snd('hz')}catch(e){}}
  else if(stage(o)>s0){B.dst.fx.push({x:o.x,y:o.y,vx:0,vy:0,l:.4,L:.4,s:Math.max(o.w,o.h)*.5,c:'#a8a29e',puff:1})}}
const _mi=brMapInit;brMapInit=function(B,k){_mi(B,k);if(k!=='ruins')return;
  B.obs=DST_LAYOUT.map(([a,b,w,h,m])=>({x:BR_W*a,y:BR_W*b,w:BR_W*w,h:BR_W*h,mat:m,hp:DST_MAT[m].hp,mhp:DST_MAT[m].hp,dst:1}));
  B.dst={n0:B.obs.length,destroyed:0,seen:new WeakSet(),fx:[],log:[]};
  /* start-position fix (deterministic): nudge any fighter that spawned inside an obstacle to the nearest free y */
  const hit=(f,y)=>B.obs.some(o=>Math.abs(f.x-o.x)<o.w/2+f.r+4&&Math.abs(y-o.y)<o.h/2+f.r+4);
  (B.f||[]).forEach(f=>{if(!hit(f,f.y))return;for(let d=8;d<BR_W;d+=8)for(const y of [f.y-d,f.y+d])if(y>f.r&&y<BR_W-f.r&&!hit(f,y)){f.y=y;return}})};
const _ms=brMapStep;brMapStep=function(B,dt){
  if(B.dst){const ob=B.obs.filter(o=>o.dst);
    for(const q of B.pj||[]){if(q.dstHit)continue;for(const o of ob){if(o.hp>0&&inside(o,q.x,q.y)){q.dstHit=1;hurt(B,o,typeof q.d==='number'?q.d:DST_PROJ_DEFAULT);break}}}
    for(const b of B.booms||[]){if(B.dst.seen.has(b))continue;B.dst.seen.add(b);
      for(const o of ob){const cx=Math.max(o.x-o.w/2,Math.min(o.x+o.w/2,b.x)),cy=Math.max(o.y-o.h/2,Math.min(o.y+o.h/2,b.y)),d=Math.hypot(b.x-cx,b.y-cy);if(d<=b.r)hurt(B,o,DST_BOOM_DMG*(1-.75*d/b.r))}}
    /* melee: a melee-weapon fighter touching an obstacle (and not engaged with an enemy) hits it */
    for(const f of B.f||[]){if(f.hp<=0||f.bench||f.off||!f.w||f.w.k!=='melee')continue;f.dstT=(f.dstT||0)-dt;if(f.dstT>0)continue;
      let engaged=false;for(const e of B.f)if(e.s!==f.s&&e.hp>0&&!e.bench&&!e.off&&Math.hypot(e.x-f.x,e.y-f.y)<f.r+e.r+10){engaged=true;break}if(engaged)continue;
      let best=null,bd=1e9;for(const o of ob){if(o.hp<=0)continue;const cx=Math.max(o.x-o.w/2,Math.min(o.x+o.w/2,f.x)),cy=Math.max(o.y-o.h/2,Math.min(o.y+o.h/2,f.y)),d=Math.hypot(f.x-cx,f.y-cy)-f.r;if(d<3&&d<bd){bd=d;best=o}}
      if(best){let w0=25;try{w0=brWd(f)}catch(e){}f.dstT=DST_MELEE_CD;hurt(B,best,w0*DST_MELEE_MUL);for(let i=0;i<4;i++){const a=R()*6.283;B.dst.fx.push({x:(f.x+best.x)/2,y:(f.y+best.y)/2,vx:Math.cos(a)*90,vy:Math.sin(a)*90,l:.3,L:.3,s:2,c:DST_MAT[best.mat].col})}}}
    const P=B.dst.fx;let w=0;for(const p of P){p.l-=dt;if(p.l<=0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.93;p.vy*=.93;P[w++]=p}P.length=w}
  _ms(B,dt)};
const _ed=brEvDraw;brEvDraw=function(x,B){_ed(x,B);if(!B||!B.dst)return;
  for(const o of (B.obsDraw||B.obs)){if(!o.dst)continue;const M=DST_MAT[o.mat],s=stage(o),x0=o.x-o.w/2,y0=o.y-o.h/2;
    if(o.paint&&DST_PAINT[o.paint]){DST_PAINT[o.paint](x,o,s,M);continue}
    x.fillStyle=M.dk;x.fillRect(x0,y0,o.w,o.h);x.fillStyle=M.col;x.fillRect(x0+2,y0+2,o.w-4,o.h-4);
    if(o.mat==='brick'){x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;for(let yy=y0+8;yy<y0+o.h;yy+=8){x.beginPath();x.moveTo(x0,yy);x.lineTo(x0+o.w,yy);x.stroke()}}
    else if(o.mat==='wood'){x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=1;const v=o.w<o.h;for(let t=6;t<(v?o.w:o.h);t+=7){x.beginPath();if(v){x.moveTo(x0+t,y0);x.lineTo(x0+t,y0+o.h)}else{x.moveTo(x0,y0+t);x.lineTo(x0+o.w,y0+t)}x.stroke()}}
    else if(o.mat==='metal'){x.fillStyle='rgba(255,255,255,.18)';x.fillRect(x0+2,y0+2,o.w-4,3);x.fillStyle='#cbd5e1';for(const [px,py] of [[x0+4,y0+4],[x0+o.w-4,y0+4],[x0+4,y0+o.h-4],[x0+o.w-4,y0+o.h-4]]){x.beginPath();x.arc(px,py,1.6,0,6.28);x.fill()}}
    if(s>=1){x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=1.4;x.beginPath();x.moveTo(x0+o.w*.2,y0);x.lineTo(x0+o.w*.5,y0+o.h*.5);x.lineTo(x0+o.w*.35,y0+o.h);x.stroke()}
    if(s>=2){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(x0,y0,o.w,o.h);x.beginPath();x.moveTo(x0+o.w*.8,y0);x.lineTo(x0+o.w*.55,y0+o.h*.45);x.lineTo(x0+o.w*.9,y0+o.h);x.stroke()}
    x.strokeStyle='#1c1917';x.lineWidth=2;x.strokeRect(x0,y0,o.w,o.h)}
  for(const p of B.dst.fx){const t=p.l/p.L;x.globalAlpha=p.puff?t*.45:Math.min(1,t*2);x.fillStyle=p.c;if(p.puff){x.beginPath();x.arc(p.x,p.y,p.s*(1.2-.4*t),0,6.28);x.fill()}else x.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s)}x.globalAlpha=1};
/* core.js draws any unknown obstacle as a 📚 circle: hide destructible ones from its own pass (we paint them in brEvDraw) */
const _dm=brDmg;brDmg=function(src,tgt,amt,kind,o){const B=typeof BR!=='undefined'?BR:null;
  if(B&&B.dst&&B.obs&&src&&tgt&&src.s!==tgt.s&&(kind==='ult'||kind==='ab')&&tgt.hp>0&&amt>0){for(const ob of B.obs){if(!ob.dst||ob.hp<=0)continue;const cx=Math.max(ob.x-ob.w/2,Math.min(ob.x+ob.w/2,tgt.x)),cy=Math.max(ob.y-ob.h/2,Math.min(ob.y+ob.h/2,tgt.y));
    if(Math.hypot(tgt.x-cx,tgt.y-cy)-tgt.r>DST_ABIL_R)continue;if((ob.abT||0)>B.time)continue;ob.abT=B.time+DST_ABIL_GATE;hurt(B,ob,amt*DST_ABIL_MUL)}}
  return _dm.apply(this,arguments)};
const _bd=brDraw;brDraw=function(){const B=typeof BR!=='undefined'?BR:null;if(!B||!B.dst||!B.obs)return _bd.apply(this,arguments);const ob=B.obs;B.obsDraw=ob;B.obs=ob.filter(o=>!o.dst);try{return _bd.apply(this,arguments)}finally{B.obs=ob;B.obsDraw=null}};
window.DST={hurt,stage,inside};
})();
