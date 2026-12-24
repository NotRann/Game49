/* Realism native simulation. PlayerSystem: actors, equipment, spawning, movement, vision. No page, canvas or sound access: it announces through events.js. */
import { MS } from './state.js';
import { WEIGHT, ai, aiNeed } from './AISystem.js';
import { conditionTick } from './CombatSystem.js';
import { foes, pickKS } from './EquipmentSystem.js';
import { giveSlots } from './ObjectiveSystem.js';
import { fire, gun, mkGun, mkSpec, nvCant, reloadTick, total } from './WeaponSystem.js';
import { freeSpot, inCover, ray } from './WorldSystem.js';
import { D, DEVON, ENV, FU, H, KS, LE, MAPS, MEDS, NEAR, NT, PERKS, TA, TOUCH, UNL, W, cam, hyp, mouse, opt } from './data.js';
import { emit } from './events.js';
import { K, PICK, angd, clamp, firstWp, rnd } from './util.js';

export const has=(a,k)=>{if(!a.pk)return false;const i=a.pk.indexOf(k);if(i<0)return false;const s=PERKS.findIndex((L,si)=>L.some(p=>p[0]===k));return !MS.G||MS.G.t>=UNL[s]||(DEVON&&!!MS.DF.rlPerks)};
/* attachment gameplay effects (derived from the loadout's equipped attachments) */
export function attFx(kit){const m=(kit&&kit.mods)||{},att=(kit&&kit.att)||{},f={zoom:1,laser:0,wt:1,n:0};
 for(const s in att){const A=D.A&&D.A[s]&&D.A[s][att[s]];if(!A)continue;f.n++;if(s==='opt'){const mm=/(\d+(?:\.\d+)?)\s*x/i.exec(A[0]+' '+(A[1]||''));f.zoom=Math.max(f.zoom,mm?Math.min(8,parseFloat(mm[1])):1)}if(s==='las'&&A[3]&&A[3].loud)f.laser=1}
 f.wt=Math.max(.85,1-.012*f.n-((m.mag||0)>30?.02:0));return f}
/* ================= actors ================= */
export function buildSlots(kit,a){const m=kit.mods||{};let p=mkSpec(kit.p,m),s=kit.s?mkSpec(kit.s,kit.smods||{}):null,me=mkSpec(kit.m||K(firstWp('me','kn')),{});
 if(!me||!me.melee)me=mkSpec(K(firstWp('me','kn')),{});
 if(!s||s.melee)s=mkSpec(K(firstWp('hg')),{});
 if(!p)p=mkSpec(K(firstWp('ar')),m);
 let g1,g2,g3;
 if(p.melee){g1={s:p,melee:1};g3={s:p,melee:1}}else{g1=mkGun(p,1);g3={s:me,melee:1}}
 g2=mkGun(s,2);
 if(has(a,'overkill')&&!p.melee){const alt=firstWp(['ar','smg','lmg','br'].find(c=>c!==p.c)||'smg');const sp=mkSpec(K(alt),{});if(sp)g2=mkGun(sp,1)}
 if(has(a,'bandolier')){[g1,g2].forEach(g=>{if(g&&!g.melee)g.max+=g.s.pk})}
 return[g1,g2,g3]}
export function mkActor(def,team,idx,isP){const kit=def.kit;const a={team,idx,isP,fx:attFx(kit),name:def.name||'—',img:def.img,kit,x:0,y:0,hp:100,mhp:100,ang:team?Math.PI:0,cur:0,last:0,cd:0,sw:0,swMax:.3,rl:0,rlMax:1,rlS:0,rec:0,slow:0,flash:0,dead:0,vx:0,vy:0,mel:0,pk:[],trig:0,bq:0,blind:0,stun:0,stim:0,nvg:0,rage:0,sil:0,trophy:0,inv:0,lastHit:0,ls:0,
  k:0,d:0,dmg:0,shots:0,hits:0,heads:0,st:{lb:0,hb:0,fx:0,pn:0,pnI:0},use:null,med:{band:2,tq:1,splint:1,pain:1,ifak:1},ai:{k:rnd(0,9),state:'fight'},trail:0,fs:0};
 a.pk=isP?MS.PICKS.slice():PERKS.map(L=>PICK(L)[0]);return a}
