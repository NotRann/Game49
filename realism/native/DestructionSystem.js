/* Realism native simulation. DestructionSystem: cover damage and its consequences. No page, canvas or sound access: it announces through events.js. */
import { MS } from './state.js';
import { cx, cy } from './EquipmentSystem.js';
import { explode } from './ProjectileSystem.js';
import { nightLamp } from './WorldSystem.js';
import { ENV, hyp } from './data.js';
import { emit } from './events.js';

export function rubble(c){const cx=c.x+c.w/2,cy=c.y+c.h/2;emit('cover:destroyed',c);
 if(MS.G.fx.length<140)MS.G.fx.push({x:cx,y:cy,t:.7,k:'dust',r:Math.max(c.w,c.h)*.7});emit('sound',c.mat==='g'?'glass':'crash',.9,cx,cy)}
export function dmgCover(c,d,o){if(!c||c.hp==null||c.mat==='x'||!(d>0))return;c.hp-=d;if(c.hp>0)return;const i=MS.cover.indexOf(c);if(i<0)return;MS.cover.splice(i,1);MS.CV++;rubble(c);if(c.he){const h=ENV.opened(c);if(h&&MS.G.p&&hyp(c.x-MS.G.p.x,c.y-MS.G.p.y)<620){emit('alert','พบทางลับ');emit('feed','ทางลับเปิดแล้ว')}}if(MS.G.night){if(c.gen){MS.G.night.power=0;emit('sound','pwr',1.2,c.x,c.y);emit('alert','เครื่องปั่นไฟถูกทำลาย · ไฟหลักดับ')}if(c.lamp)nightLamp(c)}if(c.mat==='b')explode(c.x+c.w/2,c.y+c.h/2,95,95,o||MS.G.p,'ex')}
/* deployable cover that expires */
export function tempCoverTick(dt){
 for(let i=MS.cover.length-1;i>=0;i--){if(MS.cover[i].tmp){MS.cover[i].tmp-=dt;if(MS.cover[i].tmp<=0)MS.cover.splice(i,1)}}}
