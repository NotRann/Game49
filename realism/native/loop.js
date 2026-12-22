/* Realism native simulation. One step per drawn frame, the size of the view, and the start of a match. */
import { MS } from './state.js';
import { UI, openPerks, running } from './UiState.js';
import { H, W, WH, opt } from './data.js';
import { emit } from './events.js';
import { update } from './match.js';
import { clamp } from './util.js';
export const play=running;
export function start(cfg){MS.CFG=cfg;UI.result=null;openPerks()}
/* the view always shows the same area of ground, whatever the shape of the screen */
export function size(w,h){const A=620000;if(!(w>0&&h>0))return;MS.VW=clamp(Math.round(Math.sqrt(A*w/h)),420,W);MS.VH=clamp(Math.round(Math.sqrt(A*h/w)),420,H)}
export function step(ms){const dt=Math.min(.05,ms/1000||0);if(MS.G&&play()){MS.fa+=dt;MS.fn++;if(MS.fn>=120){if(MS.fa/MS.fn>1/36){emit('slow');if(opt.light){opt.light=0;emit('feed','เครื่องช้า · ปิดแสงแฟลชอัตโนมัติ')}}MS.fa=MS.fn=0}update(dt*(WH.on?.3:1))}}
