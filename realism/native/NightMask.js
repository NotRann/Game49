/* Realism native simulation. Light holes in the darkness mask, drawn on the canvas it is given. */
import { MS } from './state.js';
import { WL, nOn, slAng, slOn, wlCone } from './WorldSystem.js';
import { lightOn } from './WeaponSystem.js';
import { NT } from './data.js';

export function nightHoles(kx,L){const N=MS.G.night;for(const l of N.L){if(!nOn(l))continue;L(l.x,l.y,l.r,l.pulse?.8:.88)}
 for(const s of N.sl){if(!slOn(s))continue;const a=slAng(s),g=kx.createRadialGradient(s.x,s.y,20,s.x,s.y,NT.slLen);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,.35)');kx.fillStyle=g;kx.beginPath();kx.moveTo(s.x,s.y);kx.arc(s.x,s.y,NT.slLen,a-NT.slHalf,a+NT.slHalf);kx.closePath();kx.fill()}}
/* weapon lights open the darkness in front of the gun; walls cut the cone off */
export function wlDraw(kx){for(const a of MS.G.acts){if(!lightOn(a)||!(a.isP||a.vis||a.team===MS.G.p.team))continue;const P=wlCone(a),g=kx.createRadialGradient(a.x,a.y,10,a.x,a.y,WL.len);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(0,0,0,.72)');g.addColorStop(1,'rgba(0,0,0,0)');kx.fillStyle=g;kx.beginPath();P.forEach((q,i)=>i?kx.lineTo(q[0],q[1]):kx.moveTo(q[0],q[1]));kx.closePath();kx.fill()}}
