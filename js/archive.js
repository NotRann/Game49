/* archive.js — DOSSIER: the archive the personnel folders lie in. Universe: PCM_ORIGINAL.
   Navigation only: the landing page, personnel, SYN-RIV, units, events, papers, evidence, search, the way back. What it shows comes from archive_data.js, an open folder from archive_file.js.
   The parts of the older character page (#stage, #belt, #multi, tabs, sorting, ☰) are still the ones that work underneath; nothing else had to learn a new address.
   Every page inside adds one step to the browser's history (state.dz), so back, on the screen and on the phone, goes up one page and stands where it was left. Map: docs/DOSSIER_ARCHIVE.md */
(function(){'use strict';
const D=window.ARCD,F=window.ARCF,app=document.getElementById('app'),stage=document.getElementById('stage');if(!D||!F||!app||!stage||!window.DZ||!window.DZ2)return;
const G=D.G,T=D.T,B=document.body,E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm=()=>B.classList.contains('perf')||T(()=>matchMedia('(prefers-reduced-motion:reduce)').matches,false);
const LO=w=>(window.UNIT_LORE||{})[w]||null;
const NAV=[['per','บุคลากร','PERSONNEL'],['pair','SYN-RIV','PAIRED FILES'],['unit','หน่วย','UNITS'],['evt','เหตุการณ์','EVENTS'],['doc','เอกสาร','DOCUMENTS'],['evi','หลักฐาน','EVIDENCE']];
const PAR={file:'per',pairf:'pair',unitf:'unit',evtf:'evt'};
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
/* how much of a biography can be read; one mark for each sealed line */
const pips=r=>{if(r.beta)return'<span class="a-be">BETA</span>';const l=D.lines(r);return l.all?`<span class="a-pp" role="img" aria-label="ชีวประวัติเปิดแล้ว ${l.open}/${l.all} บรรทัด">${Array.from({length:l.all},(_,i)=>`<i class="${i<l.open?'on':''}"></i>`).join('')}</span>`:'<span></span>'};
const newT='<i class="a-nw">ใหม่</i>';
const lang=()=>T(()=>PCM_LANG.get(),'th')==='en'?'en-GB':'th-TH',day=t=>T(()=>new Date(t).toLocaleDateString(lang(),{day:'numeric',month:'short',year:'numeric'}),'');
const grade=r=>r.beta?'':T(()=>G('gradeO')(r.p.ov),'');
let NW=new Set();/* who has something new; set when a page is drawn */
const folder=r=>`<button type="button" class="a-f g${r.gen}${r.beta?' be':''}${r.uniq?' un':''}" data-p="${E(r.name)}"><span class="tb">${r.fav?'★ ':''}${E(r.call)}</span><span class="fr">${NW.has(r)?newT:''}${im(r.th)}${r.cmd?'<em>ผู้บังคับบัญชา</em>':''}</span><span class="nm">${E(r.real)}</span><span class="ft"><span>${r.no}</span>${pips(r)}</span></button>`;
const cs=(r,x)=>`<button type="button" class="a-row" data-p="${E(r.name)}"${x&&x.k?` data-k="${x.k}"`:''}>${im(r.th)}<span><b>${E(r.call)}</b><small>${E(r.real)}</small></span><em>${x&&x.t?x.t:E(r.no)}</em></button>`;
const part=d=>d.k==='bio'?`${d.part[0]}/${d.part[1]} บรรทัด`:`พบแล้ว ${d.part[0]}/${d.part[1]}`;
const dst=d=>D.isNew(d.r,d.k)?'<em class="nw">ใหม่</em>':d.part&&!d.full?`<em class="no">${part(d)}</em>`:'<em class="ok">เปิดอ่านได้</em>';
const drow=d=>`<button type="button" class="a-doc${d.full?'':' pt'}" data-p="${E(d.r.name)}" data-k="${d.k}"><span class="dn">${d.no}</span><span class="dt"><b>${D.KIND[d.k].th}</b><small>${E(d.r.call)}, ${E(d.r.real)}</small>${d.left>0?`<small class="wh">บรรทัดถัดไปเปิดเมื่อชนะ Brawl อีก ${d.left} ครั้ง</small>`:''}</span>${dst(d)}</button>`;
/* one line of the log: a person's paper or a page of an event */
const lrow=(e,dt)=>e.ev?`<button type="button" class="a-row" data-e="${e.ev.k}" data-pg="${e.pg}">${im(`img/menu/${e.ev.im}.jpg`)}<span><b>${E(e.ev.t)}</b><small>${E(e.t)}</small></span><em>${dt?e.rd?'':newT:day(e.at)}</em></button>`:`<button type="button" class="a-row" data-p="${E(e.r.name)}" data-k="${e.k}">${im(e.r.th)}<span><b>${E(e.r.call)}</b><small>${E(e.t)}${e.x?` <span>${E(e.x)}</span>`:''}</small></span><em>${dt?e.rd?'':newT:day(e.at)}</em></button>`;
const chip=(a,v,t,on)=>`<button type="button" class="a-c" data-s="${a}" data-v="${E(v)}" aria-pressed="${!!on}">${t}</button>`;
const head=(t,e,x)=>`<div class="a-h"><h1>${t}</h1>${e?`<p>${e}</p>`:''}${x||''}</div>`;
const none=t=>`<p class="a-no">${t}</p>`;
const more=(n,all)=>n<all?`<button type="button" class="a-more" data-s="n" data-v="${n+60}">แสดงเพิ่ม (เหลือ ${all-n})</button>`:'';
const pairT=o=>o.n?`${o.ic} ${E(o.n)}`:o.tag?E(o.tag):o.k==='SYN'?'คู่หู':'คู่ปรับ';
const pairCard=o=>`<button type="button" class="a-pr ${o.k.toLowerCase()}${o.beta?' be':''}" data-r="${E(o.id)}"><span class="no">${o.no}</span><span class="tw">${im(o.a.th)}${im(o.b.th)}<i aria-hidden="true"></i></span><span class="nm"><b>${E(o.a.call)}</b><b>${E(o.b.call)}</b></span><small>${pairT(o)}${o.beta?' <span class="a-be">BETA</span>':''}</small></button>`;

/* the pictures the evidence page shows now, in its order */
const pics=q=>{if(q.t==='sc'){const L=D.scenes();if(L.length)return L}let L=D.photos();if(q.cat)L=L.filter(x=>x.r.cat===q.cat);if(q.va)L=L.filter(x=>x.f);return L};

/* ---- pages ---- */
const PG={
 home(){const A=D.all(),n=D.count(),rc=D.recent(),fr=D.fresh(),op=D.open(5),cmd=A.R.filter(r=>r.cmd&&!r.hid).sort((a,b)=>a.cmd-b.cmd),uq=A.R.filter(r=>r.uniq&&!r.hid);
  /* what lies open on the desk: something new, else the file closest to its next line, else what was read last, else a file of the day */
  const nr=fr.find(e=>e.r),dl=A.R.filter(r=>!r.beta&&!r.uniq&&!r.hid&&r.p.cat!=='ญ'),r=nr?nr.r:op.length?op[0].r:rc.length?rc[0].r:dl[Math.floor((Date.now()+7*36e5)/864e5)%Math.max(1,dl.length)],why=nr?'มีข้อมูลใหม่':op.length?`ชนะ Brawl อีก ${op[0].l.left} ครั้ง เปิดบรรทัดถัดไป`:rc.length?'อ่านล่าสุด':'แฟ้มประจำวัน',ds=r?D.docs(r):[],ok=ds.every(d=>d.full);
  const cnt={per:A.R.length,pair:D.pairs().length,unit:D.units().length,evt:D.events().length,doc:A.R.reduce((a,x)=>a+D.docs(x).length,0),evi:D.photos().length+D.scenes().length};
  return`<div class="h-g"><nav class="h-cab" aria-label="ลิ้นชักของคลัง">${NAV.map(([k,t,e])=>`<button type="button" class="h-dr" data-go="${k}"><span class="pl"><b>${t}</b>${e===t?'':`<small>${e}</small>`}</span><span class="nn">${cnt[k]}</span><i aria-hidden="true"></i></button>`).join('')}</nav>
  <div class="h-m">${r?`<section class="h-op" aria-label="แฟ้มบนโต๊ะ"><div class="lf"><span class="tb">${E(r.no)}</span><div class="ph">${im(r.img)}</div></div><div class="pg"><span class="st${ok?' ok':''}">${ok?'ครบแล้ว':'ยังไม่ครบ'}</span><p class="wy">${why}</p><h2>${E(r.call)}</h2><p class="nm">${E(r.real)}${r.unit?`, ${E(r.unit)}`:''}</p><ul>${ds.map(d=>`<li><button type="button" data-p="${E(r.name)}" data-k="${d.k}"><span>${D.KIND[d.k].th}</span><i></i><em${d.full?'':' class="no"'}>${D.isNew(r,d.k)?'ใหม่':d.part&&!d.full?part(d):'อ่านได้'}</em></button></li>`).join('')}</ul><button type="button" class="a-go" data-p="${E(r.name)}"${nr?` data-k="${nr.k}"`:''}>เปิดแฟ้ม</button></div></section>`:''}
  ${cmd.length||uq.length?`<section class="h-dw"><h3>แฟ้มสำคัญ<small>ผู้บังคับบัญชา ${cmd.length} คน${uq.length?` และตัวลับที่พบแล้ว ${uq.length}`:''}</small></h3><div class="rl">${uq.concat(cmd).map((x,i)=>`<button type="button" class="h-t${x.uniq?' un':''}" data-p="${E(x.name)}" style="--i:${i}"><span>${E(x.call)}</span>${im(x.th)}</button>`).join('')}<div class="h-fr" aria-hidden="true"><i></i></div></div></section>`:''}
  <div class="h-3"><section><h3>ค้นพบใหม่${fr.length?` <small>${fr.length}</small>`:''}</h3>${fr.length?fr.slice(0,5).map(e=>lrow(e)).join('')+(fr.length>5?'<button type="button" class="h-al" data-a="found">ดูทั้งหมด</button>':''):none('ชนะ Brawl ปลดล็อกร่าง หรือเล่นเนื้อเรื่องต่อ แล้วสิ่งที่เปิดเพิ่มจะขึ้นที่นี่')}</section>
  <section><h3>ยังไม่ครบ</h3>${op.length?op.map(x=>cs(x.r,{k:'bio',t:`อีก ${x.l.left} ชัยชนะ`})).join(''):none(n.full||n.open>=n.all?'ชีวประวัติเปิดครบทุกบรรทัดแล้ว':'แฟ้มของตัวละครที่คุณเริ่มชนะ Brawl จะขึ้นที่นี่')}</section>
  <section><h3>เปิดอ่านล่าสุด</h3>${rc.length?rc.slice(0,5).map(x=>cs(x.r,{k:x.k,t:x.k&&D.KIND[x.k]?D.KIND[x.k].th:''})).join(''):none('ยังไม่ได้เปิดแฟ้มใด เลือกลิ้นชักเพื่อเริ่ม')}</section></div>
  <div class="h-ft"><button type="button" data-a="key">เกณฑ์การประเมิน</button><button type="button" data-a="cmp">เทียบตัวต่อตัว</button><button type="button" data-a="code">รหัสลับ</button><button type="button" data-a="inst">วิธีติดตั้งบนมือถือ</button><button type="button" data-a="snd" aria-pressed="${DZ.sndOn()}">${DZ.sndOn()?'เสียงแฟ้ม เปิด':'เสียงแฟ้ม ปิด'}</button></div></div></div>`},
 per(q){const A=D.all(),O=G('O')||{},v=O.view||'single',CL=G('BR_CLS')||{},c=A.cats.some(x=>x.c===q.cat)?q.cat:q.cat=T(()=>G('cat'),'')||A.cats[0].c,g=A.cats.find(x=>x.c===c),gens=[...new Set(A.R.map(r=>r.gen))].sort(),mg=/^50/.test(c)?'50':c==='48'?'48':'49',so=q.so||'orig',only=!!window.WIN_ONLY||!!T(()=>G('WIN_ONLY'),0);
  let L=A.R.filter(r=>r.cat===c&&!r.hid);const hid=A.R.filter(r=>r.hid).length;if(only)L=L.filter(r=>r.cmd);if(q.cls)L=L.filter(r=>r.cls===q.cls);if(q.fav)L=L.filter(r=>r.fav);if(q.un)L=L.filter(r=>D.docs(r).some(d=>!d.full));
  if(so==='ov')L=L.slice().sort((a,b)=>b.p.ov-a.p.ov||a.i-b.i);else if(so!=='orig')L=L.slice().sort((a,b)=>b.p.s[+so]-a.p.s[+so]||b.p.ov-a.p.ov);L=L.filter(r=>r.fav).concat(L.filter(r=>!r.fav));
  const bt=/^50/.test(c)||c==='β';
  return head('บุคลากร',`${g?`<span>${E(g.n)}</span> `:''}<span>${L.length} แฟ้ม</span>`)+`<div class="a-fl"><div class="a-seg">${gens.map(x=>chip('gen',x,'PCM'+x,x===mg)).join('')}</div><div class="a-seg">${A.cats.filter(x=>(/^50/.test(x.c)?'50':x.c==='48'?'48':'49')===mg).map(x=>chip('cat',x.c,`${E(x.n)} <small>${A.R.filter(r=>r.cat===x.c).length}</small>`,x.c===c)).join('')}</div>
  <div class="a-seg" role="group" aria-label="มุมมอง">${[['single','แฟ้ม'],['grid','การ์ด'],['list','ตารางคะแนน']].map(([k,t])=>chip('view',k,t,k===v)).join('')}</div>
  ${v==='single'?`<select data-s="cls" aria-label="สายงาน"><option value="">ทุกสายงาน</option>${Object.keys(CL).map(k=>`<option value="${k}"${q.cls===k?' selected':''}>${E(CL[k].n)}</option>`).join('')}</select>${bt?'':chip('un',q.un?'':1,'ยังไม่ครบ',q.un)}${chip('fav',q.fav?'':1,'★ ปักหมุด',q.fav)}`:''}
  ${bt?'':`<select data-s="so" aria-label="เรียงลำดับ">${[['orig','ลำดับเดิม'],['ov','คะแนนรวม'],['0','Academic'],['1','Muscle'],['2','Military'],['3','Social'],['4','Workskill']].map(([k,t])=>`<option value="${k}"${so===k?' selected':''}>${t}</option>`).join('')}</select>`}
  ${only?'<button type="button" class="a-c" data-a="win" aria-pressed="true">เฉพาะผู้บังคับบัญชา ✕</button>':''}${hid?`<button type="button" class="a-c" data-a="unhide">ซ่อนไว้ ${hid} คน แสดงทั้งหมด</button>`:''}</div>`+(v==='single'?L.length?`<div class="a-gr">${L.map(folder).join('')}</div>`:none('ไม่มีแฟ้มที่ตรงกับตัวกรอง'):'<div class="a-mu"></div>')},
 pair(q){const t=q.t||'SYN',P=D.pairs().filter(o=>!o.a.hid&&!o.b.hid),k=q.g||'49',L=P.filter(o=>o.k===t&&(k==='β'?o.beta:!o.beta)&&(!q.reg||o.reg)),c=(x,b)=>P.filter(o=>o.k===x&&o.beta===b).length,n=q.n||60;
  return head('SYN-RIV','แฟ้มคู่: SYN คือคู่ที่เสริมกัน RIV คือคู่ปรับ')+`<div class="a-fl"><div class="a-seg">${chip('t','SYN',`SYN <small>${c('SYN',k==='β')}</small>`,t==='SYN')}${chip('t','RIV',`RIV <small>${c('RIV',k==='β')}</small>`,t==='RIV')}</div><div class="a-seg">${chip('g','49',`รุ่น 49 <small>${c(t,false)}</small>`,k==='49')}${chip('g','β',`BETA <small>${c(t,true)}</small>`,k==='β')}</div></div>${k==='β'?'<p class="a-nt">คู่ BETA อยู่ในช่วงประเมินผล ยังไม่มีข้อมูลรายบุคคลหรือผลเปรียบเทียบ</p>':''}`+(L.length?`<div class="a-pg">${L.slice(0,n).map(pairCard).join('')}</div>${more(n,L.length)}`:none('ไม่มีแฟ้มคู่ในหมวดนี้'))},
 pairf(q){const o=D.pairs().find(x=>x.id===q.id);if(!o)return none('ไม่พบแฟ้มคู่นี้');const both=!o.beta&&o.a.p.s&&o.b.p.s,ST=[['Academic','วิชาการ'],['Muscle','กำลังกาย'],['Military','ความเป็นทหาร'],['Social','สังคม'],['Workskill','การทำงาน']],gr=v=>T(()=>G('gradeO')(+v),''),CL=G('BR_CLS')||{};
  const side=(r,m)=>`<section class="s"><button type="button" class="ph" data-p="${E(r.name)}" aria-label="เปิดแฟ้ม ${E(r.call)}">${im(r.img)}</button><h2>${E(r.call)}</h2><p>${E(r.real)}</p><dl><dt>แฟ้ม</dt><dd>${r.no}</dd><dt>รุ่น</dt><dd>PCM${r.gen}</dd>${r.unit?`<dt>หน่วย</dt><dd>${E(r.unit)}</dd>`:''}${CL[r.cls]?`<dt>สายงาน</dt><dd>${E(CL[r.cls].n)}</dd>`:''}${m?`<dt>ท่าต่อคู่ปรับ</dt><dd>${E(m)}</dd>`:''}</dl><button type="button" class="a-go" data-p="${E(r.name)}">เปิดแฟ้ม</button></section>`;
  const rel=(r,x)=>D.pairsOf(r.name).filter(z=>z.id!==o.id).slice(0,8),A=rel(o.a),Bq=rel(o.b);
  return`<article class="p-f ${o.k.toLowerCase()}"><div class="p-h"><span>${o.no}</span><b>${o.k==='SYN'?'COORDINATION':'FRICTION'}</b><span>${o.beta?'BETA':o.reg?'ขึ้นทะเบียนในแฟ้ม':'จาก Codex'}</span></div><div class="p-2">${side(o.a,o.ma)}<div class="p-x"><i aria-hidden="true"></i><b>${o.k}</b><h1>${pairT(o)}</h1>${o.d&&!o.beta?`<p>${E(o.d)}</p>`:''}${o.reg?`<p class="di">${o.ab&&o.ba?'ระบุตรงกันทั้งสองฝ่าย':`ระบุโดย <span>${E((o.ab?o.a:o.b).call)}</span>`}</p>`:''}</div>${side(o.b,o.mb)}</div>
  ${both?`<section class="p-c"><h3>ความต่างของทั้งคู่</h3><table>${ST.map((s,i)=>{const a=+o.a.p.s[i],b=+o.b.p.s[i];return`<tr><td class="${a>b?'w':''}">${gr(a)} <small>${a.toFixed(1)}</small></td><td><u class="l"><i style="width:${a/5*100}%"></i></u></td><th>${s[1]}</th><td><u><i style="width:${b/5*100}%"></i></u></td><td class="${b>a?'w':''}">${gr(b)} <small>${b.toFixed(1)}</small></td></tr>`}).join('')}</table></section>`:o.beta?'<p class="p-w">คู่ BETA อยู่ในช่วงประเมินผล ยังไม่มีข้อมูลเปรียบเทียบ</p>':''}
  <section class="p-d"><h3>เอกสารที่เกี่ยวข้อง</h3>${[o.a,o.b].flatMap(r=>[D.doc(r,'bio')||D.doc(r,'id'),D.doc(r,'field')||D.doc(r,'kit')]).filter(Boolean).map(drow).join('')}</section>
  ${A.length||Bq.length?`<section class="p-r"><h3>แฟ้มคู่อื่นของทั้งสอง</h3><div class="a-pg">${[...new Map(A.concat(Bq).map(z=>[z.id,z])).values()].map(pairCard).join('')}</div></section>`:''}</article>`},
 unit(){return head('หน่วย','หมวดและทีมที่แต่ละแฟ้มสังกัด')+`<div class="u-g">${D.units().map(u=>`<button type="button" class="u-c" data-u="${E(u.w)}">${window.SQ?SQ.logo(u.w,74):''}<span><b>${E(u.w)}</b>${LO(u.w)?`<small class="u-sp">${E(LO(u.w).sp)}</small>`:''}${u.lead?`<small>หัวหน้าหมวด <span>${E(u.lead.call)}</span></small>`:''}<small>${u.L.length} คน${u.T.size>1?` ใน ${u.T.size} ทีม`:''}</small></span></button>`).join('')}</div>`},
 unitf(q){const u=D.units().find(x=>x.w===q.w);if(!u)return none('ไม่พบหน่วยนี้');const lo=LO(u.w),CL=G('BR_CLS')||{},cc={};u.L.forEach(r=>{if(CL[r.cls])cc[r.cls]=(cc[r.cls]||0)+1});const cl=Object.entries(cc).sort((a,b)=>b[1]-a[1]),mx=cl.length?cl[0][1]:1;const role={plt:'หัวหน้าหมวด',tl:'หัวหน้าหน่วย',mem:'ลูกทีม'};
  return`<div class="u-h">${window.SQ?SQ.logo(u.w,112):''}<div><h1>${E(u.w)}</h1>${lo?`<p class="u-sp">${E(lo.sp)}</p>`:''}<p>${u.L.length} คน${u.T.size>1?` ใน ${u.T.size} ทีม`:''}${u.L.every(r=>r.beta)?' <span class="a-be">BETA</span>':''}</p></div></div>${lo?`<div class="u-b"><section class="u-p" aria-label="ภูมิหลังของหน่วย"><h2>ภูมิหลัง</h2>${lo.bg.map(t=>`<p>${E(t)}</p>`).join('')}</section><section class="u-s" aria-label="ความถนัดของหน่วย"><h2>ความถนัด</h2><b>${E(lo.sp)}</b><small lang="en" data-i18n="off">${E(lo.en)}</small><p>${E(lo.l)}</p>${lo.up?`<dl><dt>เด่น</dt><dd>${E(lo.up)}</dd><dt>จำกัด</dt><dd>${E(lo.dn)}</dd></dl>`:''}${u.L.length>1?`<h3>สายงานในหน่วย</h3><ul>${cl.map(([k,n])=>`<li><span>${E(CL[k].n)}</span><i><u style="width:${Math.round(n/mx*100)}%"></u></i><em>${n}</em></li>`).join('')}</ul>`:''}</section></div>`:''}${[...u.T].sort((a,b)=>a[0]-b[0]).map(([t,L])=>`<section class="u-t"><h3>${t?`ทีม ${t}`:'ปฏิบัติงานเดี่ยว'}</h3><div>${L.filter(r=>!r.hid).map(r=>cs(r,{t:role[r.role]||''})).join('')}</div></section>`).join('')}`},
 doc(q){const A=D.all(),R=A.R.filter(r=>!r.hid),al=R.flatMap(D.docs);
  if(!q.k){const sh=k=>{const L=al.filter(d=>d.k===k),pt=L.filter(d=>d.part),nw=L.filter(d=>D.isNew(d.r,k)).length;return L.length?`<button type="button" class="d-s" data-s="k" data-v="${k}"><i aria-hidden="true"></i><b>${D.KIND[k].th}</b><small>${D.KIND[k].en}</small><em>${pt.length?`ครบแล้ว ${pt.filter(d=>d.full).length} จาก ${pt.length}`:`${L.length} ฉบับ`}</em>${nw?`<em class="nw">ใหม่ ${nw}</em>`:''}</button>`:''};
   return head('เอกสาร','เลือกชนิดเอกสาร แล้วเลือกเจ้าของแฟ้ม')+`<section class="d-g"><div>${D.OPEN.map(sh).join('')}</div></section>`}
  const K=D.KIND[q.k],n=q.n||60,cat=q.cat||'';let L=al.filter(d=>d.k===q.k);const all=L,pt=all.some(d=>d.part);if(cat)L=L.filter(d=>d.r.cat===cat);if(q.st)L=L.filter(d=>d.full===(q.st==='o'));if(pt)L=L.map((d,i)=>[d,i]).sort((a,b)=>D.isNew(b[0].r,q.k)-D.isNew(a[0].r,q.k)||(a[0].left||99)-(b[0].left||99)||a[1]-b[1]).map(x=>x[0]);
  return head(K.th,pt?`ครบแล้ว ${all.filter(d=>d.part&&d.full).length} จาก ${all.filter(d=>d.part).length} ฉบับ`:`${all.length} ฉบับ`)+`<div class="a-fl"><button type="button" class="a-c" data-s="k" data-v="">ชนิดอื่น</button><select data-s="cat" aria-label="หมวด"><option value="">ทุกหมวด</option>${A.cats.filter(c=>all.some(d=>d.r.cat===c.c)).map(c=>`<option value="${E(c.c)}"${c.c===cat?' selected':''}>${E(c.n)}</option>`).join('')}</select>${pt?`<div class="a-seg">${[['','ทั้งหมด'],['o','ครบแล้ว'],['x','ยังไม่ครบ']].map(([v,t])=>chip('st',v,t,(q.st||'')===v)).join('')}</div>`:''}</div>`+(L.length?`<div class="d-l">${L.slice(0,n).map(drow).join('')}</div>${more(n,L.length)}`:none('ไม่มีเอกสารที่ตรงกับตัวกรอง'))},
 /* events: in the order of the story, or by the day one came to know them. The two kinds of time stay on two sheets */
 evt(q){const v=q.v||'st',EV=D.events(),tabs=`<div class="a-fl"><div class="a-seg">${chip('v','st','ลำดับในเรื่อง',v==='st')}${chip('v','me','วันที่คุณค้นพบ',v==='me')}</div></div>`;
  if(v==='me'){const L=D.entries(),g=[];L.forEach(e=>{const d=day(e.at);if(!g.length||g[g.length-1][0]!==d)g.push([d,[]]);g[g.length-1][1].push(e)});const lg=D.log();
   return head('เหตุการณ์','วันที่จริงที่คุณเปิดเจอข้อมูลในเกม ไม่ใช่เวลาในเรื่อง')+tabs+(L.length?`<ol class="t-l">${g.map(([d,x])=>`<li><time>${d}</time><div class="s-l">${x.map(e=>lrow(e,1)).join('')}</div></li>`).join('')}</ol>`:none('ยังไม่มีการค้นพบใหม่ตั้งแต่เริ่มจดวันที่'))+(lg&&lg.base?`<p class="a-nt">อีก ${lg.base} รายการรู้อยู่ก่อนเริ่มจดวันที่ จึงไม่มีวันที่</p>`:'')}
  return head('เหตุการณ์','สิ่งที่รู้จากเนื้อเรื่องที่คุณเล่นแล้ว เรียงตามเวลาในเรื่อง')+tabs+(EV.length?`<ol class="t-l st">${EV.map(o=>`<li><time>${E(o.when)}</time><button type="button" class="t-e" data-e="${o.k}">${im(`img/menu/${o.im}.jpg`)}<span><small>${o.no}</small><b>${E(o.t)}</b><span>${E(o.pages[o.pages.length-1].t)}</span></span><em>${D.fresh().some(e=>e.ev&&e.ev.k===o.k)?newT:''}${o.pages.length} หน้า</em></button></li>`).join('')}</ol>`:none('ยังไม่มีบันทึกเหตุการณ์ บันทึกเริ่มเมื่อคุณเล่นเนื้อเรื่องใน STORY'))},
 evtf(q){const o=D.event(q.k);if(!o)return none('ยังไม่มีบันทึกของเหตุการณ์นี้');const n=q.pg=Math.max(0,Math.min(o.pages.length-1,q.pg||0)),p=o.pages[n],nm=D.eventNames(o),last=n===o.pages.length-1;D.seen(e=>e.ev&&e.ev.k===o.k&&e.pg===n);
  return`<article class="v-f"><aside><button type="button" class="ph" data-sc="${o.k}" aria-label="ดูภาพขยาย">${im(`img/menu/${o.im}.jpg`)}</button><dl><dt>แฟ้ม</dt><dd>${o.no}</dd><dt>เวลาในเรื่อง</dt><dd>${E(o.when)}</dd>${o.now?`<dt>ตอนนี้</dt><dd>${E(o.now)}</dd>`:''}</dl></aside>
  <div class="pp"><div class="tp"><h1>${E(o.t)}</h1><span>หน้า ${n+1}/${o.pages.length}</span></div>${o.pages.length>1?`<nav class="ix" aria-label="หน้าในแฟ้มนี้">${o.pages.map((x,i)=>`<button type="button" data-s="pg" data-v="${i}" aria-pressed="${i===n}" aria-label="${E(x.t)}">${i+1}</button>`).join('')}</nav>`:''}<h2>${E(p.t)}</h2>${p.x.split('\n').map(x=>`<p>${E(x)}</p>`).join('')}
  ${last&&o.next?`<p class="nx">${E(o.next)}</p>`:''}<div class="ft">${n?`<button type="button" class="a-b" data-s="pg" data-v="${n-1}">หน้าก่อน</button>`:'<span></span>'}${last?'':`<button type="button" class="a-go" data-s="pg" data-v="${n+1}">หน้าถัดไป</button>`}</div></div>
  ${nm.length?`<section class="nmd"><h3>บุคคลที่บันทึกนี้กล่าวถึง</h3><div class="s-l">${nm.map(r=>cs(r)).join('')}</div></section>`:''}</article>`},
 evi(q){const A=D.all(),SC=D.scenes(),t=q.t==='sc'&&SC.length?'sc':'ph',L=pics(q),n=q.n||60;
  return head('หลักฐาน',`${L.length} ภาพ แตะเพื่อขยายดูรายละเอียด`)+`<div class="a-fl"><div class="a-seg">${chip('t','ph','ภาพบุคคล',t==='ph')}${SC.length?chip('t','sc','ภาพเหตุการณ์',t==='sc'):''}</div>${t==='ph'?`<select data-s="cat" aria-label="หมวด"><option value="">ทุกหมวด</option>${A.cats.map(c=>`<option value="${E(c.c)}"${c.c===q.cat?' selected':''}>${E(c.n)}</option>`).join('')}</select>${chip('va',q.va?'':1,'เฉพาะร่าง',q.va)}`:''}</div>`+(L.length?`<div class="e-g${t==='sc'?' w':''}">${L.slice(0,n).map((x,i)=>`<button type="button" class="e-p" data-ph="${i}">${im(x.th)}<span>${x.no}</span><b>${E(x.t)}</b></button>`).join('')}</div>${more(n,L.length)}`:none('ไม่มีภาพที่ตรงกับตัวกรอง'))},
 find(q){const r=D.search(q.q),N=24;if(!r)return head('ค้นหา','พิมพ์ชื่อ callsign เลขแฟ้ม หน่วย ชนิดเอกสาร หรือสายงาน');const n=r.ppl.length+r.pr.length+r.un.length+r.dc.length+r.ev.length,sec=(k,t,L,h,c)=>L.length?`<section class="s-g"><h3>${t} <small>${L.length}</small></h3><div class="${c}">${L.slice(0,q['m'+k]?400:N).map(h).join('')}</div>${L.length>N&&!q['m'+k]?`<button type="button" class="a-more" data-s="m${k}" data-v="1">แสดงทั้งหมด ${L.length}</button>`:''}</section>`:'';
  return head('ผลการค้นหา',n?`พบ ${n} รายการ`:'')+(n?sec('p','บุคลากร',r.ppl,x=>cs(x),'s-l')+sec('u','หน่วย',r.un,u=>`<button type="button" class="a-row" data-u="${E(u.w)}">${window.SQ?SQ.logo(u.w,44):''}<span><b>${E(u.w)}</b><small>${u.L.length} คน</small></span></button>`,'s-l')+sec('e','เหตุการณ์',r.ev,o=>`<button type="button" class="a-row" data-e="${o.k}">${im(`img/menu/${o.im}.jpg`)}<span><b>${E(o.t)}</b><small>${E(o.when)}</small></span><em>${o.pages.length} หน้า</em></button>`,'s-l')+sec('d','เอกสาร',r.dc,drow,'d-l')+sec('r','SYN-RIV',r.pr,pairCard,'a-pg'):none('ไม่พบรายการนี้ ลองใช้ชื่อต้น callsign หรือเลขแฟ้ม'))},
 file(){return''}};

/* ---- where one is ---- */
function crumbs(){const q=cur(),s=q.s,o=[];const add=(t,a)=>o.push(a?`<button type="button" ${a}>${t}</button>`:`<b aria-current="page">${t}</b>`),top=PAR[s]||s,nv=NAV.find(n=>n[0]===top);
 if(s==='home')add('คลังข่าวกรอง');else{if(nv)add(nv[1],s===top&&!(s==='doc'&&q.k)?'':`data-go="${top}"`);
  if(s==='doc'&&q.k)add(D.KIND[q.k].th);if(s==='find')add('ค้นหา');if(s==='unitf')add(E(q.w));if(s==='evtf'){const o=D.event(q.k);add(o?E(o.t):'')}if(s==='pairf'){const p=D.pairs().find(x=>x.id===q.id);add(p?p.no:'')}
  if(s==='file'){const r=D.rec(q.n),f=!r&&D.all().form(q.n),b=r||f&&f[0];if(b){add(E(b.catN),`data-go="per" data-cat="${E(b.cat)}"`);if(f){add(E(b.call),`data-p="${E(b.name)}"`);add(E(q.n))}else add(E(b.call))}}}
 crumb.innerHTML=o.join('<i aria-hidden="true">/</i>');crumb.scrollLeft=9999;
 const n=D.count();stat.innerHTML=s==='file'?`<button type="button" class="a-b" data-a="prev" aria-label="แฟ้มก่อนหน้า">‹</button><span>${E((document.getElementById('pos')||{}).textContent||'')}</span><button type="button" class="a-b" data-a="next" aria-label="แฟ้มถัดไป">›</button>`:`<span class="ac${n.full?' f':''}" title="บรรทัดในชีวประวัติที่เปิดแล้ว">${n.full?'FULL ACCESS':`เปิดแล้ว ${n.open}/${n.all} บรรทัด`}</span>`}

/* ---- drawing ---- */
const bar=()=>app.style.setProperty('--bar',R.querySelector('.a-bar').offsetHeight+'px');addEventListener('resize',bar);
function draw(keep){const q=cur();if(!mine)D.all(1);if(D.ready()&&(q.s==='home'||q.s==='evt'))T(()=>D.sync());NW=new Set(q.s==='per'?D.fresh().map(e=>e.r):[]);R.dataset.s=q.s;app.dataset.s=q.s;B.classList.toggle('arc-list',q.s!=='file');B.classList.toggle('arc-file',q.s==='file');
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
  pair:id=>go({s:'pairf',id}),unit:w=>go({s:'unitf',w}),event:k=>go({s:'evtf',k}),photo:()=>{const L=D.album(x.r),i=x.form?L.findIndex(q=>q.f&&q.f.name===x.form.name):0;L.length&&look(L,Math.max(0,i),1)},own:()=>go({s:'file',n:x.r.name})});crumbs();bar();T(()=>G('measure')());}

