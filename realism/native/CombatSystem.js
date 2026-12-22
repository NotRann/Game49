/* Realism native simulation. CombatSystem. */
import { MS } from './state.js';
import { alertT, feed } from './HudSystem.js';
import { modeKill } from './ObjectiveSystem.js';
import { has } from './PlayerSystem.js';
import { endMatch } from './ProgressionSystem.js';
import { explode } from './ProjectileSystem.js';
import { snd } from './SoundSystem.js';
import { total } from './WeaponSystem.js';
import { DEVON, ENV, MEDS, dctx, hyp, opt } from './data.js';
import { $, rnd, vib } from './util.js';

export function noise(a,r,kind){if(!MS.G||a.sil>0||has(a,'ghost')&&kind==='step')return;MS.G.pings.push({x:a.x,y:a.y,r,t:2.2,team:a.team,m:2.2})}
export function bleedChance(o,d,zone){if(zone==='limb'){if(d>=18&&Math.random()<(has(o,'tough')?.18:.34))o.st.fx=1}
 if(d>=12&&Math.random()<.3&&!o.st.lb&&!o.st.hb)o.st.lb=1;if(d>=38&&Math.random()<.38)o.st.hb=1;o.st.lb=o.st.hb?0:o.st.lb;if(d>=10&&o.st.pnI<=0)o.st.pn=Math.max(o.st.pn,18)}
export function hurt(o,a,dmg,zone,ang,src){if(o.dead||o.inv>0)return;if(DEVON&&MS.DF.rlOne&&a&&a.isP&&!o.isP)dmg=Math.max(dmg,9999);const sp=src==='ex'||src==='fire'||src==='ks';
 let m=zone==='head'?(a&&has(a,'marks')?3:2.2):zone==='limb'?(has(o,'tough')?.8:.65):1;if(sp&&has(o,'flak'))m*=.6;if(src==='ex'&&has(o,'bomb'))m*=.9;
 let d=Math.round(dmg*m);if(o.ov>0){const ab=Math.min(o.ov,d);o.ov-=ab;d-=ab}o.hp-=d;if(zone==='limb'&&!has(o,'tough'))o.slow=1.3;o.lastHit=MS.G.t;if(a&&!o.isP)o.alert=1.8;
 if(!sp)bleedChance(o,d,zone);if(a){a.dmg+=d;if(!sp&&src!=='me'){a.hits++;if(zone==='head')a.heads++}}
 blood(o.x,o.y,ang,zone==='head'?16:9);
 if(a&&a.isP&&!sp)snd(zone==='head'?'head':'hit',1);if(o.isP)snd('hurt',1);if(a&&a.isP){const h=$('hit');h.textContent=zone==='head'?'HEADSHOT -'+d:'-'+d;h.style.color=zone==='head'?'#f2a93b':'#fff';h.style.opacity=1;h.style.transition='none';requestAnimationFrame(()=>{h.style.transition='opacity .7s .15s';h.style.opacity=0})}
 if(o.isP){vib(35);$('vig').style.opacity=.9;setTimeout(()=>$('vig').style.opacity=0,160);MS.G.shake=Math.max(MS.G.shake,5)}
 if(o.use&&o.use.k!=='x'&&d>=25&&Math.random()<.5)o.use.t+=.6;
 if(o.hp<=0){if(has(o,'last')&&!o.ls){o.ls=1;o.hp=1;o.inv=2;if(o.isP)alertT('ลุกสู้!');return}kill(o,a,zone)}}
export function kill(o,a,zone){if(a&&a.isP&&a!==o)snd('kill',1);o.dead=1;o.rt=o.isP?5:5.5;o.d++;o.use=null;
 if(a&&a!==o){a.k++;if(!MS.G.noScore)a.team?MS.G.B++:MS.G.A++;if(has(a,'scav')){const g=a.slots[0];if(g&&!g.melee)g.res=Math.min(g.max-g.mag,g.res+Math.ceil(g.s.mag/2))}if(has(a,'medic'))a.hp=Math.min(a.mhp,a.hp+20);if(a.isP)vib([20,40,20])}
 feed((a?(a.isP?'คุณ':a.name):'—')+' ▸ '+(o.isP?'คุณ':o.name)+(zone==='head'?' · ยิงหัว':''));
 const g=o.slots[0];if(g&&!g.melee&&total(g)>0)MS.G.drops.push({x:o.x,y:o.y,g:{s:g.s,mag:g.mag,res:g.res,max:g.max},life:45});
 if(opt.blood)for(let i=0;i<22;i++){dctx.fillStyle='rgba(120,10,12,.55)';dctx.beginPath();dctx.arc(o.x+rnd(-16,16),o.y+rnd(-16,16),rnd(2,6),0,7);dctx.fill()}
 if(has(o,'venge'))explode(o.x,o.y,100,90,o,'ex');
 modeKill(o,a);if(MS.G.mode==='ls'&&o.isP)endMatch();else if(MS.G.A>=MS.G.lim||MS.G.B>=MS.G.lim)endMatch()}
