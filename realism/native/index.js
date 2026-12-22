/* Realism native simulation. Entry: event listeners, parent messages and the interface the Phaser scenes use. */
import './data.js';
import './surface.js';
import { MS } from './state.js';
import { navBuild, navField, navStep } from './AISystem.js';
import { autoTreat, hurt, kill, startUse } from './CombatSystem.js';
import { casDraw, clearCasings, paintBlood, paintDrip, paintPool, paintRubble, repaintMap } from './DecalPainter.js';
import { dmgCover } from './DestructionSystem.js';
import { foes, useField, useLethal, useSonar, useStreak, useTac, winkTick } from './EquipmentSystem.js';
import { alertT, drawPerks, feed, hud, hudApply, hudCyc, medNeed, medWhy, mini, pClose, pOpen, showPerks, wheelAt, wheelBuild, wheelClose, wheelOpen, wheelPick } from './HudSystem.js';
import { inputReset, kbBuild, kbClose, kbOpen, kbSave, kbUI, kc, setTouch, toW } from './InputSystem.js';
import { fadeFlash, flash, hitMarker, showResult, vignette } from './MatchHud.js';
import { nightHoles } from './NightMask.js';
import { buyUI, modeHud, objHud } from './ObjectiveHud.js';
import { modeInit, sdEnd } from './ObjectiveSystem.js';
import { attFx, equip, fovOf, has, pickLock, seen, seen2 } from './PlayerSystem.js';
import { ac, snd } from './SoundSystem.js';
import { ejectCase, fire, gun, laserOn, mkSpec, startReload, swapTo, toggleFM } from './WeaponSystem.js';
import { castRay, coverAt, freeSpot, lightAt, loadMap, nOn, nightInit, ray, slAng, slBeam, slHit, slOn, visPath } from './WorldSystem.js';
import { ART, DEVON, ENV, FU, GGL, H, HUDP, KACT, KS, LE, MAPS, MAT, MEDS, MODEN, NEAR, NT, PERKS, TA, TOUCH, UNL, VAR, W, WH, cam, hyp, keys, mouse, opt } from './data.js';
import { on } from './events.js';
import { play, size, start, step } from './loop.js';
import { demoCfg, devCmd, newGame } from './match.js';
import { RLMD, cdec, cv, dark, dec, fog, fogC, kx } from './surface.js';
import { $, PICK, clamp, img, mqOK, svgi, vib } from './util.js';

/* who listens to the rule systems */
on('alert', alertT); on('feed', feed); on('sound', snd);
on('cover:destroyed', paintRubble); on('blood:landed', paintBlood); on('map:repaint', repaintMap);
on('mode:chosen', (m) => { const b = $('pLd'); if (b) b.style.display = m === 'gg' || m === 'ls' || m === 'sd' ? 'none' : ''; });
on('mode:ready', modeHud); on('match:created', () => { $('feed').innerHTML = ''; }); on('match:over', showResult);
on('hit:marker', hitMarker); on('hurt:vignette', vignette); on('screen:flash', flash); on('frame:fade', fadeFlash); on('frame:end', hud); on('vibrate', vib);
on('casing:landed', casDraw); on('casings:clear', clearCasings); on('blood:drip', paintDrip); on('blood:pool', paintPool); on('objective:changed', objHud); on('buy:changed', buyUI);
on('buy:time', (t) => { const e = $('buyT'); if (e) e.textContent = Math.max(0, Math.ceil(t)); });
on('buy:closed', () => $('buy').classList.remove('on'));

$('ks').addEventListener('click',()=>{if(play())useStreak(MS.G.p)});
$('sn').addEventListener('click',()=>{if(play())useSonar(MS.G.p)});
$('tN').addEventListener('click',()=>{if(play())useSonar(MS.G.p)});
try{Object.assign(HUDP,JSON.parse(localStorage.getItem('rlm_hud')||'{}'))}catch(_){}
setTimeout(()=>{hudApply();const a=$('pHs'),b=$('pHo');if(a)a.onclick=()=>hudCyc('s',[.85,1,1.15]);if(b)b.onclick=()=>hudCyc('o',[1,.75,.5])},0);
try{MS.KB=JSON.parse(localStorage.getItem('rlm_kb')||'{}')||{}}catch(_){}
kbBuild();
addEventListener('keydown',e=>{if(!MS.kbWait)return;e.preventDefault();e.stopPropagation();if(e.code==='Escape'){MS.kbWait=null;kbUI();return}
 const me=MS.kbWait,a=KACT.find(x=>x[0]===me),old=MS.KB[me]||a[2];for(const o of KACT){if(o[0]!==me&&(MS.KB[o[0]]||o[2])===e.code)MS.KB[o[0]]=old}
 MS.KB[me]=e.code;KACT.forEach(x=>{if(MS.KB[x[0]]===x[2])delete MS.KB[x[0]]});MS.kbWait=null;kbSave();kbUI()},true);
