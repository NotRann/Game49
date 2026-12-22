/* brvariants.js — Brawl multi-variant arena system. ONE arena ('ward' / วอร์ด), SIX battlefield configurations, all data-driven.
 * Loaded after js/brdestruct.js (reuses its destruction engine: material HP, stages, debris, onBreak). core.js is not edited.
 * Variants only apply when a fight is started with a variant (picked in the arena-variant screen). With no variant selected, 'ward' is the unchanged legacy map.
 * Applies to classic 1v1/team fights only; survival / boss-rush / daily / tournament ignore variants (compat list). */
(function(){
const MAP='ward',KEY='brVar:ward';
const BEDW=.38,BEDH=32/540;
const bed=(x,y,hpf,extra)=>Object.assign({k:'bed',x,y,w:BEDW,h:BEDH,mat:'metal',paint:'bed',hpf:hpf==null?1:hpf},extra||{});
const crate=(x,y,w,h,mat,hpf,paint)=>({k:'blk',x,y,w,h,mat,hpf:hpf==null?1:hpf,paint:paint||''});
const BEDS=[[.19,.22],[.81,.5],[.19,.78]];
/* ---- TUNING: all gameplay numbers for the hazards live here ---- */
const TUNE={arcR:75,arcWarn:1.0,arcDmg:18,arcEvery:7,fireDmg:12,fireTick:.5,fireR:36,debrisWarn:1.4,debrisR:40,debrisDmg:28,debrisFirst:5,debrisEvery:8,debrisRubbleMax:4,lampHp:30,lampLightR:130,fighterLightR:85,darkA:.6};
const VARIANTS={
 standard:{n:'STANDARD',th:'มาตรฐาน',ic:'🏥',d:'วอร์ดตามแบบเดิม เตียง 3 เตียงสลับฟันปลา ทุกอย่างพังได้ค่อยๆ กลายเป็นซาก',
  obs:BEDS.map(([x,y])=>bed(x,y)),pits:[],lamps:[],haz:{},light:{kind:'normal'},cond:{dmg:0,integ:100,floors:1},diff:['วางเตียงเหมือนเดิม','เตียงโลหะพังได้ระหว่างแมตช์'],modes:['classic','team']},
 ruined:{n:'RUINED',th:'ซากปรักหักพัง',ic:'🧱',d:'เตียงแรกพังไปแล้ว เหลือซากและกำแพงแตกเป็นที่กำบังใหม่ เส้นสายตาเปิดขึ้น',
  obs:[bed(.81,.5,.4),bed(.19,.78,.7),
   crate(.19,.22,.09,.05,'concrete',.5,'rubble'),crate(.31,.2,.06,.04,'concrete',.4,'rubble'),
   crate(.5,.36,.04,.07,'brick',.6,'wall'),crate(.62,.74,.04,.07,'brick',.6,'wall'),crate(.36,.5,.05,.05,'concrete',.5,'rubble')],
  pits:[],lamps:[],haz:{},light:{kind:'dust'},cond:{dmg:60,integ:55,floors:1},diff:['เตียงที่ 1 พังแล้ว','กำแพงอิฐแตก 2 ช่วง','ซากคอนกรีต/กล่องไม้เป็นที่กำบัง','ซากพังต่อได้'],modes:['classic','team']},
 collapse:{n:'STRUCTURAL FAILURE',th:'โครงสร้างพัง',ic:'🕳️',d:'พื้นชั้นบนถล่มเป็นหลุม เห็นชั้นล่าง เดินผ่านไม่ได้แต่ยิงข้ามได้ ทำลายเสาค้ำแล้วพื้นถล่มเพิ่ม',
  obs:[bed(.19,.22),bed(.81,.5,.5),bed(.19,.78),
   Object.assign(crate(.4,.4,.05,.05,'concrete',1,'pillar'),{ob:{pit:[.5,.3,.1,.05]}}),
   Object.assign(crate(.6,.6,.05,.05,'concrete',1,'pillar'),{ob:{pit:[.5,.7,.1,.05]}})],
  pits:[[.5,.5,.1,.1]],lamps:[],haz:{},light:{kind:'normal'},cond:{dmg:25,integ:50,floors:'1 + ชั้นล่างเปิด'},diff:['หลุมกลางสนาม (เดินไม่ได้ ยิงผ่านได้)','เสาค้ำ 2 ต้น: พังแล้วพื้นถล่มเพิ่ม','ทางเดินเปลี่ยนเป็นอ้อมซ้าย/ขวา'],modes:['classic','team']},
 industrial:{n:'INDUSTRIAL EMERGENCY',th:'ไฟฟ้าขัดข้อง',ic:'⚡',d:'ไฟฉุกเฉินสีแดง ตู้ไฟฟ้า 2 ตู้ปล่อยอาร์คไฟเป็นจังหวะ ยิงทำลายตู้เพื่อหยุดอาร์ค',
  obs:[bed(.19,.22,.8),bed(.81,.5,.8),bed(.19,.78,.8),
   Object.assign(crate(.5,.3,.05,.08,'metal',1,'panel'),{panel:0}),Object.assign(crate(.5,.7,.05,.08,'metal',1,'panel'),{panel:1}),crate(.5,.5,.06,.06,'wood',1,'crate')],
  pits:[],lamps:[],haz:{arc:1},light:{kind:'emergency'},cond:{dmg:15,integ:80,floors:1},diff:['อาร์คไฟ ('+TUNE.arcDmg+' ดาเมจ รัศมี '+TUNE.arcR+') ทุก '+TUNE.arcEvery+' วิ มีเตือน 1 วิ','ทำลายตู้ไฟเพื่อหยุดอาร์ค','ไฟฉุกเฉินสีแดงกะพริบ'],modes:['classic','team']},
 night:{n:'NIGHT OPERATIONS',th:'ปฏิบัติการกลางคืน',ic:'🌙',d:'ไฟเพดาน 5 ดวงส่องสนาม ทุกคนมีไฟฉายรัศมีเท่ากัน ยิงไฟแตกพื้นที่นั้นจะมืด',
  obs:BEDS.map(([x,y])=>bed(x,y)),pits:[],lamps:[[.25,.25],[.75,.25],[.25,.75],[.75,.75],[.5,.5]],haz:{},light:{kind:'night'},cond:{dmg:0,integ:100,floors:1},diff:['มืด (ไม่บังตัวละคร เห็นจางลง)','ไฟเพดาน 5 ดวงพังได้ (ยิง/ระเบิด)','ไฟฉายทุกคนรัศมีเท่ากัน'],modes:['classic','team']},
 disaster:{n:'ACTIVE DISASTER',th:'ภัยพิบัติ',ic:'🔥',d:'เพดานหล่นเป็นระยะตามจุดที่เตือน ไฟลุกสองจุด เศษที่ตกกลายเป็นที่กำบังใหม่',
  obs:BEDS.map(([x,y])=>bed(x,y,.7)),pits:[],lamps:[],haz:{fire:[[.5,.2],[.5,.8]],debris:[[.5,.5],[.35,.35],[.65,.35],[.35,.65],[.65,.65],[.5,.36],[.5,.64]]},light:{kind:'dust'},cond:{dmg:30,integ:70,floors:1},diff:['เศษเพดานหล่น ('+TUNE.debrisDmg+' ดาเมจ) ทุก '+TUNE.debrisEvery+' วิ มีวงเตือน '+TUNE.debrisWarn+' วิ','ไฟลุก 2 จุด ('+TUNE.fireDmg+'/วิ)','เศษที่ตกเป็นที่กำบัง (พังได้)'],modes:['classic','team']}
};
const ORDER=['standard','ruined','collapse','industrial','night','disaster'];
const BVAR={ids:ORDER,map:MAP,tune:TUNE,list:()=>ORDER.map(i=>({id:i,...VARIANTS[i]})),get:i=>VARIANTS[i]||null,has:i=>!!VARIANTS[i],
  sel(){try{const v=localStorage.getItem(KEY);return VARIANTS[v]?v:null}catch(e){return null}},setSel(v){try{if(v&&VARIANTS[v])localStorage.setItem(KEY,v);else localStorage.removeItem(KEY)}catch(e){}},
  supports:(v,mode)=>!!(VARIANTS[v]&&VARIANTS[v].modes.includes(mode))};
window.BVAR=BVAR;
/* ---- pure state builder (also used by preview): no BR access ---- */
function build(id,W){const V=VARIANTS[id];if(!V)return null;
  const S={id,W,obs:[],pits:[],lamps:[],fires:[],panels:[],warn:[],dbT:TUNE.debrisFirst,dbN:0,arcT:[4,7.5],t:0};
  V.obs.forEach(c=>{const M=DST_MAT[c.mat],o={x:W*c.x,y:W*c.y,w:W*c.w,h:W*c.h,mat:c.mat,hp:Math.max(1,Math.round(M.hp*c.hpf)),mhp:M.hp,dst:1,paint:c.paint||''};
    if(c.panel!=null)o.panel=c.panel;if(c.ob&&c.ob.pit)o.onBreak=(B)=>{if(B.var)B.var.pits.push(c.ob.pit.map(v=>v*W));(B.dst.fx).push({x:o.x,y:o.y,vx:0,vy:0,l:.9,L:.9,s:60,c:'#a8a29e',puff:1});B.shake=Math.max(B.shake||0,.35)};
    S.obs.push(o)});
  V.pits.forEach(p=>S.pits.push([W*p[0],W*p[1],W*p[2],W*p[3]]));
  V.lamps.forEach(l=>S.lamps.push({x:W*l[0],y:W*l[1],hp:TUNE.lampHp,on:1}));
  if(V.haz.fire)V.haz.fire.forEach(f=>S.fires.push({x:W*f[0],y:W*f[1],r:TUNE.fireR}));
  S.light=V.light.kind;return S}
BVAR.build=build;
const inR=(f,x,y,w,h,r)=>Math.abs(f.x-x)<w/2+r&&Math.abs(f.y-y)<h/2+r;   /* r = full clearance (fighter radius included by the caller) */
function pushOut(f,p){const x0=p[0]-p[2]/2,x1=p[0]+p[2]/2,y0=p[1]-p[3]/2,y1=p[1]+p[3]/2,R=f.r*(f.st&&f.st.grow?1.5:1),cx=Math.max(x0,Math.min(x1,f.x)),cy=Math.max(y0,Math.min(y1,f.y));let dx=f.x-cx,dy=f.y-cy,d=Math.hypot(dx,dy);if(d>=R)return;
  if(d<.01){const l=f.x-x0,r=x1-f.x,u=f.y-y0,b=y1-f.y,m=Math.min(l,r,u,b);if(m===l){f.x=x0-R;dx=-1;dy=0}else if(m===r){f.x=x1+R;dx=1;dy=0}else if(m===u){f.y=y0-R;dx=0;dy=-1}else{f.y=y1+R;dx=0;dy=1}d=1}
  else{dx/=d;dy/=d;f.x=cx+dx*R;f.y=cy+dy*R}const v=f.vx*dx+f.vy*dy;if(v<0){f.vx-=v*dx;f.vy-=v*dy}}
BVAR.pushOut=pushOut;
function freeSpot(B,f){const bad=y=>B.obs.some(o=>inR(f,o.x,o.y,o.w,o.h,f.r+4))||B.var.pits.some(p=>inR(f,p[0],p[1],p[2],p[3],f.r+4));
  if(!bad(f.y))return;for(let d=8;d<BR_W;d+=8)for(const y of [f.y-d,f.y+d])if(y>f.r&&y<BR_W-f.r){const g={x:f.x,y,r:f.r};if(!(B.obs.some(o=>inR(g,o.x,o.y,o.w,o.h,f.r+4))||B.var.pits.some(p=>inR(g,p[0],p[1],p[2],p[3],f.r+4)))){f.y=y;return}}}
/* ---- fight start: wrap brFight to inject the saved variant; brMapInit to build it ---- */
const _bf=brFight;brFight=function(ids,o){o=o||{};if(!o.map)o=Object.assign({},o,{map:brMapKey()});
  if(o.map===MAP&&o.variant===undefined&&!o.surv&&!o.rush&&!o.daily&&!o.tour){const v=BVAR.sel();if(v)o=Object.assign({},o,{variant:v})}
  return _bf(ids,o)};
const _mi=brMapInit;brMapInit=function(B,k){_mi(B,k);const v=B.opt&&B.opt.variant;if(k!==MAP||!v||B.surv||B.rush||!VARIANTS[v])return;
  const S=build(v,BR_W);B.var=S;B.variant=v;B.obs=S.obs;B.dst={n0:S.obs.length,destroyed:0,seen:new WeakSet(),fx:[],log:[]};
  B.f.forEach(f=>freeSpot(B,f))};
/* ---- per-step: pits, lamps, hazards ---- */
const _ms=brMapStep;brMapStep=function(B,dt){
  const S=B.var;if(!S){return _ms(B,dt)}
  S.t+=dt;const L=B.f.filter(f=>f.hp>0&&!f.bench&&!f.off);
  /* lamps: projectile / explosion */
  if(S.lamps.length){for(const l of S.lamps){if(!l.on)continue;
    for(const q of B.pj||[]){if(Math.hypot(q.x-l.x,q.y-l.y)<14){l.hp-=typeof q.d==='number'?q.d:10;q.lampHit=1}}
    for(const b of B.booms||[]){if(!b.lampSeen)b.lampSeen=new Set();if(!b.lampSeen.has(l)&&Math.hypot(b.x-l.x,b.y-l.y)<b.r){b.lampSeen.add(l);l.hp-=60}}
    if(l.hp<=0){l.on=0;for(let i=0;i<10;i++){const a=i*.63+l.x,sp=60+(i*37%80);B.dst.fx.push({x:l.x,y:l.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:.5,L:.5,s:2,c:'#fde68a'})}B.shake=Math.max(B.shake||0,.1)}}}
  /* electrical panels: arc every N s while the panel stands */
  if(S.id==='industrial'){const pn=S.obs.filter(o=>o.panel!=null&&o.hp>0&&B.obs.includes(o));S.warn=S.warn.filter(w=>{w.t-=dt;if(w.t>0)return true;
      B.dst.fx.push({x:w.x,y:w.y,vx:0,vy:0,l:.3,L:.3,s:TUNE.arcR*1.4,c:'#93c5fd',puff:1});for(let i=0;i<16;i++){const a=i*.4,sp=100+(i*53%160);B.dst.fx.push({x:w.x,y:w.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:.35,L:.35,s:2,c:'#bfdbfe'})}B.shake=Math.max(B.shake||0,.22);try{snd('hz')}catch(e){}
      L.forEach(f=>{if(!f.st.inv&&Math.hypot(f.x-w.x,f.y-w.y)<TUNE.arcR+f.r)brDmg(f,f,TUNE.arcDmg,'self')});return false});
    pn.forEach(o=>{const i=o.panel;S.arcT[i]-=dt;if(S.arcT[i]<=0){S.arcT[i]=TUNE.arcEvery;S.warn.push({x:o.x,y:o.y,t:TUNE.arcWarn,T:TUNE.arcWarn,panel:i})}})}
  /* disaster: fire patches + falling debris */
  if(S.id==='disaster'){S.fires.forEach(z=>{z.tk=(z.tk||0)-dt;L.forEach(f=>{if(f.st.inv||Math.hypot(f.x-z.x,f.y-z.y)>z.r+f.r*.6)return;if(z.tk<=0){brDmg(f,f,TUNE.fireDmg*TUNE.fireTick,'self')}});if(z.tk<=0)z.tk=TUNE.fireTick;
      if(((S.t*7)|0)%3===0&&!z.sm){z.sm=1;B.dst.fx.push({x:z.x+((S.t*53)%20)-10,y:z.y-4,vx:0,vy:-30,l:.9,L:.9,s:16,c:'#44403c',puff:1})}if(((S.t*7)|0)%3!==0)z.sm=0});
    S.dbT-=dt;if(S.dbT<=0){S.dbT=TUNE.debrisEvery;const P=VARIANTS.disaster.haz.debris,p=P[Math.floor(Math.random()*P.length)];S.warn.push({x:p[0]*BR_W,y:p[1]*BR_W,t:TUNE.debrisWarn,T:TUNE.debrisWarn,deb:1})}
    S.warn=S.warn.filter(w=>{w.t-=dt;if(w.t>0)return true;if(!w.deb)return false;
      B.dst.fx.push({x:w.x,y:w.y,vx:0,vy:0,l:.6,L:.6,s:TUNE.debrisR*1.6,c:'#a8a29e',puff:1});for(let i=0;i<14;i++){const a=i*.45,sp=60+(i*41%140);B.dst.fx.push({x:w.x,y:w.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:.6,L:.6,s:3,c:'#78716c'})}B.shake=Math.max(B.shake||0,.3);try{snd('boom')}catch(e){}
      L.forEach(f=>{if(!f.st.inv&&Math.hypot(f.x-w.x,f.y-w.y)<TUNE.debrisR+f.r*.5)brDmg(f,f,TUNE.debrisDmg,'self')});
      const sz=BR_W*.06,mine=B.obs.filter(o=>o.rub).length;if(mine<TUNE.debrisRubbleMax&&!B.f.some(f=>inR(f,w.x,w.y,sz,sz,0))){const M=DST_MAT.concrete;B.obs.push({x:w.x,y:w.y,w:sz,h:sz,mat:'concrete',hp:Math.round(M.hp*.4),mhp:M.hp,dst:1,paint:'rubble',rub:1})}return false})}
  _ms(B,dt);
  /* pits: impassable to fighters, not to shots */
  B.f.forEach(f=>{if(f.hp>0&&!f.bench)S.pits.forEach(p=>pushOut(f,p))})};
/* ---- painters for variant objects (used live under the fighters, and by previews) ---- */
const P=window.DST_PAINT;
const base=(x,o,M)=>{const x0=o.x-o.w/2,y0=o.y-o.h/2;x.fillStyle=M.dk;x.fillRect(x0,y0,o.w,o.h);x.fillStyle=M.col;x.fillRect(x0+2,y0+2,o.w-4,o.h-4);return [x0,y0]};
const cracks=(x,o,s,x0,y0)=>{if(s>=1){x.strokeStyle='rgba(0,0,0,.7)';x.lineWidth=1.4;x.beginPath();x.moveTo(x0+o.w*.2,y0);x.lineTo(x0+o.w*.5,y0+o.h*.5);x.lineTo(x0+o.w*.35,y0+o.h);x.stroke()}if(s>=2){x.fillStyle='rgba(0,0,0,.28)';x.fillRect(x0,y0,o.w,o.h)}x.strokeStyle='#1c1917';x.lineWidth=2;x.strokeRect(x0,y0,o.w,o.h)};
P.bed=(x,o,s,M)=>{const x0=o.x-o.w/2,y0=o.y-o.h/2,lft=o.x<(window.__bvW||BR_W)/2;x.fillStyle='#94a3b8';x.fillRect(x0,y0+o.h-4,o.w,4);x.fillStyle=s>=2?'#cbd5e1':'#f8fafc';x.fillRect(x0,y0,o.w,o.h-4);x.fillStyle=s>=1?'#a5b4cf':'#93c5fd';x.fillRect(lft?x0+o.w*.3:x0,y0+2,o.w*.7,o.h-8);x.fillStyle='#fff';x.fillRect(lft?x0+4:x0+o.w*.7+4,y0+4,o.w*.3-8,o.h-12);cracks(x,o,s,x0,y0)};
P.rubble=(x,o,s,M)=>{const [x0,y0]=base(x,o,M);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<5;i++)x.fillRect(x0+((i*37)%Math.max(4,o.w-6)),y0+((i*23)%Math.max(4,o.h-5)),5,4);cracks(x,o,s,x0,y0)};
P.wall=(x,o,s,M)=>{const [x0,y0]=base(x,o,M);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;for(let yy=y0+8;yy<y0+o.h;yy+=8){x.beginPath();x.moveTo(x0,yy);x.lineTo(x0+o.w,yy);x.stroke()}cracks(x,o,s,x0,y0)};
P.crate=(x,o,s,M)=>{const [x0,y0]=base(x,o,M);x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=1.5;x.beginPath();x.moveTo(x0+2,y0+2);x.lineTo(x0+o.w-2,y0+o.h-2);x.moveTo(x0+o.w-2,y0+2);x.lineTo(x0+2,y0+o.h-2);x.stroke();cracks(x,o,s,x0,y0)};
P.pillar=(x,o,s,M)=>{const [x0,y0]=base(x,o,M);x.fillStyle='rgba(255,255,255,.2)';x.fillRect(x0+3,y0+3,o.w-6,3);x.fillStyle='#ef4444';x.fillRect(o.x-2,o.y-2,4,4);cracks(x,o,s,x0,y0)};
P.panel=(x,o,s,M)=>{const [x0,y0]=base(x,o,M);x.fillStyle='#0f172a';x.fillRect(x0+4,y0+4,o.w-8,o.h-8);const on=(BR&&BR.var&&BR.var.warn?BR.var.warn.some(w=>w.panel===o.panel):0);x.fillStyle=on?'#fde047':'#22c55e';x.beginPath();x.arc(o.x,o.y-o.h*.2,3,0,6.28);x.fill();x.strokeStyle='#facc15';x.lineWidth=1.2;x.beginPath();x.moveTo(x0+6,y0+o.h-7);x.lineTo(o.x,o.y+2);x.lineTo(x0+o.w-6,y0+o.h-7);x.stroke();cracks(x,o,s,x0,y0)};
/* pits (exposed lower level), warnings, fires, lamps fixtures */
function drawFloorFx(x,B,t){const S=B.var;if(!S)return;
  S.pits.forEach(p=>{const x0=p[0]-p[2]/2,y0=p[1]-p[3]/2;x.fillStyle='#070a0f';x.fillRect(x0,y0,p[2],p[3]);x.strokeStyle='#1e2a38';x.lineWidth=1;for(let xx=x0+10;xx<x0+p[2];xx+=14){x.beginPath();x.moveTo(xx,y0);x.lineTo(xx,y0+p[3]);x.stroke()}for(let yy=y0+10;yy<y0+p[3];yy+=14){x.beginPath();x.moveTo(x0,yy);x.lineTo(x0+p[2],yy);x.stroke()}
    x.fillStyle='#57534e';for(let i=0;i<p[2]/9;i++){const xx=x0+i*9+4,d=3+((i*7)%5);x.beginPath();x.moveTo(xx-4,y0);x.lineTo(xx,y0+d+2);x.lineTo(xx+4,y0);x.fill();x.beginPath();x.moveTo(xx-4,y0+p[3]);x.lineTo(xx,y0+p[3]-d-2);x.lineTo(xx+4,y0+p[3]);x.fill()}x.strokeStyle='#facc15';x.lineWidth=1.5;x.setLineDash([6,5]);x.strokeRect(x0,y0,p[2],p[3]);x.setLineDash([])});
  S.fires.forEach(z=>{const g=x.createRadialGradient(z.x,z.y,2,z.x,z.y,z.r);g.addColorStop(0,`rgba(253,186,116,${.85})`);g.addColorStop(.6,'rgba(239,68,68,.45)');g.addColorStop(1,'rgba(239,68,68,0)');x.fillStyle=g;x.beginPath();x.arc(z.x,z.y,z.r,0,6.28);x.fill();x.font='20px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🔥',z.x,z.y)});
  S.warn.forEach(w=>{const k=1-w.t/w.T,r=(w.deb?TUNE.debrisR:TUNE.arcR);x.strokeStyle=w.deb?`rgba(251,146,60,${.5+.5*k})`:`rgba(147,197,253,${.5+.5*k})`;x.lineWidth=3;x.setLineDash([6,4]);x.beginPath();x.arc(w.x,w.y,r,0,6.28);x.stroke();x.setLineDash([]);x.fillStyle=w.deb?`rgba(251,146,60,${.12+.25*k})`:`rgba(147,197,253,${.1+.22*k})`;x.beginPath();x.arc(w.x,w.y,r*k,0,6.28);x.fill();x.font='18px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(w.deb?'🪨':'⚡',w.x,w.y)});
  S.lamps.forEach(l=>{x.fillStyle=l.on?'#fde68a':'#44403c';x.beginPath();x.arc(l.x,l.y,5,0,6.28);x.fill();x.strokeStyle='#0f172a';x.lineWidth=1.5;x.stroke()})}
function drawOverlay(x,B,W,t,fighters){const S=B.var;if(!S)return;const kind=S.light;
  if(kind==='emergency'){const a=.10+.08*Math.abs(Math.sin(t*3.2));const g=x.createRadialGradient(W/2,W/2,W*.25,W/2,W/2,W*.75);g.addColorStop(0,'rgba(220,38,38,0)');g.addColorStop(1,`rgba(220,38,38,${a*2.2})`);x.fillStyle=g;x.fillRect(0,0,W,W);x.fillStyle=`rgba(127,29,29,${a*.5})`;x.fillRect(0,0,W,W)}
  else if(kind==='dust'){x.fillStyle='rgba(120,100,80,.10)';x.fillRect(0,0,W,W)}
  else if(kind==='night'){const c=B.dst&&B.dst.oc||(B.dst?(B.dst.oc=document.createElement('canvas')):document.createElement('canvas'));const cw=Math.round(x.canvas.width),ch=Math.round(x.canvas.height);if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}
    const o=c.getContext('2d');o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='source-over';o.clearRect(0,0,cw,ch);const k=cw/W;o.setTransform(k,0,0,k,0,0);o.fillStyle=`rgba(3,7,20,${TUNE.darkA})`;o.fillRect(0,0,W,W);o.globalCompositeOperation='destination-out';
    const lit=(px,py,r,a)=>{const g=o.createRadialGradient(px,py,r*.15,px,py,r);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.beginPath();o.arc(px,py,r,0,6.28);o.fill()};
    S.lamps.forEach(l=>{if(l.on)lit(l.x,l.y,TUNE.lampLightR,1)});(fighters||[]).forEach(f=>{if(f.hp>0)lit(f.x,f.y,TUNE.fighterLightR,.9)});
    x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(c,0,0);x.restore()}}
BVAR.drawFloorFx=drawFloorFx;BVAR.drawOverlay=drawOverlay;
const _ed=brEvDraw;brEvDraw=function(x,B){if(B&&B.var)drawFloorFx(x,B,B.time);_ed(x,B)};
const _dr=brDraw;brDraw=function(){_dr.apply(this,arguments);const B=BR;if(!B||!B.var||B.cam||!B.cx||!B.cv)return;const x=B.cx;x.save();x.setTransform(1,0,0,1,0,0);const S=B.cv.width/BR_W;x.setTransform(S,0,0,S,0,0);try{drawOverlay(x,B,BR_W,B.time,B.f)}catch(e){}x.restore()};

/* ================= arena-variant selection UI ================= */
const css=`.bv-ov{position:fixed;inset:0;z-index:2147483000;background:#0b0f14;color:#e5e7eb;display:flex;flex-direction:column;font-family:inherit;overflow:hidden}
.bv-top{display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #1f2937}.bv-top b{font-size:17px}.bv-top small{display:block;color:#94a3b8;font-size:12px}
.bv-x{min-width:44px;min-height:44px;border:0;border-radius:12px;background:#1f2937;color:#e5e7eb;font-size:18px}
.bv-main{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:1fr;gap:12px;padding:12px;align-content:start}
.bv-prev{width:100%;max-width:min(100%,56vh);aspect-ratio:1;justify-self:center;border-radius:14px;border:2px solid #334155;background:#111;display:block}
@media (max-width:899px){.bv-prev{max-width:min(100%,34vh)}}
.bv-info h2{margin:0 0 2px;font-size:20px}.bv-info .th{color:#fbbf24;font-weight:700;font-size:14px}.bv-info p{margin:6px 0;color:#cbd5e1;font-size:14px;line-height:1.45}
.bv-ind{display:grid;gap:6px;margin:8px 0}.bv-ind div{display:grid;grid-template-columns:96px 1fr 44px;align-items:center;gap:8px;font-size:12px;color:#94a3b8}.bv-ind i{display:block;height:8px;border-radius:5px;background:#1f2937;overflow:hidden}.bv-ind i u{display:block;height:100%;border-radius:5px;text-decoration:none}
.bv-diff{margin:6px 0 0;padding-left:18px;font-size:13px;color:#e2e8f0;line-height:1.5}.bv-meta{font-size:12px;color:#94a3b8;margin-top:6px}
.bv-cards{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:10px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #1f2937;-webkit-overflow-scrolling:touch}
.bv-c{flex:0 0 132px;scroll-snap-align:center;border:2px solid #334155;border-radius:14px;background:#111827;color:#e5e7eb;padding:6px;text-align:center;min-height:44px;cursor:pointer}
.bv-c canvas{width:100%;aspect-ratio:1;border-radius:9px;display:block}.bv-c b{display:block;font-size:12px;margin-top:5px}.bv-c small{display:block;font-size:11px;color:#94a3b8}
.bv-c.on{border-color:#fbbf24;background:#1c1a10;box-shadow:0 0 0 2px #fbbf2455}.bv-c.cur::after{content:'✔ ใช้อยู่';display:block;color:#4ade80;font-size:11px}
.bv-ok{min-height:48px;border:0;border-radius:12px;background:#fbbf24;color:#111;font-weight:800;font-size:15px;padding:0 18px;width:100%;margin-top:10px}.bv-leg{background:none;border:0;color:#94a3b8;text-decoration:underline;font-size:12px;min-height:44px;width:100%}
.bv-open{display:block;width:100%;min-height:46px;margin:8px 0;border:1px solid #475569;border-radius:12px;background:#1e293b;color:#fde68a;font-weight:700;font-size:14px;cursor:pointer}
@media (min-width:900px){.bv-main{grid-template-columns:minmax(380px,1.1fr) minmax(320px,1fr);align-items:start;padding:18px 28px}.bv-prev{max-width:min(100%,max(300px,calc(100vh - 340px)))}.bv-c{flex:0 0 150px}.bv-cards{justify-content:center}}`;
function paintPreview(cv,id,t,fighters){const W=540,S=build(id,W),px=cv.width,k=px/W,x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,px,px);x.setTransform(k,0,0,k,0,0);window.__bvW=W;
  x.fillStyle=BR_MAPS[MAP].bg;x.fillRect(0,0,W,W);const wf=window.BAREN&&BAREN.wardFloor(x,W);x.globalAlpha=wf?0:.13;x.font='22px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let j=0;j<14;j++)x.fillText(BR_MAPS[MAP].deco||'',((j*97)%13)/13*W+14,((j*53)%11)/11*W+14);x.globalAlpha=1;
  const B={var:S,obs:S.obs,dst:{fx:[],oc:null},time:t||0,ev:null};if(id==='industrial')S.warn=[{x:S.obs.find(o=>o.panel===0).x,y:S.obs.find(o=>o.panel===0).y,t:.4,T:1,panel:0}];if(id==='disaster')S.warn=[{x:W*.5,y:W*.5,t:.6,T:1.4,deb:1}];
  S.obs.forEach(o=>{if(id==='ruined'||id==='disaster'){}});
  try{brEvDraw(x,B)}catch(e){}
  const fs=(fighters===false)?[]:[{x:W*.25,y:W*.45,hp:1,c:'#fbbf24'},{x:W*.75,y:W*.42,hp:1,c:'#ef4444'}];fs.forEach(f=>{x.fillStyle=f.c;x.beginPath();x.arc(f.x,f.y,22,0,6.28);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke()});
  try{drawOverlay(x,B,W,t||0,fs)}catch(e){}window.__bvW=0}
