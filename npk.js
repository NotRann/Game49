/* เกม 49 · team-pick rebuild layer — works on every pick screen (Brawl, Versus Bot, sims, Tower, Roguelite…)
   Adds: sticky search/filter bar, dossier tiles with grade, hold-to-peek stat sheet, sticky team tray + confirm bar. Game logic untouched. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=()=>document.getElementById('arBody');
const byName=n=>{const R=G('RGP')||[];return R.find(p=>p.name===n)};
const grade=v=>{try{return G('gradeO')(+v)}catch(e){return ''}};
let busy=0;
function enhance(){const b=B();if(!b||busy)return;const tiles=b.querySelectorAll('[data-pn]:not([data-lk])');if(!tiles.length){if(b.classList.contains('npk'))b.classList.remove('npk');return}
 busy=1;try{if(!b.classList.contains('npk'))b.classList.add('npk');
  const pk=b.querySelector('.pk');if(pk&&!pk.classList.contains('npk-tb'))pk.classList.add('npk-tb');
  tiles.forEach(t=>{if(t.dataset.npk)return;t.dataset.npk=1;const g=grade(t.dataset.po);if(g&&!t.querySelector('.npk-g'))t.insertAdjacentHTML('beforeend',`<i class="npk-g">${esc(g)}</i>`);
   let h=0,fired=0;const start=e=>{fired=0;clearTimeout(h);if(document.documentElement.classList.contains('g-nopeek'))return;h=setTimeout(()=>{fired=1;peek(t)},430)};const stop=()=>clearTimeout(h);
   t.addEventListener('pointerdown',start);['pointerup','pointerleave','pointercancel','pointermove'].forEach(v=>t.addEventListener(v,e=>{if(v!=='pointermove'||Math.abs(e.movementY)+Math.abs(e.movementX)>4)stop()}));
   t.addEventListener('click',e=>{if(fired){e.stopImmediatePropagation();e.preventDefault();fired=0}},true);
   t.addEventListener('contextmenu',e=>{e.preventDefault();peek(t)})});
  /* sticky bottom bar with the confirm button + team tray */
  let bar=b.querySelector('.pk3-bot');
  if(!bar){const go=[...b.querySelectorAll('.ar-btn.pri,[data-v="go"]')].filter(x=>!x.closest('.info,.npk-peek,.pk3-vs,.team,[data-pn]')).pop();if(go){bar=go.closest('.ar-row')||go;if(bar===go){const w=document.createElement('div');w.className='ar-row';go.parentNode.insertBefore(w,go);w.appendChild(go);const nx=w.nextElementSibling;if(nx&&nx.matches('.ar-btn')&&!nx.matches('.pri'))w.appendChild(nx);bar=w}}}
  if(bar){if(!bar.classList.contains('npk-bot'))bar.classList.add('npk-bot');let tr=bar.querySelector('.npk-tray');if(!tr){tr=document.createElement('div');tr.className='npk-tray';bar.insertBefore(tr,bar.firstChild)}
   const sl=[...b.querySelectorAll('.team .slot img,.pk3-slot img,.pk2-side img.on')].map(i=>i.src);const on=sl.length?sl:[...b.querySelectorAll('[data-pn].on img')].map(i=>i.src);const html=on.length?on.slice(0,6).map(src=>`<img src="${src}" alt="">`).join('')+(on.length>6?`<b>+${on.length-6}</b>`:''):'<small>แตะเพื่อเลือก · กดค้างเพื่อดูค่าพลัง</small>';if(tr.innerHTML!==html)tr.innerHTML=html}
 }finally{busy=0}}
