/* Realism native simulation. Runs the simulation in the page: start, pause state, screen size, one step per drawn frame. */
import { MS } from './state.js';
import { showPerks } from './HudSystem.js';
import { H, W, WH, opt } from './data.js';
import { emit } from './events.js';
import { update } from './match.js';
import { cv, dark, fogC } from './surface.js';
import { $, clamp } from './util.js';

export const play=()=>MS.G&&!MS.G.over&&$('sPk').className.indexOf('on')<0&&$('sEnd').className.indexOf('on')<0&&$('sPs').className.indexOf('on')<0;
export function start(cfg){MS.CFG=cfg;$('sEnd').classList.remove('on');showPerks()}
export function size(){const r=$('stage').getBoundingClientRect(),w=r.width||innerWidth,h=r.height||innerHeight,A=620000,d=Math.min(2,devicePixelRatio||1);MS.VW=clamp(Math.round(Math.sqrt(A*w/h)),420,W);MS.VH=clamp(Math.round(Math.sqrt(A*h/w)),420,H);cv.width=Math.round(w*d);cv.height=Math.round(h*d);dark.width=MS.VW;dark.height=MS.VH;fogC.width=MS.VW;fogC.height=MS.VH;document.body.classList.toggle('portrait',h>w)}
export function step(ms){const dt=Math.min(.05,ms/1000||0);if(MS.G&&play()){MS.fa+=dt;MS.fn++;if(MS.fn>=120){if(MS.fa/MS.fn>1/36&&opt.light){opt.light=0;emit('feed','เครื่องช้า · ปิดแสงแฟลชอัตโนมัติ')}MS.fa=MS.fn=0}update(dt*(WH.on?.3:1))}}