addEventListener('keydown',e=>{if(!play())return;keys[kc(e)]=1;if(kc(e)==='KeyL'&&!e.repeat&&!MS.G.p.dead){opt.dlock=opt.dlock?0:1;alertT(opt.dlock?'ล็อกเป้า: เปิด':'ล็อกเป้า: ปิด')}const p=MS.G.p;if(p.dead)return;
 if(kc(e)==='KeyR')startReload(p);if(kc(e)==='KeyB')toggleFM(p);if(kc(e)==='Digit1')swapTo(p,0);if(kc(e)==='Digit2')swapTo(p,1);if(kc(e)==='Digit3')swapTo(p,2);if(kc(e)==='KeyQ')swapTo(p,p.last);
 if(kc(e)==='KeyG')useLethal(p);if(kc(e)==='KeyT')useTac(p);if(kc(e)==='KeyF')useField(p);
 const mk={Digit4:'band',Digit5:'tq',Digit6:'splint',Digit7:'pain',Digit8:'ifak'}[kc(e)];if(mk&&!startUse(p,mk))alertT(medWhy(p,mk));if(kc(e)==='KeyX')useStreak(p);if(kc(e)==='KeyV')useSonar(p);if((kc(e)==='KeyH'||kc(e)==='KeyC')&&!e.repeat&&!WH.on){MS.HOLD=performance.now();wheelOpen(true);WH.key=kc(e)}});
