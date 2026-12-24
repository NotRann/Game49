/* Realism native simulation. EquipmentSystem: lethal, tactical, field upgrades, killstreaks, crates. No page, canvas or sound access: it announces through events.js. */
import { MS } from './state.js';
import { sonarAI } from './AISystem.js';
import { has, seen2 } from './PlayerSystem.js';
import { explode, throwG } from './ProjectileSystem.js';
import { darkStart, inCover, ray } from './WorldSystem.js';
import { nvSay } from './WeaponSystem.js';
import { ENV, FU, H, KS, KSK, LE, NT, TA, W, hyp, mouse, opt } from './data.js';
import { emit } from './events.js';
import { angd, clamp, rnd } from './util.js';

export function uavTick(dt){const U=MS.G.uavs;if(!U||!U.length)return;for(const u of U){if(MS.G.t>=u.end)continue;u.nx-=dt;if(u.nx<=0){u.nx=u.gap;const fl=u.n++%2;const L=u.t?(fl?0:1):(fl?1:0);MS.G.winks.push({t:u.t,x:L?0:W,d:L?1:-1,u:1,v:W/4.2})}}MS.G.uavs=U.filter(u=>MS.G.t<u.end||MS.G.winks.some(w=>w.u&&w.t===u.t))}
export function useSonar(a){if(!a||a.dead||!a.sonar||!MS.G||MS.G.over||!(MS.G.ev&&MS.G.ev.k==='dark'))return false;a.sonar=0;const T=a.team;MS.G.winks.push({t:T,x:T?W:0,d:T?-1:1});emit('sound','wink',1);emit('feed',(a.isP?'คุณ':a.name)+' ใช้ Sonar Pulse');return true}
export function winkTick(dt){sonarAI(dt);uavTick(dt);const WS=MS.G.winks;if(!WS||!WS.length)return;for(const w of WS){const px=w.x;w.x+=w.d*(w.v||W/1.7)*dt;const lo=Math.min(px,w.x),hi=Math.max(px,w.x);for(const o of MS.G.acts){if(o.dead||o.team===w.t||o.x<lo||o.x>hi||has(o,'ghost'))continue;if(w.u&&MS.G.jam[w.t]>MS.G.t)continue;o.wk=MS.G.t+(w.u?3:3.5);o.wkT=w.t}}MS.G.winks=WS.filter(w=>w.x>-80&&w.x<W+80)}
/* ---- gadgets ---- */
export const cdMul=a=>has(a,'amped')?.5:1;
export function useLethal(a){const g=a.gr.le,d=LE[g.k];if(!d||g.n<=0||a.dead||a.use)return;g.n--;
 if(d.t==='mine'){MS.G.mines.push({x:a.x,y:a.y,o:a,d,k:g.k,ang:a.ang,t:1});return}
 if(d.t==='knife'){MS.G.bul.push({x:a.x,y:a.y,sx:a.x,sy:a.y,vx:Math.cos(a.ang)*900,vy:Math.sin(a.ang)*900,l:.45,dmg:70,o:a,k:'knife',rng:400,kn:1});return}
 throwG(a,{t:d.t,k:g.k,fuse:d.fuse,r:d.r,dmg:d.dmg,dur:d.dur,dps:d.dps,stick:d.stick})}
export function useTac(a){const g=a.gr.ta,d=TA[g.k];if(d&&d.t==='nvg'&&MS.G.night&&!a.dead&&(a.nvg>0||a.nvgB>0)){if(a.nvg>0){a.nvgB=a.nvg;a.nvg=0;if(a.isP)emit('alert','NVG ปิด')}else{a.nvg=a.nvgB;a.nvgB=0;if(a.isP)emit('alert','NVG เปิด'+nvSay(a))}return}
 if(!d||g.n<=0||a.dead||a.use)return;g.n--;
 if(['flash','stun','smoke','gas','decoy'].includes(d.t)){throwG(a,{t:d.t,k:g.k,fuse:d.t==='smoke'?.6:1,r:d.t==='smoke'?120:d.t==='gas'?105:380})}
 else if(d.t==='snap'){MS.G.rev[a.team]=Math.max(MS.G.rev[a.team],MS.G.t+6);MS.G.revMode=MS.G.revMode||[0,0];MS.G.revMode[a.team]=700;if(a.isP)emit('alert','สแนปช็อต · เห็นศัตรูใกล้เคียง')}
 else if(d.t==='hb'){MS.G.rev[a.team]=Math.max(MS.G.rev[a.team],MS.G.t+8);MS.G.revMode=MS.G.revMode||[0,0];MS.G.revMode[a.team]=520;if(a.isP)emit('alert','ฮาร์ทบีต · ตรวจจับการเต้นของหัวใจ')}
 else if(d.t==='stim'){a.stim=6;a.st.pnI=Math.max(a.st.pnI,10);a.st.pn=0}
 else if(d.t==='nvg'){a.nvg=MS.G.night?NT.bat:18;a.nvgB=0;if(MS.G.night&&a.isP)emit('alert','NVG เปิด · แบตเตอรี่ '+NT.bat+' วินาที'+nvSay(a))}}
