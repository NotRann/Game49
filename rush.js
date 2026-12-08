/* ===== 🏃 Ward Rush · เวรวุ่น 49 · time-management ward shifts ===== */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AC=0,MU=1,MI=2,SO=3,WO=4,SN=['Academic','Muscle','Military','Social','Workskill'];
const TASK={lab:{ic:'🧪',n:'เจาะแล็บ',st:WO,w:4},iv:{ic:'💧',n:'ให้น้ำเกลือ',st:MU,w:4},ord:{ic:'📝',n:'เขียนออร์เดอร์',st:WO,w:3},xr:{ic:'🩻',n:'พาไปเอกซเรย์',st:MU,w:5},con:{ic:'📞',n:'ปรึกษาสตาฟ',st:AC,w:5},dc:{ic:'🏠',n:'จำหน่ายกลับบ้าน',st:WO,w:5},cpr:{ic:'🫀',n:'CODE BLUE',st:MU,w:5}};
const WARDS={med:['🩺','อายุรกรรม','#378ADD'],sx:['🔪','ศัลยกรรม','#D85A30'],ped:['🧸','กุมารฯ','#D4537E'],ob:['🤰','สูติฯ','#9b6bd6'],er:['🚑','ER','#E24B4A'],night:['🌙','เวรดึก','#3c3489']};
/* ward, decay, admit gap(s), task mix, target discharges, title */
const SHIFTS=[
 ['med',.7,9,{lab:3,ord:3,iv:2,con:1},4,'วันแรกบนวอร์ด'],
 ['med',.9,8,{lab:3,ord:2,iv:2,con:2,xr:1},6,'ราวด์เช้าเร่งด่วน'],
 ['sx',.9,8,{iv:3,xr:3,ord:2,lab:1},6,'หลังผ่าตัด'],
 ['sx',1.1,7,{iv:3,xr:3,ord:2,con:1},7,'เคสเข้าห้องผ่าตัดซ้อน'],
 ['ped',1.3,8,{iv:3,lab:3,con:2},6,'น้องร้องทั้งวอร์ด'],
 ['ped',1.4,7,{iv:3,lab:3,con:2,ord:1},7,'ไข้เลือดออกระบาด'],
 ['ob',1.1,7,{lab:2,iv:2,con:3,ord:2},7,'ห้องคลอดเต็ม'],
 ['ob',1.3,6,{lab:2,iv:3,con:3,ord:2},8,'ครรภ์เสี่ยงสูง'],
 ['er',1.5,5,{lab:2,iv:2,xr:2,con:2,ord:2},9,'คืนวันศุกร์'],
 ['er',1.7,4.5,{lab:2,iv:3,xr:2,con:2,ord:2},10,'อุบัติเหตุหมู่']];
