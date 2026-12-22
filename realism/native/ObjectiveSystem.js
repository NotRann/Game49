/* Realism native simulation. ObjectiveSystem: rules of the eight modes. No page, canvas or sound access: it announces through events.js. */
import { MS } from './state.js';
import { aiBuy, roamPt, roleAssign } from './AISystem.js';
import { winkTick } from './EquipmentSystem.js';
import { attFx, buildSlots, equip, spawnPos } from './PlayerSystem.js';
import { endMatch } from './ProgressionSystem.js';
import { explode } from './ProjectileSystem.js';
import { casClear, gun } from './WeaponSystem.js';
import { envStart, evTick, loadMap, zoneReset, zoneTick } from './WorldSystem.js';
import { BUYT, CASH0, D, GGL, GP, H, MODEN, SHOP, VAR, W, cam, hyp } from './data.js';
import { emit } from './events.js';
import { K, PICK, clamp, firstWp, rnd } from './util.js';

export function ggSet(a){const cls=GGL[Math.min(a.ggi,GGL.length-1)],w=cls==='me'?firstWp('me','kn'):firstWp(cls);a.kit=Object.assign({},a.kit,{p:K(w),s:'',mods:{},att:{}});a.fx=attFx(a.kit)}
export function modeInit(){const m=MS.CFG.mode;emit('mode:chosen',m);MS.G.mode=MODEN[m]?m:'tdm';const M=MS.G.mode;MS.G.ffa=M==='ffa'||M==='gg'?1:0;MS.G.cap=480;MS.G.noScore=0;MS.G.noResp=0;MS.G.ob={};MS.G.sd=null;MS.G.tags=[];MS.G.zone=MS.CFG.col?{m:0,tgt:0,t:0,next:60,warn:0}:null;MS.G.ev=MS.CFG.ev?{next:rnd(35,55),k:null,t:0}:null;
 if(M==='dom'||M==='hp'){MS.G.lim=M==='dom'?120:90;MS.G.noScore=1;MS.G.ob={pts:MS.PTS.map((p,i)=>({x:p[0],y:p[1],n:'ABC'[i],p:0,o:-1})),cur:0,rot:40,tk:1}}
 else if(M==='kc'){MS.G.lim=25;MS.G.noScore=1}
 else if(M==='ffa'){MS.G.lim=25;MS.G.noScore=1}
 else if(M==='ls'){MS.G.lim=9999;MS.G.noScore=1;MS.G.noResp=1;MS.G.lsK=0}
 else if(M==='gg'){MS.G.lim=GGL.length;MS.G.noScore=1;MS.G.acts.forEach(a=>{a.ggi=0;ggSet(a)})}
 else if(M==='sd'){MS.G.lim=4;MS.G.cap=1500;MS.G.noScore=1;MS.G.noResp=1;MS.G.sd={r:1,att:M==='sd'?0:-1,t:M==='sd'?100:90,frz:2.5,st:'live',bomb:null,pl:0,df:0,end:0,sites:MS.SITES.map((p,i)=>({x:p[0],y:p[1],n:'AB'[i]}))}}

 else MS.G.lim=MS.CFG.n*10;
 if(MS.G.ffa)MS.G.acts.forEach((a,i)=>{a.team=i;a.ang=Math.random()*6.28})}
export function modeKill(o,a){const M=MS.G.mode;if(MS.G.sd&&a&&a!==o&&a.team!==o.team)a.kr=(a.kr||0)+1;
 if(M==='kc')MS.G.tags.push({x:o.x,y:o.y,team:o.team,t:25});
 else if(M==='gg'){if(a&&a!==o){if(a.ggi>=GGL.length-1){a.isP?MS.G.A=MS.G.lim:MS.G.B=MS.G.lim}else{a.ggi++;ggSet(a);a.slots=buildSlots(a.kit,a);a.cur=0;a.rl=0;a.cd=0;a.sw=0;if(a.isP)emit('alert','ขั้น '+(a.ggi+1)+'/'+GGL.length+' · '+gun(a).s.n)}}
  const oth=Math.max(0,...MS.G.acts.filter(x=>x!==MS.G.p).map(x=>x.ggi||0));if(MS.G.A<MS.G.lim)MS.G.A=MS.G.p.ggi||0;if(MS.G.B<MS.G.lim)MS.G.B=oth}
 else if(M==='ffa'){if(a&&a!==o){MS.G.A=MS.G.p.k;MS.G.B=Math.max(0,...MS.G.acts.filter(x=>x!==MS.G.p).map(x=>x.k))}}
 else if(M==='ls'){MS.G.A=MS.G.p.k;if(!o.isP){MS.G.lsK++;o.rt=1.4;o.lsHp=Math.min(180,MS.G.lsK*8);const cl=['ar','smg','br','lmg','sg','mk','sn'],L=D.WP.filter(x=>x[2]===PICK(cl));if(L.length)o.kit=Object.assign({},o.kit,{p:K(PICK(L)),mods:{},smods:{}});emit('feed','ศัตรูคนที่ '+(MS.G.lsK+1)+' เข้าสู่สนาม')}}
 else if(M==='sd'||M==='ls')sdCheck()}