export function useField(a){const f=a.gr.fu;if(a.dead||f.ch<=0||f.cd>0||a.use)return;const d=FU[f.k];f.ch--;f.cd=d.cd*cdMul(a);if(a.isP)emit('feed',d.n);
 if(f.k==='medkit'){a.med.ifak++;a.med.band++;f.cd=999}
 else if(f.k==='ammo'){a.slots.forEach(g=>{if(g&&!g.melee)g.res=Math.min(g.max-g.mag,g.res+g.s.pk*1.5|0)})}
 else if(f.k==='cover'){const px=a.x+Math.cos(a.ang)*46,py=a.y+Math.sin(a.ang)*46,v=Math.abs(Math.cos(a.ang))>.7;const c=v?{x:px-6,y:py-35,w:12,h:70,tmp:25}:{x:px-35,y:py-6,w:70,h:12,tmp:25};if(!inCover(px,py,2))MS.cover.push(c)}
 else if(f.k==='trophy')a.trophy=22;else if(f.k==='silence')a.sil=12;
 else if(f.k==='drone'){MS.G.rev[a.team]=Math.max(MS.G.rev[a.team],MS.G.t+6);MS.G.revMode=MS.G.revMode||[0,0];MS.G.revMode[a.team]=5000}
 else if(f.k==='radar'){MS.G.rev[a.team]=Math.max(MS.G.rev[a.team],MS.G.t+12);MS.G.revMode=MS.G.revMode||[0,0];MS.G.revMode[a.team]=1000}
 else if(f.k==='rage')a.rage=10}
