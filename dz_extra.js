/* dz_extra.js — extras layered on top of the dossier (dossier.js must load first)
   · fuller ประจำตัว page: barcode + RECEIVED stamp, service record, skill bars, strengths / notes
   · bigger pentagon with per-axis tooltip (hover on PC, tap on phone)
   · desk realism: paper grain, tape, staple, coffee ring, tilted photo, redaction bars
   · animated OVERALL stamp (+ soft thud), typewriter reveal, handwritten field notes
   · ผลประเมิน as an evaluation form · อุปกรณ์ gets a dog tag + ID card (fictional data only)
   · รัญชน์ (PCM49): callsign REDACTED under several black marker strokes
   Everything is generated from the person's name, so each folder is different but never changes between reloads. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let r=h32(seed)||1;return()=>{r^=r<<13;r>>>=0;r^=r>>>17;r^=r<<5;r>>>=0;return r/4294967296}};
const ST=['วิชาการ','กำลังกาย','ความเป็นทหาร','สังคม','การทำงาน'],STE=['Academic','Muscle','Military','Social','Workskill'];
const MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const YEAR={48:2022,49:2023,50:2024};
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('perf');
const grade=v=>{try{return G('gradeO')(+v)}catch(e){return ''}};
const prev=window.show;if(typeof prev!=='function')return;

/* ───────────── small builders ───────────── */
const rd=n=>`<span class="dzx-rd" role="img" aria-label="ข้อมูลถูกปกปิด">${'█'.repeat(n)}</span>`;
function barcode(seed,w,h){let r=h32(seed)||1,x=0,o='',i=0;while(x<w-2&&i++<90){r=Math.imul(r^(r>>>15),2246822519)>>>0;const bw=1+(r&3);o+=`<rect x="${x}" y="0" width="${bw}" height="${h}"/>`;x+=bw+1+((r>>>2)&1)}
 return `<svg class="dzx-bcs" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="บาร์โค้ดแฟ้ม" fill="#16130e">${o}</svg>`}
