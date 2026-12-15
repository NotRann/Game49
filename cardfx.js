/* เกม 49 · cardfx.js · card decoration + "ห้องแต่งการ์ด" + โหมดผู้ตรวจ (you are the grader)
   Loaded by v27.js. Wraps card(p,rank) and adds: pen on the edge, sticker, stamp, edge decoration, paper texture,
   and a grader mode where YOU give each cadet a grade with a red pen. Everything is saved in localStorage 'g49fx'. */
(function(){
if(window.__g49fx)return;window.__g49fx=1;
const K='g49fx';
const DEF={pen:'auto',stk:'auto',stamp:'none',deco:'none',paper:'none'};
function load(){try{const o=JSON.parse(localStorage.getItem(K)||'{}');return{grader:o.grader?1:0,def:Object.assign({},DEF,o.def||{}),per:o.per||{},gr:o.gr||{}}}catch(e){return{grader:0,def:Object.assign({},DEF),per:{},gr:{}}}}
let S=load();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mk=(par,cls,txt)=>{const d=document.createElement('div');d.className='fx '+cls;if(txt!=null)d.textContent=txt;par.appendChild(d);return d};

/* ---------- data ---------- */
const PENS={red:['#d62828','แดงผู้ตรวจ'],blue:['#1d4ed8','น้ำเงิน'],black:['#1f2937','ดำ'],green:['#15803d','เขียว'],silver:['#94a3b8','เงิน'],gold:['#d4a017','ทอง']};
const STAMPS={ok:['APPROVED','#15803d'],no:['REJECTED','#b91c1c'],pass:['PASS','#1d4ed8'],vg:['ดีเยี่ยม','#15803d']};
const SI=['📖','💪','🎖️','💬','🛠️'],SL=['Academic','Muscle','Military','Social','Workskill'],SW=['การเรียน','ร่างกาย','ความเป็นทหาร','การพูดคุย','การทำงาน'];
const OPT={
 pen:[{k:'auto',l:'ตามเกรด',g:'✨',r:'r'},{k:'red',l:'แดงผู้ตรวจ',pen:'red',r:'e'},{k:'blue',l:'น้ำเงิน',pen:'blue',r:'c'},{k:'black',l:'ดำ',pen:'black',r:'c'},{k:'green',l:'เขียว',pen:'green',r:'r'},{k:'silver',l:'เงิน',pen:'silver',r:'r'},{k:'gold',l:'ทอง',pen:'gold',r:'l'},{k:'none',l:'ไม่ใส่',g:'∅',r:'c'}],
 stk:[{k:'auto',l:'ตามสถิติเด่น',g:'✨',r:'r'},{k:'none',l:'ไม่ใส่',g:'∅',r:'c'},{k:'⭐',l:'ดาว',g:'⭐',r:'c'},{k:'🎖️',l:'เหรียญ',g:'🎖️',r:'r'},{k:'🔥',l:'ไฟ',g:'🔥',r:'c'},{k:'🧠',l:'สมอง',g:'🧠',r:'c'},{k:'😎',l:'เท่',g:'😎',r:'e'},{k:'🎓',l:'บัณฑิต',g:'🎓',r:'e'},{k:'🍀',l:'โชคดี',g:'🍀',r:'l'}],
 stamp:[{k:'none',l:'ไม่ใส่',g:'∅',r:'c'},{k:'ok',l:'APPROVED',g:'✅',r:'r'},{k:'no',l:'REJECTED',g:'⛔',r:'e'},{k:'pass',l:'PASS',g:'🔵',r:'c'},{k:'vg',l:'ดีเยี่ยม',g:'🌟',r:'l'}],
 deco:[{k:'none',l:'ไม่ใส่',g:'∅',r:'c'},{k:'tape',l:'เทปกาว',g:'🩹',r:'c'},{k:'clip',l:'คลิปหนีบ',g:'📎',r:'r'},{k:'hole',l:'รูสายคล้อง',g:'🪪',r:'e'}],
 paper:[{k:'none',l:'เรียบ',g:'∅',r:'c'},{k:'grid',l:'กระดาษกราฟ',g:'▦',r:'r'},{k:'ruled',l:'สมุดเส้น',g:'☰',r:'r'},{k:'coffee',l:'คราบกาแฟ',g:'☕',r:'e'}]
};
const SLOTS=[['pen','✒️ ปากกา'],['stk','🏷️ สติกเกอร์'],['stamp','🔴 ตราประทับ'],['deco','📎 ของแปะขอบ'],['paper','📄 ผิวกระดาษ']];
const GR=['A','B','C','D','F'],GV={A:4,B:3,C:2,D:1,F:0};
const NOTE={A:'ยอดเยี่ยม!',B:'ดี แต่ยังเก็บได้อีก',C:'พอผ่าน ลองใหม่',D:'ต้องปรับปรุงด่วน',F:'REJECTED · ส่งใหม่'};

const penURI=c=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 120"><rect x="3" y="2" width="14" height="14" rx="3" fill="${c}"/><rect x="15.5" y="6" width="2.6" height="40" rx="1.2" fill="#cbd5e1" stroke="#94a3b8" stroke-width=".4"/><rect x="3" y="16" width="14" height="80" fill="${c}"/><rect x="5" y="16" width="2.6" height="80" fill="#fff" opacity=".28"/><rect x="3" y="94" width="14" height="3" fill="#e2e8f0"/><path d="M3 97H17L11.4 116H8.6Z" fill="#d9c6a0"/><path d="M8.6 116H11.4L10 120Z" fill="#111"/></svg>`);
const clipURI='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36"><path d="M6 30V10a6 6 0 0 1 12 0v18a4 4 0 0 1-8 0V12" fill="none" stroke="#9ca3af" stroke-width="2.2" stroke-linecap="round"/></svg>');

/* ---------- helpers ---------- */
const people=()=>{try{return ALLP()}catch(e){return typeof PEOPLE!=='undefined'?PEOPLE:[]}};
const grade=p=>{try{return gradeO(p.ov)}catch(e){return 'B'}};
const autoPen=p=>{const g=grade(p);return g==='∞'||g==='S+'?'gold':g==='S'||g==='A'?'silver':g==='B'||g==='C'?'blue':'black'};
const topI=p=>{const s=p&&p.s;if(!Array.isArray(s)||s.length<5)return -1;let b=0;for(let i=1;i<5;i++)if(s[i]>s[b])b=i;return b};
const weakI=p=>{const s=p&&p.s;if(!Array.isArray(s)||s.length<5)return -1;let b=0;for(let i=1;i<5;i++)if(s[i]<s[b])b=i;return b};
const opts=p=>Object.assign({},S.def,S.per[p.name]||{});
const font=()=>{if(document.getElementById('fxFont'))return;const l=document.createElement('link');l.id='fxFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Mali:wght@500;700&display=swap';document.head.appendChild(l)};

/* ---------- css ---------- */
const css=`
.card.fx-pen::after{content:"";position:absolute;z-index:5;pointer-events:none;width:5.4cqw;height:32cqw;right:-2.4cqw;top:13cqw;transform:rotate(7deg);transform-origin:50% 0;background:var(--fxpen) center/contain no-repeat;filter:drop-shadow(.4cqw .5cqw .5cqw rgba(0,0,0,.35))}
.fx-stk{position:absolute;z-index:5;left:-2cqw;top:-2cqw;width:9.6cqw;height:9.6cqw;border-radius:50%;background:#fff;box-shadow:0 .5cqw 1.2cqw rgba(0,0,0,.3),inset 0 0 0 .8cqw rgba(0,0,0,.07);display:grid;place-items:center;font-size:5.2cqw;line-height:1;transform:rotate(-14deg);pointer-events:none}
.fx-d{position:absolute;z-index:5;pointer-events:none}
.fx-d-tape{left:36%;top:-2.6cqw;width:24cqw;height:6.4cqw;background:rgba(255,232,150,.8);transform:rotate(-3deg);clip-path:polygon(0 0,100% 0,98% 20%,100% 40%,98% 60%,100% 80%,98% 100%,0 100%,2% 80%,0 60%,2% 40%,0 20%)}
.fx-d-clip{left:63%;top:-4.2cqw;width:6.6cqw;height:15cqw;background:url("${clipURI}") center/contain no-repeat;filter:drop-shadow(.3cqw .4cqw .4cqw rgba(0,0,0,.3))}
.fx-d-hole{left:50%;top:2.2cqw;width:15cqw;height:3.4cqw;margin-left:-7.5cqw;border-radius:99px;background:rgba(20,10,15,.55);box-shadow:inset 0 .4cqw .6cqw rgba(0,0,0,.6),0 0 0 .3cqw rgba(255,255,255,.35)}
.fx-bs{position:absolute;z-index:3;left:5cqw;top:41%;padding:.6cqw 2cqw;border:.9cqw solid var(--sc);border-radius:1.2cqw;color:var(--sc);font:700 6.6cqw/1 "Oswald","Kanit",sans-serif;letter-spacing:.1em;transform:rotate(-11deg);opacity:.74;mix-blend-mode:multiply;pointer-events:none}
.card.fx-pp-grid .face::before,.card.fx-pp-ruled .face::before,.card.fx-pp-coffee .face::before{content:"";position:absolute;inset:0;pointer-events:none}
.card.fx-pp-grid .face::before{background-image:linear-gradient(rgba(60,90,160,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(60,90,160,.18) 1px,transparent 1px);background-size:4.2cqw 4.2cqw}
.card.fx-pp-ruled .face::before{background:repeating-linear-gradient(to bottom,transparent 0 5.4cqw,rgba(60,110,200,.22) 5.4cqw 5.6cqw),linear-gradient(90deg,transparent 7cqw,rgba(220,38,38,.35) 7cqw 7.3cqw,transparent 7.3cqw)}
.card.fx-pp-coffee .face::before{background:radial-gradient(circle at 82% 78%,transparent 0 6.6cqw,rgba(120,70,30,.28) 6.8cqw 7.6cqw,rgba(120,70,30,.1) 7.7cqw 9cqw,transparent 9.2cqw),radial-gradient(circle at 80% 77%,rgba(120,70,30,.08) 0 6.5cqw,transparent 6.6cqw)}
.fx-gr{position:absolute;z-index:6;right:5cqw;top:10cqw;width:14cqw;height:14cqw;border-radius:50%;border:.7cqw dashed rgba(190,30,45,.65);background:rgba(255,255,255,.55);color:#b91c1c;font:700 3.2cqw "Kanit","Mali",sans-serif;display:grid;place-items:center;cursor:pointer;padding:0;transform:rotate(-8deg)}
.fx-gr.on{background:transparent;border:.9cqw double #c1121f;font:700 8.6cqw "Oswald","Kanit",sans-serif;mix-blend-mode:multiply;opacity:.9}
.fx-gr.on.g-A{color:#15803d;border-color:#15803d}
.fx-gr.thud{animation:fxThud .24s ease-out}
@keyframes fxThud{0%{transform:rotate(-8deg) scale(1.9);opacity:0}70%{transform:rotate(-8deg) scale(.94);opacity:1}100%{transform:rotate(-8deg) scale(1)}}
.fx-note{position:absolute;z-index:3;left:4.6cqw;bottom:9.4cqw;max-width:42cqw;color:#c1121f;font:600 3.2cqw/1.25 "Mali","Kanit",cursive;transform:rotate(-3deg);pointer-events:none}
.fx-ring{position:absolute;z-index:3;left:-7cqw;bottom:-5cqw;width:25cqw;height:17.5cqw;pointer-events:none;overflow:visible}
.fx-ring path{fill:none;stroke:#c1121f;stroke-width:3;stroke-linecap:round;stroke-dasharray:420;stroke-dashoffset:420;animation:fxDraw .7s .05s ease-out forwards}
@keyframes fxDraw{to{stroke-dashoffset:0}}
body.perf .fx-gr.thud{animation:none}body.perf .fx-ring path{animation:none;stroke-dashoffset:0}
@media (prefers-reduced-motion:reduce){.fx-gr.thud{animation:none}.fx-ring path{animation:none;stroke-dashoffset:0}}
.entry:has(.fam-bar) .card,.entry.fx-vs .card{touch-action:pan-x pinch-zoom}
.card.fx-sw-u{animation:fxSwU .28s ease-out}.card.fx-sw-d{animation:fxSwD .28s ease-out}
@keyframes fxSwU{from{transform:translateY(28px);opacity:.2}to{transform:none;opacity:1}}
@keyframes fxSwD{from{transform:translateY(-28px);opacity:.2}to{transform:none;opacity:1}}
body.perf .card.fx-sw-u,body.perf .card.fx-sw-d{animation:none}
.fxs{position:fixed;inset:0;z-index:10050;display:flex;align-items:flex-end;justify-content:center}
.fxs-bg{position:absolute;inset:0;background:rgba(10,6,14,.55)}
.fxs-box{position:relative;width:min(560px,100%);max-height:90vh;background:#fffdf9;color:#3a1420;border-radius:18px 18px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;animation:fxUp .25s ease-out}
@keyframes fxUp{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
body.dark .fxs-box{background:#221c27;color:#ece4e8}
.fxs-box header{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(0,0,0,.1)}
.fxs-box header b{flex:1;font-size:16px}.fxs-box header button{border:0;background:none;font-size:18px;color:inherit;cursor:pointer}
.fxs-body{overflow-y:auto;padding:12px 14px 18px;display:flex;flex-direction:column;gap:12px}
.fxs-pv{width:min(100%,400px);margin:4px auto 0;padding:8px}
.fxs-hint{font-size:12px;opacity:.65;text-align:center;margin:-6px 0 0}
.fxs-bar{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.fxs-bar button{font:inherit;font-size:13px;border:1px solid rgba(0,0,0,.15);background:transparent;color:inherit;border-radius:999px;padding:6px 12px;cursor:pointer}
.fxs-bar button.on{background:#3a1420;color:#fff;border-color:transparent}body.dark .fxs-bar button.on{background:#ffcf5a;color:#1b1f4b}
.fxs-l{font-weight:600;font-size:14px;margin-bottom:6px}
.fxs-r{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;scrollbar-width:thin}
.fxs-t{flex:none;width:64px;height:78px;border-radius:12px;border:2px solid rgba(0,0,0,.12);background:rgba(0,0,0,.04);color:inherit;font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:4px;position:relative;border-bottom-width:4px}
.fxs-t span{font-size:24px;line-height:1}.fxs-t img{height:36px}.fxs-t small{font-size:10.5px;line-height:1.1;text-align:center}
.fxs-t.r-r{border-bottom-color:#3b82f6}.fxs-t.r-e{border-bottom-color:#a855f7}.fxs-t.r-l{border-bottom-color:#f59e0b}
.fxs-t.sel{border-color:#f59e0b;background:rgba(245,158,11,.14)}.fxs-t.sel::after{content:"✓";position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:50%;background:#f59e0b;color:#fff;font-size:11px;line-height:18px;text-align:center}
.fxs-gm{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border:1px dashed rgba(190,30,45,.55);border-radius:12px;cursor:pointer}
.fxs-gm input{margin-top:4px;width:18px;height:18px;accent-color:#c1121f}.fxs-gm small{display:block;font-size:12px;opacity:.7;margin-top:2px}
.fxs-hud{font-size:13px;display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.fxs-hud button{font:inherit;font-size:12px;border:1px solid rgba(0,0,0,.15);background:transparent;color:inherit;border-radius:999px;padding:5px 10px;cursor:pointer}
`;
const st=document.createElement('style');st.id='fxCss';st.textContent=css;document.head.appendChild(st);

/* ---------- decorate one card ---------- */
function decorate(e,p){
 const c=e&&e.querySelector('.card'),f=e&&e.querySelector('.front');if(!c||!f||!p)return;
 const o=opts(p);c.classList.add('fx');
 if(o.pen!=='none'){const col=o.pen==='auto'?autoPen(p):o.pen;const hex=(PENS[col]||PENS.blue)[0];c.classList.add('fx-pen');c.style.setProperty('--fxpen','url("'+penURI(hex)+'")')}
 if(o.stk!=='none'){const i=topI(p);const ic=o.stk==='auto'?(i>=0?SI[i]:'⭐'):o.stk;const d=mk(c,'fx-stk',ic);if(o.stk==='auto'&&i>=0)d.title=SL[i]}
 if(o.deco&&o.deco!=='none')mk(c,'fx-d fx-d-'+o.deco);
 if(o.paper&&o.paper!=='none')c.classList.add('fx-pp-'+o.paper);
 if(o.stamp&&STAMPS[o.stamp]){const d=mk(f,'fx-bs',STAMPS[o.stamp][0]);d.style.setProperty('--sc',STAMPS[o.stamp][1])}
 if(S.grader)graderBits(e,p,c,f);
}
function graderBits(e,p,c,f){
 c.classList.add('fx-gm');
 const b=document.createElement('button');b.type='button';f.appendChild(b);
 const paint=()=>{
  const g=S.gr[p.name]||'';b.className='fx fx-gr'+(g?' on g-'+g:'');b.textContent=g||'ตรวจ';b.setAttribute('aria-label','เกรดที่คุณให้: '+(g||'ยังไม่ให้')+' · แตะเพื่อเปลี่ยน');
  f.querySelectorAll('.fx-note').forEach(x=>x.remove());e.querySelectorAll('.fx-ring').forEach(x=>x.remove());
  if(!g)return;
  const w=weakI(p);mk(f,'fx-note',NOTE[g]+(g!=='A'&&w>=0?' · เสริม'+SW[w]:''));
  const R=e.querySelector('.right');if(R)R.insertAdjacentHTML('beforeend','<svg class="fx fx-ring" viewBox="0 0 140 70" aria-hidden="true"><path d="M10 40C8 10 90 2 112 20C132 40 70 64 30 56C4 50 12 22 60 12"/></svg>')};
 const stop=ev=>ev.stopPropagation();
 ['pointerdown','mousedown','touchstart'].forEach(t=>b.addEventListener(t,stop,{passive:true}));
 b.addEventListener('click',ev=>{ev.stopPropagation();ev.preventDefault();const i=GR.indexOf(S.gr[p.name]||''),nx=i+1>=GR.length?'':GR[i+1];if(nx)S.gr[p.name]=nx;else delete S.gr[p.name];save();paint();b.classList.add('thud');b.addEventListener('animationend',()=>b.classList.remove('thud'),{once:true});hud()});
 paint();
}

/* ---------- wrap card() ---------- */
const _card=window.card;
if(typeof _card==='function'){window.card=function(p,rank){const e=_card.apply(this,arguments);try{decorate(e,p)}catch(er){console.warn('cardfx',er)}return e}}

/* ---------- customization sheet ---------- */
let sheet=null,pvName=null,scope='all',rt=0;
const pvP=()=>{const L=people();return L.find(p=>p.name===pvName)||L[0]};
const curOpts=()=>scope==='one'?opts(pvP()):S.def;
function rerender(){clearTimeout(rt);rt=setTimeout(()=>{try{render()}catch(e){}},120)}
function tile(slot,t){const g=t.pen?`<img alt="" src="${penURI(PENS[t.pen][0])}">`:`<span>${esc(t.g||'')}</span>`;return `<button type="button" class="fxs-t r-${t.r||'c'}" data-s="${slot}" data-k="${esc(t.k)}" aria-pressed="false">${g}<small>${esc(t.l)}</small></button>`}
function hud(){if(!sheet)return;const el=sheet.querySelector('.fxs-hud-t');if(!el)return;const L=people().filter(p=>S.gr[p.name]);if(!L.length){el.textContent='ยังไม่ได้ตรวจใคร · เปิดโหมดผู้ตรวจ แล้วแตะตรา “ตรวจ” บนการ์ด';return}const avg=L.reduce((a,p)=>a+GV[S.gr[p.name]],0)/L.length;el.textContent=`ตรวจแล้ว ${L.length}/${people().length} คน · เกรดเฉลี่ยที่คุณให้ ${GR[Math.min(4,Math.max(0,Math.round(4-avg)))]}`}
function refresh(){
 if(!sheet)return;const P=pvP(),cur=curOpts();
 const pv=sheet.querySelector('.fxs-pv');pv.replaceChildren(window.card(P,null));
 sheet.querySelector('[data-scope="one"]').textContent=(P.name||'').split(' ')[0]+' คนเดียว';
 sheet.querySelectorAll('[data-scope]').forEach(b=>b.classList.toggle('on',b.dataset.scope===scope));
 sheet.querySelectorAll('.fxs-t').forEach(b=>{const on=cur[b.dataset.s]===b.dataset.k;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
 sheet.querySelector('.fxs-pn').textContent=P.name;hud();
}
function setOpt(slot,k){
 if(scope==='one'){const P=pvP();S.per[P.name]=Object.assign(S.per[P.name]||{},{[slot]:k})}
 else{S.def[slot]=k;Object.keys(S.per).forEach(n=>{delete S.per[n][slot];if(!Object.keys(S.per[n]).length)delete S.per[n]})}
 save();refresh();rerender();
}
function closeSheet(){if(sheet){sheet.remove();sheet=null}document.removeEventListener('keydown',onKey)}
const onKey=e=>{if(e.key==='Escape')closeSheet()};
function openSheet(){
 closeSheet();font();
 sheet=document.createElement('div');sheet.className='fxs';
 sheet.innerHTML=`<div class="fxs-bg" data-x></div><div class="fxs-box" role="dialog" aria-modal="true" aria-label="ห้องแต่งการ์ด"><header><b>🖊️ ห้องแต่งการ์ด</b><button type="button" data-x aria-label="ปิด">✕</button></header><div class="fxs-body">
 <div class="fxs-pv"></div><p class="fxs-hint fxs-pn"></p>
 <div class="fxs-bar"><button type="button" data-scope="all">ทุกคน</button><button type="button" data-scope="one">คนนี้</button><button type="button" data-dice>🎲 คนอื่น</button><button type="button" data-reset>↺ รีเซ็ต</button></div>
 ${SLOTS.map(([s,l])=>`<div><div class="fxs-l">${l}</div><div class="fxs-r">${OPT[s].map(t=>tile(s,t)).join('')}</div></div>`).join('')}
 <label class="fxs-gm"><input type="checkbox" data-gm ${S.grader?'checked':''}><span><b>📝 โหมดผู้ตรวจ</b><small>คุณคือผู้ตรวจ: แตะตรา “ตรวจ” บนการ์ดเพื่อให้เกรด A–F มีปากกาแดงวงรอบ Overall และหมายเหตุให้</small></span></label>
 <div class="fxs-hud"><span class="fxs-hud-t"></span><button type="button" data-clear>ล้างเกรดที่ให้ไว้</button></div></div></div>`;
 document.body.appendChild(sheet);document.addEventListener('keydown',onKey);
 sheet.addEventListener('click',ev=>{
  const t=ev.target;if(t.closest('[data-x]')){closeSheet();return}
  const tl=t.closest('.fxs-t');if(tl){setOpt(tl.dataset.s,tl.dataset.k);return}
  const sc=t.closest('[data-scope]');if(sc){scope=sc.dataset.scope;refresh();return}
  if(t.closest('[data-dice]')){const L=people().filter(p=>p.name!==pvP().name);if(L.length){pvName=L[Math.floor(Math.random()*L.length)].name;refresh()}return}
  if(t.closest('[data-reset]')){if(scope==='one')delete S.per[pvP().name];else{S.def=Object.assign({},DEF);S.per={}}save();refresh();rerender();return}
  if(t.closest('[data-clear]')){if(confirm('ล้างเกรดที่คุณให้ไว้ทั้งหมด?')){S.gr={};save();refresh();rerender()}}
 });
 sheet.querySelector('[data-gm]').addEventListener('change',ev=>{S.grader=ev.target.checked?1:0;if(S.grader)font();save();refresh();rerender()});
 refresh();
}

/* ---------- swipe the card up/down = next/previous tab of that character (famTabs) ---------- */
(function(){
 const stg=document.getElementById('stage');if(!stg)return;
 new MutationObserver(()=>{stg.querySelectorAll('.entry').forEach(en=>en.classList.toggle('fx-vs',!!en.querySelector('.fam-bar')))}).observe(stg,{childList:true,subtree:true});
 function vSwipe(en,dir){
  const bar=en.querySelector('.fam-bar');if(!bar)return;
  const btns=[...bar.querySelectorAll('[data-fn]')].filter(b=>!b.classList.contains('lk'));if(btns.length<2)return;
  let i=btns.findIndex(b=>b.getAttribute('aria-selected')==='true');if(i<0)i=0;
  btns[(i+dir+btns.length)%btns.length].click();
  const sel=bar.querySelector('[aria-selected="true"]');if(sel)bar.scrollLeft=sel.offsetLeft-bar.clientWidth/2+sel.offsetWidth/2;
  const c=en.querySelector('.card');if(c){c.classList.remove('fx-sw-u','fx-sw-d');void c.offsetWidth;c.classList.add(dir>0?'fx-sw-u':'fx-sw-d')}
 }
 let sw=null;
 stg.addEventListener('pointerdown',e=>{
  if(e.button>0)return;const card=e.target.closest&&e.target.closest('.card');
  if(!card||e.target.closest('.fam-bar,button,a,input,select')){sw=null;return}
  const en=card.closest('.entry');if(!en||!en.querySelector('.fam-bar')){sw=null;return}
  sw={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId,en};
 });
 stg.addEventListener('pointerup',e=>{
  const s=sw;sw=null;if(!s||e.pointerId!==s.id)return;
  const dx=e.clientX-s.x,dy=e.clientY-s.y;
  if(Date.now()-s.t>900||Math.abs(dy)<48||Math.abs(dx)>Math.abs(dy)*.7)return;
  vSwipe(s.en,dy<0?1:-1);
 });
 stg.addEventListener('pointercancel',()=>{sw=null});
})();

/* ---------- entry button + first redraw ---------- */
try{const h=document.getElementById('achBtn'),b=document.createElement('button');b.className='gear';b.id='fxBtn';b.type='button';b.textContent='🖊️';b.setAttribute('aria-label','ห้องแต่งการ์ด');b.onclick=openSheet;if(h&&h.parentNode)h.insertAdjacentElement('afterend',b);else{const hd=document.querySelector('header');hd&&hd.appendChild(b)}}catch(e){}
if(S.grader)font();
window.FX={open:openSheet,state:()=>S,decorate};
rerender();
})();
