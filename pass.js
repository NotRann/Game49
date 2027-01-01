/* pass.js — PCM GAME · Season pass (MW4-style 1-track + catch-up + challenges + bonus targets)
   Season 0 · BETA WINTER (winter theme) · Season 1 · RECON (radar theme)
   XP from every mode: Brawl (g49br event) · cards (tcg addXP) · story / med / arcade / dle / ach (save-data deltas) */
(()=>{
const A=()=>window.TCG&&TCG.passApi;
const LSg=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,S0_START=Date.parse('2026-12-01T00:00:00+07:00');
const dk=(t=Date.now())=>{const d=new Date(t+7*36e5);return d.toISOString().slice(0,10)};
const wk=(t=Date.now())=>Math.floor((t+7*36e5-4*DAY)/(7*DAY));
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};

/* ---------- save-data stats (mirrors บัตร นพท.) ---------- */
function stats(){const J=LSg,bw=J('brWins',{}),ach=J('ach',{}),wm=J('wardMeta',{}),rm=J('rushMeta',{}),cm=J('cmdMeta',{}),kd=J('kd1',null),md=J('mdDaily',{}),sec=J('secFound',[]),dl=J('dle',{}),dst=dl.st||{};
 const f=(kd&&kd.flags)||{};
 return {ch:(f.done?1:0)+(f.c2_done?1:0)+(f.c3_done?1:0),codex:kd&&kd.codex?Object.keys(kd.codex).length:0,kdLv:kd&&kd.party&&kd.party[0]?kd.party[0].lv:0,
  days:Object.values(md.d||{}).filter(d=>d&&d.done).length,achN:Object.keys(ach).length,sec:sec.length,
  wRuns:wm.runs||0,wWins:wm.wins||0,rSt:(rm.st||[]).reduce((a,b)=>a+(b||0),0),cSt:(cm.st||[]).reduce((a,b)=>a+(b||0),0),
  dW:(dst.classic&&dst.classic.wins||0)+(dst.zoom&&dst.zoom.wins||0),tower:+(localStorage.getItem('towerBest')||0)||0}}
const PARTS=[['story','📖 เนื้อเรื่อง',S=>S.ch*600+S.codex*25+S.kdLv*20],['med','🩺 ทบทวนความรู้',S=>S.days*150],['arc','🕹️ อาร์เคด',S=>S.wRuns*40+S.wWins*200+S.rSt*60+S.cSt*60+S.tower*8],['dle','🟩 49-dle',S=>S.dW*80],['ach','🏅 เหรียญตรา',S=>S.achN*60+S.sec*40]];
const SRC={brawl:'⚔️ แบทเทิล',tcg:'🃏 การ์ด',story:'📖 เนื้อเรื่อง',med:'🩺 ทบทวนความรู้',arc:'🕹️ อาร์เคด',dle:'🟩 49-dle',ach:'🏅 เหรียญตรา',ch:'🎯 ภารกิจ',skip:'⏭️ ข้ามระดับ',start:'🎁 โบนัสเริ่มซีซัน',catch:'⏩ ตามทัน',hv:'🎖️ เป้าหมายพิเศษ'};
const CAP=700;/* per source per day */

let P=LSg('g49bp',{});
function st(){const a=A();if(!a)return null;const s=a.state();if(P.sid!==s.sid){const S=stats(),snap={};PARTS.forEach(([k,,f])=>snap[k]=f(S));const prev=P.sid;P={sid:s.sid,snap,br:{},pg:{},day:'',dB:{},wk:-1,wB:{},dc:[],wc:[],skips:0,cap:{},hv:0,hvB:null,hvDone:[]};
  if(!prev){let tot=0;PARTS.forEach(([k])=>tot+=snap[k]);const b=Math.min(3000,Math.floor(tot*.5));if(b>0){P.start=b}}save()}return s}
function save(){LSs('g49bp',P)}
function metrics(){const S=stats(),b=P.br||{},g=P.pg||{};return Object.assign({},S,{bPlay:b.play||0,bWin:b.win||0,bKo:b.ko||0,bSd:b.sd||0,bCap:b.cap||0,bWink:b.wink||0,bUav:b.uav||0,bDark:b.dark||0,bStk:b.stk||0,bRev:b.rev||0,open:g.open||0,grade:g.grade||0,draft:g.draft||0})}
function capAdd(n,src){const d=dk();if(P.cap.d!==d)P.cap={d};const left=Math.max(0,CAP-(P.cap[src]||0)),k=['ch','skip','start','catch','hv'].includes(src)?n:Math.min(n,left);if(k<=0)return 0;if(!['ch','skip','start','catch','hv'].includes(src))P.cap[src]=(P.cap[src]||0)+k;save();A().add(k,src);return k}

/* ---------- XP engine ---------- */
function tick(){const a=A();if(!a||!st())return;
 if(P.start){const b=P.start;P.start=0;save();capAdd(b,'start')}
 const S=stats();PARTS.forEach(([k,,f])=>{const v=f(S),d=v-(P.snap[k]||0);if(d>0){P.snap[k]=v;save();capAdd(Math.round(d),k)}else if(d<0){P.snap[k]=v;save()}});
 catchUp();rollCh()}
function seasonSpan(){const a=A(),end=a.end(),i=a.idx();return {start:i?end-28*DAY:S0_START,end}}
function catchUp(){const a=A(),{start,end}=seasonSpan(),max=a.max(),c=Math.floor(Math.max(0,Math.min(1,(Date.now()-start)/(end-start)))*max*.6),s=a.state(),t=Math.floor(s.xp/100);if(c>t){a.setXp(c*100);try{dispatchEvent(new CustomEvent('g49xp',{detail:{n:(c-t)*100,src:'catch'}}))}catch(e){}}}
addEventListener('g49br',e=>{if(!A()||!st())return;const d=e.detail||{},b=P.br;b.play=(b.play||0)+1;if(d.win){b.win=(b.win||0)+1;if(d.mode==='sd')b.sd=(b.sd||0)+1;if(d.map==='dark')b.dark=(b.dark||0)+1}
 b.ko=(b.ko||0)+(d.ko||0);b.cap=(b.cap||0)+(d.cap||0);b.wink=(b.wink||0)+(d.wink||0);b.uav=(b.uav||0)+(d.uav||0);b.stk=(b.stk||0)+(d.stk||0);b.rev=(b.rev||0)+(d.rev||0);save();
 capAdd(40+(d.win?30:0)+Math.min(60,(d.ko||0)*8)+Math.min(40,(d.cap||0)*5)+(d.stk||0)*4,'brawl')});
addEventListener('g49prog',e=>{if(!st())return;const d=e.detail||{},g=P.pg;if(/^open/.test(d.id))g.open=(g.open||0)+(d.n||1);if(d.id==='grade')g.grade=(g.grade||0)+1;if(d.id==='draft')g.draft=(g.draft||0)+1;save()});

/* ---------- challenges ---------- */
const DPOOL=[['d1','เล่นแบทเทิล 3 แมตช์','⚔️','bPlay',3,'#e24b4a'],['d2','ชนะแบทเทิล 2 ครั้ง','🏆','bWin',2,'#e24b4a'],['d3','ล้มศัตรู 10 คน','💀','bKo',10,'#e24b4a'],['d4','ใช้สตรีค 3 ครั้ง','📡','bStk',3,'#378add'],['d5','เปิดซองการ์ด 2 ซอง','🃏','open',2,'#a78bfa'],['d6','ทำโพยรายวัน 1 วัน','🩺','days',1,'#3fb950'],['d7','ทาย 49-dle ถูก 1 ครั้ง','🟩','dW',1,'#3fb950'],['d8','ลงวอร์ดวน 1 รัน','🧩','wRuns',1,'#f2a93b'],['d9','เปิดเผยศัตรู 5 ครั้ง','👁️','bRev',5,'#378add']];
const WPOOL=[['w1','ชนะแบทเทิล 10 ครั้ง','🏆','bWin',10,'#e24b4a'],['w2','ชนะค้นหาและทำลาย 3 แมตช์','💣','bSd',3,'#e24b4a'],['w3','ยึดจุด 15 ครั้ง','🚩','bCap',15,'#e24b4a'],['w4','ใช้ UAV 5 ครั้ง','📡','bUav',5,'#378add'],['w5','ชนะบนแผนที่ไฟดับ 2 ครั้ง','🌑','bDark',2,'#378add'],['w6','ใช้ Sonar Pulse 3 ครั้ง','〰️','bWink',3,'#378add'],['w7','เปิดซองการ์ด 8 ซอง','🃏','open',8,'#a78bfa'],['w8','ทำโพยรายวัน 4 วัน','🩺','days',4,'#3fb950'],['w9','ปลดล็อกโค้ดเด็กซ์ Kardia 5 รายการ','📖','codex',5,'#3fb950'],['w10','ทาย 49-dle ถูก 4 ครั้ง','🟩','dW',4,'#3fb950'],['w11','เก็บดาวเวรวุ่นหรือผู้บังคับหมู่ 5 ดาว','⭐','arcSt',5,'#f2a93b'],['w12','ได้เหรียญตราใหม่ 2 อัน','🏅','achN',2,'#f2a93b']];
function mval(M,k){return k==='arcSt'?M.rSt+M.cSt:M[k]||0}
function rollCh(){const d=dk(),w=wk(),M=metrics();let ch=0;
 if(P.day!==d){P.day=d;P.dc=[];P.dB={};P.dL=DPOOL.slice().sort((a,b)=>hash(d+a[0])-hash(d+b[0])).slice(0,3).map(x=>x[0]);P.dL.forEach(id=>{const c=DPOOL.find(x=>x[0]===id);P.dB[id]=mval(M,c[3])});ch=1}
 if(P.wk!==w){P.wk=w;P.wc=[];P.wB={};P.wSk=0;P.wL=WPOOL.slice().sort((a,b)=>hash(w+a[0])-hash(w+b[0])).slice(0,5).map(x=>x[0]);P.wL.forEach(id=>{const c=WPOOL.find(x=>x[0]===id);P.wB[id]=mval(M,c[3])});ch=1}
 if(ch)save()}
function chList(){rollCh();const M=metrics(),mk=(L,pool,B,cl,xp)=>(L||[]).map(id=>{const c=pool.find(x=>x[0]===id);const v=Math.min(c[4],Math.max(0,mval(M,c[3])-(B[id]||0)));return {id,n:c[1],ic:c[2],v,t:c[4],col:c[5],done:v>=c[4],cl:cl.includes(id),xp}});
 return {d:mk(P.dL,DPOOL,P.dB,P.dc,150),w:mk(P.wL,WPOOL,P.wB,P.wc,500)}}
function claimCh(id){const L=chList(),c=L.d.concat(L.w).find(x=>x.id===id);if(!c||!c.done||c.cl)return;(id[0]==='d'?P.dc:P.wc).push(id);save();capAdd(c.xp,'ch');
 if(L.w.length&&L.w.every(x=>x.cl||x.id===id)&&!P.wSk){P.wSk=1;P.skips=(P.skips||0)+2;save();toastX('⏭️ ครบภารกิจรายสัปดาห์ · ได้ข้ามระดับ ×2')}}

/* ---------- bonus targets (after max tier) ---------- */
const HV=[{n:'เป้าหมาย: ปากกาแดง',ic:'🖋️',d:'ชนะ S&D 3 · ปลดล็อกโค้ดเด็กซ์ 3 · ทำโพยรายวัน 3 วัน',req:[['bSd',3],['codex',3],['days',3]],rw:'✨ 2,000 + ซอง Grader'},
 {n:'เป้าหมาย: หอนาฬิกา',ic:'🕰️',d:'ชนะแบทเทิล 10 · ใช้ Sonar Pulse 5',req:[['bWin',10],['bWink',5]],rw:'✨ 1,500 + ซอง Elite ×2'},
 {n:'เป้าหมาย: นักสะสม',ic:'🃏',d:'เปิดซอง 12 · ส่งเกรด 3',req:[['open',12],['grade',3]],rw:'✨ 2,500'},
 {n:'เป้าหมาย: ผู้รู้',ic:'🎓',d:'ทาย 49-dle ถูก 5 · เหรียญตราใหม่ 3',req:[['dW',5],['achN',3]],rw:'✨ 1,500 + ซอง Elite'}];
function hvProg(i){const M=metrics(),H=HV[i];if(!P.hvB||P.hv!==i){P.hv=i;P.hvB={};H.req.forEach(([k])=>P.hvB[k]=mval(M,k));save()}return H.req.map(([k,t])=>Math.min(t,Math.max(0,mval(M,k)-(P.hvB[k]||0)))/t)}
function hvClaim(i){const p=hvProg(i);if(p.some(x=>x<1)||P.hvDone.includes(i))return;P.hvDone.push(i);P.hvB=null;save();const a=A();if(i===0){a.dust(2000);a.tok('grader',1)}else if(i===1){a.dust(1500);a.tok('elite',2)}else if(i===2)a.dust(2500);else{a.dust(1500);a.tok('elite',1)}toastX('🎖️ เป้าหมายสำเร็จ · '+HV[i].rw)}

/* ---------- XP toast ---------- */
let TQ=null;addEventListener('g49xp',e=>{const d=e.detail||{};if(!d.n)return;if(!TQ)TQ={n:0,src:{},t:0};TQ.n+=d.n;TQ.src[d.src]=(TQ.src[d.src]||0)+d.n;clearTimeout(TQ.t);TQ.t=setTimeout(showXP,700)});
function showXP(){const q=TQ;TQ=null;if(!q||!A())return;if(LSg('g49xpOff',0))return;const s=A().state(),max=A().max(),tier=Math.min(max,Math.floor(s.xp/100)),pc=tier>=max?100:s.xp%100,prevT=Math.floor((s.xp-q.n)/100);
 let el=document.getElementById('bpXP');if(el)el.remove();el=document.createElement('div');el.id='bpXP';el.className=themeCls();
 el.innerHTML=`<div class="bx-in"><b>+${q.n.toLocaleString()} XP</b><small>${Object.entries(q.src).map(([k,v])=>`${SRC[k]||k} +${v}`).join(' · ')}</small><div class="bx-bar"><i style="width:${pc}%"></i></div><span>${tier>prevT?`ระดับ ${tier}!`:`ระดับ ${tier} · ${pc}/100`}</span></div>`;
 el.onclick=()=>{el.remove();open()};document.body.appendChild(el);setTimeout(()=>el.classList.add('out'),3600);setTimeout(()=>el.remove(),4200)}
function toastX(m){const t=document.createElement('div');t.className='bp-tst';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),3000)}

