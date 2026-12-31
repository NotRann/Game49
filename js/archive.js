/* archive.js — DOSSIER: the archive the personnel folders lie in. Universe: PCM_ORIGINAL.
   Navigation only: the landing page, personnel, SYN-RIV, units, papers, evidence, search, the way back. What it shows comes from archive_data.js, an open folder from archive_file.js.
   The parts of the older character page (#stage, #belt, #multi, tabs, sorting, ☰) are still the ones that work underneath; nothing else had to learn a new address.
   Every page inside adds one step to the browser's history (state.dz), so back, on the screen and on the phone, goes up one page and stands where it was left. Map: docs/DOSSIER_ARCHIVE.md */
(function(){'use strict';
const D=window.ARCD,F=window.ARCF,app=document.getElementById('app'),stage=document.getElementById('stage');if(!D||!F||!app||!stage||!window.DZ||!window.DZ2)return;
const G=D.G,T=D.T,B=document.body,E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>B.classList.contains('perf')||T(()=>matchMedia('(prefers-reduced-motion:reduce)').matches,false);
const NAV=[['per','บุคลากร','PERSONNEL'],['pair','SYN-RIV','PAIRED FILES'],['unit','หน่วย','UNITS'],['doc','เอกสาร','DOCUMENTS'],['evi','หลักฐาน','EVIDENCE']];
const PAR={file:'per',pairf:'pair',unitf:'unit'};
let S=[{s:'home'}],mine=0,ctl=null,drawn='';
const cur=()=>S[S.length-1],visible=()=>!B.classList.contains('hub-off');

/* ---- frame of the page ---- */
const R=document.createElement('section');R.id='dza';R.setAttribute('aria-label','DOSSIER');
R.innerHTML='<div class="a-bar"><button type="button" class="a-id" data-a="home" aria-label="หน้าแรกของคลัง"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 9h10l3 3h13v15H3z"/><path d="M8 18h16M8 22h10"/></svg><b>DOSSIER</b></button><nav class="a-cr" aria-label="ตำแหน่งในคลัง"></nav><div class="a-st"></div>'+
 '<form class="a-q" role="search"><input type="search" enterkeyhint="search" autocomplete="off" placeholder="ค้นหาชื่อ รหัส เลขแฟ้ม" aria-label="ค้นหาในคลัง"></form><button type="button" class="a-b" data-a="menu">เมนู</button><button type="button" class="a-b" data-a="out">หน้าหลัก</button></div><div class="a-body"></div>';
app.insertBefore(R,app.firstChild);app.classList.add('arc');B.classList.add('arc-on');
const body=R.querySelector('.a-body'),crumb=R.querySelector('.a-cr'),stat=R.querySelector('.a-st'),inp=R.querySelector('.a-q input');

/* ---- small parts ---- */
const im=(s,c)=>`<img src="${E(s)}" alt="" loading="lazy" decoding="async"${c?` class="${c}"`:''}>`;
const pips=r=>r.beta?'<span class="a-be">BETA</span>':`<span class="a-pp" role="img" aria-label="เอกสารลับที่เปิดแล้ว ${D.docs(r).filter(d=>d.secret&&d.open).length}/3">${D.docs(r).filter(d=>d.secret).map(d=>`<i class="${d.open?'on':''}"></i>`).join('')}</span>`;
const grade=r=>r.beta?'':T(()=>G('gradeO')(r.p.ov),'');
const folder=r=>`<button type="button" class="a-f g${r.gen}${r.beta?' be':''}${r.uniq?' un':''}" data-p="${E(r.name)}"><span class="tb">${r.fav?'★ ':''}${E(r.call)}</span><span class="fr">${im(r.th)}${r.cmd?'<em>ผู้บังคับบัญชา</em>':''}</span><span class="nm">${E(r.real)}</span><span class="ft"><span>${r.no}</span>${pips(r)}</span></button>`;
const cs=(r,x)=>`<button type="button" class="a-row" data-p="${E(r.name)}"${x&&x.k?` data-k="${x.k}"`:''}>${im(r.th)}<span><b>${E(r.call)}</b><small>${E(r.real)}</small></span><em>${x&&x.t?x.t:E(r.no)}</em></button>`;
const dst=d=>d.secret&&d.r.beta?'<em class="ok">BETA ฉบับชั่วคราว</em>':!d.secret?'<em class="ok">เปิดอ่านได้</em>':d.open?'<em class="ok">CLEARED</em>':`<em class="no">ล็อก ${d.have}/${d.need}</em>`;
const drow=d=>`<button type="button" class="a-doc${d.open?'':' shut'}${d.secret?' sx':''}" data-p="${E(d.r.name)}" data-k="${d.k}"><span class="dn">${d.no}</span><span class="dt"><b>${D.KIND[d.k].th}</b><small>${E(d.r.call)}, ${E(d.r.real)}</small>${d.open?'':`<small class="wh"><span>ต้อง</span> <span>${E(d.what)}</span></small>`}</span>${dst(d)}</button>`;
const chip=(a,v,t,on)=>`<button type="button" class="a-c" data-s="${a}" data-v="${E(v)}" aria-pressed="${!!on}">${t}</button>`;
const head=(t,e,x)=>`<div class="a-h"><h1>${t}</h1>${e?`<p>${e}</p>`:''}${x||''}</div>`;
const none=t=>`<p class="a-no">${t}</p>`;
const more=(n,all)=>n<all?`<button type="button" class="a-more" data-s="n" data-v="${n+60}">แสดงเพิ่ม (เหลือ ${all-n})</button>`:'';
const pairT=o=>o.n?`${o.ic} ${E(o.n)}`:o.tag?E(o.tag):o.k==='SYN'?'คู่หู':'คู่ปรับ';
const pairCard=o=>`<button type="button" class="a-pr ${o.k.toLowerCase()}${o.beta?' be':''}" data-r="${E(o.id)}"><span class="no">${o.no}</span><span class="tw">${im(o.a.th)}${im(o.b.th)}<i aria-hidden="true"></i></span><span class="nm"><b>${E(o.a.call)}</b><b>${E(o.b.call)}</b></span><small>${pairT(o)}${o.beta?' <span class="a-be">BETA</span>':''}</small></button>`;

/* ---- pages ---- */
const PG={
 home(){const A=D.all(),n=D.count(),rc=D.recent(),fr=D.fresh(5),fd=D.found(5),cmd=A.R.filter(r=>r.cmd&&!r.hid).sort((a,b)=>a.cmd-b.cmd),uq=A.R.filter(r=>r.uniq&&!r.hid);
  /* what lies open on the desk: the seal that is nearly broken, else what was read last, else a file of the day */
  const nr=D.nearest(),day=A.R.filter(r=>!r.beta&&!r.uniq&&!r.hid&&r.p.cat!=='ญ'),r=nr?nr.r:rc.length?rc[0].r:day[Math.floor((Date.now()+7*36e5)/864e5)%Math.max(1,day.length)],why=nr?`<span>ใกล้ปลดผนึก</span> ${D.KIND[nr.k].en} ${nr.have}/${nr.need}`:rc.length?'อ่านค้างไว้':'แฟ้มประจำวัน',ds=r?D.docs(r):[];
  const cnt={per:A.R.length,pair:D.pairs().length,unit:D.units().length,doc:A.R.reduce((a,x)=>a+D.docs(x).length,0),evi:D.photos().length};
  return`<div class="h-g"><nav class="h-cab" aria-label="ลิ้นชักของคลัง">${NAV.map(([k,t,e])=>`<button type="button" class="h-dr" data-go="${k}"><span class="pl"><b>${t}</b>${e===t?'':`<small>${e}</small>`}</span><span class="nn">${cnt[k]}</span><i aria-hidden="true"></i></button>`).join('')}</nav>
  <div class="h-m">${r?`<section class="h-op" aria-label="แฟ้มบนโต๊ะ"><div class="lf"><span class="tb">${E(r.no)}</span><div class="ph">${im(r.img)}</div></div><div class="pg"><span class="st" aria-hidden="true">CLASSIFIED</span><p class="wy">${why}</p><h2>${E(r.call)}</h2><p class="nm">${E(r.real)}${r.unit?`, ${E(r.unit)}`:''}</p><ul>${ds.map(d=>`<li class="${d.open?'':'no'}"><button type="button" data-p="${E(r.name)}" data-k="${d.k}"><span>${D.KIND[d.k].th}</span><i></i>${d.open?'<em>อ่านได้</em>':`<em>ล็อก ${d.have}/${d.need}</em>`}</button></li>`).join('')}</ul><button type="button" class="a-go" data-p="${E(r.name)}">เปิดแฟ้ม</button></div></section>`:''}
  ${cmd.length||uq.length?`<section class="h-dw"><h3>แฟ้มสำคัญ<small>ผู้บังคับบัญชา ${cmd.length} คน${uq.length?` และตัวลับที่พบแล้ว ${uq.length}`:''}</small></h3><div class="rl">${uq.concat(cmd).map((x,i)=>`<button type="button" class="h-t${x.uniq?' un':''}" data-p="${E(x.name)}" style="--i:${i}"><span>${E(x.call)}</span>${im(x.th)}</button>`).join('')}<div class="h-fr" aria-hidden="true"><i></i></div></div></section>`:''}
  <div class="h-3"><section><h3>เปิดอ่านล่าสุด</h3>${rc.length?rc.slice(0,5).map(x=>cs(x.r,{k:x.k,t:x.k&&D.KIND[x.k]?D.KIND[x.k].th:''})).join(''):none('ยังไม่ได้เปิดแฟ้มใด เลือกลิ้นชักเพื่อเริ่ม')}</section>
  <section><h3>เปิดได้แล้ว ยังไม่ได้อ่าน</h3>${fr.length?fr.map(d=>cs(d.r,{k:d.k,t:D.KIND[d.k].th})).join(''):none(n.full?'เปิดสิทธิ์ครบทุกแฟ้มแล้ว':'ชนะ Brawl หรือเก็บมาสเตอรีเพื่อเปิดเอกสารลับ')}</section>
  <section><h3>เพิ่งปลดผนึก</h3>${fd.length?fd.map(x=>cs(x.r,{k:x.k,t:x.t})).join(''):none('ยังไม่มีผนึกที่ถูกเปิด')}</section></div>
  <div class="h-ft"><button type="button" data-a="key">เกณฑ์การประเมิน</button><button type="button" data-a="cmp">เทียบตัวต่อตัว</button><button type="button" data-a="code">รหัสลับ</button><button type="button" data-a="inst">วิธีติดตั้งบนมือถือ</button></div></div></div>`},
 per(q){const A=D.all(),O=G('O')||{},v=O.view||'single',CL=G('BR_CLS')||{},c=A.cats.some(x=>x.c===q.cat)?q.cat:q.cat=T(()=>G('cat'),'')||A.cats[0].c,g=A.cats.find(x=>x.c===c),gens=[...new Set(A.R.map(r=>r.gen))].sort(),mg=/^50/.test(c)?'50':c==='48'?'48':'49',so=q.so||'orig',only=!!window.WIN_ONLY||!!T(()=>G('WIN_ONLY'),0);
  let L=A.R.filter(r=>r.cat===c&&!r.hid);const hid=A.R.filter(r=>r.hid).length;if(only)L=L.filter(r=>r.cmd);if(q.cls)L=L.filter(r=>r.cls===q.cls);if(q.fav)L=L.filter(r=>r.fav);if(q.un)L=L.filter(r=>D.docs(r).some(d=>d.secret&&d.open));
  if(so==='ov')L=L.slice().sort((a,b)=>b.p.ov-a.p.ov||a.i-b.i);else if(so!=='orig')L=L.slice().sort((a,b)=>b.p.s[+so]-a.p.s[+so]||b.p.ov-a.p.ov);L=L.filter(r=>r.fav).concat(L.filter(r=>!r.fav));
  const bt=/^50/.test(c)||c==='β';
  return head('บุคลากร',`${g?`<span>${E(g.n)}</span> `:''}<span>${L.length} แฟ้ม</span>`)+`<div class="a-fl"><div class="a-seg">${gens.map(x=>chip('gen',x,'PCM'+x,x===mg)).join('')}</div><div class="a-seg">${A.cats.filter(x=>(/^50/.test(x.c)?'50':x.c==='48'?'48':'49')===mg).map(x=>chip('cat',x.c,`${E(x.n)} <small>${A.R.filter(r=>r.cat===x.c).length}</small>`,x.c===c)).join('')}</div>
  <div class="a-seg" role="group" aria-label="มุมมอง">${[['single','แฟ้ม'],['grid','การ์ด'],['list','ตารางคะแนน']].map(([k,t])=>chip('view',k,t,k===v)).join('')}</div>
  ${v==='single'?`<select data-s="cls" aria-label="สายงาน"><option value="">ทุกสายงาน</option>${Object.keys(CL).map(k=>`<option value="${k}"${q.cls===k?' selected':''}>${E(CL[k].n)}</option>`).join('')}</select>${bt?'':chip('un',q.un?'':1,'มีเอกสารลับเปิดแล้ว',q.un)}${chip('fav',q.fav?'':1,'★ ปักหมุด',q.fav)}`:''}
  ${bt?'':`<select data-s="so" aria-label="เรียงลำดับ">${[['orig','ลำดับเดิม'],['ov','คะแนนรวม'],['0','Academic'],['1','Muscle'],['2','Military'],['3','Social'],['4','Workskill']].map(([k,t])=>`<option value="${k}"${so===k?' selected':''}>${t}</option>`).join('')}</select>`}
  ${only?'<button type="button" class="a-c" data-a="win" aria-pressed="true">เฉพาะผู้บังคับบัญชา ✕</button>':''}${hid?`<button type="button" class="a-c" data-a="unhide">ซ่อนไว้ ${hid} คน แสดงทั้งหมด</button>`:''}</div>`+(v==='single'?L.length?`<div class="a-gr">${L.map(folder).join('')}</div>`:none('ไม่มีแฟ้มที่ตรงกับตัวกรอง'):'<div class="a-mu"></div>')},
 pair(q){const t=q.t||'SYN',P=D.pairs().filter(o=>!o.a.hid&&!o.b.hid),k=q.g||'49',L=P.filter(o=>o.k===t&&(k==='β'?o.beta:!o.beta)&&(!q.reg||o.reg)),c=(x,b)=>P.filter(o=>o.k===x&&o.beta===b).length,n=q.n||60;
  return head('SYN-RIV','แฟ้มคู่: SYN คือคู่ที่เสริมกัน RIV คือคู่ปรับ')+`<div class="a-fl"><div class="a-seg">${chip('t','SYN',`SYN <small>${c('SYN',k==='β')}</small>`,t==='SYN')}${chip('t','RIV',`RIV <small>${c('RIV',k==='β')}</small>`,t==='RIV')}</div><div class="a-seg">${chip('g','49',`รุ่น 49 <small>${c(t,false)}</small>`,k==='49')}${chip('g','β',`BETA <small>${c(t,true)}</small>`,k==='β')}</div></div>${k==='β'?'<p class="a-nt">คู่ BETA อยู่ในช่วงประเมินผล ยังไม่มีข้อมูลรายบุคคลหรือผลเปรียบเทียบ</p>':''}`+(L.length?`<div class="a-pg">${L.slice(0,n).map(pairCard).join('')}</div>${more(n,L.length)}`:none('ไม่มีแฟ้มคู่ในหมวดนี้'))},
 pairf(q){const o=D.pairs().find(x=>x.id===q.id);if(!o)return none('ไม่พบแฟ้มคู่นี้');const both=!o.beta&&o.a.p.s&&o.b.p.s,ST=[['Academic','วิชาการ'],['Muscle','กำลังกาย'],['Military','ความเป็นทหาร'],['Social','สังคม'],['Workskill','การทำงาน']],gr=v=>T(()=>G('gradeO')(+v),''),CL=G('BR_CLS')||{};
  const side=(r,m)=>`<section class="s"><button type="button" class="ph" data-p="${E(r.name)}" aria-label="เปิดแฟ้ม ${E(r.call)}">${im(r.img)}</button><h2>${E(r.call)}</h2><p>${E(r.real)}</p><dl><dt>แฟ้ม</dt><dd>${r.no}</dd><dt>รุ่น</dt><dd>PCM${r.gen}</dd>${r.unit?`<dt>หน่วย</dt><dd>${E(r.unit)}</dd>`:''}${CL[r.cls]?`<dt>สายงาน</dt><dd>${E(CL[r.cls].n)}</dd>`:''}${m?`<dt>ท่าต่อคู่ปรับ</dt><dd>${E(m)}</dd>`:''}</dl><button type="button" class="a-go" data-p="${E(r.name)}">เปิดแฟ้ม</button></section>`;
  const rel=(r,x)=>D.pairsOf(r.name).filter(z=>z.id!==o.id).slice(0,8),A=rel(o.a),Bq=rel(o.b);
  return`<article class="p-f ${o.k.toLowerCase()}"><div class="p-h"><span>${o.no}</span><b>${o.k==='SYN'?'COORDINATION':'FRICTION'}</b><span>${o.beta?'BETA':o.reg?'ขึ้นทะเบียนในแฟ้ม':'จาก Codex'}</span></div><div class="p-2">${side(o.a,o.ma)}<div class="p-x"><i aria-hidden="true"></i><b>${o.k}</b><h1>${pairT(o)}</h1>${o.d&&!o.beta?`<p>${E(o.d)}</p>`:''}${o.reg?`<p class="di">${o.ab&&o.ba?'ระบุตรงกันทั้งสองฝ่าย':`ระบุโดย <span>${E((o.ab?o.a:o.b).call)}</span>`}</p>`:''}</div>${side(o.b,o.mb)}</div>
  ${both?`<section class="p-c"><h3>ความต่างของทั้งคู่</h3><table>${ST.map((s,i)=>{const a=+o.a.p.s[i],b=+o.b.p.s[i];return`<tr><td class="${a>b?'w':''}">${gr(a)} <small>${a.toFixed(1)}</small></td><td><u class="l"><i style="width:${a/5*100}%"></i></u></td><th>${s[1]}</th><td><u><i style="width:${b/5*100}%"></i></u></td><td class="${b>a?'w':''}">${gr(b)} <small>${b.toFixed(1)}</small></td></tr>`}).join('')}</table></section>`:o.beta?'<p class="p-w">คู่ BETA อยู่ในช่วงประเมินผล ยังไม่มีข้อมูลเปรียบเทียบ</p>':''}
  <section class="p-d"><h3>เอกสารที่เกี่ยวข้อง</h3>${[o.a,o.b].flatMap(r=>[D.doc(r,'net'),D.doc(r,'field')||D.doc(r,'bio')]).filter(Boolean).map(drow).join('')}</section>
  ${A.length||Bq.length?`<section class="p-r"><h3>แฟ้มคู่อื่นของทั้งสอง</h3><div class="a-pg">${[...new Map(A.concat(Bq).map(z=>[z.id,z])).values()].map(pairCard).join('')}</div></section>`:''}</article>`},
 unit(){return head('หน่วย','หมวดและทีมที่แต่ละแฟ้มสังกัด')+`<div class="u-g">${D.units().map(u=>`<button type="button" class="u-c" data-u="${E(u.w)}">${window.SQ?SQ.logo(u.w,74):''}<span><b>${E(u.w)}</b>${u.lead?`<small>หัวหน้าหมวด <span>${E(u.lead.call)}</span></small>`:''}<small>${u.L.length} คน${u.T.size>1?` ใน ${u.T.size} ทีม`:''}</small></span></button>`).join('')}</div>`},
 unitf(q){const u=D.units().find(x=>x.w===q.w);if(!u)return none('ไม่พบหน่วยนี้');const role={plt:'หัวหน้าหมวด',tl:'หัวหน้าหน่วย',mem:'ลูกทีม'};
  return`<div class="u-h">${window.SQ?SQ.logo(u.w,112):''}<div><h1>${E(u.w)}</h1><p>${u.L.length} คน${u.T.size>1?` ใน ${u.T.size} ทีม`:''}${u.L.every(r=>r.beta)?' <span class="a-be">BETA</span>':''}</p></div></div>${[...u.T].sort((a,b)=>a[0]-b[0]).map(([t,L])=>`<section class="u-t"><h3>${t?`ทีม ${t}`:'ปฏิบัติงานเดี่ยว'}</h3><div>${L.filter(r=>!r.hid).map(r=>cs(r,{t:role[r.role]||''})).join('')}</div></section>`).join('')}`},
 doc(q){const A=D.all(),R=A.R.filter(r=>!r.hid),al=R.flatMap(D.docs);
  if(!q.k){const sh=k=>{const L=al.filter(d=>d.k===k);return L.length?`<button type="button" class="d-s${D.KIND[k].gate?' sx':''}" data-s="k" data-v="${k}"><i aria-hidden="true"></i><b>${D.KIND[k].th}</b><small>${D.KIND[k].en}</small><em>${D.KIND[k].gate?`เปิดแล้ว ${L.filter(d=>d.open&&!d.r.beta).length} จาก ${L.filter(d=>!d.r.beta).length}`:`${L.length} ฉบับ`}</em></button>`:''};
   return head('เอกสาร','เลือกชนิดเอกสาร แล้วเลือกเจ้าของแฟ้ม')+`<section class="d-g"><h3>เอกสารในแฟ้ม</h3><div>${D.OPEN.map(sh).join('')}</div></section><section class="d-g"><h3>เอกสารลับ</h3><div>${D.SECRET.map(sh).join('')}</div></section>`}
  const K=D.KIND[q.k],n=q.n||60,cat=q.cat||'';let L=al.filter(d=>d.k===q.k);const all=L;if(cat)L=L.filter(d=>d.r.cat===cat);if(q.st)L=L.filter(d=>d.open===(q.st==='o'));if(K.gate)L=L.slice().sort((a,b)=>a.r.beta-b.r.beta||b.open-a.open||b.have/(b.need||1)-a.have/(a.need||1));
  return head(K.th,K.gate?`เปิดแล้ว ${all.filter(d=>d.open&&!d.r.beta).length} จาก ${all.filter(d=>!d.r.beta).length} ฉบับ`:`${all.length} ฉบับ`)+`<div class="a-fl"><button type="button" class="a-c" data-s="k" data-v="">ชนิดอื่น</button><select data-s="cat" aria-label="หมวด"><option value="">ทุกหมวด</option>${A.cats.filter(c=>all.some(d=>d.r.cat===c.c)).map(c=>`<option value="${E(c.c)}"${c.c===cat?' selected':''}>${E(c.n)}</option>`).join('')}</select>${K.gate?`<div class="a-seg">${[['','ทั้งหมด'],['o','เปิดแล้ว'],['x','ยังล็อก']].map(([v,t])=>chip('st',v,t,(q.st||'')===v)).join('')}</div>`:''}</div>`+(L.length?`<div class="d-l">${L.slice(0,n).map(drow).join('')}</div>${more(n,L.length)}`:none('ไม่มีเอกสารที่ตรงกับตัวกรอง'))},
 evi(q){const t=q.t||'ph',A=D.all();const tabs=`<div class="a-fl"><div class="a-seg">${chip('t','ph','ภาพถ่าย',t==='ph')}${chip('t','se','ผนึกลับ',t==='se')}</div>${t==='ph'?`<select data-s="cat" aria-label="หมวด"><option value="">ทุกหมวด</option>${A.cats.map(c=>`<option value="${E(c.c)}"${c.c===q.cat?' selected':''}>${E(c.n)}</option>`).join('')}</select>${chip('va',q.va?'':1,'เฉพาะร่าง',q.va)}`:''}</div>`;
  if(t==='se'){const s=D.seals(),c=(r,o)=>{const a=D.artOf(r);return`<button type="button" class="e-s${o?' on':''}" data-p="${E(r.name)}" data-k="psy">${im(r.th)}<span><small>${E(a.en)}</small><b>${E(a.th)}</b><small>${E(r.call)}</small></span><em>${o?'เปิดผนึกแล้ว':'พร้อมเปิดผนึก'}</em></button>`};
   return head('หลักฐาน','ผนึกท้ายประวัติทางจิตวิทยา')+tabs+(s.done.length+s.ready.length?`<div class="e-l">${s.ready.map(r=>c(r)).join('')}${s.done.map(r=>c(r,1)).join('')}</div>`:none('ยังไม่มีผนึกที่เปิดได้'))+(s.shut?`<p class="a-nt">อีก ${s.shut} ผนึกยังปิดอยู่ เปิดได้เมื่อสะสมแต้มของตัวละครนั้นครบ 14 แต้ม</p>`:'')}
  let L=D.photos();if(q.cat)L=L.filter(x=>x.r.cat===q.cat);if(q.va)L=L.filter(x=>x.f);const n=q.n||60;
  return head('หลักฐาน',`ภาพถ่าย ${L.length} ภาพ`)+tabs+(L.length?`<div class="e-g">${L.slice(0,n).map((x,i)=>`<button type="button" class="e-p" data-ph="${i}">${im(x.th)}<span>${x.no}</span><b>${E(x.t)}</b></button>`).join('')}</div>${more(n,L.length)}`:none('ไม่มีภาพที่ตรงกับตัวกรอง'))},
 find(q){const r=D.search(q.q),N=24;if(!r)return head('ค้นหา','พิมพ์ชื่อ callsign เลขแฟ้ม หน่วย ชนิดเอกสาร หรือสายงาน');const n=r.ppl.length+r.pr.length+r.un.length+r.dc.length,sec=(k,t,L,h,c)=>L.length?`<section class="s-g"><h3>${t} <small>${L.length}</small></h3><div class="${c}">${L.slice(0,q['m'+k]?400:N).map(h).join('')}</div>${L.length>N&&!q['m'+k]?`<button type="button" class="a-more" data-s="m${k}" data-v="1">แสดงทั้งหมด ${L.length}</button>`:''}</section>`:'';
  return head('ผลการค้นหา',n?`พบ ${n} รายการ`:'')+(n?sec('p','บุคลากร',r.ppl,x=>cs(x),'s-l')+sec('u','หน่วย',r.un,u=>`<button type="button" class="a-row" data-u="${E(u.w)}">${window.SQ?SQ.logo(u.w,44):''}<span><b>${E(u.w)}</b><small>${u.L.length} คน</small></span></button>`,'s-l')+sec('d','เอกสาร',r.dc,drow,'d-l')+sec('r','SYN-RIV',r.pr,pairCard,'a-pg'):none('ไม่พบรายการนี้ ลองใช้ชื่อต้น callsign หรือเลขแฟ้ม'))},
 file(){return''}};

/* ---- where one is ---- */
function crumbs(){const q=cur(),s=q.s,o=[];const add=(t,a)=>o.push(a?`<button type="button" ${a}>${t}</button>`:`<b aria-current="page">${t}</b>`),top=PAR[s]||s,nv=NAV.find(n=>n[0]===top);
 if(s==='home')add('คลังข่าวกรอง');else{if(nv)add(nv[1],s===top&&!(s==='doc'&&q.k)?'':`data-go="${top}"`);
  if(s==='doc'&&q.k)add(D.KIND[q.k].th);if(s==='find')add('ค้นหา');if(s==='unitf')add(E(q.w));if(s==='pairf'){const p=D.pairs().find(x=>x.id===q.id);add(p?p.no:'')}
  if(s==='file'){const r=D.rec(q.n),f=!r&&D.all().form(q.n),b=r||f&&f[0];if(b){add(E(b.catN),`data-go="per" data-cat="${E(b.cat)}"`);if(f){add(E(b.call),`data-p="${E(b.name)}"`);add(E(q.n))}else add(E(b.call))}}}
 crumb.innerHTML=o.join('<i aria-hidden="true">/</i>');crumb.scrollLeft=9999;
 const n=D.count();stat.innerHTML=s==='file'?`<button type="button" class="a-b" data-a="prev" aria-label="แฟ้มก่อนหน้า">‹</button><span>${E((document.getElementById('pos')||{}).textContent||'')}</span><button type="button" class="a-b" data-a="next" aria-label="แฟ้มถัดไป">›</button>`:`<span class="ac${n.full?' f':''}" title="เอกสารลับที่เปิดแล้ว">${n.full?'FULL ACCESS':`เอกสารลับ ${n.open}/${n.all}`}</span>`}

/* ---- drawing ---- */
const bar=()=>app.style.setProperty('--bar',R.querySelector('.a-bar').offsetHeight+'px');addEventListener('resize',bar);
function draw(keep){const q=cur();if(!mine)D.all(1);R.dataset.s=q.s;app.dataset.s=q.s;B.classList.toggle('arc-list',q.s!=='file');B.classList.toggle('arc-file',q.s==='file');
 if(q.s!=='file'){ctl=null;if(stage.querySelector('.dz')){stage.replaceChildren();B.classList.remove('dz-on')}
  body.innerHTML=PG[q.s](q);if(q.s!==drawn&&!calm()){body.classList.remove('in');void body.offsetWidth;body.classList.add('in')}
  if(q.s==='per'&&(G('O')||{}).view!=='single')older(q)}
 else{body.innerHTML='';openFile(q)}
 crumbs();bar();if(document.activeElement!==inp)inp.value=q.s==='find'?q.q||'':'';drawn=q.s;if(!keep)scrollTo(0,q.y||0)}
/* the older card view and score table draw themselves into #multi, with their own sorting */
function older(q){const sr=document.getElementById('sort'),qi=document.getElementById('q');qi.value='';sr.value=q.so||'orig';quiet(()=>window.setCat(q.cat));}
/* something of the older page, without it counting as a visit; its address stays ours */
function quiet(f){const st=history.state,u=location.href;mine++;try{f()}finally{mine--;try{history.replaceState(st,'',u)}catch(e){}}}

/* ---- a folder ---- */
function find(n){const r=D.rec(n);if(r)return{r,p:r.p};const f=D.all().form(n);return f?{r:f[0],p:f[1].p,form:f[1]}:null}
function openFile(q){const x=find(q.n);if(!x){body.innerHTML=none('แฟ้มนี้ยังไม่อยู่ในรายการที่เปิดได้');return}
 quiet(()=>{const qi=document.getElementById('q'),so=document.getElementById('sort'),V=()=>G('view')||[],s0=q.so||'orig';if(qi.value)qi.value='';if(so.value!==s0)so.value=s0;
  if(G('cat')!==x.r.cat||!V().some(v=>v.i===x.r.i))window.setCat(x.r.cat);
  if(!V().some(v=>v.i===x.p.i)){/* a variant, or somebody the filter left out */window.__arcP=x.p;(0,eval)('view=view.concat(window.__arcP)');delete window.__arcP}});
 window.show(x.p.i,true)}
function dress(i){const el=stage.querySelector('.dz');if(!el||el.dataset.af)return;const q=cur(),p=(G('view')||[]).find(v=>v.i===i);if(!p)return;const x=find(p.name);if(!x)return;
 if(q.n!==p.name){q.n=p.name;q.y=0;scrollTo(0,0)}
 ctl=F.frame(el,{r:x.r,form:x.form,want:q.k,on:(k,first)=>{q.k=k;D.read(q.n,k);if(!first){const s=el.querySelector('.arf-s'),h=R.querySelector('.a-bar').offsetHeight,t=s.getBoundingClientRect().top;if(t<h-4)scrollBy(0,t-h-6)}},
  pair:id=>go({s:'pairf',id}),unit:w=>go({s:'unitf',w}),own:()=>go({s:'file',n:x.r.name})});crumbs();bar();T(()=>G('measure')());}

/* ---- moving ---- */
function go(q,o){o=o||{};if(!o.same)cur().y=scrollY;if(o.same)S[S.length-1]=q;else if(S.length>20){/* a browser keeps 50 steps at most and throws away the oldest, which are the way out: from here on the oldest page inside is given up instead */S.splice(1,1);S.push(q)}else{S.push(q);const h=history.state||{};try{history.pushState({pcm:1,away:1,d:(h.d||0)+1,dz:S.length-1},'')}catch(e){}}draw(o.keep)}
function set(v){Object.assign(cur(),v);draw(true)}
function home(){if(S.length<2)return draw();const n=S.length-1;S=[S[0]];try{const h=history.state;if(h&&h.dz===n){hop=1;history.go(-n);setTimeout(()=>hop=0,500)}}catch(e){}S[0].y=0;draw()}
let hop=0;
/* registered before the main menu's own listener: a step inside the archive ends here, the first page lets it through and it leads to the menu */
addEventListener('popstate',e=>{if(hop){hop=0;e.stopImmediatePropagation();return}if(!visible())return;const h=history.state||{},n=h.dz||0;
 if(lb){shut();e.stopImmediatePropagation();try{history.pushState({pcm:1,away:1,d:(h.d||0)+1,dz:S.length-1},'')}catch(x){}return}
 if(S.length<2||(!n&&!h.away&&window.PCM&&PCM.hq))return;e.stopImmediatePropagation();if(n>S.length-1)return;S.length=n+1;draw()});
/* opened from the main menu: the first page. Back from something that lay over the archive: where one was */
addEventListener('hubon',()=>{const n=(history.state&&history.state.dz)||0;if(!n){S=[{s:'home'}];draw()}else{S.length=Math.min(S.length,n+1);D.reset();draw(true)}});

/* ---- a photograph under the lamp ---- */
let lb=null;
function look(L,i){shut();const x=L[i];lb=document.createElement('div');lb.className='e-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',x.t);
 lb.innerHTML=`<figure><img src="${E(x.img)}" alt="${E(x.t)}"><figcaption><small>${x.no}</small><b>${E(x.t)}</b><span>${E(x.r.call)}, ${E(x.r.catN)}</span><div><button type="button" class="a-b" data-l="-1" aria-label="ภาพก่อนหน้า">‹</button><button type="button" class="a-b" data-l="1" aria-label="ภาพถัดไป">›</button><button type="button" class="a-go" data-l="f">เปิดแฟ้ม</button><button type="button" class="a-b" data-l="x">ปิด</button></div></figcaption></figure>`;
 lb.onclick=e=>{const b=e.target.closest('[data-l]');if(!b){if(e.target===lb)shut();return}const v=b.dataset.l;if(v==='x')shut();else if(v==='f'){shut();go({s:'file',n:x.f?x.f.name:x.r.name,k:'id'})}else look(L,(i+ +v+L.length)%L.length)};
 lb._k=d=>look(L,(i+d+L.length)%L.length);B.appendChild(lb);lb.querySelector('[data-l=x]').focus()}
function shut(){if(lb){lb.remove();lb=null}}

/* ---- hands ---- */
const press=id=>{const b=document.getElementById(id);b&&b.click()};
const ACT={home,menu:()=>press('hmMenuBtn'),out:()=>press('homeBtn'),prev:()=>window.step(-1),next:()=>window.step(1),cmp:()=>press('cmpBtn'),code:()=>press('codeBtn'),inst:()=>press('instBtn'),
 win:()=>press('winBtn'),unhide:()=>{press('showHid');D.reset();draw(true)},key:()=>{const o=body.querySelector('.h-key');if(o)return o.remove();const d=document.createElement('div');d.className='h-key';document.querySelectorAll('#app>.legend,#app>.explain').forEach(e=>d.appendChild(e.cloneNode(true)));body.querySelector('.h-ft').after(d);d.scrollIntoView({block:'nearest'})}};
R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!R.contains(b))return;const d=b.dataset;
 if(d.a)return ACT[d.a]&&ACT[d.a]();
 if(d.go){const back=S.length>1&&S[S.length-2].s===d.go&&(!d.cat||S[S.length-2].cat===d.cat);if(back&&history.state&&history.state.dz===S.length-1)return history.back();return go(d.cat?{s:d.go,cat:d.cat}:{s:d.go})}
 if(d.p!=null)return go({s:'file',n:d.p,k:d.k||'id',so:cur().s==='per'?cur().so:''});
 if(d.r)return go({s:'pairf',id:d.r});if(d.u)return go({s:'unitf',w:d.u});
 if(d.ph!=null){const q=cur();let L=D.photos();if(q.cat)L=L.filter(x=>x.r.cat===q.cat);if(q.va)L=L.filter(x=>x.f);return look(L,+d.ph)}
 if(d.s)return pick(d.s,d.v)});
