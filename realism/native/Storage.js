/* Realism native simulation. The only place that saves settings of the match page. Keys and formats are shared with the old engine: do not rename. */
import { MS } from './state.js';
import { kbBuild, setBindings } from './InputSystem.js';
import { HUDP } from './data.js';
import { on } from './events.js';
const get=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
Object.assign(HUDP,get('rlm_hud')||{});
const kb=get('rlm_kb');if(kb&&typeof kb==='object')setBindings(kb);else kbBuild();
on('hud:changed',()=>put('rlm_hud',HUDP));on('bindings:changed',()=>put('rlm_kb',MS.KB));on('perks:changed',()=>put('rlmPerks',MS.PICKS));
