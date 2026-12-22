/* Realism native simulation. InputSystem: the one place where devices become game input. No page access.
   Phaser (match/InputScene.js: keyboard and mouse, match/TouchScene.js: fingers) and the old page buttons call it; ControlSystem and the rules read the result.
   Held input is state (keys, mouse, TOUCH). Everything that happens once is a command. */
import { MS } from './state.js';
import { autoTreat, medWhy, startUse } from './CombatSystem.js';
import { useField, useLethal, useSonar, useStreak, useTac } from './EquipmentSystem.js';
import { startReload, swapTo, toggleFM } from './WeaponSystem.js';
import { KACT, KDEF, TOUCH, WH, keys, mouse, opt } from './data.js';
import { emit } from './events.js';

/* set by the page: is a match on screen and running, and what time is it */
export const gate={open:()=>!!MS.G&&!MS.G.over,now:()=>0};

/* ---- commands ---- */
const use=(p,k)=>{const ok=startUse(p,k);if(!ok)emit('alert',medWhy(p,k));return ok};
export const COMMANDS={
 reload:startReload,firemode:toggleFM,primary:p=>swapTo(p,0),secondary:p=>swapTo(p,1),melee:p=>swapTo(p,2),last:p=>swapTo(p,p.last),next:p=>swapTo(p,(p.cur+1)%3),swap:p=>swapTo(p,(p.cur+1)%3),prev:p=>swapTo(p,(p.cur+2)%3),
 lethal:useLethal,tac:useTac,field:useField,ks:useStreak,sonar:useSonar,pick:p=>{p.wantPick=1},
 band:p=>use(p,'band'),tq:p=>use(p,'tq'),splint:p=>use(p,'splint'),pain:p=>use(p,'pain'),ifak:p=>use(p,'ifak'),
 meds:()=>WH.on?wheelClose():wheelOpen(),zoom:()=>{TOUCH.zoom=!TOUCH.zoom},
};
export function command(name){const f=COMMANDS[name];if(!f||!gate.open())return false;f(MS.G.p);return true}
/* lock-on is a setting, not an act of the soldier */
const toggleLock=()=>{opt.dlock=opt.dlock?0:1;emit('alert',opt.dlock?'ล็อกเป้า: เปิด':'ล็อกเป้า: ปิด')};

/* ---- medical wheel: held key or tapped button ---- */
export function wheelOpen(){if(!MS.G||MS.G.over||MS.G.p.dead||WH.on)return;WH.on=1;WH.hov=null;emit('wheel',1)}
export function wheelClose(){WH.on=0;WH.key=null;emit('wheel',0)}
export function wheelPick(k){const p=MS.G.p;if(k==='auto'){if(!autoTreat(p))emit('alert','ไม่มีอะไรต้องรักษา')}else use(p,k);wheelClose()}

/* ---- key bindings: pressed code -> default code of the action ---- */
export function kbBuild(){MS.REV={};KACT.forEach(a=>{const c=MS.KB[a[0]]||a[2];MS.REV[c]=a[2]})}
export function kc(code){if(MS.REV[code])return MS.REV[code];return KDEF.has(code)?'~'+code:code}
export function setBindings(b){MS.KB=b||{};kbBuild()}
/* gives an action a new key; the action that had that key takes the old one */
export function rebind(act,code){const a=KACT.find(x=>x[0]===act),old=MS.KB[act]||a[2];for(const o of KACT){if(o[0]!==act&&(MS.KB[o[0]]||o[2])===code)MS.KB[o[0]]=old}
 MS.KB[act]=code;KACT.forEach(x=>{if(MS.KB[x[0]]===x[2])delete MS.KB[x[0]]});kbBuild();emit('bindings:changed')}
export function resetBindings(){MS.KB={};kbBuild();emit('bindings:changed')}

/* ---- keyboard ---- */
const ONCE={KeyR:'reload',KeyB:'firemode',Digit1:'primary',Digit2:'secondary',Digit3:'melee',KeyQ:'last',KeyG:'lethal',KeyT:'tac',KeyF:'field',Digit4:'band',Digit5:'tq',Digit6:'splint',Digit7:'pain',Digit8:'ifak',KeyX:'ks',KeyV:'sonar'};
export function keyDown(code,repeat){if(!gate.open())return;const k=kc(code),p=MS.G.p;keys[k]=1;if(k==='KeyL'&&!repeat&&!p.dead)toggleLock();if(p.dead)return;
 if(ONCE[k])command(ONCE[k]);if((k==='KeyH'||k==='KeyC')&&!repeat&&!WH.on){MS.HOLD=gate.now();wheelOpen();WH.key=k}}
/* a short tap on the medical key treats the worst wound; a longer hold picks from the wheel */
export function keyUp(code){const k=kc(code);keys[k]=0;if(WH.on&&WH.key===k){if(gate.now()-MS.HOLD<220){wheelClose();autoTreat(MS.G.p)}else if(WH.hov)wheelPick(WH.hov);else wheelClose()}}

/* ---- mouse: x and y in view units (0..VW, 0..VH) ---- */
export function mouseMove(x,y){mouse.sx=x;mouse.sy=y}
export function mouseButton(b,down){if(b===2)mouse.rmb=down;else mouse.down=down}
export function mouseWheel(dy){command(dy>0?'next':'prev')}

/* one place that lets go of everything held: fingers, mouse, keys. Used on blur, app switch, rotation and input-mode change. */
export function inputReset(){for(const k in keys)keys[k]=0;mouse.down=0;mouse.rmb=0;TOUCH.mx=TOUCH.my=0;TOUCH.fire=0;TOUCH.drag=0;TOUCH.resets=(TOUCH.resets||0)+1;emit('input:reset')}
export function setTouch(v){v=!!v;if(v===MS.touch)return;inputReset();MS.touch=v;emit('touch:mode',v)}
