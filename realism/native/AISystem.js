/* Realism native simulation. AISystem: what a bot sees, wants, buys and does. Paths come from NavSystem. No page access. */
import { MS } from './state.js';
import { autoTreat } from './CombatSystem.js';
import { foes, useField, useLethal, useSonar, useStreak, useTac } from './EquipmentSystem.js';
import { buyDo, buyGun, objGoal, ownGun } from './ObjectiveSystem.js';
import { fovOf, has, inCone, mvMul } from './PlayerSystem.js';
import { navStep } from './NavSystem.js';
import { fire, gun, irOn, laserOn, lightOn, startReload, swapTo, total } from './WeaponSystem.js';
import { freeSpot, outZone, ray, slBeam } from './WorldSystem.js';
import { D, DEVON, ENV, GP, H, KS, LE, NT, SHOP, W, hyp } from './data.js';
import { K, angd, clamp, rnd } from './util.js';

/* AI shopping: random gun, but what it can afford follows its money; leftovers go to armor, grenades and medical items */
export function aiBuy(a){const own=ownGun(a);let g=null;const cash=a.cash||0;
 if(!a.buy.gun||Math.random()<.15){const cl=Object.keys(GP).filter(c=>GP[c]<=cash);
  const save=cash<GP.ar&&cash>=GP.smg&&Math.random()<.3;
  if(cl.length&&!save){const wt=cl.map(c=>Math.pow(GP[c],1.4));let r=Math.random()*wt.reduce((x,y)=>x+y,0),c=cl[0];for(let i=0;i<cl.length;i++){r-=wt[i];if(r<=0){c=cl[i];break}}
   if(own&&own.cls===c&&Math.random()<.4)g=own;else{const L=D.WP.filter(w=>w[2]===c);const w=L[Math.floor(Math.random()*L.length)];g={p:K(w),mods:{},cls:c,n:w[0],price:GP[c]}}}}
 if(g&&(!a.buy.gun||GP[g.cls]>GP[a.buy.gun.cls]))buyGun(a,g);
 let n=0;while(n++<10){const L=SHOP.filter(it=>it.k!=='ammo'&&(a.cash||0)>=it.p&&it.ok(a)&&(it.k!=='arm'||Math.random()<.8));if(!L.length||Math.random()<.1)break;buyDo(a,L[Math.floor(Math.random()*L.length)].k)}}
export function roleAssign(){if(MS.G.mode!=='sd')return;for(const t of [0,1]){const L=MS.G.acts.filter(a=>a.team===t&&!a.isP);const nr=L.length>=5?2:L.length>=3?1:0;const arr=L.map((_,i)=>i<nr?'roam':'hold');for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}let h=0;L.forEach((a,i)=>{a.role=arr[i];a.rsite=arr[i]==='hold'?(h++%2):0;a.rw=null})}}
export function roamPt(a,atk){const now=MS.G.t;if(!a.rw||now>a.rw.u||hyp(a.rw.x-a.x,a.rw.y-a.y)<50){let L=MS.PTS.concat(MS.SITES);if(atk){const f=L.filter(p=>a.team?p[0]<W*.6:p[0]>W*.4);if(f.length)L=f}const p=L[Math.floor(Math.random()*L.length)],f=freeSpot(clamp(p[0]+rnd(-170,170),80,W-80),clamp(p[1]+rnd(-170,170),80,H-80));a.rw={x:f[0],y:f[1],u:now+rnd(6,11)}}return a.rw}
export function sonarAI(dt){if(!MS.G.ev||MS.G.ev.k!=='dark')return;for(const a of MS.G.acts){if(a.isP||a.dead||!a.sonar)continue;a.snT=(a.snT||rnd(2,7))-dt;if(a.snT<=0)useSonar(a)}}
export function aiNeed(a){const pr=a.slots[0],sc=a.slots[1];const emp=x=>!x||x.melee||total(x)<=0;return (emp(pr)||pr.melee)&&emp(sc)}
/* AI weapon choice: melee-first fighters use the sidearm at range and the blade up close; gun users swap to sidearm/knife instead of reloading in a fight */
export function aiWeapon(a,tgt,d,dt){const A=a.ai,pr=a.slots[0],sc=a.slots[1];A.wt=(A.wt||0)-dt;if(a.sw>0||a.use||A.wt>0)return;
 const ok=x=>x&&!x.melee&&total(x)>0,mi=pr.melee?0:2,cg=gun(a);let want=a.cur;
 if(pr.melee){
  if(tgt){if(!ok(sc))want=mi;else if(d<=110)want=mi;else if(d>=150)want=1}
  else want=mi;
 }else{
  const pref=ok(pr)?0:ok(sc)?1:mi;want=pref;
  if(tgt){
   if(d<42&&(a.rl>0||(!cg.melee&&cg.mag<=0)||pref===mi))want=mi;
   else if(pref===0&&pr.mag<=0&&ok(sc)&&sc.mag>0&&d<340)want=1;
   else if(a.cur===1&&pref===0&&pr.mag>0&&d>=220)want=0;
   else if(a.cur===1&&sc.mag>0&&pref===0&&pr.mag>0&&d<220)want=1;
   else if(a.cur===mi&&d>=70)want=pref;
  }else if(a.cur===1&&pr.mag>0&&ok(pr))want=0;
 }
 if(want!==a.cur&&a.slots[want]){swapTo(a,want);A.wt=.9}}