export function ptsTick(dt){const ob=MS.G.ob;ob.tk-=dt;const hp=MS.G.mode==='hp';
 if(hp){ob.rot-=dt;if(ob.rot<=0){ob.rot=40;ob.cur=(ob.cur+1)%ob.pts.length;emit('alert','จุดร้อนย้ายไปจุด '+ob.pts[ob.cur].n)}}
 for(let i=0;i<ob.pts.length;i++){if(hp&&i!==ob.cur)continue;const pt=ob.pts[i];let n0=0,n1=0;for(const a of MS.G.acts)if(!a.dead&&hyp(a.x-pt.x,a.y-pt.y)<85)a.team?n1++:n0++;
  if(!hp){if(n0&&!n1)pt.p=Math.min(1,pt.p+dt*.2*Math.min(n0,2));else if(n1&&!n0)pt.p=Math.max(-1,pt.p-dt*.2*Math.min(n1,2));
   const no=pt.p>=.999?0:pt.p<=-.999?1:(Math.abs(pt.p)<.03?-1:pt.o);if(no!==pt.o){if(no>=0)emit('feed','จุด '+pt.n+' · '+(no?'ศัตรู':'ทีมคุณ')+'ยึดได้');pt.o=no}}
  else pt.o=n0&&!n1?0:n1&&!n0?1:-1}
 if(ob.tk<=0){ob.tk=1;const L=hp?[ob.pts[ob.cur]]:ob.pts;for(const pt of L){if(pt.o===0)MS.G.A++;else if(pt.o===1)MS.G.B++}if(MS.G.A>=MS.G.lim||MS.G.B>=MS.G.lim)endMatch()}}
export function kcTick(dt){for(let i=MS.G.tags.length-1;i>=0;i--){const t=MS.G.tags[i];t.t-=dt;if(t.t<=0){MS.G.tags.splice(i,1);continue}
 for(const a of MS.G.acts){if(a.dead||hyp(a.x-t.x,a.y-t.y)>24)continue;MS.G.tags.splice(i,1);if(a.team===t.team){emit('feed',(a.isP?'คุณ':a.name)+' ปฏิเสธป้าย')}else{a.team?MS.G.B++:MS.G.A++;emit('feed',(a.isP?'คุณ':a.name)+' ยืนยันป้าย +1');if(a.isP)emit('alert','เก็บป้าย +1')}if(MS.G.A>=MS.G.lim||MS.G.B>=MS.G.lim)endMatch();break}}}
export function sdEnd(w,msg){const S=MS.G.sd;if(!S||S.st!=='live')return;S.st='post';cashAward(w);S.end=3.2;if(w>=0){w?MS.G.B++:MS.G.A++}emit('alert',w<0?'รอบนี้เสมอ':w===MS.G.p.team?'ทีมคุณชนะรอบ':'ศัตรูชนะรอบ');emit('feed',msg);if(MS.G.A>=MS.G.lim||MS.G.B>=MS.G.lim)endMatch()}
export function sdCheck(){const S=MS.G.sd;if(!S||S.st!=='live')return;const al=[0,1].map(t=>MS.G.acts.some(a=>a.team===t&&!a.dead));
 if(MS.G.mode==='ls'){if(!al[0]&&!al[1])sdEnd(-1,'ตายทั้งสองฝ่าย');else if(!al[0])sdEnd(1,'ทีมคุณถูกกวาดล้าง');else if(!al[1])sdEnd(0,'กวาดล้างศัตรูหมด');return}
 if(!al[1-S.att])sdEnd(S.att,'ฝ่ายรับถูกกวาดล้าง');else if(!al[S.att]&&!S.bomb)sdEnd(1-S.att,'ฝ่ายบุกถูกกวาดล้าง')}