const SHIFT_T=150;
let meta;function ld(){try{meta=JSON.parse(localStorage.getItem('rushMeta')||'{}')}catch(e){meta={}}meta.st=meta.st||[];meta.best=meta.best||0;meta.sq=meta.sq||null}function sv(){try{localStorage.setItem('rushMeta',JSON.stringify(meta))}catch(e){}}
const POOL=()=>PEOPLE.filter(p=>!p.npc&&!p.kb&&p.s);
const short=n=>{const p=n.split(' ');return p[0]};
/* ---------- css + shell ---------- */
function css(){if(document.getElementById('wrCss'))return;const st=document.createElement('style');st.id='wrCss';st.textContent=`
#wr{position:fixed;inset:0;z-index:9999;background:#f4f6f8;color:#1d2430;font-family:inherit;display:flex;flex-direction:column;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:manipulation}
#wr .wr-top{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#fff;border-bottom:1px solid #dfe4ea}
#wr .wr-top b{font-size:15px}#wr .wr-x{margin-left:auto;border:1px solid #cfd6de;background:#fff;border-radius:10px;padding:6px 10px;font:inherit}
#wr .wr-body{flex:1;overflow:auto;padding:12px}
#wr .wr-btn{display:block;width:100%;text-align:left;padding:12px 14px;margin:0 0 8px;border-radius:14px;border:1px solid #cfd6de;background:#fff;color:inherit;font:inherit;font-size:14.5px}
#wr .wr-btn.pri{background:#1d2430;color:#fff;border-color:#1d2430;text-align:center;font-weight:600}
#wr .wr-btn:disabled{opacity:.45}
#wr .wr-hud{display:flex;gap:10px;align-items:center;padding:8px 12px;background:#fff;border-bottom:1px solid #dfe4ea;font-size:13px}
#wr .wr-clock{font-variant-numeric:tabular-nums;font-weight:700;font-size:16px}
#wr .wr-beds{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:10px;flex:1;align-content:start}
#wr .wr-bed{position:relative;min-height:112px;border-radius:14px;background:#fff;border:2px solid #dfe4ea;padding:8px;transition:border-color .15s,transform .1s}
#wr .wr-bed.tgt{border-color:#378ADD;transform:scale(1.02)}
#wr .wr-bed.empty{background:#eef1f4;border-style:dashed}
#wr .wr-bed.blue{animation:wrBlue .5s infinite alternate}
@keyframes wrBlue{from{border-color:#E24B4A;background:#fff}to{border-color:#E24B4A;background:#fde8e8}}
#wr .wr-bn{font-size:11px;color:#6b7684}#wr .wr-pt{font-size:13px;font-weight:600;margin:1px 0 4px}
#wr .wr-bar{height:7px;border-radius:4px;background:#e5e9ee;overflow:hidden}#wr .wr-bar i{display:block;height:100%;border-radius:4px}
#wr .wr-need{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:12.5px}
#wr .wr-need .ic{font-size:22px;line-height:1}
#wr .wr-prog{height:5px;border-radius:3px;background:#e5e9ee;margin-top:4px;overflow:hidden}#wr .wr-prog i{display:block;height:100%;background:#1D9E75}
#wr .wr-doc{position:absolute;right:6px;top:6px;width:30px;height:36px;border-radius:7px;object-fit:cover;object-position:50% 15%;border:2px solid #1D9E75}
#wr .wr-queue{position:absolute;right:8px;bottom:6px;font-size:13px;letter-spacing:1px;opacity:.65}
#wr .wr-staff{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:8px 10px 14px;background:#fff;border-top:1px solid #dfe4ea}
#wr .wr-st{position:relative;border-radius:12px;border:2px solid #dfe4ea;background:#fff;padding:4px;text-align:center;font-size:11px;touch-action:none}
#wr .wr-st.sel{border-color:#378ADD;background:#eaf3fd}
#wr .wr-st.rest{opacity:.5}
#wr .wr-st img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:8px;display:block;pointer-events:none}
#wr .wr-st .fat{height:5px;border-radius:3px;background:#e5e9ee;margin-top:3px;overflow:hidden}#wr .wr-st .fat i{display:block;height:100%}
#wr .wr-st .tag{position:absolute;top:2px;left:2px;background:rgba(255,255,255,.92);border-radius:6px;padding:0 4px;font-size:14px}
#wr .wr-coffee{position:absolute;top:2px;right:2px;border:none;background:#fff;border-radius:8px;font-size:15px;padding:1px 3px;box-shadow:0 1px 3px rgba(0,0,0,.2)}
#wr .wr-toast{position:absolute;left:50%;top:96px;transform:translateX(-50%);background:#1d2430;color:#fff;padding:7px 14px;border-radius:20px;font-size:13px;z-index:5;pointer-events:none;white-space:nowrap;transition:opacity .3s}
#wr .wr-modal{position:absolute;inset:0;background:rgba(20,26,34,.55);display:flex;align-items:center;justify-content:center;padding:18px;z-index:6}
#wr .wr-card{background:#fff;border-radius:18px;padding:16px;width:100%;max-width:360px}
#wr .wr-pick{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#wr .wr-pick button{padding:3px;border-radius:10px;border:2px solid #dfe4ea;background:#fff;font:inherit;font-size:10.5px;position:relative}
#wr .wr-pick button.on{border-color:#1D9E75;background:#e9f7f1}
#wr .wr-pick img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:7px;display:block}
#wr .wr-chip{display:inline-block;padding:2px 7px;border-radius:10px;background:#eef1f4;font-size:11.5px;margin:2px}
#wr .wr-float{position:absolute;font-weight:700;font-size:14px;pointer-events:none;animation:wrUp 1s forwards;z-index:4}
@keyframes wrUp{to{transform:translateY(-30px);opacity:0}}
body.perf #wr *{animation:none!important;transition:none!important}
`;document.head.appendChild(st)}
function shell(title,body){css();let o=document.getElementById('wr');if(!o){o=document.createElement('div');o.id='wr';document.body.appendChild(o)}o.innerHTML=`<div class="wr-top"><b>${title}</b><button class="wr-x" id="wrX">✕ ออก</button></div><div class="wr-body">${body}</div>`;o.querySelector('#wrX').onclick=close;return o}
function close(){stop();const o=document.getElementById('wr');if(o)o.remove();document.body.style.overflow=''}
/* ---------- menus ---------- */
function stars(n){return '★'.repeat(n)+'☆'.repeat(3-n)}
function title(){ld();const done=meta.st.filter(x=>x>0).length,night=meta.st[9]>0;
 const o=shell('🏃 เวรวุ่น 49 · Ward Rush',`<p style="margin:0 0 4px;font-size:13.5px;color:#4b5563">ลากหรือแตะเพื่อนแล้วแตะเตียง ให้ไปทำงานที่คนไข้ต้องการ ก่อนแถบอาการจะหมด · กะละ 2:30 นาที</p>
 <p style="margin:0 0 10px;font-size:12.5px;color:#6b7684">ผ่านแล้ว ${done}/10 กะ · ★ ${meta.st.reduce((a,b)=>a+(b||0),0)}/30</p>
 ${SHIFTS.map((s,i)=>{const w=WARDS[s[0]],lock=i>0&&!(meta.st[i-1]>0);return `<button class="wr-btn" data-s="${i}" ${lock?'disabled':''}><span style="color:${w[2]}">${w[0]} ${w[1]}</span> · กะ ${i+1}: ${esc(s[5])}<span style="float:right;color:#EF9F27">${lock?'🔒':stars(meta.st[i]||0)}</span></button>`}).join('')}
 <button class="wr-btn" data-s="night" ${night?'':'disabled'} style="background:#26215c;color:#fff;border-color:#26215c">🌙 เวรดึกไม่รู้จบ ${night?`· สถิติ ${meta.best} คะแนน`:'· 🔒 ผ่านกะ 10 ก่อน'}</button>
 <details style="font-size:12.5px;color:#4b5563;margin-top:6px"><summary>ค่าพลังทำอะไรบ้าง</summary><p style="margin:6px 0">🧪📝🏠 <b>Workskill</b> แล็บ ออร์เดอร์ จำหน่าย · 💧🩻🫀 <b>Muscle</b> น้ำเกลือ เอกซเรย์ CPR · 📞 <b>Academic</b> ปรึกษาสตาฟ ตอบคำถามอาจารย์ · 💬 <b>Social</b> คนไข้อาการทรุดช้าลงตอนอยู่ข้างเตียง · ☕ <b>Military</b> พักฟื้นเร็ว เหนื่อยช้า</p></details>`);
 o.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>squad(b.dataset.s==='night'?'night':+b.dataset.s))}
