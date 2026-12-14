/* ===== 🎖️ Commander · ผู้บังคับหมู่ 49 · grid tactics ===== */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=8,SN=['Academic','Muscle','Military','Social','Workskill'];
const ROLE=[{k:'tac',ic:'🧭',n:'ฝ่ายยุทธการ',sk:'สั่งการ',d:'ศัตรูในระยะ 3 ยกเลิกแผนเทิร์นนี้ (คูลดาวน์ 2)',cd:2},
 {k:'tank',ic:'🛡️',n:'กำบังหน้า',sk:'ตั้งรับ',d:'ตัวเองและเพื่อนติดกันรับดาเมจครึ่งเดียว (คูลดาวน์ 2)',cd:2},
 {k:'scout',ic:'🎯',n:'หน่วยลาดตระเวน',sk:'ซุ่มยิง',d:'ยิงศัตรูในระยะ 4 · เดินได้ 4 ช่อง (คูลดาวน์ 1)',cd:1},
 {k:'med',ic:'⛑️',n:'เสนารักษ์',sk:'ปฐมพยาบาล',d:'ฟื้น HP 5 ให้ตัวเองหรือเพื่อนติดกัน (คูลดาวน์ 1)',cd:1},
 {k:'eng',ic:'🧱',n:'ช่างสนาม',sk:'สร้างที่กำบัง',d:'เปลี่ยนช่องว่างติดกันเป็นกระสอบทราย (คูลดาวน์ 2)',cd:2}];
const EN={d:{ic:'🎯',n:'หุ่นฝึก',hp:6,atk:0,mv:0,rg:0},c:{ic:'🪖',n:'นนร.ฝ่ายแดง',hp:12,atk:5,mv:3,rg:1},s:{ic:'🔭',n:'พลซุ่มยิงฝ่ายแดง',hp:9,atk:3,mv:2,rg:3},k:{ic:'🎖️',n:'ผบ.ฝ่ายแดง',hp:32,atk:5,mv:2,rg:2,boss:1}};
const RANKS=[[0,'พลทหาร'],[6,'สิบตรี'],[12,'สิบโท'],[18,'สิบเอก'],[24,'จ่าสิบตรี'],[30,'ร้อยตรี']];
/* map legend: . plain C sandbag ~ water B building H hill F flag O observation Z hold zone X exit P spawn V ambulance spawn; enemies d c s k */
const M=[
 {t:'ยิงเป้าก่อน',o:'rout',par:4,tip:'แตะเพื่อนเพื่อเดิน แล้วเลือก ⚔️ โจมตีศัตรูที่อยู่ติดกัน',m:['........','..d.....','......d.','...C....','........','.P..P...','........','..P..P..']},
 {t:'ฝ่ายแดงบุก',o:'rout',par:5,tip:'ช่องสีแดงคือที่ที่ศัตรูจะโจมตี เดินหลบได้!',m:['...c....','........','.C....C.','...BB...','........','..H.....','.P....P.','...PP...']},
 {t:'ยึดธง',o:'flag',par:5,tip:'พาใครก็ได้ไปยืนบนธง 🚩',m:['...F....','.c....c.','..C..C..','........','...~~...','........','.P....P.','..P..P..']},
 {t:'จุดตรวจการณ์',o:'obs',need:2,par:6,tip:'เดินไปหยุดบนจุด 🔭 ให้ครบ 2 จุด',m:['O......O','...c....','..CBB...','.....c..','...H....','........','.P..P...','..P...P.']},
 {t:'ตั้งรับที่มั่น',o:'hold',turns:4,par:4,tip:'มีคนอยู่ในเขต 🟦 ทุกท้ายเทิร์น จนครบ 4 เทิร์น',m:['.c....c.','........','..c..s..','........','.C.ZZ.C.','...ZZ...','.P....P.','..P..P..']},
 {t:'คุ้มกันรถพยาบาล',o:'esc',par:7,tip:'พารถพยาบาล 🚑 ไปถึงจุด 🏁 · รถเดินได้ 2 ช่อง',m:['......XX','..c.....','.B..C...','.B......','....c.B.','.C......','PV..s...','PP......']},
 {t:'ข้ามลำธาร',o:'rout',par:6,tip:'พลซุ่มยิงยิงได้ไกล 3 ช่อง ใช้ที่กำบังให้ดี',m:['.s.c..s.','........','.c.C..c.','~~~..~~~','........','..C..H..','.P....P.','...PP...']},
 {t:'ธงริมน้ำ',o:'flag',par:6,tip:'ใช้ 🎯 ลาดตระเวนวิ่งอ้อม',m:['F.c.~...','..c.~.s.','.C..~...','....~.c.','..c.....','.~~~..C.','...H..P.','.P..PP..']},
 {t:'ที่มั่นสุดท้าย',o:'hold',turns:5,par:5,tip:'ศัตรูมาทุกทาง วางกระสอบทรายก่อน',m:['c..s..c.','...c....','.c....c.','........','..CZZC..','...ZZ...','..P..P..','..P..P..']},
 {t:'ฝ่าเมือง',o:'esc',par:8,tip:'อาคารบังทางเดิน หาซอยให้รถ',m:['XX..B..s','....B...','.c..B.c.','........','BB.BB.BB','....c...','.P.V..P.','..P..P..']},
 {t:'สามจุดเฝ้าระวัง',o:'obs',need:3,par:7,tip:'ยึดจุด 🔭 ครบ 3 จุด',m:['O..s...O','..c..c..','...BB...','.C....C.','...O....','..s..c..','.P....P.','..P..P..']},
 {t:'ผบ.ฝ่ายแดง',o:'boss',par:8,tip:'ผบ.เรียกกำลังเสริมทุก 3 เทิร์น จัดการให้เร็ว',m:['.cs.k.sc','...CC...','.c....c.','........','..H..H..','.C....C.','.P....P.','..P..P..']}];