export function blood(x,y,ang,n){if(!opt.blood)return;for(let i=0;i<n;i++){const an=ang+rnd(-.5,.5),s=rnd(40,200);MS.G.blood.push({x,y,vx:Math.cos(an)*s,vy:Math.sin(an)*s,l:rnd(.25,.6),r:rnd(1.2,3)})}}
/* ---- medical (Tarkov-style: bleeds, fracture, pain) ---- */
export function startUse(a,k){const M=MEDS[k];if(!M||a.med[k]<=0||a.use||a.dead)return false;
 if(k==='band'&&!a.st.lb&&!a.st.hb&&a.hp>=a.mhp)return false;if(k==='tq'&&!a.st.hb)return false;if(k==='splint'&&!a.st.fx)return false;if(k==='pain'&&a.st.pn<=0&&a.st.pnI>0)return false;if(k==='ifak'&&a.hp>=a.mhp&&!a.st.lb&&!a.st.hb)return false;
 const mt=M.t*(has(a,'medic')?.65:1)*(a.isP&&DEVON&&MS.DF.rlMeds?.15:1);a.rl=0;a.rlS=0;a.use={k,t:mt,tot:mt};return true}
export function cancelUse(a){a.use=null}
export function finishUse(a){const k=a.use.k;a.use=null;a.med[k]--;
 if(k==='band'){a.st.lb=0;if(!a.st.hb)a.hp=Math.min(a.mhp,a.hp+8)}
 else if(k==='tq'){a.st.hb=0;a.st.lb=0}
 else if(k==='splint')a.st.fx=0;
 else if(k==='pain'){a.st.pn=0;a.st.pnI=70}
 else if(k==='ifak'){a.hp=Math.min(a.mhp,a.hp+(a.st.hb?35:55));if(a.st.hb)a.st.hb=0;a.st.lb=0}
 if(a.isP){feed('ใช้ '+MEDS[k].n);vib(20)}}
export function autoTreat(a){if(a.st.hb&&a.med.tq>0)return startUse(a,'tq');if(a.st.hb&&a.med.ifak>0)return startUse(a,'ifak');if(a.st.fx&&a.med.splint>0)return startUse(a,'splint');if(a.st.lb&&a.med.band>0)return startUse(a,'band');if(a.st.pn>0&&a.st.pnI<=0&&a.med.pain>0&&a.hp<a.mhp*.7)return startUse(a,'pain');if(a.hp<a.mhp*.6&&a.med.ifak>0)return startUse(a,'ifak');if(a.hp<a.mhp&&a.med.band>0&&MS.G.t-a.lastHit>3)return startUse(a,'band');return false}
/* bleeding, pain, death by blood loss, footsteps */
export function conditionTick(a,dt){
  // conditions
  const S=a.st;S.pn=Math.max(0,S.pn-dt);S.pnI=Math.max(0,S.pnI-dt);if(S.pnI>0)S.pn=0;
  if(S.hb)a.hp-=4.5*dt;else if(S.lb)a.hp-=1.2*dt;if((S.hb||S.lb)&&(a.trail-=dt)<=0){a.trail=S.hb?.25:.6;if(opt.blood){dctx.fillStyle='rgba(120,10,12,.5)';dctx.beginPath();dctx.arc(a.x,a.y,rnd(1.5,3),0,7);dctx.fill()}MS.G.prints.push({x:a.x,y:a.y,t:7,team:a.team,b:1})}
  if(a.hp<=0&&!a.dead){if(has(a,'last')&&!a.ls){a.ls=1;a.hp=1;a.inv=2}else kill(a,null,'')}
  if(!a.dead&&hyp(a.vx,a.vy)>40&&(a.fs-=dt)<=0){a.fs=.28;MS.G.prints.push({x:a.x,y:a.y,t:5,team:a.team});if(!has(a,'silent')&&a.sil<=0&&!has(a,'ghost'))noise(a,170*(ENV.E?ENV.E.step:1),'step');if(!has(a,'silent')&&a.sil<=0&&(a.isP||hyp(a.x-MS.G.p.x,a.y-MS.G.p.y)<420))snd('step',a.isP?.5:.8,a.isP?null:a.x,a.isP?null:a.y)}}