/* ---- moving ---- */
function go(q,o){o=o||{};if(q.s==='file'||q.s==='evtf')DZ.snd('folder');if(!o.same)cur().y=scrollY;if(o.same)S[S.length-1]=q;else if(S.length>20){/* a browser keeps 50 steps at most and throws away the oldest, which are the way out: from here on the oldest page inside is given up instead */S.splice(1,1);S.push(q)}else{S.push(q);const h=history.state||{};try{history.pushState({pcm:1,away:1,d:(h.d||0)+1,dz:S.length-1},'')}catch(e){}}draw(o.keep)}
function set(v){Object.assign(cur(),v);draw(true)}
function home(){if(S.length<2)return draw();const n=S.length-1;S=[S[0]];try{const h=history.state;if(h&&h.dz===n){hop=1;history.go(-n);setTimeout(()=>hop=0,500)}}catch(e){}S[0].y=0;draw()}
let hop=0;
/* registered before the main menu's own listener: a step inside the archive ends here, the first page lets it through and it leads to the menu */
addEventListener('popstate',e=>{if(hop){hop=0;e.stopImmediatePropagation();return}if(!visible())return;const h=history.state||{},n=h.dz||0;
 if(lb){shut();e.stopImmediatePropagation();try{history.pushState({pcm:1,away:1,d:(h.d||0)+1,dz:S.length-1},'')}catch(x){}return}
 if(S.length<2||(!n&&!h.away&&window.PCM&&PCM.hq))return;e.stopImmediatePropagation();if(n>S.length-1)return;S.length=n+1;draw()});