R.addEventListener('change',e=>{const t=e.target;if(t.tagName==='SELECT'&&t.dataset.s)pick(t.dataset.s,t.value)});
function pick(k,v){const q=cur();
 if(k==='gen'){const c=T(()=>localStorage.getItem('g49gen'+v),''),A=D.all().cats.filter(x=>(/^50/.test(x.c)?'50':x.c==='48'?'48':'49')===v);return set({cat:A.some(x=>x.c===c)?c:A[0].c,cls:'',un:'',fav:''})}
 if(k==='cat'&&q.s==='per'){if(v==='48'&&!T(()=>G('kbAcked')(),true)){const b=document.querySelector('.tabs button[data-c="48"]');b&&b.click();return}try{localStorage.setItem('g49gen'+(/^50/.test(v)?'50':'49'),v)}catch(e){}}
 if(k==='view'){const O=G('O');O.view=v;quiet(()=>T(()=>G('applyOpts')(false)));document.getElementById('multi').innerHTML='';return set({})}
 if(k==='k')return v?go({s:'doc',k:v}):S.length>1&&S[S.length-2].s==='doc'?history.back():go({s:'doc'},{same:1});
 set(k==='n'?{n:+v}:Object.assign({[k]:v},k[0]==='m'?{}:{n:0}))}
