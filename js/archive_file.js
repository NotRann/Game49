/* archive_file.js — one personnel file of the DOSSIER, opened on the desk: who it is on the left leaf, the paper on the right, the dividers of the folder at its edge.
   It writes nothing about anybody. Every page, seal, chart, link and button is the element that dossier.js, dz_folder2.js and dz_extra.js made, with its own rules; here they get their places. Loads after those and archive_data.js. */
(function(){'use strict';
const D=window.ARCD;if(!D)return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* which paper a page is: dossier.js wrote it on the page */
const kinds=(el,arts)=>arts.map(a=>a.dataset.kd||'id');

/* x: {r: record, form: variant or null, want: kind to open, on(kind), pair(id), unit(w), event(key), photo(index)} */
function frame(el,x){
 if(el.dataset.af||!el.querySelector('.dz-tabs'))return null;el.dataset.af='1';el.classList.add('af9');
 const r=x.r,p=x.form?x.form.p:r.p,arts=[...el.querySelectorAll('.dz-p')],nav=el.querySelector('.dz-tabs'),btns=[...nav.querySelectorAll('button')],fold=el.querySelector('.dz-fold'),stack=el.querySelector('.dz-stack');
 const KD=kinds(el,arts);arts.forEach((a,i)=>{a.dataset.kind=KD[i];const s=a.querySelector('.dz-h small');if(s&&D.KIND[KD[i]]&&!s.dataset.o)s.dataset.no=DZ.no(p)+'/'+D.KIND[KD[i]].code});
 /* dividers. A paper that is not complete says how far it is; one with something new says that */
 nav.setAttribute('aria-label','เอกสารในแฟ้ม');
 btns.forEach((b,i)=>{const k=KD[i],d=x.form?null:D.doc(r,k);b.dataset.k=k;
  b.innerHTML='<small>'+(D.KIND[k]?D.KIND[k].en:'')+'</small><span>'+(D.KIND[k]?D.KIND[k].th:E(b.textContent))+'</span>'+(d&&d.part&&!d.full?'<em>'+d.part.join('/')+'</em>':'')+(!x.form&&D.isNew(r,k)?'<i class="nw">ใหม่</i>':'')});
 /* the photograph itself moves, so whatever happens to it (59, the grader) still happens */
 const L=document.createElement('aside');L.className='af-l';const row={},dl=arts[0].querySelector('.dz-id dl');
 if(dl)dl.querySelectorAll('dt').forEach(t=>{if(t.nextElementSibling)row[t.textContent.trim()]=t.nextElementSibling});
 const tab=el.querySelector('.dz-tab'),un=row.CALLSIGN&&row.CALLSIGN.querySelector('.dz-un');
 L.innerHTML='<div class="af-ph"></div><div class="af-who"><h2 class="af-cs">'+(tab?tab.innerHTML:'')+'</h2><p class="af-nm">'+E(D.T(()=>p.pcm&&p.real?p.real:p.name,''))+'</p>'+(un?'<p class="af-un">'+E(un.textContent.replace(/[()]/g,''))+'</p>':'')+'</div><dl class="af-dl"><dt>แฟ้ม</dt><dd class="m">'+E(DZ.no(p))+'</dd>'+
  ['รุ่น','สังกัด','สายงาน','ความชำนาญ'].filter(k=>row[k]).map(k=>'<dt>'+k+'</dt><dd>'+row[k].innerHTML+'</dd>').join('')+'</dl>';
 /* the longest word of the callsign stays on one line */{const c=L.querySelector('.af-cs');c.style.setProperty('--n',Math.max(6,...c.textContent.trim().split(/\s+/).map(w=>[...w].length)))}
 const ph=arts[0].querySelector('.dz-ph'),sq=arts[0].querySelector('.dz-sqA');if(ph){L.querySelector('.af-ph').appendChild(ph);ph.tabIndex=0;ph.setAttribute('role','button');ph.setAttribute('aria-label','ดูภาพขยาย');ph.addEventListener('click',()=>x.photo());ph.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.photo()}})}if(sq)L.querySelector('.af-who').appendChild(sq);
 /* what he is connected with: pairs of the register, his unit */
 const PR=D.pairsOf(r.name).filter(o=>o.reg),oth=o=>o.a.name===r.name?o.b:o.a,ln=document.createElement('nav');ln.className='af-ln';ln.setAttribute('aria-label','แฟ้มที่เกี่ยวข้อง');
 ln.innerHTML='<h3>แฟ้มที่เกี่ยวข้อง</h3>'+(x.form?'<button type="button" data-own><img src="'+E(r.th)+'" alt="" loading="lazy"><span><small>เจ้าของแฟ้ม</small><b>'+E(r.call)+'</b></span></button>':'')+PR.map(o=>'<button type="button" class="'+o.k.toLowerCase()+'" data-pr="'+E(o.id)+'"><img src="'+E(oth(o).th)+'" alt="" loading="lazy"><span><small>'+o.k+(o.beta?' BETA':'')+'</small><b>'+E(oth(o).call)+'</b></span></button>').join('')+
  (r.sq?'<button type="button" data-un="'+E(r.sq)+'">'+(window.SQ?SQ.logo(r.sq,34):'')+'<span><small>หน่วย</small><b>'+E(r.sq)+(r.team?' '+r.team:'')+'</b></span></button>':'');

 const EV=x.form?[]:D.eventsOf(r);ln.insertAdjacentHTML('beforeend',EV.map(o=>'<button type="button" data-ev="'+o.k+'"><img src="img/menu/'+o.im+'.jpg" alt="" loading="lazy"><span><small>มีชื่อในเหตุการณ์</small><b>'+E(o.t)+'</b></span></button>').join(''));
 ln.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ev)x.event(b.dataset.ev);else if(b.dataset.pr)x.pair(b.dataset.pr);else if(b.dataset.un)x.unit(b.dataset.un);else x.own()});
 if(ln.children.length>1)L.appendChild(ln);
 const acts=el.querySelector('.dz-acts');if(acts)L.appendChild(acts);
 const M=document.createElement('div');M.className='af-m0';fold.insertBefore(M,fold.firstChild);
 const S=document.createElement('div');S.className='arf-s';S.appendChild(stack);const ft=document.createElement('div');ft.className='af-ft';S.appendChild(ft);M.append(L,S,nav);
 /* the biography in sheets: the history, what the class wrote, the statements of his variants. One sheet, no sheets to turn */
 {const a=arts[KD.indexOf('bio')],SH=a?[['.dz2-memo','ประวัติ'],['.dz-memo','จากเพื่อนร่วมรุ่น'],['.dz-vx','คำแถลงของร่าง']].map(q=>[a.querySelector(':scope>'+q[0]),q[1]]).filter(q=>q[0]):[];
  if(a&&SH.length>1&&!r.dev&&!r.uniq){const pg=document.createElement('nav');pg.className='af-pg';pg.setAttribute('aria-label','แผ่นในเอกสารนี้');pg.innerHTML=SH.map((q,i)=>'<button type="button" data-i="'+i+'"><b>'+(i+1)+'</b> <span>'+q[1]+'</span></button>').join('');a.querySelector('.dz-h').after(pg);
   const sh=(n,s)=>{SH.forEach((q,i)=>q[0].hidden=i!==n);[...pg.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));if(s)DZ.snd('page')};pg.addEventListener('click',e=>{const b=e.target.closest('button');if(b)sh(+b.dataset.i,1)});sh(0)}}
 /* one place that knows which page is up: dividers, the foot, the reader of the archive */
 let was=null;const now=()=>{const a=arts.find(q=>q.hasAttribute('data-on'));return a?KD[arts.indexOf(a)]:null};
 const turn=k=>{const i=KD.indexOf(k);if(i>=0)btns[i].click()};
 const mark=()=>{const k=now();if(k===was)return;const first=was===null;if(!first){const o=btns.find(b=>b.dataset.k===was),n=o&&o.querySelector('.nw');n&&n.remove()}was=k;btns.forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
  const i=KD.indexOf(k),nb=q=>D.KIND[q]?D.KIND[q].th:'';ft.innerHTML=(i>0?'<button type="button" data-k="'+KD[i-1]+'"><small>ก่อนหน้า</small>'+nb(KD[i-1])+'</button>':'<span></span>')+(i<KD.length-1?'<button type="button" class="n" data-k="'+KD[i+1]+'"><small>ถัดไป</small>'+nb(KD[i+1])+'</button>':'');
  const b=btns[i];if(b&&nav.scrollWidth>nav.clientWidth+4)nav.scrollLeft=b.offsetLeft-nav.clientWidth/2+b.offsetWidth/2;x.on(k,first)};
 ft.addEventListener('click',e=>{const b=e.target.closest('button');if(b)turn(b.dataset.k)});
 new MutationObserver(mark).observe(stack,{subtree:true,attributes:true,attributeFilter:['data-on']});
 if(x.want&&x.want!=='id')turn(x.want);mark();
 return{turn,kinds:KD}}
window.ARCF={frame,kinds};
})();
