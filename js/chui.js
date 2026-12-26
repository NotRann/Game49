/* Shared character UI layer — window.CH
   Reads ONLY existing data (RGP, BR_CLS/brClassOf, brKit, LK, DZ_BIO, notes). Nothing is invented: missing data shows "ไม่มีข้อมูล".
   Decorates every character tile in every mode (data-pt=name, data-pk/data-smi=RGP index) and provides a unified profile sheet. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const E=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const byName=n=>(G('RGP')||[]).find(p=>p.name===n);
function hsl(hex){hex=(hex||'#888888').replace('#','');if(hex.length===3)hex=hex.split('').map(c=>c+c).join('');const r=parseInt(hex.slice(0,2),16)/255,g=parseInt(hex.slice(2,4),16)/255,b=parseInt(hex.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s*100,l*100]}
const GEN={'จ':'PCM49','ง':'PCM49','ญ':'PCM49','β':'PCM49','50m':'PCM50','50f':'PCM50','ลับ':'SECRET','บอส':'BOSS'};
const MARK=['◆','●','▲','■','✦','⬢'];
const cache=new Map();
function meta(p){if(!p)return{};let m=cache.get(p.name);if(m)return m;let c={},cid='';try{cid=G('brClassOf')(p);c=(G('BR_CLS')||{})[cid]||{}}catch(e){}
 const h=hash(p.name),[hh,ss,ll]=hsl(c.col),hue=(hh+(h%33)-16+360)%360,ac=`hsl(${hue.toFixed(0)} ${Math.max(45,Math.min(80,ss)).toFixed(0)}% ${Math.max(52,Math.min(66,ll)).toFixed(0)}%)`;
 let role='',rn='';try{const lk=window.LK&&LK.of(p);role=lk&&lk.main;rn=role&&LK.ROLES[role]?LK.ROLES[role].n:''}catch(e){}
 const cat=p.cat,special=cat==='ลับ'?'ลับ':cat==='บอส'?'บอส':cat==='β'?'เบต้า':'';
 let call='';try{call=window.DZ&&DZ.call?DZ.call(p):''}catch(e){}
 const f=cat==='50f'||cat==='ญ'||/\/(f|49f)/.test(p.img||'')||/49f/.test(p.img||'');
 m={name:p.name,short:String(p.name).split(' ')[0],call:call&&call!=='REDACTED'?call:call,gen:GEN[cat]||'',special,ac,cid,cls:c.n||'',ic:c.ic||'',role:rn,mark:MARK[h%MARK.length],f,ov:p.ov};cache.set(p.name,m);return m}
const pct=v=>Math.max(0,Math.min(100,v/5*100));
const bar=(l,v)=>`<div class="ch-bar"><span>${E(l)}</span><u><i style="--w:${pct(v)}%"></i></u><b>${(+v).toFixed(1)}</b></div>`;
/* reusable card (used by modes that build their own grids) */
function card(p,o={}){const m=meta(p);return`<button class="ch-card${o.on?' on':''}${o.locked?' lk':''}" data-chd="1" data-pt="${E(p.name)}" style="--ca:${m.ac}"><img loading="lazy" src="${E(p.img)}" alt=""><i class="ch-mk">${m.mark}</i><span class="ch-n">${E(m.short)}</span><small>${m.ic} ${E(m.cls)}${m.gen?' · '+m.gen:''}</small></button>`}
/* ---------- profile sheet ---------- */
let sheet=null,sty=null;
function profile(p,o={}){css();close();const m=meta(p),L=G('LABELS')||['Academic','Muscle','Military','Social','Workskill'],st=(p.s||[]).map(x=>+x||0);
 let kit=null,hp=0;try{kit=G('brKit')(p)}catch(e){}try{hp=G('brHP')(p)}catch(e){}
 const notes=p.notes||{},pros=(notes.pros||[]).filter(x=>x&&x!=='ไม่ทราบ'),cons=(notes.cons||[]).filter(x=>x&&x!=='ไม่ทราบ');
 const B=window.DZ_BIO||{},bio=B[p.name]||B[p.name.split(' ')[0]]||'';
 let pairs=[];try{if(window.LK){const me=LK.of(p),R=(G('RGP')||[]).filter(q=>q!==p&&!q.pcm&&!q.codeOnly&&q.s);pairs=R.map(q=>({q,s:LK.pair(me,LK.of(q)).s})).filter(x=>x.s>=4).sort((a,b)=>b.s-a.s||hash(a.q.name+p.name)-hash(b.q.name+p.name)).slice(0,3)}}catch(e){}
 const d=document.createElement('div');d.className='ch-sh';d.style.setProperty('--ca',m.ac);d.setAttribute('role','dialog');d.setAttribute('aria-label',p.name);
 const list=o.list||null,ix=list?list.indexOf(p):-1;
 d.innerHTML=`<div class="ch-pn"><div class="ch-hd"><div class="ch-ph"><img src="${E(p.img)}" alt=""><i class="ch-mk">${m.mark}</i></div><div class="ch-id"><small>${m.gen||'PCM'}${m.special?' · '+m.special:''}${m.f?' · หญิง':''}</small><h2>${E(p.name)}</h2>${m.call?`<div class="ch-cs">CALLSIGN · ${E(m.call)}</div>`:''}<div class="ch-ch"><span>${m.ic} ${E(m.cls||'—')}</span>${m.role?`<span>🔗 ${E(m.role)}</span>`:''}${m.ov!=null&&G('gradeO')?`<span>เกรด ${E(G('gradeO')(+m.ov))}</span>`:''}</div></div></div>
 <div class="ch-sc"><h3>ค่าสถานะ <small>(ข้อมูลจริงในเกม)</small></h3>${st.map((v,i)=>bar(L[i]||'',v)).join('')}${hp?`<div class="ch-k">❤️ HP ใน Brawl ${Math.round(hp)}</div>`:''}
 ${kit&&kit.ab?`<h3>สกิลและบทบาทการรบ</h3><div class="ch-k">${kit.ab.ic||'✦'} <b>${E(kit.ab.n||'')}</b>${kit.ul?` · ⚡ ${E(kit.ul.n||'')}`:''}${kit.ps&&kit.ps.n?` · 🛡 ${E(kit.ps.n)}`:''}</div>${kit.ab.d?`<div class="ch-t">${E(kit.ab.d)}</div>`:''}`:''}
 <h3>จุดแข็ง</h3>${pros.length?pros.slice(0,3).map(x=>`<div class="ch-t pro">＋ ${E(x)}</div>`).join(''):'<div class="ch-t mu">ไม่มีข้อมูล</div>'}<h3>จุดอ่อน</h3>${cons.length?cons.slice(0,3).map(x=>`<div class="ch-t con">－ ${E(x)}</div>`).join(''):'<div class="ch-t mu">ไม่มีข้อมูล</div>'}
 <h3>ประวัติ</h3>${bio?`<div class="ch-t">${E(String(bio).slice(0,360))}${String(bio).length>360?'…':''}</div>`:'<div class="ch-t mu">ยังไม่มีบันทึกในแฟ้มสำหรับตัวละครนี้</div>'}
 ${pairs.length?`<h3>เข้าขากันดี <small>(จากระบบ Link)</small></h3><div class="ch-pr">${pairs.map(x=>`<button data-chp="${E(x.q.name)}" style="--ca:${meta(x.q).ac}"><img src="${E(x.q.img)}" alt="">${E(meta(x.q).short)}</button>`).join('')}</div>`:''}</div>
 <div class="ch-ac">${list&&ix>=0?'<button data-chn="-1" aria-label="ก่อนหน้า">‹</button>':''}<button data-chx>ปิด</button>${typeof show==='function'?'<button data-chd2>📁 แฟ้ม</button>':''}${o.onPick?`<button class="pri" data-chok>${o.on?'✕ เอาออก':'✓ เลือก'}</button>`:''}${list&&ix>=0?'<button data-chn="1" aria-label="ถัดไป">›</button>':''}</div></div>`;
 d.onclick=e=>{const t=e.target;if(t===d||t.closest('[data-chx]'))return close();const n=t.closest('[data-chn]');if(n){const l=o.list,i=(l.indexOf(p)+ +n.dataset.chn+l.length)%l.length;return profile(l[i],Object.assign({},o,{fromNav:1,on:o.isOn?o.isOn(l[i]):false}))}
  const pp=t.closest('[data-chp]');if(pp){const q=byName(pp.dataset.chp);if(q)profile(q,Object.assign({},o,{list:null,onPick:null}));return}
  if(t.closest('[data-chok]')){o.onPick(p);return close()}
  if(t.closest('[data-chd2]')){close();try{const A=document.getElementById('arena');if(A&&!A.hidden&&G('closeArena'))G('closeArena')();const i=(G('RGP')||[]).indexOf(p);show(i);}catch(e){}}};
 document.body.appendChild(d);sheet=d;document.addEventListener('keydown',kd);
 requestAnimationFrame(()=>{d.classList.add('in');requestAnimationFrame(()=>d.querySelectorAll('.ch-bar i').forEach(i=>i.style.width=i.style.getPropertyValue('--w')))})}