export const HGOF=a=>{const w=wOfK(a.kit.s);return w&&w[2]==='hg'?a.kit.s:K(firstWp('hg'))};
export function wOfK(k){if(!k)return null;const n=k.split('|').slice(1).join('|');return D.WP.find(w=>w[0]===n)}
export function sdKit(a){if(MS.G.mode!=='sd')return a.kit;const g=a.buy&&a.buy.gun,h=HGOF(a),hm=h===a.kit.s?(a.kit.smods||{}):{};return g?Object.assign({},a.kit,{p:g.p,s:h,mods:g.mods||{},smods:hm}):Object.assign({},a.kit,{p:h,s:'',mods:hm,smods:hm})}
export function giveSlots(a){a.slots=buildSlots(sdKit(a),a);if(MS.G.mode==='sd'&&!(a.buy&&a.buy.gun))a.slots[1]=null;a.cur=0}
export function ownGun(a){const w=wOfK(a.kit.p);return w&&GP[w[2]]?{p:a.kit.p,mods:a.kit.mods||{},cls:w[2],n:w[0],price:GP[w[2]]}:null}
export function buyGun(a,g){if(!g||(a.cash||0)<g.price)return false;const o=a.buy.gun;if(o&&o.p===g.p)return false;a.cash-=g.price;if(o)a.cash+=Math.floor(o.price*.5);a.buy.gun=g;giveSlots(a);return true}
export function buyDo(a,k){if(k[0]==='w'&&k[1]===':'){const q=k.slice(2),g=q==='own'?ownGun(a):(()=>{const w=D.WP[+q];return w&&GP[w[2]]?{p:K(w),mods:{},cls:w[2],n:w[0],price:GP[w[2]]}:null})();return buyGun(a,g)}
 const it=SHOP.find(x=>x.k===k);if(!it||(a.cash||0)<it.p||!it.ok(a))return false;a.cash-=it.p;
 if(k==='arm'){a.buy.arm=1;a.mhp+=25;a.hp+=25}else if(k==='le')a.gr.le.n++;else if(k==='ta')a.gr.ta.n++;else if(k==='ammo'){const g=a.slots[0];g.res+=g.s.mag;g.max=Math.max(g.max||0,g.res)}else if(a.med[k]!=null)a.med[k]++;return true}
export function buyStart(first){const S=MS.G.sd;if(!S||MS.G.mode!=='sd')return;MS.G.acts.forEach(a=>{a.buy=a.buy||{};if(first)a.cash=CASH0});
 for(const a of MS.G.acts)if(!a.isP)aiBuy(a);
 emit('buy:changed');S.frz=BUYT;S.buy=1;emit('buy:changed');emit('alert','ช่วงซื้อของ · '+BUYT+' วินาที')}
export function buyTick(){const S=MS.G.sd;emit('buy:time',S.frz);if(S.frz<=0){S.buy=0;emit('buy:closed');emit('alert','เริ่มรอบ!')}}
export function cashAward(w){if(MS.G.mode!=='sd')return;for(const a of MS.G.acts){a.cash=Math.min(9000,(a.cash||0)+(w<0?1900:a.team===w?3000:1900)+(a.kr||0)*300);a.kr=0}}
export function sdNext(){if(MS.G.over)return;const S=MS.G.sd;S.r++;S.att=MS.G.mode==='sd'?(S.r%2?0:1):-1;S.t=MS.G.mode==='sd'?100:90;S.frz=2.5;S.st='live';S.bomb=null;S.pl=0;S.df=0;zoneReset();
 loadMap(MS.CFG.map);S.sites=MS.SITES.map((p,i)=>({x:p[0],y:p[1],n:'AB'[i]}));emit('map:repaint');casClear();
 for(const k of ['bul','gren','mines','smoke','fire','fx','crates','drops','turrets','sched','marks','prints','blood','flashes','pings'])MS.G[k].length=0;envStart();
 MS.G.acts.forEach(a=>{if(a.dead)a.buy={};equip(a);spawnPos(a);a.inv=1});roleAssign();buyStart(0);const p=MS.G.p;cam.x=clamp(p.x-MS.VW/2,0,W-MS.VW);cam.y=clamp(p.y-MS.VH/2,0,H-MS.VH);MS.G.mmCache=null;emit('alert','รอบที่ '+S.r+(MS.G.mode==='sd'?(S.att===p.team?' · คุณเป็นฝ่ายบุก':' · คุณเป็นฝ่ายรับ'):''));if(VAR.txt)emit('feed','แผนที่สุ่ม · '+VAR.txt)}
