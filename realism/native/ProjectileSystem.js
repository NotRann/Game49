/* Realism native simulation. ProjectileSystem: bullets, grenades, mines, gas and fire. No page, canvas or sound access: it announces through events.js. */
import { MS } from './state.js';
import { hurt } from './CombatSystem.js';
import { dmgCover } from './DestructionSystem.js';
import { has } from './PlayerSystem.js';
import { dm } from './WeaponSystem.js';
import { coverAt, fallF, inCover, ray } from './WorldSystem.js';
import { ENV, H, W, hyp, mouse, opt } from './data.js';
import { emit } from './events.js';
import { angd, clamp, rnd } from './util.js';

export function explode(x,y,r,dmg,o,src){const k=has(o,'demo')?1.3:1,dk=has(o,'demo')?1.2:1;r*=k;MS.G.fx.push({x,y,t:.45,k:'boom',r});emit('sound','boom',1.4,x,y);MS.G.shake=Math.max(MS.G.shake,6);if(opt.light)MS.G.flashes.push({x,y,t:.2,r:r*2.4});
 for(const t of MS.G.acts){if(t.dead)continue;if(src==='ks'&&t.team===o.team)continue;const d=hyp(t.x-x,t.y-y);if(d>r)continue;let s=1;if(!ray(x,y,t.x,t.y))s=.4;hurt(t,o,dmg*dk*(1-.65*d/r)*s,'body',Math.atan2(t.y-y,t.x-x),src||'ex')}
 for(let i=MS.G.mines.length-1;i>=0;i--){const m=MS.G.mines[i];if(hyp(m.x-x,m.y-y)<r*.6&&m.o.team!==o.team)MS.G.mines.splice(i,1)}
 for(const c of MS.cover.slice()){if(c.hp==null||c.mat==='x')continue;const nx=clamp(x,c.x,c.x+c.w),ny=clamp(y,c.y,c.y+c.h),d=hyp(nx-x,ny-y);if(d<r)dmgCover(c,dmg*2.4*(1-d/r),o)}}
export function throwG(a,o){emit('sound','pin',.6,a.x,a.y);const sp=520,d=clamp(hyp(mouse.x-a.x,mouse.y-a.y),120,430);const dist=a.isP&&!MS.touch?d:(a.tdist||330);MS.G.gren.push(Object.assign({x:a.x,y:a.y,vx:Math.cos(a.ang)*sp*dist/420,vy:Math.sin(a.ang)*sp*dist/420,o:a},o,{t:o.fuse||1,tm:o.t}))}
export function detonate(g){const o=g.o,t=g.tm;
 if(t==='nade'){explode(g.x,g.y,g.r,g.dmg,o,'ex')}
 else if(t==='fire'){MS.G.fire.push({x:g.x,y:g.y,r:g.r,t:g.dur,dps:g.dps,o});emit('sound','boom',.6,g.x,g.y)}
 else if(t==='flash'){emit('sound','flashb',.9,g.x,g.y);MS.G.fx.push({x:g.x,y:g.y,t:.3,k:'flash',r:g.r});for(const a of MS.G.acts){if(a.dead)continue;const d=hyp(a.x-g.x,a.y-g.y);if(d<g.r&&ray(g.x,g.y,a.x,a.y)){const f=(1-d/g.r)*(has(a,'tacmask')?.3:1);a.blind=Math.max(a.blind,2.4*f+.3);if(a.isP){emit('screen:flash',Math.min(1,f*1.2));emit('sound','ring',1.2)}}}}
 else if(t==='stun'){MS.G.fx.push({x:g.x,y:g.y,t:.3,k:'flash',r:g.r*.7});for(const a of MS.G.acts){if(a.dead)continue;if(hyp(a.x-g.x,a.y-g.y)<g.r*.8)a.stun=Math.max(a.stun,3.2*(has(a,'tacmask')?.3:1))}}
 else if(t==='smoke'){MS.G.smoke.push({x:g.x,y:g.y,r:g.r,t:10});emit('sound','smoke',.8,g.x,g.y)}
 else if(t==='gas'){MS.G.smoke.push({x:g.x,y:g.y,r:g.r,t:9,gas:1,o})}
 else if(t==='decoy'){MS.G.fx.push({x:g.x,y:g.y,t:6,k:'decoy'});MS.G.decoys=(MS.G.decoys||[]).concat({x:g.x,y:g.y,t:6,team:o.team,n:0})}}
