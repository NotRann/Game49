/* REALISM: BREACH — engine (no DOM). Real-time-with-pause room clearing. window.BX
   Squad attributes are DERIVED from existing character data (stats/class/category); nothing is stored in the roster. */
(function(){'use strict';
const D=window.BXD,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ATT=[['disc','วินัย'],['aware','รับรู้'],['comp','นิ่ง'],['comm','สื่อสาร'],['judg','ตัดสิน'],['med','แพทย์'],['team','ทีม']];
function attrs(p){const s=(p.s||[]).map(x=>+x||3);while(s.length<5)s.push(3);const[ac,mu,mi,so,wk]=s;let c='';try{c=brClassOf(p)}catch(e){}let lr='';try{lr=window.LK?LK.of(p).main:''}catch(e){}
 const b=(k,m)=>(c===k?m:0),q=v=>Math.round(cl(v,1,5)*2)/2;
 return{disc:q(.6*mi+.4*ac),aware:q(.5*ac+.3*wk+.2*so+b('mark',.7)+b('trap',.5)+b('ctrl',.4)),comp:q(.5*mi+.3*mu+.2*wk+b('front',.5)),comm:q(.6*so+.4*ac+b('sup',.4)+b('summ',.2)),judg:q(.5*ac+.3*mi+.2*so),med:q(.4*ac+.2*so+.2*wk+b('sup',1)+b('summ',.2)+(p.cat==='จ'?.8:0)),team:q(.5*so+.3*mi+.2*ac+(['heal','buff','guard'].includes(lr)?.4:0))}}
/* ---------- generation ---------- */
function adj(a,b){if((a.fl||0)!==(b.fl||0))return false;const ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);return(ox===0&&oy>=1)||(oy===0&&ox>=1)}
const dk=(a,b)=>a<b?a+'|'+b:b+'|'+a;
function mk(mode,seed,team,gear){const R=rng(seed),pick=a=>a[R()*a.length|0],M0=D.MODES[mode];
 const tk=pick(Object.keys(D.TEMPLATES)),T=D.TEMPLATES[tk],rooms={},order=[];
 T.rooms.forEach(r=>{const vs=D.RTV[r.t],o=Object.assign({},r,{nm:vs&&r.t!=='entry'?vs[R()*vs.length|0]:D.RT[r.t].n,mods:[],vis:0,tk:0,sec:0,cmp:0,ri:null});[['dark',.22],['loud',.18],['clutter',.2],['alarm',.1]].forEach(([m,p])=>{if(R()<p&&!T.entries.includes(r.id)&&(m!=='alarm'||mode!=='bomb'))o.mods.push(m)});rooms[r.id]=o;order.push(r.id)});
 const doors=T.doors.map(([a,b,sx])=>{if(!sx&&!adj(rooms[a],rooms[b]))throw new Error('door not adjacent '+a+b);const x=R();if(sx)return{a,b,s:'open',stair:1};return{a,b,s:x<.45?'open':x<.82?'closed':x<.94?'locked':'blocked'}});
 const dm={};doors.forEach(d=>dm[dk(d.a,d.b)]=d);
 doors.forEach(d=>{if(T.entries.includes(d.a)||T.entries.includes(d.b))if(d.s==='blocked'||d.s==='locked')d.s='closed'});
 /* validator: every room reachable without blocked doors */
 const reach=()=>{const seen=new Set([T.entries[0]]),q=[T.entries[0]];while(q.length){const c=q.shift();doors.forEach(d=>{if(d.s==='blocked')return;const o=d.a===c?d.b:d.b===c?d.a:null;if(o&&!seen.has(o)){seen.add(o);q.push(o)}})}return seen};
 for(let g=0;g<20;g++){const s=reach();if(s.size===order.length)break;const d=doors.find(d=>d.s==='blocked'&&(s.has(d.a)!==s.has(d.b)));if(d)d.s='closed'}
 if(reach().size!==order.length)doors.forEach(d=>{if(d.s==='blocked')d.s='closed'});
 const names=D.FN.slice().sort(()=>R()-.5),looks=D.LOOK.slice().sort(()=>R()-.5);let nid=0;
 const free=()=>order.filter(i=>!T.entries.includes(i)&&!['stairs','landing'].includes(rooms[i].t));const used=new Set();
 const place=(avoid)=>{const f=free().filter(i=>!used.has(i)&&!(avoid||[]).includes(i));const r=f.length?pick(f):pick(free());return r};
 const npc=[],mkN=(k,o)=>{const n=Object.assign({id:nid++,k,nm:names[nid%names.length],room:place(),mood:'hide',armed:false,hostile:false,aim:false,look:looks[nid%looks.length],tgt:0,injured:false,st:'in',hurt:0,pl:k==='hos'?'civ':k,esc:null,persona:'cooperate',mv:null},o||{});npc.push(n);return n};
 const ev=[],mkE=(room,o)=>{const e=Object.assign({id:ev.length,nm:pick(D.EV),room,got:0,gone:0,key:1},o||{});ev.push(e);return e};
 const per=['surrender','cooperate','hide','flee','refuse','unpredictable'];const civN=2+(R()*2|0);
 let dev=null,hosR=null,tgt=null,injured=null;
 if(mode==='hostage'){const rr=place(),h=mkN('hos',{room:rr,mood:'scared',nm:names[0]});used.add(rr);hosR=rr;const cp=1+(R()<.5?1:0);for(let i=0;i<cp;i++)mkN('sus',{room:rr,armed:true,hostile:true,mood:'guard',persona:'hostile'});mkN('sus',{room:place([rr]),persona:pick(['surrender','hide','cooperate']),look:'ผู้อาศัย',decoy:1});mkE(rr,{nm:'อาวุธที่ยึดได้',key:0})}
 else if(mode==='bomb'){const rr=place();used.add(rr);dev={room:rr,armed:1,t:D.MODES.bomb.lim,fails:0,done:0,prog:0};mkN('sus',{room:place([rr]),persona:pick(['cooperate','hide','unpredictable','flee']),look:looks[0],tgt:0});}
 else if(mode==='arrest'){const rr=place();used.add(rr);tgt=mkN('sus',{room:rr,tgt:1,persona:pick(['flee','hide','refuse','surrender','unpredictable']),armed:R()<.25,look:looks[0]});const nn=1+(R()*2|0);for(let i=0;i<nn;i++)mkN('sus',{persona:pick(['cooperate','hide','surrender']),look:looks[i+1],room:R()<.5?rr:place()});}
 else if(mode==='evid'){for(let i=0;i<4;i++){const r=place();mkE(r,{});}const su=1+(R()*2|0);for(let i=0;i<su;i++)mkN('sus',{persona:pick(['cooperate','hide','surrender','refuse']),look:looks[i]});}
 else{injured=mkN('civ',{mood:'help',injured:true,room:place()});used.add(injured.room);if(R()<.6)mkN('sus',{persona:'unpredictable',look:'ผู้อาศัย',armed:false,decoy:1});}
 for(let i=0;i<civN;i++)mkN('civ',{mood:'hide'});
 /* intel with reliability: A≈95% B≈75% C≈50% accurate */
 const intel=[],say=(txt,room,trueRoom)=>{const rel=pick(['A','B','B','C']),ok=R()<{A:.95,B:.75,C:.5}[rel],w=ok?trueRoom:pick(order.filter(i=>i!==trueRoom));intel.push({rel,ok,room:w,txt:txt(rooms[w].nm)})};
 if(mode==='hostage')say(n=>`มีผู้ก่อเหตุและตัวประกันอยู่ที่ ${n}`,0,hosR);
 if(mode==='bomb')say(n=>`ผู้แจ้งเห็นกล่องต้องสงสัยใน ${n}`,0,dev.room);
 if(mode==='arrest')say(n=>`เป้าหมายถูกเห็นล่าสุดใน ${n} · ลักษณะ: ${tgt.look}`,0,tgt.room);
 if(mode==='evid')say(n=>`มีรายงานว่าเอกสารสำคัญอยู่ใน ${n}`,0,ev[0].room);
 if(mode==='welfare')say(n=>`เพื่อนบ้านได้ยินเสียงร้องขอความช่วยเหลือใน ${n}`,0,injured.room);
 const cv=npc.find(n=>n.k==='civ'&&!n.injured);if(cv)say(n=>`ผู้อาศัยบางส่วนซ่อนตัวอยู่ใกล้ ${n}`,0,cv.room);
 if(!intel.some(i=>i.ok)){intel[0].ok=1;intel[0].rel='B'}
 const dgt=pick(['อาคารสั้นเงียบ มีเสียงดังเป็นระยะ','ไฟบางห้องดับ','มีสัญญาณเตือนบางจุด']);intel.push({rel:'C',ok:1,room:null,txt:dgt});
 const mem=team.map((p,i)=>({gear:Object.assign({nvg:0,fl:0,lz:0},gear&&gear[i]||{}),i,p,name:window.RLMID?RLMID.of(p).call:'SOLDIER '+(i+1),att:attrs(p),at:T.entries[0],hp:100,stress:0,act:null,pend:[],esc:[],out:0,down:0,hold:null,dev:0,low:0,mis:0}));
 const M={mode,seed,tk,T,rooms,order,doors,dm,npc,ev,dev,mem,intel,t:0,lim:M0.lim,alert:0,tension:0,paused:true,over:null,dil:null,log:[],R,st:{civHarm:0,civDead:0,force:0,excess:0,wrong:0,lowq:0,dev:0,mis:0,fails:0,escaped:0,evGone:0,hosHarm:0,fast:0},rep:[],tgtId:tgt?tgt.id:-1,hosR};
 M.entries=T.entries;rooms[T.entries[0]].vis=1;rooms[T.entries[0]].tk=2;rooms[T.entries[1]].vis=0;
 log(M,'เริ่มภารกิจ · '+D.MODES[mode].n,'info');return M}
function log(M,txt,k){M.log.unshift({t:M.t,txt,k:k||'info'});if(M.log.length>60)M.log.length=60}
/* ---------- graph ---------- */
function nbrs(M,id,all){const o=[];M.doors.forEach(d=>{if(!all&&d.s==='blocked')return;if(d.a===id)o.push(d.b);else if(d.b===id)o.push(d.a)});return o}
function path(M,a,b,visOnly){const prev={[a]:null},q=[a];while(q.length){const c=q.shift();if(c===b)break;nbrs(M,c).forEach(n=>{if(n in prev)return;if(visOnly&&!M.rooms[n].vis&&n!==b)return;prev[n]=c;q.push(n)})}if(!(b in prev))return null;const p=[];for(let c=b;c!==null;c=prev[c])p.unshift(c);return p}
const door=(M,a,b)=>M.dm[dk(a,b)];
/* ---------- noise / alert ---------- */
function noise(M,room,lv){const r=M.rooms[room];if(r.mods.includes('loud'))lv=Math.max(0,lv-1);if(r.mods.includes('alarm')&&lv>=2&&!r._al){r._al=1;M.alert+=6;log(M,'🚨 สัญญาณเตือนใน '+r.nm+' ดัง!','bad')}M.alert=Math.min(20,M.alert+lv*2)}
/* ---------- perception ---------- */
const dk2=(m,v)=>m.gear&&m.gear.nvg?0:m.gear&&m.gear.fl?v/2:v;
function label(M,m,n){let e=cl(.32-.07*m.att.judg,0,.3)+(M.rooms[n.room].mods.includes('dark')?dk2(m,.1):0);if(n.k==='hos')return'hos';const l=M.R()<e?(n.k==='civ'?'sus':'civ'):n.k;if(l!==n.k)M.st.mis++;return l}
function peek(M,m,id,exact){const r=M.rooms[id],acc=exact?1:cl(.4+.1*m.att.aware-(r.mods.includes('dark')?dk2(m,.12):(m.gear&&m.gear.nvg?.04:0))-(r.mods.includes('loud')?.08:0),.2,.97),j=c=>M.R()<acc?c:Math.max(0,c+(M.R()<.5?-1:1));
 const here=M.npc.filter(n=>n.room===id&&n.st==='in');return{id,civ:j(here.filter(n=>n.k==='civ').length),sus:j(here.filter(n=>n.k==='sus'&&!n.decoy||n.k==='sus').length),hos:here.some(n=>n.k==='hos')&&M.R()<acc?1:0,armed:here.some(n=>n.armed&&n.st==='in')&&M.R()<acc,ev:j(M.ev.filter(e=>e.room===id&&!e.got&&!e.gone).length),dev:!!(M.dev&&M.dev.room===id&&!M.dev.done)&&M.R()<(exact?1:acc),acc:exact?2:1}}
/* ---------- orders ---------- */
const DUR={inspect:3,enter_quiet:4,enter_fast:1.8,secure:4,restrain:4,collect:4,report:1.5};
function can(M,m,type,arg){if(M.over)return{ok:0,r:'จบภารกิจแล้ว'};if(M.dil)return{ok:0,r:'ต้องตัดสินใจสถานการณ์ก่อน'};if(m.out)return{ok:0,r:'ออกจากอาคารแล้ว'};if(m.down)return{ok:0,r:'บาดเจ็บ ปฏิบัติการไม่ได้'};const R=M.rooms[m.at],ns=nbrs(M,m.at);
 if(type==='cancel')return{ok:1};
 if(type==='move'){const p=path(M,m.at,arg,1);if(!p)return{ok:0,r:'ยังไม่มีเส้นทางที่เคลียร์แล้ว'};if(!M.rooms[arg].vis)return{ok:0,r:'ห้องยังไม่เคยเข้า ใช้ ENTER'};return{ok:1}}
 if(type==='inspect'){if(!ns.includes(arg))return{ok:0,r:'ต้องอยู่ติดประตู'};return{ok:1}}
 if(type==='enter'){if(!ns.includes(arg.to))return{ok:0,r:'ต้องอยู่ติดห้องนั้น'};return{ok:1}}
 if(type==='hold'){if(arg&&!ns.includes(arg))return{ok:0,r:'ต้องเลือกประตูของห้องนี้'};return{ok:1}}
 if(type==='secure'){if(R.sec)return{ok:0,r:'ห้องนี้ปลอดภัยแล้ว'};if(M.npc.some(n=>n.room===m.at&&n.st==='in'&&(n.hostile&&!['restrained','down'].includes(n.mood))))return{ok:0,r:'ยังมีภัยคุกคามในห้อง'};return{ok:1}}
 if(type==='rescue'){const n=M.npc[arg];if(!n||n.room!==m.at||n.st!=='in'||n.esc!=null||!['civ','hos'].includes(n.k))return{ok:0,r:'ไม่มีผู้ที่ช่วยได้ในห้องนี้'};if(M.npc.some(o=>o.room===m.at&&o.hostile&&o.st==='in'&&!['restrained','down'].includes(o.mood)))return{ok:0,r:'ผู้ก่อเหตุยังคุมสถานการณ์อยู่'};return{ok:1}}
 if(type==='restrain'){const n=M.npc[arg];if(!n||n.room!==m.at||n.st!=='in'||n.k!=='sus')return{ok:0,r:'ไม่มีผู้ต้องสงสัยในห้อง'};if(n.mood==='restrained')return{ok:0,r:'ควบคุมตัวแล้ว'};return{ok:1}}
 if(type==='collect'){const e=M.ev[arg];if(!e||e.room!==m.at||e.got||e.gone)return{ok:0,r:'ไม่มีหลักฐานให้เก็บ'};if(M.npc.some(o=>o.room===m.at&&o.hostile&&o.st==='in'&&!['restrained','down'].includes(o.mood)))return{ok:0,r:'ยังมีภัยคุกคาม'};return{ok:1}}
 if(type==='defuse'){if(!M.dev||M.dev.room!==m.at||M.dev.done)return{ok:0,r:'ไม่มีวัตถุที่ต้องปลดในห้อง'};return{ok:1}}
 if(type==='report'){return m.pend.length?{ok:1}:{ok:0,r:'ไม่มีข้อมูลใหม่'}}
 if(type==='extract'){if(!M.entries.includes(m.at))return{ok:0,r:'ต้องอยู่ที่ทางเข้า/ทางออก'};return{ok:1}}
 return{ok:0,r:'คำสั่งไม่ถูกต้อง'}}
function order(M,mi,type,arg){const m=M.mem[mi],c=can(M,m,type,arg);if(!c.ok)return c;
 if(type==='cancel'){m.act=null;return c}
 let a={type,arg,rem:0,tot:0};
 if(type==='inspect'){const d=door(M,m.at,arg);a.rem=DUR.inspect+(d.s==='closed'?1:0)}
 else if(type==='enter'){let meth=arg.method||'quiet';if(meth==='quiet'&&m.att.disc<2.5&&M.R()<.22*(3-m.att.disc)){meth='fast';m.dev++;M.st.dev++;log(M,`⚠ ${m.name} ใจร้อน เข้าเร็วเองโดยไม่รอคำสั่ง`,'warn')}a.arg={to:arg.to,method:meth};const d=door(M,m.at,arg.to);a.rem=(meth==='fast'?DUR.enter_fast:DUR.enter_quiet)+(d.s==='locked'?3:0)+(d.s==='closed'?.6:0)+(d.stair?2:0)+(M.rooms[arg.to].mods.includes('clutter')?1.2:0);a.breach=d.s==='locked'}
 else if(type==='move'){a.path=path(M,m.at,arg,1).slice(1);a.rem=0;a.hop=0}
 else if(type==='hold'){a.rem=1e9}
 else if(type==='secure'){a.rem=DUR.secure}
 else if(type==='rescue'){const n=M.npc[arg];a.rem=(5*(n.mood==='panic'?1.6:1)*(n.injured?1+(5-m.att.med)*.15:1))/(1+m.att.comm*.05)}
 else if(type==='restrain'){a.rem=DUR.restrain}
 else if(type==='collect'){a.rem=DUR.collect}
 else if(type==='defuse'){a.rem=26-(m.att.comp+m.att.judg)*1.6;a.n=0}
 else if(type==='report'){a.rem=DUR.report}
 else if(type==='extract'){a.rem=1.5}
 a.tot=a.rem;m.act=a;return{ok:1}}
/* ---------- resolution ---------- */
function flush(M,m,instant){const keep=[];m.pend.forEach(p=>{if(instant||p.ready<=M.t){let info=p.info;if(m.att.comm<2.5&&!instant&&M.R()<.25){info=Object.assign({},info,{civ:0,ev:0,lowq:1});m.low++;M.st.lowq++;log(M,`📻 ${m.name} รายงานไม่ครบ`,'warn')}const r=M.rooms[info.id];if(!r.ri||info.acc>=r.ri.acc)r.ri=info;r.tk=Math.max(r.tk,info.acc>=2?2:1);log(M,`📻 ${m.name}: ${r.nm} — พลเรือน ${info.civ} · ผู้ต้องสงสัย ${info.sus}${info.armed?' · มีอาวุธ':''}${info.hos?' · ตัวประกัน':''}${info.dev?' · พบวัตถุต้องสงสัย':''}${info.ev?' · หลักฐาน '+info.ev:''}`,'info')}else keep.push(p)});m.pend=keep}
function stairEv(M,m,a,b){const x=M.rooms[a],y=M.rooms[b];if((x.fl||0)!==(y.fl||0)){M.stairEv={n:(M.stairEv?M.stairEv.n:0)+1,mi:m.i,up:(y.fl||0)>(x.fl||0),to:y.fl||0,t:M.t};noise(M,b,1)}}
function arrive(M,m,id,method,breach){const r=M.rooms[id];stairEv(M,m,m.at,id);m.at=id;r.vis=1;noise(M,id,(method==='fast'?3:1)+(breach?2:0));if(method==='fast'||breach)M.st.fast++;const here=M.npc.filter(n=>n.room===id&&n.st==='in');
 m.pend.push({info:peek(M,m,id,1),ready:M.t+(6-m.att.comm)*1.6+1.5});if(method==='fast')m.stress=Math.min(100,m.stress+4);
 let dil=null;
 const quietOk=method==='quiet'&&M.R()<.5+.08*m.att.comp-(m.gear.fl?.1:0);
 here.forEach(n=>{n.pl=n.k==='hos'?'hos':label(M,m,n);const noisy=method==='fast'||breach;
  if(n.k==='civ'){if(n.injured){n.mood='help'}else n.mood=noisy&&M.R()<.55?'panic':M.R()<.45+.07*m.att.comm?'cooperate':'hide'}
  else if(n.k==='hos'){n.mood=noisy?'panic':'scared'}
  else{if(n.hostile){if(quietOk){n.mood='surprised'}else{n.mood='aim';n.aim=true}M.tension=Math.min(100,M.tension+(n.aim?8:0));dil=dil||n}
   else{const p=n.persona==='unpredictable'?['surrender','hide','flee','refuse'][M.R()*4|0]:n.persona;n.mood={surrender:'surrender',cooperate:'cooperate',hide:'hide',flee:'flee',refuse:'refuse'}[p]||'hide';if(n.mood==='refuse'||(n.armed&&M.R()<.5)){if(n.armed)n.aim=n.mood==='refuse'&&M.R()<.6;dil=dil||n}}}
  if(n.pl==='sus'&&n.k==='civ'&&(n.mood==='panic'||n.mood==='hide')&&!dil)dil=n});
 if(M.rooms[id].mods.includes('dark'))m.stress=Math.min(100,m.stress+dk2(m,3));
 if(dil&&dil.k!=='hos')openDil(M,m,dil,0)}
function J(n){if(n.k==='civ'||n.k==='hos')return 0;if(n.hostile&&n.aim)return 4;if(n.armed&&n.aim)return 4;if(n.armed)return 3;if(['refuse','aim'].includes(n.mood))return 2;return 1}
function openDil(M,m,n,round){if(m.stress>70&&m.att.disc<2.5&&n.armed&&M.R()<.35){m.dev++;M.st.dev++;log(M,`⚠ ${m.name} ฝ่าฝืนคำสั่ง ใช้กำลังเอง`,'bad');return resolveDil(M,m,n,3,round)}
 M.dil={mi:m.i,npc:n.id,round};M.paused=true}
function chance(m,n,L){const a=m.att,g=m.gear||{},gb=(L===1?(g.fl?.05:0)+(g.lz?.06:0):L>=3?(g.lz?.07:0):0);return cl(gb+L===1?.3+.08*a.comm+.05*a.comp+(n.mood==='refuse'?-.1:.1)-(n.hostile?.25:0)-(n.armed&&n.aim?.3:0):L===2?.45+.07*a.comp+.04*a.team-(n.armed?.3:0):L===3?.62+.05*a.comp-(n.aim?.1:0):.88,.08,.95)}
function resolveDil(M,m,n,L,round){const ok=M.R()<chance(m,n,L),j=J(n),ex=Math.max(0,L-j);M.st.force=Math.max(M.st.force,L);
 if(L>1){M.st.excess+=ex;if(ex>0&&n.k!=='sus'&&(n.k==='civ'||n.k==='hos')){M.st.civHarm++;n.hurt=1;log(M,`⛔ ${m.name} ใช้กำลังกับพลเรือน`,'bad')}else if(ex>0){n.hurt=Math.max(n.hurt,1);log(M,`⚠ ใช้กำลังเกินเหตุกับ ${n.nm}`,'bad')}}
 if(L===4&&j<4){M.st.wrong++;n.st='dead';n.hurt=3;log(M,`⛔ ใช้กำลังร้ายแรงโดยไม่มีเหตุจำเป็น`,'bad')}
 else if(ok){n.mood='restrained';n.aim=false;if(L===4){n.mood='down';n.hurt=Math.max(n.hurt,2)}log(M,`✓ ${m.name} ควบคุม ${n.nm} ได้ (${['','เตือน','จับล็อก','ไม่ถึงชีวิต','ร้ายแรง'][L]})`,'good')}
 else{m.hp-=n.armed?18+M.R()*14:6;m.stress=Math.min(100,m.stress+12);M.st.fails++;if(n.armed&&n.hostile)n.aim=true;log(M,`✗ ${m.name} ควบคุมไม่สำเร็จ${n.armed?' · ถูกทำร้าย':''}`,'warn');if(m.hp<=0){m.hp=0;m.down=1;m.act=null;log(M,`🩹 ${m.name} บาดเจ็บ ออกปฏิบัติการไม่ได้`,'bad')}else if(round<2)return openDil(M,m,n,round+1)}
 M.dil=null;M.paused=false}
function dilChoose(M,L){if(!M.dil)return;const m=M.mem[M.dil.mi],n=M.npc[M.dil.npc];
 if(L==='verify'){M.t+=0;m.stress=Math.min(100,m.stress+2);M.tension=Math.min(100,M.tension+3);n.pl=n.k;n.verified=1;log(M,`🔍 ตรวจสอบ: ${n.nm} คือ ${n.k==='civ'?'พลเรือน':n.k==='hos'?'ตัวประกัน':'ผู้ต้องสงสัย'}`,'info');if(n.k!=='sus'){n.mood=n.k==='civ'?'cooperate':'scared';M.dil=null;M.paused=false;return}if(n.hostile&&n.armed&&M.R()<.15){n.aim=true}M.dil.v=1;return}
 resolveDil(M,m,n,L,M.dil.round)}
function dilOpts(M){if(!M.dil)return[];const m=M.mem[M.dil.mi],n=M.npc[M.dil.npc],armedAim=n.armed&&n.aim;return[{L:1,t:'ประกาศเตือน / สั่งการด้วยเสียง',p:chance(m,n,1),ok:1},{L:2,t:'เข้าควบคุมตัว (ล็อก)',p:chance(m,n,2),ok:1},{L:3,t:'อาวุธไม่ถึงชีวิต',p:chance(m,n,3),ok:1},{L:4,t:'กำลังร้ายแรง',p:chance(m,n,4),ok:armedAim,r:armedAim?'':'ต้องมีภัยคุกคามต่อชีวิตทันที (ถืออาวุธและเล็งอยู่)'},{L:'verify',t:'ตรวจสอบก่อน (ใช้เวลา เสี่ยงเสียงดัง)',p:null,ok:!n.verified,r:'ตรวจสอบแล้ว'}]}
/* ---------- tick ---------- */
function finishAct(M,m){const a=m.act;if(!a)return;const t=a.type;
 if(t==='inspect'){const info=peek(M,m,a.arg,0);const d=door(M,m.at,a.arg);if(d.s==='locked')info.acc=1;m.pend.push({info,ready:M.t+(6-m.att.comm)*1.2+1});m.act=null;m.stress=Math.max(0,m.stress-1)}
 else if(t==='enter'){m.act=null;arrive(M,m,a.arg.to,a.arg.method,a.breach)}
 else if(t==='secure'){M.rooms[m.at].sec=1;log(M,`✔ ${m.name} ยืนยัน ${M.rooms[m.at].nm} ปลอดภัย`,'good');m.act=null}
 else if(t==='rescue'){const n=M.npc[a.arg];n.esc=m.i;m.esc.push(n.id);n.mood='escorted';log(M,`🫂 ${m.name} พา ${n.nm} ออก`,'good');m.act=null}
 else if(t==='restrain'){const n=M.npc[a.arg];if(['surrender','cooperate'].includes(n.mood)||n.mood==='restrained'||(n.mood==='hide'&&M.R()<.75)){n.mood='restrained';log(M,`✓ ${m.name} ควบคุมตัว ${n.nm}${n.tgt?' (เป้าหมาย)':''}`,'good');m.act=null}else{m.act=null;n.mood='refuse';openDil(M,m,n,0)}}
 else if(t==='collect'){const e=M.ev[a.arg];e.got=1;log(M,`🗂 ${m.name} เก็บ ${e.nm}`,'good');m.act=null}
 else if(t==='defuse'){a.n=(a.n||0)+1;const p=cl(.2-.04*(m.att.comp+m.att.judg)/2+.02,.03,.22);if(M.R()<p){M.dev.fails++;M.dev.t-=45;log(M,`✗ ปลดผิดจังหวะ! เวลาลดลง 45 วิ`,'bad');if(M.dev.fails>=2){M.dev.t=0}else{a.rem=Math.max(8,a.tot*(.6))}}else if(a.n>=3){M.dev.done=1;log(M,`✔ ${m.name} ปลดชนวนสำเร็จ`,'good');m.act=null}else a.rem=a.tot/3}
 else if(t==='report'){flush(M,m,1);m.act=null}
 else if(t==='extract'){m.out=1;m.act=null;M.npc.forEach(n=>{if(n.esc===m.i){n.st='saved';n.room=null;log(M,`✅ ${n.nm} ปลอดภัย`,'good')}});log(M,`🚪 ${m.name} ออกจากอาคาร`,'info')}}
function step(M,dt){if(M.over||M.paused||M.dil)return;M.t+=dt;M.alert=Math.max(0,M.alert-.12*dt);if(M.dev&&!M.dev.done)M.dev.t-=dt;
 M.mem.forEach(m=>{if(m.out||m.down)return;if(m.pend.length)flush(M,m,0);
  m.stress=cl(m.stress+(m.act&&m.act.type==='hold'?-.3:M.alert>6?.05:-.04)*dt*10,0,100);
  const a=m.act;if(!a)return;if(a.type==='hold'){m.hold=a.arg;return}
  if(a.type==='move'){a.rem-=dt;if(a.rem<=0){const nx=a.path[a.hop];if(nx){const d=door(M,m.at,nx),t=2.4+(d.stair?2.5:0)+(d.s==='closed'?.8:0)+(M.rooms[nx].mods.includes('clutter')?1:0);if(!a._w){a._w=1;a.rem=t;return}a._w=0;stairEv(M,m,m.at,nx);m.at=nx;M.rooms[nx].vis=1;a.hop++;if(a.hop>=a.path.length){m.act=null;m.esc.forEach(i=>{M.npc[i].room=nx})}}}return}
  const tm=M.mem.filter(o=>o!==m&&!o.out&&!o.down&&o.at===m.at&&o.act).length;a.rem-=dt*(1+Math.min(.3,tm*.06*m.att.team/3));if(m.stress>85&&M.R()<dt*.05){a.rem+=2;log(M,`😰 ${m.name} ลังเล`,'warn')}
  if(a.rem<=0){finishAct(M,m)}});
 /* escorts follow */ M.mem.forEach(m=>{m.esc.forEach(i=>{const n=M.npc[i];if(n.st==='in')n.room=m.at})});
 /* NPC life */
 M.npc.forEach(n=>{if(n.st!=='in'||n.esc!=null||n.mood==='restrained'||n.mood==='down')return;
  if(n.mv){n.mv.rem-=dt;if(n.mv.rem<=0){const prev=n.room;n.room=n.mv.to;n.mv=null;if(M.entries.includes(n.room)&&n.k==='sus'){const blocked=M.mem.some(m=>!m.out&&!m.down&&(m.at===n.room||(m.act&&m.act.type==='hold'&&m.hold===prev&&m.at===n.room)));if(blocked){n.mood='refuse';n.aim=false;log(M,`🛑 ${n.nm} ถูกสกัดที่ทางออก`,'good')}else{n.st='escaped';M.st.escaped+=n.tgt?1:0;log(M,`💨 ${n.nm} หนีออกจากอาคาร`,'bad')}}}return}
  if(n.k==='sus'&&!n.hostile&&(n.mood==='flee'||(n.tgt&&M.alert>=6&&n.persona!=='surrender'&&n.mood!=='surrender'))&&M.R()<dt*.5){const p=path(M,n.room,M.entries.reduce((b,e)=>{const q=path(M,n.room,e);return!b||(q&&q.length<b.len)?{e,len:q?q.length:99}:b},null).e);if(p&&p.length>1){const holder=M.mem.find(m=>!m.out&&!m.down&&m.at===p[1]&&m.act&&m.act.type==='hold');if(holder){n.mood='refuse'}else n.mv={to:p[1],rem:3};}}
  if(n.k==='civ'&&M.alert>6&&n.mood==='hide'&&M.R()<dt*.03)n.mood='panic';
  if(n.k==='civ'&&n.mood==='panic'&&!n.injured&&M.R()<dt*.04){const o=nbrs(M,n.room).filter(r=>!M.entries.includes(r));if(o.length)n.mv={to:o[M.R()*o.length|0],rem:3}}});
 const live=M.npc.some(n=>n.hostile&&n.st==='in'&&!['restrained','down'].includes(n.mood));
 if(M.mode==='hostage'&&live){M.tension=Math.min(100,M.tension+dt*(.35+M.alert*.05));if(M.tension>=100){const h=M.npc.find(n=>n.k==='hos'&&n.st==='in');if(h&&!h.hurt){h.hurt=3;h.st='dead';M.st.hosHarm=1;log(M,'⛔ ตัวประกันถูกทำร้ายเมื่อสถานการณ์ลุกลาม','bad')}}}
 else M.tension=Math.max(0,M.tension-dt*.4);
 M.ev.forEach(e=>{if(!e.got&&!e.gone&&M.alert>=9&&M.npc.some(n=>n.k==='sus'&&n.room===e.room&&n.st==='in'&&!['restrained','down','surrender'].includes(n.mood))&&M.R()<dt*.02){e.gone=1;M.st.evGone++;log(M,`🔥 ${e.nm} ถูกทำลาย`,'bad')}});
 if(M.dev&&!M.dev.done&&M.dev.t<=0){M.over={r:'detonate'};log(M,'💥 วัตถุระเบิดทำงาน','bad');M.st.civHarm+=M.npc.filter(n=>n.k==='civ'&&n.st==='in').length}
 else if(M.t>=M.lim)M.over={r:'time'};
 else if(M.mem.every(m=>m.out||m.down))M.over={r:'out'}}
/* ---------- objectives & grade ---------- */
function objs(M){const m=M.mode,civs=M.npc.filter(n=>n.k==='civ'),sv=n=>n.st==='saved',al=n=>n.st==='in'&&!['restrained'].includes(n.mood);let o=[];
 const outAll=M.mem.every(x=>x.out||x.down);
 if(m==='hostage'){const h=M.npc.find(n=>n.k==='hos');o=[['ตัวประกันปลอดภัย',sv(h),h.st==='dead'],['ควบคุมผู้ก่อเหตุ',M.npc.filter(n=>n.hostile).every(n=>['restrained','down'].includes(n.mood)||n.st!=='in'),0],['พลเรือนปลอดภัย',civs.every(c=>sv(c)||(c.st==='in'&&!c.hurt)),civs.some(c=>c.st==='dead'||c.hurt)]]}
 else if(m==='bomb'){o=[['ค้นพบวัตถุ',M.rooms[M.dev.room].tk>=1&&M.rooms[M.dev.room].ri&&M.rooms[M.dev.room].ri.dev||M.dev.done,0],['ปลดชนวน',!!M.dev.done,M.over&&M.over.r==='detonate'],['อพยพพลเรือน',civs.every(sv),civs.some(c=>c.st==='dead'||c.hurt)]]}
 else if(m==='arrest'){const t=M.npc.find(n=>n.tgt);o=[['ควบคุมตัวเป้าหมาย',t.mood==='restrained'||t.mood==='down',t.st==='escaped'],['ไม่ปล่อยให้หนี',t.st!=='escaped',t.st==='escaped'],['ไม่ทำร้ายผู้บริสุทธิ์',!civs.some(c=>c.hurt),civs.some(c=>c.hurt||c.st==='dead')]]}
 else if(m==='evid'){const k=M.ev.filter(e=>e.key);o=[['เก็บหลักฐานครบ',k.every(e=>e.got),k.some(e=>e.gone)],['ไม่ให้หลักฐานเสียหาย',!k.some(e=>e.gone),k.some(e=>e.gone)],['พลเรือนปลอดภัย',!civs.some(c=>c.hurt),civs.some(c=>c.hurt)]]}
 else{const inj=M.npc.find(n=>n.injured);o=[['ตรวจทุกห้อง',M.order.filter(i=>!M.rooms[i].vis).length===0,0],['ช่วยผู้ต้องการความช่วยเหลือ',sv(inj),inj.hurt],['ไม่ใช้กำลังเกินเหตุ',M.st.excess===0,M.st.excess>0]]}
 o.push(['ถอนกำลังออกอย่างปลอดภัย',M.mem.every(x=>x.out||x.down)&&M.mem.some(x=>x.out),0]);return o.map(([t,d,f])=>({t,d:!!d,f:!!f}))}
function grade(M){const o=objs(M),dn=o.filter(x=>x.d).length/o.length,S=M.st,civ=M.npc.filter(n=>n.k==='civ'),cs=civ.length?civ.filter(c=>c.st==='saved'||(c.st==='in'&&!c.hurt)).length/civ.length:1;
 const hp=M.mem.reduce((a,m)=>a+m.hp,0)/(M.mem.length*100);let sc=40*dn+15*cs+10*(S.excess?Math.max(0,1-S.excess*.4):1)+10*(S.evGone?0:1)+5*hp+Math.max(0,10-2.5*S.dev-1.5*S.lowq)+Math.max(0,10-2*S.mis-4*S.excess)+(M.t<M.lim*.6?3:0)-4*S.fails-2.5*Math.max(0,S.fast-1);
 sc=cl(Math.round(sc),0,100);let g=sc>=92?'S':sc>=80?'A':sc>=65?'B':sc>=50?'C':'F';const caps=[],cap=(x,w)=>{if('SABCF'.indexOf(g)<'SABCF'.indexOf(x)){g=x}caps.push(w)};
 if(S.civHarm)cap('B','พลเรือนได้รับอันตราย → เกรดสูงสุด B');if(S.excess>0)cap('C','ใช้กำลังเกินเหตุ → เกรดสูงสุด C');if(S.wrong)cap('F','ใช้กำลังร้ายแรงโดยไม่มีเหตุจำเป็น → F');if(S.hosHarm||(M.over&&M.over.r==='detonate')||(M.mode==='arrest'&&S.escaped))cap('F','ภารกิจหลักล้มเหลว → F');if(!o.every(x=>x.d)&&g==='S')cap('A','ยังทำวัตถุประสงค์ไม่ครบ → สูงสุด A');if(S.fast>2&&g==='S')cap('A','เข้าเสียงดังบ่อย → สูงสุด A');
 if(dn<.5)cap('C','วัตถุประสงค์ส่วนใหญ่ไม่สำเร็จ → เกรดสูงสุด C');return{g,sc,caps,o,hp:Math.round(hp*100)}}
window.BX={mk,step,order,can,attrs,ATT,peek,nbrs,path,door,flush,dilChoose,dilOpts,objs,grade,rng,J,log};
})();
