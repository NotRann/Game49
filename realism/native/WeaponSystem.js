/* Realism native simulation. WeaponSystem. */
import { MS } from './state.js';
import { cancelUse, finishUse, hurt, noise } from './CombatSystem.js';
import { alertT } from './HudSystem.js';
import { has } from './PlayerSystem.js';
import { snd } from './SoundSystem.js';
import { inCover } from './WorldSystem.js';
import { CASMAX, CLS, D, GTX, H, W, WBY, cctx, hyp, opt } from './data.js';
import { angd, clamp, rnd, subX } from './util.js';

export function sig(nm){let h=2166136261;for(let i=0;i<nm.length;i++){h^=nm.charCodeAt(i);h=Math.imul(h,16777619)}const r=k=>{h=Math.imul(h^(h>>>15),2246822519);h^=h>>>13;return((h>>>0)%1000)/1000};return{rec:.86+r()*.3,spr:.88+r()*.24,pat:(r()-.5)*2,fl:.8+r()*.5,vel:.94+r()*.14}}
export function mkSpec(key,m){m=m||{};const w=WBY[key];if(!w)return null;const c=w[2];
 if(c==='me'){const M=D.MEL[w[3]]||[55,1,1],X=subX('me',w[3]);return{melee:1,k:key,n:w[0],t:'ประชิด',c,dmg:M[0]*(1+(X.dmg||0)/100),cd:Math.max(.3,.9/M[1])*(1+(X.aspd||0)/100),rng:({kn:40,hv:54,du:40,sh:38,sp:48})[w[3]]||40,sw:.25,mv:1+((M[2]||1)-1)*.4}}
 const X=subX(c,w[3]),C=CLS[c]||CLS.ar,sg=c==='sg',acc=(X.acc||0)+(m.acc||0);
 const mag=Math.max(sg?4:3,Math.round(w[6]*(1+((X.mag||0)+(m.mag||0))/100)));
 const rpm=Math.max(30,w[5]*(1+(m.rof||0)/100));
 const rngPx=sg?clamp(w[7]*(1+((X.rng||0)+(m.r||0))/100)*35,260,430):clamp(w[7]*(1+((X.rng||0)+(m.r||0))/100)*22,300,1900);
 const spd=C.spd*(1+(m.vel||0)/100)*sig(w[0]).vel;
 const burst0=X.burst||0,toAuto=burst0>=2&&c!=='sg'&&m.auto,burst=toAuto?0:burst0;
 const auto=toAuto||c==='br'||((['ar','smg','lmg'].includes(c)||(c==='hg'&&w[3]==='au'))&&!burst);
 const SG=sig(w[0]);return{sg:SG,k:key,n:w[0],t:(D.CL2[c]||{}).s||c,c,sub:w[3],dmg:w[4]*(1+((X.dmg||0)+(m.dmg||0))/100)/(sg?8:1)*(sg?1.15:1),pel:sg?8:1,rpm,mag,rl:w[8]*(1+((X.rl||0)-(m.rl||0))/100),shell:sg,spd,life:rngPx/spd,rng:rngPx,
  spr:(sg?C.sp*.9:C.sp*.5)*clamp(1-acc/40,.25,1.8)*SG.spr,rec:C.rec*SG.rec,auto:auto?1:0,burst,b0:burst0,hyper:X.hyper?1:0,modes:MODES(auto||c==='br'?1:0,burst,X.hyper),mi:0,sel:0,sw:C.sw,mv:C.mv*(1+((X.sp||0)+(m.sp||0))/100),sil:!!(X.sil||m.sil),th:!!m.th,pen:!!(X.pen||m.pen),fl:m.fl?1:0}}
export function mkGun(spec,kind){if(!spec)return null;if(spec.melee)return{s:spec,melee:1};
 const sg=spec.shell,tot=sg?24:(kind===2?3:4)*spec.mag,max=sg?36:(kind===2?4:6)*spec.mag;return{s:spec,mag:Math.min(spec.mag,tot),res:Math.max(0,tot-Math.min(spec.mag,tot)),max}}
