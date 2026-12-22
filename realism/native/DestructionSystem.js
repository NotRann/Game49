/* Realism native simulation. DestructionSystem. */
import { MS } from './state.js';
import { alertT, feed } from './HudSystem.js';
import { explode } from './ProjectileSystem.js';
import { snd } from './SoundSystem.js';
import { nightLamp } from './WorldSystem.js';
import { ENV, MAT, dctx, hyp } from './data.js';
import { rnd } from './util.js';

export function rubble(c){const M=MAT[c.mat]||MAT.t,cx=c.x+c.w/2,cy=c.y+c.h/2;dctx.fillStyle='rgba(16,18,22,.6)';dctx.fillRect(c.x,c.y,c.w,c.h);
 const n=Math.min(10,2+Math.round(c.w*c.h/700));for(let i=0;i<n;i++){dctx.fillStyle=i%2?M.c:M.c2;const s=rnd(3,8);dctx.fillRect(c.x+rnd(0,c.w)-s/2,c.y+rnd(0,c.h)-s/2,s,s*rnd(.5,1.3))}
 if(MS.G.fx.length<140)MS.G.fx.push({x:cx,y:cy,t:.7,k:'dust',r:Math.max(c.w,c.h)*.7});snd(c.mat==='g'?'glass':'crash',.9,cx,cy)}
export function dmgCover(c,d,o){if(!c||c.hp==null||c.mat==='x'||!(d>0))return;c.hp-=d;if(c.hp>0)return;const i=MS.cover.indexOf(c);if(i<0)return;MS.cover.splice(i,1);MS.CV++;rubble(c);if(c.he){const h=ENV.opened(c);if(h&&MS.G.p&&hyp(c.x-MS.G.p.x,c.y-MS.G.p.y)<620){alertT('พบทางลับ');feed('ทางลับเปิดแล้ว')}}if(MS.G.night){if(c.gen){MS.G.night.power=0;snd('pwr',1.2,c.x,c.y);alertT('เครื่องปั่นไฟถูกทำลาย · ไฟหลักดับ')}if(c.lamp)nightLamp(c)}if(c.mat==='b')explode(c.x+c.w/2,c.y+c.h/2,95,95,o||MS.G.p,'ex')}
/* deployable cover that expires */
export function tempCoverTick(dt){
 for(let i=MS.cover.length-1;i>=0;i--){if(MS.cover[i].tmp){MS.cover[i].tmp-=dt;if(MS.cover[i].tmp<=0)MS.cover.splice(i,1)}}}