/* ---------- theme ---------- */
const themeCls=()=>{const a=A();if(!a)return 'bp-w';return a.idx()?'bp-r':'bp-w'};
function bg(cls){return cls==='bp-w'?`<div class="bp-aur"></div><canvas class="bp-snow"></canvas>`:`<svg class="bp-topo" viewBox="0 0 400 900" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".7">${[120,160,200,420,460,500,780,820].map((y,i)=>`<path d="M-20 ${y} Q80 ${y-60+(i%3)*10} 160 ${y-10} T360 ${y-30} T440 ${y+10}"/>`).join('')}<circle cx="300" cy="680" r="40"/><circle cx="300" cy="680" r="75"/><circle cx="300" cy="680" r="110"/></g></svg><div class="bp-scan"></div>`}
function badge(cls,tier){return cls==='bp-w'?`<div class="bp-orn"><b>${tier}<small>TIER</small></b></div>`:`<div class="bp-radar"><span class="bp-blip" style="left:58%;top:24%"></span><span class="bp-blip" style="left:22%;top:62%;animation-delay:1.4s"></span><b>${tier}<small>TIER</small></b></div>`}

/* ---------- UI ---------- */
let el=null,tab=0,sel=null,snowRAF=0;
function open(t){const a=A();if(!a)return;st();tick();if(t!=null)tab=t;if(!el){el=document.createElement('div');el.id='g49bp';el.setAttribute('role','dialog');el.setAttribute('aria-label','ซีซันพาส');document.body.appendChild(el);document.documentElement.classList.add('bp-lock');document.addEventListener('keydown',onKey,true)}draw()}
function close(){if(!el)return;cancelAnimationFrame(snowRAF);el.remove();el=null;document.documentElement.classList.remove('bp-lock');document.removeEventListener('keydown',onKey,true);try{dispatchEvent(new Event('tcgclose'))}catch(e){}}
function onKey(e){if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}}
function draw(){const a=A(),s=a.state(),Z=a.info(),max=a.max(),tier=Math.min(max,Math.floor(s.xp/100)),cls=themeCls(),{end}=seasonSpan(),left=Math.max(0,Math.ceil((end-Date.now())/DAY));
 if(window.COS)s.cl.forEach(n=>{if(n<=max)COS.grant(a.idx(),n,max)});
 const unc=[];for(let n=1;n<=tier;n++)if(!s.cl.includes(n))unc.push(n);if(sel==null||sel>max)sel=unc[0]||Math.min(max,tier+1);
 const r=a.reward(sel),got=s.cl.includes(sel),ok=tier>=sel;const sk=P.skips||0;
 const sub=cls==='bp-w'?'ฤดูทดสอบ · ผู้ก่อตั้งรุ่นแรก · ไม่กลับมาอีก':(Z.en==='RECON'?'หน่วยลาดตระเวน 49 · เห็นก่อน ถูกเห็นทีหลัง':Z.th);
 const ycap=s.xp%100;
 el.className=cls;el.innerHTML=`${bg(cls)}<div class="bp-wrap">
 <div class="bp-top"><button class="bp-bk" data-x>‹ BACK</button><span class="bp-k">SEASON ${a.idx()} · ${left} วันที่เหลือ</span></div>
 <div class="bp-hd"><div class="bp-hl"><div class="bp-name">${E(Z.en)}</div><div class="bp-sub">${E(sub)}</div>
   <div class="bp-xr"><span>${tier>=max?'ครบทุกระดับ!':`${ycap}/100 XP`}</span>${sk?`<button class="bp-sk" data-skip>⏭️ ข้ามระดับ ×${sk}</button>`:''}</div><div class="bp-xp"><b style="width:${tier>=max?100:ycap}%"></b></div></div>${badge(cls,tier)}</div>
 <div class="bp-tabs">${['เส้นทาง','ภารกิจ','เป้าหมายพิเศษ','ล็อกเกอร์'].map((n,i)=>`<button data-t="${i}" class="${tab===i?'on':''}">${n}${i===0&&unc.length?` <em>${unc.length}</em>`:''}</button>`).join('')}</div>
 <div class="bp-body">${tab===0?route(a,s,tier,max,r,got,ok,unc):tab===1?chUI():tab===2?hvUI(tier,max):(window.COS?COS.locker():'')}</div></div>`;
 el.querySelector('[data-x]').onclick=close;el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=+b.dataset.t;draw()});
 const skb=el.querySelector('[data-skip]');if(skb)skb.onclick=()=>{if(!(P.skips>0))return;P.skips--;save();capAdd(100,'skip');draw()};
 if(tab===0){el.querySelectorAll('[data-wp]').forEach(b=>b.onclick=()=>{sel=+b.dataset.wp;draw()});const cb=el.querySelector('[data-cl]');if(cb)cb.onclick=()=>{a.claim(sel);const ex=window.COS?COS.grant(a.idx(),sel,max):[];reveal(r,ex);sel=null;draw()};const ca=el.querySelector('[data-ca]');if(ca)ca.onclick=()=>{unc.forEach(n=>{a.claim(n);if(window.COS)COS.grant(a.idx(),n,max)});toastX(`🏁 รับรางวัล ${unc.length} ระดับ`);sel=null;draw()};
  const rt=el.querySelector('.bp-route');const cur=el.querySelector('.bp-wp.sel')||el.querySelector('.bp-wp.cur');if(rt&&cur)rt.scrollLeft=cur.offsetLeft-rt.clientWidth/2;
  /* a hundred lamps and every reward not yet taken blink for ever: only those on the screen do */if(rt&&window.IntersectionObserver){const io=new IntersectionObserver(L=>L.forEach(e=>e.target.classList.toggle('zz',!e.isIntersecting)),{root:rt,rootMargin:'0px 40px'});rt.querySelectorAll('.bp-bulb,.bp-wp').forEach(e=>{e.classList.add('zz');io.observe(e)})}}
 if(tab===3&&window.COS)COS.bindLocker(el,draw);
 if(tab===1)el.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{claimCh(b.dataset.ch);draw()});
 if(tab===2){el.querySelectorAll('[data-hv]').forEach(b=>b.onclick=()=>{const i=+b.dataset.hv;if(P.hv!==i){P.hv=i;P.hvB=null;save()}draw()});const hc=el.querySelector('[data-hc]');if(hc)hc.onclick=()=>{hvClaim(+hc.dataset.hc);draw()}}
 if(cls==='bp-w')snow()}