export function equip(a){a.sus=0;a.mhp=100+(a.lsHp||0)+(has(a,'iron')?25:0)+(a.buy&&a.buy.arm?25:0);a.hp=a.mhp;giveSlots(a);a.last=0;a.rl=0;a.sw=0;a.cd=0;a.bq=0;a.dead=0;a.st={lb:0,hb:0,fx:0,pn:0,pnI:0};a.use=null;a.ls=0;a.blind=0;a.stun=0;a.stim=0;a.nvg=0;a.nvgB=0;a.nvW=0;a.lv=0;a.rage=0;a.sil=0;a.trophy=0;a.slow=0;a.rec=0;
 a.ksq=[];a.ov=0;a.ovT=0;a.jug=0;a.rdr=0;a.med={band:2,tq:1,splint:1,pain:1,ifak:1+(a.kit.fu==='medkit'?1:0)};
 const P=has(a,'pocket')?1:0,De=has(a,'demo')?1:0,le=LE[a.kit.le]||LE.frag,ta=TA[a.kit.ta]||TA.flash;
 a.gr={le:{k:a.kit.le in LE?a.kit.le:'frag',n:le.n+P+De},ta:{k:a.kit.ta in TA?a.kit.ta:'flash',n:ta.n+P},fu:{k:a.kit.fu in FU?a.kit.fu:'medkit',cd:10,ch:1+P}};a.gr.le.n+=Math.max(0,Math.round((a.kit.mods&&a.kit.mods.nade)||0))}
export function spawnPos(a){const M=MS.MAPD||MAPS.yard,Q=(MS.SPAWN||M.sp)[MS.G&&MS.G.ffa?(Math.random()<.5?1:0):(a.team?1:0)];const Z=MS.G&&MS.G.zone;if(Z&&Math.max(Z.m,Z.tgt)>0){const zm=Math.max(Z.m,Z.tgt)+50,zy=Math.max(Z.m,Z.tgt)*.5+50,x0=zm,x1=W-zm,y0=zy,y1=H-zy;if(x1-x0>160&&y1-y0>120){const w=(x1-x0)*.38;for(let i=0;i<80;i++){a.x=a.team?x1-rnd(0,w):x0+rnd(0,w);a.y=rnd(y0,y1);if(!inCover(a.x,a.y,18)&&!ENV.reserved(a.x,a.y))return}const f=freeSpot((x0+x1)/2,(y0+y1)/2);a.x=f[0];a.y=f[1];return}}
 for(let i=0;i<60;i++){a.x=Q[0]+rnd(0,Q[2]);a.y=Q[1]+rnd(0,Q[3]);if(!inCover(a.x,a.y,18)&&!ENV.reserved(a.x,a.y))return}const f=freeSpot(Q[0]+Q[2]/2,Q[1]+Q[3]/2);a.x=f[0];a.y=f[1]}
export function fovOf(o,lit){const s=gun(o).s,sn=['sn','mk'].includes(s.c),ct=nvCant(o),zoom=o.isP&&(mouse.rmb||TOUCH.zoom)&&sn&&!ct,eg=has(o,'eagle')?1.2:1,z=(o.fx&&o.cur===0&&!s.melee&&!ct)?(o.fx.zoom||1):1;let fov=1.95-.2*(z-1),rg=(sn?1100:820)*(1+.12*(z-1));if(zoom){fov*=.54;rg*=1.55}if(MS.G&&((MS.G.ev&&MS.G.ev.k==='dark')||MS.G.night)&&!lit){const nv=o.nvg>0,w=nv?(o.nvW||0):0;fov*=nv?NT.nvFov*(1-w)+NT.noFov*w:NT.noFov;rg*=nv?NT.nvRange*(1-w)+NT.noNv*w:NT.noNv}return{fov:Math.max(.7,fov),range:rg*eg*ENV.visMul(MS.G?MS.G.t:0)}}
export function inCone(o,a,fov,range){const d=hyp(a.x-o.x,a.y-o.y);if(d>range)return false;if(d<NEAR)return ray(o.x,o.y,a.x,a.y,true);return Math.abs(angd(Math.atan2(a.y-o.y,a.x-o.x),o.ang))<fov/2&&ray(o.x,o.y,a.x,a.y,!gun(o).s.th)}
export function seen(p,a){for(const o of MS.G.acts){if(o.team!==p.team||o.dead)continue;const f=fovOf(o,MS.G.night&&a.lv>NT.lit);if(inCone(o,a,f.fov,f.range))return true}
 if(a.wk>MS.G.t&&a.wkT===p.team)return true;
 if(a.lit>0&&hyp(a.x-p.x,a.y-p.y)<a.litR&&ray(p.x,p.y,a.x,a.y,true))return true;
 if(MS.G.rev[p.team]>MS.G.t&&MS.G.jam[p.team]<=MS.G.t&&hyp(a.x-p.x,a.y-p.y)<(MS.G.revMode?MS.G.revMode[p.team]:0)&&!has(a,'ghost'))return true;return false}