R.querySelector('.a-q').addEventListener('submit',e=>{e.preventDefault();inp.blur()});
inp.addEventListener('input',()=>{const v=inp.value;if(cur().s==='find'){cur().q=v;cur().y=0;draw(true)}else if(v.trim())go({s:'find',q:v},{keep:1})});
/* a card or a line of the older views opens the folder in the archive */
document.getElementById('multi').addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;e.stopImmediatePropagation();const p=(G('view')||[]).find(v=>v.i===+t.dataset.i);if(p)go({s:'file',n:p.name,k:'id',so:document.getElementById('sort').value})},true);
document.getElementById('multi').addEventListener('click',()=>{if(cur().s==='per'){const v=document.getElementById('sort').value,o=R.querySelector('select[data-s=so]');cur().so=v;if(o)o.value=v}});
/* links inside a folder: another person is another folder, one page further. Somebody who has not been found stays unnamed */
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-go]');if(!b||!stage.contains(b))return;e.preventDefault();e.stopImmediatePropagation();const n=b.dataset.go;if(find(n)){if(n!==cur().n)go({s:'file',n,k:'id'})}else say('แฟ้มนี้ยังไม่ถูกพบ')},true);
let tt=0;function say(t){let o=document.getElementById('a-say');if(!o){o=document.createElement('div');o.id='a-say';o.setAttribute('role','status');B.appendChild(o)}o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),2400)}
document.addEventListener('keydown',e=>{if(!visible())return;if(lb){if(e.key==='Escape')shut();else if(e.key==='ArrowRight')lb._k(1);else if(e.key==='ArrowLeft')lb._k(-1);else return;e.preventDefault();e.stopImmediatePropagation();return}
 if(e.key==='/'&&!/input|select|textarea/i.test(e.target.tagName)){e.preventDefault();inp.focus()}},true);