/* ---- one bot, one frame. The stages run in this order, and the order is part of the rules (it fixes who draws which random number). ---- */
const GO={x:0,y:0,fire:0};   /* where to walk and whether to pull the trigger; refilled for every bot, every frame */
/* 1. treat wounds after a quiet moment, spend a killstreak */
function aiUpkeep(a,dt){const A=a.ai;
 if(!a.use&&MS.G.t-a.lastHit>1.6){if((a.st.hb||a.hp<a.mhp*.5||a.st.fx&&Math.random()<.02||a.st.lb&&Math.random()<.03))autoTreat(a)}
 if(a.ksq&&a.ksq.length){A.ks=(A.ks===undefined?rnd(3,7):A.ks)-dt;if(A.ks<=0){A.ks=rnd(3,6);const t0=A.lastT;if(!KS[a.ksq[0]].t||(t0&&!t0.dead))useStreak(a)}}}
/* 2. the nearest enemy it can really see: distance, cover, smoke, view cone, light, perks */
export function aiSee(a,dt,enemies){let tgt=null,bd=1e9;
 a.alert=Math.max(0,(a.alert||0)-dt);const fv=fovOf(a),fvL=MS.G.night?fovOf(a,true):fv;
 for(const o of enemies){const d=hyp(o.x-a.x,o.y-a.y);const fq=(MS.G.night&&o.lv>NT.lit)?fvL:fv;const sil=o.sil>0,cold=has(o,'cold');const det=(sil?220:cold?520:900)*(has(o,'ghost')?.85:1)*(laserOn(o)&&(!irOn(o)||a.nvg>0)?1.25:1)*(lightOn(o)?1.35:1);
  if(d>det*(MS.G.jam[a.team]>MS.G.t?.6:1))continue;if(!ray(a.x,a.y,o.x,o.y,true))continue;if(a.blind>0)continue;if(!(a.alert>0)&&!inCone(a,o,fq.fov,Math.min(det,fq.range)))continue;if(d<bd){bd=d;tgt=o}}
 return[tgt,bd]}
/* 3. low on ammunition and not pressed: walk to a crate or a dropped gun */
function aiScavenge(a,tgt,bd){const A=a.ai,pr=a.slots[0],sc=a.slots[1];const needAmmo=aiNeed(a)||(!pr.melee&&total(pr)+(sc?total(sc):0)<(pr.s.pk*1.2));A.state='fight';
 if(needAmmo&&!(tgt&&bd<260)){let best=null,b2=1e9;for(const c of MS.G.crates){const d=hyp(c.x-a.x,c.y-a.y);if(d<b2){b2=d;best=c}}for(const d0 of MS.G.drops){const d=hyp(d0.x-a.x,d0.y-a.y)+60;if(d<b2){b2=d;best=d0}}if(best&&b2<900){GO.x=best.x;GO.y=best.y;A.state='scav'}}}
/* 4a. enemy in sight: turn, keep the range of the weapon, shoot after the reaction time, now and then a gadget */
function aiFight(a,tgt,d,g,dt){const A=a.ai,pr=a.slots[0],ang=Math.atan2(tgt.y-a.y,tgt.x-a.x);A.seen=(A.seen||0)+dt;A.lastT=tgt;a.ang+=clamp(angd(ang,a.ang),-1,1)*Math.min(1,dt*(g.melee?9:6));
 if(A.state==='fight'){const w=g.s,ideal=g.melee?28:pr.melee?100:w.c==='sn'?460:w.c==='sg'?120:w.c==='smg'?170:w.c==='hg'?150:250;const dir=(pr.melee&&!g.melee)?(d>100?1:0):d>ideal+40?1:d<ideal-40?-1:0;
  GO.x=a.x+Math.cos(ang)*60*dir+Math.cos(ang+Math.PI/2)*Math.sin(A.k*1.3)*60;GO.y=a.y+Math.sin(ang)*60*dir+Math.sin(ang+Math.PI/2)*Math.sin(A.k*1.3)*60;if(g.melee){GO.x=tgt.x;GO.y=tgt.y}
  const inR=g.melee?d<w.rng+10:d<w.rng*.85;const react=.5+(has(tgt,'cold')?.4:0);a.aimK=has(tgt,'cold')?1.3:1;
  if(inR&&Math.abs(angd(ang,a.ang))<.14+(w.spr||0)&&A.seen>react&&MS.G.t>3)GO.fire=1}
 A.gt=(A.gt||rnd(3,7))-dt;if(A.gt<=0&&d>140&&d<420){A.gt=rnd(5,10);a.tdist=Math.min(d,400);const r=Math.random();if(r<.4&&a.gr.le.n>0&&LE[a.gr.le.k]&&LE[a.gr.le.k].t!=='mine')useLethal(a);else if(r<.7&&a.gr.ta.n>0&&['flash','smoke','stun'].includes(a.gr.ta.k))useTac(a);else if(a.gr.fu.ch>0&&a.gr.fu.cd<=0&&['rage','radar','drone','trophy','cover'].includes(a.gr.fu.k))useField(a)}}