function route(a,s,tier,max,r,got,ok,unc){const G=64,W=max*G+60,pts=[];for(let i=1;i<=max;i++)pts.push([40+(i-1)*G,50+Math.sin(i*.85)*20]);
 const ic=n=>a.icon(a.reward(n));
 return `<div class="bp-feat"><div class="bp-holo${r.big===2?' gold':''}"><i>${ic(sel)}</i><span class="cn k1"></span><span class="cn k2"></span><span class="cn k3"></span><span class="cn k4"></span></div>
  <div class="bp-fi"><small>${themeCls()==='bp-w'?'TIER':'WAYPOINT'} ${sel}${r.big?' · HIGH VALUE':''}</small><b>${E(r.n)}</b>${window.COS?`<div class="bp-ex">${COS.extras(a.idx(),sel,max).map(x=>`<span><i>${COS.modeOf(x)}</i>${E(COS.label(x))}</span>`).join('')}</div>`:''}<span>${got?'✓ รับแล้ว':ok?'พร้อมรับ':`อีก ${sel-tier} ระดับ`}</span>
   ${ok&&!got?`<button class="bp-claim" data-cl>รับรางวัล</button>`:''}${unc.length>1?`<button class="bp-claim alt" data-ca>รับทั้งหมด (${unc.length})</button>`:''}</div></div>
 <div class="bp-route"><div class="bp-track" style="width:${W}px"><svg width="${W}" height="120" class="bp-line" aria-hidden="true"><path d="M${pts.map(p=>p.join(' ')).join(' L')}" class="l0"/>${tier?`<path d="M${pts.slice(0,tier).map(p=>p.join(' ')).join(' L')}" class="l1"/>`:''}</svg>
  ${themeCls()==='bp-w'?pts.map(([x,y],k)=>`<span class="bp-bulb" style="left:${x+G/2}px;top:${y+6}px;background:${['#ef4444','#fbbf24','#22c55e','#60a5fa'][k%4]};animation-delay:${(k%5)*.25}s"></span>`).join(''):''}
  ${pts.map(([x,y],k)=>{const n=k+1,q=a.reward(n),c=s.cl.includes(n),o=tier>=n;return `<button class="bp-wp${q.big?' big':''}${c?' done':''}${o&&!c?' cu':''}${n===tier+1?' cur':''}${!o?' lock':''}${n===sel?' sel':''}" data-wp="${n}" style="left:${x}px;top:${y}px" aria-label="ระดับ ${n}"><span class="nd"><i>${ic(n)}</i></span><small>${n}</small></button>`}).join('')}</div></div>`}
