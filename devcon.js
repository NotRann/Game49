/* เกม 49 · 🛠 Dev Console (code GRADER49) — moderation + per-mode cheats. Load first in <head>. */
(function(){'use strict';
const L=localStorage,ON=(()=>{try{return L.getItem('dev')==='1'}catch(e){return false}})();
/* ── fake clock (dev only) ── */
if(ON){const off=+(L.getItem('devTimeOff')||0);if(off){const D=Date;const FD=function(...a){if(!(this instanceof FD))return new D(D.now()+off).toString();return a.length?new D(...a):new D(D.now()+off)};FD.prototype=D.prototype;FD.now=()=>D.now()+off;FD.UTC=D.UTC;FD.parse=D.parse;window.Date=FD;window.__realDate=D}}

/* ── GRADER49: finish + unlock everything ── */
window.devFinishAll=function(){try{localStorage.setItem("dzSeen",JSON.stringify(Object.keys(window.DZ_VAR||{})))}catch(e){}const L=localStorage,G2=n=>{try{return(0,eval)(n)}catch(e){}},J2=(k,d)=>{try{return JSON.parse(L.getItem(k)||'null')||d}catch(e){return d}},W2=(k,v)=>{try{L.setItem(k,typeof v==='string'?v:JSON.stringify(v))}catch(e){}};const done=[];
 try{G2('b49All')();done.push('unlock')}catch(e){}
 try{W2('hxProg',{n:6,n6:1});W2('hxEx','1');done.push('he.exe P1')}catch(e){}
 try{const p=J2('p2',{});Object.assign(p,{act:6,ending:p.ending||'A',seenE:Object.assign({},p.seenE||{},{A:1,B:1}),doneAt:p.doneAt||Date.now(),code:1,kept:p.kept||0});delete p.replay;W2('p2',p);W2('p2Blank','1');W2('p2Beta','1');done.push('he.exe P2')}catch(e){}
 try{W2('kdCh2','1');W2('kdCh4','1');const g=J2('kdEndings',{});["break-low", "break-mid", "break-high", "keep-low", "keep-mid", "keep-high", "witness-low", "witness-mid", "witness-high", "empty", "pen"].forEach(k=>{if(!g[k])g[k]=Date.now()});W2('kdEndings',g);try{G2('kdTestSave')(6);L.removeItem('kd1_bak')}catch(e){}done.push('Kardia')}catch(e){}
 try{const lt=J2('g49_lt',{});Object.assign(lt,{act:4,reunion:40,freed:40,named:true});if(!lt.endings||!lt.endings.length)lt.endings=['all'];W2('g49_lt',lt);W2('devFinishLT','1');done.push('Last Thread')}catch(e){}
 try{const q=J2('g49_q5',{});Object.assign(q,{held:58,tot:58,end:q.end||1});W2('g49_q5',q);W2('devFinishLI','1');done.push('Last Ink')}catch(e){}
 try{const q=J2('g49q',{b:{},f:{},used:[],days:[],dec:[],gifts:0,rivW:0});(G2('RGP')||[]).forEach(p=>{q.f[p.name]=Math.max(+q.f[p.name]||0,75)});const P=G2('PEOPLE')||[];if(P[0]){q.b[P[0].name]=q.b[P[0].name]||{};q.b[P[0].name].n=Math.max(1,q.b[P[0].name].n||0)}W2('g49q',q);done.push('mastery')}catch(e){}
 try{const r=J2('rushMeta',{});r.st=r.st||[];for(let i=0;i<10;i++)r.st[i]=3;W2('rushMeta',r);const c=J2('cmdMeta',{});c.st=c.st||[];for(let i=0;i<12;i++)c.st[i]=3;W2('cmdMeta',c);done.push('missions')}catch(e){}
 try{const t=J2('tdSave',{});t.own=(G2('PEOPLE')||[]).map(p=>G2('nm1')?G2('nm1')(p.name):p.name);t.sec=(G2('SECRET')||[]).map(p=>G2('nm1')?G2('nm1')(p.name):p.name);t.unl=1;W2('tdSave',t)}catch(e){}
 W2('dev','1');return done};

if(!ON){window.DEV={on:false};return}
const G=n=>{try{return(0,eval)(n)}catch(e){return undefined}};
const page=(location.pathname.split('/').pop()||'index.html').replace(/\?.*/,'')||'index.html';
const PG=/lastthread/.test(page)?'lt':/dungeon/.test(page)?'dg':/lanewar/.test(page)?'lw':/lastink/.test(page)?'li':/xmas/.test(page)?'xm':'main';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J=(k,d)=>{try{return JSON.parse(L.getItem(k)||'null')||d}catch(e){return d}},W=(k,v)=>{try{L.setItem(k,JSON.stringify(v))}catch(e){}};
const FL=J('devFlags',{});const setF=(k,v)=>{FL[k]=v;W('devFlags',FL)};
function toast(m){let t=document.getElementById('dvT');if(!t){t=document.createElement('div');t.id='dvT';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1800)}

/* ── live cheat loop ── */
function tick(){try{
 if(PG==='main'){const BR=G('BR'),RB=G('RB');
  if(BR&&!BR.over&&BR.f){if(FL.god)BR.f.forEach(f=>{if(f.s===0&&f.hp>0)f.hp=f.mx});if(FL.ult)BR.f.forEach(f=>{if(f.s===0)f.en=100})}
  if(RB&&RB.R){const fm=G('fMax'),un=G('rgUltNeed');const side=s=>(RB.R[s]||[]).map(x=>typeof x==='object'?x:null).filter(Boolean);
   if(FL.god)side(0).forEach(F=>{if(F.hp>0)F.hp=fm?fm(F):F.mx||F.hp});if(FL.ult)side(0).forEach(F=>{F.ult=un?un(F):100})}}
 if(PG==='lt'){const g=G('G');if(g&&FL.god){g.core=g.coreMax;(g.squad||[]).forEach(u=>{if(u.hp>0&&u.max)u.hp=u.max})}}
 if(PG==='dg'){const P=G('P');if(P&&FL.god){if(P.hp>0)P.hp=P.hpM;if(FL.ult&&P.enM)P.en=P.enM}}
 if(PG==='lw'){const M=G('M');if(M&&!M.over&&FL.god)(M.u||[]).forEach(u=>{if(u.s===0&&u.hp>0)u.hp=u.mx});if(M&&FL.ult&&M.S&&M.S[0])M.S[0].en=Math.max(M.S[0].en||0,10)}
}catch(e){}}
setInterval(tick,200);
setTimeout(()=>{try{if(PG==='lt'&&L.getItem('devFinishLT')==='1'){const M=G('META'),R=G('ROSTER');if(M&&R){const ids=R.map(c=>c.id);M.unlocked=ids.slice();M.reunion=ids.slice();M.nameDone=ids.slice();M.freed=ids.slice();M.maxStage=Math.max(M.maxStage||0,99);M.named=true;try{L.setItem(G('SAVE'),JSON.stringify(M))}catch(e){}G('ltSave')&&G('ltSave')();L.removeItem('devFinishLT');toast('🧵 ด้ายสุดท้าย · ปลดล็อกครบ')}}
 if(PG==='li'&&L.getItem('devFinishLI')==='1'){const C=G('C'),aw=G('isAwake'),wk=G('wake'),S=window.LIS&&LIS();if(C&&aw&&wk&&S){C.forEach(c=>{try{if(!aw(c.i))wk(c.i,1)}catch(e){}});S.tabs=Object.assign(S.tabs||{},{room:1,book:1,fac:1,exp:1,med:1,trn:1});G('save')&&G('save')();L.removeItem('devFinishLI');toast('🖋 หมึกสุดท้าย · ปลุกครบ 58 คน')}}}catch(e){}},1500);
function killAll(){try{
 if(PG==='main'){const BR=G('BR'),RB=G('RB');if(BR&&!BR.over&&BR.f)BR.f.forEach(f=>{if(f.s!==0)f.hp=0});if(RB&&RB.R)(RB.R[1]||[]).forEach(F=>{if(F&&typeof F==='object')F.hp=0})}
 if(PG==='lt'){const g=G('G');if(g)(g.enemies||[]).forEach(e=>e.hp=0)}
 if(PG==='lw'){const M=G('M');if(M)(M.u||[]).forEach(u=>{if(u.s===1)u.hp=0})}
 if(PG==='dg'){['E','EN','enemies','foes'].forEach(n=>{const a=G(n);if(Array.isArray(a))a.forEach(e=>{if(e&&e.hp!=null)e.hp=0})})}
 toast('💀 ศัตรูทั้งหมดหมดแรง')}catch(e){toast('ใช้ไม่ได้ตอนนี้')}}
function winNow(){try{if(PG==='main'){const BR=G('BR');if(BR&&!BR.over&&G('brEnd')){G('brEnd')(0);return}killAll()}else if(PG==='lw'&&G('finish'))G('finish')(0);else killAll()}catch(e){killAll()}}

/* ── panel ── */
let tab=null;
const TABS={main:[['mod','🛡 Mod'],['tcg','🃏 การ์ด'],['bt','⚔️ แบทเทิล'],['ch','👤 ตัวละคร'],['st','📜 เรื่อง'],['md','🎮 โหมดอื่น'],['rl','🎯 OPERATION'],['gen','⚙️ ทั่วไป']],
 lt:[['lt','🧵 ด้ายสุดท้าย'],['gen','⚙️ ทั่วไป']],dg:[['dg','🗝 ดันเจี้ยน'],['gen','⚙️ ทั่วไป']],lw:[['lw','🛡 Lane War'],['gen','⚙️ ทั่วไป']],li:[['li','🖋 หมึกสุดท้าย'],['gen','⚙️ ทั่วไป']],xm:[['gen','⚙️ ทั่วไป']]}[PG];
const B=(id,t,d,cls)=>`<button class="dv-b ${cls||''}" data-a="${id}"><b>${t}</b>${d?`<small>${d}</small>`:''}</button>`;
const TG=(k,t,d)=>`<button class="dv-b dv-tg ${FL[k]?'on':''}" data-t="${k}"><b>${FL[k]?'🟢':'⚪'} ${t}</b>${d?`<small>${d}</small>`:''}</button>`;
const H4=t=>`<h4>${t}</h4>`;
function body(t){const T=window.TCG&&TCG.dev;
 switch(t){
 case 'mod':{const N=window.G49NET;if(!N&&window.PCM_NET)PCM_NET();if(!N||!N.uid)return `<p class="dv-n">ยังเชื่อมต่อออนไลน์ไม่ได้</p>`;
  return `${H4('รหัสผู้ดูแลของคุณ')}<div class="dv-id"><code>${esc(N.uid)}</code><button class="dv-b sm" data-a="cpId">คัดลอก</button></div>
  <p class="dv-n">${N.admin?'✅ บัญชีนี้เป็นผู้ดูแลแล้ว':'⚠️ ยังไม่ใช่ผู้ดูแล · วางรหัสนี้ใน Firebase → Realtime Database → config/admins/&lt;รหัส&gt; = true แล้วโหลดใหม่ · ถ้ายังไม่ใช่ ปุ่มด้านล่างจะไม่มีผล'}</p>
  ${H4('💬 แชทโลก (วันนี้)')}<div id="dvChat" class="dv-list">กำลังโหลด…</div>${B('clrChat','🧹 ล้างแชทวันนี้ทั้งหมด','','warn')}
  ${H4('🔇 ผู้ใช้ที่ปิดเสียง')}<div id="dvMuted" class="dv-list">กำลังโหลด…</div>
  ${H4('🎄 ข้อความต้นคริสต์มาส')}<div id="dvGifts" class="dv-list">กำลังโหลด…</div>
  ${H4('🃏 การ์ด · ออนไลน์')}<div id="dvMkt" class="dv-list">กำลังโหลด…</div>${B('clrRooms','🧹 ล้างห้องเทรดและห้องประลองที่ค้าง')}`}
 case 'tcg':{if(!T)return '<p class="dv-n">ยังโหลดการ์ดไม่เสร็จ</p>';const S=T.state(),P=T.pool(),F=T.forced();
  return `${H4('✨ ฝุ่นและซอง')}<div class="dv-g">${B('d1k','✨ +1,000')}${B('d10k','✨ +10,000')}${B('d100k','✨ +100,000')}</div>
  <div class="dv-row"><select id="dvPk">${['base','adv','elite','grader','p50','p48','season'].map(k=>`<option>${k}</option>`).join('')}</select><input id="dvPkN" type="number" value="5" min="1" max="99"><button class="dv-b sm" data-a="pk">📦 ให้ซอง</button></div>
  ${H4('🎯 บังคับใบพิเศษในซองถัดไป')}${F?`<p class="dv-n">ตั้งไว้แล้ว: ${esc(JSON.stringify(F))}</p>`:''}
  <div class="dv-row"><label>ระดับ<select id="fR"><option value="">สุ่ม</option><option value="H">★ Holo</option><option value="F">✦ Form</option><option value="A">🌟 Full Art</option><option value="S">♛ Secret</option></select></label>
  <label>ร่าง<select id="fV"><option value="">สุ่ม</option>${['sketch','polaroid','pop','noir','neon','pixel','manga','corrupt','golden'].map(v=>`<option>${v}</option>`).join('')}</select></label></div>
  <div class="dv-row"><label>กรอบ<select id="fF"><option value="">สุ่ม</option>${['military','medical','royal','ward','kardia','hexe','paper','bday','season','xmas','beta'].map(v=>`<option>${v}</option>`).join('')}</select></label>
  <label>เอฟเฟกต์<select id="fX"><option value="">สุ่ม</option>${['snow','fire','splash','petal','candle','exam','static','hollow','confetti'].map(v=>`<option>${v}</option>`).join('')}</select></label></div>
  <div class="dv-row"><label>สภาพ<select id="fW"><option value="">สุ่ม</option><option value="0.001">💎 Mint</option><option value="0.5">📄 Played</option><option value="0.95">💀 Torn</option></select></label>
  <label>พิเศษ<select id="fM"><option value="">—</option><option value="g10">💎 Gem Mint 10</option><option value="mis">พิมพ์ผิด</option><option value="s1">ลาย #001</option><option value="s49">ลาย #049</option></select></label></div>
  ${B('force','🎯 ตั้งค่าใบถัดไป','มีผลกับใบพิเศษของซองที่เปิดถัดไป 1 ครั้ง')}
  ${H4('🃏 ให้การ์ดเจาะจง')}<div class="dv-row"><select id="dvCard" style="flex:2">${Object.values(P).map(p=>`<option value="${p.k}">${esc(p.call)} · ${p.set}</option>`).join('')}</select><button class="dv-b sm" data-a="give">ให้</button></div>
  <div class="dv-g">${B('cB49','📒 ครบชุด Base 49')}${B('cFS','📒 ครบชุดร่าง+ลับ')}${B('cP50','📒 ครบชุด PCM50')}${B('cP48','📒 ครบชุด PCM48')}${B('h0313','🕒 การ์ด 03:13')}${B('hLed','📖 Tally\'s ledger')}</div>
  ${H4('🏁 ซีซันพาส')}<div class="dv-row"><input id="dvTier" type="range" min="0" max="100" value="${Math.floor((S.pass.xp||0)/100)}"><b id="dvTierV">${Math.floor((S.pass.xp||0)/100)}</b><button class="dv-b sm" data-a="tier">ตั้ง</button></div>${B('claim','🎁 รับรางวัลพาสทั้งหมด')}
  ${H4('⏰ ตัวจับเวลาและรีเซ็ต')}<div class="dv-g">${B('timers','⏰ รีเซ็ตเวลารอทั้งหมด','ซองฟรี · เลือกการ์ด · ล็อกอิน · คูลดาวน์ 48 ชม. · การันตี ♛')}${B('tut','📘 ดูบทแนะนำใหม่')}${B('wipe','🗑 ลบข้อมูลการ์ดทั้งหมด','','warn')}</div>`}
 case 'bt':return `${H4('ใช้ได้ระหว่างกำลังสู้')}<div class="dv-g">${TG('god','อมตะ','ทีมคุณเลือดไม่ลด')}${TG('ult','อัลติเต็มตลอด')}${B('kill','💀 ศัตรูหมดแรง')}${B('win','🏆 ชนะทันที')}${B('spd','⏩ ความเร็ว ×4')}</div>
  ${H4('🗼 ทาวเวอร์')}<div class="dv-row"><input id="dvFl" type="number" min="1" max="200" value="10"><button class="dv-b sm" data-a="floor">ไปชั้น</button></div><p class="dv-n">ใช้ระหว่างเล่นทาวเวอร์ · มีผลตั้งแต่ด่านถัดไป</p>
  ${H4('🎲 โร้กไลต์')}<div class="dv-g">${B('rgL2','ไปชั้น 2')}${B('rgL3','ไปชั้น 3')}${B('rgBoss','ไปด่านบอสของชั้นนี้')}</div>`;
 case 'ch':return `<div class="dv-g">${B('uAll','🔓 ปลดล็อกตัวละครทั้งหมด','ตัวลับ · ร่าง · รุ่น 48 · เหรียญตรา')}${B('mast','⭐ มาสเตอร์ 3 ดาวทุกคน')}${B('ach','🏅 ได้เหรียญตราทั้งหมด')}</div><p class="dv-n">โหลดหน้าใหม่อัตโนมัติหลังกด</p>`;
 case 'st':return `${H4('📜 Kardia')}<div class="dv-g">${[2,3,4,5,6].map(c=>B('kd'+c,'บทที่ '+c,'เซฟทดสอบ · เซฟจริงสำรองไว้')).join('')}${B('kdr','↩️ คืนเซฟจริง')}${B('kdE','🏁 ล้างตอนจบที่พบ')}</div>
  ${H4('👁 he.exe')}<div class="dv-g">${[1,2,3,4,5].map(n=>B('hx'+n,'คืนที่ '+n)).join('')}${B('hxD','✅ จบครบ')}</div>
  ${H4('🧵🖋 โหมดเรื่องแยกหน้า')}<p class="dv-n">เปิดด้ายสุดท้าย / หมึกสุดท้าย แล้วกด 🛠 ในหน้านั้นเพื่อใช้สูตรของโหมดนั้น</p><div class="dv-g">${B('goLT','🧵 เปิดด้ายสุดท้าย')}${B('goLI','🖋 เปิดหมึกสุดท้าย')}</div>`;
 case 'rl':{const RK=[['uav','UAV'],['auav','Advanced UAV'],['cuav','Counter-UAV'],['radar','Personal Radar'],['care','Care Package'],['airdrop','Emergency Airdrop'],['cluster','Cluster Strike'],['mortar','Mortar Strike'],['airstrike','Precision Airstrike'],['cruise','Cruise Missile'],['cmine','Cluster Mine'],['bdrone','Bomb Drone'],['vtol','VTOL Jet'],['sentry','Sentry Gun'],['sturret','Shield Turret'],['jugg','Juggernaut Recon'],['emp','EMP']];const on=!!document.getElementById('rlm-fr');
  return `${H4('🎯 OPERATION')}<p class="dv-n">${on?'✅ เชื่อมต่อกับแมตช์แล้ว · สวิตช์ทำงานทันที':'เปิดสวิตช์ REALISM ในหน้าเลือกตัวแล้วเริ่มแมตช์ · ปุ่มคำสั่งด้านล่างจะส่งเข้าแมตช์ที่กำลังเล่น'}</p>
  ${H4('🔓 ปลดล็อก')}<div class="dv-g">${TG('rlAll','ปลดล็อกทั้งหมด','ปืนทุกกระบอก · อุปกรณ์แต่งปืนทุกชิ้น · อุปกรณ์สนาม · คาโมทุกลาย · ชุดสนามลับของกำลังพล · สตรีคลับ · ภารกิจ MERIDIAN ทุกด่าน · ปิดสวิตช์แล้วล็อกกลับตามเลเวลจริง เซฟไม่เปลี่ยน')}</div>
  ${H4('🎮 ในแมตช์')}<div class="dv-g">${TG('rlGod','อมตะ','HP เต็ม ไม่เลือดไหล ไม่กระดูกหัก')}${TG('rlAmmo','กระสุนไม่จำกัด')}${TG('rlCool','อุปกรณ์และฟิลด์ไม่จำกัด')}${TG('rlMeds','ยาเยอะ · ใช้ไว')}${TG('rlKs','มีสตรีคตลอด')}${TG('rlPerks','เพิร์กครบตั้งแต่เริ่ม')}${TG('rlOne','ยิงนัดเดียวตาย')}${TG('rlFast','วิ่งเร็ว ×1.6')}${TG('rlNoRec','ไม่มีแรงสะท้อน')}${TG('rlReveal','เห็นศัตรูทุกคน')}${TG('rlNoFog','ปิดหมอกและความมืด')}${TG('rlPassive','ศัตรูไม่ยิง')}</div>
  ${H4('🎁 สตรีค')}<div class="dv-row"><select id="dvRk" style="flex:2">${RK.map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select><button class="dv-b sm" data-a="rlKs">ให้</button><button class="dv-b sm" data-a="rlKsUse">ใช้เลย</button></div>
  ${H4('⚡ คำสั่งในแมตช์')}<div class="dv-g">${B('rlCmd:crate','📦 ดรอปกล่องซัพพลาย')}${B('rlCmd:crateKs','🎁 ดรอปกล่องสตรีค')}${B('rlCmd:refill','🔫 เติมกระสุนและของ')}${B('rlCmd:heal','❤️ รักษาเต็ม')}${B('rlCmd:bleed','🩸 ทดสอบ · เลือดไหลหนัก')}${B('rlCmd:fx','🦴 ทดสอบ · กระดูกหัก')}${B('rlCmd:pain','😣 ทดสอบ · ปวด')}${B('rlCmd:shield','🛡 โล่ +120')}${B('rlCmd:enemyStrike','☠️ ศัตรูเรียก Airstrike ใส่คุณ')}${B('rlCmd:time','⏩ +60 วินาที (ปลดเพิร์ก)')}${B('rlCmd:kill','💀 ศัตรูหมดแรง')}${B('rlCmd:win','🏆 ชนะทันที')}${B('rlCmd:lose','🏳️ แพ้ทันที')}</div>`}
 case 'md':return `<div class="dv-g">${B('wrU','🏃 เวรวุ่น · ปลดล็อกทุกกะ')}${B('cmU','🎖️ ผู้บังคับหมู่ · ปลดล็อกทุกภารกิจ')}${B('tdU','🧩 วอร์ดวน · ปลดล็อกทุกตัว')}${B('goDG','🗝 เปิดดันเจี้ยน')}${B('goLW','🛡 เปิด Lane War')}</div>`;
 case 'lt':return `<div class="dv-g">${TG('god','อมตะ','แกนและทีมไม่ลด')}${B('kill','💀 ศัตรูหมดแรง')}${B('ltMem','🧠 +500 ความทรงจำ')}${B('ltW','👁 พยาน +10')}${B('ltStage','🚪 ปลดล็อกทุกด่าน')}</div>`;
 case 'dg':return `<div class="dv-g">${TG('god','อมตะ')}${TG('ult','พลังเต็มตลอด')}${B('kill','💀 ศัตรูหมดแรง')}${B('dgC','🪙 +500 เหรียญ (รอบนี้)')}${B('dgG','💎 +1,000 อัญมณี')}</div>`;
 case 'lw':return `<div class="dv-g">${TG('god','อมตะ','หน่วยคุณเลือดไม่ลด')}${TG('ult','พลังงานเต็ม')}${B('kill','💀 ศัตรูหมดแรง')}${B('win','🏆 ชนะทันที')}</div>`;
 case 'li':return `<div class="dv-g">${B('liR','🖋 +หมึก ความจำ เสบียง แฟ้ม')}${B('liW','👥 ปลุกครบ 49 คน')}${B('liT','📂 เปิดทุกแท็บ')}</div>`;
 case 'gen':{const off=+(L.getItem('devTimeOff')||0),D=window.__realDate||Date;const cur=new D(D.now()+off+7*36e5).toISOString().slice(0,16);
  return `${H4('🕒 เวลาจำลอง')}<p class="dv-n">${off?'⚠️ กำลังใช้เวลาจำลอง':'ใช้เวลาจริง'} · ทดสอบวันเกิด ซีซัน 03:13 คริสต์มาส</p>
  <div class="dv-row"><input id="dvTime" type="datetime-local" value="${cur}"><button class="dv-b sm" data-a="setTime">ตั้ง</button></div>
  <div class="dv-g">${B('t0313','🕒 วันนี้ 03:13')}${B('tXmas','🎄 25 ธ.ค.')}${B('tS1','🏁 เริ่มซีซัน 1')}${B('tReal','↩️ เวลาจริง')}</div>
  ${H4('⚙️ อื่น ๆ')}<div class="dv-g">${B('music','🎵 เปิดแผงเพลง')}${B('perf',document.body.classList.contains('perf')?'⚡ ปิดโหมดลื่น':'⚡ เปิดโหมดลื่น')}${PG==='main'?B('pn','📋 แพตช์โน้ต'):''}${B('reload','↻ โหลดหน้าใหม่')}${B('off','🚪 ปิด Dev Console','ซ่อนปุ่ม 🛠 · ใส่ GRADER49 ใหม่ได้ทุกเมื่อ','warn')}</div>`}}
 return ''}
function open(t){tab=t||tab||TABS[0][0];let o=document.getElementById('dvP');if(!o){o=document.createElement('div');o.id='dvP';document.body.appendChild(o)}o.classList.add('on');render()}
function render(){const o=document.getElementById('dvP');o.innerHTML=`<div class="dv-s"><div class="dv-h"><b>🛠 Dev Console</b><button class="dv-x" data-a="x" aria-label="ปิด">✕</button></div><nav class="dv-tabs">${TABS.map(([k,n])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</nav><div class="dv-bd">${body(tab)}</div></div>`;
 o.onclick=e=>{if(e.target===o)o.classList.remove('on')};
 o.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
 o.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{setF(b.dataset.t,!FL[b.dataset.t]);render()});
 o.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a,b));
 const tr=o.querySelector('#dvTier');if(tr)tr.oninput=()=>o.querySelector('#dvTierV').textContent=tr.value;
 if(tab==='mod')modLoad()}
