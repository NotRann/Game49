/* Realism native simulation. ProgressionSystem: decides the result. No page, canvas or sound access: it announces through events.js. */
import { MS } from './state.js';
import { emit } from './events.js';

/* ================= end ================= */
export function endMatch(){if(MS.G.over)return;MS.G.over=1;const p=MS.G.p,win=MS.G.mode==='ls'?MS.G.p.k>=10:MS.G.A>MS.G.B||MS.G.A>=MS.G.lim&&MS.G.A>=MS.G.B,draw=MS.G.mode==='ls'?false:MS.G.A===MS.G.B&&MS.G.A<MS.G.lim;
 emit('match:over',win,draw)}