function chUI(){const L=chList(),row=c=>`<div class="bp-ch" style="--c:${c.col}"><i>${c.ic}</i><span><b>${E(c.n)}</b><u><s style="width:${c.v/c.t*100}%"></s></u></span>${c.cl?'<em class="ok">✓</em>':c.done?`<button data-ch="${c.id}">+${c.xp}</button>`:`<em>${c.v}/${c.t}</em>`}</div>`;
 const h=24-new Date(Date.now()+7*36e5).getUTCHours();return `<div class="bp-sec">รายวัน · รีเซ็ตใน ${h} ชม. · ภารกิจละ 150 XP</div>${L.d.map(row).join('')}<div class="bp-sec">รายสัปดาห์ · ภารกิจละ 500 XP · ครบ 5 ได้ข้ามระดับ ×2</div>${L.w.map(row).join('')}
 <div class="bp-sec">XP จากทุกโหมด · สูงสุด ${CAP} ต่อโหมดต่อวัน</div><div class="bp-src">${Object.entries(SRC).filter(([k])=>['brawl','tcg','story','med','arc','dle','ach'].includes(k)).map(([k,v])=>`<span>${v}<b>${P.cap&&P.cap.d===dk()?(P.cap[k]||0):0}/${CAP}</b></span>`).join('')}</div>`}