function squad(si){const pool=POOL();let sel=(meta.sq||[]).filter(n=>pool.some(p=>p.name===n));if(sel.length<4){const auto=pool.slice().sort((a,b)=>b.s.reduce((x,y)=>x+y,0)-a.s.reduce((x,y)=>x+y,0));for(const p of auto){if(sel.length>=4)break;if(!sel.includes(p.name))sel.push(p.name)}}let q='';
 const S=si==='night'?['night',2,4,{lab:2,iv:2,xr:2,con:2,ord:2},0,'เวรดึก']:SHIFTS[si],w=WARDS[S[0]];
 const need=Object.keys(S[3]).map(k=>TASK[k]).reduce((m,t)=>{m[t.st]=(m[t.st]||0)+1;return m},{});
 const draw=()=>{const L=pool.filter(p=>!q||p.name.includes(q));const o=shell(`${w[0]} ${w[1]} · ${esc(S[5])}`,`<p style="margin:0 0 6px;font-size:13px">เลือกทีม 4 คน (${sel.length}/4) · งานกะนี้เน้น: ${Object.keys(need).sort((a,b)=>need[b]-need[a]).map(k=>`<span class="wr-chip">${SN[k]}</span>`).join('')}</p>
  <div style="display:flex;gap:6px;margin-bottom:8px">${sel.map(n=>{const p=pool.find(x=>x.name===n);return `<div style="flex:1;font-size:10.5px;text-align:center"><img src="${esc(p.img)}" style="width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 15%;border-radius:8px"><br>${esc(short(n))}<br><span style="color:#6b7684">A${p.s[0]} M${p.s[1]} Mi${p.s[2]} S${p.s[3]} W${p.s[4]}</span></div>`}).join('')}</div>
  <button class="wr-btn pri" id="wrGo" ${sel.length===4?'':'disabled'}>เริ่มกะ</button>
  <input id="wrQ" placeholder="🔍 ค้นหาชื่อ" value="${esc(q)}" style="width:100%;box-sizing:border-box;padding:9px 12px;border-radius:10px;border:1px solid #cfd6de;font:inherit;margin-bottom:8px">
  <div class="wr-pick">${L.map(p=>`<button data-p="${esc(p.name)}" class="${sel.includes(p.name)?'on':''}"><img src="${esc(p.img)}" loading="lazy" alt="">${esc(short(p.name))}<br><span style="color:#6b7684">${p.s.join('·')}</span></button>`).join('')}</div>`);
  const i=o.querySelector('#wrQ');i.oninput=()=>{q=i.value.trim();draw();const j=document.getElementById('wrQ');j.focus();j.setSelectionRange(q.length,q.length)};
  o.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const n=b.dataset.p;if(sel.includes(n))sel=sel.filter(x=>x!==n);else if(sel.length<4)sel.push(n);draw()});
  o.querySelector('#wrGo').onclick=()=>{meta.sq=sel;sv();start(si,S,sel.map(n=>pool.find(p=>p.name===n)))}};draw()}