function peek(t){const p=byName(t.dataset.pt);if(!p)return;if(window.CH&&CH.profile){CH.profile(p,{on:t.classList.contains('on'),onPick:()=>t.click()});return}const L=G('LABELS')||['Academic','Muscle','Military','Social','Workskill'];
 let cls={ic:'',n:''},hp=0,kit=null;try{cls=(G('BR_CLS')||{})[G('brClassOf')(p)]||cls}catch(e){}try{hp=G('brHP')(p)}catch(e){}try{kit=G('brKit')(p)}catch(e){}
 const st=p.s||[],sel=t.classList.contains('on');
 const o=document.createElement('div');o.className='npk-peek';o.innerHTML=`<div class="npk-sh" role="dialog" aria-label="${esc(p.name)}"><div class="npk-hd"><img src="${p.img}" alt=""><div><small>${esc(cls.ic||'')} ${esc(cls.n||'')}${hp?' · HP '+hp:''}</small><h3>${esc(p.pcm&&p.real?p.real:p.name)}</h3>${kit&&kit.t?`<p class="npk-kt">${esc(kit.t)}</p>`:''}<span class="npk-ov">${esc(grade(p.ov))} <b>${(+p.ov||0).toFixed(1)}</b></span></div></div>
  ${st.map((v,i)=>`<div class="npk-st"><span>${esc(L[i]||'')}</span><u><i style="width:${Math.max(0,Math.min(100,v/5*100))}%"></i></u><b>${(+v).toFixed(1)}</b></div>`).join('')}
  ${p.notes&&p.notes.pros&&p.notes.pros.length?`<p class="npk-pr">👍 ${esc(p.notes.pros.slice(0,2).join(' · '))}</p>`:''}${p.notes&&p.notes.cons&&p.notes.cons.length?`<p class="npk-pr c">👎 ${esc(p.notes.cons.slice(0,2).join(' · '))}</p>`:''}
  <div class="npk-act"><button class="npk-x">ปิด</button><button class="npk-ok">${sel?'✕ เอาออก':'✓ เลือก'}</button></div></div>`;
 document.body.appendChild(o);const close=()=>o.remove();o.onclick=e=>{if(e.target===o)close()};o.querySelector('.npk-x').onclick=close;o.querySelector('.npk-ok').onclick=()=>{close();const nm=t.dataset.pt;t.click();setTimeout(()=>{const b=B();if(!b)return;const add=b.querySelector('.info .ar-btn.pri');if(add&&!sel)add.click()},60)}}