/* opened from the main menu: the first page. Back from something that lay over the archive: where one was */
addEventListener('hubon',()=>{const n=(history.state&&history.state.dz)||0;if(!n){S=[{s:'home'}];draw()}else{S.length=Math.min(S.length,n+1);D.reset();draw(true)}});

/* ---- a picture under the lamp: up to six times as large, by wheel, two fingers, double tap, + and −; then it can be moved ---- */
let lb=null;
function look(L,i,here){shut();const x=L[i],who=x.ev?E(x.ev.when):`${E(x.r.call)}, ${E(x.r.catN)}`;lb=document.createElement('div');lb.className='e-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',x.t);
 lb.innerHTML=`<figure${x.ev?' class="w"':''}><div class="vw"><img src="${E(x.img)}" alt="${E(x.t)}" draggable="false"></div><figcaption><small>${x.no}${L.length>1?` <span>${i+1}/${L.length}</span>`:''}</small><b>${E(x.t)}</b><span>${who}</span><div class="z"><button type="button" class="a-b" data-l="out" aria-label="ย่อ">−</button><output>100%</output><button type="button" class="a-b" data-l="in" aria-label="ขยาย">+</button></div><div>${L.length>1?'<button type="button" class="a-b" data-l="-1" aria-label="ภาพก่อนหน้า">‹</button><button type="button" class="a-b" data-l="1" aria-label="ภาพถัดไป">›</button>':''}${here?'':`<button type="button" class="a-go" data-l="f">${x.ev?'เปิดบันทึก':'เปิดแฟ้ม'}</button>`}<button type="button" class="a-b" data-l="x">ปิด</button></div></figcaption></figure>`;
 const vw=lb.querySelector('.vw'),pic=vw.firstChild,out=lb.querySelector('output');let z=1,ox=0,oy=0;const PT=new Map();let mv=null,tap=0;
 const put=()=>{const w=vw.clientWidth*(z-1)/2,h=vw.clientHeight*(z-1)/2;ox=Math.max(-w,Math.min(w,ox));oy=Math.max(-h,Math.min(h,oy));pic.style.transform=z===1?'':`translate(${ox}px,${oy}px) scale(${z})`;out.textContent=Math.round(z*100)+'%';vw.classList.toggle('big',z>1)};
 /* the point under the finger stays under the finger */
 const zoom=(n,cx,cy)=>{n=Math.max(1,Math.min(6,n));const b=vw.getBoundingClientRect(),px=cx==null?0:cx-b.left-b.width/2,py=cy==null?0:cy-b.top-b.height/2;ox=px-(px-ox)*n/z;oy=py-(py-oy)*n/z;z=n;put()};
 vw.addEventListener('wheel',e=>{e.preventDefault();zoom(z*(e.deltaY<0?1.2:1/1.2),e.clientX,e.clientY)},{passive:false});
 vw.addEventListener('pointerdown',e=>{T(()=>vw.setPointerCapture(e.pointerId));PT.set(e.pointerId,[e.clientX,e.clientY]);mv=0});
 vw.addEventListener('pointermove',e=>{const a=PT.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY];if(PT.size===2){const o=[...PT.entries()].find(q=>q[0]!==e.pointerId)[1],d=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])||1;zoom(z*d(b,o)/d(a,o),(b[0]+o[0])/2,(b[1]+o[1])/2);mv=99}else{ox+=b[0]-a[0];oy+=b[1]-a[1];mv+=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);put()}PT.set(e.pointerId,b)});
 const up=e=>{if(!PT.delete(e.pointerId)||PT.size||e.type==='pointercancel')return;if(mv<8){const t=performance.now();if(t-tap<330){zoom(z>1?1:2.5,e.clientX,e.clientY);tap=0}else tap=t}};vw.addEventListener('pointerup',up);vw.addEventListener('pointercancel',up);
 lb.onclick=e=>{const b=e.target.closest('[data-l]');if(!b){if(e.target===lb)shut();return}const v=b.dataset.l;if(v==='x')shut();else if(v==='in')zoom(z*1.5);else if(v==='out')zoom(z/1.5);else if(v==='f'){shut();go(x.ev?{s:'evtf',k:x.ev.k}:{s:'file',n:x.f?x.f.name:x.r.name,k:'id'})}else look(L,(i+ +v+L.length)%L.length,here)};
 lb._k=d=>look(L,(i+d+L.length)%L.length,here);lb._z=zoom;lb._at=()=>z;B.appendChild(lb);lb.querySelector('[data-l=x]').focus()}