export function seen2(p,x,y){const f=fovOf(p);return inCone(p,{x,y},f.fov,f.range)}
export function mvMul(a){let m=WEIGHT(a)*(a.slow>0?.55:1)*(a.sw>0?.9:1)*(a.st.fx?.7:1)*(a.stim>0?1.3:1)*(a.stun>0?.55:1)*(has(a,'doubletime')?1.1:1)*(a.rage>0?1.15:1)*(a.use?.55:1)*(a.jug>0?.85:1)*(a.isP&&DEVON&&MS.DF.rlFast?1.6:1)*(a.use&&has(a,'tough')?1:1)*(ENV.wet(a.x,a.y)?ENV.WET:1);if(has(a,'rage')&&a.hp<a.mhp*.35)m*=1.1;if(gun(a).melee)m*=1.15;if(a.st.hb||a.st.lb)m*=.97;return m}
export function move(a,dt){const nx=a.x+a.vx*dt,ny=a.y+a.vy*dt;if(!inCover(nx,a.y,10))a.x=clamp(nx,12,W-12);if(!inCover(a.x,ny,10))a.y=clamp(ny,12,H-12)}
export function pickup(a){for(let i=MS.G.crates.length-1;i>=0;i--){const c=MS.G.crates[i];if(hyp(c.x-a.x,c.y-a.y)<24){const pr=a.slots[0],sc=a.slots[1];const got=[];if(pr&&!pr.melee&&total(pr)<pr.max){pr.res=Math.min(pr.max-pr.mag,pr.res+pr.s.pk);got.push('กระสุนหลัก')}if(sc&&!sc.melee&&total(sc)<sc.max){sc.res=Math.min(sc.max-sc.mag,sc.res+sc.s.pk);got.push('กระสุนรอง')}a.med.band++;got.push('ผ้าพันแผล');if(c.ks){const k=pickKS();if(a.ksq.length<2){a.ksq.push(k);got.push('สตรีค '+KS[k].n)}else got.push('สตรีคเต็ม')}if(Math.random()<.5){const k=PICK(['tq','splint','pain','ifak']);a.med[k]++;got.push(MEDS[k].n)}a.hp=Math.min(a.mhp,a.hp+15);MS.G.crates.splice(i,1);a.nCrate=(a.nCrate||0)+1;emit('feed',(a.isP?'คุณ':a.name)+' เก็บกล่องซัพพลาย · '+got.join(' · '));emit('sound','rl2',.9,a.x,a.y)}}
 for(let i=MS.G.drops.length-1;i>=0;i--){const d=MS.G.drops[i];if(hyp(d.x-a.x,d.y-a.y)<26&&(a.isP?a.wantPick:(aiNeed(a)))){const old=a.slots[0];MS.G.drops.splice(i,1);if(old&&!old.melee&&total(old)>0)MS.G.drops.push({x:a.x,y:a.y,g:{s:old.s,mag:old.mag,res:old.res,max:old.max},life:45});a.slots[0]={s:d.g.s,mag:d.g.mag,res:d.g.res,max:d.g.max};a.sw=.4;a.swMax=.4;a.rl=0;emit('feed',(a.isP?'คุณ':a.name)+' หยิบ '+d.g.s.n)}}a.wantPick=0}
export function pickLock(p){const w=gun(p).s,rng=w.melee?70:Math.min(1600,w.spd*w.life*.95);let tg=null,bd=1e9;
 for(const o of foes(p)){const d=hyp(o.x-p.x,o.y-p.y);if(d>rng||!ray(p.x,p.y,o.x,o.y,true))continue;
  if(!w.melee&&(o.x<cam.x-20||o.x>cam.x+MS.VW+20||o.y<cam.y-20||o.y>cam.y+MS.VH+20))continue;
  if(d<bd){bd=d;tg=o}}return tg}