addEventListener('blur',inputReset);
addEventListener('pagehide',inputReset);
document.addEventListener('visibilitychange',()=>{if(document.hidden)inputReset()});
addEventListener('orientationchange',inputReset);
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')setTouch(true)},true);
addEventListener('pointermove',e=>{if(MS.touch&&e.pointerType==='mouse'&&Math.abs(e.movementX)+Math.abs(e.movementY)>2&&mqOK('(any-pointer:fine)'))setTouch(false)},true);
addEventListener('keyup',e=>{keys[kc(e)]=0;if(WH.on&&WH.key===kc(e)){const held=performance.now()-MS.HOLD;if(held<220){wheelClose();autoTreat(MS.G.p)}else if(WH.hov)wheelPick(WH.hov);else wheelClose()}});
cv.addEventListener('mousemove',e=>{const m=toW(e);mouse.sx=m.x;mouse.sy=m.y});
cv.addEventListener('mousedown',e=>{const m=toW(e);mouse.sx=m.x;mouse.sy=m.y;if(e.button===2)mouse.rmb=1;else mouse.down=1});
addEventListener('mouseup',e=>{if(e.button===2)mouse.rmb=0;else mouse.down=0});
addEventListener('wheel',e=>{if(!play())return;swapTo(MS.G.p,(MS.G.p.cur+(e.deltaY>0?1:2))%3)},{passive:true});
['contextmenu','selectstart','dragstart','gesturestart'].forEach(ev=>document.addEventListener(ev,e=>{if(!e.target.closest||!e.target.closest('.scr'))e.preventDefault()}));
document.addEventListener('touchstart',e=>{if(e.target.closest&&!e.target.closest('.scr')&&e.touches.length>1)e.preventDefault()},{passive:false});
document.addEventListener('touchmove',e=>{if(e.target.closest&&!e.target.closest('.scr'))e.preventDefault()},{passive:false});
$('meds').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&play()&&!startUse(MS.G.p,b.dataset.k))alertT(medWhy(MS.G.p,b.dataset.k))});
(()=>{const zl=$('zl'),fs=$('fs'),kn=fs.firstChild;let mid=null,ox=0,oy=0;
 zl.addEventListener('pointerdown',e=>{if(mid!==null)return;mid=e.pointerId;zl.setPointerCapture(mid);ox=e.clientX;oy=e.clientY;fs.style.display='block';fs.style.left=ox+'px';fs.style.top=oy+'px';kn.style.transform='';TOUCH.on=1;e.preventDefault()});
 zl.addEventListener('pointermove',e=>{if(e.pointerId!==mid)return;let dx=(e.clientX-ox)/52,dy=(e.clientY-oy)/52;const l=hyp(dx,dy);if(l>1){dx/=l;dy/=l;ox=e.clientX-dx*52;oy=e.clientY-dy*52;fs.style.left=ox+'px';fs.style.top=oy+'px'}TOUCH.mx=dx;TOUCH.my=dy;kn.style.transform='translate('+dx*38+'px,'+dy*38+'px)'});
 const up=e=>{if(e.pointerId!==mid)return;mid=null;TOUCH.mx=TOUCH.my=0;fs.style.display='none'};zl.addEventListener('pointerup',up);zl.addEventListener('pointercancel',up);
 const fb=$('fb');let fid=null;fb.addEventListener('pointerdown',e=>{fid=e.pointerId;fb.setPointerCapture(fid);TOUCH.fire=1;TOUCH.on=1;fb.classList.add('on');e.preventDefault()});
 fb.addEventListener('pointermove',e=>{if(e.pointerId!==fid)return;const r=fb.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=hyp(dx,dy);if(d>30){TOUCH.drag=1;TOUCH.ax=dx/d;TOUCH.ay=dy/d}else TOUCH.drag=0});
 const fu=e=>{if(e.pointerId!==fid)return;fid=null;TOUCH.fire=0;TOUCH.drag=0;fb.classList.remove('on')};fb.addEventListener('pointerup',fu);fb.addEventListener('pointercancel',fu);
 TOUCH.domReset=()=>{mid=fid=null;fs.style.display='none';fb.classList.remove('on')};
 const B=(id,fn)=>{$(id).onpointerdown=e=>{e.preventDefault();if(play())fn(MS.G.p)}};
 B('tR',startReload);B('tS',p=>swapTo(p,(p.cur+1)%3));B('tE',p=>{p.wantPick=1});B('tM',()=>WH.on?wheelClose():wheelOpen());B('tK',useStreak);B('tL',useLethal);B('tT',useTac);B('tF',useField);
 $('tZ').onpointerdown=e=>{e.preventDefault();TOUCH.zoom=!TOUCH.zoom;$('tZ').classList.toggle('on',TOUCH.zoom)}})();
$('wheel').addEventListener('pointermove',e=>{const k=wheelAt(e);if(k!==WH.hov){WH.hov=k;wheelBuild()}});
$('wheel').addEventListener('pointerdown',e=>{e.preventDefault();const k=wheelAt(e);WH.hov=k;if(k)wheelPick(k);else if(!WH.key)wheelClose()});
addEventListener('keydown',e=>{if(e.code==='Escape'&&WH.on)wheelClose()});
$('bRnd').onclick=()=>{MS.PICKS=PERKS.map(L=>PICK(L)[0]);drawPerks()};
$('wty').onclick=e=>{e.stopPropagation();if(MS.G&&MS.G.p)toggleFM(MS.G.p)};
$('pmb').onclick=e=>{e.stopPropagation();pOpen()};
$('pmb').addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
$('pRs').onclick=pClose;
$('pKb').onclick=kbOpen;
$('kbOk').onclick=kbClose;
$('kbRs').onclick=()=>{MS.KB={};kbSave();kbUI()};
if($('oKb'))$('oKb').onclick=kbOpen;
$('pLd').onclick=()=>{if(parent===window){alert('ใช้ได้เฉพาะเมื่อเล่นจากเมนู Operation');return}try{parent.postMessage({rlm:'loadout'},'*')}catch(e){}};
$('pEx').onclick=()=>{pClose();try{parent.postMessage({rlm:'exit'},'*')}catch(e){}if(parent===window)location.reload()};
addEventListener('keydown',e=>{if(e.code==='Escape'&&!(typeof WH!=='undefined'&&WH.on)){$('sPs').className.indexOf('on')>=0?pClose():pOpen()}});
$('bBk').onclick=()=>{try{parent.postMessage({rlm:'exit'},'*')}catch(e){}if(parent===window)location.reload()};
$('eEx').onclick=()=>{try{parent.postMessage({rlm:'exit'},'*')}catch(e){}if(parent===window)location.reload()};
$('eAg').onclick=()=>{$('sEnd').classList.remove('on');showPerks()};
$('bGo').onclick=()=>{opt.snd=$('oSnd').checked?1:0;opt.blood=$('oBlood').checked?1:0;opt.light=$('oLight').checked?1:0;opt.assist=$('oAssist').checked?1:0;opt.auto=$('oAuto').checked?1:0;opt.vg=+$('oVg').value;opt.vw=+$('oVw').value;opt.vu=+$('oVu').value;opt.camLead=$('oCam')&&$('oCam').checked?1:0;opt.dlock=$('oDl')&&$('oDl').checked?1:0;opt.hap=$('oHap').checked?1:0;opt.left=$('oLeft').checked?1:0;document.body.classList.toggle('lh',!!opt.left);
 $('sPk').classList.remove('on');newGame();try{ac();if(MS.AC.state==='suspended')MS.AC.resume()}catch(e){}};