/* ---- the older page knocks: show(), setCat(), step() keep working for everybody who calls them ---- */
const show0=window.show,cat0=window.setCat,step0=window.step;
window.ARC={wants:()=>cur().s==='file'&&!mine&&visible(),open:(n,k)=>{if(find(n)){go({s:'file',n,k:k||'id'});return true}return false},go:(s,x)=>go(Object.assign({s},x)),home,back:()=>history.back(),state:()=>({...cur(),depth:S.length-1}),turn:k=>ctl&&ctl.turn(k),draw};
const show9=function(i,an){const r=show0.apply(this,arguments);if(mine)return r;if(cur().s==='file')dress(i);else if(an!==false&&visible()&&B.classList.contains('started')){const p=(G('view')||[]).find(v=>v.i===i);if(p)go({s:'file',n:p.name,k:'id'})}return r};
const cat9=function(c){const r=cat0.apply(this,arguments);if(!mine&&visible()&&B.classList.contains('started')){if(cur().s==='per')set({cat:c});else go({s:'per',cat:c})}return r};
const step9=function(d){if(cur().s==='file')return step0.apply(this,arguments)};
try{window.show=show9;show=show9;window.setCat=cat9;setCat=cat9;window.step=step9;step=step9}catch(e){}
draw();
})();
