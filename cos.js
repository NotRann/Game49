/* cos.js — คอสเมติกข้ามโหมด จากซีซันพาส (แบนเนอร์ VS · ป้ายชื่อ · เอฟเฟกต์ K.O. · ฉายา · กรอบบัตร · ขอบรูป) */
(function(){
const LK='g49cos';
const J=()=>{try{return JSON.parse(localStorage.getItem(LK)||'{}')}catch(e){return {}}};
let C=J();C.own=C.own||[];C.eq=C.eq||{};C.got=C.got||{};C.pxp=C.pxp||0;
const save=()=>{try{localStorage.setItem(LK,JSON.stringify(C))}catch(e){}};
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const TY={ban:['⚔️','แบนเนอร์ VS','Brawl · ฉากหลังฝั่งคุณตอนเปิดศึก'],np:['🏷️','ป้ายชื่อ','Brawl · สีชื่อบน HUD และหน้า VS'],ko:['💥','เอฟเฟกต์ K.O.','Brawl · ตอนล้มศัตรู'],tl:['🎖️','ฉายา','บัตร นพท. · เลือกได้ในโปรไฟล์'],fr:['🪪','กรอบบัตร','บัตร นพท.'],rg:['🖼️','ขอบรูป','บัตร นพท. · รอบรูปของคุณ']};
const ORDER=['ban','np','ko','tl','fr','rg'];

/* palettes: [name, c1, c2] */
const PAL={
 w:[['หิมะแรก','#e0f2fe','#60a5fa'],['ไฟเทียน','#fde68a','#f97316'],['สนเขียว','#86efac','#15803d'],['ริบบิ้นแดง','#fca5a5','#dc2626'],['แสงเหนือ','#a7f3d0','#8b5cf6'],['น้ำแข็งดำ','#94a3b8','#0f172a'],['ทองคริสต์มาส','#fef08a','#ca8a04'],['คืนเงียบ','#c7d2fe','#312e81'],['ลูกกวาด','#fecdd3','#e11d48'],['พายุหิมะ','#f1f5f9','#64748b'],['ประกายดาว','#fef9c3','#a855f7'],['ผู้ก่อตั้ง','#fde047','#b45309']],
 r:[['สแกนไซยาน','#a5f3fc','#0891b2'],['ลายพราง','#bef264','#3f6212'],['เรดาร์','#6ee7b7','#047857'],['กลางคืน','#93c5fd','#1e3a8a'],['เลเซอร์แดง','#fda4af','#be123c'],['ทะเลทราย','#fde68a','#a16207'],['เงาเมือง','#cbd5e1','#334155'],['สัญญาณ','#f0abfc','#7e22ce'],['เทอร์มอล','#fdba74','#c2410c'],['เหล็กกล้า','#e2e8f0','#475569'],['พรายน้ำ','#a7f3d0','#0e7490'],['หน่วยลาดตระเวน','#67e8f9','#155e75']]};
const KOSH=['ring','spark','snow','star','burst','cross','wave','shard'];
const TL={w:['ผู้รอดหน้าหนาว','คนถือเทียน','ยามคืนหิมะตก','ลูกมือซานต้า','ผู้ก่อตั้งรุ่นแรก','นักล่าออร์นาเมนต์','เบต้าเทสเตอร์','คนนับเกล็ดหิมะ','หัวหน้าเวรคริสต์มาส','ตัวจริงหน้าหนาว','ผู้มาก่อนกาล','ผู้รักษาเปลวไฟ','ไม่หลับในคืนหนาว','ผู้รอดฤดูทดสอบ','เกล็ดหิมะสุดท้าย'],
 r:['ตาเหยี่ยว','เห็นก่อนใคร','ผู้ส่งสัญญาณ','เงาในพุ่มไม้','นักแกะรอย','ผู้ถือเรดาร์','ไม่มีใครเห็น','หน่วยลาดตระเวน','จุดสังเกตการณ์','ผู้แทรกซึม','ยามกลางคืน','ตำแหน่งยืนยัน','ผู้เปิดทาง','สายลับรุ่น 49','ตาทิพย์']};

function pool(idx){const th=idx?'r':'w',P=PAL[th],L=[];
 // interleave types so tiers rotate through modes
 const ban=P.map((p,i)=>({t:'ban',k:i,n:p[0],c1:p[1],c2:p[2]})),np=P.map((p,i)=>({t:'np',k:i,n:p[0],c1:p[1],c2:p[2]})),
  ko=KOSH.map((sh,i)=>({t:'ko',k:i,n:P[(i*5)%12][0]+' · '+({ring:'วงแหวน',spark:'ประกายไฟ',snow:'เกล็ดหิมะ',star:'ดาวกระจาย',burst:'ระเบิด',cross:'กากบาท',wave:'คลื่น',shard:'เศษแก้ว'})[sh],sh,c1:P[(i*5)%12][1],c2:P[(i*5)%12][2]})),
  tl=TL[th].map((n,i)=>({t:'tl',k:i,n})),fr=P.slice(0,10).map((p,i)=>({t:'fr',k:i,n:p[0],c1:p[1],c2:p[2]})),rg=P.slice(2,12).map((p,i)=>({t:'rg',k:i,n:p[0],c1:p[1],c2:p[2]}));
 const S=[ban,np,ko,tl,fr,rg];let i=0;while(S.some(a=>a.length)){const a=S[i%S.length];if(a.length)L.push(a.shift());i++}
 L.forEach(x=>x.id=`s${idx}-${x.t}-${x.k}`);return L}
const PC={};const P_=idx=>PC[idx]||(PC[idx]=pool(idx));
const byId=id=>{const m=/^s(\d+)-/.exec(id);if(!m)return null;return P_(+m[1]).find(x=>x.id===id)||null};

/* tier → extras. cosmetic on even tiers + odd multiples of 5; profile XP on the rest; every 10th tier gets both */
function extras(idx,t,max){const out=[],L=P_(idx);
 const slots=[];for(let n=1;n<=max;n++)if(n%2===0||n%5===0)slots.push(n);
 const at=slots.indexOf(t);
 // stretch the pool over the slots, best items late
 if(at>=0){const k=Math.floor(at*L.length/slots.length);if(L[k])out.push({c:L[k].id})}
 if(at<0||t%10===0)out.push({px:t%10===0?60+t:20+t});
 return out}
const label=x=>x.c?(()=>{const it=byId(x.c);return it?`${TY[it.t][0]} ${TY[it.t][1]} “${it.n}”`:'?'})():`🪪 XP บัตร นพท. +${x.px}`;
const modeOf=x=>{if(x.px)return 'โปรไฟล์';const it=byId(x.c);return it?(['ban','np','ko'].includes(it.t)?'Brawl':'โปรไฟล์'):''};

function grant(idx,t,max,quiet){const key=idx+':'+t;if(C.got[key])return [];C.got[key]=1;const ex=extras(idx,t,max);
 ex.forEach(x=>{if(x.c&&!C.own.includes(x.c)){C.own.push(x.c);const it=byId(x.c);if(it&&!C.eq[it.t])C.eq[it.t]=x.c}if(x.px)C.pxp+=x.px});save();apply();return ex}

/* ---------- visuals ---------- */
const swatch=it=>{if(!it)return '';const g=`linear-gradient(135deg,${it.c1},${it.c2})`;
 if(it.t==='tl')return `<span class="cs-sw tl">${E(it.n)}</span>`;
 if(it.t==='np')return `<span class="cs-sw np" style="background:${g};-webkit-background-clip:text;background-clip:text;color:transparent">ชื่อของคุณ</span>`;
 if(it.t==='ko')return `<span class="cs-sw kx k-${it.sh}" style="--a:${it.c1};--b:${it.c2}"></span>`;
 if(it.t==='rg')return `<span class="cs-sw rg" style="border-color:${it.c2};box-shadow:0 0 0 2px ${it.c1}"></span>`;
 if(it.t==='fr')return `<span class="cs-sw fr" style="border-image:${g} 1"></span>`;
 return `<span class="cs-sw ban" style="background:repeating-linear-gradient(115deg,${it.c1}33 0 6px,transparent 6px 14px),${g}"></span>`};

function apply(){let st=document.getElementById('cosApply');if(!st){st=document.createElement('style');st.id='cosApply';document.head.appendChild(st)}
 const g=t=>byId(C.eq[t]||''),b=g('ban'),n=g('np'),f=g('fr'),r=g('rg');let s='';
 if(b)s+=`.v27vs .vs-side.s0{background:linear-gradient(90deg,${b.c2}cc,${b.c1}33 70%,transparent),repeating-linear-gradient(115deg,${b.c1}22 0 8px,transparent 8px 20px)!important}.v27vs .vs-side.s0 .vs-p{border-color:${b.c1}88}`;
 if(n)s+=`.v27vs .vs-side.s0 b,.bh.s0 .bh-i>b{background:linear-gradient(90deg,${n.c1},${n.c2});-webkit-background-clip:text;background-clip:text;color:transparent!important}`;
 if(f)s+=`#pf .pf-card{border:2px solid transparent;background:linear-gradient(#22324a,#22324a) padding-box,linear-gradient(135deg,${f.c1},${f.c2}) border-box!important;box-shadow:0 0 18px ${f.c2}55}`;
 if(r)s+=`#pf .pf-av{border-color:${r.c2}!important;box-shadow:0 0 0 2px ${r.c1},0 0 14px ${r.c1}88}`;
 st.textContent=s}

/* K.O. burst on canvas */
const FX=[];
function koDraw(){try{const B=window.BR||(typeof BR!=='undefined'?BR:null);if(!B||!B.cx||!B.f)return;const it=byId(C.eq.ko||'');
 const now=performance.now();
 B.f.forEach(f=>{if(f.s===1&&f.hp<=0&&!f.__ko){f.__ko=1;if(it)FX.push({x:f.x,y:f.y,t0:now,it,B})}if(f.hp>0)f.__ko=0});
 for(let i=FX.length-1;i>=0;i--){const q=FX[i];if(q.B!==B||now-q.t0>900){FX.splice(i,1);continue}}
 if(!FX.length)return;const x=B.cx,c=B.cv;x.save();
 if(B.cam){const P=B.camF||B.f[0],S0=c.width/360,cx=Math.max(180,Math.min(BR_W-180,P.x)),cy=Math.max(180,Math.min(BR_W-180,P.y));x.setTransform(S0,0,0,S0,(180-cx)*S0,(180-cy)*S0)}else{const S=c.width/BR_W;x.setTransform(S,0,0,S,0,0)}
 FX.forEach(q=>{const p=(now-q.t0)/900,a=1-p,R=14+p*46,{sh,c1,c2}=q.it;x.globalAlpha=a;x.strokeStyle=c2;x.fillStyle=c1;x.lineWidth=3*(1-p)+1;
  if(sh==='ring'||sh==='wave'){x.beginPath();x.arc(q.x,q.y,R,0,7);x.stroke();if(sh==='wave'){x.beginPath();x.arc(q.x,q.y,R*.6,0,7);x.stroke()}}
  else if(sh==='cross'){x.beginPath();x.moveTo(q.x-R*.6,q.y-R*.6);x.lineTo(q.x+R*.6,q.y+R*.6);x.moveTo(q.x+R*.6,q.y-R*.6);x.lineTo(q.x-R*.6,q.y+R*.6);x.stroke()}
  else{const n=sh==='burst'?14:sh==='star'?5:10;for(let k=0;k<n;k++){const an=k/n*6.283+(sh==='snow'?p:0),px=q.x+Math.cos(an)*R,py=q.y+Math.sin(an)*R;
   if(sh==='snow'){x.font=`${10+6*(1-p)}px sans-serif`;x.textAlign='center';x.fillText('❄',px,py)}
   else if(sh==='star'){x.font=`${12+8*(1-p)}px sans-serif`;x.textAlign='center';x.fillStyle=k%2?c1:c2;x.fillText('★',px,py)}
   else if(sh==='shard'){x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(an+.4)*8,py+Math.sin(an+.4)*8);x.lineTo(px+Math.cos(an)*14,py+Math.sin(an)*14);x.closePath();x.fill()}
   else{x.beginPath();x.moveTo(q.x+Math.cos(an)*R*.5,q.y+Math.sin(an)*R*.5);x.lineTo(px,py);x.stroke()}}}
  x.globalAlpha=1});x.restore()}catch(e){}}
function hookDraw(){if(typeof brDraw!=='function'||brDraw.__cos)return false;const _d=brDraw;brDraw=function(){const r=_d.apply(this,arguments);koDraw();return r};brDraw.__cos=1;return true}

/* ---------- locker UI (rendered by pass.js) ---------- */
function locker(){const own=C.own.map(byId).filter(Boolean);
 if(!own.length)return `<div class="cs-empty"><b>ล็อกเกอร์ยังว่าง</b><span>รับรางวัลในเส้นทางเพื่อปลดล็อกแบนเนอร์ ป้ายชื่อ เอฟเฟกต์ K.O. ฉายา และกรอบบัตร</span></div>`;
 return ORDER.map(t=>{const L=own.filter(x=>x.t===t);if(!L.length)return '';
  return `<section class="cs-sec"><header><span>${TY[t][0]} ${TY[t][1]}</span><small>${E(TY[t][2])}</small></header><div class="cs-grid">${t==='tl'?'':`<button class="cs-it${!C.eq[t]?' on':''}" data-eq="${t}:"><span class="cs-sw none">—</span><b>ไม่ใช้</b></button>`}${L.map(it=>`<button class="cs-it${C.eq[t]===it.id?' on':''}" data-eq="${t}:${it.id}">${swatch(it)}<b>${E(it.n)}</b></button>`).join('')}</div></section>`}).join('')+`<p class="cs-note">🪪 XP บัตร นพท. จากพาส: +${C.pxp.toLocaleString()}</p>`}
function bindLocker(root,redraw){root.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{const [t,id]=b.dataset.eq.split(':');if(id)C.eq[t]=id;else delete C.eq[t];if(t==='tl'){try{const p=JSON.parse(localStorage.getItem('profile')||'{}');p.title='🎖️ '+byId(id).n;localStorage.setItem('profile',JSON.stringify(p))}catch(e){}}save();apply();redraw&&redraw()})}