/* ---------- game ---------- */
let G=null,raf=0;
function stop(){cancelAnimationFrame(raf);G=null}
const NAMES=['ป้าสมศรี','ลุงบุญมี','น้องต้นกล้า','พี่มะลิ','ยายจันทร์','น้าเฉลิม','คุณแก้ว','ตาเปลี่ยน','น้องพลอย','พี่ภูมิ','ป้าลำดวน','ลุงทองดี','น้องข้าวหอม','พี่นัท','ยายผิน','น้าชาติ'];
function wpick(mix){const ks=Object.keys(mix),tot=ks.reduce((a,k)=>a+mix[k],0);let r=Math.random()*tot;for(const k of ks){r-=mix[k];if(r<=0)return k}return ks[0]}
function admit(b){const g=G;const n=2+Math.floor(Math.random()*(g.night?2+Math.min(2,g.t/120):2));const ghost=g.night&&g.t>45&&!g.ghost&&Math.random()<.3;if(ghost)g.ghost=1;b.p={ghost:ghost?1:0,nm:ghost?'ไม่มีชื่อ':NAMES[Math.floor(Math.random()*NAMES.length)],stab:85+Math.random()*15,q:[...Array(n)].map(()=>wpick(g.S[3])).concat('dc'),prog:0,blue:0};b.next=0}
function start(si,S,team){stop();document.body.style.overflow='hidden';const night=si==='night';
 G={si,S,night,t:0,T:night?Infinity:SHIFT_T,dc:0,tasks:0,crash:0,score:0,sel:-1,ev:22+Math.random()*8,paused:false,last:performance.now(),
  beds:[...Array(6)].map((_,i)=>({i,p:null,next:i<3?0:2+i*2.5})),
  staff:team.map(p=>({p,bed:-1,fat:0,rest:0}))};
 const w=WARDS[S[0]];css();let o=document.getElementById('wr');if(!o){o=document.createElement('div');o.id='wr';document.body.appendChild(o)}
 o.innerHTML=`<div class="wr-top"><b style="color:${w[2]}">${w[0]} ${w[1]}</b><span style="font-size:12.5px;color:#6b7684">${esc(S[5])}</span><button class="wr-x" id="wrP">⏸</button></div>
 <div class="wr-hud"><span class="wr-clock" id="wrT"></span><span>🏠 <b id="wrDc">0</b>${night?'':'/'+S[4]}</span><span>🚨 <b id="wrCr">0</b>${night?'/3':''}</span><span style="margin-left:auto">⭐ <b id="wrSc">0</b></span></div>
 <div class="wr-beds" id="wrBeds">${G.beds.map(b=>`<div class="wr-bed" data-bed="${b.i}"></div>`).join('')}</div>
 <div class="wr-staff" id="wrStaff">${G.staff.map((s,i)=>`<div class="wr-st" data-s="${i}"><span class="tag" id="wrTg${i}"></span><button class="wr-coffee" data-cf="${i}" aria-label="พัก">☕</button><img src="${esc(s.p.img)}" alt=""><div style="margin-top:2px">${esc(short(s.p.name))}</div><div class="fat"><i id="wrF${i}"></i></div></div>`).join('')}</div>`;
 o.querySelector('#wrP').onclick=pause;bind(o);G.last=performance.now();loop()}