export function pickKS(){let t=0;for(const k of KSK)t+=KS[k].w;let r=Math.random()*t;for(const k of KSK){r-=KS[k].w;if(r<=0)return k}return 'uav'}
export function sched(t,fn){MS.G.sched.push({t,fn})}
export function mark(x,y,t,r,team){MS.G.marks.push({x,y,t,t0:t,r,team})}
export const cx=(v,m)=>clamp(v,m,W-m);
export const cy=(v,m)=>clamp(v,m,H-m);
export function strike(a,pts,delay,gap,r,dmg){pts.forEach((q,i)=>{const x=cx(q.x,30),y=cy(q.y,30),t=delay+i*gap;mark(x,y,t,r*.8,a.team);sched(t,()=>explode(x,y,r,dmg,a,'ks'))})}
export function dropCrate(x,y,ks){for(let i=0;i<24;i++){const px=cx(x+(i?rnd(-60,60):0),60),py=cy(y+(i?rnd(-60,60):0),60);if(!inCover(px,py,22)&&!ENV.reserved(px,py)){MS.G.crates.push({x:px,y:py,t:0,ks:!!ks});return}}}
export function ksTarget(a){let tx,ty;if(a.isP){if(!MS.touch){tx=mouse.x;ty=mouse.y}else{let b=null,bd=1e9;for(const o of foes(a)){const d=hyp(o.x-a.x,o.y-a.y);if(d<700&&d<bd&&seen2(a,o.x,o.y)){bd=d;b=o}}if(b){tx=b.x;ty=b.y}else{tx=a.x+Math.cos(a.ang)*380;ty=a.y+Math.sin(a.ang)*380}}}else{const t=a.ai.lastT;if(!t||t.dead)return null;tx=t.x;ty=t.y}return{x:cx(tx,40),y:cy(ty,40)}}
export function setRM(T,r){MS.G.revMode=MS.G.revMode||[0,0];MS.G.revMode[T]=r}
export function useStreak(a){const k=a.ksq&&a.ksq[0];if(!k||a.dead||a.use||!MS.G||MS.G.over)return false;const d=KS[k];let tp=null;if(d.t){tp=ksTarget(a);if(!tp)return false}
 a.ksq.shift();const T=a.team,E=1-T,mine=T===MS.G.p.team;emit('feed',mine?((a.isP?'คุณ':a.name)+' ใช้ '+d.n):'ศัตรูเรียก '+d.n);if(!mine&&d.t)emit('alert','ระวัง · ศัตรูเรียก '+d.n);else if(a.isP)emit('alert',d.n);emit('sound','rl2',1,a.x,a.y);
 const ang=a.isP?a.ang:(tp?Math.atan2(tp.y-a.y,tp.x-a.x):a.ang),nx=-Math.sin(ang),ny=Math.cos(ang),ux=Math.cos(ang),uy=Math.sin(ang);
 switch(k){
  case 'uav':(MS.G.uavs=MS.G.uavs||[]).push({t:T,end:MS.G.t+15,nx:0,gap:5.2,n:0});a.isP&&emit('alert','UAV กำลังสแกน · เส้นสแกนกวาดมินิแมป');break;
 case 'auav':(MS.G.uavs=MS.G.uavs||[]).push({t:T,end:MS.G.t+35,nx:0,gap:4.4,n:0});a.isP&&emit('alert','Advanced UAV กำลังสแกน');break;
 case 'cuav':MS.G.jam[E]=Math.max(MS.G.jam[E],MS.G.t+25);break;
 case 'radar':a.rdr=30;break;
 case 'care':dropCrate(a.x+rnd(-110,110),a.y+rnd(-110,110),true);break;
 case 'airdrop':for(let i=0;i<3;i++){const an=i*2.09+rnd(0,1);dropCrate(a.x+Math.cos(an)*150,a.y+Math.sin(an)*150,true)}break;
 case 'cluster':strike(a,[[0,0],[90,0],[-90,0],[0,90],[0,-90]].map(o=>({x:tp.x+o[0],y:tp.y+o[1]})),1.8,.22,80,95);break;
 case 'mortar':strike(a,Array.from({length:7},()=>({x:tp.x+rnd(-150,150),y:tp.y+rnd(-150,150)})),1.4,.7,90,85);break;
 case 'airstrike':{const pts=[];for(const L of[-65,65])for(let i=0;i<6;i++){const o=-300+i*120;pts.push({x:tp.x+ux*o+nx*L,y:tp.y+uy*o+ny*L})}strike(a,pts,2.2,.13,85,110);break}
 case 'vtol':{const pts=[];for(let i=0;i<10;i++){const o=-450+i*100;pts.push({x:tp.x+ux*o,y:tp.y+uy*o})}strike(a,pts,2,.17,90,105);break}
 case 'cruise':strike(a,[{x:tp.x,y:tp.y}],1.5,0,190,230);break;
 case 'cmine':for(let i=0;i<6;i++){const an=i*1.047+rnd(0,.5),r=rnd(50,115),mx=cx(tp.x+Math.cos(an)*r,30),my=cy(tp.y+Math.sin(an)*r,30);if(!inCover(mx,my))MS.G.mines.push({x:mx,y:my,o:a,d:{r:75,dmg:120},k:'cmine',ang:0,t:2.5})}mark(tp.x,tp.y,2.5,120,T);break;
 case 'bdrone':mark(tp.x,tp.y,2.6,60,T);sched(2.6,()=>{let b=null,bd=380;for(const o of MS.G.acts){if(o.dead||o.team===T)continue;const q=hyp(o.x-tp.x,o.y-tp.y);if(q<bd){bd=q;b=o}}const x=b?b.x:tp.x,y=b?b.y:tp.y;explode(x,y,105,150,a,'ks')});break;
 case 'sentry':{const sx=cx(a.x+Math.cos(a.ang)*42,20),sy=cy(a.y+Math.sin(a.ang)*42,20);MS.G.turrets.push({x:inCover(sx,sy,6)?a.x:sx,y:inCover(sx,sy,6)?a.y:sy,team:T,hp:170,t:40,cd:0,ang:a.ang,stub:{team:T,name:'ป้อม '+a.name,isP:0,pk:[],k:0,d:0,dmg:0,hits:0,heads:0,shots:0,rage:0,hp:100,mhp:100,st:{},med:{}}});break}
 case 'sturret':{const px=a.x+Math.cos(a.ang)*50,py=a.y+Math.sin(a.ang)*50,v=Math.abs(Math.cos(a.ang))>.7;const c=v?{x:px-6,y:py-50,w:12,h:100,tmp:35}:{x:px-50,y:py-6,w:100,h:12,tmp:35};if(!inCover(px,py,2))MS.cover.push(c);break}
 case 'jugg':a.ov=120;a.ovT=40;a.jug=40;break;
 case 'emp':for(const o of MS.G.acts){if(o.dead||o.team===T)continue;o.stun=Math.max(o.stun,3.5);o.blind=Math.max(o.blind,1.2);if(o.isP)emit('screen:flash',.9)}MS.G.jam[E]=Math.max(MS.G.jam[E],MS.G.t+12);emit('sound','boom',.6);darkStart(16,'EMP! ไฟดับทั้งแมพ · กด Sonar Pulse เพื่อสแกนหาศัตรู');break;
 }return true}