function shut(){if(lb){lb.remove();lb=null}}

/* ---- hands ---- */
const press=id=>{const b=document.getElementById(id);b&&b.click()};
const ACT={home,menu:()=>press('hmMenuBtn'),out:()=>press('homeBtn'),prev:()=>window.step(-1),next:()=>window.step(1),cmp:()=>press('cmpBtn'),code:()=>press('codeBtn'),inst:()=>press('instBtn'),
 win:()=>press('winBtn'),found:()=>go({s:'evt',v:'me'}),snd:()=>{const on=!DZ.sndOn();try{localStorage.setItem('pcmDzSnd',on?'1':'0')}catch(e){}if(on)DZ.snd('stamp');draw(true)},unhide:()=>{press('showHid');D.reset();draw(true)},key:()=>{const o=body.querySelector('.h-key');if(o)return o.remove();const d=document.createElement('div');d.className='h-key';document.querySelectorAll('#app>.legend,#app>.explain').forEach(e=>d.appendChild(e.cloneNode(true)));body.querySelector('.h-ft').after(d);d.scrollIntoView({block:'nearest'})}};
R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!R.contains(b))return;const d=b.dataset;
 if(d.a)return ACT[d.a]&&ACT[d.a]();
 if(d.go){const back=S.length>1&&S[S.length-2].s===d.go&&(!d.cat||S[S.length-2].cat===d.cat);if(back&&history.state&&history.state.dz===S.length-1)return history.back();return go(d.cat?{s:d.go,cat:d.cat}:{s:d.go})}
 if(d.e)return go({s:'evtf',k:d.e,pg:+d.pg||0});if(d.sc){const L=D.scenes();return look(L,Math.max(0,L.findIndex(x=>x.ev.k===d.sc)),1)}
 if(d.p!=null)return go({s:'file',n:d.p,k:d.k||'id',so:cur().s==='per'?cur().so:''});
 if(d.r)return go({s:'pairf',id:d.r});if(d.u)return go({s:'unitf',w:d.u});
 if(d.ph!=null)return look(pics(cur()),+d.ph);
 if(d.s)return pick(d.s,d.v)});