function bind(o){let drag=null;
 o.querySelectorAll('[data-cf]').forEach(b=>b.onpointerdown=e=>{e.stopPropagation();const s=G.staff[+b.dataset.cf];if(s.rest>0)return;s.rest=Math.max(2.5,6-s.p.s[MI]*.7);s.bed=-1;toast(`☕ ${short(s.p.name)} พักแป๊บ`)});
 o.querySelectorAll('.wr-st').forEach(el=>{el.onpointerdown=e=>{if(e.target.closest('[data-cf]'))return;const i=+el.dataset.s;drag={i,x:e.clientX,y:e.clientY,moved:false};try{el.setPointerCapture(e.pointerId)}catch(_){}};
  el.onpointermove=e=>{if(!drag)return;if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)>12)drag.moved=true;if(drag.moved){const t=document.elementFromPoint(e.clientX,e.clientY);o.querySelectorAll('.wr-bed').forEach(b=>b.classList.toggle('tgt',!!t&&t.closest('.wr-bed')===b))}};
  el.onpointerup=e=>{if(!drag)return;const d=drag;drag=null;o.querySelectorAll('.wr-bed.tgt').forEach(b=>b.classList.remove('tgt'));if(d.moved){const t=document.elementFromPoint(e.clientX,e.clientY),b=t&&t.closest('.wr-bed');if(b)assign(d.i,+b.dataset.bed)}else{G.sel=G.sel===d.i?-1:d.i}}});
 o.querySelector('#wrBeds').onclick=e=>{const b=e.target.closest('.wr-bed');if(!b||G.sel<0)return;assign(G.sel,+b.dataset.bed);G.sel=-1}}