function hvUI(tier,max){const lockd=tier<max;return `<div class="bp-sec">${lockd?`ปลดล็อกเมื่อถึงระดับ ${max} · ตอนนี้ ${tier}/${max}`:'ตามล่าได้ทีละเป้าหมาย · เลือกแล้วเริ่มนับใหม่'}</div>${HV.map((H,i)=>{const on=P.hv===i,done=P.hvDone.includes(i),p=!lockd&&on?hvProg(i):null,all=p&&p.every(x=>x>=1);
 return `<div class="bp-hv${on?' on':''}${lockd?' lk':''}" ${lockd||done?'':`data-hv="${i}"`}><div class="ph">${lockd?'🔒':H.ic}</div><div><b>${E(H.n)}</b><small>${E(H.d)}</small><small class="rw">รางวัล: ${E(H.rw)}</small>${p?`<u><s style="width:${p.reduce((a,b)=>a+b,0)/p.length*100}%"></s></u>`:''}${done?'<em class="ok">✓ สำเร็จ</em>':all?`<button data-hc="${i}">รับรางวัล</button>`:''}</div></div>`}).join('')}`}
function reveal(r,ex){const d=document.createElement('div');d.className='bp-rev '+themeCls();d.innerHTML=`<div class="bp-rv"><small>ได้รับรางวัล</small><div class="bp-holo${r.big===2?' gold':''}"><i>${A().icon(r)}</i></div><b>${E(r.n)}</b>${ex&&ex.length?`<div class="bp-ex">${ex.map(x=>`<span>${E(COS.label(x))}</span>`).join('')}</div>`:''}</div>`;d.onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
function snow(){cancelAnimationFrame(snowRAF);const cv=el&&el.querySelector('.bp-snow');if(!cv)return;const x=cv.getContext('2d');cv.width=el.clientWidth;cv.height=el.clientHeight;const F=[...Array(60)].map(()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*2+.6,v:Math.random()*.5+.3}));
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const go=()=>{if(!el||!cv.isConnected)return;x.clearRect(0,0,cv.width,cv.height);x.fillStyle='rgba(255,255,255,.8)';F.forEach(f=>{f.y+=f.v;f.x+=Math.sin(f.y/30)*.3;if(f.y>cv.height){f.y=-4;f.x=Math.random()*cv.width}x.beginPath();x.arc(f.x,f.y,f.r,0,6.28);x.fill()});snowRAF=requestAnimationFrame(go)};go()}