let meta;function ld(){try{meta=JSON.parse(localStorage.getItem('cmdMeta')||'{}')}catch(e){meta={}}meta.st=meta.st||[];meta.sq=meta.sq||null;meta.sk=meta.sk||0}function sv(){try{localStorage.setItem('cmdMeta',JSON.stringify(meta))}catch(e){}}
const POOL=()=>PEOPLE.filter(p=>!p.npc&&!p.kb&&p.s);const short=n=>n.split(' ')[0];
function roleOf(p){const pr=[2,1,0,3,4];let b=pr[0];pr.forEach(i=>{if(p.s[i]>p.s[b])b=i});return ROLE[b]}
function rank(){const t=meta.st.reduce((a,b)=>a+(b||0),0);let r=RANKS[0][1];RANKS.forEach(([n,k])=>{if(t>=n)r=k});return [r,t]}
/* ---------- css ---------- */
function css(){if(document.getElementById('cmCss'))return;const st=document.createElement('style');st.id='cmCss';st.textContent=`
#cm{position:fixed;inset:0;z-index:9999;background:#e9e4d4;color:#232016;font-family:inherit;display:flex;flex-direction:column;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:manipulation}
#cm .cm-top{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#3d4a2a;color:#f3efe0}
#cm .cm-top b{font-size:15px}#cm .cm-x{margin-left:auto;border:1px solid #6b7a52;background:transparent;color:#f3efe0;border-radius:10px;padding:6px 10px;font:inherit}
#cm .cm-body{flex:1;overflow:auto;padding:12px}
#cm .cm-btn{display:block;width:100%;text-align:left;padding:12px 14px;margin:0 0 8px;border-radius:12px;border:1px solid #b9b199;background:#f7f3e6;color:inherit;font:inherit;font-size:14.5px}
#cm .cm-btn.pri{background:#3d4a2a;color:#f3efe0;border-color:#3d4a2a;text-align:center;font-weight:600}
#cm .cm-btn:disabled{opacity:.45}
#cm .cm-hud{display:flex;gap:10px;align-items:center;padding:8px 12px;font-size:13px;background:#f7f3e6;border-bottom:1px solid #cfc7ad}
#cm .cm-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;padding:8px;width:min(100%,460px);margin:0 auto;box-sizing:border-box}
#cm .cm-c{position:relative;aspect-ratio:1;border-radius:5px;background:#b9c48f;display:flex;align-items:center;justify-content:center;font-size:18px;overflow:hidden}
#cm .cm-c.t-C{background:#b9c48f url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Crect x='1' y='4' width='8' height='3' rx='1.4' fill='%23a48a5a'/%3E%3Crect x='2' y='2' width='6' height='3' rx='1.4' fill='%23bfa06a'/%3E%3C/svg%3E") center/80% no-repeat}
#cm .cm-c.t-w{background:#5d8fb8}#cm .cm-c.t-B{background:#7b7468}#cm .cm-c.t-H{background:#9aa86c}
#cm .cm-c.t-Z{box-shadow:inset 0 0 0 3px #378ADD}
#cm .cm-c.mv::after{content:'';position:absolute;inset:0;background:rgba(55,138,221,.35)}
#cm .cm-c.at::after{content:'';position:absolute;inset:0;background:rgba(239,159,39,.45)}
#cm .cm-c.dz{box-shadow:inset 0 0 0 3px #D83A2E}
#cm .cm-c.dz .dmg{position:absolute;right:1px;top:0;font-size:10px;font-weight:700;color:#fff;background:#D83A2E;border-radius:4px;padding:0 2px;z-index:3}
#cm .cm-u{position:absolute;inset:2px;border-radius:50%;overflow:hidden;border:2px solid #f7f3e6;z-index:2}
#cm .cm-u img{width:100%;height:100%;object-fit:cover;object-position:50% 15%}
#cm .cm-u.sel{border-color:#EF9F27;box-shadow:0 0 0 2px #EF9F27}
#cm .cm-u.done{filter:grayscale(.75) brightness(.85)}
#cm .cm-e{position:relative;z-index:2;font-size:20px;line-height:1}
#cm .cm-hp{position:absolute;left:2px;right:2px;bottom:1px;height:4px;border-radius:2px;background:rgba(0,0,0,.35);z-index:3}#cm .cm-hp i{display:block;height:100%;border-radius:2px}
#cm .cm-role{position:absolute;left:0;top:-1px;font-size:10px;z-index:3}
#cm .cm-bar{padding:8px 12px 14px;background:#f7f3e6;border-top:1px solid #cfc7ad;min-height:120px}
#cm .cm-acts{display:flex;gap:6px;flex-wrap:wrap}
#cm .cm-acts button{flex:1;min-width:30%;padding:10px 6px;border-radius:10px;border:1px solid #b9b199;background:#fff;font:inherit;font-size:13.5px}
#cm .cm-acts button.on{background:#EF9F27;color:#fff;border-color:#EF9F27}
#cm .cm-acts button:disabled{opacity:.4}
#cm .cm-log{font-size:12.5px;color:#5c5745;margin:0 0 6px;min-height:18px}
#cm .cm-modal{position:absolute;inset:0;background:rgba(35,32,22,.55);display:flex;align-items:center;justify-content:center;padding:18px;z-index:6}
#cm .cm-card{background:#f7f3e6;border-radius:16px;padding:16px;width:100%;max-width:360px}
#cm .cm-pick{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#cm .cm-pick button{padding:3px;border-radius:10px;border:2px solid #cfc7ad;background:#fff;font:inherit;font-size:10.5px}
#cm .cm-pick button.on{border-color:#3d4a2a;background:#e4ead2}
#cm .cm-pick img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:7px;display:block}
#cm .cm-pop{position:absolute;left:50%;top:0;transform:translateX(-50%);font-weight:800;font-size:13px;color:#fff;text-shadow:0 1px 2px #000;z-index:5;animation:cmUp .9s forwards;pointer-events:none}
@keyframes cmUp{to{top:-14px;opacity:0}}
body.perf #cm *{animation:none!important}
`;document.head.appendChild(st)}
function shell(title,body){css();let o=document.getElementById('cm');if(!o){o=document.createElement('div');o.id='cm';document.body.appendChild(o)}o.innerHTML=`<div class="cm-top"><b>${title}</b><button class="cm-x" id="cmX">✕ ออก</button></div><div class="cm-body">${body}</div>`;o.querySelector('#cmX').onclick=close;return o}
function close(){G=null;const o=document.getElementById('cm');if(o)o.remove();document.body.style.overflow='';try{const ar=document.getElementById('arena');if(ar&&!ar.hidden&&typeof window.menu==='function'){let g='';try{g=(0,eval)('MENU_G')||''}catch(e){}window.menu(g)}}catch(e){}}
const OBJ={rout:'กำจัดฝ่ายแดงทั้งหมด',flag:'ยึดธง 🚩',obs:'ยึดจุดตรวจการณ์ 🔭',hold:'ตั้งรับในเขต 🟦',esc:'คุ้มกัน 🚑 ถึง 🏁',boss:'ล้ม 🎖️ ผบ.ฝ่ายแดง'};
/* ---------- menus ---------- */
function title(){ld();const [rk,t]=rank(),done=meta.st[11]>0;
 const o=shell('🎖️ ผู้บังคับหมู่ 49 · Commander',`<p style="margin:0 0 4px;font-size:13.5px">ฝึกยุทธวิธีตาราง 8×8 · หมู่ละ 4 คน · ศัตรูบอกแผนล่วงหน้าทุกเทิร์น</p>
 <p style="margin:0 0 10px;font-size:12.5px;color:#5c5745">ยศ: <b>${rk}</b> · ★ ${t}/36 · ฝ่ายแดงคือ นนร.สมมติในการฝึก ไม่ใช่เพื่อนในรุ่น</p>
 ${M.map((m,i)=>{const lock=i>0&&!(meta.st[i-1]>0);return `<button class="cm-btn" data-m="${i}" ${lock?'disabled':''}>ภารกิจ ${i+1}: ${esc(m.t)}<br><small style="color:#5c5745">${OBJ[m.o]}${m.o==='hold'?' '+m.turns+' เทิร์น':''}</small><span style="float:right;color:#b0761b">${lock?'🔒':'★'.repeat(meta.st[i]||0)+'☆'.repeat(3-(meta.st[i]||0))}</span></button>`}).join('')}
 <button class="cm-btn" data-m="sk" ${done?'':'disabled'} style="background:#3d4a2a;color:#f3efe0">⚔️ ปะทะสุ่ม (Skirmish) ${done?`· ชนะ ${meta.sk} ครั้ง`:'· 🔒 ผ่านภารกิจ 12 ก่อน'}</button>
 <details style="font-size:12.5px;margin-top:6px"><summary>บทบาทมาจากค่าพลังสูงสุด</summary>${ROLE.map((r,i)=>`<p style="margin:5px 0">${r.ic} <b>${r.n}</b> (${SN[i]}) · ${r.sk}: ${r.d}</p>`).join('')}<p style="margin:5px 0">HP ตาม Muscle · พลังโจมตีตาม Military · ยืนบนเนิน ⛰️ โจมตี +1 · หลังกระสอบทราย รับดาเมจครึ่งเดียว</p></details>`);
 o.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>squad(b.dataset.m==='sk'?'sk':+b.dataset.m))}
