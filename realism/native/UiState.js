/* Realism native simulation. UiState: what the player should see, as plain data. No page, canvas or Phaser access.
   HudScene and MenuScene (realism/match) draw it; keyboard, mouse and touch change it through the functions below. */
import { MS } from './state.js';
import { medNeed } from './CombatSystem.js';
import { gate, inputReset, rebind, resetBindings, wheelClose } from './InputSystem.js';
import { ownGun, buyDo } from './ObjectiveSystem.js';
import { placeOf, resultOf } from './ProgressionSystem.js';
import { bloomOf, gun, laserOn, nvCant } from './WeaponSystem.js';
import { has } from './PlayerSystem.js';
import { newGame } from './match.js';
import { WH, D, GCN, GGL, GP, HUDP, KACT, MEDN, MEDS, MODEN, PERKS, SHOP, UNL, hyp, opt } from './data.js';
import { emit, on } from './events.js';
import { K, PICK, clamp } from './util.js';

/* screen: null (match running) | 'perks' | 'pause' | 'keys' | 'end' */
export const UI={screen:null,back:null,feed:[],alert:null,hit:null,hurtAt:-1e9,flash:0,result:null,keyWait:null,buyTab:'gun',buyCls:null,alone:false,
 o:{snd:1,blood:1,light:1,assist:1,auto:1,vg:1,vw:1,vu:1,camLead:0,dlock:0,left:0,hap:1,/* goggles: 1 white phosphor, 0 green */wp:opt.wp,/* weapon malfunctions */jam:0}};
export const running=()=>!!MS.G&&!MS.G.over&&!UI.screen;

/* ---- what happened ---- */
on('feed',t=>{UI.feed.push({t,at:gate.now()});if(UI.feed.length>12)UI.feed.shift()});
on('alert',t=>{UI.alert={t,at:gate.now()}});
on('hit:marker',(d,zone)=>{UI.hit={d,zone,at:gate.now()}});
on('hurt:vignette',()=>{UI.hurtAt=gate.now()});
on('screen:flash',v=>{UI.flash=v});
on('frame:fade',dt=>{UI.flash=Math.max(0,UI.flash-dt*.5)});
on('match:created',()=>{UI.feed.length=0;UI.alert=UI.hit=null;UI.flash=0;UI.hurtAt=-1e9;UI.result=null;UI.buyTab='gun';UI.buyCls=null});
on('mode:ready',()=>emit('feed',MODEN[MS.G.mode]+' · แผนที่ '+((MS.MAPD&&MS.MAPD.n)||'')));

/* ---- screens ---- */
export function openPerks(){UI.screen='perks';inputReset()}
export function pick(slot,k){MS.PICKS[slot]=k;emit('perks:changed')}
export function randomPerks(){MS.PICKS=PERKS.map(L=>PICK(L)[0]);emit('perks:changed')}
export function deploy(){Object.assign(opt,UI.o);try{const q=JSON.parse(localStorage.getItem('pcmNv')||'{}')||{};q.p=opt.wp?'white':'green';localStorage.setItem('pcmNv',JSON.stringify(q))}catch(e){}UI.screen=null;newGame();emit('deploy')}
export function pause(){if(!running())return;if(WH.on)wheelClose();inputReset();UI.screen='pause'}
export function resume(){if(UI.screen==='pause')UI.screen=null}
export function openKeys(){UI.back=UI.screen;UI.keyWait=null;UI.screen='keys'}
export function closeKeys(){UI.keyWait=null;UI.screen=UI.back;UI.back=null}
export function keyPressed(code){if(!UI.keyWait)return false;const a=UI.keyWait;UI.keyWait=null;if(code!=='Escape')rebind(a,code);return true}
export const clearKeys=()=>{UI.keyWait=null;resetBindings()};
/* one meaning for Escape: step back once */
export function escape(){if(UI.keyWait){UI.keyWait=null;return}if(WH.on)return wheelClose();if(UI.screen==='keys')return closeKeys();if(UI.screen==='pause')return resume();if(!UI.screen)pause()}
export function changeLoadout(){if(UI.alone)emit('alert','ใช้ได้เฉพาะเมื่อเล่นจากเมนู Operation');else emit('leave:loadout')}
export function quit(){UI.screen=UI.screen==='pause'?null:UI.screen;emit('leave:exit')}
export function cycleHud(k){const L=k==='s'?[.85,1,1.15]:[1,.75,.5];HUDP[k]=L[(L.indexOf(HUDP[k])+1)%L.length];emit('hud:changed')}
/* the result is shown and reported 0.9 s after the last kill */
export function showResult(win,draw){const G=MS.G,p=G.p,acc=p.shots?Math.round(p.hits/p.shots*100):0,res=resultOf(win,draw);
 UI.result={res,title:G.mode==='ls'?'จบการยืนหยัด · ฆ่าได้ '+p.k+' คน':G.ffa?(win?'ชนะ':'แพ้')+' · อันดับ '+placeOf(p)+'/'+G.acts.length:draw?'เสมอ':(win?'ชนะ · ':'แพ้ · ')+G.A+' : '+G.B,
  rows:[['คิล',p.k],['ตาย',p.d],['ดาเมจ',Math.round(p.dmg)],['แม่นยำ',acc+'%'],['ยิงหัว',p.heads],['กล่องที่เก็บ',p.nCrate||0]],note:MS.CFG.demo?'':'ผลถูกส่งเข้าสู่ยศและค่าประสบการณ์ของเกม'};UI.screen='end';return res}