const mo=new MutationObserver(()=>{if(!busy)requestAnimationFrame(enhance)});
function attach(){const b=B();if(!b)return setTimeout(attach,500);mo.observe(b,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});enhance()}attach();
const A='var(--g49a,#f2a93b)';
const s=document.createElement('style');s.textContent=`
#arBody.npk [data-pn][style*="display: none"],#arBody.npk [data-pn][style*="display:none"]{display:none!important}#arBody.npk .npk-tb{position:sticky;top:0;z-index:6;margin:0 -12px 10px;padding:8px 12px;background:#0b0d10f2;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border-bottom:1px solid #ffffff14}
#arBody.npk .pk-bar{display:flex;gap:6px}#arBody.npk .pk-q,#arBody.npk .pk-s{background:#15181c;color:#e8ecef;border:1px solid #ffffff1f;border-radius:4px;min-height:40px}
#arBody.npk .pk-roles{display:flex;gap:6px;overflow-x:auto;padding:8px 0 2px;scrollbar-width:none}#arBody.npk .pk-roles::-webkit-scrollbar{display:none}
#arBody.npk .pk-roles button{flex:none;border-radius:4px;background:#15181c;border:1px solid #ffffff1f;color:#aeb6bf;min-height:34px;padding:4px 10px}
#arBody.npk .pk-roles button.on{background:${A};color:#111;border-color:${A}}
#arBody.npk .pk-n{color:#7b8590}
#arBody.npk .sim-pick,#arBody.npk .dr-grid{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(96px,1fr))!important;gap:8px!important}
#arBody.npk [data-pn]{position:relative;border-radius:4px!important;border:1px solid #ffffff1a!important;background:#15181c!important;overflow:hidden;padding:0!important;display:flex!important;flex-direction:column;box-shadow:none!important;touch-action:manipulation;-webkit-touch-callout:none;user-select:none;transition:transform .12s,border-color .15s}
#arBody.npk [data-pn] img{width:100%!important;aspect-ratio:4/5;height:auto!important;object-fit:cover;object-position:50% 20%;border-radius:0!important;margin:0!important;display:block;filter:saturate(.9)}
#arBody.npk [data-pn] b,#arBody.npk [data-pn] .dr-n{display:block;padding:5px 6px 6px;font-size:12.5px;font-weight:600;color:#eef1f4;background:linear-gradient(0deg,#0b0d10,#15181c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left}
#arBody.npk [data-pn] small{padding:0 6px 6px;color:#9aa3ad;font-size:10.5px;text-align:left}
#arBody.npk [data-pn]:active{transform:scale(.97)}
#arBody.npk [data-pn].on{border-color:${A}!important;box-shadow:0 0 0 2px ${A},0 0 16px ${A}55!important}
#arBody.npk [data-pn].foc{border-color:#ffffff88!important}
#arBody.npk [data-pn].dim{opacity:.45}
#arBody.npk .pk-rc{position:absolute;top:4px;left:4px;z-index:2;background:#0b0d10cc;border-radius:3px;padding:1px 4px;font-size:12px}
#arBody.npk .npk-g{position:absolute;top:4px;right:4px;z-index:2;font-style:normal;font-family:"Oswald","Kanit",sans-serif;font-size:12px;font-weight:700;background:#0b0d10cc;color:${A};border-radius:3px;padding:0 5px;line-height:18px}
#arBody.npk .pk3-w{top:auto!important;bottom:30px}
#arBody.npk .npk-bot{position:sticky!important;bottom:0;z-index:7;margin:12px -12px 0!important;padding:10px 12px calc(10px + env(safe-area-inset-bottom))!important;background:#0b0d10f5;border-top:1px solid ${A}55;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
#arBody.npk .npk-bot .ar-btn{flex:1;justify-content:center;min-height:46px;border-radius:4px}
#arBody.npk .npk-bot .ar-btn.pri{background:${A};color:#111;border-color:${A};font-weight:700}
#arBody.npk .npk-bot .ar-btn.pri:disabled{background:#2a2f37;color:#7b8590;border-color:#2a2f37}
.npk-tray{flex:1 1 100%;display:flex;gap:4px;align-items:center;min-height:36px}.npk-tray img{width:30px;height:36px;object-fit:cover;object-position:50% 20%;border:1px solid ${A};border-radius:2px}.npk-tray b{color:${A};font-size:12px}.npk-tray small{color:#7b8590;font-size:11.5px}
#arBody.npk .team .slot,#arBody.npk .pk3-slot .pk3-sb{border-radius:4px}
.npk-peek{position:fixed;inset:0;z-index:2147481500;background:#000a;display:flex;align-items:flex-end;justify-content:center;font-family:"Kanit",system-ui,sans-serif;animation:npF .15s}
@keyframes npF{from{opacity:0}}
.npk-sh{width:100%;max-width:520px;background:#12151b;color:#e8ecef;border-radius:14px 14px 0 0;border-top:2px solid ${A};padding:14px 16px calc(16px + env(safe-area-inset-bottom));animation:npU .22s cubic-bezier(.2,.8,.3,1)}@keyframes npU{from{transform:translateY(40%)}}
.npk-hd{display:flex;gap:12px;margin-bottom:10px}.npk-hd img{width:92px;aspect-ratio:4/5;object-fit:cover;object-position:50% 20%;border-radius:4px;border:1px solid #ffffff22}
.npk-hd small{color:${A};font-size:12px}.npk-hd h3{margin:2px 0 4px;font-size:18px;line-height:1.25}.npk-kt{margin:0 0 6px;font-size:12px;color:#aeb6bf}
.npk-ov{font-family:"Oswald","Kanit",sans-serif;font-size:22px;color:${A}}.npk-ov b{font-size:14px;color:#cbd5e1}
.npk-st{display:grid;grid-template-columns:86px 1fr 32px;gap:8px;align-items:center;font-size:12.5px;margin:4px 0}.npk-st u{height:6px;background:#ffffff14;border-radius:3px;overflow:hidden}.npk-st u i{display:block;height:100%;background:${A}}.npk-st b{text-align:right}
.npk-pr{font-size:12px;color:#cbd5e1;margin:8px 0 0}.npk-pr.c{color:#fca5a5}
.npk-act{display:flex;gap:8px;margin-top:14px}.npk-act button{flex:1;min-height:46px;border-radius:4px;font:inherit;font-weight:600;cursor:pointer;border:1px solid #ffffff22;background:#1c2026;color:#e8ecef}.npk-act .npk-ok{background:${A};color:#111;border-color:${A}}
`;document.head.appendChild(s);
})();