/* ================= AI ================= */
export const foes=a=>MS.G.acts.filter(o=>o.team!==a.team&&!o.dead);
export function scheduleTick(dt){
 for(let i=MS.G.sched.length-1;i>=0;i--){const q=MS.G.sched[i];q.t-=dt;if(q.t<=0){MS.G.sched.splice(i,1);try{q.fn()}catch(e){}}}
 for(let i=MS.G.marks.length-1;i>=0;i--){MS.G.marks[i].t-=dt;if(MS.G.marks[i].t<=0)MS.G.marks.splice(i,1)}}
export function turretTick(dt){
 for(let i=MS.G.turrets.length-1;i>=0;i--){const t=MS.G.turrets[i];t.t-=dt;t.cd-=dt;if(t.t<=0||t.hp<=0){MS.G.turrets.splice(i,1);MS.G.fx.push({x:t.x,y:t.y,t:.3,k:'spark'});emit('sound','boom',.4,t.x,t.y);continue}
  let tg=null,bd=540;for(const o of MS.G.acts){if(o.dead||o.team===t.team||o.inv>0)continue;const d=hyp(o.x-t.x,o.y-t.y);if(d<bd&&ray(t.x,t.y,o.x,o.y,true)){bd=d;tg=o}}
  if(tg){const an=Math.atan2(tg.y-t.y,tg.x-t.x);t.ang+=clamp(angd(an,t.ang),-6*dt,6*dt);t.lit=.35;if(t.cd<=0&&Math.abs(angd(an,t.ang))<.15){t.cd=.11;const sp2=(Math.random()-.5)*.1;MS.G.bul.push({x:t.x,y:t.y,sx:t.x,sy:t.y,vx:Math.cos(t.ang+sp2)*1000,vy:Math.sin(t.ang+sp2)*1000,l:.6,dmg:11,o:t.stub,k:'sentry',rng:540,pen:0,pp:0});emit('sound','shot',.6,t.x,t.y,'smg');if(opt.light)MS.G.flashes.push({own:t.team===MS.G.p.team,x:t.x,y:t.y,t:.07,r:200})}}else t.ang+=dt*.8;t.lit=Math.max(0,(t.lit||0)-dt)}}
export function decoyTick(dt){
 if(MS.G.decoys)MS.G.decoys=MS.G.decoys.filter(d=>{d.t-=dt;d.n-=dt;if(d.n<=0){d.n=.6;MS.G.pings.push({x:d.x+rnd(-20,20),y:d.y+rnd(-20,20),r:520,t:1.6,team:d.team,m:1.6})}return d.t>0});}
export function crateTick(dt){
 const hl=MS.G.acts.some(a=>has(a,'hardline')&&!a.dead&&a.team===0)?1.4:1;MS.G.cr-=dt*hl;if(MS.G.cr<=0){MS.G.cr=rnd(16,30);if(Math.random()<.75&&MS.G.crates.length<2){let x,y,n=0;do{x=rnd(80,W-80);y=rnd(70,H-70);n++}while((inCover(x,y,22)||ENV.reserved(x,y))&&n<30);const kk=Math.random()<.5;MS.G.crates.push({x,y,t:0,ks:kk});emit('alert',kk?'กล่องสตรีคตกแล้ว':'กล่องซัพพลายตกแล้ว');emit('feed',kk?'กล่องสตรีคตกลงที่แผนที่':'กล่องซัพพลายตกลงที่แผนที่')}}MS.G.crates.forEach(c=>c.t+=dt);}
export function intelTick(dt){
 for(const a of MS.G.acts){if(a.dead||!has(a,'intel'))continue;a.intelT=(a.intelT===undefined?rnd(6,14):a.intelT)-dt;if(a.intelT<=0){a.intelT=18;MS.G.rev[a.team]=Math.max(MS.G.rev[a.team],MS.G.t+3);MS.G.revMode=MS.G.revMode||[0,0];MS.G.revMode[a.team]=5000;if(a.isP)emit('alert','ข่าวกรอง · เรดาร์กวาด')}}}