function kd(e){if(e.key==='Escape')close()}
function close(){if(sheet){sheet.remove();sheet=null}document.removeEventListener('keydown',kd)}
/* ---------- decoration of existing tiles (all modes) ---------- */
function pOf(t){if(t.dataset.pt)return byName(t.dataset.pt);const i=t.dataset.pk??t.dataset.smi??t.dataset.i;return i!=null&&/^\d+$/.test(i)?(G('RGP')||[])[+i]:null}
function deco(root){(root||document).querySelectorAll('[data-pt]:not([data-chd]),[data-pk]:not([data-chd]),[data-smi]:not([data-chd])').forEach(t=>{if(t.closest('#tbDock,.ch-sh,#bxR,.cs-r,.opx'))return;/* REALISM has soldiers of its own, js/rlm_ident.js */const p=pOf(t);if(!p||!p.name)return;const m=meta(p);t.dataset.chd='1';t.style.setProperty('--ca',m.ac);
  if(getComputedStyle(t).position==='static')t.style.position='relative';
  if(!t.querySelector('.ch-bt'))t.insertAdjacentHTML('afterbegin','<s class="ch-bt"></s>');
  if(m.gen&&!t.querySelector('.ch-gn'))t.insertAdjacentHTML('beforeend',`<em class="ch-gn${m.special?' sp':''}">${m.special||m.gen.replace('PCM','')}</em>`);
  if(!t.querySelector('.ch-in')){const b=document.createElement('span');b.className='ch-in';b.setAttribute('role','button');b.setAttribute('aria-label','ดูโปรไฟล์ '+m.short);b.textContent='ⓘ';b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();const tiles=[...t.parentElement.querySelectorAll('[data-chd]')].map(pOf).filter(Boolean);profile(p,{list:tiles,on:t.classList.contains('on'),isOn:q=>{const x=[...t.parentElement.querySelectorAll('[data-chd]')].find(y=>pOf(y)===q);return!!(x&&x.classList.contains('on'))},onPick:()=>{t.click()}})},true);b.addEventListener('pointerdown',e=>e.stopPropagation());t.appendChild(b)}})}