/* 4b. nobody in sight: the goal of the mode, else follow the player or look for the nearest enemy */
function aiRoam(a,enemies,dt){const A=a.ai;A.seen=0;if(A.state!=='fight')return;
 const p=MS.G.p,tp=a.team||a===p?null:p;const nearest=enemies.length?enemies.reduce((b,o)=>hyp(o.x-a.x,o.y-a.y)<hyp(b.x-a.x,b.y-a.y)?o:b):null;
 if(a.team||a===p){if(nearest){GO.x=nearest.x;GO.y=nearest.y}}
 else{const dd=tp?hyp(tp.x-a.x,tp.y-a.y):0;if(dd>220&&tp){GO.x=tp.x+Math.cos(a.idx*2)*90;GO.y=tp.y+Math.sin(a.idx*2)*90}else if(nearest&&Math.random()<.02){A.wp=nearest}if(A.wp&&dd<=220){GO.x=A.wp.x;GO.y=A.wp.y}}
 const og=MS.G.mode!=='tdm'?objGoal(a):null;if(og){GO.x=og.x;GO.y=og.y}
 const an=Math.atan2(GO.y-a.y,GO.x-a.x);if(hyp(GO.x-a.x,GO.y-a.y)>15)a.ang+=clamp(angd(an,a.ang),-1,1)*Math.min(1,dt*4)+Math.sin(A.k*1.7)*dt*.9}
/* 5. reload when safe, fire in bursts */
function aiTrigger(a,g,tgt,bd,dt){const A=a.ai;
 if(!g.melee&&g.mag<g.s.mag*.3&&g.res>0&&a.rl<=0&&!(tgt&&bd<170))startReload(a);
 if(DEVON&&MS.DF.rlPassive&&a.team===1)GO.fire=0;
 if(GO.fire){A.burst=(A.burst||0)+dt;if(g.s.auto?(A.burst%1.6<.9):(A.burst%.9<.2||['sn','sg','mk'].includes(g.s.c)))fire(a)}}
/* 6. from goal to feet: leave the closing zone, path around cover and fire, get unstuck, wait for a searchlight to pass */
function aiSteer(a,tgt,dt){const A=a.ai;let tx=GO.x,ty=GO.y;
 if(MS.G.zone&&MS.G.zone.m>0&&outZone(a.x,a.y,60)){tx=W/2;ty=H/2}
 if(hyp(tx-a.x,ty-a.y)>70&&(!ray(a.x,a.y,tx,ty)||ENV.fireLine(a.x,a.y,tx,ty))){const nv=navStep(a,tx,ty);tx=nv[0];ty=nv[1];if(!tgt)a.ang+=clamp(angd(Math.atan2(ty-a.y,tx-a.x),a.ang),-1,1)*Math.min(1,dt*5)}
 const mvd=hyp(a.x-(A.px||0),a.y-(A.py||0));A.sT=(A.sT||0)+dt;if(A.sT>.5){if(mvd<8&&hyp(tx-a.x,ty-a.y)>20){A.det=1.1;A.ds=Math.random()<.5?1:-1}A.px=a.x;A.py=a.y;A.sT=0}
 if(A.det>0){A.det-=dt;const an=Math.atan2(ty-a.y,tx-a.x)+A.ds*1.4;tx=a.x+Math.cos(an)*80;ty=a.y+Math.sin(an)*80}
 if(MS.G.night&&MS.G.night.sl.length&&!tgt){const ux=tx-a.x,uy=ty-a.y,ul=hyp(ux,uy)||1,px=a.x+ux/ul*60,py=a.y+uy/ul*60;if(!slBeam(a.x,a.y)&&slBeam(px,py)){A.slw=(A.slw||0)+dt;if(A.slw<2.5){tx=a.x;ty=a.y}}else if(!slBeam(px,py))A.slw=0}
 const dx=tx-a.x,dy=ty-a.y,d=hyp(dx,dy)||1;const sp=140*mvMul(a)*.95;if(d>8){a.vx=dx/d*sp;a.vy=dy/d*sp}else a.vx=a.vy=0}
export function ai(a,dt){if(a.dead)return;a.ai.k+=dt;aiUpkeep(a,dt);const enemies=foes(a),[tgt,bd]=aiSee(a,dt,enemies);aiWeapon(a,tgt,bd,dt);const g=gun(a);
 GO.x=a.x;GO.y=a.y;GO.fire=0;aiScavenge(a,tgt,bd);if(tgt)aiFight(a,tgt,bd,g,dt);else aiRoam(a,enemies,dt);aiTrigger(a,g,tgt,bd,dt);aiSteer(a,tgt,dt)}
/* ================= movement & update ================= */
export const WEIGHT=a=>{const w=gun(a).s;return (has(a,'light')?1.04:(w.mv||1))*(a.fx?a.fx.wt:1)};