function squad(mi){const pool=POOL();let sel=(meta.sq||[]).filter(n=>pool.some(p=>p.name===n));if(sel.length<4){const seen=new Set();pool.slice().sort((a,b)=>Math.max(...b.s)-Math.max(...a.s)).forEach(p=>{const r=roleOf(p).k;if(sel.length<4&&!seen.has(r)&&!sel.includes(p.name)){seen.add(r);sel.push(p.name)}});pool.forEach(p=>{if(sel.length<4&&!sel.includes(p.name))sel.push(p.name)})}let q='';
 const draw=()=>{const L=pool.filter(p=>!q||p.name.includes(q));const o=shell('จัดหมู่',`<p style="margin:0 0 6px;font-size:13px">${mi==='sk'?'⚔️ ปะทะสุ่ม':`ภารกิจ ${mi+1}: ${esc(M[mi].t)}`} · เลือก 4 คน (${sel.length}/4)</p>
  <div style="display:flex;gap:6px;margin-bottom:8px">${sel.map(n=>{const p=pool.find(x=>x.name===n),r=roleOf(p);return `<div style="flex:1;font-size:10.5px;text-align:center"><img src="${esc(p.img)}" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:8px"><br>${esc(short(n))}<br>${r.ic} ${r.n}</div>`}).join('')}</div>
  <button class="cm-btn pri" id="cmGo" ${sel.length===4?'':'disabled'}>ออกปฏิบัติการ</button>
  <input id="cmQ" placeholder="🔍 ค้นหาชื่อ" value="${esc(q)}" style="width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid #b9b199;font:inherit;margin-bottom:8px">
  <div class="cm-pick">${L.map(p=>`<button data-p="${esc(p.name)}" class="${sel.includes(p.name)?'on':''}"><img src="${esc(p.img)}" loading="lazy" alt="">${esc(short(p.name))}<br>${roleOf(p).ic}</button>`).join('')}</div>`);
  const i=o.querySelector('#cmQ');i.oninput=()=>{q=i.value.trim();draw();const j=document.getElementById('cmQ');j.focus();j.setSelectionRange(q.length,q.length)};
  o.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const n=b.dataset.p;if(sel.includes(n))sel=sel.filter(x=>x!==n);else if(sel.length<4)sel.push(n);draw()});
  o.querySelector('#cmGo').onclick=()=>{meta.sq=sel;sv();start(mi,sel.map(n=>pool.find(p=>p.name===n)))}};draw()}
/* ---------- skirmish map ---------- */
function skMap(){const g=[...Array(N)].map(()=>Array(N).fill('.'));const R=()=>Math.floor(Math.random()*N);for(let i=0;i<5;i++){const x=R(),y=1+Math.floor(Math.random()*4);g[y][x]=['C','B','H','~','C'][i]}
 [[1,6],[6,6],[2,7],[5,7]].forEach(([x,y])=>g[y][x]='P');const ek=['c','c','s','c','s','c'],n=4+Math.min(2,Math.floor(meta.sk/2));for(let i=0;i<n;i++){let x,y,t=0;do{x=R();y=Math.floor(Math.random()*3);t++}while(g[y][x]!=='.'&&t<40);g[y][x]=ek[i]}return {t:'ปะทะสุ่ม',o:'rout',par:6,tip:'กำจัดฝ่ายแดงทั้งหมด',m:g.map(r=>r.join(''))}}
/* ---------- game ---------- */
let G=null;
const at=(x,y)=>G.units.find(u=>u.hp>0&&u.x===x&&u.y===y)||G.foes.find(e=>e.hp>0&&e.x===x&&e.y===y);
const inb=(x,y)=>x>=0&&y>=0&&x<N&&y<N;
const pass=(x,y)=>inb(x,y)&&!['w','B'].includes(G.t[y][x]);
const D4=[[1,0],[-1,0],[0,1],[0,-1]];
function reach(u,mv,blockAllies){const out=new Map([[u.x+','+u.y,0]]),q=[[u.x,u.y,0]];while(q.length){const [x,y,d]=q.shift();if(d>=mv)continue;for(const [dx,dy] of D4){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(out.has(k)||!pass(nx,ny))continue;const o=at(nx,ny);if(o&&(o.foe!==u.foe))continue;out.set(k,d+1);q.push([nx,ny,d+1])}}
 for(const k of [...out.keys()]){const [x,y]=k.split(',').map(Number);const o=at(x,y);if(o&&o!==u)out.delete(k)}return out}
function dist(a,b){return Math.abs(a.x-b.x)+Math.abs(a.y-b.y)}
function pathDist(from,to){const seen=new Set([from.x+','+from.y]),q=[[from.x,from.y,0]];while(q.length){const [x,y,d]=q.shift();if(x===to.x&&y===to.y)return d;for(const [dx,dy] of D4){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(seen.has(k)||!pass(nx,ny))continue;seen.add(k);q.push([nx,ny,d+1])}}return 99}
function start(mi,team){const def=mi==='sk'?skMap():M[mi];document.body.style.overflow='hidden';
 G={mi,def,t:def.m.map(r=>r.split('').map(c=>'.CwBHFOZX'.includes(c==='~'?'w':c)?(c==='~'?'w':c):'.')),turn:1,units:[],foes:[],obs:new Set(),hold:0,sel:null,mode:null,log:def.tip,downs:0,over:0,spawnT:0};
 let pi=0;def.m.forEach((r,y)=>r.split('').forEach((c,x)=>{if(c==='P'&&pi<4){const p=team[pi++],ro=roleOf(p);G.units.push({p,ro,x,y,mhp:8+p.s[1]*2+(ro.k==='tank'?4:0),atk:2+Math.round(p.s[2]*.6)+(ro.k==='tank'?1:0),mv:ro.k==='scout'?4:3,cd:0,moved:0,acted:0,sh:0})}
  if(c==='V')G.units.push({amb:1,x,y,mhp:14,atk:0,mv:2,cd:0,moved:0,acted:0,sh:0});
  if(EN[c])G.foes.push(Object.assign({foe:1,k:c,x,y},EN[c],{mhp:EN[c].hp}))}));
 G.units.forEach(u=>u.hp=u.mhp);G.foes.forEach(e=>e.hp=e.mhp);plan();
 css();let o=document.getElementById('cm');if(!o){o=document.createElement('div');o.id='cm';document.body.appendChild(o)}
 o.innerHTML=`<div class="cm-top"><b>${mi==='sk'?'⚔️ ปะทะสุ่ม':'ภารกิจ '+(mi+1)}: ${esc(def.t)}</b><button class="cm-x" id="cmQuit">✕</button></div><div class="cm-hud" id="cmHud"></div><div style="flex:1;overflow:auto"><div class="cm-grid" id="cmGrid"></div></div><div class="cm-bar" id="cmBar"></div>`;
 o.querySelector('#cmQuit').onclick=()=>{if(confirmQuit())title()};o.querySelector('#cmGrid').onclick=e=>{const c=e.target.closest('[data-x]');if(c)tap(+c.dataset.x,+c.dataset.y)};render()}
let qArm=0;function confirmQuit(){if(qArm&&Date.now()-qArm<2500)return true;qArm=Date.now();G.log='แตะ ✕ อีกครั้งเพื่อออกจากภารกิจ';render();return false}
/* enemy planning */
function plan(){const g=G;g.foes.forEach(e=>{e.dest=null;e.tgt=null;e.stun=0;if(e.hp<=0||!e.atk)return;
  const live=g.units.filter(u=>u.hp>0);if(!live.length)return;
  let pref=live;if(g.def.o==='hold'){const inz=live.filter(u=>g.t[u.y][u.x]==='Z');if(inz.length)pref=inz}const amb=live.find(u=>u.amb);if(amb&&Math.random()<.5)pref=[amb];
  const tg=pref.slice().sort((a,b)=>pathDist(e,a)-pathDist(e,b))[0];const r=reach(e,e.mv);let best=null,bs=1e9;
  r.forEach((d,k)=>{const [x,y]=k.split(',').map(Number);const dd=Math.abs(x-tg.x)+Math.abs(y-tg.y);const inR=dd<=e.rg&&dd>=1;const sc=(inR?0:100+pathDist({x,y},tg)*3)+(e.rg>1?(e.rg-dd)*.5:0)+d*.1+(g.t[y][x]==='C'?-.3:0);if(sc<bs){bs=sc;best={x,y,inR}}});
  e.dest=best?{x:best.x,y:best.y}:{x:e.x,y:e.y};if(best&&best.inR)e.tgt={x:tg.x,y:tg.y}})}
function dmgTo(u,a,src){let d=a;if(src&&src.foe===undefined&&G.t[src.y][src.x]==='H')d+=1;if(src&&src.foe&&G.t[src.y]&&G.t[src.y][src.x]==='H')d+=1;if(G.t[u.y][u.x]==='C')d=Math.ceil(d/2);if(u.sh)d=Math.ceil(d/2);return Math.max(1,d)}
function hit(u,a,src){const d=dmgTo(u,a,src);u.hp=Math.max(0,u.hp-d);pop(u.x,u.y,'-'+d);if(u.hp<=0){if(u.foe)G.log=`${u.ic} ${u.n} ออกจากการฝึก`;else{G.downs++;G.log=u.amb?'🚑 รถพยาบาลเสียหาย!':`${short(u.p.name)} โดนพ่นสี ออกจากสนาม`}}return d}
const pops=[];function pop(x,y,t){pops.push({x,y,t})}
/* player input */
function penOn(){return G&&G.mi===11&&(meta.st[11]||0)>=3&&!(J2('arg')||{})[3]}
function J2(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function tap(x,y){const g=G;if(!g||g.over||g.busy)return;if(penOn()&&x===0&&y===7&&!at(x,y)){if(window.argFind)argFind(3);render();return}const o=at(x,y);
 if(g.sel&&g.mode==='move'&&g.mvs&&g.mvs.has(x+','+y)&&(!o||o===g.sel)){const u=g.sel;u.x=x;u.y=y;u.moved=1;g.mode=null;afterMove(u);render();return}
 if(g.sel&&g.mode==='atk'&&o&&o.foe&&inAtk(g.sel,o)){const u=g.sel,d=hit(o,u.atk,u);g.log=`${short(u.p.name)} โจมตี ${o.n} −${d}`;u.acted=1;u.moved=1;g.mode=null;g.sel=null;check();render();return}
 if(g.sel&&g.mode==='sk'){if(skill(g.sel,x,y)){g.sel.acted=1;g.sel.moved=1;g.sel.cd=g.sel.ro.cd+1;g.mode=null;g.sel=null;check()}render();return}
 if(o&&!o.foe&&!(o.acted)){g.sel=o;g.mode=o.moved?null:'move';g.mvs=o.moved?null:reach(o,o.mv);g.log=o.amb?'🚑 รถพยาบาล · เดินได้ 2 ช่อง':`${o.ro.ic} ${short(o.p.name)} · ${o.ro.n} · HP ${o.hp}/${o.mhp} · ATK ${o.atk}`;render();return}
 if(o&&o.foe){g.log=`${o.ic} ${o.n} · HP ${o.hp}/${o.mhp} · ATK ${o.atk} · ระยะ ${o.rg}${o.stun?' · 🚫 ถูกสั่งการ':''}`;render();return}
 g.sel=null;g.mode=null;render()}
function inAtk(u,e){return dist(u,e)===1}
function afterMove(u){const g=G,c=g.t[u.y][u.x];if(c==='O'&&!u.amb)g.obs.add(u.x+','+u.y);if(c==='F'&&!u.amb)return win();if(u.amb&&c==='X')return win();g.log=u.amb?'🚑 เดินแล้ว':`${short(u.p.name)} เดินแล้ว · เลือกแอ็กชัน`;check()}
function skill(u,x,y){const g=G,k=u.ro.k,o=at(x,y),d=Math.abs(u.x-x)+Math.abs(u.y-y);
 if(k==='tac'){if(o&&o.foe&&d<=3&&o.atk){o.stun=1;o.tgt=null;o.dest={x:o.x,y:o.y};g.log=`🧭 ${o.n} ถูกตัดแผน ไม่ขยับเทิร์นนี้`;return 1}}
 if(k==='tank'){if(x===u.x&&y===u.y){g.units.forEach(a=>{if(a.hp>0&&dist(a,u)<=1)a.sh=1});g.log='🛡️ ตั้งรับ! หมู่ข้างๆ รับดาเมจครึ่งเดียว';return 1}}
 if(k==='scout'){if(o&&o.foe&&d<=4){const dd=hit(o,Math.max(2,u.atk-2),u);g.log=`🎯 ซุ่มยิง ${o.n} −${dd}`;return 1}}
 if(k==='med'){if(o&&!o.foe&&d<=1){const h=Math.min(5,o.mhp-o.hp);o.hp+=h;pop(o.x,o.y,'+'+h);g.log=`⛑️ ฟื้น ${h} HP`;return 1}}
 if(k==='eng'){if(!o&&d===1&&g.t[y][x]==='.'){g.t[y][x]='C';g.log='🧱 วางกระสอบทราย';plan();return 1}}
 g.log='เลือกเป้าหมายไม่ได้ ลองใหม่';return 0}
function skTargets(u){const k=u.ro.k,s=new Set();for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=at(x,y),d=Math.abs(u.x-x)+Math.abs(u.y-y);
 if(k==='tac'&&o&&o.foe&&o.atk&&d<=3)s.add(x+','+y);if(k==='tank'&&d===0)s.add(x+','+y);if(k==='scout'&&o&&o.foe&&d<=4)s.add(x+','+y);if(k==='med'&&o&&!o.foe&&!o.amb&&d<=1)s.add(x+','+y);if(k==='eng'&&!o&&d===1&&G.t[y][x]==='.')s.add(x+','+y)}return s}
function act(a){const g=G,u=g.sel;if(!u)return;if(a==='atk'){g.mode=g.mode==='atk'?null:'atk'}else if(a==='sk'){g.mode=g.mode==='sk'?null:'sk';if(g.mode==='sk'&&u.ro.k==='tank'){skill(u,u.x,u.y);u.acted=1;u.moved=1;u.cd=u.ro.cd+1;g.mode=null;g.sel=null}}else if(a==='wait'){u.acted=1;u.moved=1;g.sel=null;g.mode=null}else if(a==='mv'){g.mode='move';g.mvs=reach(u,u.mv)}render()}
async function endTurn(){const g=G;if(g.busy||g.over)return;g.busy=1;g.sel=null;g.mode=null;render();const W8=ms=>new Promise(r=>setTimeout(r,document.body.classList.contains('perf')?ms/3:ms));
 for(const e of g.foes){if(!G||g.over)return;if(e.hp<=0||!e.atk||e.stun)continue;if(e.dest&&!at(e.dest.x,e.dest.y)){e.x=e.dest.x;e.y=e.dest.y}render();await W8(260);
  if(e.tgt){const u=at(e.tgt.x,e.tgt.y);const dd=Math.abs(e.x-e.tgt.x)+Math.abs(e.y-e.tgt.y);if(u&&!u.foe&&dd<=e.rg){const d=hit(u,e.atk,e);g.log=`${e.ic} ${e.n} โจมตี ${u.amb?'🚑':short(u.p.name)} −${d}`}else g.log=`${e.ic} ${e.n} พลาดเป้า!`;render();await W8(320)}}
 if(g.def.o==='boss'){g.spawnT++;const boss=g.foes.find(e=>e.boss&&e.hp>0);if(boss&&g.spawnT%3===0){const sp=[[0,0],[7,0],[3,0],[4,1]].find(([x,y])=>pass(x,y)&&!at(x,y));if(sp){g.foes.push(Object.assign({foe:1,k:'c',x:sp[0],y:sp[1]},EN.c,{mhp:EN.c.hp,hp:EN.c.hp}));g.log='🎖️ "กำลังเสริม เข้ามา!"'}}}
 if(g.def.o==='hold'&&g.units.some(u=>u.hp>0&&!u.amb&&g.t[u.y][u.x]==='Z'))g.hold++;
 g.units.forEach(u=>{u.moved=0;u.acted=0;u.sh=0;if(u.cd>0)u.cd--});g.turn++;g.busy=0;if(!check()){plan();render()}}
function check(){const g=G;if(g.over)return 1;const live=g.units.filter(u=>u.hp>0&&!u.amb);const amb=g.units.find(u=>u.amb);
 if(!live.length||(amb&&amb.hp<=0)){lose(amb&&amb.hp<=0?'รถพยาบาลถูกยึด':'หมู่ถูกกำจัดหมด');return 1}
 const o=g.def.o;if((o==='rout'&&g.foes.every(e=>e.hp<=0))||(o==='boss'&&g.foes.every(e=>!e.boss||e.hp<=0))||(o==='obs'&&g.obs.size>=g.def.need)||(o==='hold'&&g.hold>=g.def.turns)){win();return 1}
 if(g.turn>g.def.par+6){lose('หมดเวลาการฝึก');return 1}return 0}
function win(){const g=G;if(g.over)return;g.over=1;ld();let st=1;if(!g.downs)st++;if(g.turn<=g.def.par)st++;if(g.mi==='sk')meta.sk++;else meta.st[g.mi]=Math.max(meta.st[g.mi]||0,st);const [rk0]=rankBefore;sv();const [rk]=rank();
 modal(`<p style="margin:0;font-size:12px;color:#5c5745">ภารกิจสำเร็จ</p><h3 style="margin:6px 0">${'★'.repeat(st)}${'☆'.repeat(3-st)}</h3><p style="font-size:13.5px;margin:0 0 6px">✅ สำเร็จ ${!g.downs?'· ✅ ไม่มีใครออกจากสนาม':'· ❌ มีคนออกจากสนาม'} · ${g.turn<=g.def.par?'✅':'❌'} ภายใน ${g.def.par} เทิร์น</p>${rk!==rk0?`<p style="font-size:15px;font-weight:700;color:#3d4a2a">🎖️ เลื่อนยศเป็น ${rk}!</p>`:''}`,g.mi!=='sk'&&g.mi<11?'ภารกิจถัดไป':g.mi==='sk'?'ปะทะอีกรอบ':null)}
let rankBefore=['พลทหาร'];
function lose(why){const g=G;g.over=1;modal(`<p style="margin:0;font-size:12px;color:#5c5745">ภารกิจล้มเหลว</p><h3 style="margin:6px 0">${why}</h3><p style="font-size:12.5px;color:#5c5745">💡 ดูช่องขอบแดงก่อนจบเทิร์น ศัตรูจะโจมตีช่องนั้น ถ้าเดินหลบ มันจะพลาด</p>`,null)}
function modal(h,next){const g=G,o=document.getElementById('cm'),m=document.createElement('div');m.className='cm-modal';m.innerHTML=`<div class="cm-card" style="text-align:center">${h}${next?`<button class="cm-btn pri" id="cmN">${next}</button>`:''}<button class="cm-btn${next?'':' pri'}" id="cmA" style="text-align:center">เล่นอีกครั้ง</button><button class="cm-btn" id="cmM" style="text-align:center">เลือกภารกิจ</button></div>`;o.appendChild(m);
 const team=g.units.filter(u=>!u.amb).map(u=>u.p),mi=g.mi;const n=m.querySelector('#cmN');if(n)n.onclick=()=>{rankBefore=rank();mi==='sk'?start('sk',team):squad(mi+1)};m.querySelector('#cmA').onclick=()=>{rankBefore=rank();start(mi,team)};m.querySelector('#cmM').onclick=()=>title()}
/* render */
function render(){const g=G;if(!g)return;const o=document.getElementById('cm');if(!o)return;const u=g.sel;
 const danger=new Map();g.foes.forEach(e=>{if(e.hp>0&&e.tgt&&!e.stun){const k=e.tgt.x+','+e.tgt.y;danger.set(k,(danger.get(k)||0)+e.atk)}});
 const skT=u&&g.mode==='sk'?skTargets(u):null;
 let h='';for(let y=0;y<N;y++)for(let x=0;x<N;x++){const t=g.t[y][x],k=x+','+y,ob=at(x,y);let cls='cm-c t-'+t;
  if(u&&g.mode==='move'&&g.mvs&&g.mvs.has(k))cls+=' mv';if(u&&g.mode==='atk'&&ob&&ob.foe&&inAtk(u,ob))cls+=' at';if(skT&&skT.has(k))cls+=' at';if(danger.has(k))cls+=' dz';
  let in_='';if(t==='F')in_='🚩';else if(t==='O')in_=g.obs.has(k)?'✅':'🔭';else if(t==='X')in_='🏁';else if(t==='B')in_='🏢';else if(t==='H')in_='⛰️';
  if(ob&&!ob.foe){in_=ob.amb?`<span class="cm-e">🚑</span>`:`<div class="cm-u${g.sel===ob?' sel':''}${ob.acted?' done':''}"><img src="${esc(ob.p.img)}" alt=""></div><span class="cm-role">${ob.ro.ic}${ob.sh?'🛡️':''}</span>`;in_+=`<div class="cm-hp"><i style="width:${ob.hp/ob.mhp*100}%;background:#1D9E75"></i></div>`}
  else if(ob){in_=`<span class="cm-e">${ob.ic}</span>${ob.stun?'<span class="cm-role">🚫</span>':''}<div class="cm-hp"><i style="width:${ob.hp/ob.mhp*100}%;background:#D83A2E"></i></div>`}
  if(danger.has(k))in_+=`<span class="dmg">${danger.get(k)}</span>`;if(x===0&&y===7&&!ob&&penOn())in_+='<span style="font-size:13px;opacity:.55">✒️</span>';
  const p=pops.filter(q=>q.x===x&&q.y===y).map(q=>`<span class="cm-pop">${q.t}</span>`).join('');
  h+=`<div class="${cls}" data-x="${x}" data-y="${y}">${in_}${p}</div>`}
 pops.length=0;o.querySelector('#cmGrid').innerHTML=h;
 const ob=g.def.o,prog=ob==='obs'?` ${g.obs.size}/${g.def.need}`:ob==='hold'?` ${g.hold}/${g.def.turns}`:ob==='rout'?` เหลือ ${g.foes.filter(e=>e.hp>0).length}`:'';
 o.querySelector('#cmHud').innerHTML=`<span>เทิร์น <b>${g.turn}</b>/${g.def.par}</span><span>🎯 ${OBJ[ob]}${prog}</span>`;
 let bar=`<p class="cm-log">${esc(g.log||'')}</p>`;
 if(u&&!u.acted){bar+=`<div class="cm-acts">${!u.moved&&g.mode!=='move'?`<button data-a="mv">🚶 เดิน</button>`:''}${u.amb?'':`<button data-a="atk" class="${g.mode==='atk'?'on':''}" ${g.foes.some(e=>e.hp>0&&inAtk(u,e))?'':'disabled'}>⚔️ โจมตี</button><button data-a="sk" class="${g.mode==='sk'?'on':''}" ${u.cd>0?'disabled':''}>${u.ro.ic} ${u.ro.sk}${u.cd>0?` (${u.cd})`:''}</button>`}<button data-a="wait">⏹ รอ</button></div>`}
 bar+=`<div class="cm-acts" style="margin-top:6px"><button id="cmEnd" style="background:#3d4a2a;color:#f3efe0;border-color:#3d4a2a" ${g.busy?'disabled':''}>จบเทิร์น ▶</button></div>`;
 o.querySelector('#cmBar').innerHTML=bar;o.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a));const e=o.querySelector('#cmEnd');if(e)e.onclick=endTurn}
window.cmOpen=()=>{document.body.style.overflow='hidden';ld();rankBefore=rank();title()};
window.CM_DBG=()=>G;window.CM_API={tap,act,endTurn};
})();
