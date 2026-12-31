/* dz_extra.js — extras layered on top of the dossier (dossier.js must load first)
   · bigger pentagon with per-axis tooltip (hover on PC, tap on phone)
   · desk realism: paper grain, tape, staple, coffee ring, tilted photo, redaction bars
   · animated OVERALL stamp (+ soft thud), typewriter reveal, handwritten field notes
   · ผลประเมิน as an evaluation form
   · รัญชน์ (PCM49): callsign REDACTED under several black marker strokes
   Everything is generated from the person's name, so each folder is different but never changes between reloads. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let r=h32(seed)||1;return()=>{r^=r<<13;r>>>=0;r^=r>>>17;r^=r<<5;r>>>=0;return r/4294967296}};
const ST=['วิชาการ','กำลังกาย','ความเป็นทหาร','สังคม','การทำงาน'],STE=['Academic','Muscle','Military','Social','Workskill'];
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('perf');
const grade=v=>{try{return G('gradeO')(+v)}catch(e){return ''}};
const prev=window.show;if(typeof prev!=='function')return;

/* ───────────── small builders ───────────── */

/* ───────────── per-person context ───────────── */
function ctxOf(el,p){
 const seed=String(p.pcm&&p.real?p.real:p.name),F={};
 el.querySelectorAll('.dz-p[data-i="0"] .dz-id dl dt').forEach(dt=>{const dd=dt.nextElementSibling;if(dd)F[dt.textContent.trim()]=dd});
 const gen=(p.pcm||p.cat==='ก'||p.cat==='ข'||p.name==='นายเซมเบ้')?48:(p.beta50||p.cat==='50m'||p.cat==='50f')?50:49;
 const R=rng(seed);
 return{seed,F,gen,dev:/^รัญชน์ เทวา/.test(p.name),special:!!(p.secret&&!p.pcm),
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

/* ───────────── page 3 · ผลประเมิน → evaluation form ───────────── */
function evalForm(el,p,X){const P=[...el.querySelectorAll('.dz-p')].find(x=>x.querySelector('.dz-st')&&!x.querySelector('.dzx-bars')||(x.querySelector('.dz-h span')||{}).textContent==='ผลประเมิน');
 if(!P||!p.s||p.s.length<5||P.querySelector('.dzx-ev'))return;
 const t0=P.querySelector(':scope>p.dz-type'),g0=P.querySelector('.dz-sig.r'),remark=t0?t0.textContent:'';
 const rows=p.s.map((v,i)=>{const n=Math.max(1,Math.min(5,Math.round(+v)));return `<tr><th scope="row">${ST[i]}<small>${STE[i]}</small></th>${[1,2,3,4,5].map(k=>`<td><span class="bx${k===n?' on':''}" role="img" aria-label="${k===n?'เลือก':'ไม่เลือก'} ${k}"></span></td>`).join('')}<td class="sc">${(+v).toFixed(1)}</td></tr>`}).join('');
 const ev=document.createElement('div');ev.className='dzx-ev';
 ev.innerHTML=`<h4>แบบประเมินผล</h4> <table><thead><tr><th></th>${[1,2,3,4,5].map(k=>`<th>${k}</th>`).join('')}<th>คะแนน</th></tr></thead><tbody>${rows}</tbody></table>
 ${remark?`<div class="rem"><b>ความเห็นผู้ประเมิน</b><p class="dz-hand">${esc(remark)}</p></div>`:''}
 ${X.dev?'':'<p class="sg">ผู้ประเมิน: R.</p>'}`;
 const key=P.querySelector('.dz-key');key?P.insertBefore(ev,key):P.appendChild(ev);
 [t0,g0,P.querySelector('.dz-st')].forEach(n=>n&&n.remove())}

/* ───────────── page 5 · บันทึกภาคสนาม: handwritten margins ───────────── */
function fieldNotes(el,p,X){const P=[...el.querySelectorAll('.dz-p')].find(x=>(x.querySelector('.dz-h span')||{}).textContent==='บันทึกภาคสนาม');if(!P||P.dataset.fn)return;P.dataset.fn='1';P.classList.add('dzx-fn');
}

/* ───────────── redaction on the callsign (รัญชน์) ───────────── */
function markCs(el){el.querySelectorAll('.dz-cs,.dz-tab').forEach(n=>{const t=n.firstChild;if(!t||t.nodeType!==3||t.textContent.trim()!=='REDACTED')return;
 const s=document.createElement('span');s.className='dzx-mk';s.setAttribute('role','img');s.setAttribute('aria-label','REDACTED');s.innerHTML='<span class="bb" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="tx" aria-hidden="true">REDACTED</span>';n.replaceChild(s,t)})}

/* ───────────── motion: typewriter + stamp slam + thud ───────────── */
let AC=null;function thud(){try{if(!window.A49||!A49.ok||!DZ.sndOn()||document.body.classList.contains('perf'))return;const V=A49.st.sv;if(!(V>0))return;AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);g.gain.setValueAtTime(V,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.22);
 const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.05,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3)*.3*V;n.buffer=b;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;n.connect(f);f.connect(AC.destination);n.start(t)}catch(e){}}