/* ---------- main-menu strip data ---------- */
function strip(){const a=A();if(!a)return null;st();const s=a.state(),max=a.max(),tier=Math.min(max,Math.floor(s.xp/100)),Z=a.info(),marks=[];for(let n=1;n<=max;n++){const q=a.reward(n);if(q.big)marks.push([n,a.icon(q),q.big===2])}
 let nx=null;for(let n=tier+1;n<=max;n++){const q=a.reward(n);if(q.big){nx=[n,q];break}}const unc=tier-s.cl.filter(n=>n<=tier).length;
 return {idx:a.idx(),en:Z.en,th:Z.th,tier,max,pct:tier/max*100,marks,next:nx?`${a.icon(nx[1])} ${nx[1].n} (ระดับ ${nx[0]})`:'ครบทุกระดับ',unc,left:Math.max(0,Math.ceil((seasonSpan().end-Date.now())/DAY)),cls:themeCls()}}

window.G49BP={open,close,tick,strip};
const hook=()=>{if(window.TCG&&!TCG.__bp){TCG.__bp=1;TCG.pass=()=>open(0)}};hook();setTimeout(()=>{try{window.G49HOME&&G49HOME.redraw&&G49HOME.redraw()}catch(e){}},50);addEventListener('tcgclose',()=>{try{window.G49HOME&&G49HOME.redraw&&G49HOME.redraw()}catch(e){}});addEventListener('load',()=>{hook();setTimeout(tick,1500)});
setInterval(()=>{try{if(!document.hidden)tick()}catch(e){}},20000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{try{tick()}catch(e){}},800)});