function reloadSoon(m){toast(m||'✅ เรียบร้อย · กำลังโหลดใหม่');setTimeout(()=>location.reload(),700)}
function setTime(ms){const D=window.__realDate||Date;W('devTimeOff',ms-D.now());try{L.setItem('devTimeOff',String(Math.round(ms-D.now())))}catch(e){}reloadSoon('🕒 ตั้งเวลาแล้ว')}
function rlSend(c,arg){const f=document.getElementById('rlm-fr');if(!f||!f.contentWindow){toast('เริ่มแมตช์ Operation ก่อน');return}f.contentWindow.postMessage({rlmDev:c,arg},'*');toast('✅ ส่งคำสั่งแล้ว')}
function act(a,b){const T=window.TCG&&TCG.dev,$=s=>document.querySelector('#dvP '+s);
 if(a.indexOf('rlCmd:')===0){rlSend(a.slice(6));return}
 try{switch(a){
 case 'rlKs':rlSend('ks',$('#dvRk').value);return;case 'rlKsUse':rlSend('ksUse');return;
 case 'music':{document.getElementById('dvP').classList.remove('on');const p=document.getElementById('a49p');if(p){p.classList.add('open')}else toast('ยังไม่มีแผงเพลง');return}
 case 'x':document.getElementById('dvP').classList.remove('on');return;
 case 'd1k':T.dust(1000);break;case 'd10k':T.dust(1e4);break;case 'd100k':T.dust(1e5);break;
 case 'pk':T.pack($('#dvPk').value,+$('#dvPkN').value||1);break;
 case 'force':{const o={};const r=$('#fR').value,v=$('#fV').value,f=$('#fF').value,x=$('#fX').value,w=$('#fW').value,m=$('#fM').value;if(r)o.r=r;if(v)o.v=v;if(f)o.fr=f;if(x)o.fx=x;if(w)o.w=+w;if(m==='g10')o.g=10;if(m==='mis')o.mis='color';if(m==='s1')o.sd=1;if(m==='s49')o.sd=49;T.force(o);render();break}
 case 'give':T.give($('#dvCard').value);break;
 case 'cB49':T.complete('B49');break;case 'cFS':T.complete('FS');break;case 'cP50':T.complete('P50');break;case 'cP48':T.complete('P48');break;
 case 'h0313':T.secret('0313');break;case 'hLed':T.secret('ledger');break;
 case 'tier':T.passXp(+$('#dvTier').value*100);break;case 'claim':T.claimAll();break;
 case 'timers':T.timers();break;case 'tut':T.tut();break;
 case 'wipe':if(confirm('ลบข้อมูลการ์ดทั้งหมด?')){T.wipe()}break;
 case 'kill':killAll();return;case 'win':winNow();return;
 case 'spd':try{(0,eval)('BR_SPEED=4');toast('⏩ ×4')}catch(e){toast('ใช้ระหว่างแบทเทิล')}return;
 case 'floor':{const Tw=G('T');if(Tw&&G('towerSetFloor')){Tw.floor=Math.max(1,+$('#dvFl').value||1);G('towerSetFloor')();toast('🗼 ชั้น '+Tw.floor)}else toast('เริ่มเล่นทาวเวอร์ก่อน');return}
 case 'rgL2':case 'rgL3':case 'rgBoss':{const RS=G('RS');if(!RS){toast('เริ่มเล่นโร้กไลต์ก่อน');return}if(a==='rgBoss')RS.step=6;else{RS.layer=+a[3];RS.step=0}toast('🎲 ตั้งแล้ว · มีผลด่านถัดไป');return}
 case 'uAll':G('b49All')&&G('b49All')();try{localStorage.setItem('dzSeen',JSON.stringify(Object.keys(window.DZ_VAR||{})))}catch(e){}reloadSoon();return;
 case 'mast':{const q=J('g49q',{b:{},f:{},used:[],days:[],dec:[],gifts:0,rivW:0});(G('PEOPLE')||[]).concat(G('SECRET')||[]).forEach(p=>q.f[p.name]=Math.max(+q.f[p.name]||0,75));W('g49q',q);reloadSoon();return}
 case 'ach':{try{const d={};(G('ACH')||[]).forEach(x=>d[x[0]]=Date.now());G('achSet')('ach',d)}catch(e){}reloadSoon();return}
 case 'kd2':case 'kd3':case 'kd4':case 'kd5':case 'kd6':G('kdTestSave')(+a[2]);try{L.setItem('kdCh2','1');L.setItem('kdCh4','1')}catch(e){}document.getElementById('dvP').classList.remove('on');G('kdLaunch')();return;
 case 'kdr':try{const bk=L.getItem('kd1_bak');if(bk){L.setItem('kd1',bk);L.removeItem('kd1_bak');toast('↩️ คืนเซฟจริงแล้ว')}else toast('ไม่มีเซฟสำรอง')}catch(e){}return;
 case 'kdE':try{L.removeItem('kdEndings')}catch(e){}break;
 case 'hx1':case 'hx2':case 'hx3':case 'hx4':case 'hx5':case 'hxD':try{const P=G('hxProg')();if(a==='hxD'){P.n=6;P.n6=1;L.setItem('hxEx','1')}else{P.n=+a[2]-1;delete P.n6}G('hxSave')(P)}catch(e){}break;
 case 'goLT':location.href='lastthread.html';return;case 'goLI':location.href='lastink.html';return;case 'goDG':location.href='dungeon.html';return;case 'goLW':location.href='lanewar.html';return;
 case 'wrU':{const r=J('rushMeta',{});r.st=r.st||[];for(let i=0;i<10;i++)r.st[i]=Math.max(r.st[i]||0,3);W('rushMeta',r);break}
 case 'cmU':{const c=J('cmdMeta',{});c.st=c.st||[];for(let i=0;i<12;i++)c.st[i]=Math.max(c.st[i]||0,3);W('cmdMeta',c);break}
 case 'tdU':{const t=J('tdSave',{});t.own=(G('PEOPLE')||[]).map(p=>G('nm1')?G('nm1')(p.name):p.name);t.unl=1;W('tdSave',t);break}
 case 'ltMem':case 'ltW':case 'ltStage':{const M=G('META');if(!M){toast('ใช้ในหน้าด้ายสุดท้าย');return}if(a==='ltMem')M.memory=(M.memory||0)+500;if(a==='ltW')M.witness=(M.witness||0)+10;if(a==='ltStage')M.maxStage=Math.max(M.maxStage||0,99);G('save')&&G('save')();break}
 case 'dgC':{const P=G('P');if(P){P.coins=(P.coins||0)+500;break}toast('เริ่มรอบก่อน');return}
 case 'dgG':{const S=G('SV'),SK=G('SK');if(S){S.gems=(S.gems||0)+1000;try{L.setItem(SK,JSON.stringify(S))}catch(e){}}break}
 case 'liR':{const S=window.LIS&&LIS();if(S){S.ink+=1e6;S.mem=(S.mem||0)+500;S.sup=(S.sup||0)+500;S.files=(S.files||0)+200;G('save')&&G('save')()}break}
 case 'liW':{const C=G('C'),aw=G('isAwake'),wk=G('wake');if(C&&aw&&wk){C.forEach(c=>{try{if(!aw(c.i))wk(c.i,1)}catch(e){}});G('save')&&G('save')()}reloadSoon();return}
 case 'liT':{const S=window.LIS&&LIS();if(S){S.tabs=Object.assign(S.tabs||{},{room:1,book:1,fac:1,exp:1,med:1,trn:1});G('save')&&G('save')()}reloadSoon();return}
 case 'setTime':{const v=$('#dvTime').value;if(!v)return;setTime(Date.parse(v+':00+07:00'));return}
 case 't0313':{const d=new (window.__realDate||Date)(Date.now()+7*36e5).toISOString().slice(0,10);setTime(Date.parse(d+'T03:13:00+07:00'));return}
 case 'tXmas':setTime(Date.parse('2026-12-25T10:00:00+07:00'));return;
 case 'tS1':setTime(Date.parse('2027-01-28T09:00:00+07:00'));return;
 case 'tReal':try{L.removeItem('devTimeOff')}catch(e){}reloadSoon('↩️ กลับเวลาจริง');return;
 case 'perf':{const t=document.getElementById('perfT');if(t)t.click();else{document.body.classList.toggle('perf');try{L.setItem('perf',document.body.classList.contains('perf')?'1':'0')}catch(e){}}render();return}
 case 'pn':document.getElementById('dvP').classList.remove('on');G('mnAll')&&G('mnAll')();return;
 case 'reload':location.reload();return;
 case 'off':try{L.removeItem('dev');L.removeItem('devTimeOff');L.removeItem('devFlags')}catch(e){}reloadSoon('🚪 ปิด Dev Console แล้ว');return;
 case 'cpId':try{navigator.clipboard.writeText(window.G49NET.uid);toast('📋 คัดลอกแล้ว')}catch(e){toast(window.G49NET.uid)}return;
 case 'clrChat':modClearChat();return;case 'clrRooms':modClearRooms();return;
 }toast('✅ เรียบร้อย');if(tab==='tcg')render()}catch(e){console.warn(e);toast('ใช้ไม่ได้ตอนนี้')}}