R.addEventListener('change',e=>{const t=e.target;if(t.tagName==='SELECT'&&t.dataset.s)pick(t.dataset.s,t.value)});
function pick(k,v){const q=cur();
 if(k==='gen'){const c=T(()=>localStorage.getItem('g49gen'+v),''),A=D.all().cats.filter(x=>(/^50/.test(x.c)?'50':x.c==='48'?'48':'49')===v);return set({cat:A.some(x=>x.c===c)?c:A[0].c,cls:'',un:'',fav:''})}
 if(k==='cat'&&q.s==='per'){if(v==='48'&&!T(()=>G('kbAcked')(),true)){const b=document.querySelector('.tabs button[data-c="48"]');b&&b.click();return}try{localStorage.setItem('g49gen'+(/^50/.test(v)?'50':'49'),v)}catch(e){}}
 if(k==='view'){const O=G('O');O.view=v;quiet(()=>T(()=>G('applyOpts')(false)));document.getElementById('multi').innerHTML='';return set({})}
 if(k==='k')return v?go({s:'doc',k:v}):S.length>1&&S[S.length-2].s==='doc'?history.back():go({s:'doc'},{same:1});
 if(k==='pg'){DZ.snd('page');set({pg:+v});const t=body.querySelector('.v-f .pp').getBoundingClientRect().top;if(t<0)scrollBy(0,t-70);const b=body.querySelector('.ix [aria-pressed=true]');b&&b.focus({preventScroll:true});return}
 set(k==='n'?{n:+v}:Object.assign({[k]:v},k[0]==='m'?{}:{n:0}))}