/* ---- texts ---- */
export function limitText(){const M=MS.G.mode,n=MS.G.lim;return M==='tdm'||M==='ffa'?'ถึง '+n+' คิล':M==='dom'||M==='hp'?'ถึง '+n+' แต้ม':M==='kc'?'ถึง '+n+' ป้าย':M==='gg'?'ไต่ '+n+' ขั้น':M==='ls'?'ไม่จำกัด · ตายคือจบ':'ชนะ '+n+' รอบ'}
/* objective line as [text, tone]: a = own side, b = enemy side, '' = plain, '*' = strong */
export function objective(){const G=MS.G,M=G.mode,S=G.sd,p=G.p;
 if(M==='dom')return G.ob.pts.map(q=>[q.n,q.o===0?'a':q.o===1?'b':'']);
 if(M==='hp')return[['จุด',''],[G.ob.pts[G.ob.cur].n,'*'],['ย้ายใน '+Math.ceil(G.ob.rot)+' วิ','']];
 if(M==='kc')return[['ป้ายบนพื้น',''],[''+G.tags.length,'*']];
 if(M==='gg')return[['อาวุธ',''],[((p.ggi||0)+1)+'/'+GGL.length,'*'],[gun(p).s.n+' · อันดับ '+placeOf(p)+'/'+G.acts.length,'']];
 if(M==='ffa'){const top=G.acts.reduce((m,a)=>Math.max(m,a.k),0);return[['อันดับ',''],[placeOf(p)+'/'+G.acts.length,'*'],['คุณ',''],[''+p.k,'a'],['นำ',''],[top+'/'+G.lim,'b']]}
 if(M==='ls')return[['ฆ่าได้',''],[''+p.k,'a'],['ศัตรูคนที่ '+((G.lsK||0)+1)+' · HP ศัตรู '+Math.round((G.acts.find(x=>x!==p)||{hp:0}).hp),'']];
 if(S){const al=[0,1].map(x=>G.acts.filter(a=>a.team===x&&!a.dead).length),o=[['รอบ '+S.r,'']];if(M==='sd')o.push(S.att===p.team?['ฝ่ายบุก','b']:['ฝ่ายรับ','a']);o.push([''+al[0],'a'],['v',''],[''+al[1],'b'],[Math.max(0,Math.ceil(S.t))+' วิ','']);
  if(S.frz>0)o.push([S.buy?'ช่วงซื้อ '+Math.ceil(S.frz)+' วิ':'เตรียมตัว','*']);else if(M==='sd'){if(S.bomb)o.push(['ระเบิด '+Math.ceil(S.bomb.t)+' วิ','b']);}return o}
 return[]}
/* bomb being planted or defused: 0..1, with a label */
export function objectiveBar(){const S=MS.G.sd;if(!S||MS.G.mode!=='sd'||S.frz>0)return null;if(S.bomb&&S.df>0)return['ถอดระเบิด',S.df/6];if(!S.bomb&&S.pl>0)return['วางระเบิด',S.pl/4];return null}
export function conditions(p){const o=[];if(p.st.hb)o.push(['bleed','เลือดไหลหนัก','r']);else if(p.st.lb)o.push(['bleed','เลือดไหล','r']);if(p.st.fx)o.push(['fracture','กระดูกหัก','y']);if(p.st.pn>0)o.push(['painc','ปวด','g']);if(p.stim>0)o.push(['stim','สติม','g']);if(p.blind>0)o.push(['blind','ตาบอด','y']);if(p.stun>0)o.push(['stun','มึน','y']);if(p.ov>0)o.push(['shield','โล่ '+Math.ceil(p.ov),'g']);if(p.jug>0)o.push(['jugg','Juggernaut','y']);if(p.rdr>0)o.push(['radar','เรดาร์','g']);return o}
export function weaponLine(w){return String(w.t).toUpperCase()+(w.melee?'':' · '+(w.act==='sxs'?(w.burst?'ลั่นคู่':'ทีละลำกล้อง'):w.burst?(w.hyper?'HYPERBURST×':'BURST×')+w.burst:w.auto?'AUTO':{pump:'PUMP',lever:'LEVER',twin:'PUMP ×2',ou:'ทีละลำกล้อง'}[w.act]||(w.pm?'PUMP':'SEMI')))}
/* what the hands are doing: [text, progress 0..1] */
export function status(p){const g=gun(p),w=g.s;if(p.use)return[MEDS[p.use.k].n+' '+p.use.t.toFixed(1)+' วิ',1-p.use.t/p.use.tot];if(p.sw>0)return['สลับ '+p.sw.toFixed(1)+' วิ',1-p.sw/p.swMax];if(p.rl>0)return[w.shell?'ใส่กระสุน':'รีโหลด '+p.rl.toFixed(1)+' วิ',1-p.rl/p.rlMax];
 if(!g.melee&&g.mag<=0)return[g.res<=0?'กระสุนหมด · สลับอาวุธ':'แมกว่าง',0];if(p.st.fx)return['กระดูกหัก · ช้า เล็งแย่',0];return['',0]}