let q=0;const mo=new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;deco();document.querySelectorAll('.dz:not([data-cho])').forEach(e=>{e.dataset.cho=1;if(!reduced())e.classList.add('ch-open')})})});
function css(){if(sty)return;sty=document.createElement('style');sty.textContent=`
@keyframes chOpen{from{opacity:0;transform:translateY(12px) scaleY(.97)}to{opacity:1;transform:none}}.dz.ch-open{transform-origin:50% 0;animation:chOpen .32s ease-out}
[data-chd]{--ca:#888}s.ch-bt{position:absolute;left:0;right:0;top:0;height:3px;background:var(--ca);opacity:.85;pointer-events:none;z-index:2;text-decoration:none;display:block}
@media (hover:hover){.ch-card{transition:transform .14s ease}.ch-card:hover{transform:translateY(-2px)}}
@keyframes chPop{0%{transform:scale(.94)}60%{transform:scale(1.04)}100%{transform:scale(1)}}[data-chd].on{animation:chPop .22s ease-out}
.ch-gn{position:absolute;left:3px;bottom:3px;font:700 9px/1 system-ui;font-style:normal;color:#fff;background:#000a;border-radius:5px;padding:2px 4px;letter-spacing:.04em;pointer-events:none;border:1px solid var(--ca)}.ch-gn.sp{background:var(--ca);color:#111}
.ch-in{position:absolute;right:2px;top:5px;width:22px;height:22px;border-radius:50%;background:#000a;color:#fff;font:700 13px/22px system-ui;text-align:center;cursor:pointer;z-index:3;opacity:.85}
.ch-card{position:relative;display:block;border:1px solid #1f2a38;background:#101620;border-radius:10px;padding:0;overflow:hidden;color:#e8eef5;text-align:left;cursor:pointer}.ch-card img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}.ch-card .ch-n{display:block;padding:3px 6px 0;font:600 12px system-ui}.ch-card small{display:block;padding:0 6px 5px;font-size:10px;color:#9fb0c3}.ch-card.on{box-shadow:0 0 0 2px var(--ca)}.ch-card.lk{opacity:.4}
.ch-mk{position:absolute;right:5px;bottom:5px;font-style:normal;font-size:12px;color:var(--ca);text-shadow:0 1px 2px #000}
.ch-sh{position:fixed;inset:0;z-index:2147481600;background:#000b;display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .18s;font:14px/1.45 system-ui,'Noto Sans Thai',sans-serif;color:#e8eef5}.ch-sh.in{opacity:1}
.ch-pn{width:min(560px,100%);max-height:calc(100% - 70px);overflow:auto;background:#0f1620;border-top:3px solid var(--ca);border-radius:16px 16px 0 0;padding:14px 14px 10px;transform:translateY(24px);transition:transform .22s ease;-webkit-overflow-scrolling:touch}.ch-sh.in .ch-pn{transform:none}
.ch-sh *{box-sizing:border-box}.ch-hd{display:flex;gap:12px}.ch-ph{position:relative;flex:0 0 38%;max-width:170px}.ch-ph img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:10px;border:1px solid var(--ca);display:block}
.ch-id small{color:var(--ca);font-weight:700;letter-spacing:.1em;font-size:11px}.ch-id h2{margin:2px 0 4px;font-size:19px;line-height:1.2}.ch-cs{font:600 11px ui-monospace,monospace;color:#9fb0c3;letter-spacing:.08em}.ch-ch{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}.ch-ch span{font-size:11.5px;border:1px solid #2a3544;border-radius:99px;padding:2px 9px}
.ch-sc h3{font-size:11px;letter-spacing:.12em;color:#8fa3b8;margin:14px 0 6px;font-weight:600}.ch-sc h3 small{font-weight:400;letter-spacing:0}
.ch-bar{display:grid;grid-template-columns:84px 1fr 30px;gap:8px;align-items:center;margin:4px 0;font-size:12px}.ch-bar u{display:block;height:7px;background:#1a2431;border-radius:4px;overflow:hidden}.ch-bar i{display:block;height:100%;width:0;background:var(--ca);transition:width .5s cubic-bezier(.2,.8,.2,1)}.ch-bar b{text-align:right;font-variant-numeric:tabular-nums}
.ch-k{font-size:13px}.ch-t{font-size:12.5px;color:#cfd8e3;margin:2px 0}.ch-t.mu{color:#6b7c90}.ch-t.pro{color:#86efac}.ch-t.con{color:#fca5a5}
.ch-pr{display:flex;gap:8px;flex-wrap:wrap}.ch-pr button{border:1px solid var(--ca);background:#0c121a;color:#fff;border-radius:99px;padding:3px 10px 3px 3px;display:flex;gap:6px;align-items:center;font:inherit;font-size:12px;cursor:pointer}.ch-pr img{width:26px;height:26px;border-radius:50%;object-fit:cover}
.ch-ac{display:flex;gap:6px;width:min(560px,100%);background:#0f1620;padding:8px 12px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #1a2431}.ch-ac button{flex:1;border:1px solid #2a3544;background:#141c27;color:#fff;border-radius:11px;padding:11px 6px;font:inherit;cursor:pointer}.ch-ac button.pri{background:var(--ca);color:#111;font-weight:700;border-color:transparent;flex:2}.ch-ac [data-chn]{flex:0 0 46px}
.ch-sh{flex-direction:column;align-items:center;justify-content:flex-end}@media(prefers-reduced-motion:reduce){.ch-sh,.ch-pn,.ch-bar i,[data-chd]{transition:none!important;animation:none!important}}`;document.head.appendChild(sty)}
function init(){css();deco();mo.observe(document.body,{childList:true,subtree:true})}
window.CH={meta,card,profile,close,deco,bar};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