const css=`.cs-sw{display:inline-block;width:46px;height:30px;border-radius:7px;flex:none}
.cs-sw.ban{width:100%;height:38px}.cs-sw.np{width:auto;height:auto;font-weight:800;font-size:15px}.cs-sw.tl{width:auto;height:auto;font-size:12px;padding:3px 8px;border:1px solid currentColor;border-radius:99px;opacity:.85}
.cs-sw.rg{width:30px;height:38px;border:3px solid;border-radius:8px;background:#334}.cs-sw.fr{width:58px;height:34px;border:3px solid;background:#22324a;border-radius:0}
.cs-sw.kx{width:34px;height:34px;border-radius:50%;background:radial-gradient(circle,var(--a) 0 18%,transparent 20%),conic-gradient(from 0deg,var(--b) 0 8%,transparent 8% 25%,var(--b) 25% 33%,transparent 33% 50%,var(--b) 50% 58%,transparent 58% 75%,var(--b) 75% 83%,transparent 83%)}
.cs-sw.kx.k-ring,.cs-sw.kx.k-wave{background:radial-gradient(circle,transparent 45%,var(--b) 47% 55%,transparent 57%),radial-gradient(circle,var(--a) 0 14%,transparent 16%)}
.cs-sw.none{display:grid;place-items:center;border:1px dashed #ffffff44;color:#ffffff88}
.cs-sec{margin:0 0 16px}.cs-sec header{display:flex;flex-direction:column;gap:1px;margin:0 0 8px}.cs-sec header span{font-weight:700;font-size:14px}.cs-sec header small{font-size:11px;opacity:.65}
.cs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.cs-it{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px;border-radius:12px;border:1px solid #ffffff1f;background:#ffffff0a;color:inherit;font:inherit;cursor:pointer;text-align:center}
.cs-it b{font-size:11.5px;font-weight:600;line-height:1.25}.cs-it.on{border-color:var(--bpA,#fbbf24);background:#ffffff14;box-shadow:inset 0 0 0 1px var(--bpA,#fbbf24)}
.cs-empty{display:flex;flex-direction:column;gap:6px;padding:28px 16px;text-align:center;opacity:.85}.cs-empty span{font-size:12.5px;opacity:.8}.cs-note{font-size:12px;opacity:.7;margin:4px 0 0}
.bp-ex{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0 2px}.bp-ex span{font-size:11px;padding:3px 8px;border-radius:99px;background:#ffffff14;border:1px solid #ffffff22}.bp-ex span i{font-style:normal;opacity:.6;margin-right:4px}
.bp-wp .xd{position:absolute;right:-3px;bottom:-3px;width:9px;height:9px;border-radius:50%;background:#38bdf8;box-shadow:0 0 0 2px #0b1220}
.bp-rv .bp-ex{justify-content:center;margin-top:8px}`;
function ins(){if(document.getElementById('cosCss'))return;const s=document.createElement('style');s.id='cosCss';s.textContent=css;document.head.appendChild(s)}

window.COS={extras,label,modeOf,grant,locker,bindLocker,byId,swatch,apply,
 titles:()=>C.own.map(byId).filter(x=>x&&x.t==='tl').map(x=>'🎖️ '+x.n),pxp:()=>C.pxp,owned:()=>C.own.slice(),eq:()=>Object.assign({},C.eq)};
ins();apply();if(!hookDraw()){let n=0;const iv=setInterval(()=>{if(hookDraw()||++n>40)clearInterval(iv)},250)}
})();
