/* Realism native simulation. ControlSystem: turns the input state (keys, mouse, touch) into movement, aim and trigger. No page access. */
import { MS } from './state.js';
import { cancelUse } from './CombatSystem.js';
import { aimTouch, mvMul, pickLock } from './PlayerSystem.js';
import { fire, gun } from './WeaponSystem.js';
import { TOUCH, WH, hyp, keys, mouse, opt } from './data.js';

/* keyboard, mouse or touch -> movement, aim and trigger of the human player */
export function controlTick(p,dt){
 let mx=0,my=0;if(!p.dead){if(keys.KeyW||keys.ArrowUp)my--;if(keys.KeyS||keys.ArrowDown)my++;if(keys.KeyA||keys.ArrowLeft)mx--;if(keys.KeyD||keys.ArrowRight)mx++;if(MS.touch&&TOUCH.on){mx+=TOUCH.mx;my+=TOUCH.my}const l=hyp(mx,my);if(l>1){mx/=l;my/=l}TOUCH.sx=mx;TOUCH.sy=my;TOUCH.sn=(TOUCH.sn||0)+1;   /* what the simulation really consumed (diagnostics/tests) */
  const sp=150*mvMul(p);p.vx=mx*sp;p.vy=my*sp;let wf=mouse.down;if(!MS.touch){p.ang=Math.atan2(mouse.y-p.y,mouse.x-p.x);MS.G.lockT=null;if(opt.dlock){const t=pickLock(p);if(t){MS.G.lockT=t;p.ang=Math.atan2(t.y-p.y,t.x-p.x)}}}else wf=aimTouch(p,dt,mx,my);TOUCH.sf=wf?1:0;
  if(WH.on||(MS.G.sd&&MS.G.sd.frz>0))wf=0;if(wf&&p.use)cancelUse(p);if(wf){if(gun(p).s.auto||!p.trig){fire(p);p.trig=1}}else p.trig=0;if(keys.KeyE)p.wantPick=1}}