function assign(si,bi){const s=G.staff[si],b=G.beds[bi];if(!G||s.rest>0)return;if(!b.p){toast('เตียงว่าง');return}s.bed=bi;G.sel=-1;beep(620)}
function toast(t){const o=document.getElementById('wr');if(!o)return;let e=o.querySelector('.wr-toast');if(!e){e=document.createElement('div');e.className='wr-toast';o.appendChild(e)}e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,1600)}
function float(bi,t,c){const el=document.querySelector(`#wr [data-bed="${bi}"]`);if(!el)return;const f=document.createElement('div');f.className='wr-float';f.textContent=t;f.style.color=c;f.style.left='40%';f.style.top='30%';el.appendChild(f);setTimeout(()=>f.remove(),1000)}
let actx;function beep(f,d=.06){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f;g.gain.value=.03;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+d)}catch(e){}}
function loop(){if(!G)return;const now=performance.now();let dt=Math.min(.1,(now-G.last)/1000);G.last=now;if(!G.paused&&!G.modal){const k=window.WR_SPEED||1;for(let i=0;i<k&&G&&!G.over&&!G.modal;i++)tick(dt)}render();if(G&&!G.over)raf=requestAnimationFrame(loop)}
function tick(dt){const g=G;g.t+=dt;const ramp=g.night?1+g.t/150:1,decay=g.S[1]*ramp*1.8;
 g.beds.forEach(b=>{if(!b.p){b.next-=dt;if(b.next<=0)admit(b);return}const p=b.p,need=p.q[0],at=g.staff.filter(s=>s.bed===b.i&&s.rest<=0);
  const soc=at.reduce((m,s)=>Math.max(m,s.p.s[SO]),0);let d=need==='cpr'?4.5:need==='dc'?.2:decay;d*=1-soc*.09;p.stab-=d*dt;
  if(at.length){const T=TASK[need];let sp=0;at.forEach(s=>{const f=s.fat>=100?.4:1;sp+=(.3+.14*s.p.s[T.st])*f;s.fat=Math.min(100,s.fat+dt*(4.2-s.p.s[MI]*.35))});if(at.length>1)sp*=need==='cpr'?1.15:.8;p.prog+=sp*dt/(T.w*1.9);
   if(p.prog>=1){p.prog=0;p.q.shift();g.tasks++;g.score+=10;if(need==='cpr'){p.stab=55;p.blue=0;g.score+=40;float(b.i,'ROSC! +50','#1D9E75');toast('🫀 กู้ชีพสำเร็จ!')}else{p.stab=Math.min(100,p.stab+14);float(b.i,'+'+TASK[need].ic,'#1D9E75')}beep(880);
    if(need==='dc'){if(p.ghost&&window.argFind)argFind(2);g.dc++;g.score+=100+Math.round(p.stab);float(b.i,'🏠 +'+(100+Math.round(p.stab)),'#378ADD');g.staff.forEach(s=>{if(s.bed===b.i)s.bed=-1});b.p=null;b.next=g.S[2]*(g.night?Math.max(.45,1-g.t/400):1)*(.7+Math.random()*.6);return}}}
  if(p.stab<=0){g.crash++;g.score=Math.max(0,g.score-150);toast(`🚨 ${p.nm} ทรุดหนัก ย้าย ICU`);beep(180,.25);g.staff.forEach(s=>{if(s.bed===b.i)s.bed=-1});b.p=null;b.next=g.S[2]*1.2}});
 g.staff.forEach(s=>{if(s.rest>0){s.rest-=dt;s.fat=Math.max(0,s.fat-dt*35);if(s.rest<=0){s.rest=0;s.fat=0}}else if(s.bed<0)s.fat=Math.max(0,s.fat-dt*3)});
 g.ev-=dt;if(g.ev<=0){g.ev=(g.night?16:22)+Math.random()*10;event()}
 if(g.t>=g.T||(g.night&&g.crash>=3))end()}
