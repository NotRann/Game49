/* Realism native simulation. Light holes in the darkness mask, drawn on the canvas it is given. */
import { MS } from './state.js';
import { nOn, slAng, slOn } from './WorldSystem.js';
import { NT } from './data.js';

export function nightHoles(kx,L){const N=MS.G.night;for(const l of N.L){if(!nOn(l))continue;L(l.x,l.y,l.r,l.pulse?.8:.88)}
 for(const s of N.sl){if(!slOn(s))continue;const a=slAng(s),g=kx.createRadialGradient(s.x,s.y,20,s.x,s.y,NT.slLen);g.addColorStop(0,'rgba(0,0,0,.92)');g.addColorStop(1,'rgba(0,0,0,.35)');kx.fillStyle=g;kx.beginPath();kx.moveTo(s.x,s.y);kx.arc(s.x,s.y,NT.slLen,a-NT.slHalf,a+NT.slHalf);kx.closePath();kx.fill()}}