export function bulletTick(p,dt){
 for(let i=MS.G.bul.length-1;i>=0;i--){const b=MS.G.bul[i];let alive=1;const steps=Math.ceil(hyp(b.vx,b.vy)*dt/6);for(let s=0;s<steps&&alive;s++){b.x+=b.vx*dt/steps;b.y+=b.vy*dt/steps;
   if(b.x<0||b.y<0||b.x>W||b.y>H){alive=0;break}
   {const cc=coverAt(b.x,b.y);if(cc){if(cc!==b.in){if(Math.random()<.3)emit('sound','ric',.45,b.x,b.y,cc.mat);if(ENV.knock(b.x,b.y,cc,MS.G.t))emit('sound','hollow',.9,b.x,b.y);const thin=cc.mat==='w'||(cc.mat==='b')||(Math.min(cc.w,cc.h)<=26&&cc.mat!=='x');dmgCover(cc,b.dmg*(b.pen?1.4:.9)*(b.k==='sentry'?.5:1),b.o);
     if(cc.mat==='g'){b.in=cc}else if(b.pen&&thin&&(b.pc||0)<2&&cc.mat!=='x'){b.pc=(b.pc||0)+1;b.dmg*=.6;b.in=cc}else{alive=0;MS.G.fx.push({x:b.x,y:b.y,t:.25,k:'spark'});break}}}else b.in=null}
   for(const t of MS.G.turrets){if(t.team!==b.o.team&&(b.x-t.x)*(b.x-t.x)+(b.y-t.y)*(b.y-t.y)<150){t.hp-=b.dmg;alive=0;MS.G.fx.push({x:b.x,y:b.y,t:.2,k:'spark'});break}}
   if(!alive)break;
   for(const o of MS.G.acts){if(o===b.o||o.dead||o.team===b.o.team)continue;const R=has(o,'lowp')?11:13,dx=b.x-o.x,dy=b.y-o.y;if(dx*dx+dy*dy<R*R){const side=Math.abs(dx*(-b.vy)+dy*b.vx)/hyp(b.vx,b.vy);const zone=b.kn?'body':side<4?'head':side<9?'body':'limb';const trav=hyp(b.x-b.sx,b.y-b.sy),fall=fallF(trav,b);o.hk=b.k;hurt(o,b.o,b.dmg*fall*dm(b.o)*(b.o.isP?1:.7),zone,Math.atan2(b.vy,b.vx));if(b.fl&&!o.dead){o.slow=Math.max(o.slow,.3);o.rec=Math.min(1.2,o.rec+.3);if(!o.isP)o.ang+=rnd(-.3,.3)}alive=0;break}}}
  if(alive&&!b.w&&b.o!==p&&!p.dead&&hyp(b.x-p.x,b.y-p.y)<55){b.w=1;emit('sound','whiz',1,b.x,b.y)}
  b.l-=dt;if(b.l<=0)alive=0;if(!alive)MS.G.bul.splice(i,1)}}
export function grenadeTick(dt){
 for(let i=MS.G.gren.length-1;i>=0;i--){const g=MS.G.gren[i];const fr=Math.pow(.18,dt);g.vx*=fr;g.vy*=fr;const nx=g.x+g.vx*dt,ny=g.y+g.vy*dt;if(inCover(nx,g.y)){g.vx*=-.5}else g.x=nx;if(inCover(g.x,ny)){g.vy*=-.5}else g.y=ny;g.x=clamp(g.x,5,W-5);g.y=clamp(g.y,5,H-5);g.t-=dt;
  for(const a of MS.G.acts)if(!a.dead&&a.trophy>0&&a.team!==g.o.team&&hyp(a.x-g.x,a.y-g.y)<150){MS.G.gren.splice(i,1);MS.G.fx.push({x:g.x,y:g.y,t:.3,k:'spark'});a.trophy=Math.max(0,a.trophy-9);g.dead=1;break}
  if(g.dead)continue;if(g.t<=0){MS.G.gren.splice(i,1);detonate(g)}}}
export function mineTick(dt){
 for(let i=MS.G.mines.length-1;i>=0;i--){const m=MS.G.mines[i];m.t-=dt;if(m.t>0)continue;for(const a of MS.G.acts){if(a.dead||a.team===m.o.team)continue;const d=hyp(a.x-m.x,a.y-m.y);let hit=d<m.d.r*.8;if(m.d.cone)hit=d<m.d.r*1.2&&Math.abs(angd(Math.atan2(a.y-m.y,a.x-m.x),m.ang))<.9;if(hit){MS.G.mines.splice(i,1);explode(m.x,m.y,m.d.r,m.d.dmg,m.o,'ex');break}}}}
/* smoke, gas and fire */
export function hazardTick(dt){
 for(let i=MS.G.smoke.length-1;i>=0;i--){const s=MS.G.smoke[i];s.t-=dt;if(s.gas)for(const a of MS.G.acts){if(a.dead||hyp(a.x-s.x,a.y-s.y)>s.r)continue;a.slow=Math.max(a.slow,.3);hurt(a,s.o,8*dt*(has(a,'tacmask')?.3:1),'body',0,'fire')}if(s.t<=0)MS.G.smoke.splice(i,1)}
 for(let i=MS.G.fire.length-1;i>=0;i--){const f=MS.G.fire[i];f.t-=dt;for(const a of MS.G.acts){if(a.dead||hyp(a.x-f.x,a.y-f.y)>f.r)continue;hurt(a,f.o,f.dps*dt,'body',0,'fire')}if(f.t<=0)MS.G.fire.splice(i,1)}}
