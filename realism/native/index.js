/* Realism native simulation. Entry: who listens to the rules, browser events that belong to no control, and the interface the Phaser scenes use. */
import './data.js';
import { MS } from './state.js';
import { navBuild, navField, navStep } from './NavSystem.js';
import { autoTreat, hurt, kill, medNeed, startUse } from './CombatSystem.js';
import { casDraw, clearCasings, paintBlood, paintDrip, paintPool, paintRubble, repaintMap } from './DecalPainter.js';
import { dmgCover } from './DestructionSystem.js';
import { foes, useField, useLethal, useSonar, useStreak, useTac, winkTick } from './EquipmentSystem.js';
import { command, gate, inputReset, keyDown, keyUp, mouseButton, mouseMove, mouseWheel, setTouch, wheelClose, wheelOpen, wheelPick } from './InputSystem.js';
import { alone, leave, listen, tell } from './ParentBridge.js';
import * as ui from './UiState.js';
import './Storage.js';
import { nightHoles, wlDraw } from './NightMask.js';
import { modeInit, sdEnd } from './ObjectiveSystem.js';
import { attFx, equip, fovOf, has, pickLock, seen, seen2 } from './PlayerSystem.js';
import { ejectCase, fire, gun, irOn, laserOn, lightOn, nvCant, nvUse, mkSpec, startReload, swapTo, toggleFM } from './WeaponSystem.js';
import { castRay, coverAt, freeSpot, lightAt, loadMap, nOn, nightInit, ray, slAng, slBeam, slHit, slOn, visPath, WL, wlCone } from './WorldSystem.js';
import { ART, DEVON, ENV, FU, GCN, GGL, GP, H, HUDP, IC, KS, LE, MAPS, MAT, MEDN, MEDORD, MEDS, MODEN, NEAR, NT, PERKS, TA, TOUCH, UNL, VAR, W, WH, cam, hyp, mouse, opt } from './data.js';
import { on } from './events.js';
import { play, size, start, step } from './loop.js';
import { demoCfg, devCmd } from './match.js';
import { RLMD, cdec, dec } from './surface.js';
import { clamp, mqOK, vib } from './util.js';

/* rules -> page. Screen texts are collected by UiState, sounds are played by realism/audio/AudioSystem.js */
on('sound', (kind, vol, x, y, cls) => { if (opt.snd && window.RLM_AUDIO) window.RLM_AUDIO.play(kind, vol, x, y, cls); });
on('cover:destroyed', paintRubble); on('blood:landed', paintBlood); on('map:repaint', repaintMap); on('casing:landed', casDraw); on('casings:clear', clearCasings); on('blood:drip', paintDrip); on('blood:pool', paintPool);
on('vibrate', vib); on('input:reset', () => dispatchEvent(new Event('rlm-inputreset'))); on('touch:mode', () => dispatchEvent(new Event('rlm-touchmode')));
on('match:over', (win, draw) => setTimeout(() => tell('end', { res: ui.showResult(win, draw) }), 900)); on('leave:exit', leave); on('leave:loadout', () => tell('loadout'));
gate.open = play; gate.now = () => performance.now(); ui.UI.alone = alone;

/* let go of everything when the page loses the player; notice a finger or a real mouse on hybrid devices */
addEventListener('blur', inputReset); addEventListener('pagehide', inputReset); addEventListener('orientationchange', inputReset); document.addEventListener('visibilitychange', () => { if (document.hidden) inputReset(); });
addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') setTouch(true); }, true);
addEventListener('pointermove', (e) => { if (MS.touch && e.pointerType === 'mouse' && Math.abs(e.movementX) + Math.abs(e.movementY) > 2 && mqOK('(any-pointer:fine)')) setTouch(false); }, true);
for (const ev of ['contextmenu', 'selectstart', 'dragstart', 'gesturestart']) document.addEventListener(ev, (e) => e.preventDefault());
document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
size(innerWidth, innerHeight); listen();
setTimeout(() => { if (!MS.CFG) { const n = +(/[?&]n=(\d)/.exec(location.search) || [0, 1])[1] || 1; start(demoCfg(n)); } }, 500);
window.__rlm={ENV,W,H,dec:()=>dec,FLOOR:()=>MS.FLOOR,MAT,freeSpot,navField:(x,y)=>{navBuild();return navField(x,y)},NAVG:()=>MS.NAV,castRay,wet:ENV.wet,hurt,kill,startReload,fovOf,winkTick,pickLock,foes,ray,cam:()=>cam,KBG:()=>[MS.KB,MS.REV,MS.kbWait],OPT:()=>opt,toggleFM,ejectCase,casStat:()=>[MS.CASF.length,MS.G.cases?MS.G.cases.length:0],SP:()=>MS.SPAWN||MS.MAPD.sp,VAR:()=>VAR,loadMap,MAPS,modeInit,coverAt,dmgCover,navStep,cover:()=>MS.cover,PTS:()=>MS.PTS,SITES:()=>MS.SITES,sdEnd,GGL,attFx,laserOn,devCmd,useStreak,KS,wheelOpen,wheelClose,wheelPick,G:()=>MS.G,has,PERKS,mkSpec,start,demoCfg,startUse,useLethal,useTac,useField,fire,swapTo,startReload,autoTreat,hurt,equip};
window.RLM_SIM={ui,on,command,keyDown,keyUp,mouseMove,mouseButton,mouseWheel,setTouch,inputReset,wheelOpen,wheelClose,wheelPick,useSonar,ENV,ART,IC,RLMD,step,size,get G(){return MS.G},get cfg(){return MS.CFG},get PICKS(){return MS.PICKS},cam,mouse,TOUCH,opt,get touch(){return MS.touch},get cover(){return MS.cover},get FLOOR(){return MS.FLOOR},MAT,get CASF(){return MS.CASF},dec,cdec,
 get VW(){return MS.VW},get VH(){return MS.VH},W,H,NEAR,has,gun,seen,seen2,coverAt,fovOf,castRay,visPath,laserOn,irOn,nvUse,nvCant,lightOn,wlDraw,wlCone,WL,clamp,hyp,get DEVON(){return DEVON},get DF(){return MS.DF},ray,dmgCover,slBeam,nightHoles,nOn,lightAt,nightInit,slOn,slHit,slAng,NT,play,PERKS,UNL,MEDS,MEDN,MEDORD,LE,TA,GP,GCN,MODEN,HUDP,medNeed,WH,FU,KS};
