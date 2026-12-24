/* Realism native simulation. ProgressionSystem: decides the result and what it is worth reporting. No page access: it announces through events.js.
   Rank, experience, unlocks and challenges belong to the parent page; it turns this report into rewards. */
import { MS } from './state.js';
import { emit } from './events.js';

/* place in modes where everyone plays alone; gun game counts weapons, the others kills */
export const placeOf=p=>[...MS.G.acts].sort((x,y)=>(MS.G.mode==='gg'?(y.ggi||0)-(x.ggi||0):y.k-x.k)).indexOf(p)+1;
/* the report the parent page receives. Its fields are a contract: do not rename. wk: kills by the weapon that made them (bullets and blades, not grenades, fire or streaks). */
export function resultOf(win,draw){const p=MS.G.p;return{win:win&&!draw,draw,k:p.k,d:p.d,dmg:Math.round(p.dmg),heads:p.heads,A:MS.G.A,B:MS.G.B,wep:p.kit.p,wk:p.wk||{}}}
export function endMatch(){if(MS.G.over)return;MS.G.over=1;const p=MS.G.p,ls=MS.G.mode==='ls',win=ls?p.k>=10:MS.G.A>MS.G.B||MS.G.A>=MS.G.lim&&MS.G.A>=MS.G.B,draw=ls?false:MS.G.A===MS.G.B&&MS.G.A<MS.G.lim;
 emit('match:over',win,draw)}
