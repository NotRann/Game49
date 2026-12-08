/* ===== 🟩 49-dle · guess today's classmate (Classic + Zoom) ===== */
(function(){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SN=['Academic','Muscle','Military','Social','Workskill'],SH=['ACA','MUS','MIL','SOC','WRK'];
const MAX=6,START=Date.UTC(2026,11,2);
const POOL=()=>PEOPLE.filter(p=>p.s&&p.img&&!p.npc&&!p.kb).slice().sort((a,b)=>a.name.localeCompare(b.name,'th'));
function dayKey(d=new Date()){const t=new Date(d.getTime()+7*3600e3);return t.toISOString().slice(0,10)}
function dayNum(k){return Math.floor((Date.parse(k+'T00:00:00Z')-START)/864e5)}
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function order(salt){const P=POOL(),r=rng(4949+salt*7919);const a=P.map((p,i)=>[r(),p]);a.sort((x,y)=>x[0]-y[0]);return a.map(x=>x[1])}
function answer(mode,k){const o=order(mode==='zoom'?2:1),n=dayNum(k);return o[((n%o.length)+o.length)%o.length]}
function ld(){try{return JSON.parse(localStorage.getItem('dle')||'{}')}catch(e){return {}}}
function sv(D){try{localStorage.setItem('dle',JSON.stringify(D))}catch(e){}}
function state(D,k,mode){D.days=D.days||{};D.days[k]=D.days[k]||{};D.days[k][mode]=D.days[k][mode]||{g:[],done:0,win:0};return D.days[k][mode]}
function bumpStreak(D,mode,win,k){D.st=D.st||{};const S=D.st[mode]=D.st[mode]||{cur:0,best:0,last:'',wins:0,played:0};S.played++;if(win){S.wins++;const y=dayKey(new Date(Date.parse(k+'T12:00:00Z')-864e5-7*3600e3));S.cur=S.last===y?S.cur+1:1;S.best=Math.max(S.best,S.cur);S.last=k}else{S.cur=0}}
/* clue data, filled from the "49-dle · ข้อมูลเพื่อน" sheet: name → {aff,sex,reg,h,m} */
const INFO=window.DLE_INFO||{};
const COLS=['ชื่อ','กลุ่ม','สังกัด','เพศ','ภาค','สูง','เกิด'];
const MON=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const NEAR={'กทม.':['กลาง'],'กลาง':['กทม.','เหนือ','อีสาน','ตะวันออก','ตะวันตก'],'เหนือ':['กลาง','อีสาน','ตะวันตก'],'อีสาน':['กลาง','เหนือ','ตะวันออก'],'ตะวันออก':['กลาง','อีสาน','กทม.'],'ตะวันตก':['กลาง','เหนือ','ใต้'],'ใต้':['ตะวันตก']};
function first(n){const c=[...n.replace(/^นาย/,'')].find(ch=>/[ก-ฮ]/.test(ch));return c||n[0]}
function cmpTile(g,a,txt,near,dirFn){if(g==null||a==null||g===''||a==='')return {col:'u',txt:g==null||g===''?'?':txt};if(g===a)return {col:'g',txt};const d=dirFn?dirFn(g,a):0;return {col:near?'y':'r',txt:txt+(d>0?' ⬆️':d<0?' ⬇️':'')}}
function rowTiles(gp,ap){const G=INFO[gp.name]||{},A=INFO[ap.name]||{};const fg=first(gp.name),fa=first(ap.name);
 const t=[cmpTile(fg,fa,fg,false,(g,a)=>a.localeCompare(g,'th')),cmpTile(gp.cat,ap.cat,'กลุ่ม '+(gp.cat||'-')),cmpTile(G.aff,A.aff,G.aff),cmpTile(G.sex,A.sex,G.sex),cmpTile(G.reg,A.reg,G.reg,(NEAR[G.reg]||[]).includes(A.reg))];
 if(G.h&&A.h){const d=A.h-G.h,ad=Math.abs(d);t.push({col:ad<=2?'g':ad<=5?'y':'r',txt:G.h+(ad<=2?'':d>0?' ⬆️':' ⬇️')})}else t.push({col:'u',txt:G.h||'?'});
 if(G.m&&A.m){const gi=MON.indexOf(G.m),ai=MON.indexOf(A.m),d=ai-gi,ad=Math.min(Math.abs(d),12-Math.abs(d));t.push({col:d===0?'g':ad<=1?'y':'r',txt:G.m+(d===0?'':d>0?' ⬆️':' ⬇️')})}else t.push({col:'u',txt:G.m||'?'});
 return t}
const EM={g:'🟩',y:'🟨',r:'🟥',u:'⬜'};
/* ---------- css + shell ---------- */
function css(){if(document.getElementById('dlCss'))return;const st=document.createElement('style');st.id='dlCss';st.textContent=`
#dl{position:fixed;inset:0;z-index:9999;background:#10161a;color:#eef3f1;display:flex;flex-direction:column;font-family:inherit}
#dl .dl-top{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #22303a}
#dl .dl-top b{font-size:16px}#dl .dl-x{margin-left:auto;border:1px solid #2e3e48;background:transparent;color:#eef3f1;border-radius:10px;padding:6px 10px;font:inherit}
#dl .dl-tabs{display:flex;gap:6px;padding:8px 12px}#dl .dl-tabs button{flex:1;padding:9px;border-radius:10px;border:1px solid #2e3e48;background:#16202a;color:#cfd8dc;font:inherit;font-size:14px}
#dl .dl-tabs button.on{background:#1D9E75;border-color:#1D9E75;color:#fff;font-weight:600}
#dl .dl-body{flex:1;overflow:auto;padding:4px 12px 16px}
#dl .dl-in{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid #2e3e48;background:#0c1216;color:#eef3f1;font:inherit;font-size:15px}
#dl .dl-sug{display:flex;flex-direction:column;gap:4px;margin:6px 0}
#dl .dl-sug button{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;border:1px solid #22303a;background:#16202a;color:#eef3f1;font:inherit;font-size:14px;text-align:left}
#dl .dl-sug img,#dl .dl-row img{width:30px;height:36px;object-fit:cover;object-position:50% 15%;border-radius:6px;flex:none}
#dl .dl-head,#dl .dl-row{display:grid;grid-template-columns:34px repeat(7,1fr);gap:3px;margin-bottom:3px}
#dl .dl-head span{font-size:9.5px;color:#8fa3ad;text-align:center}
#dl .dl-row .t{border-radius:7px;font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center;text-align:center;min-height:36px;padding:0 1px;line-height:1.1}
#dl .t.g{background:#1D9E75}#dl .t.y{background:#c99a1e}#dl .t.r{background:#a8392f}#dl .t.u{background:#2e3e48;color:#8fa3ad}
#dl .dl-row .t{animation:dlFlip .4s both}@keyframes dlFlip{from{transform:rotateX(90deg)}to{transform:none}}
body.perf #dl .t{animation:none}
#dl .dl-card{background:#16202a;border:1px solid #22303a;border-radius:14px;padding:12px;margin:8px 0;text-align:center}
#dl .dl-btn{display:block;width:100%;padding:11px;margin:6px 0 0;border-radius:12px;border:1px solid #2e3e48;background:#16202a;color:#eef3f1;font:inherit;font-size:14px}
#dl .dl-btn.pri{background:#1D9E75;border-color:#1D9E75;color:#fff;font-weight:600}
#dl .dl-zoom{width:min(78vw,300px);aspect-ratio:1;margin:6px auto 10px;border-radius:16px;background-repeat:no-repeat;border:2px solid #2e3e48;transition:background-size .6s,background-position .6s}
#dl .dl-guess{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;background:#a8392f;margin-bottom:4px;font-size:14px}
#dl .dl-guess.ok{background:#1D9E75}
#dl .dl-meta{font-size:12px;color:#8fa3ad;text-align:center;margin:4px 0 8px}
`;document.head.appendChild(st)}
let mode='classic',q='';
function open(m){css();if(m)mode=m;let o=document.getElementById('dl');if(!o){o=document.createElement('div');o.id='dl';document.body.appendChild(o);document.body.style.overflow='hidden'}render()}
function close(){const o=document.getElementById('dl');if(o)o.remove();document.body.style.overflow=''}
function render(){const o=document.getElementById('dl');if(!o)return;const k=dayKey(),D=ld(),S=state(D,k,mode),ans=answer(mode,k),P=POOL(),num=dayNum(k)+1;
 const st=(D.st&&D.st[mode])||{cur:0,best:0,wins:0,played:0};
 let h=`<div class="dl-top"><b>🟩 49-dle</b><span style="font-size:12px;color:#8fa3ad">#${num}</span><button class="dl-x" id="dlX">✕</button></div>
 <div class="dl-tabs"><button data-m="classic" class="${mode==='classic'?'on':''}">🧩 Classic</button><button data-m="zoom" class="${mode==='zoom'?'on':''}">📸 Zoom</button></div><div class="dl-body">`;
 h+=`<p class="dl-meta">${mode==='classic'?'ทายเพื่อนประจำวันนี้ · 🟩 ตรง · 🟨 ใกล้ (ภาคติดกัน · สูงห่าง ≤ 5 ซม. · เกิดห่าง 1 เดือน) · 🟥 ไม่ใช่ · ⬆️⬇️ คำตอบมาทีหลัง/สูงกว่า · ⬜ ยังไม่มีข้อมูล':'ทายจากรูปที่ซูมเข้า (ป้ายชื่อถูกเบลอไว้) ทายผิดหนึ่งครั้ง รูปจะซูมออกหนึ่งขั้น'} · ${S.g.length}/${MAX} · 🔥 ${st.cur}</p>`;
 if(mode==='zoom'){const r=rng(dayNum(k)*31+7),fx=15+r()*70,fy=12+r()*45;const steps=[900,620,430,300,200,140,100];const z=S.done?100:steps[Math.min(S.g.length,steps.length-1)];h+=`<div class="dl-zoom" style="background-image:url('${esc(ans.img.replace('img/','img/c/'))}');background-size:${z}%;background-position:${S.done?'50% 20%':fx+'% '+fy+'%'}"></div>`}
 if(!S.done){h+=`<input class="dl-in" id="dlQ" placeholder="🔍 พิมพ์ชื่อเพื่อน" value="${esc(q)}" autocomplete="off"><div class="dl-sug">${q?P.filter(p=>!S.g.includes(p.name)&&p.name.includes(q)).slice(0,6).map(p=>`<button data-g="${esc(p.name)}"><img src="${esc(p.img)}" alt="">${esc(p.name)}</button>`).join(''):''}</div>`}
 if(mode==='classic'&&S.g.length){h+=`<div class="dl-head"><span></span>${COLS.map(x=>`<span>${x}</span>`).join('')}</div>`;h+=S.g.slice().reverse().map(n=>{const gp=P.find(p=>p.name===n);if(!gp)return'';const t=rowTiles(gp,ans);return `<div class="dl-row"><img src="${esc(gp.img)}" alt="${esc(n)}" title="${esc(n)}">${t.map((x,i)=>`<div class="t ${x.col}" style="animation-delay:${i*.07}s">${x.txt}</div>`).join('')}</div>`}).join('')}
 if(mode==='zoom'&&S.g.length){h+=S.g.slice().reverse().map(n=>{const gp=P.find(p=>p.name===n);return `<div class="dl-guess ${n===ans.name?'ok':''}"><img src="${esc(gp?gp.img:'')}" style="width:26px;height:32px;object-fit:cover;object-position:50% 15%;border-radius:5px" alt="">${esc(n)} ${n===ans.name?'✓':'✗'}</div>`}).join('')}
 if(S.done){h+=`<div class="dl-card"><p style="margin:0;font-size:12px;color:#8fa3ad">${S.win?'ถูกต้อง!':'วันนี้ยังไม่ใช่'}</p><img src="${esc(ans.img)}" style="width:96px;height:120px;object-fit:cover;object-position:50% 15%;border-radius:12px;margin:8px auto;display:block" alt=""><b style="font-size:16px">${esc(ans.name)}</b><p style="font-size:12.5px;color:#cfd8dc;margin:6px 0">${S.win?`ทาย ${S.g.length}/${MAX} ครั้ง`:'ทายครบ 6 ครั้งแล้ว'} · 🔥 ${st.cur} · สูงสุด ${st.best} · ชนะ ${st.wins}/${st.played}</p><button class="dl-btn pri" id="dlS">📋 คัดลอกผลไปแชร์</button><button class="dl-btn" id="dlO">${mode==='classic'?'📸 ไปเล่น Zoom':'🧩 ไปเล่น Classic'}</button><p style="font-size:11.5px;color:#8fa3ad;margin:8px 0 0">โจทย์ใหม่ทุกวัน 00:00</p></div>`}
 const yk=dayKey(new Date(Date.now()-864e5));if(dayNum(yk)>=0){const ya=answer(mode,yk);h+=`<p class="dl-meta">เมื่อวาน: ${esc(ya.name)}</p>`}
 h+=`</div>`;o.innerHTML=h;
 o.querySelector('#dlX').onclick=close;o.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;q='';render()});
 const i=o.querySelector('#dlQ');if(i){i.oninput=()=>{q=i.value.trim();render();const j=document.getElementById('dlQ');if(j){j.focus();j.setSelectionRange(q.length,q.length)}};i.onkeydown=e=>{if(e.key==='Enter'){const f=o.querySelector('[data-g]');if(f)f.click()}}}
 o.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>guess(b.dataset.g));
 const s=o.querySelector('#dlS');if(s)s.onclick=()=>share(S,ans,num);const ob=o.querySelector('#dlO');if(ob)ob.onclick=()=>{mode=mode==='classic'?'zoom':'classic';render()}}