export function aimTouch(p,dt,mx,my){let wf=TOUCH.fire;MS.G.lockT=null;const tg=(opt.assist||opt.auto)?pickLock(p):null;
 if(TOUCH.drag)p.ang=Math.atan2(TOUCH.ay,TOUCH.ax);else if(hyp(mx,my)>.2&&!tg)p.ang=Math.atan2(my,mx);
 if(tg){MS.G.lockT=tg;const ta=Math.atan2(tg.y-p.y,tg.x-p.x);p.ang+=angd(ta,p.ang)*Math.min(1,dt*(TOUCH.drag?9:16))}return wf}
export function updCam(dt){const p=MS.G.p,sn=['sn','mk'].includes(gun(p).s.c);let lx=0,ly=0;const e=has(p,'eagle')?1.25:1;if(!MS.touch){const k=sn?(mouse.rmb?.5:.22):.07;lx=(mouse.sx-MS.VW/2)*k*2*e;ly=(mouse.sy-MS.VH/2)*k*2*e}else{const k=(opt.camLead?(sn?(TOUCH.zoom?300:120):60):(sn&&TOUCH.zoom?150:0))*e;lx=Math.cos(p.ang)*k;ly=Math.sin(p.ang)*k}
 const tx=clamp(p.x+lx-MS.VW/2,0,W-MS.VW),ty=clamp(p.y+ly-MS.VH/2,0,H-MS.VH),f=1-Math.pow(.00002,dt);cam.x+=(tx-cam.x)*f;cam.y+=(ty-cam.y)*f;mouse.x=mouse.sx+cam.x;mouse.y=mouse.sy+cam.y}
/* respawn wait; true while the actor must not act this frame */
export function respawnTick(a,dt){
  if(MS.G.sd&&MS.G.sd.frz>0){a.vx=a.vy=0;return true}
  if(a.dead){if(MS.G.noResp&&!(MS.G.mode==='ls'&&!a.isP))return true;a.rt-=dt;if(a.rt<=0){if(a.isP&&MS.G.pendKit){a.kit=Object.assign({},a.kit,MS.G.pendKit);a.fx=attFx(a.kit);MS.G.pendKit=null;emit('feed','ชุดอาวุธใหม่พร้อมใช้งาน')}equip(a);spawnPos(a);a.inv=1.5;if(a.isP){cam.x=clamp(a.x-MS.VW/2,0,W-MS.VW);cam.y=clamp(a.y-MS.VH/2,0,H-MS.VH)}}return true}
  
  return false}
/* fire-rate, burst and effect timers of one actor */
export function timerTick(a,dt){
  a.cd=Math.max(0,a.cd-dt);if(a.cd<=0&&a.bq>0){a.bq--;a.cd=0;a.bqB=1;if(!fire(a))a.bq=0;a.cd=a.bq>0?(gun(a).s.act==='sxs'?.01:gun(a).s.hyper?.033:.07):(gun(a).s.hyper?.14:.3);if(a.bq<=0)a.bqB=0}else if(a.bq<=0)a.bqB=0;
  a.sw=Math.max(0,a.sw-dt);a.slow=Math.max(0,a.slow-dt);a.flash=Math.max(0,a.flash-dt);a.lit=Math.max(0,(a.lit||0)-dt);a.mapT=Math.max(0,(a.mapT||0)-dt);a.mel=Math.max(0,a.mel-dt);a.blind=Math.max(0,a.blind-dt);a.stun=Math.max(0,a.stun-dt);a.stim=Math.max(0,a.stim-dt);a.nvg=Math.max(0,a.nvg-dt);a.rage=Math.max(0,a.rage-dt);a.sil=Math.max(0,a.sil-dt);a.trophy=Math.max(0,a.trophy-dt);a.inv=Math.max(0,a.inv-dt);
  a.rec=Math.max(0,a.rec-dt*(hyp(a.vx,a.vy)>20?.05:.14));a.jug=Math.max(0,a.jug-dt);a.rdr=Math.max(0,a.rdr-dt);if(a.ovT>0){a.ovT-=dt;if(a.ovT<=0)a.ov=0}}
export function actorTick(a,dt){if(respawnTick(a,dt))return;
  if(!a.isP)ai(a,dt);
  timerTick(a,dt);conditionTick(a,dt);reloadTick(a,dt);
  // field cooldown
  const f=a.gr.fu;if(f.cd>0&&f.cd<900)f.cd=Math.max(0,f.cd-dt);
  move(a,dt);pickup(a)}
/* ================= render ================= */
export function vis(a){const p=MS.G.p;if(a.team===p.team||a===p)return true;return false}