addEventListener('resize',size);
addEventListener('orientationchange',()=>setTimeout(size,200));
size();
addEventListener('message',e=>{const d=e.data;if(d&&d.rlm==='start'&&d.cfg)start(d.cfg);else if(d&&d.rlm==='kit'&&d.kit&&MS.G){MS.G.pendKit=d.kit;const t=$('pLdN');alertT('บันทึกชุดใหม่แล้ว · มีผลเมื่อเกิดใหม่')}else if(d&&d.rlm==='cfgmode')0;else if(d&&d.rlmDev)devCmd(d.rlmDev,d.arg)});
try{parent.postMessage({rlm:'ready'},'*')}catch(e){}
setTimeout(()=>{if(!MS.CFG){const n=+(/[?&]n=(\d)/.exec(location.search)||[0,1])[1]||1;start(demoCfg(n))}},500);
window.__rlm={ENV,W,H,dec:()=>dec,FLOOR:()=>MS.FLOOR,MAT,freeSpot,navField:(x,y)=>{navBuild();return navField(x,y)},NAVG:()=>MS.NAV,castRay,wet:ENV.wet,hurt,kill,snd,startReload,fovOf,winkTick,pickLock,foes,ray,cam:()=>cam,KBG:()=>[MS.KB,MS.REV,MS.kbWait],OPT:()=>opt,toggleFM,ejectCase,casStat:()=>[MS.CASF.length,MS.G.cases?MS.G.cases.length:0],SP:()=>MS.SPAWN||MS.MAPD.sp,VAR:()=>VAR,loadMap,MAPS,modeInit,coverAt,dmgCover,navStep,cover:()=>MS.cover,PTS:()=>MS.PTS,SITES:()=>MS.SITES,sdEnd,GGL,attFx,laserOn,devCmd,useStreak,KS,wheelOpen,wheelClose,wheelPick,snd,G:()=>MS.G,has,PERKS,mkSpec,start,demoCfg,startUse,useLethal,useTac,useField,fire,swapTo,startReload,autoTreat,hurt,equip};
window.RLM_SIM={setTouch,inputReset,useSonar,svgi,ENV,ART,RLMD,step,mini,get G(){return MS.G},get cfg(){return MS.CFG},cam,mouse,TOUCH,opt,get touch(){return MS.touch},get cover(){return MS.cover},get FLOOR(){return MS.FLOOR},MAT,get CASF(){return MS.CASF},dec,cdec,fogC,fog,dark,kx,
 get VW(){return MS.VW},get VH(){return MS.VH},W,H,NEAR,has,gun,seen,seen2,coverAt,fovOf,castRay,visPath,laserOn,img,clamp,hyp,get DEVON(){return DEVON},get DF(){return MS.DF},ray,dmgCover,slBeam,nightHoles,nOn,lightAt,nightInit,nOn,slOn,slHit,slAng,NT,play,PERKS,UNL,MEDS,LE,TA,MODEN,get HUDP(){return HUDP},medNeed,WH,FU,KS,get FEED(){return window.RLM_FEED||[]}};