export const total=g=>g.mag+g.res;
export const gname=k=>(GTX[k]||[k,'',k])[2];
export const laserOn=a=>!!(a&&!a.dead&&a.fx&&a.fx.laser&&a.cur===0&&a.slots&&a.slots[0]&&!a.slots[0].melee);
export const gun=a=>a.slots[a.cur];
/* ================= actions ================= */
export const swapMul=a=>(has(a,'fasthands')?.7:1)*(has(a,'amped')?.6:1)*(a.st.fx?1.5:1);
export const rlMul=a=>(has(a,'fasthands')?.8:1)*(a.st.fx?1.5:1);
export function swapTo(a,i){if(i===a.cur||a.sw>0||a.dead||!a.slots[i])return;a.sus=0;if(a.use)cancelUse(a);a.last=a.cur;a.cur=i;a.rl=0;a.rlS=0;a.bq=0;const w=gun(a).s;a.sw=w.sw*swapMul(a);a.swMax=a.sw;snd('swap',.7,a.x,a.y)}
export function startReload(a){const g=gun(a);if(g.melee||a.rl>0||a.sw>0||g.mag>=g.s.mag||g.res<=0||a.use)return;a.rl=(g.s.shell?g.s.rl/g.s.mag:g.s.rl)*rlMul(a);a.rlMax=a.rl;a.rlS=g.s.shell?1:0;a.rlE=g.mag<=0?1:0;a.rlIn=0;snd(g.s.shell?'swap':'rlout',.8,a.x,a.y,g.s.c)}
export const MODES=(auto,burst,hyper)=>hyper?['hb','auto','semi']:burst?['burst','semi']:auto?['auto','semi']:[];
/* sustained fire: the longer you hold the trigger, the wider the spread, recovering when you pause */
export function bloomOf(a){const g=gun(a),w=g&&g.s;if(!w||w.melee||w.c==='sg'||!a.sus)return 0;const gap=MS.G.t-(a.lsT||0),n=Math.max(0,a.sus-Math.max(0,gap-.22)*18);return Math.min(.2,Math.max(0,n-2)*(w.auto?.0065:.0035))}
export function toggleFM(a){const g=gun(a);if(!g||g.melee||a.dead)return;const w=g.s;if(!w.modes||w.modes.length<2)return;w.mi=(w.mi+1)%w.modes.length;const m=w.modes[w.mi];
 if(m==='auto'){w.auto=1;w.burst=0}else if(m==='semi'){w.auto=0;w.burst=0}else{w.auto=0;w.burst=w.b0}a.bq=0;a.bqB=0;
 if(a.isP){alertT('โหมดยิง: '+(m==='auto'?'AUTO':m==='semi'?'SEMI':(m==='hb'?'HYPERBURST×':'BURST×')+w.b0));snd('click',.8,a.x,a.y)}}
export function casClear(){cctx.clearRect(0,0,W,H);if(MS.G)MS.G.cases=[];MS.CASF=[]}
export function casDraw(c){cctx.save();cctx.translate(c.x,c.y);cctx.rotate(c.r);cctx.fillStyle='rgba(0,0,0,.35)';cctx.fillRect(-c.l/2+.8,-c.w/2+.8,c.l,c.w);cctx.fillStyle=c.col;cctx.fillRect(-c.l/2,-c.w/2,c.l,c.w);cctx.fillStyle='rgba(255,255,255,.35)';cctx.fillRect(-c.l/2,-c.w/2,c.l,Math.max(.6,c.w*.28));cctx.restore()}
export function casLand(c){if(inCover(c.x,c.y,0))return;if(!MS.G.cases)MS.G.cases=[];MS.G.cases.push(c);casDraw(c);
 if(MS.G.cases.length>CASMAX){MS.G.cases.splice(0,Math.ceil(CASMAX*.12));cctx.clearRect(0,0,W,H);MS.G.cases.forEach(casDraw)}}
export function ejectCase(a,w){if(w.c==='ln'||w.sub==='xb'||w.k==='beam')return;const sg=w.c==='sg',big=w.c==='sn'||w.c==='lmg'||w.c==='mk',sm=w.c==='hg'||w.c==='smg';
 const side=a.ang+Math.PI/2*(Math.random()<.9?1:-1),sp=rnd(70,150);
 MS.CASF.push({x:a.x+Math.cos(a.ang)*8+Math.cos(side)*5,y:a.y+Math.sin(a.ang)*8+Math.sin(side)*5,vx:Math.cos(side)*sp-Math.cos(a.ang)*rnd(0,25)+a.vx*.3,vy:Math.sin(side)*sp-Math.sin(a.ang)*rnd(0,25)+a.vy*.3,r:rnd(0,6.28),vr:rnd(-14,14),t:rnd(.28,.45),l:sg?6:big?5.5:sm?3.2:4.4,w:sg?2.8:big?2:sm?1.7:1.9,col:sg?(Math.random()<.5?'#b3321f':'#c4452c'):['#c9a227','#d6b13a','#b8901f','#e0c25a'][Math.floor(Math.random()*4)]})}