BVAR.paintPreview=paintPreview;
function stat(label,v,col){return `<div>${label}<i><u style="width:${Math.max(0,Math.min(100,v))}%;background:${col}"></u></i><span>${v}%</span></div>`}
const addCss=BVAR.css=()=>{if(!document.getElementById('bvCss')){const st=document.createElement('style');st.id='bvCss';st.textContent=css;document.head.appendChild(st)}};
function openUI(onDone){if(document.getElementById('bvOv'))return;addCss();
  const cur=BVAR.sel();let pick=cur||'standard';const ov=document.createElement('div');ov.className='bv-ov';ov.id='bvOv';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','เลือกสภาพสนามวอร์ด');
  ov.innerHTML=`<div class="bv-top"><button class="bv-x" aria-label="ปิด">✕</button><div><b>${BR_MAPS[MAP].ic} ${BR_MAPS[MAP].n}</b><small>เลือกสภาพสนาม · สนามเดียว 6 สภาพ</small></div></div>
   <div class="bv-main"><canvas class="bv-prev" id="bvBig" width="540" height="540"></canvas><div class="bv-info" id="bvInfo"></div></div>
   <div class="bv-cards" id="bvCards"></div>`;document.body.appendChild(ov);
  const cards=ov.querySelector('#bvCards'),big=ov.querySelector('#bvBig'),info=ov.querySelector('#bvInfo');let tm=0,raf=0;
  BVAR.ids.forEach(id=>{const V=VARIANTS[id],c=document.createElement('button');c.className='bv-c';c.dataset.id=id;c.setAttribute('aria-label',V.n+' '+V.th);c.innerHTML=`<canvas width="200" height="200"></canvas><b>${V.ic} ${V.th}</b><small>${V.n}</small>`;cards.appendChild(c);paintPreview(c.querySelector('canvas'),id,0.3,false);c.onclick=()=>{pick=id;render()}});
  function render(){const V=VARIANTS[pick];cards.querySelectorAll('.bv-c').forEach(c=>{c.classList.toggle('on',c.dataset.id===pick);c.classList.toggle('cur',c.dataset.id===cur);c.setAttribute('aria-pressed',c.dataset.id===pick)});
    const fl=V.cond.floors;info.innerHTML=`<h2>${V.ic} ${V.th}</h2><div class="th">${V.n}</div><p>${V.d}</p><div class="bv-ind">${stat('สภาพพัง',V.cond.dmg,'#f97316')}${stat('โครงสร้าง',V.cond.integ,'#38bdf8')}</div>
     <b style="font-size:13px">ความต่างด้านเกมเพลย์</b><ul class="bv-diff">${V.diff.map(d=>`<li>${d}</li>`).join('')}</ul><div class="bv-meta">ชั้น/ระดับ: ${fl===1?'1 ชั้น':fl} · โหมดที่รองรับ: ${V.modes.map(m=>({classic:'1v1',team:'ทีม'}[m]||m)).join(', ')} · ใช้ไม่ได้ใน Survival / Boss Rush / ทัวร์นาเมนต์</div>
     <button class="bv-ok" id="bvOk">✔ เลือก “${V.th}”</button><button class="bv-leg" id="bvLeg">ใช้วอร์ดแบบเดิม (ไม่มีสภาพสนาม)</button>`;
    info.querySelector('#bvOk').onclick=()=>{BVAR.setSel(pick);close()};info.querySelector('#bvLeg').onclick=()=>{BVAR.setSel(null);close()};
    const c=cards.querySelector(`[data-id="${pick}"]`);if(c&&c.scrollIntoView)c.scrollIntoView({inline:'center',block:'nearest'})}
  function loop(){tm+=1/30;if(!document.getElementById('bvOv'))return;paintPreview(big,pick,tm);raf=setTimeout(loop,100)}
  function close(){clearTimeout(raf);ov.remove();try{onDone&&onDone()}catch(e){}}
  ov.querySelector('.bv-x').onclick=close;render();loop()}
BVAR.openUI=openUI;
const _mr=brMapRow;brMapRow=function(){let h=_mr.apply(this,arguments);if(BR_MAP===MAP){const v=BVAR.sel(),V=v&&VARIANTS[v];h+=`<button class="bv-open" data-bvopen="1">🏥 สภาพสนาม: ${V?V.ic+' '+V.th:'แบบเดิม'} ›</button>`}return h};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bvopen]');if(!b)return;e.preventDefault();e.stopPropagation();openUI(()=>{const V=VARIANTS[BVAR.sel()];document.querySelectorAll('[data-bvopen]').forEach(x=>x.textContent=`🏥 สภาพสนาม: ${V?V.ic+' '+V.th:'แบบเดิม'} ›`)})},true);
})();