export function sdTick(dt){const S=MS.G.sd;if(!S)return;if(S.frz>0){S.frz-=dt;if(S.buy)buyTick();return}
 if(S.st==='post'){S.end-=dt;if(S.end<=0)sdNext();return}
 S.t-=dt;
 if(MS.G.mode==='sd'){const b=S.bomb;
  if(!b){let who=null,site=null;for(const s of S.sites){for(const a of MS.G.acts)if(!a.dead&&a.team===S.att&&hyp(a.x-s.x,a.y-s.y)<60){who=a;site=s;break}if(who)break}
   if(who){S.pl=Math.min(4,S.pl+dt);if(S.pl>=4){S.bomb={x:site.x,y:site.y,t:35,site:site.n};S.pt=MS.G.t;S.pl=0;S.t=Math.max(S.t,0);emit('alert','วางระเบิดที่จุด '+site.n);emit('feed','ระเบิดถูกวางที่จุด '+site.n);emit('sound','click',1)}}else S.pl=Math.max(0,S.pl-dt*2)}
  else{b.t-=dt;let df=0;for(const a of MS.G.acts)if(!a.dead&&a.team!==S.att&&hyp(a.x-b.x,a.y-b.y)<50){df=1;break}
   if(df){S.df=Math.min(6,S.df+dt);if(S.df>=6)sdEnd(1-S.att,'ถอดระเบิดสำเร็จ')}else S.df=Math.max(0,S.df-dt*1.5);
   if(b.t<=0&&S.st==='live'){const own=MS.G.acts.find(a=>a.team===S.att)||MS.G.p;sdEnd(S.att,'ระเบิดทำงาน');explode(b.x,b.y,260,170,own,'ks')}}}
 if(S.t<=0&&S.st==='live'&&!(MS.G.mode==='sd'&&S.bomb)){if(MS.G.mode==='sd')sdEnd(1-S.att,'หมดเวลา');else{const c=[0,1].map(t=>MS.G.acts.filter(a=>a.team===t&&!a.dead).length);sdEnd(c[0]>c[1]?0:c[1]>c[0]?1:-1,'หมดเวลา')}}}
export function objTick(dt){winkTick(dt);zoneTick(dt);evTick(dt);const M=MS.G.mode;if(M==='dom'||M==='hp')ptsTick(dt);else if(M==='kc')kcTick(dt);else if(MS.G.sd)sdTick(dt)}
export function objGoal(a){const M=MS.G.mode,j=a.idx*2.1+(a.team?1.3:0);
 if(M==='dom'){let b=null,bd=1e9;MS.G.ob.pts.forEach((pt,i)=>{const d=hyp(pt.x-a.x,pt.y-a.y)+(pt.o===a.team?320:0)+(((a.idx+(a.team?1:0))%3===i)?-220:0);if(d<bd){bd=d;b=pt}});return b?{x:b.x+Math.cos(j)*45,y:b.y+Math.sin(j)*45}:null}
 if(M==='hp'){const pt=MS.G.ob.pts[MS.G.ob.cur];return{x:pt.x+Math.cos(j)*45,y:pt.y+Math.sin(j)*45}}
 if(M==='kc'){let b=null,bd=1e9;for(const t of MS.G.tags){const d=hyp(t.x-a.x,t.y-a.y);if(d<bd){bd=d;b=t}}return b&&bd<800?b:null}
 if(M==='sd'&&MS.G.sd){const S=MS.G.sd;if(S.frz>0)return null;const att=a.team===S.att,hasR=a.role!=null,si=hasR?a.rsite%S.sites.length:(a.idx+(a.team?1:0))%S.sites.length;
  if(a.role==='roam'){if(S.bomb){if(att){const an=j*1.7;return{x:S.bomb.x+Math.cos(an)*185,y:S.bomb.y+Math.sin(an)*185}}if(MS.G.t-(S.pt||0)>3+a.idx*1.3)return{x:S.bomb.x,y:S.bomb.y}}return roamPt(a,att&&!S.bomb)}
  if(att){if(!S.bomb){const s=S.sites[si];return{x:s.x+Math.cos(j)*18,y:s.y+Math.sin(j)*18}}return{x:S.bomb.x+Math.cos(j)*95,y:S.bomb.y+Math.sin(j)*95}}
  if(S.bomb)return{x:S.bomb.x,y:S.bomb.y};const s=S.sites[hasR?si:a.idx%S.sites.length];return{x:s.x+Math.cos(j)*100,y:s.y+Math.sin(j)*100}}
 return null}