export function casTick(dt){for(let i=MS.CASF.length-1;i>=0;i--){const c=MS.CASF[i];c.t-=dt;const f=Math.pow(.04,dt);c.vx*=f;c.vy*=f;c.x+=c.vx*dt;c.y+=c.vy*dt;c.r+=c.vr*dt;c.vr*=f;if(c.t<=0){MS.CASF.splice(i,1);casLand({x:c.x,y:c.y,r:c.r,l:c.l,w:c.w,col:c.col})}}}
export function fire(a){const g=gun(a),w=g.s;if(a.dead||a.sw>0||a.cd>0||a.use)return 0;
 if(g.melee){a.cd=w.cd;a.mel=.16;snd('click',.9,a.x,a.y);for(const o of MS.G.acts)if(o.team!==a.team&&!o.dead&&hyp(o.x-a.x,o.y-a.y)<w.rng+12){const an=Math.atan2(o.y-a.y,o.x-a.x);if(Math.abs(angd(an,a.ang))<1){a.shots++;hurt(o,a,w.dmg*dm(a),'body',an,'me')}}return 1}
 if(a.rl>0&&!(a.rlS&&g.mag>0))return 0;
 if(g.mag<=0){startReload(a);return 0}
 if(a.rlS){a.rl=0;a.rlS=0}
 g.mag--;a.shots++;
 const mv=hyp(a.vx,a.vy)>20&&!has(a,'gungho'),stillB=has(a,'marks')&&!mv?.8:1;
 {const gap=MS.G.t-(a.lsT||0);if(gap>.22)a.sus=Math.max(0,(a.sus||0)-(gap-.22)*18);a.sus=(a.sus||0)+1;a.lsT=MS.G.t}
 let spr=(w.spr*(mv?1.7:1)*stillB+a.rec+bloomOf(a))*(has(a,'steady')?.75:1)*(a.st.fx?1.4:1)*(a.st.pn>0?1.2:1)*(a.blind>0?3:1)*(a.stun>0?2:1);
 if(!a.isP&&a.aimK)spr*=a.aimK;
 const gx=a.x+Math.cos(a.ang)*16,gy=a.y+Math.sin(a.ang)*16;
 for(let i=0;i<w.pel;i++){const an=a.ang+(Math.random()+Math.random()-1)*spr+(w.sg&&!w.shell?w.sg.pat*Math.min(a.sus||0,14)*.0045*(w.c==='sn'?0:1):0);MS.G.bul.push({x:gx,y:gy,sx:gx,sy:gy,vx:Math.cos(an)*w.spd,vy:Math.sin(an)*w.spd,l:w.life*(w.shell?1.7:2.6),dmg:w.dmg,o:a,k:w.k,rng:w.rng,pen:w.pen,pp:0,fl:w.fl,sn:w.c==='sn',sg:w.shell?1:0})}
 ejectCase(a,w);a.lit=.5;a.litR=w.sil?260:900;a.cd=w.hyper&&w.burst?.033:60/w.rpm;if(w.burst&&!a.bqB){a.bq=w.burst-1;a.bqB=1}
 a.rec=Math.min(a.rec+w.rec*(mv?1.3:1)*(has(a,'steady')?.7:1),.16);a.flash=.07;
 if(opt.light)MS.G.flashes.push({own:a.team===(MS.G.p&&MS.G.p.team),x:gx,y:gy,t:.09,r:(w.sil?110:w.c==='sg'?300:w.c==='hg'?190:w.c==='sn'?340:250)*(w.sg?w.sg.fl:1)});
 if(w.sil)snd('sil',a.isP?1:.8,a.x,a.y);else snd('shot',a.isP?1.1:.9,a.x,a.y,w.c);noise(a,(w.sil?220:640)*(has(a,'silent')?.6:1),'shot');
 if(a.isP)MS.G.shake=Math.max(MS.G.shake,w.rec*45);
 if(g.mag<=0&&g.res>0&&!w.shell)startReload(a);return 1}
export const dm=a=>(a.rage>0?1.3:1)*(has(a,'rage')&&a.hp<a.mhp*.35?1.25:1);
/* medicine in use, or reload in progress */
export function reloadTick(a,dt){
  // reload/use ticks
  if(a.use){a.use.t-=dt;if(a.use.t<=0)finishUse(a)}
  else if(a.rl>0&&a.sw<=0){const g=gun(a);a.rl-=dt;if(a.rlS){if(a.rl<=0&&g.mag<g.s.mag&&g.res>0){g.mag++;g.res--;snd('shell',.7,a.x,a.y);a.rl=g.mag<g.s.mag&&g.res>0?g.s.rl/g.s.mag*rlMul(a):0;a.rlS=a.rl>0?1:0;if(!a.rlS&&a.rlE){snd('pump',.8,a.x,a.y);a.rlE=0}}}else{if(!a.rlIn&&a.rl<=a.rlMax*.34){a.rlIn=1;snd('rlin',.85,a.x,a.y,g.s.c)}if(a.rl<=0){const need=g.s.mag-g.mag,t=Math.min(need,g.res);g.mag+=t;g.res-=t;a.rl=0;if(a.rlE){snd('bolt',.85,a.x,a.y,g.s.c);a.rlE=0}}}}}