function scrib(seed){const R=rng(seed+'|sig');let d='M2,24',x=2;for(let i=0;i<7;i++){x+=9+R()*12;d+=` Q${(x-7).toFixed(1)},${(3+R()*22).toFixed(1)} ${x.toFixed(1)},${(9+R()*17).toFixed(1)}`}
 return `<svg class="dzx-sg" viewBox="0 0 ${Math.ceil(x)+8} 34" aria-hidden="true"><path d="${d}" fill="none" stroke="#1e2a44" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
const sect=(t)=>`<h5 class="dzx-h"><span>${t}</span></h5>`;

/* ───────────── per-person context ───────────── */
function ctxOf(el,p){
 const seed=String(p.pcm&&p.real?p.real:p.name),F={};
 el.querySelectorAll('.dz-p[data-i="0"] .dz-id dl dt').forEach(dt=>{const dd=dt.nextElementSibling;if(dd)F[dt.textContent.trim()]=dd});
 const gen=(p.pcm||p.cat==='ก'||p.cat==='ข'||p.name==='นายเซมเบ้')?48:(p.beta50||p.cat==='50m'||p.cat==='50f')?50:49;
 const R=rng(seed);
 return{seed,F,gen,year:YEAR[gen],dev:/^รัญชน์ เทวา/.test(p.name),special:!!(p.secret&&!p.pcm),
  sn:`${gen}-${String(100000+h32(seed+'|sn')%900000)}`,
  recv:`${1+Math.floor(R()*27)} ${MON[3+Math.floor(R()*5)]} ${YEAR[gen]}`,
  txt:k=>(F[k]?F[k].textContent.replace(/\s+/g,' ').trim():'')}}

/* ───────────── pentagon: bigger + tooltip ───────────── */
function radarTips(wrap,p){const svg=wrap&&wrap.querySelector('svg');if(!svg||!p.s||p.s.length<5||wrap.dataset.tip)return;wrap.dataset.tip='1';
 const NS='http://www.w3.org/2000/svg',first=svg.querySelector('circle'),cx=+(first&&first.getAttribute('cx'))||200,cy=+(first&&first.getAttribute('cy'))||200,mid=144;
 const g=document.createElementNS(NS,'g');g.setAttribute('class','dzx-hits');
 const tip=document.createElement('div');tip.className='dzx-tip';tip.hidden=true;tip.setAttribute('role','status');wrap.appendChild(tip);
 let timer=0;const hide=()=>{tip.hidden=true;clearTimeout(timer)};
 for(let i=0;i<5;i++){const a=(i*72-90)*Math.PI/180,c=document.createElementNS(NS,'circle');
  c.setAttribute('cx',cx+Math.cos(a)*mid);c.setAttribute('cy',cy+Math.sin(a)*mid);c.setAttribute('r',36);c.setAttribute('fill','transparent');
  c.setAttribute('tabindex','0');c.setAttribute('role','button');c.setAttribute('aria-label',`${STE[i]} ${ST[i]} ${grade(p.s[i])} ${(+p.s[i]).toFixed(1)}`);c.style.cursor='pointer';
  const show=()=>{const cr=c.getBoundingClientRect(),wr=wrap.getBoundingClientRect(),y=cr.top-wr.top;
   tip.innerHTML=`<b>${STE[i]}</b> · ${ST[i]}<small>เกรด ${esc(grade(p.s[i]))} · ${(+p.s[i]).toFixed(1)} / 5</small>`;tip.hidden=false;
   tip.style.left=Math.max(60,Math.min(wr.width-60,cr.left-wr.left+cr.width/2))+'px';tip.style.top=(y<56?y+cr.height:y)+'px';tip.classList.toggle('dn',y<56)};
  c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()});c.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hide()});
  c.addEventListener('focus',show);c.addEventListener('blur',hide);
  c.addEventListener('click',e=>{e.stopPropagation();show();clearTimeout(timer);timer=setTimeout(hide,2600)});
  c.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
  g.appendChild(c)}
 svg.appendChild(g);document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))hide()},true)}

/* ───────────── page 1 · ประจำตัว: fill the lower half ───────────── */
function fillId(el,p,X){const P=el.querySelector('.dz-p[data-i="0"]');if(!P)return;
 const st=X.txt('สถานะ'),unit=X.txt('สังกัด'),role=X.txt('สายงาน'),un=(X.F.CALLSIGN&&X.F.CALLSIGN.querySelector('.dz-un'))?X.F.CALLSIGN.querySelector('.dz-un').textContent.replace(/[()]/g,''):'';
 const R=rng(X.seed+'|tl'),s=p.s&&p.s.length>=5?p.s:null,hasEval=!!el.querySelector('.dz-st'),best=(s&&hasEval)?s.indexOf(Math.max(...s)):-1;
 const m=(a,b)=>MON[a+Math.floor(R()*(b-a+1))],y=X.year;
 let tl;
 if(X.special)tl=[['????',`ไม่พบบันทึกการเข้าประจำการ ${rd(7)}`],['????',`หน่วยต้นสังกัด ${rd(10)}`],['NOW',`ปรากฏตัวในสนาม · ${rd(6)}`]];
 else{tl=[[`${m(4,6)} ${y}`,`เข้ารับการฝึกทหารใหม่ ณ ${rd(6+Math.floor(R()*4))}`],
  [`${m(8,10)} ${y}`,`ผ่านการทดสอบภาคสนามขั้นต้น${best>=0?` · ด้าน${ST[best]}ได้คะแนนเด่นที่สุด`:''}`],
  ...(unit?[[`${m(1,3)} ${y+1}`,`เข้าสังกัด ${esc(unit)}${role&&role!=='—'?` · สายงาน ${esc(role)}`:''}`]]:[])];
  if(un)tl.push([`${m(5,7)} ${y+1}`,`ได้รับมอบหมายหน่วย ${esc(un)}`]);
  tl.push(['NOW',`สถานะ${esc(st||'ประจำการ')}${hasEval&&s?` · ผลรวม ${esc(grade(p.ov))} (${(+p.ov).toFixed(1)})`:''}`])}
 const fn=[...el.querySelectorAll('.dz-p')].find(x=>x.querySelector('h5')&&/จุดแข็ง|ข้อสังเกต/.test(x.querySelector('h5').textContent));
 let sw='';if(fn){const uls=[...fn.querySelectorAll('ul')].slice(0,2),hs=[...fn.querySelectorAll('h5')].slice(0,2);
  sw=`<div class="dzx-two">${uls.map((u,i)=>`<div><b>${esc(hs[i]?hs[i].textContent:'')}</b>${u.outerHTML}</div>`).join('')}</div>`}
 const bars=(s&&hasEval)?`<table class="dz-st dzx-bars">${s.map((v,i)=>`<tr><td>${STE[i].toUpperCase()}</td><td><u><i style="width:${Math.max(0,Math.min(100,v/5*100))}%"></i></u></td><td class="dz-hg">${esc(grade(v))}</td><td>${(+v).toFixed(1)}</td></tr>`).join('')}</table>`:'';
 const box=document.createElement('div');box.className='dzx-more';
 box.innerHTML=`<div class="dzx-reg"><div class="bc">${barcode(X.seed+'|bc',132,30)}<small>${esc(X.sn)}</small></div><div class="recv" style="--sr:${(-9+Math.floor(R()*14))}deg"><small>RECEIVED</small><b>${X.recv}</b><small>PCM${X.gen} · ADMIN</small></div></div>`
  +sect('ทะเบียนประวัติ · SERVICE RECORD')+`<ol class="dzx-tl">${tl.map(([t,x],i)=>`<li${t==='NOW'?' class="now"':''}><time>${t}</time>${x}</li>`).join('')}</ol>`
  +(bars?sect('ทักษะรายด้าน · SKILLS')+bars:'')+(sw?sect('จุดแข็ง / ข้อสังเกต')+sw:'');
 P.appendChild(box)}

/* ───────────── page 3 · ผลประเมิน → evaluation form ───────────── */
function evalForm(el,p,X){const P=[...el.querySelectorAll('.dz-p')].find(x=>x.querySelector('.dz-st')&&!x.querySelector('.dzx-bars')||(x.querySelector('.dz-h span')||{}).textContent==='ผลประเมิน');
 if(!P||!p.s||p.s.length<5||P.querySelector('.dzx-ev'))return;
 const remark=(P.querySelector('p.dz-type')||{}).textContent||'',R=rng(X.seed+'|ev');
 const rows=p.s.map((v,i)=>{const n=Math.max(1,Math.min(5,Math.round(+v)));return `<tr><th scope="row">${ST[i]}<small>${STE[i]}</small></th>${[1,2,3,4,5].map(k=>`<td><span class="bx${k===n?' on':''}" role="img" aria-label="${k===n?'เลือก':'ไม่เลือก'} ${k}"></span></td>`).join('')}<td class="sc">${(+v).toFixed(1)}</td></tr>`}).join('');
 const ev=document.createElement('div');ev.className='dzx-ev';
 ev.innerHTML=`<h4>แบบประเมินผลประจำปี · EVALUATION FORM</h4><div class="meta"><span>เลขที่ EV-${X.year+1}-${String(h32(X.seed+'|ev')%9000+1000)}</span><span>ผู้ถูกประเมิน: ${esc(String(p.pcm&&p.real?p.real:p.name).split(' ')[0])}</span></div>
 <table><thead><tr><th></th>${[1,2,3,4,5].map(k=>`<th>${k}</th>`).join('')}<th>คะแนน</th></tr></thead><tbody>${rows}</tbody></table>
 <div class="rem"><b>ความเห็นผู้ประเมิน</b><p class="dz-hand">${esc(remark)}</p></div>
 <div class="sigrow"><div><span class="ln">${X.dev?'':`<span class="dzx-sgw">${scrib(X.seed)}<i class="dzx-bk"></i></span>`}</span><small>ลงชื่อ ผู้ประเมิน ${X.dev?'—':`(${rd(8)})`}</small></div><div><span class="ln"><span class="dt">${rd(6)}</span></span><small>วันที่</small></div></div>`;
 const key=P.querySelector('.dz-key');key?P.insertBefore(ev,key):P.appendChild(ev);
 const t0=P.querySelector('p.dz-type'),g0=P.querySelector('.dz-sig.r');if(t0)t0.style.display='none';if(g0)g0.style.display='none'}

/* ───────────── page 4 · อุปกรณ์: dog tag + ID card ───────────── */
function idCards(el,p,X){const P=[...el.querySelectorAll('.dz-p')].find(x=>(x.querySelector('.dz-h span')||{}).textContent==='อุปกรณ์');if(!P||P.querySelector('.dzx-ids'))return;
 const name=String(p.pcm&&p.real?p.real:p.name),cs=X.dev?'REDACTED':(X.F.CALLSIGN?X.F.CALLSIGN.childNodes[0]&&X.F.CALLSIGN.childNodes[0].textContent.trim():'')||name.split(' ')[0].toUpperCase();
 const unit=X.txt('สังกัด')||'—',sp=X.special,S=sp?rd(8):esc(X.sn),Y=sp?rd(4):X.year;
 const w=document.createElement('div');w.className='dzx-wrap';
 w.innerHTML=sect('🪪 บัตรประจำตัว · ป้ายชื่อ (DOG TAG)')+`<div class="dzx-ids">
  <div class="dzx-idc"><div class="hd"><b>บัตรประจำตัวผู้สมัคร</b><small>PCM Game · PCM${X.gen}</small></div>
   <div class="bd"><img src="${esc(p.img)}" alt=""><dl><dt>ชื่อ</dt><dd>${esc(name)}</dd><dt>สังกัด</dt><dd>${esc(unit)}</dd><dt>เลขทะเบียน</dt><dd>${S}</dd><dt>เข้าประจำการ</dt><dd>${Y}</dd></dl></div>
   <div class="ft">${barcode(X.seed+'|idc',120,18)}<small>บัตรสมมติของเกม · ไม่ใช่เอกสารจริง</small></div></div>
  <div class="dzx-tags"><div class="chain" aria-hidden="true"></div>
   <div class="dzx-tag t1"><i class="hole"></i><b>${sp?rd(9):esc(name.split(' ')[0].toUpperCase())}</b><span>${S}</span><span>PCM${X.gen} · ${Y}</span><span>${esc(unit)}</span></div>
   <div class="dzx-tag t2"><i class="hole"></i><b>${sp?rd(6):esc(cs)}</b><span>CALLSIGN</span><span>${S}</span></div></div></div>`;
 P.appendChild(w)}

/* ───────────── page 5 · บันทึกภาคสนาม: handwritten margins ───────────── */
function fieldNotes(el,p,X){const P=[...el.querySelectorAll('.dz-p')].find(x=>(x.querySelector('.dz-h span')||{}).textContent==='บันทึกภาคสนาม');if(!P||P.dataset.fn)return;P.dataset.fn='1';P.classList.add('dzx-fn');
 const R=rng(X.seed+'|fn'),pen=['✓ ตรวจแล้ว','ดูซ้ำ!','น่าสนใจ','ติดตามต่อ','จริง ๆ นะ','โอเค'];
 const ul=P.querySelectorAll('ul');if(ul[0]&&ul[0].children[0])ul[0].children[0].insertAdjacentHTML('beforeend',`<span class="dzx-mg" style="--r:${(-8+Math.floor(R()*10))}deg">${pen[Math.floor(R()*pen.length)]}</span>`);
 if(ul[1]&&ul[1].children[0])ul[1].children[0].insertAdjacentHTML('beforeend',`<span class="dzx-mg" style="--r:${(2+Math.floor(R()*8))}deg;top:auto;bottom:-6px">↖ ${pen[Math.floor(R()*pen.length)]}</span>`);
 if(!X.dev&&!X.special)P.insertAdjacentHTML('beforeend',`<div class="dzx-fsig">✎ ตรวจสนามแล้ว · ${rd(5)}</div>`)}

/* ───────────── redaction on the callsign (รัญชน์) ───────────── */
function markCs(el){el.querySelectorAll('.dz-cs,.dz-tab').forEach(n=>{const t=n.firstChild;if(!t||t.nodeType!==3||t.textContent.trim()!=='REDACTED')return;
 const s=document.createElement('span');s.className='dzx-mk';s.setAttribute('role','img');s.setAttribute('aria-label','REDACTED');s.innerHTML='<span class="bb" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="tx" aria-hidden="true">REDACTED</span>';n.replaceChild(s,t)})}

/* ───────────── motion: typewriter + stamp slam + thud ───────────── */
let AC=null;function thud(){try{if(!window.A49||!window.A49.ok||document.body.classList.contains('perf'))return;AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.22);
 const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.05,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)*.3;n.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;n.connect(f);f.connect(AC.destination);n.start(t)}catch(e){}}
function prepType(el,X){const out=[];const want=[X.F.CALLSIGN,X.F.ชื่อ,X.F.สถานะ];
 want.forEach((dd,k)=>{if(!dd||(k===0&&X.dev))return;const nodes=[];const w=document.createTreeWalker(dd,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.dz-un')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while((n=w.nextNode()))if(n.textContent.trim())nodes.push([n,n.textContent]);
  if(!nodes.length)return;dd.style.minHeight=dd.offsetHeight+'px';nodes.forEach(([nd])=>nd.textContent='');out.push({dd,nodes})});return out}
function runType(list){let li=0,ni=0,ci=0;const tick=()=>{if(li>=list.length)return;const it=list[li];it.dd.classList.add('dzx-caret');const [nd,full]=it.nodes[ni];ci++;nd.textContent=full.slice(0,ci);
  if(ci>=full.length){ci=0;ni++;if(ni>=it.nodes.length){it.dd.classList.remove('dzx-caret');it.dd.style.minHeight='';ni=0;li++}}setTimeout(tick,li<list.length?24:0)};tick()}
function animate(el,X){if(reduced()||el.classList.contains('open'))return;
 const list=prepType(el,X),gr=el.querySelector('.dz-p[data-i="0"] .dz-grade');gr&&gr.classList.add('dzx-pre');
 let done=0;const go=()=>{if(done)return;done=1;obs.disconnect();setTimeout(()=>{runType(list);if(gr){gr.classList.remove('dzx-pre');gr.classList.add('dzx-slam');setTimeout(thud,260)}},430)};
 const obs=new MutationObserver(()=>{if(el.classList.contains('open'))go()});obs.observe(el,{attributes:true,attributeFilter:['class']});
 setTimeout(go,1400)}

/* keep the stack as tall as its tallest page on narrow screens, so the page scrolls instead of the paper */
function fit(el){const stack=el.querySelector('.dz-stack');if(!stack)return;if(innerWidth>=1000){stack.style.minHeight='';return}
 let h=0;el.querySelectorAll('.dz-p').forEach(x=>{h=Math.max(h,x.scrollHeight)});stack.style.minHeight=Math.min(h+4,1500)+'px'}

function enhance(el,p){const X=ctxOf(el,p),R=rng(X.seed+'|pr');
 el.style.setProperty('--pr',((R()*6-3)||1.2).toFixed(1)+'deg');el.style.setProperty('--gr',(5+Math.floor(R()*6))+'deg');el.style.setProperty('--gi',(.74+R()*.2).toFixed(2));
 /* desk details */
 el.querySelectorAll('.dz-ph').forEach(ph=>{ph.insertAdjacentHTML('beforeend','<i class="dzx-tape"></i>')});
 const P0=el.querySelector('.dz-p[data-i="0"]');if(P0){P0.insertAdjacentHTML('afterbegin',`<i class="dzx-staple"></i><i class="dzx-ring" style="right:${8+Math.floor(R()*30)}px;top:${150+Math.floor(R()*70)}px;--rr:${Math.floor(R()*360)}deg"></i>`)}
 if(X.dev)markCs(el);
 const run=f=>{try{f()}catch(e){console.warn('dz_extra',e)}};
 run(()=>fillId(el,p,X));run(()=>evalForm(el,p,X));run(()=>idCards(el,p,X));run(()=>fieldNotes(el,p,X));
 el.querySelectorAll('.dz-dialS,.dz-dial').forEach(w=>run(()=>radarTips(w,p)));
 run(()=>animate(el,X));
 const f=()=>fit(el);f();setTimeout(f,350);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(f);
 el.querySelectorAll('.dz-tabs button').forEach(b=>b.addEventListener('click',()=>setTimeout(f,30)));
 addEventListener('resize',f)}

/* ───────────── hook ───────────── */
const wrapped=function(i){const r=prev.apply(this,arguments);try{const stage=document.getElementById('stage'),el=stage&&stage.querySelector('.dz');
 if(el&&!el.dataset.dx){const idx=i==null?G('cur'):i,p=(G('view')||[]).find(v=>v.i===idx);if(p){el.dataset.dx='1';enhance(el,p)}}}catch(e){console.warn('dz_extra',e)}return r};
try{window.show=wrapped;show=wrapped}catch(e){}

/* ───────────── styles ───────────── */
const NOISE="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .36 0 0 0 0 .28 0 0 0 0 .14 0 0 0 .10 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const s=document.createElement('style');s.textContent=`
/* paper + desk */
.dz .dz-p{background-image:${NOISE},repeating-linear-gradient(0deg,transparent 0 27px,#0000000c 27px 28px)}
.dz .dz-ph{transform:rotate(var(--pr,-2.5deg))}
.dzx-tape{position:absolute;top:-10px;left:50%;width:58px;height:19px;margin-left:-29px;transform:rotate(calc(var(--pr,-2deg) * -1.6));background:linear-gradient(90deg,#f1e4b0cc,#e8d89acc);box-shadow:0 1px 2px #0003;clip-path:polygon(0 8%,3% 0,6% 10%,9% 0,100% 0,97% 50%,100% 100%,6% 100%,3% 90%,0 100%,2% 50%);z-index:2;pointer-events:none}
.dzx-staple{position:absolute;top:7px;right:14px;width:24px;height:6px;border-radius:1px;background:linear-gradient(#d5dae0,#7d858e);transform:rotate(-7deg);box-shadow:0 1px 1px #0006;z-index:3;pointer-events:none}
.dzx-ring{position:absolute;width:92px;height:92px;border-radius:50%;border:5px solid rgba(128,78,32,.17);box-shadow:inset 0 0 7px rgba(128,78,32,.13),0 0 5px rgba(128,78,32,.08);-webkit-mask:conic-gradient(#000 0 300deg,transparent 300deg);mask:conic-gradient(#000 0 300deg,transparent 300deg);transform:rotate(var(--rr,0deg));mix-blend-mode:multiply;pointer-events:none;z-index:1}
/* redaction */
.dzx-rd{background:#111;color:#111;border-radius:1px;box-shadow:0 0 0 1px #111;user-select:none;-webkit-user-select:none;letter-spacing:-.06em;padding:0 1px;font-family:"Special Elite",monospace}
.dzx-mk{display:inline-flex;align-items:center;gap:.45em;vertical-align:middle;line-height:1.2}
.dzx-mk .tx{color:#c0392b;letter-spacing:.12em;font-weight:700}
.dzx-mk .bb{position:relative;display:inline-block;width:4.6em;height:1.25em;flex:none}
.dzx-mk .bb i{position:absolute;background:#0b0b0d;border-radius:2px 6px 3px 5px/5px 2px 6px 3px;box-shadow:0 0 0 .6px #000,0 0 3px #000a}
.dzx-mk .bb i:nth-child(1){left:0;top:0;width:78%;height:58%;transform:rotate(-1.6deg)}
.dzx-mk .bb i:nth-child(2){left:18%;top:34%;width:82%;height:66%;transform:rotate(1.3deg)}
.dzx-mk .bb i:nth-child(3){left:-6%;top:52%;width:56%;height:52%;transform:rotate(.9deg)}
.dzx-mk .bb i:nth-child(4){left:-5%;top:42%;width:112%;height:14%;transform:rotate(-2.6deg);border-radius:6px}
.dz-tab .dzx-mk{letter-spacing:.1em}
/* bigger pentagon */
.dz .dz-row{grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"patch dial grade"}
.dz .dz-patch{grid-area:patch}.dz .dz-dialS{grid-area:dial;max-width:none;width:100%;min-width:0;transform:none;margin:0 auto;position:relative}.dz .dz-grade{grid-area:grade}
.dz .dz-dialS .dial{width:100%;max-width:min(100%,300px);margin:0 auto}.dz .dz-dialS .dial svg,.dz .dz-dial .dial svg{display:block;width:100%;height:auto}
.dz .dz-dial{position:relative}
@media(max-width:560px){.dz .dz-row{grid-template-columns:1fr 1fr;grid-template-areas:"dial dial" "patch grade";row-gap:8px}.dz .dz-patch{justify-self:start}.dz .dz-grade{justify-self:end}.dz .dz-dialS .dial{max-width:270px}}
@media(min-width:760px){.dz .dz-dialS .dial{max-width:330px}}@media(min-width:1000px){.dz .dz-dialS .dial{max-width:390px}}
.dzx-tip{position:absolute;z-index:8;pointer-events:none;background:#1a1f26;color:#f3ecdc;font:600 12.5px/1.35 "Sarabun",sans-serif;padding:6px 10px;border-radius:6px;box-shadow:0 3px 12px #0007;white-space:nowrap;transform:translate(-50%,-112%);text-align:center}.dzx-tip.dn{transform:translate(-50%,8%)}.dzx-tip small{display:block;font-weight:400;opacity:.8}
.dzx-hits circle:focus-visible{outline:2px dashed #b3261e;outline-offset:-4px}
/* sections */
.dzx-more{margin-top:16px}
.dzx-h{margin:16px 0 6px;font:600 12px "Special Elite","Sarabun",monospace;letter-spacing:.08em;display:flex;align-items:center;gap:8px}.dzx-h:after{content:"";flex:1;border-top:1px dashed #0004}
.dzx-reg{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.dzx-reg .bc{display:flex;flex-direction:column;gap:2px}.dzx-reg .bc small{font:10.5px "Special Elite",monospace;letter-spacing:.2em;opacity:.7}
.dzx-bcs{display:block;max-width:100%;height:auto}
.dzx-reg .recv{display:inline-flex;flex-direction:column;align-items:center;border:2px solid #1d4e89;color:#1d4e89;font-family:"Special Elite",monospace;letter-spacing:.1em;padding:3px 10px;transform:rotate(var(--sr,-6deg));opacity:.8;mix-blend-mode:multiply;line-height:1.25}.dzx-reg .recv b{font-size:14px}.dzx-reg .recv small{font-size:9px}
.dzx-tl{list-style:none;margin:4px 0 0;padding:0 0 0 18px;border-left:2px solid #0004;font-size:13.5px}
.dzx-tl li{position:relative;margin:0 0 10px;line-height:1.6}
.dzx-tl li:before{content:"";position:absolute;left:-25px;top:.5em;width:9px;height:9px;border-radius:50%;background:var(--pp);border:2px solid var(--ink)}.dzx-tl li.now:before{background:var(--red);border-color:var(--red)}
.dzx-tl time{display:inline-block;min-width:78px;margin-right:8px;font:11px "Special Elite",monospace;opacity:.7;letter-spacing:.04em}
.dzx-bars{margin-bottom:0;table-layout:fixed}.dzx-bars td:nth-child(1){width:88px}.dzx-bars td:nth-child(3){width:30px}.dzx-bars td:nth-child(4){width:36px;text-align:right}
.dzx-two{display:grid;grid-template-columns:1fr;gap:6px 18px;font-size:13.5px}@media(min-width:470px){.dzx-two{grid-template-columns:1fr 1fr}}.dzx-two b{font-size:13px}.dzx-two ul{margin:2px 0 0;padding-left:18px;line-height:1.65}.dzx-two ul.w li{color:#7a2a20}
/* evaluation form */
.dzx-ev{margin:16px 0 4px;border:1.5px solid var(--ink);padding:10px 12px 14px;background:#ffffff55;position:relative}
.dzx-ev h4{margin:0 0 4px;font:600 12.5px "Special Elite","Sarabun",monospace;letter-spacing:.1em;text-align:center;border-bottom:1px solid var(--ink);padding-bottom:5px}
.dzx-ev .meta{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font:10.5px "Special Elite",monospace;opacity:.75;margin:4px 0 6px}
.dzx-ev table{width:100%;border-collapse:collapse;font-size:12.5px}.dzx-ev th,.dzx-ev td{border:1px solid #0003;padding:3px 4px;text-align:center}
.dzx-ev thead th{font:600 11px "Special Elite",monospace;background:#0000000a}.dzx-ev tbody th{text-align:left;font-weight:600}.dzx-ev tbody th small{display:block;font:9.5px "Special Elite",monospace;opacity:.6}
.dzx-ev .bx{display:inline-grid;place-items:center;width:18px;height:18px;border:1.5px solid var(--ink);border-radius:0;background:transparent;box-shadow:none;font:500 16px/1 "Mali","Sarabun",cursive;font-style:normal;color:#1e2a44;vertical-align:middle}.dzx-ev .bx.on{background:linear-gradient(45deg,transparent 44%,#1e2a44 44% 56%,transparent 56%),linear-gradient(-45deg,transparent 44%,#1e2a44 44% 56%,transparent 56%)}.dzx-ev .sc{font:600 12px "Special Elite",monospace;width:44px}
.dzx-ev .rem{margin:10px 0 4px}.dzx-ev .rem b{font-size:12px}.dzx-ev .rem p{margin:3px 0 0;padding:2px 0;border-bottom:1px solid #0003;background:repeating-linear-gradient(0deg,transparent 0 26px,#0002 26px 27px);font-size:14px}
.dzx-ev .sigrow{display:grid;grid-template-columns:1.4fr 1fr;gap:16px;margin-top:14px}.dzx-ev .sigrow>div{display:flex;flex-direction:column}
.dzx-ev .ln{display:flex;align-items:flex-end;justify-content:center;min-height:36px;border-bottom:1.5px solid var(--ink);position:relative}.dzx-ev .sigrow small{font-size:11px;opacity:.75;margin-top:3px}.dzx-ev .dt{font-size:12px;padding-bottom:2px}
.dzx-sgw{position:relative;display:block;width:120px;padding-bottom:2px}.dzx-sg{width:100%;height:32px;display:block}
.dzx-bk{position:absolute;left:-4px;right:-4px;top:5px;height:19px;background:#0b0b0d;border-radius:2px 5px 3px 4px;transform:rotate(-1.5deg);box-shadow:0 0 0 .5px #000}
/* dog tag + id card */
.dzx-ids{display:grid;gap:18px;grid-template-columns:1fr;align-items:start}@media(min-width:560px){.dzx-ids{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)}}
.dzx-idc{background:linear-gradient(160deg,#f7f3e6,#e5dcc2);border:1px solid #0003;border-radius:8px;box-shadow:0 4px 10px #0004;overflow:hidden;transform:rotate(-1deg);font-size:12.5px;max-width:360px}
.dzx-idc .hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px;background:#3f5a2e;color:#f3ecdc;padding:6px 10px}.dzx-idc .hd b{font-size:13px}.dzx-idc .hd small{font:10px "Special Elite",monospace;letter-spacing:.08em}
.dzx-idc .bd{display:grid;grid-template-columns:76px 1fr;gap:10px;padding:10px}.dzx-idc img{width:76px;aspect-ratio:4/5;object-fit:cover;object-position:50% 20%;border:2px solid #fff;box-shadow:0 1px 4px #0004}
.dzx-idc dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:2px 8px;align-content:start}.dzx-idc dt{font:10px "Special Elite",monospace;opacity:.6}.dzx-idc dd{margin:0;font-weight:600;word-break:break-word}
.dzx-idc .ft{display:flex;justify-content:space-between;align-items:flex-end;gap:8px;padding:0 10px 8px}.dzx-idc .ft small{font-size:9px;opacity:.6;text-align:right}.dzx-idc .ft .dzx-bcs{width:96px}
.dzx-tags{position:relative;display:flex;gap:14px;justify-content:center;padding-top:40px}
.dzx-tags .chain{position:absolute;top:6px;left:26%;right:26%;height:40px;border:3px dotted #8b929b;border-bottom:0;border-radius:60px 60px 0 0}
.dzx-tag{position:relative;width:104px;min-height:132px;padding:22px 8px 10px;border-radius:12px;display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;background:linear-gradient(145deg,#eceff2,#a3abb4 45%,#dde2e7 60%,#7f8892);box-shadow:0 4px 8px #0005,inset 0 0 0 2px #ffffff77;font-family:"Special Elite",monospace;color:#3a4048;text-shadow:0 1px 0 #fffa,0 -1px 0 #0002}
.dzx-tag.t1{transform:rotate(-4deg)}.dzx-tag.t2{transform:rotate(5deg);margin-top:8px}
.dzx-tag .hole{position:absolute;top:7px;left:50%;width:11px;height:11px;margin-left:-5.5px;border-radius:50%;background:#2a2e34;box-shadow:inset 0 1px 2px #000a,0 1px 0 #fff8}
.dzx-tag b{font-size:12px;letter-spacing:.06em;word-break:break-word;line-height:1.25}.dzx-tag span{font-size:10px;letter-spacing:.05em;line-height:1.3;word-break:break-word}
/* handwritten field notes */
.dzx-fn h5{position:relative;display:inline-block;font:500 16px "Mali","Sarabun",cursive;color:#1e2a44;margin-top:12px}
.dzx-fn h5:after{content:"";position:absolute;left:0;right:-8px;bottom:-4px;height:5px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='6'%3E%3Cpath d='M0 3 Q3 0 6 3 T12 3 T18 3 T24 3' fill='none' stroke='%23b3261e' stroke-width='1.3'/%3E%3C/svg%3E") repeat-x;opacity:.75}
.dzx-fn ul{padding-left:20px}.dzx-fn li{position:relative;font:500 14.5px/1.9 "Mali","Sarabun",cursive;color:#1e2a44}.dzx-fn li::marker{color:#b3261e}.dzx-fn ul.w li{color:#7a2a20}.dzx-fn li:nth-child(even){transform:rotate(.4deg)}.dzx-fn li:nth-child(odd){transform:rotate(-.3deg)}
.dzx-mg{position:absolute;right:-2px;top:-8px;font:500 12px "Mali",cursive;color:#b3261e;transform:rotate(var(--r,-5deg));opacity:.85;pointer-events:none;white-space:nowrap;background:#f3ecdcd9;padding:0 3px}
.dzx-fsig{margin-top:14px;text-align:right;font:500 13px "Mali",cursive;color:#1e2a44;transform:rotate(-1.5deg)}
/* motion */
.dzx-caret:after{content:"▌";margin-left:1px;animation:dzxBl .6s steps(2) infinite;opacity:.7}@keyframes dzxBl{50%{opacity:0}}
.dz-grade{opacity:var(--gi,.9)}.dz-grade.dzx-pre{opacity:0!important}
.dz-grade.dzx-slam{animation:dzxSlam .62s cubic-bezier(.2,.7,.3,1) both}
@keyframes dzxSlam{0%{transform:rotate(var(--gr,7deg)) scale(2.7);opacity:0}52%{transform:rotate(var(--gr,7deg)) scale(.9);opacity:1}70%{transform:rotate(var(--gr,7deg)) scale(1.07)}100%{transform:rotate(var(--gr,7deg)) scale(1);opacity:var(--gi,.9)}}
.dz .dz-grade{transform:rotate(var(--gr,7deg))}
@media (prefers-reduced-motion:reduce){.dz-grade.dzx-slam{animation:none}.dzx-caret:after{animation:none}}
body.perf .dz-grade.dzx-slam{animation:none}
`;document.head.appendChild(s);

/* the dossier already rendered once before this file loaded — draw the current folder again so it gets the extras */
setTimeout(()=>{try{const c=G('cur'),el=document.querySelector('#stage .dz');if(el&&!el.dataset.dx&&c!=null)window.show(c,false)}catch(e){}},120);
})();