function event(){const g=G,r=Math.random(),occ=g.beds.filter(b=>b.p&&b.p.q[0]!=='cpr'&&b.p.q[0]!=='dc');
 if(r<.38&&occ.length){const b=occ[Math.floor(Math.random()*occ.length)];b.p.q.unshift('cpr');b.p.prog=0;b.p.stab=Math.min(b.p.stab,40);b.p.blue=1;toast(`🫀 CODE BLUE เตียง ${b.i+1}!`);beep(300,.3);return}
 if(r<.72){g.modal=1;const o=document.getElementById('wr'),m=document.createElement('div');m.className='wr-modal';const Q=['"น้องคนไหนรู้บ้าง ทำไมคนไข้เตียง 3 ถึงเหนื่อย?"','"ใครอ่าน guideline ล่าสุดมาแล้ว?"','"เคสนี้ differential อะไรบ้าง ใครตอบ?"','"ยาตัวนี้ปรับขนาดยังไงในไตวาย?"'];
  m.innerHTML=`<div class="wr-card"><b>👨‍🏫 อาจารย์ถามกลางราวด์</b><p style="font-size:13.5px;margin:6px 0 10px">${Q[Math.floor(Math.random()*Q.length)]}</p><p style="font-size:12px;color:#6b7684;margin:0 0 8px">ส่งใครตอบ? (Academic สูง โอกาสรอดสูง · เวลาหยุดระหว่างนี้)</p><div class="wr-pick">${g.staff.map((s,i)=>`<button data-a="${i}"><img src="${esc(s.p.img)}" alt="">${esc(short(s.p.name))}<br>A${s.p.s[AC]}</button>`).join('')}</div><button class="wr-btn" data-a="-1" style="margin-top:8px;text-align:center">ทำเป็นยุ่ง 🙈</button></div>`;o.appendChild(m);
  m.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.a;m.remove();g.modal=0;g.last=performance.now();if(i<0){g.beds.forEach(b=>{if(b.p)b.p.stab-=6});toast('อาจารย์มองแรง… ทั้งวอร์ดเครียด −6');return}
   const s=g.staff[i],ok=Math.random()<.18+.16*s.p.s[AC];if(ok){g.score+=60;g.staff.forEach(x=>x.fat=Math.max(0,x.fat-15));toast(`✅ ${short(s.p.name)} ตอบได้! +60 ทีมมีกำลังใจ`);beep(990)}else{s.fat=Math.min(100,s.fat+35);toast(`😵 ${short(s.p.name)} โดนจี้จนเหนื่อย`);beep(200)}});return}
 g.staff.forEach(s=>s.fat=Math.max(0,s.fat-40));g.score+=20;toast(['🍱 ญาติเตียง 2 เอาข้าวมาเลี้ยง! ทีมหายเหนื่อย','🧋 รุ่นพี่ซื้อชานมมาฝาก! ทีมหายเหนื่อย','🍌 ป้าคนไข้แบ่งกล้วยให้ ทีมหายเหนื่อย'][Math.floor(Math.random()*3)])}
function render(){const g=G;if(!g)return;const o=document.getElementById('wr');if(!o)return;const $=id=>o.querySelector('#'+id);
 if(g.night){const m=Math.floor(g.t/60),s=Math.floor(g.t%60);$('wrT').textContent=`🌙 ${m}:${String(s).padStart(2,'0')}`}else{const r=Math.max(0,g.T-g.t),m=Math.floor(r/60),s=Math.floor(r%60);$('wrT').textContent=`⏱ ${m}:${String(s).padStart(2,'0')}`;$('wrT').style.color=r<20?'#E24B4A':''}
 $('wrDc').textContent=g.dc;$('wrCr').textContent=g.crash;$('wrSc').textContent=g.score;
 g.beds.forEach(b=>{const el=o.querySelector(`[data-bed="${b.i}"]`);const fl=el.querySelector('.wr-float');
  let h;if(!b.p){el.className='wr-bed empty';h=`<div class="wr-bn">เตียง ${b.i+1}</div><div style="font-size:12.5px;color:#6b7684;margin-top:18px;text-align:center">${b.next<3?'🚶 รับคนไข้ใหม่…':'เตียงว่าง'}</div>`}
  else{const p=b.p,T=TASK[p.q[0]],at=g.staff.filter(s=>s.bed===b.i&&s.rest<=0),c=p.stab>60?'#1D9E75':p.stab>30?'#EF9F27':'#E24B4A';el.className='wr-bed'+(p.q[0]==='cpr'?' blue':'')+(g.sel>=0?' tgt':'');
   h=`<div class="wr-bn">เตียง ${b.i+1}</div><div class="wr-pt">${esc(p.nm)}</div><div class="wr-bar"><i style="width:${Math.max(0,p.stab)}%;background:${c}"></i></div><div class="wr-need"><span class="ic">${T.ic}</span><span>${T.n}<br><span style="color:#6b7684;font-size:11px">${SN[T.st]}</span></span></div>${at.length?`<div class="wr-prog"><i style="width:${p.prog*100}%"></i></div>`:''}${at.map((s,k)=>`<img class="wr-doc" style="right:${6+k*24}px" src="${esc(s.p.img)}" alt="">`).join('')}<div class="wr-queue">${p.q.slice(1).map(k=>TASK[k].ic).join('')}</div>`}
  if(el._h!==h){el.innerHTML=h;el._h=h;if(fl)el.appendChild(fl)}});
 g.staff.forEach((s,i)=>{const el=o.querySelector(`[data-s="${i}"]`);el.classList.toggle('sel',g.sel===i);el.classList.toggle('rest',s.rest>0);const f=o.querySelector('#wrF'+i);f.style.width=s.fat+'%';f.style.background=s.fat>=100?'#E24B4A':s.fat>60?'#EF9F27':'#1D9E75';
  o.querySelector('#wrTg'+i).textContent=s.rest>0?'☕':s.bed>=0?String(s.bed+1):s.fat>=100?'😵':''})}