R.querySelector('.a-q').addEventListener('submit',e=>{e.preventDefault();inp.blur()});
inp.addEventListener('input',()=>{const v=inp.value;if(cur().s==='find'){cur().q=v;cur().y=0;draw(true)}else if(v.trim())go({s:'find',q:v},{keep:1})});
/* a card or a line of the older views opens the folder in the archive */
document.getElementById('multi').addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;e.stopImmediatePropagation();const p=(G('view')||[]).find(v=>v.i===+t.dataset.i);if(p)go({s:'file',n:p.name,k:'id',so:document.getElementById('sort').value})},true);
document.getElementById('multi').addEventListener('click',()=>{if(cur().s==='per'){const v=document.getElementById('sort').value,o=R.querySelector('select[data-s=so]');cur().so=v;if(o)o.value=v}});
/* links inside a folder: another person is another folder, one page further. Somebody who has not been found stays unnamed */
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-go]');if(!b||!stage.contains(b))return;e.preventDefault();e.stopImmediatePropagation();const n=b.dataset.go;if(find(n)){if(n!==cur().n)go({s:'file',n,k:'id'})}else say('แฟ้มนี้ยังไม่ถูกพบ')},true);
let tt=0;function say(t){let o=document.getElementById('a-say');if(!o){o=document.createElement('div');o.id='a-say';o.setAttribute('role','status');B.appendChild(o)}o.textContent=t;o.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>o.classList.remove('on'),2400)}
document.addEventListener('keydown',e=>{if(!visible())return;if(lb){if(e.key==='Escape')shut();else if(e.key==='ArrowRight')lb._k(1);else if(e.key==='ArrowLeft')lb._k(-1);else if(e.key==='+'||e.key==='=')lb._z(lb._at()*1.5);else if(e.key==='-')lb._z(lb._at()/1.5);else if(e.key==='Tab'){/* stays inside */const F=[...lb.querySelectorAll('button')],a=F.indexOf(document.activeElement);F[(a+(e.shiftKey?-1:1)+F.length)%F.length].focus()}else return;e.preventDefault();e.stopImmediatePropagation();return}
 if(e.key==='/'&&!/input|select|textarea/i.test(e.target.tagName)){e.preventDefault();inp.focus()}},true);