const css=`
html.bp-lock,html.bp-lock body{overflow:hidden!important}
#g49bp{position:fixed;inset:0;z-index:2147480000;overflow-y:auto;overscroll-behavior:contain;color:#e6faff;font-family:inherit;-webkit-overflow-scrolling:touch}
#g49bp.bp-r{--p:#22d3ee;--p2:#a5f3fc;--acc:#fbbf24;--bg:#060b12;--pn:rgba(8,32,42,.72);--ln:#22d3ee44;--mt:#9be7f5;background:var(--bg)}
#g49bp.bp-w{--p:#ef4444;--p2:#bbf7d0;--acc:#fbbf24;--bg:#04110b;--pn:rgba(255,255,255,.06);--ln:#ffffff26;--mt:#d1fae5;background:var(--bg);color:#f1f5f9}
.bp-topo{position:fixed;inset:0;width:100%;height:100%;opacity:.3;color:#22d3ee;pointer-events:none}.bp-scan{position:fixed;left:0;right:0;height:100px;background:linear-gradient(transparent,rgba(34,211,238,.08),transparent);animation:bpS 4.5s linear infinite;pointer-events:none}@keyframes bpS{from{top:-100px}to{top:100%}}
.bp-aur{position:fixed;left:-20%;right:-20%;top:-80px;height:280px;background:radial-gradient(ellipse at 30% 60%,rgba(34,197,94,.35),transparent 55%),radial-gradient(ellipse at 70% 40%,rgba(239,68,68,.28),transparent 55%);filter:blur(8px);animation:bpA 9s ease-in-out infinite alternate;pointer-events:none}@keyframes bpA{to{transform:translateX(8%)}}
.bp-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
.bp-wrap{position:relative;max-width:980px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top)) 14px calc(24px + env(safe-area-inset-bottom))}
.bp-top{display:flex;align-items:center;justify-content:space-between;gap:8px}.bp-bk{background:rgba(255,255,255,.06);border:1px solid var(--ln);color:inherit;border-radius:8px;padding:7px 12px;font-weight:700;cursor:pointer;letter-spacing:.06em}.bp-k{font-size:11px;letter-spacing:.16em;color:var(--p)}
#g49bp.bp-w .bp-k{color:#fca5a5}
.bp-hd{display:flex;gap:14px;align-items:center;margin:14px 0 10px}.bp-hl{flex:1;min-width:0}.bp-name{font-size:clamp(26px,7vw,40px);font-weight:900;letter-spacing:.08em;line-height:1}.bp-sub{font-size:12.5px;color:var(--mt);margin-top:4px}
.bp-xr{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--mt);margin-top:10px}.bp-sk{background:var(--acc);color:#2a1a02;border:0;border-radius:6px;padding:3px 8px;font-size:11px;font-weight:800;cursor:pointer}
.bp-xp{height:9px;border-radius:5px;background:rgba(255,255,255,.08);overflow:hidden;position:relative;margin-top:5px}.bp-xp b{position:absolute;inset:0 auto 0 0;border-radius:5px;background:linear-gradient(90deg,#0891b2,#22d3ee,#a5f3fc)}#g49bp.bp-w .bp-xp b{background:linear-gradient(90deg,#16a34a,#fbbf24,#ef4444)}
.bp-xp b::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);animation:bpSh 2.3s infinite;transform:translateX(-100%)}@keyframes bpSh{to{transform:translateX(250%)}}
.bp-radar{width:92px;height:92px;border-radius:50%;position:relative;flex:none;background:radial-gradient(circle,#0b2a33 0 30%,#071a22 31% 60%,#05131a 61%);border:1px solid #22d3ee66;overflow:hidden}
.bp-radar::before{content:'';position:absolute;inset:0;background:conic-gradient(from 0deg,rgba(34,211,238,.55),transparent 70deg);animation:bpR 3s linear infinite}@keyframes bpR{to{transform:rotate(360deg)}}.bp-radar::after{content:'';position:absolute;inset:15px;border-radius:50%;border:1px dashed #22d3ee55}
.bp-radar b,.bp-orn b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:28px;font-weight:900;z-index:2;line-height:1}.bp-radar small,.bp-orn small{font-size:9px;letter-spacing:.14em;margin-top:3px;font-weight:700;color:#67e8f9}
.bp-blip{position:absolute;width:6px;height:6px;border-radius:50%;background:#fbbf24;z-index:2;animation:bpB 3s infinite}@keyframes bpB{0%,60%{opacity:0}65%{opacity:1}100%{opacity:0}}
.bp-orn{width:90px;height:90px;flex:none;border-radius:50%;position:relative;background:radial-gradient(circle at 35% 30%,#fecaca,#b91c1c 45%,#450a0a);box-shadow:inset -6px -8px 14px #0006}.bp-orn::before{content:'';position:absolute;top:-8px;left:50%;width:18px;height:10px;transform:translateX(-50%);background:#d4a017;border-radius:3px 3px 0 0}.bp-orn small{color:#fee2e2!important}
.bp-tabs{display:flex;gap:5px;margin:6px 0 12px}.bp-tabs button{flex:1;background:rgba(255,255,255,.05);border:1px solid var(--ln);color:var(--mt);padding:9px 4px;font-size:13px;border-radius:9px;cursor:pointer}.bp-tabs button.on{background:var(--p);color:#04202a;font-weight:800;border-color:var(--p)}#g49bp.bp-w .bp-tabs button.on{color:#fff}.bp-tabs em{font-style:normal;background:var(--acc);color:#2a1a02;border-radius:8px;padding:0 6px;font-size:11px;margin-left:3px}
.bp-feat{display:grid;grid-template-columns:clamp(110px,30vw,190px) 1fr;gap:14px;padding:12px;border-radius:14px;background:var(--pn);border:1px solid var(--ln)}
.bp-holo{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:linear-gradient(135deg,#0e3a4a,#1e1b4b 55%,#0e3a4a);display:flex;align-items:center;justify-content:center;border:2px solid var(--ln)}#g49bp.bp-w .bp-holo,.bp-rev.bp-w .bp-holo{background:linear-gradient(160deg,#7f1d1d,#14532d)}.bp-holo.gold{border-color:#fbbf24}
.bp-holo i{font-style:normal;font-size:clamp(44px,12vw,72px);position:relative;z-index:1}.bp-holo::after{content:'';position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 40%,rgba(165,243,252,.45) 50%,rgba(196,181,253,.35) 55%,transparent 65%);animation:bpH 3.2s ease-in-out infinite}@keyframes bpH{from{transform:translateX(-60%)}to{transform:translateX(60%)}}
.bp-holo .cn{position:absolute;width:14px;height:14px;border-color:var(--p);border-style:solid;z-index:2}.bp-holo .k1{top:7px;left:7px;border-width:2px 0 0 2px}.bp-holo .k2{top:7px;right:7px;border-width:2px 2px 0 0}.bp-holo .k3{bottom:7px;left:7px;border-width:0 0 2px 2px}.bp-holo .k4{bottom:7px;right:7px;border-width:0 2px 2px 0}
.bp-fi{display:flex;flex-direction:column;gap:5px;min-width:0}.bp-fi small{font-size:10.5px;letter-spacing:.14em;color:var(--p)}#g49bp.bp-w .bp-fi small{color:#fca5a5}.bp-fi b{font-size:clamp(16px,4.4vw,22px);line-height:1.25}.bp-fi span{font-size:12px;color:var(--acc)}
.bp-claim{margin-top:auto;height:42px;border:0;border-radius:10px;background:linear-gradient(90deg,#f59e0b,#fbbf24);color:#2a1a02;font-weight:800;cursor:pointer;font-size:14px}.bp-claim.alt{margin-top:4px;background:rgba(255,255,255,.08);color:inherit;border:1px solid var(--ln)}
.bp-route{overflow-x:auto;scrollbar-width:none;margin:12px -14px 0;padding:0 14px 6px}.bp-track{position:relative;height:120px}.bp-line{position:absolute;left:0;top:0}.bp-line .l0{fill:none;stroke:var(--p);stroke-opacity:.3;stroke-width:2;stroke-dasharray:6 6}.bp-line .l1{fill:none;stroke:var(--p);stroke-width:3}#g49bp.bp-w .bp-line .l0{stroke:#bbf7d0;stroke-dasharray:none}#g49bp.bp-w .bp-line .l1{stroke:#4ade80}
.bp-wp{position:absolute;transform:translate(-50%,-50%);background:none;border:0;color:inherit;cursor:pointer;padding:0;text-align:center}.bp-wp .nd{width:36px;height:36px;transform:rotate(45deg);border:1.5px solid var(--ln);background:#071a22;display:flex;align-items:center;justify-content:center;margin:0 auto}.bp-wp .nd i{transform:rotate(-45deg);font-style:normal;font-size:16px}
#g49bp.bp-w .bp-wp .nd{transform:none;border-radius:50%;background:#0f2a1c}#g49bp.bp-w .bp-wp .nd i{transform:none}
.bp-wp.big .nd{width:48px;height:48px;border-color:#fbbf24;background:#1f1806}#g49bp.bp-w .bp-wp.big .nd{border-radius:10px;background:#3b0d0d}.bp-wp.big .nd i{font-size:22px}
.bp-wp small{display:block;font-size:10px;color:var(--mt);margin-top:9px}.bp-wp.done .nd{background:#0e7490;border-color:var(--p)}#g49bp.bp-w .bp-wp.done .nd{background:#166534;border-color:#4ade80}.bp-wp.done small{opacity:.6}
.bp-wp.cu .nd{border-color:#fbbf24;animation:bpP 1.2s infinite}@keyframes bpP{50%{box-shadow:0 0 0 6px rgba(251,191,36,.25)}}.bp-wp.cur .nd{border-color:#fff;border-width:2px}.bp-wp.lock{opacity:.45}.bp-wp.sel .nd{outline:2px solid var(--p2);outline-offset:3px}
.bp-bulb{position:absolute;width:6px;height:9px;border-radius:3px;transform:translate(-50%,-50%);animation:bpT 1.4s infinite alternate}@keyframes bpT{to{opacity:.35}}
.bp-bulb.zz,.bp-wp.zz .nd{animation:none!important}
.bp-sec{font-size:11px;letter-spacing:.1em;color:var(--mt);margin:12px 0 6px}
.bp-ch{display:grid;grid-template-columns:36px 1fr auto;gap:10px;align-items:center;padding:10px;margin-bottom:5px;border-radius:10px;background:var(--pn);border:1px solid var(--ln);border-left:3px solid var(--c)}.bp-ch i{font-style:normal;font-size:19px;width:36px;height:36px;border-radius:8px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center}.bp-ch b{font-size:13.5px;font-weight:600}.bp-ch u,.bp-hv u{display:block;height:5px;background:rgba(255,255,255,.08);border-radius:3px;margin-top:6px;overflow:hidden}.bp-ch s,.bp-hv s{display:block;height:100%;background:var(--p);text-decoration:none}
.bp-ch em{font-style:normal;font-size:12px;color:var(--mt)}.bp-ch em.ok,.bp-hv em.ok{color:#4ade80;font-style:normal}.bp-ch button,.bp-hv button{background:var(--acc);color:#2a1a02;border:0;border-radius:7px;padding:6px 10px;font-weight:800;cursor:pointer}
.bp-src{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:4px}.bp-src span{display:flex;justify-content:space-between;background:var(--pn);border:1px solid var(--ln);border-radius:8px;padding:6px 9px;font-size:12px}.bp-src b{color:var(--p2)}
.bp-hv{display:grid;grid-template-columns:64px 1fr;gap:12px;padding:10px;margin-bottom:6px;border-radius:12px;background:var(--pn);border:1px solid var(--ln);cursor:pointer}.bp-hv.on{border-color:#fbbf24}.bp-hv.lk{opacity:.6;cursor:default}.bp-hv .ph{height:64px;border-radius:10px;background:linear-gradient(135deg,#0e3a4a,#1e1b4b);display:flex;align-items:center;justify-content:center;font-size:28px}.bp-hv b{display:block}.bp-hv small{display:block;font-size:12px;color:var(--mt);margin-top:2px}.bp-hv small.rw{color:var(--acc)}.bp-hv button{margin-top:6px}
#bpXP{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147480500;min-width:240px;max-width:92vw;border-radius:14px;padding:10px 14px;background:#061018ee;border:1px solid #22d3ee66;color:#e6faff;animation:bpIn .35s cubic-bezier(.2,1,.3,1);cursor:pointer}#bpXP.bp-w{background:#06140cee;border-color:#ef444466}
#bpXP .bx-in{display:flex;flex-direction:column;gap:3px}#bpXP b{font-size:18px;color:#a5f3fc}#bpXP.bp-w b{color:#fde68a}#bpXP small{font-size:11px;opacity:.85}#bpXP span{font-size:11px;opacity:.85}.bx-bar{height:6px;border-radius:3px;background:#ffffff1a;overflow:hidden}.bx-bar i{display:block;height:100%;background:linear-gradient(90deg,#0891b2,#22d3ee);animation:bpG 1s ease-out}#bpXP.bp-w .bx-bar i{background:linear-gradient(90deg,#16a34a,#fbbf24)}@keyframes bpG{from{width:0!important}}
#bpXP.out{opacity:0;transform:translate(-50%,10px);transition:.4s}@keyframes bpIn{from{opacity:0;transform:translate(-50%,20px)}}
.bp-tst{position:fixed;left:50%;top:calc(16px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147480600;background:#0b0e11f2;color:#fde68a;border:1px solid #fbbf2466;border-radius:10px;padding:8px 14px;font-size:13px}
.bp-rev{position:fixed;inset:0;z-index:2147480700;display:flex;align-items:center;justify-content:center;background:#000c;animation:bpIn2 .3s}.bp-rv{display:flex;flex-direction:column;align-items:center;gap:10px;color:#fff;text-align:center}.bp-rv small{letter-spacing:.2em;color:#67e8f9}.bp-rev.bp-w .bp-rv small{color:#fca5a5}.bp-rv .bp-holo{width:200px;animation:bpPop .5s cubic-bezier(.2,1.5,.4,1)}.bp-rv b{font-size:20px}@keyframes bpPop{from{transform:scale(.4) rotate(-6deg);opacity:0}}@keyframes bpIn2{from{opacity:0}}
@media(min-width:760px){.bp-feat{grid-template-columns:220px 1fr}}
@media(prefers-reduced-motion:reduce){#g49bp *,#bpXP{animation:none!important}}
`;const s=document.createElement('style');s.id='bp-css';s.textContent=css;document.head.appendChild(s);
})();
