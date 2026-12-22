/* Realism native simulation. The only place that talks to the page that opened the game.
   out: ready, end{res}, loadout, exit.   in: start{cfg}, kit{kit}, cfgmode, rlmDev */
import { MS } from './state.js';
import { emit } from './events.js';
import { start } from './loop.js';
import { devCmd } from './match.js';

export const alone=parent===window;
export function tell(rlm,more){try{parent.postMessage(Object.assign({rlm},more),'*')}catch(e){}}
export function leave(){tell('exit');if(alone)location.reload()}
export function listen(){addEventListener('message',e=>{const d=e.data;if(d&&d.rlm==='start'&&d.cfg)start(d.cfg);else if(d&&d.rlm==='kit'&&d.kit&&MS.G){MS.G.pendKit=d.kit;emit('alert','บันทึกชุดใหม่แล้ว · มีผลเมื่อเกิดใหม่')}else if(d&&d.rlm==='cfgmode')0;else if(d&&d.rlmDev)devCmd(d.rlmDev,d.arg)});tell('ready')}