/* ---- the older page knocks: show(), setCat(), step() keep working for everybody who calls them ---- */
const show0=window.show,cat0=window.setCat,step0=window.step;
window.ARC={wants:()=>cur().s==='file'&&!mine&&visible(),open:(n,k)=>{if(find(n)){go({s:'file',n,k:k||'id'});return true}return false},go:(s,x)=>go(Object.assign({s},x)),home,back:()=>history.back(),state:()=>({...cur(),depth:S.length-1}),turn:k=>ctl&&ctl.turn(k),draw};
const show9=function(i,an){const r=show0.apply(this,arguments);if(mine)return r;if(cur().s==='file')dress(i);else if(an!==false&&visible()&&B.classList.contains('started')){const p=(G('view')||[]).find(v=>v.i===i);if(p)go({s:'file',n:p.name,k:'id'})}return r};
const cat9=function(c){const r=cat0.apply(this,arguments);if(!mine&&visible()&&B.classList.contains('started')){if(cur().s==='per')set({cat:c});else go({s:'per',cat:c})}return r};
const step9=function(d){if(cur().s==='file')return step0.apply(this,arguments)};
try{window.show=show9;show=show9;window.setCat=cat9;setCat=cat9;window.step=step9;step=step9}catch(e){}
/* under the main menu nobody sees the archive: it is drawn when the menu goes away, and its twenty pictures are fetched then */
{let done=false;const first=()=>{if(!done){done=true;const go=()=>{if(!body.firstElementChild)draw()};window.PCM&&PCM.late&&!PCM.late.read?PCM.late.texts().then(go):go()}};const hq=()=>document.getElementById('pcmHQ');
 const look=()=>{if(!hq())return first();const o=new MutationObserver(()=>{if(!hq()){o.disconnect();first()}});o.observe(document.body,{childList:true})};
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>setTimeout(look,0)):setTimeout(look,0)}
})();