function guess(n){const k=dayKey(),D=ld(),S=state(D,k,mode),ans=answer(mode,k);if(S.done||S.g.includes(n))return;S.g.push(n);q='';if(n===ans.name){S.done=1;S.win=1;bumpStreak(D,mode,1,k)}else if(S.g.length>=MAX){S.done=1;S.win=0;bumpStreak(D,mode,0,k)}sv(D);render()}
function share(S,ans,num){const P=POOL();let t=`🟩 49-dle #${num} · ${mode==='classic'?'Classic':'Zoom'} ${S.win?S.g.length:'X'}/${MAX}\n`;
 if(mode==='classic')t+=S.g.map(n=>{const gp=P.find(p=>p.name===n);return gp?rowTiles(gp,ans).map(x=>EM[x.col]).join(''):''}).join('\n');else t+=S.g.map(n=>n===ans.name?'🟩':'🟥').join('');
 const done=()=>{const b=document.getElementById('dlS');if(b)b.textContent='✅ คัดลอกแล้ว'};try{navigator.clipboard.writeText(t).then(done,()=>{prompt('คัดลอกข้อความนี้',t)})}catch(e){prompt('คัดลอกข้อความนี้',t)}}
window.dleOpen=m=>open(m);window.DLE_DBG={answer,dayKey,dayNum,POOL};
})();