/* ── moderation ── */
let chatL=[];
function modLoad(){const N=window.G49NET;if(!N)return;const el=id=>document.getElementById(id);
 try{N._dvOff&&N._dvOff();N._dvOff=N.watchChat(l=>{chatL=l;const e=el('dvChat');if(!e)return;e.innerHTML=l.length?l.slice(-40).reverse().map(m=>`<div class="dv-it"><span><b>${esc(m.anon?'🎭 ไม่ระบุชื่อ':m.name)}</b> ${esc(m.msg)}</span><button data-del="${esc(m.id)}" aria-label="ลบ">🗑</button>${m.uid?`<button data-mute="${esc(m.uid)}" data-n="${esc(m.name)}" aria-label="ปิดเสียง">🔇</button>`:''}</div>`).join(''):'<p class="dv-n">ยังไม่มีข้อความ</p>';
  e.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>N.del('chat',b.dataset.del).then(()=>toast('🗑 ลบแล้ว')).catch(()=>toast('ลบไม่ได้ · ยังไม่ใช่ผู้ดูแล')));
  e.querySelectorAll('[data-mute]').forEach(b=>b.onclick=()=>{if(!N.raw){toast('ใช้ได้เฉพาะออนไลน์จริง');return}N.raw.set('config/blocked/'+b.dataset.mute,{n:b.dataset.n||'',at:Date.now()}).then(()=>{toast('🔇 ปิดเสียงแล้ว');modMuted()}).catch(()=>toast('ไม่สำเร็จ · ยังไม่ใช่ผู้ดูแล'))})})}catch(e){}
 modMuted();
 try{N._dvG&&N._dvG();N._dvG=N.watchGifts(l=>{const e=el('dvGifts');if(!e)return;e.innerHTML=l.length?l.slice(-30).reverse().map(g=>`<div class="dv-it"><span><b>${esc(g.anon?'🎭':g.from)}</b> → ${esc(g.to)}: ${esc(g.msg)}</span><button data-gd="${esc(g.id)}">🗑</button></div>`).join(''):'<p class="dv-n">ไม่มีข้อความ</p>';
  e.querySelectorAll('[data-gd]').forEach(b=>b.onclick=()=>N.del('gifts',b.dataset.gd).then(()=>toast('🗑 ลบแล้ว')).catch(()=>toast('ลบไม่ได้')))})}catch(e){}
 try{if(N.kv){N._dvM&&N._dvM();N._dvM=N.kv.watch('market',v=>{const e=el('dvMkt');if(!e)return;const L2=Object.entries(v||{});const P=window.TCG&&TCG.dev?TCG.dev.pool():{};
  e.innerHTML=(L2.length?L2.map(([id,x])=>`<div class="dv-it"><span>🛒 ${esc((P[x.card&&x.card.k]||{}).call||'?')} · ✨${x.price} · ${esc(x.sellerCall||'')}</span><button data-mk="${esc(id)}" title="ถอนและคืนการ์ดให้ผู้ขาย">↩️</button></div>`).join(''):'<p class="dv-n">ไม่มีของในตลาด</p>');
  e.querySelectorAll('[data-mk]').forEach(b=>b.onclick=async()=>{const x=(v||{})[b.dataset.mk];try{if(x&&x.seller&&x.card)await N.kv.push('inbox/'+String(x.seller).replace(/[.#$\[\]\/]/g,'_').slice(0,60),{type:'card',card:x.card,fromCall:'ผู้ดูแล',note:'ถอนจากตลาดและคืนการ์ด'});await N.kv.remove('market/'+b.dataset.mk);toast('↩️ ถอนแล้ว · คืนการ์ดเข้ากล่องผู้ขาย')}catch(e){toast('ไม่สำเร็จ')}})})}}catch(e){}}
async function modMuted(){const N=window.G49NET,e=document.getElementById('dvMuted');if(!e)return;if(!N.raw){e.innerHTML='<p class="dv-n">ใช้ได้เฉพาะออนไลน์จริง</p>';return}
 try{const v=await N.raw.get('config/blocked')||{};const L2=Object.entries(v);e.innerHTML=L2.length?L2.map(([u,x])=>`<div class="dv-it"><span>🔇 ${esc((x&&x.n)||u.slice(0,10))}</span><button data-um="${esc(u)}">เปิดเสียง</button></div>`).join(''):'<p class="dv-n">ยังไม่มี</p>';
  e.querySelectorAll('[data-um]').forEach(b=>b.onclick=()=>N.raw.remove('config/blocked/'+b.dataset.um).then(()=>{toast('🔊 เปิดเสียงแล้ว');modMuted()}).catch(()=>toast('ไม่สำเร็จ')))}catch(err){e.innerHTML='<p class="dv-n">โหลดไม่ได้</p>'}}
async function modClearChat(){if(!confirm('ลบแชทวันนี้ทั้งหมด?'))return;const N=window.G49NET;let n=0;for(const m of chatL){try{await N.del('chat',m.id);n++}catch(e){}}toast('🧹 ลบ '+n+' ข้อความ')}
async function modClearRooms(){const N=window.G49NET;if(!N||!N.kv)return;let n=0;for(const p of ['rooms','battles']){try{const v=await N.kv.get(p)||{};for(const k of Object.keys(v)){await N.kv.remove(p+'/'+k);n++}}catch(e){}}toast('🧹 ล้าง '+n+' ห้อง')}

/* ── chrome ── */
function mount(){if(document.getElementById('dvFab'))return;const f=document.createElement('button');f.id='dvFab';f.type='button';f.textContent='🛠';f.setAttribute('aria-label','Dev Console');f.onclick=()=>open();document.body.appendChild(f);
 const w=document.createElement('div');w.id='dvWm';w.textContent='TEST · GRADER49'+((+L.getItem('devTimeOff')||0)?' · 🕒 เวลาจำลอง':'');document.body.appendChild(w);
 const st=document.createElement('style');st.textContent=`
#dvFab{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:2147483200;width:34px;height:46px;border-radius:0 12px 12px 0;opacity:.8;border:2px solid #f2a93b;background:#111827;color:#fff;font-size:20px;box-shadow:0 3px 12px #0006;cursor:pointer}
#dvWm{position:fixed;top:calc(4px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:2147483200;pointer-events:none;font:600 10px/1 system-ui,sans-serif;letter-spacing:.2em;color:#f2a93b;background:#000a;padding:3px 8px;border:1px solid #f2a93b66}
#dvP{position:fixed;inset:0;z-index:2147483300;background:#0008;display:none;align-items:flex-end;justify-content:center;font-family:"Kanit",system-ui,sans-serif}#dvP.on{display:flex}
.dv-s{width:100%;max-width:560px;max-height:88vh;display:flex;flex-direction:column;background:#12151b;color:#e5e7eb;border-radius:18px 18px 0 0;border:1px solid #2a2f3a;overflow:hidden}
.dv-h{display:flex;align-items:center;padding:12px 14px}.dv-h b{flex:1;font-size:16px}.dv-x{width:40px;height:40px;border-radius:10px;border:1px solid #333a47;background:#1b1f27;color:#fff;cursor:pointer}
.dv-tabs{display:flex;gap:6px;overflow-x:auto;padding:0 12px 10px;flex:none}.dv-tabs button{flex:none;border:1px solid #333a47;background:#1b1f27;color:#cbd5e1;border-radius:10px;padding:8px 12px;font:inherit;font-size:13px;cursor:pointer;min-height:40px}.dv-tabs button.on{background:#f2a93b;color:#111;border-color:#f2a93b}
.dv-bd{overflow-y:auto;padding:0 12px calc(18px + env(safe-area-inset-bottom))}
.dv-bd h4{margin:14px 0 6px;font-size:13px;color:#f2a93b;font-weight:600}
.dv-g{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.dv-b{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;border:1px solid #2f3542;background:#1b1f27;color:#f1f5f9;border-radius:10px;padding:10px;font:inherit;font-size:13.5px;cursor:pointer;min-height:44px;width:100%}.dv-b small{color:#94a3b8;font-size:11px}.dv-b:active{background:#2a2f3a}
.dv-b.sm{width:auto;min-height:38px;padding:6px 12px;flex:none;align-items:center}.dv-b.warn{border-color:#7f1d1d;color:#fca5a5}.dv-tg.on{border-color:#16a34a;background:#052e16}
.dv-row{display:flex;gap:6px;align-items:center;margin:6px 0;flex-wrap:wrap}.dv-row label{flex:1;display:flex;flex-direction:column;font-size:11.5px;color:#94a3b8;gap:3px;min-width:120px}
.dv-row select,.dv-row input{flex:1;background:#0b0d12;color:#fff;border:1px solid #333a47;border-radius:8px;padding:8px;font:inherit;font-size:13px;min-height:38px;min-width:0}.dv-row input[type=range]{padding:0}
.dv-n{font-size:12px;color:#94a3b8;margin:6px 0}.dv-id{display:flex;gap:6px;align-items:center}.dv-id code{flex:1;font-size:11.5px;background:#0b0d12;border:1px solid #333a47;border-radius:8px;padding:8px;overflow-x:auto;white-space:nowrap}
.dv-list{display:flex;flex-direction:column;gap:4px;max-height:220px;overflow-y:auto;font-size:12.5px}.dv-it{display:flex;gap:6px;align-items:center;background:#1b1f27;border-radius:8px;padding:6px 8px}.dv-it span{flex:1;min-width:0;overflow-wrap:anywhere}.dv-it button{flex:none;border:1px solid #333a47;background:#0b0d12;color:#fff;border-radius:8px;min-width:36px;min-height:34px;cursor:pointer;font-size:12px}
#dvT{position:fixed;left:50%;bottom:80px;transform:translateX(-50%) translateY(20px);z-index:2147483400;background:#111827;color:#fff;border:1px solid #f2a93b;padding:8px 14px;border-radius:10px;font:13px system-ui,sans-serif;opacity:0;transition:.2s;pointer-events:none}#dvT.on{opacity:1;transform:translateX(-50%)}`;document.head.appendChild(st)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
window.DEV={on:true,open,flags:FL};
})();