function pause(){const g=G;if(!g)return;g.paused=true;const o=document.getElementById('wr'),m=document.createElement('div');m.className='wr-modal';m.innerHTML=`<div class="wr-card"><b>⏸ พักเกม</b><button class="wr-btn pri" id="wrR" style="margin-top:10px">เล่นต่อ</button><button class="wr-btn" id="wrQ2" style="text-align:center">ออกจากกะ</button></div>`;o.appendChild(m);
 m.querySelector('#wrR').onclick=()=>{m.remove();g.paused=false;g.last=performance.now()};m.querySelector('#wrQ2').onclick=()=>{stop();title()}}
function end(){const g=G;g.over=1;cancelAnimationFrame(raf);ld();let st=0,msg='';
 if(g.night){const nb=g.score>meta.best;if(nb)meta.best=g.score;sv();msg=`รอดเวรดึก ${Math.floor(g.t/60)} นาที ${Math.floor(g.t%60)} วินาที${nb?' · 🏆 สถิติใหม่!':''}`}
 else{const tg=g.S[4];if(g.dc>=tg&&g.crash<=2)st=1;if(g.dc>=tg+2&&g.crash<=1)st=2;if(g.dc>=tg+4&&g.crash===0)st=3;meta.st[g.si]=Math.max(meta.st[g.si]||0,st);sv();msg=st?`ผ่านกะ! ${stars(st)}`:`ยังไม่ผ่าน · ต้องจำหน่าย ${tg} คน และทรุดไม่เกิน 2`}
 const tips=['ลากคนที่ Workskill สูงไปเตียงที่รอแล็บหรือจำหน่าย','ส่ง 2 คนช่วย CODE BLUE จะเร็วขึ้น','คน Social สูงยืนข้างเตียงที่อาการแย่ แถบจะลดช้าลง','กด ☕ ก่อนแถบเหนื่อยเต็ม คนที่หมดแรงจะทำงานช้าลงมาก','เตียงที่เหลือ 🏠 คืองานที่ได้คะแนนเยอะที่สุด'];
 const o=document.getElementById('wr'),m=document.createElement('div');m.className='wr-modal';m.innerHTML=`<div class="wr-card" style="text-align:center"><p style="margin:0;font-size:12px;color:#6b7684">${g.night?'🌙 จบเวรดึก':'⏰ หมดกะ'}</p><h3 style="margin:6px 0">${msg}</h3><p style="font-size:14px">🏠 จำหน่าย ${g.dc} · ✅ งาน ${g.tasks} · 🚨 ทรุด ${g.crash}<br>⭐ ${g.score} คะแนน</p><p style="font-size:12px;color:#6b7684">💡 ${tips[Math.floor(Math.random()*tips.length)]}</p>
 ${!g.night&&st&&g.si<9?`<button class="wr-btn pri" id="wrN">กะถัดไป</button>`:''}<button class="wr-btn${!g.night&&st&&g.si<9?'':' pri'}" id="wrA" style="text-align:center">เล่นอีกครั้ง</button><button class="wr-btn" id="wrM" style="text-align:center">เลือกกะ</button></div>`;o.appendChild(m);
 const si=g.si,team=g.staff.map(s=>s.p);const n=m.querySelector('#wrN');if(n)n.onclick=()=>squad(si+1);m.querySelector('#wrA').onclick=()=>start(si,si==='night'?g.S:SHIFTS[si],team);m.querySelector('#wrM').onclick=()=>{stop();title()}}
window.wrOpen=()=>{document.body.style.overflow='hidden';title()};
window.WR_DBG=()=>G;
})();