function prepType(el,X){const out=[];const want=[X.F.CALLSIGN,X.F.ชื่อ,X.F.สถานะ];
 want.forEach((dd,k)=>{if(!dd||(k===0&&X.dev))return;const nodes=[];const w=document.createTreeWalker(dd,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.dz-un')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while((n=w.nextNode()))if(n.textContent.trim())nodes.push([n,n.textContent]);
  if(!nodes.length)return;dd.style.minHeight=dd.offsetHeight+'px';nodes.forEach(([nd])=>nd.textContent='');out.push({dd,nodes})});return out}
function runType(list){let li=0,ni=0,ci=0;const tick=()=>{if(li>=list.length)return;const it=list[li];it.dd.classList.add('dzx-caret');const [nd,full]=it.nodes[ni];ci++;const ch=[...full];nd.textContent=ch.slice(0,ci).join('');
  if(ci>=ch.length){ci=0;ni++;if(ni>=it.nodes.length){it.dd.classList.remove('dzx-caret');it.dd.style.minHeight='';ni=0;li++}}setTimeout(tick,li<list.length?24:0)};tick()}
function animate(el,X){if(reduced()||el.classList.contains('open'))return;
 const list=prepType(el,X),gr=el.querySelector('.dz-p[data-i="0"] .dz-grade');gr&&gr.classList.add('dzx-pre');
 let done=0;const go=()=>{if(done)return;done=1;obs.disconnect();setTimeout(()=>{runType(list);if(gr){gr.classList.remove('dzx-pre');gr.classList.add('dzx-slam');setTimeout(thud,260)}},430)};
 const obs=new MutationObserver(()=>{if(el.classList.contains('open'))go()});obs.observe(el,{attributes:true,attributeFilter:['class']});
 setTimeout(go,1400)}

/* keep the stack as tall as its tallest page on narrow screens, so the page scrolls instead of the paper */
function fit(el){const stack=el.querySelector('.dz-stack');if(!stack)return;if(innerWidth>=1000){stack.style.minHeight='';return}
 stack.style.minHeight=''}

function enhance(el,p){const X=ctxOf(el,p),R=rng(X.seed+'|pr');
 el.style.setProperty('--pr',((R()*6-3)||1.2).toFixed(1)+'deg');el.style.setProperty('--gr',(5+Math.floor(R()*6))+'deg');el.style.setProperty('--gi',(.74+R()*.2).toFixed(2));
 /* desk details */
 el.querySelectorAll('.dz-ph').forEach(ph=>{ph.insertAdjacentHTML('beforeend','<i class="dzx-tape"></i>')});
 const P0=el.querySelector('.dz-p[data-i="0"]');if(P0){P0.insertAdjacentHTML('afterbegin',`<i class="dzx-staple"></i><i class="dzx-ring" style="right:${8+Math.floor(R()*30)}px;top:${150+Math.floor(R()*70)}px;--rr:${Math.floor(R()*360)}deg"></i>`)}
 if(X.dev)markCs(el);
 const run=f=>{try{f()}catch(e){console.warn('dz_extra',e)}};
 run(()=>evalForm(el,p,X));run(()=>fieldNotes(el,p,X));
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
.dzx-h{margin:16px 0 6px;font:600 12px "Special Elite","Sarabun",monospace;letter-spacing:.08em;display:flex;align-items:center;gap:8px}.dzx-h:after{content:"";flex:1;border-top:1px dashed #0004}
/* evaluation form */
.dzx-ev{margin:16px 0 4px;border:1.5px solid var(--ink);padding:10px 12px 14px;background:#ffffff55;position:relative}
.dzx-ev h4{margin:0 0 4px;font:600 12.5px "Special Elite","Sarabun",monospace;letter-spacing:.1em;text-align:center;border-bottom:1px solid var(--ink);padding-bottom:5px}
.dzx-ev table{width:100%;border-collapse:collapse;font-size:12.5px}.dzx-ev th,.dzx-ev td{border:1px solid #0003;padding:3px 4px;text-align:center}
.dzx-ev thead th{font:600 11px "Special Elite",monospace;background:#0000000a}.dzx-ev tbody th{text-align:left;font-weight:600}.dzx-ev tbody th small{display:block;font:9.5px "Special Elite",monospace;opacity:.6}
.dzx-ev .bx{display:inline-grid;place-items:center;width:18px;height:18px;border:1.5px solid var(--ink);border-radius:0;background:transparent;box-shadow:none;font:500 16px/1 "Mali","Sarabun",cursive;font-style:normal;color:#1e2a44;vertical-align:middle}.dzx-ev .bx.on{background:linear-gradient(45deg,transparent 44%,#1e2a44 44% 56%,transparent 56%),linear-gradient(-45deg,transparent 44%,#1e2a44 44% 56%,transparent 56%)}.dzx-ev .sc{font:600 12px "Special Elite",monospace;width:44px}
.dzx-ev .sg{margin:10px 0 0;text-align:right;font-size:13px}.dzx-ev .rem{margin:10px 0 4px}.dzx-ev .rem b{font-size:12px}.dzx-ev .rem p{margin:3px 0 0;padding:2px 0;border-bottom:1px solid #0003;background:repeating-linear-gradient(0deg,transparent 0 26px,#0002 26px 27px);font-size:14px}
/* handwritten field notes */
.dzx-fn h5{position:relative;display:inline-block;font:500 16px "Mali","Sarabun",cursive;color:#1e2a44;margin-top:12px}
.dzx-fn h5:after{content:"";position:absolute;left:0;right:-8px;bottom:-4px;height:5px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='6'%3E%3Cpath d='M0 3 Q3 0 6 3 T12 3 T18 3 T24 3' fill='none' stroke='%23b3261e' stroke-width='1.3'/%3E%3C/svg%3E") repeat-x;opacity:.75}
.dzx-fn ul{padding-left:20px}.dzx-fn li{position:relative;font:500 14.5px/1.9 "Mali","Sarabun",cursive;color:#1e2a44}.dzx-fn li::marker{color:#b3261e}.dzx-fn ul.w li{color:#7a2a20}.dzx-fn li:nth-child(even){transform:rotate(.4deg)}.dzx-fn li:nth-child(odd){transform:rotate(-.3deg)}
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
