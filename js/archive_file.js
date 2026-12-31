/* archive_file.js — one personnel file of the DOSSIER, opened on the desk: who it is on the left leaf, the paper on the right, the dividers of the folder at its edge.
   It writes nothing about anybody. Every page, seal, chart, link and button is the element that dossier.js, dz_folder2.js and dz_extra.js made, with its own rules; here they get their places. Loads after those and archive_data.js. */
(function(){'use strict';
const D=window.ARCD;if(!D)return;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TAG={CASE:'case',NET:'net',OBS:'psy'};
/* which paper a page is: by what is on it, not by its heading, which may stand in English */
function kinds(el,arts){const tags=[...el.querySelectorAll('.dz2-tray .dz2-stamp2')].map(x=>TAG[x.textContent.trim()]);let k=0;
 return arts.map((a,i)=>a.classList.contains('dz2-tray')?'tray':a.querySelector('.dz-h .dz2-bk')?tags[k++]||'case':i===0?'id':i===1?'bio':a.querySelector('.dz-forms')?'forms':a.querySelector('.dz-rec')?'field':a.querySelector('.dz-ld')||a.querySelector('.dzx-ids')?'kit':i===2?'eval':'kit')}
const LOCK='<svg class="lk" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2M3 7h10v7H3z"/></svg>';

/* x: {r: record, form: variant or null, want: kind to open, on(kind), pair(id), unit(w)} */
function frame(el,x){
 if(el.dataset.af||!el.querySelector('.dz-tabs'))return null;el.dataset.af='1';el.classList.add('af9');
 const r=x.r,p=x.form?x.form.p:r.p,arts=[...el.querySelectorAll('.dz-p')],nav=el.querySelector('.dz-tabs'),btns=[...nav.querySelectorAll('button')],fold=el.querySelector('.dz-fold'),stack=el.querySelector('.dz-stack');
 const KD=kinds(el,arts);arts.forEach((a,i)=>{a.dataset.kind=KD[i];const s=a.querySelector('.dz-h small');if(s&&D.KIND[KD[i]]&&!s.dataset.o)s.dataset.no=DZ.no(p)+'/'+D.KIND[KD[i]].code});
 /* dividers. The three secret papers get their own, and one for the clearance itself */
 const rows=[...el.querySelectorAll('.dz2-tray .dz2-row')],rowOf={};rows.forEach(w=>{const t=TAG[(w.querySelector('.dz2-stamp2')||{textContent:''}).textContent.trim()];if(t)rowOf[t]=w});
 nav.setAttribute('aria-label','เอกสารในแฟ้ม');
 btns.forEach((b,i)=>{const k=KD[i],w=rowOf[k],ok=!w||w.classList.contains('open');b.classList.remove('dz2-hid');b.dataset.k=k;b.classList.toggle('sx',!!w);b.classList.toggle('shut',!ok);
  b.innerHTML=k==='tray'?'<small>CLEARANCE</small><span>สิทธิ์เปิดอ่าน</span>':'<small>'+(D.KIND[k]?D.KIND[k].en:'')+'</small><span>'+(D.KIND[k]?D.KIND[k].th:E(b.textContent))+'</span>'+(w&&!ok?LOCK:'')});
 /* a paper that is locked: refused, with what opens it. The page itself holds nothing else */
 Object.keys(rowOf).forEach(k=>{const w=rowOf[k];if(w.classList.contains('open'))return;const a=arts[KD.indexOf(k)],d=D.doc(r,k)||{have:0,need:1,what:''};if(!a)return;
  const box=document.createElement('div');box.className='af-no';box.innerHTML='<b>ACCESS DENIED</b><p><span>ปิดผนึก</span> '+D.KIND[k].en+'</p><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>'+
   '<div class="arf-m" role="img" aria-label="'+d.have+'/'+d.need+'"><span>'+Array.from({length:d.need},(_,n)=>'<u class="'+(n<d.have?'on':'')+'"></u>').join('')+'</span><em>'+d.have+'/'+d.need+'</em></div>';
  a.querySelector('.dz-h').after(box)});
 /* the photograph itself moves, so whatever happens to it (59, the grader) still happens */
 const L=document.createElement('aside');L.className='af-l';const row={},dl=arts[0].querySelector('.dz-id dl');
 if(dl)dl.querySelectorAll('dt').forEach(t=>{if(t.nextElementSibling)row[t.textContent.trim()]=t.nextElementSibling});
 const tab=el.querySelector('.dz-tab'),un=row.CALLSIGN&&row.CALLSIGN.querySelector('.dz-un');
 L.innerHTML='<div class="af-ph"></div><div class="af-who"><h2 class="af-cs">'+(tab?tab.innerHTML:'')+'</h2><p class="af-nm">'+E(D.T(()=>p.pcm&&p.real?p.real:p.name,''))+'</p>'+(un?'<p class="af-un">'+E(un.textContent.replace(/[()]/g,''))+'</p>':'')+'</div><dl class="af-dl"><dt>แฟ้ม</dt><dd class="m">'+E(DZ.no(p))+'</dd>'+
  ['รุ่น','สังกัด','สายงาน','ความชำนาญ'].filter(k=>row[k]).map(k=>'<dt>'+k+'</dt><dd>'+row[k].innerHTML+'</dd>').join('')+'</dl>';
 /* the longest word of the callsign stays on one line */{const c=L.querySelector('.af-cs');c.style.setProperty('--n',Math.max(6,...c.textContent.trim().split(/\s+/).map(w=>[...w].length)))}
 const ph=arts[0].querySelector('.dz-ph'),sq=arts[0].querySelector('.dz-sqA');if(ph)L.querySelector('.af-ph').appendChild(ph);if(sq)L.querySelector('.af-who').appendChild(sq);
 /* what he is connected with: pairs of the register, his unit */
 const PR=D.pairsOf(r.name).filter(o=>o.reg),oth=o=>o.a.name===r.name?o.b:o.a,ln=document.createElement('nav');ln.className='af-ln';ln.setAttribute('aria-label','แฟ้มที่เกี่ยวข้อง');
 ln.innerHTML='<h3>แฟ้มที่เกี่ยวข้อง</h3>'+(x.form?'<button type="button" data-own><img src="'+E(r.th)+'" alt="" loading="lazy"><span><small>เจ้าของแฟ้ม</small><b>'+E(r.call)+'</b></span></button>':'')+PR.map(o=>'<button type="button" class="'+o.k.toLowerCase()+'" data-pr="'+E(o.id)+'"><img src="'+E(oth(o).th)+'" alt="" loading="lazy"><span><small>'+o.k+(o.beta?' BETA':'')+'</small><b>'+E(oth(o).call)+'</b></span></button>').join('')+
  (r.sq?'<button type="button" data-un="'+E(r.sq)+'">'+(window.SQ?SQ.logo(r.sq,34):'')+'<span><small>หน่วย</small><b>'+E(r.sq)+(r.team?' '+r.team:'')+'</b></span></button>':'');
 ln.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.pr)x.pair(b.dataset.pr);else if(b.dataset.un)x.unit(b.dataset.un);else x.own()});
 if(ln.children.length>1)L.appendChild(ln);
 const acts=el.querySelector('.dz-acts');if(acts)L.appendChild(acts);
 const M=document.createElement('div');M.className='af-m0';fold.insertBefore(M,fold.firstChild);
 const S=document.createElement('div');S.className='arf-s';S.appendChild(stack);const ft=document.createElement('div');ft.className='af-ft';S.appendChild(ft);M.append(L,S,nav);
 /* the five measures of the observer file as a figure, from the same five bars */
 el.querySelectorAll('.dz2-mts').forEach(m=>{const V=[...m.querySelectorAll('.dz2-mt')].map(q=>[q.querySelector('span').textContent,parseFloat(q.querySelector('u i').style.width)||0,q.classList.contains('top')?'top':q.classList.contains('low')?'low':'']);if(V.length!==5)return;
  const P=(i,q)=>{const t=(i*72-90)*Math.PI/180;return[(110+Math.cos(t)*q).toFixed(1),(92+Math.sin(t)*q).toFixed(1)]},ring=q=>'<polygon class="g" points="'+V.map((_,i)=>P(i,q)).join(' ')+'"/>',w=document.createElement('div');w.className='af-rad';
  w.innerHTML='<svg viewBox="0 0 220 186" role="img" aria-label="'+E(V.map(v=>v[0]+' '+Math.round(v[1])+'%').join(', '))+'">'+[17,34,51,68].map(ring).join('')+'<polygon class="v" points="'+V.map((v,i)=>P(i,v[1]*.68)).join(' ')+'"/>'+V.map((v,i)=>{const q=P(i,v[1]*.68),l=P(i,81);return'<circle class="'+v[2]+'" cx="'+q[0]+'" cy="'+q[1]+'" r="2.8"/><text x="'+l[0]+'" y="'+(+l[1]+3)+'" text-anchor="'+(i===0?'middle':i<3?'start':'end')+'">'+E(v[0])+'</text>'}).join('')+'</svg>';m.parentNode.insertBefore(w,m);w.appendChild(m)});
 /* one place that knows which page is up: dividers, the foot, the reader of the archive */
 let was=null;const now=()=>{const a=arts.find(q=>q.hasAttribute('data-on'));return a?KD[arts.indexOf(a)]:null};
 const turn=k=>{const i=KD.indexOf(k);if(i>=0)btns[i].click()};
 const mark=()=>{const k=now();if(k===was)return;const first=was===null;was=k;btns.forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
  const i=KD.indexOf(k),nb=q=>q&&D.KIND[q]?D.KIND[q].th:'สิทธิ์เปิดอ่าน';ft.innerHTML=(i>0?'<button type="button" data-k="'+KD[i-1]+'"><small>ก่อนหน้า</small>'+nb(KD[i-1])+'</button>':'<span></span>')+(i<KD.length-1?'<button type="button" class="n" data-k="'+KD[i+1]+'"><small>ถัดไป</small>'+nb(KD[i+1])+'</button>':'');
  const b=btns[i];if(b&&nav.scrollWidth>nav.clientWidth+4)nav.scrollLeft=b.offsetLeft-nav.clientWidth/2+b.offsetWidth/2;x.on(k,first)};
 ft.addEventListener('click',e=>{const b=e.target.closest('button');if(b)turn(b.dataset.k)});
 new MutationObserver(mark).observe(stack,{subtree:true,attributes:true,attributeFilter:['data-on']});
 if(x.want&&x.want!=='id')turn(x.want);mark();
 return{turn,kinds:KD}}
window.ARCF={frame,kinds};
})();