export function fieldText(p){const f=p.gr.fu;return f.cd>=900?'—':f.cd>0?Math.ceil(f.cd)+' วิ':f.ch>0?'พร้อม':'—'}
export function perkRow(p){return PERKS.map((L,i)=>{const q=L.find(x=>x[0]===p.pk[i]),lit=MS.G.t>=UNL[i];return{k:p.pk[i],n:q?q[1]:'—',on:lit,left:lit?0:Math.ceil(UNL[i]-MS.G.t),fresh:lit&&UNL[i]>0&&MS.G.t-UNL[i]<1.5}})}
/* bullet spread in screen units, for the crosshair */
export function spread(p,dist,scale){const g=gun(p),w=g.s,mv=hyp(p.vx,p.vy)>20&&!has(p,'gungho');if(g.melee)return 9;const s=(w.spr||.05)*(mv?1.7:1)*(has(p,'steady')?.75:1)*(nvCant(p)&&!laserOn(p)?1.35:1)*(p.st.fx?1.4:1)*(p.st.pn>0?1.2:1)+p.rec+bloomOf(p);return clamp(s*dist*scale+7,8,48)}
export function wheelText(){const p=MS.G.p,k=WH.hov;if(k&&k!=='auto'){const M=MEDS[k];return[MEDN[k][0]+' ×'+p.med[k],MEDN[k][1]+' · ใช้ '+(M.t*(has(p,'medic')?.65:1)).toFixed(1)+' วิ'+(medNeed(p,k)?' · จำเป็นตอนนี้':'')]}
 if(k==='auto')return['รักษาอัตโนมัติ','เลือกไอเท็มให้เองตามอาการที่หนักที่สุด'];const c=conditions(p).filter(q=>['bleed','fracture','painc'].includes(q[0])).map(q=>q[1]);
 return[c.length?'อาการ: '+c.join(' · '):'ร่างกายปกติ · HP '+Math.ceil(p.hp),MS.touch?'แตะไอเท็มเพื่อใช้ · ตรงกลาง = อัตโนมัติ · นอกวง = ปิด':'เลื่อนเมาส์เลือก แล้วปล่อยปุ่ม · แตะเร็ว = อัตโนมัติ']}

/* ---- buying (bomb mode, before the round) ---- */
export const buying=()=>!!(MS.G&&MS.G.sd&&MS.G.sd.buy&&MS.G.sd.frz>0&&running());
export function buyItems(){const p=MS.G.p,cash=p.cash||0,cur=p.buy.gun,own=ownGun(p);if(!UI.buyCls)UI.buyCls=own?own.cls:'smg';
 if(UI.buyTab!=='gun')return SHOP.filter(it=>it.t===UI.buyTab).map(it=>({k:it.k,n:it.n,d:it.d,p:it.p,off:cash<it.p||!it.ok(p),ic:it.k}));
 const o=[];if(own)o.push({k:'w:own',n:'ชุดของคุณ: '+own.n,d:'พร้อมตัวเสริม',p:own.price,off:cash<own.price||!!(cur&&cur.p===own.p),has:!!(cur&&cur.p===own.p)});
 D.WP.forEach((w,i)=>{if(w[2]!==UI.buyCls||D.CV&&D.CV[K(w)])return;const has=!!(cur&&cur.p===K(w));o.push({k:'w:'+i,n:w[0],d:'ดาเมจ '+w[4]+' · '+w[5]+' rpm · แม็ก '+w[6],p:GP[w[2]],off:cash<GP[w[2]]||has,has})});return o}
export const buyNow=()=>{const c=MS.G.p.buy.gun;return c?c.n+' ('+GCN[c.cls]+')':'ปืนพกเท่านั้น'};
export function buy(k){const r=buyDo(MS.G.p,k);if(r)emit('sound','buy',1);return r}
export function buyReady(){const S=MS.G.sd;S.frz=Math.min(S.frz,.5)}
export const keyRows=()=>KACT.map(a=>({k:a[0],n:a[1],c:(MS.KB[a[0]]||a[2]).replace(/^Key/,'').replace(/^Digit/,'').replace('Arrow',''),ch:!!MS.KB[a[0]],wait:UI.keyWait===a[0]}));
