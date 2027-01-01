/* Realism engine. The player's own choice (Settings > Graphics) wins; without one this default applies. THE CUTOVER IS THIS ONE WORD: 'legacy' -> 'phaser'. */
window.RLM_DEFAULT='legacy';
window.rlmPhaser=()=>{let v='';try{v=localStorage.getItem('rlmRuntime')||''}catch(e){}return(v||window.RLM_DEFAULT)==='phaser'};
/* brx.js — PCM GAME · Brawl rework (tactical / COD hybrid)
   • operator select (brPick) · loadout + perks (brIntro) · map select · HUD perk line · T+ clock
   • perks engine (3 tiers, timed gauge) · longer brawl (HP ×1.6) · hybrid support heal ×0.6
   • codex: เพิร์ก tab + พื้นที่ (maps) with lore · settings rows live in settings.js */
(()=>{
const D=window.BRX_DATA;if(!D)return;
const LSg=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
const LSs=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const on=k=>LSg(k,'1')!=='0';
const PERK_ON=()=>on('brPerkOn'),LONG_ON=()=>on('brLong'),FAIR_ON=()=>on('brFair');
const PK=D.PERKS,TT=D.TT,TC=D.TC;
const MELEE=new Set(['melee','orbit','aura','trail','pulse','swipe','tether','stand','whip']);
const kitOf=p=>{try{return brKit(p)}catch(e){return null}};
const isMelee=p=>{const k=kitOf(p);return !!k&&MELEE.has(k.wp.k)};
const isBeta=p=>!!p&&(p.betaS||['β','50m','50f'].includes(p.cat));
const okFor=(P,p)=>(!P.ops||window.OPS_ON)&&(!P.only||(P.only==='m')===isMelee(p));
const nm=p=>{try{return pkN(p)}catch(e){return p.name.split(' ')[0]}};
const unitOf=p=>{try{return (window.DZ&&DZ.unit&&DZ.unit(p))||''}catch(e){return ''}};
const callOf=p=>{try{return (window.DZ&&DZ.call&&DZ.call(p))||''}catch(e){return ''}};

/* ---------- perk icons ---------- */
function ico(P,t,sz=30,cls='',state){if(P&&window.PIN&&PIN.has('brx:'+P.k))return PIN.brx(P,sz,state||'default').replace('class="pin ','class="xb-pi '+cls+' pin ').replace('<svg ','<svg style="color:'+D.CAT[P.c].col+'" ');const c=P&&P.c&&D.CAT?D.CAT[P.c].col:TC[t];return `<svg class="xb-pi ${cls}" width="${sz}" height="${sz}" viewBox="0 0 40 40" style="color:${c}" role="img" aria-label="${E(P?P.n:'')}"><rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" fill="#0e1216" stroke="currentColor" stroke-width="1.4"/>${P?`<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" transform="translate(20 20) scale(.6) translate(-20 -20)">${P.g}</g>`:''}</svg>`}

/* ---------- perk selection storage ---------- */
let SELP={};try{SELP=JSON.parse(LSg('brPerks','{}'))||{}}catch(e){}
function perksOf(p){const s=(SELP[p.name]||[0,0,0]).slice(0,3);return s.map((j,t)=>{if(typeof j==='string')j=PK[t].findIndex(P=>P.k===j);else j=-1;let x=PK[t][j]?j:0;if(!okFor(PK[t][x],p))x=PK[t].findIndex(P=>okFor(P,p));return Math.max(0,x)})}
function setPerk(p,t,j){const s=perksOf(p);s[t]=j;SELP[p.name]=s.map((x,i)=>PK[i][x].k);LSs('brPerks',JSON.stringify(SELP))}
function rndPerks(p){const s=[0,1,2].map(t=>{const ok=PK[t].map((P,j)=>okFor(P,p)?j:-1).filter(j=>j>=0);return ok[Math.floor(Math.random()*ok.length)]});SELP[p.name]=s.map((x,i)=>PK[i][x].k);LSs('brPerks',JSON.stringify(SELP))}
function specOf(sel){const c=sel.map((j,t)=>PK[t][j]&&PK[t][j].c).filter(Boolean),n={};c.forEach(x=>n[x]=(n[x]||0)+1);const k=Object.keys(n),O='ersdt';if(!k.length)return null;if(k.length===1)return k[0];return k.sort((a,b)=>O.indexOf(a)-O.indexOf(b)).join('')}

/* ---------- stats: damage / range / speed (percentile across roster) ---------- */
const RG={gun:300,beam:330,zzz:300,agent:300,wth:360,cone:260,boom:240,lob:260,mine:110,summon:220,glitch:200};
const RGM={melee:34,orbit:52,swipe:56,whip:58,trail:30,pulse:85,aura:110,tether:120,stand:160};
function dps(w){const d=w.d||15;switch(w.k){case'aura':return d;case'tether':return d*1.5;case'stand':return d/(w.rate||.125)*.5;case'orbit':return d*(w.c||3)*.7;case'melee':return d/1.1;case'trail':return d*.5;case'zzz':return d/1.2}return d*(w.c||1)*(w.burst||1)/((w.cd||1.2)*1.4)}
function rng(w){return RG[w.k]||Math.min(160,w.r||RGM[w.k]||40)}
let SA=null;function arr(){if(SA)return SA;const K=G0('BR_K')||{},a=[],b=[];for(const n in K){const w=K[n].wp;if(!w)continue;a.push(dps(w));b.push(rng(w))}a.sort((x,y)=>x-y);b.sort((x,y)=>x-y);SA=[a,b];return SA}
function G0(n){try{return(0,eval)(n)}catch(e){}}
const pct=(A,v)=>{let lo=0,hi=A.length;while(lo<hi){const m=(lo+hi)>>1;if(A[m]<v)lo=m+1;else hi=m}return A.length?lo/A.length:.5};
function statsOf(p){const k=kitOf(p);if(!k)return [50,50,50];const [A,B]=arr();return [Math.round(15+85*pct(A,dps(k.wp))),Math.round(15+85*pct(B,rng(k.wp))),Math.round(Math.max(15,Math.min(100,20+(((k.sp||1)-.6)/.75)*80)))]}

/* ---------- roles: class + secondary · hybrid heal penalty ---------- */
function rolesOf(p){let c='mark',r=null;try{c=brClassOf(p)}catch(e){}try{r=roleOf(p)}catch(e){}const fb=G0('BR_CLS_FB')||{},c2=r&&fb[r]&&fb[r]!==c?fb[r]:null;
 const heal=c==='sup'||r==='heal',dmg=['assn','mark','blast'].includes(c)||r==='bers'||r==='dmg';return {c,c2,hyb:heal&&dmg}}
function roleBadges(p){const C=G0('BR_CLS')||{},R=rolesOf(p),a=C[R.c]||{},b=R.c2&&C[R.c2];return `<span class="xb-rb" style="--rc:${a.col||'#888'}">${a.ic||''} ${E(a.n||'')}</span>${b?`<span class="xb-rb sub" style="--rc:${b.col||'#888'}">${b.ic} ${E(b.n)}</span>`:''}${R.hyb?'<span class="xb-rb hy">ไฮบริด · ฮีล 60%</span>':''}<span class="xb-rb rg">${isMelee(p)?'ระยะประชิด':'ระยะไกล'}</span>`}

function bars(p,add=[0,0,0]){if(isBeta(p))return '<div class="xb-nost">BETA · ไม่มีข้อมูล</div>';const s=statsOf(p),L=['ดาเมจ','ระยะ','ความเร็ว'];
 return `<div class="xb-bars">${s.map((v,i)=>`<span>${L[i]}</span><i><b style="width:${v}%"></b>${add[i]?`<u style="left:${v}%;width:${Math.min(add[i],100-v)}%"></u>`:''}</i><em${add[i]?' class="up"':''}>${v+add[i]}</em>`).join('')}</div>`}
const perkAdd=(p,sel)=>{const a=[0,0,0];sel.forEach((j,t)=>PK[t][j].st.forEach((v,i)=>a[i]+=v));return a};

/* ============ 1 · OPERATOR SELECT (replaces brPick) ============ */
const PLO=['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliet','Kilo','Lima','Mike','November','Sierra','Zulu'];
let PLF=LSg('brPlt','all');
function platOf(p){try{if(/^รัญชน์ เทวา/.test(p.name))return 'Zulu';const s=window.DZ&&DZ.sq&&DZ.sq(p);return s?s.w:''}catch(e){return ''}}
/* REALISM: one operator (js/rlm_ident.js) may have several places in the roster, his field kits; he can stand in a match once */
const RZ=()=>window.__OPM&&window.RLMID&&RLMID.key?RLMID:null,famK=p=>{const z=RZ();if(z)return z.key(p);try{return FAM_OF[p.name]||p.name}catch(e){return p.name}};
function remForm(id){try{const t=document.createElement('span');t.dataset.pn='x';t.dataset.v='zz:'+id;t.style.display='none';document.body.appendChild(t);t.click();t.remove()}catch(e){}}
/* REALISM: whose side the list shows. It follows the slot that was tapped and goes on to the other team when one is full */let RSIDE=0;
brPick=function(sel=[],keep){if(!keep)RSIDE=BR_ACT<BR_N?0:1;arRound.textContent='🎯 เลือกกำลังพล';const BM=window.BRM,MD=BM?BM.mod(BM.mode()):null,SZ=window.__OPM&&window.__OPM.sz?window.__OPM.sz:(MD?MD.sz:null);if(SZ&&!SZ.includes(BR_N)){BR_N=SZ[SZ.length-1]}const n=BR_N,W=brWins(),favs=(O.favs||[]),keepY=keep?arBody.scrollTop:0;
 let pool=draftPool();/* dev console, "unlock all" in OPERATION: hidden characters too, for as long as it is on; nothing is saved */if(window.__OPM&&window.DEV&&DEV.on&&DEV.flags&&DEV.flags.rlAll&&typeof SECRET!=='undefined')pool=pool.concat(SECRET.filter(p=>!pool.includes(p)));pool=pool.filter(p=>favs.includes(p.i)).concat(pool.filter(p=>!favs.includes(p.i)));
 const RF=RZ(),every=pool;if(RF&&!every.some(p=>RF.fits(p,0)&&every.some(q=>RF.fits(q,1))))pool=every;
 sel=[...Array(2*n)].map((_,j)=>sel[j]!=null&&pool.some(p=>p.i===sel[j])&&(!RF||RF.fits(RGP[sel[j]],j<n?0:1))?sel[j]:null);
 if(BR_ACT>=2*n)BR_ACT=0;if(RF){const a=RSIDE*n,own=j=>j>=a&&j<a+n,e=sel.findIndex((x,j)=>x==null&&own(j));if(!own(BR_ACT)||sel[BR_ACT]!=null)BR_ACT=e>=0?e:own(BR_ACT)?BR_ACT:a}else if(sel[BR_ACT]!=null){const e=sel.findIndex(x=>x==null);if(e>=0)BR_ACT=e}
 /* a team is chosen from its own side only */if(RF)pool=every.filter(p=>RF.fits(p,RSIDE));
 const foc=BR_FOC!=null&&pool.some(p=>p.i===BR_FOC)?BR_FOC:(sel[BR_ACT]!=null?sel[BR_ACT]:(RF?pool.slice().sort((a,b)=>RF.op(a).no-RF.op(b).no)[0]:pool[0]).i);
 const full=sel.every(x=>x!=null),sideOf=j=>j<n?0:1,lab=j=>`${sideOf(j)?'B':'A'}${j%n+1}`;
 const slot=j=>{const id=sel[j],p=id!=null?RGP[id]:null,act=j===BR_ACT;return `<div class="xb-sl s${sideOf(j)}${act?' act':''}"><button class="xb-slb" data-v="s:${j}" aria-label="ช่อง ${lab(j)}">${p?`<img src="${p.img}" alt=""><span><b>${E(nm(p))}</b><small>${window.SQ?SQ.badge(p,14,'xb-nsq'):''}${lab(j)}${n>1&&j%n===0?' · หัวหน้า':''}</small></span>`:`<span class="em"><b>${lab(j)}</b><small>${act?'เลือกด้านล่าง':'ว่าง'}</small></span>`}</button>${p?`<button class="xb-slx" data-v="x:${j}" aria-label="ล้างช่อง">✕</button>`:`<button class="xb-slx" data-v="rs:${j}" aria-label="สุ่มช่องนี้">🎲</button>`}</div>`};
 const P=RGP[foc],k=kitOf(P),at=sel.indexOf(foc),un=unitOf(P),cs=callOf(P);
 const pls=RF?[]:[...new Set(pool.map(platOf).filter(Boolean))].sort((a,b)=>PLO.indexOf(a)-PLO.indexOf(b));if(PLF!=='all'&&!pls.includes(PLF))PLF='all';
 const fam={};pool.forEach(q=>{const b=famK(q);(fam[b]=fam[b]||[]).push(q)});
 const tile=p=>{const q=sel.indexOf(p.i),w=W[p.name]||0,fm=(fam[famK(p)]||[]).length;return `<button class="sp pk3-t xb-t${q>=0?' on s'+sideOf(q):''}${p.i===foc?' foc':''}" data-pl="${E(platOf(p))}" style="--rc:${(BR_CLS[brClassOf(p)]||{}).col||'#888'}" data-v="f:${p.i}" ${pkAttrs(p)}>${pkRole(p)}${favs.includes(p.i)?'<span class="pk3-fv">⭐</span>':''}<img src="${p.img}" alt="" loading="lazy"><b>${window.SQ?SQ.badge(p,16,'xb-nsq'):''}${E(nm(p))}</b><small>${E(unitOf(p)||k.t)}</small>${w?`<span class="pk3-w">🏆${w}</span>`:''}${q>=0?`<i class="xb-q s${sideOf(q)}">${lab(q)}</i>`:''}${fm>1?`<span class="xb-fm">◆${fm}</span>`:''}</button>`};
 const rec=brRecent().filter(i=>pool.some(p=>p.i===i));
 /* presentation for Realism (__OPM) and Brawl lives in js/charselect.js; '' = use the original markup below */
 const CX={realism:!!window.__OPM,rf:RF,E,RGP,P,foc,at,sel,n,act:BR_ACT,full,lab,sideOf,pool,fam:fam[famK(P)]||[],tile,pkAttrs,favs,platOf,famN:p=>(fam[famK(p)]||[]).length,pkBar,pls,PLF,SZ,BM,MD,W,tac:!!(window.__OPM&&tacOK()),nm,nm1,unitOf,callOf,isBeta,kitOf,stats:statsOf,hp:brHP,role:p=>{const C=G0('BR_CLS')||{},R=rolesOf(p);return [(C[R.c]||{}).n,R.c2&&(C[R.c2]||{}).n].filter(Boolean).join(' / ')},syn:()=>n===1?brMatchStrip(sel,n):`${brSynChips(sel.slice(0,n).filter(x=>x!=null).map(i=>RGP[i]))}${brMatchStrip(sel,n)}`},CV=window.CSEL?CSEL.html(CX):'';
 if(CV)simScr(CV);else simScr(`<div class="xb xb-sel"><div class="xb-top"><button class="xb-bk" data-v="back" aria-label="กลับเมนู">‹</button><div class="xb-ttl"><small>SQUAD SELECT</small><h2>เลือกกำลังพล</h2></div><div class="xb-mode">${[1,2,3,5,6].filter(x=>!SZ||SZ.includes(x)).map(x=>`<button data-v="n${x}" class="${n===x?'on':''}">${x}v${x}</button>`).join('')}${window.__OPM?'':`<button data-v="tour" title="ทัวร์นาเมนต์">🏆</button><button data-v="rush" title="Boss Rush">👑</button><button data-v="surv" title="Survival">🧟</button>`}</div></div>
  ${window.__OPM?`<p class="xb-md">🎖️ <b>OPERATION · ${E(window.__OPM.nm)}</b> · แผนที่ ${E(window.__OPM.mn)}</p>`:MD?`<div class="xb-modes">${BM.MODES.map(m=>`<button data-v="md:${m.k}" class="${m.k===MD.k?'on':''}"><i>${m.ic}</i>${E(m.n)}</button>`).join('')}</div><p class="xb-md">${E(MD.d)}${MD.k==='rk'?` · ยศปัจจุบัน <b>${E(BM.rank().n)}</b> ${BM.rank().p}/100 · ทีม B สุ่มให้อัตโนมัติ`:''}</p>`:''}
  ${false?`<button class="xb-tac${TACON?' on':''}" data-v="tac" role="switch" aria-checked="${TACON}"><i class="xb-tk"><b></b></i><span><b>REALISM <em>${TACON?'เปิด':'ปิด'}</em></b><small>${TACON?'ยิงจริง กระสุนจำกัด ไม่มีสกิล · ใช้ชุดอาวุธที่คุณสร้าง':'เปิดโหมดยิงปืนสมจริง คุมตัวเองได้ มีกระสุนและแผลจริง'}</small></span><u>🔫</u></button>`:''}
  <div class="xb-strip"><div class="xb-side">${[...Array(n)].map((_,j)=>slot(j)).join('')}</div><span class="xb-vs">VS</span><div class="xb-side">${[...Array(n)].map((_,j)=>slot(n+j)).join('')}</div></div>
  ${n===1?brMatchStrip(sel,n):`${brSynChips(sel.slice(0,n).filter(x=>x!=null).map(i=>RGP[i]))}${brSynChips(sel.slice(n).filter(x=>x!=null).map(i=>RGP[i]))}${brMatchStrip(sel,n)}`}
  <div class="xb-prev"><div class="xb-ph"><img src="${P.img}" alt=""><span class="xb-st ${at>=0?'in':'pv'}">${at>=0?`● ลงสนาม · ${lab(at)}`:'◌ พรีวิว'}</span>${isBeta(P)?'<span class="xb-beta">BETA</span>':''}</div><div class="xb-pd"><small class="xb-cs">${E(un||'')}${cs&&un?' · ':''}${E(cs)}</small><b class="xb-pn">${E(nm1(P.name))}</b><small class="xb-kt">${E(k.t)}${isBeta(P)?'':` · ❤️ ${brHP(P)}`} · 🏆 ${W[P.name]||0}</small><div class="xb-rbs">${roleBadges(P)}</div>${bars(P)}
   ${(fam[famK(P)]||[]).length>1?`<div class="xb-vr">${fam[famK(P)].map(q=>{const qa=sel.indexOf(q.i);return `<button data-v="vf:${q.i}" class="${q.i===foc?'on':''}${qa>=0?' fld':''}" aria-label="ร่าง ${E(nm1(q.name))}${qa>=0?' · ลงสนามอยู่':''}"><img src="${q.img}" alt="">${qa>=0?'<i>●</i>':''}</button>`}).join('')}<small>${fam[famK(P)].length} ร่าง · แตะเพื่อใช้ร่างนี้ลงสนาม</small></div>`:''}
   <div class="xb-kit"><span>${k.wp.ic} ${E(k.wp.n)}</span><span>${k.ab.ic} ${E(k.ab.n)}</span><span>${k.ul.ic} ${E(k.ul.n)}</span></div>
   <button class="xb-btn${at>=0?'':' pri'}" data-v="a:${foc}">${at>=0?`✕ เอาออกจาก ${lab(at)}`:`เลือก → ${lab(BR_ACT)}`}</button></div></div>
  ${pls.length>1?`<div class="xb-pl" role="tablist">${['all',...pls].map(w=>`<button data-plt="${E(w)}" class="${PLF===w?'on':''}">${w==='all'?'ทุกหมวด':E(w)}</button>`).join('')}</div>`:''}
  ${pkBar()}
  ${rec.length?`<div class="pk3-rec"><span>🕘 ล่าสุด</span>${rec.map(i=>`<button data-v="f:${i}"><img src="${RGP[i].img}" alt=""></button>`).join('')}</div>`:''}
  <div class="sim-pick pk3-grid xb-grid${PLF!=='all'?' plf':''}" data-plf="${E(PLF)}">${pool.map(tile).join('')}</div>
  <div class="xb-bot"><button class="xb-btn" data-v="rnd">🎲 สุ่มทั้งหมด</button><button class="xb-btn pri" data-v="go" ${!full?'disabled':''}>${window.__OPM&&tacOK()?'ต่อไป · ชุดอาวุธ (OPERATION)':'ต่อไป · ชุดปฏิบัติการ'} (${sel.filter(x=>x!=null).length}/${2*n})</button></div>
  <div class="xb-hint"><span><kbd>↵</kbd>ต่อไป</span><span><kbd>R</kbd>สุ่ม</span><span><kbd>Esc</kbd>เมนู</span></div></div>`);
 pkWire(arBody);
 const grid=arBody.querySelector('.xb-grid');const plStyle=()=>{grid.classList.toggle('plf',PLF!=='all');grid.dataset.plf=PLF;grid.querySelectorAll('.xb-t').forEach(t=>t.classList.toggle('plh',PLF!=='all'&&t.dataset.pl!==PLF))};plStyle();
 arBody.querySelectorAll('[data-plt]').forEach(b=>b.onclick=()=>{PLF=b.dataset.plt;LSs('brPlt',PLF);arBody.querySelectorAll('[data-plt]').forEach(x=>x.classList.toggle('on',x===b));plStyle()});
 if(keep)arBody.scrollTop=keepY;if(CV)CSEL.after(CX);
 const nextEmpty=()=>{const e=sel.findIndex(x=>x==null);if(e>=0)BR_ACT=e};
 const put=i=>{const q=sel.indexOf(i);if(q>=0){sel[q]=null;BR_ACT=q;return}const f2=sel.findIndex(x=>x!=null&&famK(RGP[x])===famK(RGP[i]));if(f2>=0){sel[f2]=i;return}sel[BR_ACT]=i;nextEmpty()};
 keyNav({Enter:'go',r:'rnd',R:'rnd',Escape:'back'});
 simWait().then(v=>{keyOff();if(v.startsWith('md:')){BM.setMode(v.slice(3));return brPick(sel,1)}if(v.startsWith('vf:')){const i=+v.slice(3),f2=sel.findIndex(x=>x!=null&&famK(RGP[x])===famK(RGP[i]));if(f2>=0){sel[f2]=i;BR_ACT=f2;}else{sel[BR_ACT]=i;nextEmpty()}BR_FOC=i;return brPick(sel,1)}if(MD&&MD.k==='ar'&&(v==='go'||v==='rnd')){const r=brRnd(3);brRecentAdd(r);return brIntro(r)}if(v==='back'){BR_FOC=null;if(window.__OPM){TACON=false;const q=window.__OPM;window.__OPM=null;return window.OPHUB('qm')}return menu()}if(v==='tour')return trStart();if(v==='rush')return rushStart();if(v==='surv')return svPick();
  if(v.startsWith('fac:')&&RF){RF.setSide(RSIDE,v.slice(4));BR_FOC=null;return brPick(sel,1)}if(v.startsWith('rs:')){RSIDE=+v.slice(3)<n?0:1;const j=+v.slice(3),un9=new Set(sel.filter(x=>x!=null).map(x=>famK(RGP[x]))),c=(RF?every.filter(p=>RF.fits(p,j<n?0:1)&&!un9.has(famK(p))):pool).filter(p=>!sel.includes(p.i));if(c.length){sel[j]=rgPick(c).i;BR_FOC=sel[j]}nextEmpty();return brPick(sel,1)}
  if(v[0]==='n'&&v.length===2){BR_N=+v[1];LSs('brN',BR_N);BR_ACT=0;return brPick(sel)}
  if(v==='tac'){TACON=!TACON;LSs('brTact',TACON?'1':'0');return brPick(sel,1)}if(v==='rnd'){const r=RF?RF.draw(every,n):brRnd(n);if(n===1&&SUP_ON)supRnd(r);brRecentAdd(r);return goNext(r,sel)}
  if(v==='go'){if(!full)return brPick(sel,1);brRecentAdd(sel);return goNext(sel.slice(),sel)}
  const full9=()=>{if(RF&&!sel.some((x,j)=>x==null&&(j<n?0:1)===RSIDE)&&sel.some(x=>x==null)){RSIDE=1-RSIDE;BR_FOC=null}};if(/^(s|x|rs):/.test(v))RSIDE=+v.split(':')[1]<n?0:1;
  if(v.startsWith('s:')){BR_ACT=+v.slice(2);if(sel[BR_ACT]!=null)BR_FOC=sel[BR_ACT];return brPick(sel,1)}
  if(v.startsWith('x:')){const j=+v.slice(2);sel[j]=null;BR_ACT=j;return brPick(sel,1)}
  if(v.startsWith('f:')){const i=+v.slice(2);BR_FOC=i;if(sel.indexOf(i)<0&&sel[BR_ACT]==null){put(i);full9()}return brPick(sel,1)}
  if(v.startsWith('a:')){const was=sel.includes(+v.slice(2));put(+v.slice(2));if(!was)full9();return brPick(sel,1)}
  return brPick(sel,1)})};

/* keyboard helper for xb screens (PC) */
/* Tactical switch (Brawl): on → gunsmith step first, off → straight to the perk screen as before */
let TACON=false;
const tacOK=()=>!!(window.OPS&&window.OPS.tactical);
/* did the player get here with a finger? (last real pointer wins; media queries only when nothing was pressed yet) */
let LASTPT='';try{addEventListener('pointerdown',e=>{if(e.isTrusted&&e.pointerType)LASTPT=e.pointerType},{capture:true,passive:true})}catch(e){}
function rlmTouch(){if(LASTPT==='touch')return true;if(LASTPT==='mouse'||LASTPT==='pen')return false;try{return matchMedia('(pointer:coarse)').matches||((navigator.maxTouchPoints||0)>0&&!matchMedia('(any-pointer:fine)').matches)}catch(e){return false}}
function rlmLaunch(ids,n,back){const O=window.OPS;window.OPS_ON=0;
 if(!O||!O.kit||!O.reward){alert('Operation ต้องใช้ opx.js เวอร์ชันล่าสุด (v10) · ลองรีเฟรชหน้าแบบล้างแคช');return brPick(back.slice(),1)}
 const mk0=(window.__OPM||{}).k||'tdm';let bIds=ids.slice(n);if((mk0==='ffa'||mk0==='gg')&&typeof RGP!=='undefined'){const used=new Set(ids),pool=RGP.map((p,i)=>i).filter(i=>!used.has(i)&&RGP[i]&&(!O.okP||true));for(let q=pool.length-1;q>0;q--){const r=Math.floor(Math.random()*(q+1));[pool[q],pool[r]]=[pool[r],pool[q]]}const z=RZ();if(z){/* nobody twice, and no third side */const u=new Set(ids.map(i=>z.key(RGP[i])));bIds=bIds.concat(pool.filter(i=>{const k=z.key(RGP[i]);if(!z.fits(RGP[i],1)||u.has(k))return false;u.add(k);return true}).slice(0,6))}else bIds=bIds.concat(pool.slice(0,6))}
 const cfg={n,A:ids.slice(0,n).map((i,k)=>O.kit(i,0)),B:bIds.map(i=>O.kit(i,1)),mode:mk0,map:(window.__OPM||{}).map||'yard',col:!!(window.__OPM||{}).col,ev:!!(window.__OPM||{}).ev,nv:(window.__OPM||{}).nv};
 if(!document.getElementById('rlm-st')){const st=document.createElement('style');st.id='rlm-st';st.textContent='html.rlm-on #a49p,html.rlm-on #bpXP,html.rlm-on #g49chatBtn{display:none!important}html.rlm-on,html.rlm-on body{overflow:hidden!important}';   /* nothing from the page may sit over the match and swallow touches */document.head.appendChild(st)}document.documentElement.classList.add('rlm-on');
 let f=document.getElementById('rlm-fr');if(f)f.remove();f=document.createElement('iframe');f.id='rlm-fr';f.src=(function(){try{const t=rlmTouch()?'&touch=1':'',d=/[?&]rlmdiag=1/.test(location.search)?'&diag=1':'';return window.rlmPhaser()?'realism/play.html?v=18'+t+d:'realism.html?v=37'+t}catch(e){return'realism.html?v=37'}})();f.setAttribute('allow','autoplay');
 f.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:99999;background:#080a0d';document.body.appendChild(f);
 const on=e=>{const d=e.data;if(!d||!d.rlm||e.source!==f.contentWindow)return;
  if(d.rlm==='ready')f.contentWindow.postMessage({rlm:'start',cfg},'*');
  else if(d.rlm==='end'){try{O.reward(d.res)}catch(x){}try{window.__OPM&&window.__OPM.onEnd&&window.__OPM.onEnd(d.res)}catch(x){}}
  else if(d.rlm==='loadout'){const pid=ids[0],back2=()=>{f.style.display='';const k=O.kit(pid,0);if(k)f.contentWindow.postMessage({rlm:'kit',kit:k.kit},'*')};f.style.display='none';try{O.tactical([pid],1,back2,()=>{f.style.display=''})}catch(x){f.style.display=''}}
  else if(d.rlm==='exit'){removeEventListener('message',on);f.remove();document.documentElement.classList.remove('rlm-on');BR_FOC=null;brPick(back.slice(),1)}};
 addEventListener('message',on)}
function goNext(ids,back){const BM=window.BRM,MD=BM?BM.mod(BM.mode()):null;window.OPS_ON=0;
 if(window.__OPM&&tacOK()){const n=ids.length/2;return window.OPS.tactical(ids,n,()=>rlmLaunch(ids,n,back),()=>{BR_FOC=null;brPick(back.slice(),1)})}
 return brIntro(ids)}
let KH=null;function keyNav(map){keyOff();KH=e=>{if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;if(document.getElementById('g49set'))return;const v=map[e.key];if(!v)return;const b=arBody.querySelector(`[data-v="${v}"]`);if(b&&!b.disabled){e.preventDefault();b.click()}};document.addEventListener('keydown',KH)}
function keyOff(){if(KH)document.removeEventListener('keydown',KH);KH=null}

/* ============ 2 · LOADOUT (replaces brIntro / brTeamIntro) ============ */
let LF=0,LT=1,KY=null;
brTeamIntro=ids=>brIntro(ids);
brIntro=function(ids){const n=ids.length/2,P=ids.map(i=>RGP[i]);arRound.textContent='🎯 ชุดปฏิบัติการ';if(LF>=P.length)LF=0;
 const p=P[LF],k=kitOf(p),sel=perksOf(p),pk=PERK_ON(),hpM=LONG_ON()?1.6:1;
 const tab=(q,j)=>`<button class="xb-ft s${j<n?0:1}${j===LF?' on':''}" data-v="lf:${j}"><img src="${q.img}" alt=""><span>${E(nm(q))}</span></button>`;
 const CT=D.CAT,sp=specOf(sel),SP=sp&&D.SPEC[sp];
 const pslot=t=>{const P0=PK[t][sel[t]];return `<button class="xb-ps${t===LT?' on':''}" style="--cc:${CT[P0.c].col}" data-v="lt:${t}">${ico(P0,t,34,'','selected')}<span><small>เพิร์ก ${t+1} · ${D.TN[t]} · <i class="xb-cc">${CT[P0.c].n}</i></small><b>${E(P0.n)}</b></span><em>${t?`T+0:${TT[t]}`:'ทันที'}</em></button>`};
 const popt=(P0,j)=>{const ok=okFor(P0,p);return `<button style="--cc:${CT[P0.c].col}" class="xb-po${sel[LT]===j?' on':''}${ok?'':' lk'}" data-v="${ok?'pk:'+j:'lk'}"${ok?'':' aria-disabled="true"'}>${ok?ico(P0,LT,30,'',sel[LT]===j?'selected':'default'):ico(P0,LT,30,'','locked')}<span><b>${E(P0.n)} <i class="xb-cd">${CT[P0.c].n}</i></b><small>${ok?E(P0.d):(P0.only==='r'?'เฉพาะระยะไกล':'เฉพาะระยะประชิด')}</small></span></button>`};
 const sideHP=s=>P.slice(s*n,s*n+n).reduce((a,q)=>a+Math.round(brHP(q)*hpM),0);
 simScr(`<div class="xb xb-load"><div class="xb-top"><button class="xb-bk" data-v="swap" aria-label="เปลี่ยนตัว">‹</button><h2>ชุดปฏิบัติการ</h2><span class="xb-tag">${n}v${n} · BRAWL</span></div>
  <div class="xb-fts"><div>${P.slice(0,n).map((q,j)=>tab(q,j)).join('')}</div><span class="xb-vs">VS</span><div>${P.slice(n).map((q,j)=>tab(q,n+j)).join('')}</div></div>
  ${n>1?`<div class="xb-tm"><span class="s0">ทีม A · ❤️ ${sideHP(0)}</span><span class="s1">ทีม B · ❤️ ${sideHP(1)}</span></div>${brSynChips(P.slice(0,n))}${brSynChips(P.slice(n))}`:brMatchStrip(ids,1)}
  <div class="xb-cols"><div class="xb-lc"><div class="xb-prev s${LF<n?0:1}"><div class="xb-ph"><img src="${p.img}" alt="">${isBeta(p)?'<span class="xb-beta">BETA</span>':''}</div><div class="xb-pd"><small class="xb-cs">${E(unitOf(p))}${callOf(p)&&unitOf(p)?' · ':''}${E(callOf(p))}</small><b class="xb-pn">${E(nm1(p.name))}</b><small class="xb-kt">${E(k.t)}${isBeta(p)?'':` · ❤️ ${Math.round(brHP(p)*hpM)}`}${k.sp&&k.sp!==1?` · 💨×${k.sp}`:''}</small><div class="xb-rbs">${roleBadges(p)}</div>${bars(p,pk?perkAdd(p,sel):[0,0,0])}</div></div>
  <div class="xb-h">อุปกรณ์</div>
  <div class="xb-row"><i>${k.wp.ic}</i><span><small>อาวุธ${window.brWkN?' · '+E(brWkN(k.wp)):(G0('BR_WK')||{})[k.wp.k]?' · '+E((G0('BR_WK')||{})[k.wp.k]):''}</small><b>${E(k.wp.n)}</b><em>${brWpD(k.wp)}</em></span></div>
  <div class="xb-row"><i>${k.ab.ic}</i><span><small>สกิล · ทุก ${k.ab.cd}s</small><b>${E(k.ab.n)}</b><em>${k.ab.d||brED(k.ab.e)}</em></span></div>
  <div class="xb-row"><i>${k.ul.ic}</i><span><small>อัลติ</small><b>${E(k.ul.n)}</b><em>${k.ul.d||brED(k.ul.e)}</em></span></div>
  ${brPassives(k).map(([a,b])=>`<div class="xb-row ps"><i>🔷</i><span><small>พาสซีฟ</small><b>${a}</b><em>${b}</em></span></div>`).join('')}
  </div><div class="xb-rc"><div class="xb-h">เพิร์ก <button class="xb-sw${pk?' on':''}" data-v="pkT">${pk?'เปิด':'ปิด'}</button>${pk?`<button class="xb-mini" data-v="pkR">🎲 สุ่มเพิร์ก</button>${n>1?'<button class="xb-mini" data-v="pkC">คัดลอกให้ทั้งทีม</button>':''}`:''}</div>
  ${pk?`<div class="xb-spec${SP?'':' none'}"><div class="xb-oct" style="--c1:${CT[PK[0][sel[0]].c].col};--c2:${CT[PK[1][sel[1]].c].col};--c3:${CT[PK[2][sel[2]].c].col}"><i>${SP?SP.ic:'◇'}</i></div><div class="xb-spt"><small>${SP?E(SP.en):'NO SPECIALTY'}</small><b>${SP?E(SP.n):'ยังไม่มีความถนัด'}</b><em>${SP?E(SP.d):'เลือกเพิร์กสีเดียวกัน 3 อย่าง หรือผสม 2 สี (สีละ 1–2 อย่าง) เพื่อรับโบนัส'}</em><span class="xb-leg">${Object.values(CT).map(c=>`<i style="--cc:${c.col}">${c.n}</i>`).join('')}</span></div></div><div class="xb-pss">${[0,1,2].map(pslot).join('')}</div><div class="xb-pos"><div class="xb-poh">${D.TN[LT]} · ${LT?`ทำงานที่ T+0:${TT[LT]} (เร็วขึ้นเมื่อทำหรือรับดาเมจ)`:'ทำงานตั้งแต่เริ่ม'}</div>${PK[LT].map(popt).join('')}</div>`:'<p class="xb-off">ปิดเพิร์กอยู่ · ทุกคนสู้ด้วยค่าพื้นฐาน</p>'}
  ${window.BRM?(()=>{const M=BRM.mod(BRM.mode()),cm=BRM.cmd(),so=BRM.stk(),SL=BRM.sel();return `<div class="xb-h">โหมด · ${M.ic} ${E(M.n)}</div><p class="xb-off">${E(M.d)}</p>
   <div class="xb-h">ผู้บังคับการทีม A <button class="xb-sw${cm?' on':''}" data-v="cmdT">${cm?'เปิด':'ปิด'}</button></div><p class="xb-off">${cm?'คุณสั่งการทีม A: คำสั่ง · กดอัลติเอง · กดใช้สตรีคเอง · ข้อมูลคูลดาวน์ศัตรูถูกซ่อน (UAV เปิดดูได้)':'ทั้งสองทีมเป็น AI · ดูการต่อสู้อย่างเดียว'}</p>
   <div class="xb-h">สตรีค <button class="xb-sw${so?' on':''}" data-v="stkT">${so?'เปิด':'ปิด'}</button>${so?`<span class="xb-sk-n">เลือก ${SL.length}/3</span>`:''}</div>
   ${so?`<div class="xb-sks">${BRM.STREAKS.map((S,j)=>{const ok=BRM.stkOK(j);return `<button class="xb-sk${SL.includes(j)?' on':''}${ok?'':' lk'}" data-v="${ok?'sk:'+j:'lk'}"><i>${ok?S.ic:'🔒'}</i><span><b>${E(ok?S.n:'???')}</b><small>${E(ok?S.d:'ลับ · ชนะด้วยรัญชน์ 1 ครั้ง')}</small></span><em>${S.c}</em></button>`}).join('')}</div><p class="xb-off">ได้แต้มจากดาเมจ การล้มศัตรู และเป้าหมาย · ใช้แล้วแต้มลด · เปิดสตรีคแล้วกล่องบัฟจะไม่ดรอป</p>`:''}`})():''}
  ${n===1?`<div class="xb-h">ซัพพอร์ต <button class="xb-sw${SUP_ON?' on':''}" data-v="spT">${SUP_ON?'เปิด':'ปิด'}</button></div>${SUP_ON?`<div class="ar-row" style="gap:6px;margin:6px 0">${supBtn(0,ids)}${supBtn(1,ids)}</div>`:''}`:''}
  ${window.MAN?`<div class="ac-btns" style="margin:6px 0 0">${MAN.introBtns()}</div>${MAN.introNote()}`:''}
  ${brRulesRow()}</div></div>
  <div class="xb-bot"><button class="xb-btn" data-v="flip">⇄ สลับฝั่ง</button><button class="xb-btn" data-v="rnd">🎲 คู่ใหม่</button><button class="xb-btn pri wide" data-v="go">ต่อไป · พื้นที่ปฏิบัติการ</button></div>
  <div class="xb-hint"><span><kbd>Tab</kbd>คนถัดไป</span><span><kbd>1-3</kbd>ช่องเพิร์ก</span><span><kbd>↵</kbd>ต่อไป</span><span><kbd>Esc</kbd>กลับ</span></div></div>`);
 if(KY!=null){arBody.scrollTop=KY;KY=null}
 keyNav({Enter:'go',Escape:'swap',Tab:`lf:${(LF+1)%P.length}`,'1':'lt:0','2':'lt:1','3':'lt:2'});
 simWait().then(v=>{keyOff();if(!['go','flip','rnd','swap'].includes(v)&&!v.startsWith('lf:'))KY=arBody.scrollTop;if(window.MAN&&MAN.introAct(v,()=>brIntro(ids)))return;
  if(v.startsWith('lf:')){LF=+v.slice(3);return brIntro(ids)}if(v.startsWith('lt:')){LT=+v.slice(3);return brIntro(ids)}
  if(v.startsWith('pk:')){setPerk(p,LT,+v.slice(3));if(LT<2)LT++;return brIntro(ids)}if(v==='lk')return brIntro(ids);
  if(v==='pkT'){LSs('brPerkOn',pk?'0':'1');return brIntro(ids)}if(v==='cmdT'){LSs('brCmd',BRM.cmd()?'0':'1');return brIntro(ids)}if(v==='stkT'){LSs('brStk',BRM.stk()?'0':'1');return brIntro(ids)}if(v.startsWith('sk:')){const j=+v.slice(3),L=BRM.sel();BRM.setStreaks(L.includes(j)?L.filter(x=>x!==j):L.length<3?L.concat(j):L.slice(1).concat(j));return brIntro(ids)}if(v==='pkR'){rndPerks(p);return brIntro(ids)}
  if(v==='pkC'){const s=perksOf(p),S=LF<n?P.slice(0,n):P.slice(n);S.forEach(q=>[0,1,2].forEach(t=>{if(okFor(PK[t][s[t]],q))setPerk(q,t,s[t])}));return brIntro(ids)}
  if(v.startsWith('r:')){brRuleSet(v);return brIntro(ids)}
  if(v==='spT'){SUP_ON=SUP_ON?0:1;LSs('supOn',SUP_ON);return brIntro(ids)}
  if(v==='sp0'||v==='sp1'){const sd=+v[2];return supPick(`🤝 ซัพพอร์ตฝั่ง${sd?'B':'A'}`,ids.concat(SUP_SEL[1-sd]!=null?[SUP_SEL[1-sd]]:[]),SUP_SEL[sd],i=>{SUP_SEL[sd]=i;supSave();brIntro(ids)})}
  if(v==='go')return mapSel(ids);
  if(v==='flip'){if(n===1){SUP_SEL=[SUP_SEL[1],SUP_SEL[0]];supSave()}LF=LF<n?LF+n:LF-n;return brIntro(ids.slice(n).concat(ids.slice(0,n)))}
  if(v==='rnd'){const r=brRnd(n);if(n===1&&SUP_ON)supRnd(r);LF=0;return brIntro(r)}
  BR_N=n;brPick(ids.slice())})};

/* ============ 3 · MAP SELECT ============ */
const MIMG=k=>`img/map/${k}.jpg`;
function mapPrev(k){const M=BR_MAPS[k];return `<div class="xb-mpv" style="--mb:${M.bg||'#334'}"><span class="xb-mic">${M.ic}</span><img src="${MIMG(k)}" alt="" onerror="this.remove()"></div>`}
function lv(n,c){return `<i class="xb-lv">${[0,1,2].map(i=>`<b class="${i<n?'on':''}" style="${i<n?`background:${c}`:''}"></b>`).join('')}</i>`}
function mapSel(ids){arRound.textContent='🗺️ พื้นที่ปฏิบัติการ';try{BVAR.css()}catch(e){}const keys=Object.keys(BR_MAPS),cur=BR_MAP==='rnd'||!BR_MAPS[BR_MAP]?'rnd':BR_MAP,fair=FAIR_ON();
 const k=cur==='rnd'?null:cur,M=k&&BR_MAPS[k],L=k&&D.LORE[k];
 const pool=fair?keys.filter(x=>D.FAIR.includes(x)):keys;
 simScr(`<div class="xb xb-map"><div class="xb-top"><button class="xb-bk" data-v="back" aria-label="กลับ">‹</button><h2>พื้นที่ปฏิบัติการ</h2><span class="xb-tag">${keys.length} แผนที่</span></div>
  <div class="xb-cols"><div class="xb-lc">${k?`<div class="xb-mhero">${mapPrev(k)}<div class="xb-mcap"><small>GRID ${String(keys.indexOf(k)+1).padStart(2,'0')}${D.FAIR.includes(k)?' · ยุติธรรม':''}</small><b>${M.ic} ${E(M.n)}</b></div></div>
   ${L?`<p class="xb-lore">${E(L[1])}</p>`:''}<p class="xb-rule">${E(M.d)}</p>
   <div class="xb-mst"><span>ขนาด</span>${lv(M.sz>=680?3:M.sz>=600?2:1,'#f2a93b')}<span>ที่กำบัง</span>${lv(D.CV[k]||0,'#f2a93b')}<span>อันตราย</span>${lv(D.HZ[k]||0,'#e24b4a')}</div>${window.BAREN?BAREN.btn(k):''}`
  :`<div class="xb-mhero rnd"><div class="xb-mpv" style="--mb:#1b2128"><span class="xb-mic">🎲</span></div><div class="xb-mcap"><small>สุ่มทุกแมตช์</small><b>🎲 สุ่มแผนที่</b></div></div><p class="xb-rule">สุ่มจาก ${pool.length} แผนที่${fair?' (เฉพาะแผนที่ยุติธรรม)':''}</p>`}
  </div><div class="xb-rc"><div class="xb-h">สุ่มเฉพาะแผนที่ยุติธรรม <button class="xb-sw${fair?' on':''}" data-v="fair">${fair?'เปิด':'ปิด'}</button></div>
  <div class="xb-mg"><button class="xb-mt${cur==='rnd'?' on':''}" data-v="m:rnd"><span class="xb-mpv" style="--mb:#1b2128"><span class="xb-mic">🎲</span></span><b>สุ่ม</b></button>${keys.map(x=>{const m=BR_MAPS[x];return `<button class="xb-mt${cur===x?' on':''}${fair&&!D.FAIR.includes(x)?' uf':''}" data-v="m:${x}">${mapPrev(x)}<b>${m.ic} ${E(m.n)}</b></button>`}).join('')}</div></div></div>
  <div class="xb-bot"><button class="xb-btn" data-v="back">‹ ชุดปฏิบัติการ</button><button class="xb-btn pri wide" data-v="go">เริ่มปฏิบัติการ</button></div>
  <div class="xb-hint"><span><kbd>R</kbd>สุ่ม</span><span><kbd>↵</kbd>เริ่ม</span><span><kbd>Esc</kbd>กลับ</span></div></div>`);
 if(KY!=null){arBody.scrollTop=KY;KY=null}
 keyNav({Enter:'go',Escape:'back',r:'m:rnd',R:'m:rnd'});
 simWait().then(v=>{keyOff();if(v.startsWith('m:')||v==='fair')KY=arBody.scrollTop;if(v==='back')return brIntro(ids);if(v==='fair'){LSs('brFair',fair?'0':'1');return mapSel(ids)}
  if(v.startsWith('m:')){BR_MAP=v.slice(2);LSs('brMap',BR_MAP);return mapSel(ids)}
  if(v==='go'){SER=null;return window.BRM?BRM.start(ids):brFight(ids)}return mapSel(ids)})}
window.brMapSel=mapSel;
const _mk=brMapKey;brMapKey=function(k){const kk=k||BR_MAP;if(kk==='rnd'&&FAIR_ON()){const L=D.FAIR.filter(x=>BR_MAPS[x]);if(L.length)return rgPick(L)}return _mk.apply(this,arguments)};

/* ============ 4 · ENGINE: perks · longer brawl · hybrid heal ============ */
const normal=o=>!(o&&(o.tour||o.rush||o.surv||o.daily||o.net||o.replay));
const _fight=brFight;brFight=function(ids,o={}){const r=_fight.apply(this,arguments);try{setup(BR,o||{})}catch(e){console.warn('brx',e)}return r};
function setup(B,o){if(!B||B.sim)return;B.bx=1;const nrm=normal(o)&&B.custom;
 B.f.forEach(f=>{const R=rolesOf(f.p);f.hyb=R.hyb});
 if(nrm&&LONG_ON())B.f.forEach(f=>{f.mx=Math.round(f.mx*1.6);f.hp=f.mx});
 B.pkOn=nrm&&PERK_ON();
 if(B.pkOn)B.f.forEach(f=>{if(f.p.npc)return;f.pk=(BRX.ovr&&BRX.ovr[f.p.name])||perksOf(f.p);f.pkA=[0,0,0];f.pkT=0;f.pkB=0;f.pkN=0;f.pkLog=[];f.spec=specOf(f.pk)});
 if(B.hud)B.f.forEach((f,k)=>{const h=B.hud[k];if(!h||!h.el||!f.pk)return;const d=document.createElement('div');d.className='xb-hl';d.innerHTML=`<i class="ln"><b></b></i>${f.pk.map((j,t)=>`<span class="nd t${t}" style="left:${t*50}%">${ico(PK[t][j],t,20)}</span>`).join('')}`;h.el.after(d);h.pl=d;h.pln=d.querySelector('.ln b');h.pnd=[...d.querySelectorAll('.nd')]});
 const st=document.querySelector('.ar-wrap.br');if(st)st.classList.add('xb-arena');
 vsCount()}
function act(B,f,t){f.pkA[t]=1;const P=PK[t][f.pk[t]];f.pkFl=B.time;f.pkLog.push(P.n);
 switch(P.k){case'armor':f.pkDR=.08;break;case'run':f.sp*=1.1;break;case'tough':{const a=Math.round(f.mx*.08);f.mx+=a;f.hp+=a;break}case'regen':f.pkReg=3;break;case'dodge':f.pkDodge=.08;break;case'flak':f.pkFlak=.4;break;case'cold':f.pkCold=1;break;case'sprint':f.pkSpr=1;f.lastC=B.time||0;break;case'alert':f.pkAl=1;break;case'hard':f.pkHard=1;break;case'overkill':f.pkOver=1;if(f.xle)f.xle.n++;if(f.xta)f.xta.n++;break;case'demo':f.pkDemo=1;break;case'ghost':f.xghost=1;break;case'scav':f.pkScav=1;break;case'quiet':f.pkQuiet=1;break;
  case'rof':f.bAspd=(f.bAspd||1)/1.15;break;case'aim':f.w=Object.assign({},f.w,{spd:(f.w.spd||320)*1.12},f.w.r&&f.w.r<900?{r:f.w.r*1.12}:{});break;case'cqc':f.bDmg=(f.bDmg||1)*1.12;break;case'reload':f.pkRl=1;break;case'ultc':f.bUlt=(f.bUlt||1)*1.15;break;
  case'team':B.f.filter(x=>x.s===f.s&&x.hp>0&&!x.bench).forEach(x=>x.sh=Math.min(300,(x.sh||0)+80));break;
  case'hawk':f.pkHawk=1;break;case'sixth':f.pkSix=1;break;case'track':f.pkTrack=1;break;case'intel':f.pkIntel=1;break;case'informant':f.pkInf=1;break;
  case'undying':f.pkUnd=1;break;case'hunt':f.pkHunt=1;break;case'medic':f.pkMed=1;break;case'rage':f.pkRage=1;break;case'reflect':f.pkRef=.15;break;case'final':f.pkFin=1;break;case'skin':f.pkSkin=1;break;case'adren':f.pkAdr=1;f.adK=(f.kos||[]).length;break;case'bond':f.pkBond=1;break;case'pierce':f.pkPrc=1;break;case'opener':f.pkOpn=1;break;case'quicksig':f.pkQs=1;break;case'leader':f.pkLead=1;break;case'follow':f.pkFol=1;break;case'scout':B.f.filter(x=>x.s!==f.s&&x.hp>0).forEach(x=>x.pkExp=(B.time||0)+4);break;case'encircle':f.pkEnc=1;break;case'revenge':f.pkRev=1;{const fl=B.f.filter(y=>y.s===f.s&&y!==f&&y.hp<=0).length;if(fl)f.ult=Math.min(100,(f.ult||0)+30*fl)}break;case'lastst':f.pkLast=1;break;case'surge':f.pkSrg=1;f.srU=f.ulN||0;break;case'rescuer':f.pkRes=1;B.f.filter(y=>y.s===f.s&&y.hp>0&&!y.off).forEach(y=>brHeal(y,y.mx*.12));break}
 try{brPop(f.x,f.y-f.r-34,'◆ '+P.n,TC[t],15);brFeed(`📻 ${nm1(f.p.name)}: ${P.n} ทำงาน`)}catch(e){}}
const _step=brStep;brStep=function(dt){const r=_step.apply(this,arguments);try{const B=BR;if(B&&B.pkOn&&!B.over)B.f.forEach(f=>{if(!f.pk||f.hp<=0||f.bench||f.off)return;f.pkT+=dt;const g=f.pkT+f.pkB;f.pkG=g;
  for(let t=0;t<3;t++)if(!f.pkA[t]&&g>=TT[t])act(B,f,t);
  if(f.pkReg){f.pkReg-=dt;if(f.pkReg<=0){f.pkReg=3;brHeal(f,f.mx*.01)}}
  if(f.pkRl&&f.abT>0)f.abT-=dt*.136;
  if(f.pkHard&&f.st){for(const k of ['stun','frz','sil','err','conf','dis','slp','slow'])if(f.st[k]>0)f.st[k]=Math.max(0,f.st[k]-dt*1.5)}
  if(f.pkSpr){const idle=(B.time||0)-(f.lastC||0)>4;if(idle&&!f.sprOn){f.sprOn=1;f.sp*=1.25;brPop(f.x,f.y-f.r-30,'💨 สปรินต์','#e24b4a',13)}else if(!idle&&f.sprOn){f.sprOn=0;f.sp/=1.25}}
  if(f.pkMed===1&&f.hp<f.mx*.4){f.pkMed=2;f.pkN++;brHeal(f,f.mx*.1);brFeed(`📻 ${nm1(f.p.name)}: พยาบาลสนาม!`)}
  if(f.spec==='e'){if(f.eT>0){f.eT-=dt;if(f.eT<=0){f.sp/=1.15;f.bDmg=(f.bDmg||1)/1.1}}else if((f.dealt||0)-(f.eD||0)>=400||(f.kos||[]).length>(f.eK||0)){f.eD=f.dealt||0;f.eK=(f.kos||[]).length;f.eT=5;f.sp*=1.15;f.bDmg=(f.bDmg||1)*1.1;brHeal(f,f.mx*.05);brPop(f.x,f.y-f.r-30,'⚔️ บุกตะลุย!','#e24b4a',15)}}
  if(f.spec==='es'&&(f.ulN||0)>(f.esU||0)){f.esU=f.ulN;f.sh=Math.min(300,(f.sh||0)+80);if(B.xsp)B.xsp[f.s]=Math.min(15,B.xsp[f.s]+2);brPop(f.x,f.y-f.r-30,'♟️ +2','#3fb950',15)}
  if(f.spec&&!f.mnOn){f.mnOn=1;const L=f.spec.length,k=(L===1||['er','es','rs'].includes(f.spec))?0:L===2?1.5:1;if(f.spec==='d')f.mnDR=.1;if(k)[...f.spec].forEach(c=>{if(c==='e')f.bDmg=(f.bDmg||1)*(1+.05*k);else if(c==='r')f.mnDodge=(f.mnDodge||0)+.03*k;else if(c==='s')f.bUlt=(f.bUlt||1)*(1+.08*k);else if(c==='d')f.mnDR=(f.mnDR||0)+.04*k;else if(c==='t')f.mnHeal=(f.mnHeal||0)+.008*k})}
  if(f.mnHeal){f.mnT=(f.mnT||0)+dt;if(f.mnT>=4){f.mnT=0;brHeal(f,f.mx*f.mnHeal)}}
  if(f.spec==='d'){f.dT=(f.dT||0)+dt;if(f.dT>=8){f.dT=0;f.sh=Math.min(300,(f.sh||0)+Math.round(f.mx*.05));brPop(f.x,f.y-f.r-30,'🛡️ โล่','#f2a93b',13)}}
  if(f.spec==='t'){f.tT=(f.tT||0)+dt;if(f.tT>=6){f.tT=0;const al=B.f.filter(y=>y.s===f.s&&y!==f&&y.hp>0&&!y.bench&&!y.off).sort((a,b)=>a.hp/a.mx-b.hp/b.mx)[0];if(al&&al.hp<al.mx){brHeal(al,al.mx*.06);brPop(al.x,al.y-al.r-26,'💜 +6%','#c084fc',13)}else if(!al)brHeal(f,f.mx*.03)}}
  if(f.pkAdr){const n=(f.kos||[]).length;if(n>(f.adK||0)){f.adK=n;f.pkN++;brHeal(f,f.mx*.08);brPop(f.x,f.y-f.r-30,'💉 +8%','#e24b4a',13)}}
  if(f.pkBond){const nr=B.f.some(y=>y!==f&&y.s===f.s&&y.hp>0&&!y.off);if(nr&&!f.bndOn){f.bndOn=1;f.sp*=1.1}else if(!nr&&f.bndOn){f.bndOn=0;f.sp/=1.1}}
  if(f.pkSrg){if((f.ulN||0)>(f.srU||0)){f.srU=f.ulN;f.srT=5;if(!f.srOn){f.srOn=1;f.bDmg=(f.bDmg||1)*1.25;f.pkN++;brPop(f.x,f.y-f.r-30,'🔥 พลังพุ่ง','#3fb950',14)}}if(f.srOn){f.srT-=dt;if(f.srT<=0){f.srOn=0;f.bDmg/=1.25}}}
  if(f.pkLast&&!f.lstOn&&!B.f.some(y=>y!==f&&y.s===f.s&&y.hp>0&&!y.off)){f.lstOn=1;f.pkN++;f.bDmg=(f.bDmg||1)*1.2;f.pkDR=(f.pkDR||0)+.1;brPop(f.x,f.y-f.r-30,'🚩 คนสุดท้าย','#f2a93b',15)}
  if(f.pkRage===1&&f.hp<f.mx*.3){f.pkRage=2;f.pkN++;f.bAspd=(f.bAspd||1)/1.2;f.sp*=1.1;brPop(f.x,f.y-f.r-34,'◆ คลั่ง!',TC[2],16)}});
 if(B&&B.pkOn&&!B.over){const tm=B.time||0;
  B.f.forEach(x=>{if(x.hp>0){x.dSeen=0;const F=B.focus&&B.focus[1-x.s];const on=!!(F&&F.o===x&&tm<F.until&&B.f.some(y=>y.s!==x.s&&y.hp>0&&y.pkEnc));if(on&&!x.encOn){x.encOn=1;x.sp*=.85}else if(!on&&x.encOn){x.encOn=0;x.sp/=.85}return}
   if(x.bench||x.off||x.dSeen)return;x.dSeen=1;const al=B.f.filter(y=>y.s===x.s&&y!==x&&y.hp>0&&!y.off);
   al.forEach(y=>{if(y.pkRev){y.ult=Math.min(100,(y.ult||0)+30);y.pkN=(y.pkN||0)+1;try{brPop(y.x,y.y-y.r-30,'⚡ ล้างแค้น','#c084fc',14)}catch(e){}}});
   if(al.some(y=>y.pkRes)){al.filter(y=>!y.bench).forEach(y=>brHeal(y,y.mx*.08));try{brFeed('📻 ผู้ช่วยชีวิต: ทีมฟื้น 8%')}catch(e){}}})}
 }catch(e){}return r};
const _dmg=brDmg;brDmg=function(src,tgt,amt,kind,o={}){const B=BR;
 if(!B||!B.pkOn||!src||!tgt||B.over||tgt.hp<=0||tgt.off)return _dmg.apply(this,arguments);
 const foe=src!==tgt&&src.s!==tgt.s&&kind!=='self';
 if(foe&&kind!=='dot'&&kind!=='refl'&&(tgt.pkDodge||tgt.mnDodge)&&Math.random()<(tgt.pkDodge||0)+(tgt.mnDodge||0)){tgt.pkN=(tgt.pkN||0)+1;try{brPop(tgt.x,tgt.y-tgt.r-14,'หลบ!','#5dcaa5',15)}catch(e){}return}
 if(foe){const idle=(B.time||0)-(src.lastC||0)>5;src.lastC=tgt.lastC=B.time||0;let m=1;
  if(src.pkOpn&&idle){m*=1.25;try{brPop(src.x,src.y-src.r-24,'ลงมือก่อน!','#e24b4a',13)}catch(e){}}if(src.pkPrc&&(tgt.sh||0)>0)m*=1.15;if(tgt.mnDR)m*=1-tgt.mnDR;if(tgt.pkSkin&&kind==='dot')m*=.7;if(tgt.pkExp&&(B.time||0)<tgt.pkExp)m*=1.1;
  {const F=B.focus&&B.focus[src.s];if(F&&F.o===tgt&&(B.time||0)<F.until&&B.f.some(y=>y.s===src.s&&y.hp>0&&y.pkLead))m*=1.1;const R=B.rally&&B.rally[tgt.s];if(R&&R.t>0&&B.f.some(y=>y.s===tgt.s&&y.hp>0&&y.pkFol))m*=.92}
if(tgt.pkDR)m*=1-tgt.pkDR;if(tgt.pkFlak&&kind==='hit'&&o&&o.raw)m*=1-tgt.pkFlak;
  if(tgt.pkAl&&Math.hypot(src.x-tgt.x,src.y-tgt.y)>180&&(B.time||0)-(tgt.alT||-99)>8){tgt.alT=B.time||0;tgt.sh=Math.min(300,(tgt.sh||0)+Math.round(tgt.mx*.06));tgt.pkN=(tgt.pkN||0)+1;try{brPop(tgt.x,tgt.y-tgt.r-30,'⚠️ ตื่นตัว','#378add',13)}catch(e){}}if(src.pkHunt&&tgt.hp<tgt.mx*.3)m*=1.15;if(src.pkFin&&kind==='ult')m*=1.2;amt*=m}
 let und=0,u0=0;if(foe&&tgt.pkUnd===1&&!tgt.rev){tgt.rev=1.5/tgt.mx;und=1;u0=tgt.ult}
 const hp0=tgt.hp,sh0=tgt.sh||0;const r=_dmg.call(this,src,tgt,amt,kind,o);
 if(und){if(tgt.rev===0&&tgt.hp>0){tgt.pkUnd=2;tgt.pkN=(tgt.pkN||0)+1;tgt.hp=1;tgt.ult=u0;try{brFeed(`📻 ${nm1(tgt.p.name)}: ยังไม่ตาย!`)}catch(e){}}else if(tgt.rev===1.5/tgt.mx)tgt.rev=0}
 const d=Math.max(0,(hp0-Math.max(0,tgt.hp))+(sh0-(tgt.sh||0)));
 if(foe&&d>0){src.pkB=Math.min(8,(src.pkB||0)+d/250);tgt.pkB=Math.min(8,(tgt.pkB||0)+d/250);
  if(tgt.pkRef&&kind!=='refl'&&src.hp>0&&!B.over){tgt.pkN=(tgt.pkN||0)+1;_dmg.call(this,tgt,src,Math.max(1,Math.round(d*tgt.pkRef)),'refl',{raw:1})}}
 return r};
const _heal=brHeal;brHeal=function(f,n){if(f&&f.hyb&&BR&&BR.bx)n*=.6;return _heal.call(this,f,n)};

/* ---------- HUD: perk line + T+ clock ---------- */
const _hud=brHud;brHud=function(){const r=_hud.apply(this,arguments);try{const B=BR;if(!B||!B.bx)return r;
 if(B.clk){const t=Math.floor(B.time),m=Math.floor(t/60),s=t%60;B.clk.textContent=`T+${m}:${String(s).padStart(2,'0')}${B.ot>1?` · ×${B.ot}`:''}${B.sdAt&&B.time>=B.sdAt?' · SUDDEN DEATH':''}`;B.clk.classList.toggle('sd',!!(B.sdAt&&B.time>=B.sdAt))}
 if(B.pkOn)B.f.forEach((f,k)=>{const h=B.hud[k];if(!h||!h.pl)return;const g=f.pkG||0;h.pln.style.width=Math.min(100,g/TT[2]*100)+'%';h.pnd.forEach((e,t)=>{const on=!!f.pkA[t];if(on!==e.classList.contains('on')){e.classList.toggle('on',on);e.innerHTML=ico(PK[t][f.pk[t]],t,20,'',on?'active':'default')}});h.pl.classList.toggle('fl',B.time-(f.pkFl??-9)<.8)})}catch(e){}return r};

/* ---------- result: stamp + perk report ---------- */
const _res=brResult;brResult=function(){const r=_res.apply(this,arguments);try{const B=BR,el=document.getElementById('brEnd'),w=el&&el.querySelector('.br-win');if(!B||!w)return r;
 const W=B.f.filter(f=>f.s===B.over.w),mvp=W.reduce((a,b)=>(b.dealt||0)>(a.dealt||0)?b:a);
 w.insertAdjacentHTML('afterbegin',`<div class="xb-stamp">ภารกิจสำเร็จ · ทีม ${B.over.w?'B':'A'}</div>`);
 const rep=B.f.filter(f=>f.pkLog&&f.pkLog.length).map(f=>`<span class="s${f.s}"><b>${E(nm1(f.p.name))}</b> ${f.pk.map((j,t)=>f.pkA[t]?ico(PK[t][j],t,18,'','active'):'').join('')}${f.pkN?` <em>ทริกเกอร์ ${f.pkN}</em>`:''}</span>`).join('');
 w.insertAdjacentHTML('beforeend',`<div class="xb-mvp">MVP · <b>${E(nm1(mvp.p.name))}</b> · ดาเมจ ${Math.round(mvp.dealt||0)}</div>${rep?`<div class="xb-prep"><small>เพิร์กที่ทำงาน</small>${rep}</div>`:''}`)}catch(e){}return r};

/* ---------- VS overlay extras (used by v27 vsShow) ---------- */
function vsInfo(f){try{const sq0=window.SQ?SQ.of(f.p):'',sqb='',sqi=sq0?SQ.logo(sq0,22,'xb-nsq'):'';const u=unitOf(f.p),pk=f.pk||(BR&&BR.custom&&PERK_ON()&&!f.p.npc?(BRX.ovr&&BRX.ovr[f.p.name])||perksOf(f.p):null),C=(G0('BR_CLS')||{})[rolesOf(f.p).c]||{},st=isBeta(f.p)?null:statsOf(f.p);return `${sqb}${u?`<em class="xb-vu">${sqi}${E(u)}</em>`:sqi?`<em class="xb-vu">${sqi}</em>`:''}<em class="xb-vc">${C.ic||''} ${E(C.n||'')}</em>${st?`<i class="xb-vb">${st.map((v,i)=>`<u><s style="width:${v}%"></s></u>`).join('')}</i>`:''}${pk?`<i class="xb-vp">${pk.map((j,t)=>ico(PK[t][j],t,26)).join('')}</i>`:''}`}catch(e){return ''}}
function vsMid(run){try{const M=BR_MAPS[run.map]||{};return `<em class="xb-vm">${M.ic||''} ${E(M.n||'')}</em><i class="xb-cd">T−3</i>`}catch(e){return ''}}
function vsEnhance(){try{const ov=document.querySelector('.v27vs');if(!ov||ov.classList.contains('xb-vs'))return;const B=BR,k=B&&B.map,M=k&&BR_MAPS[k]||{},MD=window.BRM?BRM.mod(BRM.cur()):null;ov.classList.add('xb-vs');
 ov.insertAdjacentHTML('afterbegin',`<div class="xv-bg" style="--mb:${M.bg||'#222'};background-image:url(img/map/${k}.jpg)"></div><div class="xv-grid"></div><div class="xv-scan"></div><div class="xv-slash"></div><div class="xv-flash"></div><div class="xv-top"><span>ปฏิบัติการ</span><b>${MD?MD.ic+' '+E(MD.n):'⚔️ ปะทะ'}</b><i>${E(M.ic||'')} ${E(M.n||'')}</i></div>`)}catch(e){}}
function vsCount(){vsEnhance();let n=3;const tick=()=>{const el=document.querySelector('.v27vs .xb-cd');if(!el)return;n--;el.textContent=n>0?`T−${n}`:'เริ่ม';if(n>0)setTimeout(tick,700)};setTimeout(tick,700)}

/* ============ 5 · CODEX: เพิร์ก + พื้นที่ ============ */
const _cx=codex;
function cxTabs(top){return [['f','👥 ตัวละคร'],['r','🔗 สัมพันธ์'],['s','🧩 ทีม'],['b','👹 บอส'],['fb','⚽ ฟุตบอล'],['m','🗺️ พื้นที่'],['pk','◆ เพิร์ก'],['o','🎮 โหมด']].map(([k,n])=>`<button data-v="t:${k}" class="${top===k?'on':''}">${n}</button>`).join('')}
codex=function(tab='f',sel=null){const top=String(tab).split(':')[0];
 if(top!=='pk'&&top!=='m'){const r=_cx.apply(this,arguments);try{const t=arBody.querySelector('.cx-tabs');if(t){t.innerHTML=cxTabs(top);t.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>codex(b.dataset.v.slice(2)))}arBody.querySelector('.ar-wrap')?.classList.add('xb-cx');cxHead(top)}catch(e){}return r}
 arRound.textContent='📖 คลังข่าวกรอง';let body='';const sub=String(tab).split(':')[1];
 if(top==='pk'){const CT=D.CAT,oct=(c1,c2,c3,ic)=>`<div class="xb-oct" style="--c1:${c1};--c2:${c2};--c3:${c3}"><i>${ic}</i></div>`;
  body=`<p class="ar-sub">เลือกเพิร์กชั้นละ 1 อย่างในหน้าชุดปฏิบัติการ · ชั้น 1 ทำงานทันที · ชั้น 2 ที่ T+0:15 · ชั้น 3 ที่ T+0:30 · เพิร์กทุกอย่างอยู่ใน 5 สาย (บุกตะลุย · ลาดตระเวน · วางแผน · ผู้พิทักษ์ · สนับสนุน) เลือกสายเดียวกันครบ 3 ช่อง ผสมสองสาย หรือผสมสามสาย แต่ละแบบให้ความถนัดไม่เหมือนกัน</p>
  <p class="cx-h">ความถนัด <small>${Object.keys(D.SPEC).length}</small></p><div class="xb-cxs">${Object.entries(D.SPEC).map(([k,S])=>{const cs=k.length===1?[k,k,k]:k.length===2?[k[0],k[1],k[1]]:[k[0],k[1],k[2]];return `<div class="xb-spec">${oct(CT[cs[0]].col,CT[cs[1]].col,CT[cs[2]].col,S.ic)}<div class="xb-spt"><small>${E(S.en)}</small><b>${E(S.n)}</b><em>${E(S.d)}</em><span class="xb-req">ต้องใช้: ${E(S.req)}</span></div></div>`}).join('')}</div>`+
  Object.entries(CT).map(([c,C])=>`<p class="cx-h" style="color:${C.col}">${C.en} · ${C.n}</p><div class="xb-cxp">${PK.map((L,t)=>L.map(P=>P.c===c?`<div class="xb-cxc" style="--cc:${C.col}">${ico(P,t,44)}<span><small class="xb-tier">ชั้น ${t+1} · ${D.TN[t]} · ${t?`T+0:${TT[t]}`:'ทันที'}</small><b>${E(P.n)}</b>${P.ops?'<em>เฉพาะ Operations</em>':P.only?`<em>${P.only==='r'?'เฉพาะระยะไกล':'เฉพาะระยะประชิด'}</em>`:''}<small>${E(P.d)}</small><i>${E(P.lore)}</i></span></div>`:'').join('')).join('')}</div>`).join('')+
  `<p class="cx-h">ไฮบริด</p><div class="tr-path"><div><b>ไฮบริด · ฮีล 60%</b><br><small>ตัวละครที่มีทั้งบทบาทซัพพอร์ตและบทบาทสายดาเมจ ฮีลได้ผลเพียง 60%</small></div></div>`}
 else if(sub&&BR_MAPS[sub]){const M=BR_MAPS[sub],L=D.LORE[sub]||[M.n,'',''],ks=Object.keys(BR_MAPS),i=ks.indexOf(sub),pv=ks[(i-1+ks.length)%ks.length],nx=ks[(i+1)%ks.length];
  body=`<div class="cx-nav"><button class="ar-btn" data-v="t:m:${pv}">◀</button><button class="ar-btn" data-v="t:m">☰ ทั้งหมด</button><button class="ar-btn" data-v="t:m:${nx}">▶</button></div>
   <div class="xb-mhero">${mapPrev(sub)}<div class="xb-mcap"><small>GRID ${String(i+1).padStart(2,'0')}${D.FAIR.includes(sub)?' · ยุติธรรม':''}</small><b>${M.ic} ${E(M.n)}</b></div></div>
   <p class="cx-h">${E(L[0])}</p><p class="xb-lore">${E(L[1])}</p><p class="xb-lore">${E(L[2])}</p>
   <p class="cx-h">กฎของพื้นที่</p><p class="xb-rule">${E(M.d)}</p>
   <div class="xb-mst"><span>ขนาด</span>${lv(M.sz>=680?3:M.sz>=600?2:1,'#f2a93b')}<span>ที่กำบัง</span>${lv(D.CV[sub]||0,'#f2a93b')}<span>อันตราย</span>${lv(D.HZ[sub]||0,'#e24b4a')}</div>`}
 else{const ks=Object.keys(BR_MAPS);body=`<p class="ar-sub">${ks.length} พื้นที่ · แตะเพื่ออ่านประวัติและกฎ</p><div class="xb-mg">${ks.map(x=>{const m=BR_MAPS[x];return `<button class="xb-mt" data-v="t:m:${x}">${mapPrev(x)}<b>${m.ic} ${E(m.n)}</b></button>`}).join('')}</div>
   <p class="cx-h">กฎทุกพื้นที่</p><div class="tr-path"><div><b>☠️ Sudden Death</b><br><small>หลังเวลาที่ตั้งไว้ สนามหดตัว ทุกคนเสียเลือด</small></div><div><b>⚖️ แผนที่ยุติธรรม</b><br><small>เปิดในหน้าเลือกพื้นที่ สุ่มเฉพาะแผนที่ที่ไม่มีอันตรายรุนแรง</small></div></div>`}
 simScr(`<p class="ar-h">📖 คลังข่าวกรอง</p><div class="ac-btns main cx-tabs">${cxTabs(top)}</div>${body}<button class="ar-btn" data-v="back" style="justify-content:center;margin-top:10px">กลับเมนู</button>`);arBody.querySelector('.ar-wrap')?.classList.add('xb-cx');
 cxHead(top);simWait().then(v=>{if(v==='back')return menu();if(v.startsWith('t:'))return codex(v.slice(2));return codex(tab)})};
function cxHead(top){try{const h=arBody.querySelector('.xb-cx .ar-h');if(!h)return;const n=(()=>{try{return draftPool().length}catch(e){return 0}})(),T={f:'ประวัติกำลังพล',r:'เครือข่ายความสัมพันธ์',s:'โครงสร้างทีม',b:'เป้าหมายพิเศษ',fb:'ข้อมูลฟุตบอล',m:'พื้นที่ปฏิบัติการ',pk:'เพิร์กและความถนัด',o:'ข้อมูลโหมด'};h.innerHTML=`<span class="xc-k">INTEL ARCHIVE · ${String(n).padStart(3,'0')} FILES</span><b>คลังข่าวกรอง</b><small>${T[top]||''}</small>`;const on=arBody.querySelector('.xb-cx .cx-tabs .on');if(on){const t=on.parentElement;t.scrollLeft=on.offsetLeft-t.clientWidth/2+on.clientWidth/2}}catch(e){}}

function homeBtn(){try{const top=document.querySelector('#arena .ar-top');if(!top)return;let b=top.querySelector('#arHome');if(!b){b=document.createElement('button');b.id='arHome';b.className='ar-home';b.type='button';b.innerHTML='☰ <span>เมนู</span>';b.setAttribute('aria-label','เมนู');const k=top.querySelector('#pwBtn');k?top.insertBefore(b,k):top.appendChild(b)}
 b.onclick=()=>{const mb=document.getElementById('hmMenuBtn'),sh=document.getElementById('hmSheet');if(sh){const g=sh.querySelector('.hs-g');if(g&&!g.querySelector('#hsHome')){const h=document.createElement('button');h.id='hsHome';h.className='gear';h.textContent='🏠 หน้าหลัก';h.onclick=()=>{try{if(BR){BR.dead=1;BR=null}}catch(e){}try{keyOff()}catch(e){}if(window.G49HOME&&G49HOME.show)G49HOME.show()};g.insertBefore(h,g.firstChild)}}if(mb)mb.click();else if(window.G49HOME)G49HOME.show()}}catch(e){}}
homeBtn();(window.G49LATE||(f=>addEventListener('load',f)))(homeBtn);
/* no text highlight / callout on long-press (mobile), inputs stay selectable */
(function(){if(document.getElementById('g49-nosel'))return;const st=document.createElement('style');st.id='g49-nosel';
 st.textContent='html,body,body *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}input,textarea,select,[contenteditable="true"],[contenteditable="true"] *{-webkit-user-select:text;user-select:text}';document.head.appendChild(st);
 const ok=t=>t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"]');
 document.addEventListener('selectstart',e=>{if(!ok(e.target))e.preventDefault()});
 if(window.matchMedia&&matchMedia('(pointer:coarse)').matches)document.addEventListener('contextmenu',e=>{if(!ok(e.target))e.preventDefault()})})();
/* ============ OPERATION hub (Quick Match / Operation 49 / Coming Soon) ============ */
(function(){
const OPM=[
 {k:'tdm',ic:'⚔️',n:'ดวลทีม',d:'ล้างศัตรูให้ถึงจำนวนคิลที่กำหนด',sz:[1,2,3,5,6],map:'yard'},
 {k:'ffa',ic:'🎯',n:'สู้ทุกคน',d:'ทุกคนเป็นศัตรูกันหมด 8 คน · ใครถึง 25 คิลก่อนชนะ · เกิดใหม่ได้ไม่จำกัด',sz:[1],map:'yard'},
 {k:'sd',ic:'💣',n:'ค้นหาและทำลาย',d:'ชีวิตเดียวต่อรอบ · ฝ่ายบุกวางระเบิด ฝ่ายรับถอด · ชนะ 4 รอบ · 5v5 เท่านั้น',sz:[5],map:'vill'},
 {k:'dom',ic:'🚩',n:'ยึดพื้นที่',d:'ยืนในวงเพื่อยึดจุด A B C · ถึง 120 แต้มชนะ',sz:[2,3,5,6],map:'yard'},
 {k:'hp',ic:'📍',n:'จุดร้อน',d:'จุดเดียวย้ายทุก 40 วิ · ยืนคนเดียวเพื่อได้แต้ม',sz:[2,3,5,6],map:'roof'},
 {k:'kc',ic:'🏷️',n:'ไล่ล่า',d:'เก็บป้ายคนที่ล้ม · เก็บป้ายเพื่อนเพื่อปฏิเสธ',sz:[2,3,5,6],map:'ware'},
 {k:'gg',ic:'🔫',n:'ไต่อาวุธ',d:'ทุกคนสู้กัน 8 คน · ฆ่าแล้วเปลี่ยนปืนทีละขั้น 10 ขั้น · ขั้นสุดท้ายคือมีด · ใครถึงก่อนชนะ',sz:[1],map:'yard'},
 {k:'ls',ic:'🗿',n:'ยืนหยัดคนสุดท้าย',d:'1v1 ต่อเนื่อง · ฆ่าแล้วศัตรูใหม่ถือปืนสุ่มและแข็งแกร่งขึ้นเรื่อยๆ ไม่จำกัด · ตายคือจบ',sz:[1],map:'ware'}];
const LOCKED=[['🏳️','ยึดธง'],['🛏️','คุ้มกัน'],['🎖️','ตัวเป้า'],['🏅','จัดอันดับ']];
const MN={yard:'ลานโรงงาน',ware:'โกดัง',roof:'ดาดฟ้า',vill:'หมู่บ้านร้าง',night:'ด่านเรดาร์ยามค่ำ'};
/* map + variant catalogue comes from the shared realism_maps.js (same data the match uses), so a card can never offer something the engine lacks */
const MD=(()=>{try{const d=window.RLM_MAPDATA({R(){},seg(){},ring(){},W:2000,H:1240});return window.RLM_MAPLIST.map(k=>{const m=d.maps[k]||d.extra[k];if(m.n)MN[k]=m.n;return{k,n:MN[k],en:m.en,env:m.env,d:m.d||'',vars:Object.keys(m.vars).map(v=>({k:v,n:m.vars[v].n,en:m.vars[v].en,d:m.vars[v].d,night:k==='night'||!!m.vars[v].night}))}})}catch(e){return Object.keys(MN).map(k=>({k,n:MN[k],en:k,env:'',d:'',vars:[]}))}})();
const mdOf=k=>MD.find(m=>m.k===k)||MD[0];
/* chosen variant per map: night keeps its old key (rlmNightVar); the others share one new key */
const VSEL=(()=>{try{return JSON.parse(LSg('rlmMapVar','{}'))||{}}catch(e){return{}}})();
const varOf=k=>{const m=mdOf(k),v=k==='night'?selNV:VSEL[k];return(m.vars.find(x=>x.k===v)||m.vars[0]||{k:'std',n:'',d:''})};
const MIS=[
 {id:'m1',n:'ปฏิบัติการ 1 · บุกหมู่บ้าน',d:'ค้นหาและทำลาย 5v5 · หมู่บ้านร้าง',k:'sd',map:'vill',sz:5},
 {id:'m2',n:'ปฏิบัติการ 2 · ยึดลานโรงงาน',d:'ยึดพื้นที่ 3v3 · ลานโรงงาน',k:'dom',map:'yard',sz:3},
 {id:'m3',n:'ปฏิบัติการ 3 · ดาดฟ้า',d:'จุดร้อน 3v3 · ดาดฟ้า',k:'hp',map:'roof',sz:3},
 {id:'m4',n:'ปฏิบัติการ 4 · โกดังสุดท้าย',d:'ยืนหยัดคนสุดท้าย 3v3 · โกดัง',k:'ls',map:'ware',sz:3},
 {id:'m5',n:'ปฏิบัติการ 5 · ไต่อาวุธ',d:'ไต่อาวุธ 1v1 · ลานโรงงาน',k:'gg',map:'yard',sz:1}];
let root=null,view='hub',selK='sd',selN=3,selM='auto',msg='',kd=null;let selNV=(()=>{try{const v=LSg('rlmNightVar','std');return mdOf('night').vars.some(x=>x.k===v)?v:'std'}catch(e){return'std'}})();const OO=(()=>{try{return Object.assign({col:0,ev:0},JSON.parse(LSg('opOpt','{}')))}catch(e){return{col:0,ev:0}}})();
const cleared=()=>{try{return JSON.parse(LSg('op49','[]'))||[]}catch(e){return[]}};
const css=()=>{if(document.getElementById('oph-st'))return;const s=document.createElement('style');s.id='oph-st';s.textContent=`
#oph{position:fixed;inset:0;z-index:9000;background:radial-gradient(1100px 560px at 15% -10%,#1d2735,#0a0d12 70%);color:#e8edf3;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(12px + env(safe-area-inset-top)) 16px calc(28px + env(safe-area-inset-bottom));font-family:inherit}
#oph *{box-sizing:border-box}#oph .o-w{max-width:880px;margin:0 auto}
#oph .o-top{display:flex;align-items:center;gap:12px;margin-bottom:14px}#oph .o-bk{width:40px;height:40px;border-radius:12px;border:1px solid #2a3544;background:#101620;color:#e8edf3;font-size:22px;cursor:pointer}
#oph h1{font-size:20px;letter-spacing:.14em;margin:0}#oph .o-sub{font-size:11.5px;color:#8fa3b8;letter-spacing:.06em}
#oph .o-big{display:flex;align-items:center;gap:16px;width:100%;text-align:left;border:1px solid #2a3544;background:linear-gradient(135deg,#131b27,#0e131b);border-radius:18px;padding:18px;margin-bottom:12px;color:inherit;font:inherit;cursor:pointer;transition:transform .12s,border-color .12s}
#oph .o-big:hover{border-color:#f2a93b}#oph .o-big:active{transform:scale(.99)}#oph .o-big i{font-style:normal;font-size:34px;width:54px;height:54px;border-radius:14px;background:#1a2230;display:grid;place-items:center;flex:none}
#oph .o-big b{display:block;font-size:17px;letter-spacing:.04em}#oph .o-big small{display:block;color:#8fa3b8;font-size:12.5px;margin-top:3px}#oph .o-big.lk{opacity:.5}
#oph .o-h{font-size:12px;letter-spacing:.12em;color:#f2a93b;margin:16px 0 8px}
#oph .o-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
#oph .o-c{display:flex;gap:12px;text-align:left;border:1px solid #2a3544;background:#101620;border-radius:14px;padding:12px;color:inherit;font:inherit;cursor:pointer}
#oph .o-c.on{border-color:#f2a93b;background:#1c1810}#oph .o-c i{font-style:normal;font-size:26px;flex:none}#oph .o-c b{display:block;font-size:14px}#oph .o-c small{display:block;color:#8fa3b8;font-size:11.5px;margin-top:2px;line-height:1.35}
#oph .o-c.im{min-height:104px;align-items:flex-end;background:linear-gradient(90deg,rgba(8,11,16,.94) 0%,rgba(8,11,16,.72) 60%,rgba(8,11,16,.35) 100%),var(--bg) center/cover no-repeat}#oph .o-c.im.on{box-shadow:0 0 0 1px #f2a93b inset}#oph .o-c.lk{opacity:.4;cursor:default}
#oph .o-r{display:flex;flex-wrap:wrap;gap:8px}#oph .o-p{border:1px solid #2a3544;background:#101620;color:#cfd8e3;border-radius:99px;padding:8px 14px;font:inherit;font-size:13px;cursor:pointer}
#oph .o-p.on{border-color:#f2a93b;background:#241c0e;color:#fff}
#oph .o-maps{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
#oph .o-m{position:relative;height:86px;border:1px solid #2a3544;border-radius:8px;overflow:hidden;background:#101620 var(--bg) center/cover;color:#fff;font:inherit;text-align:left;padding:0;cursor:pointer}
#oph .o-m::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,9,13,.94) 8%,rgba(6,9,13,.35) 62%,rgba(6,9,13,.1))}#oph .o-m span{position:absolute;left:9px;right:9px;bottom:7px;z-index:1}#oph .o-m b{display:block;font-size:13.5px;line-height:1.25}#oph .o-m small{display:block;font-size:10.5px;color:#b9c6d3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#oph .o-m.on{border-color:#f2a93b;box-shadow:0 0 0 2px #f2a93b inset}#oph .o-m.on::before{content:'';position:absolute;z-index:2;right:8px;top:8px;width:9px;height:9px;background:#f2a93b}#oph .o-m:focus-visible,#oph .o-p:focus-visible{outline:2px solid #f2a93b;outline-offset:2px}#oph .o-m.au{background:#161d28}
#oph .o-md{display:flex;gap:14px;margin-top:10px;border:1px solid #2a3544;background:#0d1219;border-radius:8px;padding:10px;align-items:flex-start}#oph .o-md img{width:min(46%,380px);height:auto;aspect-ratio:500/310;border-radius:5px;display:block;flex:none;background:#161d28}#oph .o-mi{min-width:0;flex:1}
#oph .o-mi h3{margin:0;font-size:17px}#oph .o-mi em{font-style:normal;font-size:11.5px;color:#8fa3b8}#oph .o-mi p{margin:6px 0 10px;font-size:12.5px;line-height:1.45;color:#c4cfdb}#oph .o-mi .vd{margin:8px 0 0;color:#e9c98d;min-height:2.9em}#oph .o-vr{display:flex;flex-wrap:wrap;gap:6px}#oph .o-vr .o-p{padding:0 13px;min-height:40px}
@media(max-width:620px){#oph .o-maps{display:flex;overflow-x:auto;scroll-snap-type:x proximity;margin:0 -16px;padding:2px 16px 6px;-webkit-overflow-scrolling:touch}#oph .o-m{flex:0 0 138px;height:92px;scroll-snap-align:center}#oph .o-md{flex-direction:column;gap:10px}#oph .o-md img{width:100%}}
#oph .o-go{display:block;width:100%;margin-top:18px;border:0;border-radius:14px;background:#f2a93b;color:#1a1204;font:inherit;font-weight:700;font-size:16px;padding:15px;cursor:pointer;letter-spacing:.05em}
#oph .o-msg{margin-top:10px;font-size:12.5px;color:#fbbf24;min-height:18px}#oph .o-mis{opacity:1}#oph .o-mis.lk{opacity:.45;cursor:default}
#oph .o-tag{font-size:11px;border:1px solid #2a3544;border-radius:99px;padding:2px 8px;color:#8fa3b8;margin-left:8px}#oph .o-tag.ok{color:#4ade80;border-color:#14532d}
`;document.head.appendChild(s)};
const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let entry='hub';
function close(){if(root){root.remove();root=null}document.removeEventListener('keydown',kd);kd=null}
let lastV=null;
function draw(){if(!root)return;const keep=lastV===view?root.scrollTop:0;lastV=view;let h='<div class="o-w">';
 const top=(t,s)=>`<div class="o-top"><button class="o-bk" data-v="bk" aria-label="กลับ">‹</button><div><h1>${t}</h1><div class="o-sub">${s}</div></div></div>`;
 if(view==='hub'){h+=top('OPERATION','สนามรบสมจริง · กระสุนจำกัด · ระบบแพทย์ · ที่กำบังทำลายได้')+
  `${window.PCM&&PCM.openArena?'<button class="o-big" data-v="arena"><i>⚡</i><span><b>Quick Match<em class="o-tag">BETA</em></b><small>บุคคลที่หนึ่ง · เลือกโหมด สนาม ปืน</small></span></button>':''}<button class="o-big" data-v="qm"><i>🗺️</i><span><b>Legacy Mode</b><small>Quick Match แบบเดิม · มุมบน</small></span></button>
   <button class="o-big" data-v="cp"><i>🎖️</i><span><b>Operation MERIDIAN</b><small>ภารกิจต่อเนื่อง 5 ด่าน · ผ่านด่านก่อนหน้าเพื่อปลดล็อก · ${cleared().length}/${MIS.length}</small></span></button>
   <button class="o-big" data-v="breach"><i>🚪</i><span><b>REALISM: BREACH</b><small>เคลียร์อาคารหลายชั้น · ช่วยตัวประกัน / เก็บกู้ / จับกุม · NVG ไฟฉาย เลเซอร์</small></span></button>`}
 else if(view==='qm'){const m=OPM.find(x=>x.k===selK);if(!m.sz.includes(selN))selN=m.sz[m.sz.length-1];
  h+=top('LEGACY MODE','Quick Match แบบเดิม · มุมบน · เลือกโหมด ขนาดทีม แผนที่')+'<div class="o-h">โหมด</div><div class="o-g">'+OPM.map(x=>`<button class="o-c im${x.k===selK?' on':''}" style="--bg:url('img/menu/op_${x.k}.jpg')" data-v="m:${x.k}"><i>${x.ic}</i><span><b>${E(x.n)}</b><small>${E(x.d)}</small></span></button>`).join('')+LOCKED.map(x=>`<button class="o-c lk" data-v="soon"><i>${x[0]}</i><span><b>${E(x[1])}</b><small>เร็วๆ นี้</small></span></button>`).join('')+'</div>'+
  '<div class="o-h">ขนาดทีม</div><div class="o-r">'+m.sz.map(n=>`<button class="o-p${n===selN?' on':''}" data-v="n:${n}">${n}v${n}</button>`).join('')+'</div>'+
  mapPick(m)+
  '<div class="o-h">ตัวเลือกก่อนเริ่มแมตช์</div><div class="o-r"><button class="o-p'+(OO.col?' on':'')+'" data-v="o:col">💥 สนามถล่ม (ขอบแผนที่พังทีละช่วง)</button><button class="o-p'+(OO.ev?' on':'')+'" data-v="o:ev">🌪️ เหตุการณ์สุ่ม (ลมแรง · เฮลิคอปเตอร์ส่องไฟ)</button></div>'+`<button class="o-go" data-v="go">เลือกกำลังพล ›</button>`}
 else{const cl=cleared();h+=top('OPERATION MERIDIAN','ภารกิจต่อเนื่อง · ชนะเพื่อปลดล็อกด่านถัดไป')+fileBtn('M:'+((MIS.find(q=>!cl.includes(q.id))||MIS[MIS.length-1]).id))+'<div style="height:12px"></div>'+MIS.map((x,i)=>{const ok=cl.includes(x.id),lk=i>0&&!cl.includes(MIS[i-1].id)&&!(window.DEV&&DEV.on&&DEV.flags&&DEV.flags.rlAll);return `<button class="o-big o-mis${lk?' lk':''}" data-v="${lk?'lock':'ms:'+x.id}"><i>${lk?'🔒':ok?'✅':'🎯'}</i><span><b>${E(x.n)}${ok?'<em class="o-tag ok">ผ่านแล้ว</em>':''}</b><small>${E(x.d)}</small>${window.RLMARC?`<small data-i18n="off">${E(RLMARC.line('M:'+x.id))}</small>`:''}</span></button>`}).join('')}
 h+=`<div class="o-msg">${E(msg)}</div></div>`;const mx=root.querySelector('.o-maps'),mxs=mx?mx.scrollLeft:-1;root.innerHTML=h;root.scrollTop=keep;{const q=root.querySelector('.o-maps');if(q&&q.scrollWidth>q.clientWidth){if(mxs>=0)q.scrollLeft=mxs;const o=q.querySelector('.on');if(o&&(o.offsetLeft<q.scrollLeft||o.offsetLeft+o.offsetWidth>q.scrollLeft+q.clientWidth))q.scrollLeft=o.offsetLeft-60}}
 root.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>act(b.dataset.v))}
function mapPick(m){const cur=selM==='auto'?m.map:selM,M=mdOf(cur),V=varOf(cur),im=(k,s)=>`img/menu/maps/${k}${s||''}.jpg`;
 return `<div class="o-h">แผนที่ · ${MD.length} สนาม</div><div class="o-maps" role="listbox" aria-label="แผนที่"><button class="o-m au${selM==='auto'?' on':''}" role="option" aria-selected="${selM==='auto'}" data-v="mp:auto"><span><b>แนะนำ</b><small>${E(MN[m.map])}</small></span></button>`+
  MD.map(x=>`<button class="o-m${x.k===selM?' on':''}" role="option" aria-selected="${x.k===selM}" data-v="mp:${x.k}" style="--bg:url('${im(x.k)}')"><span><b>${E(x.n)}</b><small>${E(x.env)}</small></span></button>`).join('')+'</div>'+
  `<div class="o-md"><img src="${im(cur,'_plan')}" width="500" height="310" loading="lazy" alt="ผังสนาม ${E(M.n)}"><div class="o-mi"><h3>${E(M.n)}</h3><em>${E(M.en)} · ${E(M.env)}</em><p>${E(M.d)}</p>
  <div class="o-vr" role="listbox" aria-label="สภาพสนาม">${M.vars.map(v=>`<button class="o-p${v.k===V.k?' on':''}" role="option" aria-selected="${v.k===V.k}" data-v="vr:${cur}:${v.k}">${E(v.n)}</button>`).join('')}</div><p class="vd">${E(V.d)}${V.night?' · สวม NVG เพื่อมองไกลขึ้นในที่มืด':''}</p>${fileBtn('L:'+cur)}</div></div>`}
/* where and when this map lies: the file of its mission (js/rlm_ops.js) */function fileBtn(k){return window.RLMARC&&RLMOPS.mission(k)?`<button class="o-p o-file" data-v="af:${k}" style="border-radius:8px;text-align:left;max-width:100%"><b>แฟ้มภารกิจ</b> <small data-i18n="off" style="color:#a9b6c4">${E(RLMARC.line(k))}</small></button>`:''}
function launch(k,map,n,mission){const m=OPM.find(x=>x.k===k);const mp=map==='auto'?m.map:map;
 window.__OPM={k,sz:m.sz,map:mp,nv:mission?undefined:varOf(mp).k,col:mission?0:OO.col,ev:mission?0:OO.ev,nm:m.n,mn:MN[mp],onEnd:res=>{if(mission&&res&&res.win){const c=cleared();if(!c.includes(mission)){c.push(mission);LSs('op49',JSON.stringify(c))}}}};
 try{window.BRM&&BRM.setMode('brawl')}catch(e){}BR_N=n;LSs('brN',n);close();
 const ar=document.getElementById('arena');if(ar&&ar.hidden&&typeof openArena==='function')openArena();BR_ACT=0;BR_FOC=null;brPick([])}
function act(v){msg='';if(v.startsWith('af:')&&window.RLMARC)return void RLMARC.open({key:v.slice(3)});
 if(v==='bk'){if(view==='hub'||(view===entry&&window.NH&&NH.from==='none')){close();try{if(NH.from==='none')closeArena();else if(!document.getElementById('arena').hidden&&!NH.curHub())window.menu()}catch(e){}return}view='hub';return draw()}   /* opened straight from the main menu: back returns there */
 if(v==='qm'||v==='cp'){view=v;return draw()}
 if(v==='arena')return PCM.openArena();
 if(v==='breach'){close();if(window.BXU)BXU.open();return}if(v==='soon'){msg='เร็วๆ นี้ · ยังไม่เปิดให้เล่น';return draw()}if(v==='lock'){msg='ต้องผ่านภารกิจก่อนหน้าก่อน';return draw()}
 if(v.startsWith('o:')){const k=v.slice(2);OO[k]=OO[k]?0:1;LSs('opOpt',JSON.stringify(OO));return draw()}if(v.startsWith('m:')){selK=v.slice(2);return draw()}if(v.startsWith('n:')){selN=+v.slice(2);return draw()}if(v.startsWith('mp:')){selM=v.slice(3);return draw()}if(v.startsWith('vr:')){const[,mk,vk]=v.split(':');if(mk==='night'){selNV=vk;LSs('rlmNightVar',vk)}else{VSEL[mk]=vk;LSs('rlmMapVar',JSON.stringify(VSEL))}return draw()}
 if(v==='go')return launch(selK,selM,selN);
 if(v.startsWith('ms:')){const x=MIS.find(q=>q.id===v.slice(3));if(x)launch(x.k,x.map,x.sz,x.id)}}
window.OPHUB=function(view0){lastV=null;css();window.__OPM=null;if(root)root.remove();root=document.createElement('div');root.id='oph';document.body.appendChild(root);view=view0==='qm'||view0==='cp'?view0:'hub';entry=view;msg='';
 kd=e=>{if(e.key==='Escape'){e.preventDefault();act('bk')}};document.addEventListener('keydown',kd);draw()};
})();

window.BRX={specOf,vsInfo,vsMid,ico,PK,perksOf,statsOf,rolesOf,rndP:p=>[0,1,2].map(t=>{const ok=PK[t].map((P,j)=>okFor(P,p)?j:-1).filter(j=>j>=0);return ok[Math.floor(Math.random()*ok.length)]}),ovr:null};

/* ============ CSS ============ */
const css=`
#arena .ar-top #arTitle{white-space:nowrap}.ar-home{background:#1b2128;border:1px solid #ffffff26;color:#e9edf0;border-radius:6px;padding:4px 9px;font-size:13px;cursor:pointer;margin-left:6px;white-space:nowrap}.ar-home:hover{border-color:var(--g49a,#f2a93b)}@media(max-width:420px){.ar-home span{display:none}}
.xb{--a:var(--g49a,#f2a93b);--bg:#0f1317;--pn:#171c22;--ln:#ffffff1c;--mt:#8d98a3;color:#e9edf0;background:var(--bg);background-image:linear-gradient(#ffffff07 1px,transparent 1px),linear-gradient(90deg,#ffffff07 1px,transparent 1px);background-size:24px 24px;border-radius:14px;padding:12px;margin:-4px -4px 0}
.xb h2{font-size:17px;margin:0;font-weight:800;letter-spacing:.02em;white-space:nowrap}
.xb-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.xb-bk{width:34px;height:34px;border-radius:6px;border:1px solid var(--ln);background:var(--pn);color:#fff;font-size:22px;line-height:1;cursor:pointer}
.xb-tag{margin-left:auto;font-size:11px;color:var(--mt);letter-spacing:.1em}
.xb-mode{margin-left:auto;display:flex;gap:3px;flex-wrap:wrap;justify-content:flex-end}.xb-mode button{background:var(--pn);border:1px solid var(--ln);color:#cfd6dc;padding:5px 8px;font-size:12px;border-radius:4px;cursor:pointer}.xb-mode button.on{background:var(--a);color:#1a1203;border-color:var(--a);font-weight:700}
.xb-strip,.xb-fts{display:flex;align-items:center;gap:6px;margin-bottom:8px}.xb-side,.xb-fts>div{flex:1;display:flex;flex-direction:column;gap:4px}
.xb-vs{font-weight:900;color:var(--a);font-size:14px}
.xb-sl{display:flex;background:var(--pn);border:1px solid var(--ln);border-left:3px solid #facc15;min-height:44px}.xb-sl.s1{border-left-color:#ef4444}.xb-sl.act{outline:2px solid var(--a);outline-offset:-1px}
.xb-slb{flex:1;display:flex;align-items:center;gap:7px;background:none;border:0;color:inherit;padding:4px 6px;text-align:left;cursor:pointer;min-width:0}.xb-slb img{width:36px;height:36px;object-fit:cover;border-radius:3px}.xb-slb span{display:flex;flex-direction:column;min-width:0}.xb-slb b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.xb-slb small{font-size:10.5px;color:var(--mt)}.xb-slb .em b{color:var(--mt)}
.xb-slx{background:none;border:0;color:var(--mt);width:30px;cursor:pointer;font-size:13px}
.xb-prev{display:grid;grid-template-columns:112px 1fr;gap:10px;background:var(--pn);border:1px solid var(--ln);padding:9px;margin:8px 0;border-top:3px solid var(--a)}.xb-prev.s1{border-top-color:#ef4444}
.xb-ph{position:relative}.xb-ph img{width:112px;height:140px;object-fit:cover;display:block;border-radius:3px}
.xb-beta{position:absolute;top:5px;left:5px;font-size:10px;padding:1px 6px;border:1px solid #a78bfa;color:#c4b5fd;background:#0f1317cc;border-radius:3px}
.xb-pd{min-width:0;display:flex;flex-direction:column;gap:3px}.xb-cs{color:var(--a);font-size:11px;letter-spacing:.06em}.xb-pn{font-size:18px;line-height:1.2}.xb-kt{color:var(--mt);font-size:11.5px}
.xb-rbs{display:flex;flex-wrap:wrap;gap:3px;margin:2px 0}.xb-rb{font-size:10.5px;padding:2px 6px;border-radius:3px;background:color-mix(in srgb,var(--rc,#888) 22%,transparent);color:#e9edf0;border:1px solid color-mix(in srgb,var(--rc,#888) 55%,transparent)}.xb-rb.sub{opacity:.85}.xb-rb.hy{--rc:#e24b4a}.xb-rb.rg{--rc:#64748b}
.xb-bars{display:grid;grid-template-columns:54px 1fr 26px;gap:4px 6px;align-items:center;font-size:11px;color:#9aa5af;margin-top:2px}.xb-bars i{height:6px;background:#ffffff1a;position:relative;display:block}.xb-bars i b{position:absolute;inset:0 auto 0 0;background:#e9edf0}.xb-bars i u{position:absolute;top:0;bottom:0;background:var(--a)}.xb-bars em{font-style:normal;text-align:right;color:#e9edf0}.xb-bars em.up{color:var(--a)}
.xb-nost{font-size:11.5px;color:#c4b5fd;padding:6px 0}
.xb-kit{display:flex;flex-wrap:wrap;gap:4px;font-size:11px;color:#c9d1d9;margin:3px 0}.xb-kit span{background:#ffffff0d;padding:2px 6px;border-radius:3px}
.xb-btn{background:var(--pn);border:1px solid #ffffff33;color:#e9edf0;min-height:40px;padding:6px 12px;border-radius:5px;font-size:13.5px;font-weight:600;cursor:pointer}.xb-btn.pri{background:var(--a);border-color:var(--a);color:#1a1203;font-weight:800}.xb-btn:disabled{opacity:.45}
.xb-pl{display:flex;gap:4px;overflow-x:auto;margin:6px 0;border-bottom:1px solid var(--ln);scrollbar-width:none}.xb-pl button{background:none;border:0;border-bottom:2px solid transparent;color:var(--mt);padding:6px 8px;white-space:nowrap;font-size:12.5px;cursor:pointer}.xb-pl button.on{color:#fff;border-bottom-color:var(--a)}
.xb .pk-bar input,.xb .pk-bar select{background:var(--pn);color:#e9edf0;border:1px solid var(--ln)}.xb .pk-roles button{background:var(--pn);color:#cfd6dc;border:1px solid var(--ln)}.xb .pk-roles button.on{background:var(--a);color:#1a1203;border-color:var(--a)}.xb .pk-n{color:var(--mt)}
.xb-grid .xb-t{background:var(--pn);border:2px solid transparent;border-radius:4px;color:#e9edf0;position:relative}.xb-grid .xb-t.foc{border-color:var(--a)}.xb-grid .xb-t.on.s0{box-shadow:inset 0 -3px 0 #facc15}.xb-grid .xb-t.on.s1{box-shadow:inset 0 -3px 0 #ef4444}.xb-grid .xb-t small{color:var(--mt);font-size:10px}.xb-grid .xb-t.plh{display:none!important}
.xb-q{position:absolute;top:3px;right:3px;font-style:normal;font-size:10px;font-weight:800;padding:1px 4px;border-radius:3px;background:#facc15;color:#1a1203}.xb-q.s1{background:#ef4444;color:#fff}
.xb-grid{isolation:isolate}.xb-bot{z-index:40;isolation:isolate;display:flex;align-items:flex-end;gap:6px;margin-top:10px;position:sticky;bottom:0;padding:8px 0 2px;background:linear-gradient(transparent,var(--bg) 30%)}.xb-bot>.xb-btn{flex:1}.xb-bot>.wide{flex:2}.xb-bot>.npk-bot{flex:2;display:flex;flex-direction:column;gap:3px;margin:0}.xb-bot .npk-bot .xb-btn{width:100%}.xb-bot .npk-tray{text-align:center;font-size:11px;color:var(--mt)}
.xb-hint{display:none;gap:14px;margin-top:8px;padding-top:7px;border-top:1px solid var(--ln);font-size:11px;color:#9aa5af}.xb-hint kbd{border:1px solid #ffffff40;border-radius:3px;padding:0 4px;margin-right:4px;color:#e9edf0;font:inherit}
@media(hover:hover) and (pointer:fine){.xb-hint{display:flex}}
.xb-ft{display:flex;align-items:center;gap:6px;background:var(--pn);border:1px solid var(--ln);border-left:3px solid #facc15;color:#e9edf0;padding:4px 6px;cursor:pointer;text-align:left;min-height:40px}.xb-ft.s1{border-left-color:#ef4444}.xb-ft.on{background:var(--a);color:#1a1203;border-color:var(--a)}.xb-ft img{width:30px;height:30px;object-fit:cover;border-radius:3px}.xb-ft span{font-size:12.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xb-tm{display:flex;justify-content:space-between;font-size:12px;margin:4px 0}.xb-tm .s0{color:#facc15}.xb-tm .s1{color:#f87171}
.xb-h{display:flex;align-items:center;gap:6px;font-size:11px;letter-spacing:.12em;color:var(--mt);margin:12px 0 5px;font-weight:700}
.xb-sw{background:var(--pn);border:1px solid var(--ln);color:var(--mt);font-size:11px;padding:2px 8px;border-radius:10px;cursor:pointer;letter-spacing:0}.xb-sw.on{background:#14532d;border-color:#22c55e;color:#bbf7d0}
.xb-mini{background:none;border:1px solid var(--ln);color:#cfd6dc;font-size:11px;padding:2px 7px;border-radius:4px;cursor:pointer;letter-spacing:0}
.xb-row{display:grid;grid-template-columns:30px 1fr;gap:8px;background:#ffffff08;padding:7px 9px;margin-bottom:3px}.xb-row i{font-style:normal;font-size:20px;text-align:center}.xb-row span{display:flex;flex-direction:column;min-width:0}.xb-row small{color:var(--mt);font-size:10.5px}.xb-row b{font-size:13.5px}.xb-row em{font-style:normal;font-size:11.5px;color:#aeb7bf;line-height:1.45}
.xb-pss{display:flex;flex-direction:column;gap:3px}.xb-ps{display:flex;align-items:center;gap:10px;background:#ffffff0a;border:0;border-left:3px solid transparent;color:#e9edf0;padding:6px 10px;text-align:left;cursor:pointer}.xb-ps span{flex:1;display:flex;flex-direction:column}.xb-ps small{color:var(--mt);font-size:10.5px}.xb-ps em{font-style:normal;font-size:11px;color:var(--mt)}.xb-ps.on{background:var(--a);color:#1a1203;border-left-color:#fff}.xb-ps.on small,.xb-ps.on em{color:#4a3309}
.xb-pos{border:1px solid var(--ln);padding:7px;margin-top:6px;display:grid;grid-template-columns:1fr 1fr;gap:4px}.xb-poh{grid-column:1/-1;font-size:11px;color:var(--mt)}
.xb-po{display:flex;align-items:center;gap:7px;background:#ffffff08;border:1px solid transparent;color:#e9edf0;padding:6px;text-align:left;cursor:pointer;min-height:48px}.xb-po span{display:flex;flex-direction:column;min-width:0}.xb-po b{font-size:12.5px}.xb-po small{font-size:10.5px;color:#9aa5af;line-height:1.35}.xb-po.on{border-color:var(--a);background:color-mix(in srgb,var(--a) 16%,transparent)}.xb-po.lk{opacity:.42;cursor:not-allowed}.xb-lk{width:30px;text-align:center}
.xb-off{font-size:12px;color:var(--mt)}
.xb-pi{flex:none;display:block}
.xb .br-rules,.xb .mx-row,.xb .syn-row{margin-top:8px}
.xb-mhero{position:relative;margin-bottom:8px}.xb-mhero .xb-mpv{height:170px}.xb-mcap{position:absolute;left:0;right:0;bottom:0;background:#0f1317d9;padding:6px 10px;display:flex;flex-direction:column}.xb-mcap small{color:var(--a);font-size:10.5px;letter-spacing:.1em}.xb-mcap b{font-size:17px}
.xb-mpv{display:block;position:relative;overflow:hidden;background:color-mix(in srgb,var(--mb) 45%,#0f1317);height:74px;border-radius:3px}.xb-mpv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.xb-mic{position:absolute;right:8px;top:6px;font-size:28px;opacity:.6}
.xb-lore{font-size:13px;line-height:1.6;color:#c9d1d9;margin:6px 0}.xb-rule{font-size:12.5px;color:#e9edf0;background:#ffffff0a;border-left:3px solid var(--a);padding:6px 9px;margin:6px 0}
.xb-mst{display:grid;grid-template-columns:64px 1fr;gap:5px 8px;align-items:center;font-size:11px;color:#9aa5af;margin:8px 0}.xb-lv{display:flex;gap:3px}.xb-lv b{width:22px;height:6px;background:#ffffff1a}
.xb-mg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:5px}.xb-mt{background:var(--pn);border:2px solid transparent;color:#e9edf0;padding:0;text-align:left;cursor:pointer;border-radius:4px;overflow:hidden}.xb-mt b{display:block;font-size:12px;padding:4px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.xb-mt.on{border-color:var(--a)}.xb-mt.uf{opacity:.45}
.xb-cx .cx-tabs button.on{background:var(--g49a,#f2a93b);color:#1a1203}
.xb-cxp{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:6px}.xb-cxc{display:flex;gap:10px;align-items:flex-start;background:#0f1317;color:#e9edf0;border:1px solid #ffffff1c;padding:9px;border-radius:6px}.xb-cxc span{display:flex;flex-direction:column;gap:2px}.xb-cxc em{font-style:normal;font-size:10.5px;color:#fca5a5}.xb-cxc small{font-size:12px}.xb-cxc i{font-size:11.5px;color:#9aa5af;line-height:1.5}
.xb-cx .xb-mt,.xb-cx .xb-mcap{color:#e9edf0}.xb-cx .xb-mt{background:#171c22}.xb-cx .xb-lore{color:inherit}.xb-cx .xb-rule{color:inherit;background:#8881}
/* arena */
.xb-arena{--a:var(--g49a,#f2a93b)}
.xb-arena .br-title{background:#0b0e11;color:#e9edf0;padding:6px 10px;border-radius:6px;font-weight:800;letter-spacing:.02em}
.xb-arena .bh{position:relative;background:#141a20;color:#e9edf0;border-radius:4px}
.xb-arena .br-bar{background:#0b0e11;border-radius:6px;padding:4px}.xb-arena .br-bar button{background:#1b2128;color:#e9edf0;border:1px solid #ffffff1f;border-radius:4px}
.xb-arena #brClk{font-weight:800;color:var(--a);letter-spacing:.04em}.xb-arena #brClk.sd{color:#f87171;animation:bxp .6s infinite alternate}
.xb-arena .br-feed{background:#0b0e11;color:#c9d1d9;border-left:3px solid var(--a);border-radius:0;font-size:12px;line-height:1.55}
.xb-arena .bh-ul.full{animation:bxp .5s infinite alternate}
@keyframes bxp{from{filter:brightness(1)}to{filter:brightness(1.6)}}
.xb-hl{position:relative;height:22px;margin:3px 12px 4px}.xb-hl .ln{position:absolute;left:0;right:0;top:10px;height:2px;background:#ffffff26;display:block}.xb-hl .ln b{position:absolute;inset:0 auto 0 0;background:var(--a);transition:width .2s}
.xb-hl .nd{position:absolute;top:0;transform:translateX(-50%);opacity:.45;transition:opacity .2s}.xb-hl .nd.on{opacity:1}.xb-hl .nd.t2{left:100%!important}.xb-hl .nd.on .xb-pi rect{fill:currentColor}.xb-hl .nd.on .xb-pi g{stroke:#0e1216}
.xb-hl.fl .nd.on{animation:bxpf .4s 2}@keyframes bxpf{50%{transform:translateX(-50%) scale(1.5)}}
.xb-arena #brEnd{align-items:safe center}.xb-stamp{display:inline-block;border:2px solid #5fbf6a;color:#7fd98a;padding:2px 12px;border-radius:4px;transform:rotate(-3deg);font-weight:900;letter-spacing:.06em;font-size:15px;margin:2px 0 4px}
.xb-rk{font-size:12px;opacity:.8;margin-bottom:6px}.xb-mvp{font-size:12.5px;margin-top:8px}
.xb-prep{display:flex;flex-direction:column;gap:3px;margin-top:8px;font-size:12px;text-align:left}.xb-prep small{opacity:.7}.xb-prep span{display:flex;align-items:center;gap:4px}.xb-prep em{font-style:normal;opacity:.7;margin-left:auto}
.v27vs .xb-vu{display:block;font-style:normal;font-size:11px;color:var(--g49a,#f2a93b);letter-spacing:.08em}.v27vs .xb-vp{display:flex;gap:3px;margin-top:3px}
.v27vs .xb-vm{display:block;font-style:normal;font-size:12px;opacity:.85;margin-top:4px;white-space:nowrap}.v27vs .xb-cd{display:block;font-style:normal;font-weight:900;color:var(--g49a,#f2a93b);font-size:18px;margin-top:2px}
.v27vs{background-color:#0b0e11!important;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px)!important;background-size:26px 26px!important}
.v27vs .vs-side.s0{background:linear-gradient(100deg,#2b2212 0,#3d2e10 60%,transparent 60.5%)}.v27vs .vs-side.s1{background:linear-gradient(-80deg,#2b1414 0,#401616 60%,transparent 60.5%)}
.v27vs .vs-side.s0 .vs-p img{border:2px solid #facc15;border-radius:4px;box-shadow:none}.v27vs .vs-side.s1 .vs-p img{border:2px solid #ef4444;border-radius:4px;box-shadow:none}
.v27vs .vs-mid{text-align:center}.v27vs .vs-mid b{color:var(--g49a,#f2a93b);-webkit-text-stroke:0;text-shadow:none;letter-spacing:.04em}
.v27vs .vs-b{background:#141a20;color:#e9edf0;border-radius:4px;border-left:3px solid #facc15;box-shadow:none}.v27vs .vs-b.s1{border-left:0;border-right:3px solid #ef4444}.v27vs .vs-b b{color:var(--g49a,#f2a93b)}
.xb-modes{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;margin:0 0 4px;padding-bottom:2px}.xb-modes button{flex:none;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:68px;background:var(--pn);border:1px solid var(--ln);color:#cfd6dc;border-radius:5px;padding:5px 6px;font-size:11px;cursor:pointer}.xb-modes button i{font-style:normal;font-size:17px}.xb-modes button.on{background:var(--a);color:#1a1203;border-color:var(--a);font-weight:700}
.xb-md{font-size:11.5px;color:#aeb7bf;margin:2px 0 8px;line-height:1.45}.xb-md b{color:var(--a)}
.xb-vr{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:3px 0}.xb-vr button{width:38px;height:38px;padding:0;border:2px solid #ffffff26;border-radius:4px;overflow:hidden;background:none;cursor:pointer}.xb-vr button.on{border-color:var(--a)}.xb-vr img{width:100%;height:100%;object-fit:cover}.xb-vr small{font-size:10.5px;color:var(--mt)}
.xb-grid .fam-c{display:none!important}.xb-fm{position:absolute;left:4px;top:26px;font-size:10px;font-weight:800;color:var(--a);background:#0f1317cc;padding:0 4px;border-radius:3px}
.xb-sks{display:grid;grid-template-columns:1fr 1fr;gap:4px}.xb-sk{display:flex;align-items:center;gap:6px;background:#ffffff08;border:1px solid transparent;color:#e9edf0;padding:6px;text-align:left;cursor:pointer;min-height:48px;border-radius:4px}.xb-sk i{font-style:normal;font-size:18px;width:24px;text-align:center}.xb-sk span{flex:1;display:flex;flex-direction:column;min-width:0}.xb-sk b{font-size:12px}.xb-sk small{font-size:10px;color:#9aa5af;line-height:1.3}.xb-sk em{font-style:normal;font-size:12px;font-weight:800;color:var(--a)}.xb-sk.on{border-color:var(--a);background:color-mix(in srgb,var(--a) 16%,transparent)}.xb-sk.lk{opacity:.45}.xb-sk-n{font-size:11px;color:var(--a);letter-spacing:0}
.v27vs.xb-vs{background:#05070a!important;background-image:none!important}
.xv-bg{position:absolute;inset:-4%;background:var(--mb) center/cover no-repeat;filter:brightness(.32) saturate(.8) contrast(1.1);animation:xvZ 6s ease-out both;z-index:0}@keyframes xvZ{from{transform:scale(1.12)}to{transform:scale(1)}}
.xv-grid{position:absolute;inset:0;background-image:linear-gradient(#ffffff0b 1px,transparent 1px),linear-gradient(90deg,#ffffff0b 1px,transparent 1px);background-size:28px 28px;z-index:0;box-shadow:inset 0 0 160px 40px #000}
.xv-scan{position:absolute;left:0;right:0;height:120px;background:linear-gradient(transparent,#ffffff10,transparent);animation:xvS 2.4s linear infinite;z-index:1;pointer-events:none}@keyframes xvS{from{top:-120px}to{top:100%}}
.xv-slash{position:absolute;left:50%;top:-10%;width:6px;height:120%;background:linear-gradient(transparent,var(--g49a,#f2a93b),transparent);transform:translateX(-50%) rotate(14deg) scaleY(0);animation:xvL .5s .45s cubic-bezier(.2,.9,.2,1) forwards;z-index:1;box-shadow:0 0 30px var(--g49a,#f2a93b)}@keyframes xvL{to{transform:translateX(-50%) rotate(14deg) scaleY(1)}}
.xv-flash{position:absolute;inset:0;background:#fff;opacity:0;animation:xvF .45s .55s ease-out;z-index:4;pointer-events:none}@keyframes xvF{0%{opacity:.75}100%{opacity:0}}
.xv-top{position:absolute;top:calc(14px + env(safe-area-inset-top));left:0;right:0;display:flex;justify-content:center;align-items:center;gap:10px;z-index:3;font-size:12px;letter-spacing:.14em;color:#cfd6dc;animation:xvT .5s .2s both}.xv-top b{color:var(--g49a,#f2a93b);letter-spacing:.04em;font-size:14px}.xv-top i{font-style:normal;opacity:.8;letter-spacing:.02em}@keyframes xvT{from{opacity:0;transform:translateY(-12px)}}
.xb-vs .vs-side{position:relative;z-index:2;background:none!important;clip-path:none!important}
.xb-vs .vs-side.s0{border-right:0;animation:xvA .55s cubic-bezier(.2,1,.3,1) both}.xb-vs .vs-side.s1{animation:xvB .55s .08s cubic-bezier(.2,1,.3,1) both}@keyframes xvA{from{transform:translateX(-110%) skewX(-10deg)}}@keyframes xvB{from{transform:translateX(110%) skewX(-10deg)}}
.xb-vs .vs-side::before{content:'';position:absolute;inset:8% 0;z-index:-1;transform:skewX(-10deg)}.xb-vs .vs-side.s0::before{background:linear-gradient(90deg,#facc1500,#facc1526);border-right:4px solid #facc15}.xb-vs .vs-side.s1::before{background:linear-gradient(-90deg,#ef444400,#ef444426);border-left:4px solid #ef4444}
.xb-vs .vs-p img{width:clamp(96px,26vw,210px)!important;border-radius:4px!important;clip-path:polygon(0 0,100% 0,100% 88%,88% 100%,0 100%);border:0!important;box-shadow:none!important;filter:contrast(1.08)}
.xb-vs .vs-side.s0 .vs-p img{outline:3px solid #facc15;outline-offset:-3px}.xb-vs .vs-side.s1 .vs-p img{outline:3px solid #ef4444;outline-offset:-3px}
.xb-vs .vs-p b{font-size:clamp(18px,5vw,30px)!important;font-weight:900;letter-spacing:.01em;text-shadow:0 3px 0 #000}
.xb-vs .vs-mid{position:relative;z-index:3}.xb-vs .vs-mid b{font-size:clamp(56px,17vw,130px)!important;font-style:italic;animation:xvV .5s .4s cubic-bezier(.2,1.6,.4,1) both!important;text-shadow:4px 4px 0 #000!important}@keyframes xvV{from{transform:scale(3);opacity:0}}
.xb-vs .vs-talk{z-index:3}.xb-vs .vs-side:has(.vs-p:nth-child(2)){gap:6px}.xb-vs .vs-side:has(.vs-p:nth-child(2)) .vs-p img{width:clamp(70px,20vw,150px)!important}.xb-vs .vs-side:has(.vs-p:nth-child(3)) .vs-p img{width:clamp(60px,17vw,120px)!important}.xb-vs .vs-side:has(.vs-p:nth-child(2)) .xb-vb{display:none}.xb-vs .vs-side:has(.vs-p:nth-child(2)) .vs-p b{font-size:clamp(15px,4vw,22px)!important}.xb-vs .vs-skip{z-index:3}
.v27vs .xb-vc{display:block;font-style:normal;font-size:11px;opacity:.85;margin-top:2px}.v27vs .xb-vb{display:flex;flex-direction:column;gap:3px;width:90px;margin:5px auto 0}.v27vs .xb-vb u{display:block;height:4px;background:#ffffff26}.v27vs .xb-vb s{display:block;height:100%;background:#fff;text-decoration:none}
.xb-vs .bx-cd,.xb-vs .xb-cd{font-size:28px!important}
.xb-spec{display:grid;grid-template-columns:74px 1fr;gap:10px;align-items:center;background:#0b0e11;border:1px solid var(--ln);padding:8px;margin-bottom:6px;border-radius:6px}
.xb-oct{width:70px;height:70px;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%);background:conic-gradient(from -60deg,var(--c1) 0 120deg,var(--c2) 0 240deg,var(--c3) 0 360deg);display:flex;align-items:center;justify-content:center}
.xb-oct i{font-style:normal;font-size:28px;width:58px;height:58px;display:flex;align-items:center;justify-content:center;background:#141a20;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}
.xb-spec.none .xb-oct i{color:#5f6b78}.xb-spt{display:flex;flex-direction:column;gap:2px;min-width:0}.xb-spt small{font-size:10px;letter-spacing:.14em;color:var(--a)}.xb-spec.none .xb-spt small{color:var(--mt)}.xb-spt b{font-size:15px}.xb-spt em{font-style:normal;font-size:11.5px;color:#aeb7bf;line-height:1.4}
.xb-leg{display:flex;gap:6px;margin-top:3px}.xb-leg i{font-style:normal;font-size:10px;color:#cfd6dc;display:flex;align-items:center;gap:3px}.xb-leg i::before{content:'';width:8px;height:8px;background:var(--cc);display:inline-block;transform:rotate(45deg)}
.xb-ps{border-left:4px solid var(--cc)!important}.xb-ps.on{border-left-color:#fff!important;box-shadow:inset 4px 0 0 var(--cc)}.xb-cc{font-style:normal;color:var(--cc)}.xb-ps.on .xb-cc{color:#4a3309;font-weight:800}
.xb-po{border-left:3px solid var(--cc)!important}.xb-cd{font-style:normal;font-size:9.5px;font-weight:700;padding:0 4px;border-radius:2px;background:color-mix(in srgb,var(--cc) 30%,transparent);color:#e9edf0;margin-left:2px}
/* codex · tactical */
.ar-wrap.xb-cx{--a:var(--g49a,#f2a93b);--ln:#ffffff1c;--mt:#8d98a3;--pn:#171c22;background:#0d1115;background-image:linear-gradient(#ffffff06 1px,transparent 1px),linear-gradient(90deg,#ffffff06 1px,transparent 1px);background-size:22px 22px;border-radius:14px;padding:12px;color:#e9edf0}
.xb-cx .ar-h{text-align:left;display:flex;flex-direction:column;gap:1px;margin:0 0 10px;padding:0 0 8px;border-bottom:1px solid #ffffff1c}.xb-cx .ar-h .xc-k{font-size:10.5px;letter-spacing:.18em;color:var(--a)}.xb-cx .ar-h b{font-size:20px;font-weight:800;letter-spacing:.02em}.xb-cx .ar-h small{font-size:12px;color:#8d98a3}
.xb-cx .cx-tabs{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:2px!important;scrollbar-width:none;border-bottom:1px solid #ffffff1c;margin:0 0 10px!important;padding:0!important}
.xb-cx .cx-tabs button{flex:none;background:transparent!important;border:0!important;border-bottom:2px solid transparent!important;border-radius:0!important;color:#8d98a3!important;padding:8px 10px!important;font-size:13px!important;box-shadow:none!important}.xb-cx .cx-tabs button.on{color:#fff!important;border-bottom-color:var(--a)!important;background:linear-gradient(transparent,#ffffff0d)!important}
.xb-cx .ar-sub{color:#8d98a3;font-size:12px;text-align:left}
.xb-cx .cx-h{display:flex;align-items:center;gap:8px;font-size:11.5px!important;letter-spacing:.14em;text-transform:uppercase;color:var(--a);margin:16px 0 6px!important;font-weight:800}.xb-cx .cx-h::after{content:'';flex:1;height:1px;background:#ffffff1c}.xb-cx .cx-h small{color:#8d98a3;letter-spacing:0}
.xb-cx .tr-path{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:4px;background:none!important;border:0!important;padding:0!important}
.xb-cx .tr-path>div{background:#141a20!important;border:1px solid #ffffff14!important;border-left:3px solid var(--a)!important;border-radius:4px!important;padding:8px 10px!important;color:#e9edf0;font-size:13px;line-height:1.5}.xb-cx .tr-path small{color:#9aa5af}
.xb-cx .tr-ch{display:grid!important;grid-template-columns:110px 1fr;gap:12px;align-items:center;text-align:left!important;background:#141a20;border:1px solid #ffffff14;border-top:3px solid var(--a);padding:10px;border-radius:4px}.xb-cx .tr-ch img{width:110px!important;height:130px!important;border-radius:3px!important;object-fit:cover;border:0!important;box-shadow:none!important}.xb-cx .tr-ch .big{font-size:18px!important;margin:0!important;text-align:left}.xb-cx .tr-ch .ar-sub{margin:2px 0 0}
.xb-cx .cx-st{display:grid!important;grid-template-columns:repeat(3,1fr);gap:4px}.xb-cx .cx-st span{background:#141a20!important;border:1px solid #ffffff14!important;border-radius:4px!important;padding:8px!important;text-align:left!important;display:flex;flex-direction:column}.xb-cx .cx-st b{font-size:20px!important;color:#fff}.xb-cx .cx-st small{color:#8d98a3;letter-spacing:.08em}
.xb-cx .cx-nav{display:grid!important;grid-template-columns:1fr auto 1fr;gap:4px}.xb-cx .cx-nav .ar-btn,.xb-cx>.ar-btn{background:#171c22!important;border:1px solid #ffffff1f!important;border-radius:4px!important;color:#e9edf0!important;box-shadow:none!important;font-size:12.5px!important;min-height:38px}
.xb-cx .sim-pick .sp{background:#141a20!important;border:1px solid #ffffff14!important;border-radius:4px!important;color:#e9edf0!important;box-shadow:none!important;overflow:hidden;position:relative}.xb-cx .sim-pick .sp img{border-radius:0!important;filter:saturate(.9)}.xb-cx .sim-pick .sp b{font-size:12px}.xb-cx .sim-pick .sp small{color:#8d98a3;font-size:10.5px}.xb-cx .sim-pick .sp::after{content:'';position:absolute;left:0;right:0;top:0;height:2px;background:var(--rc,var(--a))}
.xb-cx .sim-pick .sp.lk{filter:grayscale(1)}.xb-cx .sim-pick .sp.lk::before{content:'ลับ';position:absolute;top:36%;left:50%;transform:translate(-50%,-50%) rotate(-10deg);border:2px solid #e24b4a;color:#f08a83;padding:1px 10px;font-weight:900;z-index:2;background:#0d1115cc}
.xb-cx .cx-pr{background:#141a20!important;border:1px solid #ffffff14!important;border-radius:4px!important;margin-bottom:3px!important}.xb-cx .cx-pr b{color:#e9edf0}.xb-cx .cx-pr small{color:#9aa5af}
.xb-cx .bx-l>div,.xb-cx .cx-rl>div{background:#141a20!important;border:1px solid #ffffff14!important;border-radius:4px!important}
.xb-cx .pk-bar input,.xb-cx .pk-bar select{background:#171c22!important;color:#e9edf0!important;border:1px solid #ffffff1f!important;border-radius:4px!important}.xb-cx .pk-roles button{background:#171c22!important;color:#cfd6dc!important;border:1px solid #ffffff1f!important;border-radius:4px!important}.xb-cx .pk-roles button.on{background:var(--a)!important;color:#1a1203!important}
.xb-cxs{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:5px}.xb-req{font-size:10.5px;color:#8d98a3}.xb-cxc{border-left:3px solid var(--cc)!important}.xb-tier{color:var(--cc)!important;font-size:10.5px!important;letter-spacing:.04em}
@media(min-width:900px){.ar-wrap.sim:has(>.xb){width:min(1100px,100%)!important;max-width:1100px!important}.xb-map{width:100%}.xb-map .xb-lc{position:sticky;top:8px;align-self:start}.xb-sel,.xb-load,.xb-map{max-width:1080px;margin:0 auto}.xb-sel{display:grid;grid-template-columns:minmax(0,1fr) 360px;column-gap:14px}.xb-sel>*{grid-column:1}.xb-sel>.xb-prev{grid-column:2;grid-row:2/span 6;align-self:start;position:sticky;top:8px;grid-template-columns:1fr}.xb-sel>.xb-prev .xb-ph img{width:100%;height:300px}
 .xb-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.xb-rc>.xb-h:first-child{margin-top:0}
 .xb-pos{grid-template-columns:1fr}.xb-mhero .xb-mpv{height:300px}}

/* ===== v2 HUD · modern squad select (layout, type and motion only — palette unchanged) ===== */
.xb-sel{--ease:cubic-bezier(.2,.8,.2,1)}
@keyframes xbRing{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--a) 55%,transparent)}100%{box-shadow:0 0 0 9px transparent}}
@keyframes xbIn{from{opacity:.35;transform:translateY(6px) scale(.985)}to{opacity:1;transform:none}}
@keyframes xbGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.xb-sel .xb-top{gap:10px;margin-bottom:12px}
.xb-sel .xb-bk{width:40px;height:40px;border-radius:12px;font-size:24px;display:grid;place-items:center;transition:transform .15s var(--ease),border-color .15s}
.xb-sel .xb-bk:active{transform:scale(.92)}
.xb-ttl{display:flex;flex-direction:column;min-width:0}
.xb-ttl small{font-size:9.5px;letter-spacing:.26em;color:var(--a);font-weight:700}
.xb-sel .xb-ttl h2{font-size:19px;line-height:1.15}
.xb-sel .xb-mode{background:var(--pn);border:1px solid var(--ln);border-radius:12px;padding:3px;gap:2px;flex-wrap:nowrap}
.xb-sel .xb-mode button{border:0;background:transparent;border-radius:9px;min-height:32px;padding:0 10px;transition:background .18s,color .18s,box-shadow .18s}
.xb-sel .xb-mode button.on{background:var(--a);color:#1a1203;box-shadow:0 3px 12px -3px color-mix(in srgb,var(--a) 70%,transparent)}
.xb-sel .xb-modes{gap:6px;padding:2px 2px 6px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.xb-sel .xb-modes button{scroll-snap-align:start;min-width:78px;min-height:58px;border-radius:14px;gap:3px;transition:transform .18s var(--ease),background .18s,box-shadow .18s}
.xb-sel .xb-modes button i{font-size:20px}
.xb-sel .xb-modes button:active{transform:scale(.95)}
.xb-sel .xb-modes button.on{box-shadow:0 6px 18px -6px color-mix(in srgb,var(--a) 75%,transparent)}
.xb-sel .xb-md{font-size:12px;padding:0 4px;margin:0 0 10px}
/* tactical switch */
.xb-tac{display:flex;align-items:center;gap:12px;width:100%;text-align:left;color:inherit;font:inherit;background:var(--pn);border:1px solid var(--ln);border-radius:14px;padding:10px 12px;margin:0 0 10px;cursor:pointer;transition:border-color .2s,background .2s,transform .15s}
.xb-tac:active{transform:scale(.99)}
.xb-tac .xb-tk{flex:none;width:44px;height:26px;border-radius:13px;background:#ffffff1f;position:relative;transition:background .2s}
.xb-tac .xb-tk b{position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#e9edf0;transition:transform .22s var(--ease)}
.xb-tac span{display:flex;flex-direction:column;min-width:0;gap:1px}
.xb-tac span b{font-size:13px;letter-spacing:.12em;font-weight:800}
.xb-tac span b em{font-style:normal;font-size:10.5px;letter-spacing:.04em;color:var(--mt);margin-left:6px;font-weight:600}
.xb-tac span small{font-size:11.5px;color:var(--mt);line-height:1.35}
.xb-tac u{margin-left:auto;text-decoration:none;font-size:22px;opacity:.5;transition:opacity .2s,transform .2s}
.xb-tac.on{border-color:var(--a);background:color-mix(in srgb,var(--a) 9%,var(--pn))}
.xb-tac.on .xb-tk{background:var(--a)}
.xb-tac.on .xb-tk b{transform:translateX(18px);background:#1a1203}
.xb-tac.on span b em{color:var(--a)}
.xb-tac.on u{opacity:1;transform:rotate(-8deg) scale(1.1)}
/* slots */
.xb-sel .xb-strip{position:sticky;top:0;z-index:25;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center;margin:0 -4px 10px;padding:8px 4px;background:color-mix(in srgb,var(--bg) 84%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid var(--ln)}
.xb-sel .xb-side{gap:5px}
.xb-sel .xb-sl{border-radius:12px;min-height:50px;border-left-width:3px;overflow:hidden;transition:transform .18s var(--ease),outline-color .18s,background .18s}
.xb-sel .xb-sl.act{outline:2px solid var(--a);outline-offset:-2px;animation:xbRing 1.9s ease-out infinite}
.xb-sel .xb-slb{padding:5px 8px}
.xb-sel .xb-slb img{width:40px;height:40px;border-radius:10px;object-position:50% 15%;animation:xbIn .3s var(--ease) both}
.xb-sel .xb-slb b{font-size:12.5px}
.xb-sel .xb-slb .em b{font-size:14px;letter-spacing:.06em}
.xb-sel .xb-slx{width:34px;border-radius:0;transition:color .15s,background .15s}
.xb-sel .xb-slx:hover{background:#ffffff10;color:#fff}
.xb-sel .xb-vs{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--pn);border:1px solid var(--ln);font-size:11px;letter-spacing:.04em;font-style:italic}
/* focus panel */
.xb-sel .xb-prev{position:relative;border-radius:18px;border:1px solid var(--ln);border-top:1px solid var(--ln);padding:12px;gap:14px;overflow:hidden;background:linear-gradient(180deg,color-mix(in srgb,var(--pn) 92%,#fff),var(--pn))}
.xb-sel .xb-prev::before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,var(--a),color-mix(in srgb,var(--a) 20%,transparent))}
.xb-sel .xb-ph{border-radius:14px;overflow:hidden;background:#0b0e11}
.xb-sel .xb-ph img{border-radius:14px;animation:xbIn .32s var(--ease) both}
.xb-sel .xb-ph::after{content:'';position:absolute;left:0;right:0;bottom:0;height:42%;background:linear-gradient(transparent,#0b0e11d9);pointer-events:none}
.xb-st{position:absolute;left:7px;bottom:7px;z-index:2;font-size:10.5px;font-weight:800;letter-spacing:.04em;padding:3px 9px;border-radius:999px}
.xb-st.in{background:var(--a);color:#1a1203;box-shadow:0 4px 14px -4px color-mix(in srgb,var(--a) 80%,transparent)}
.xb-st.pv{background:#0f1317cc;color:#cfd6dc;border:1px dashed #ffffff55;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.xb-sel .xb-beta{z-index:2}
.xb-sel .xb-pd{gap:5px}
.xb-sel .xb-cs{font-size:10.5px;letter-spacing:.14em;text-transform:uppercase}
.xb-sel .xb-pn{font-size:21px;font-weight:800;animation:xbIn .3s var(--ease) both}
.xb-sel .xb-rb{border-radius:999px;padding:2px 9px}
.xb-sel .xb-bars{gap:6px 8px;margin-top:4px}
.xb-sel .xb-bars i{height:8px;border-radius:4px;overflow:hidden}
.xb-sel .xb-bars i b,.xb-sel .xb-bars i u{transform-origin:left;animation:xbGrow .55s var(--ease) both}
.xb-sel .xb-kit{gap:5px;margin:5px 0}
.xb-sel .xb-kit span{border-radius:999px;padding:4px 10px;border:1px solid var(--ln);background:#ffffff08}
.xb-sel .xb-vr{gap:7px;margin:6px 0;padding:8px;background:#ffffff08;border:1px solid var(--ln);border-radius:14px}
.xb-sel .xb-vr button{position:relative;width:46px;height:46px;border-radius:12px;border-width:2px;transition:transform .18s var(--ease),border-color .18s}
.xb-sel .xb-vr button:active{transform:scale(.92)}
.xb-sel .xb-vr button.on{transform:scale(1.07);border-color:var(--a)}
.xb-sel .xb-vr button.on:not(.fld){border-style:dashed}
.xb-sel .xb-vr button.fld{border-color:var(--a)}
.xb-sel .xb-vr button i{position:absolute;right:2px;bottom:2px;width:15px;height:15px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:8px;background:var(--a);color:#1a1203}
.xb-sel .xb-vr small{flex-basis:100%;font-size:10.5px}
.xb-sel .xb-btn{border-radius:12px;min-height:44px;transition:transform .15s var(--ease),filter .15s,box-shadow .2s}
.xb-sel .xb-btn:active:not(:disabled){transform:scale(.97)}
.xb-sel .xb-btn.pri{box-shadow:0 8px 20px -8px color-mix(in srgb,var(--a) 70%,transparent)}
.xb-sel .xb-prev .xb-btn{width:100%;margin-top:6px}
/* filters */
.xb-sel .xb-pl{gap:6px;border-bottom:0;margin:8px 0}
.xb-sel .xb-pl button{border:1px solid var(--ln);border-radius:999px;padding:6px 13px;transition:background .15s,border-color .15s,color .15s}
.xb-sel .xb-pl button.on{background:color-mix(in srgb,var(--a) 18%,transparent);border-color:var(--a);color:#fff}
.xb-sel .pk-bar input,.xb-sel .pk-bar select{border-radius:12px;min-height:42px;padding:0 12px}
.xb-sel .pk-roles button{border-radius:999px}
.xb-sel .pk3-rec img{border-radius:10px}
/* roster tiles */
.xb-sel .xb-grid{gap:8px!important}
.xb-sel .xb-grid .xb-t{padding:0!important;aspect-ratio:4/5;border:1px solid color-mix(in srgb,var(--rc,#888) 40%,transparent)!important;border-radius:14px!important;overflow:hidden;background:var(--pn)!important;box-shadow:none;transition:transform .18s var(--ease),box-shadow .18s,border-color .18s}
.xb-sel .xb-grid .xb-t>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 16%;border-radius:0;transition:transform .35s var(--ease)}
.xb-sel .xb-grid .xb-t>b{position:absolute!important;left:0!important;right:0!important;bottom:0!important;z-index:1;margin:0!important;height:auto!important;padding:28px 6px 17px!important;text-align:center!important;font-size:12px!important;font-weight:700;color:#fff!important;background:linear-gradient(transparent,#0b0d10f2 70%)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xb-sel .xb-grid .xb-t>small{position:absolute!important;left:0!important;right:0!important;bottom:3px!important;margin:0!important;z-index:2;text-align:center;font-size:9.5px;color:#b4bec8;letter-spacing:.04em}
.xb-sel .xb-grid .xb-t .pk-rc{border-radius:8px;padding:2px 5px;top:5px;left:5px}
.xb-sel .xb-grid .xb-t .npk-g{border-radius:8px;top:5px;right:5px;padding:1px 6px}
.xb-sel .xb-grid .xb-t .pk3-w{z-index:2;border-radius:8px}
.xb-sel .xb-grid .xb-t .xb-fm{z-index:2;left:5px;top:30px;border-radius:8px;padding:1px 5px}
.xb-sel .xb-grid .xb-t .xb-q{z-index:3;top:5px;right:auto;left:50%;transform:translateX(-50%);border-radius:999px;padding:2px 8px;box-shadow:0 4px 12px -3px #000}
@media(hover:hover){.xb-sel .xb-grid .xb-t:hover{transform:translateY(-3px);border-color:var(--a)!important;box-shadow:0 12px 22px -12px #000}.xb-sel .xb-grid .xb-t:hover>img{transform:scale(1.06)}}
.xb-sel .xb-grid .xb-t:active{transform:scale(.96)}
.xb-sel .xb-grid .xb-t.foc{border-color:var(--a)!important;box-shadow:0 0 0 2px var(--a),0 10px 22px -10px #000}
.xb-sel .xb-grid .xb-t.on.s0{border-color:#facc15!important;box-shadow:0 0 0 2px #facc15,0 10px 22px -12px #000}
.xb-sel .xb-grid .xb-t.on.s1{border-color:#ef4444!important;box-shadow:0 0 0 2px #ef4444,0 10px 22px -12px #000}
.xb-sel .xb-grid .xb-t.foc.on{box-shadow:0 0 0 2px #fff,0 10px 22px -10px #000}
/* bottom action bar */
.xb-sel .xb-bot{margin-top:12px;padding:8px;border:1px solid var(--ln);border-radius:16px;background:color-mix(in srgb,var(--bg) 88%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 -12px 30px -14px #000}
.xb-sel .xb-bot>.xb-btn,.xb-sel .xb-bot .npk-bot .xb-btn{min-height:46px}
.xb-sel .xb-hint{display:none}
@media(hover:hover) and (min-width:900px){.xb-sel .xb-hint{display:flex;border-top:0;gap:16px}.xb-sel .xb-hint kbd{border-radius:6px;padding:1px 6px;background:#ffffff0d}}
@media(max-width:560px){.xb-sel .xb-strip{grid-template-columns:minmax(0,1fr) 30px minmax(0,1fr);gap:5px}.xb-sel .xb-vs{width:28px;height:28px;font-size:10px}.xb-sel .xb-slb img{width:34px;height:34px}.xb-sel .xb-sl{min-height:44px}.xb-sel .xb-slb small{display:none}.xb-sel .xb-prev{grid-template-columns:104px 1fr;padding:10px;gap:10px}.xb-sel .xb-ph img{width:104px}.xb-sel .xb-pn{font-size:18px}}

.xb-sel{align-content:start}
.xb-sel .xb-modes{align-items:flex-start}
.xb-sel .xb-modes button{height:62px;min-height:0;justify-content:center}
.xb-sel .xb-pl button{min-height:0;height:34px;padding:0 14px;line-height:1}
.xb-sel .xb-ph{height:100%}
@media(max-width:560px){.xb-sel .xb-top{flex-wrap:wrap}.xb-sel .xb-top .xb-mode{order:3;width:100%;margin-left:0}.xb-sel .xb-top .xb-mode button{flex:1;padding:0 4px}.xb-sel .xb-ph img{height:100%;min-height:150px}}

.xb-sel .xb-bot .npk-bot{position:static!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}
.xb-sel .xb-strip{top:-12px;margin-top:0;padding-top:16px;background:color-mix(in srgb,var(--bg) 94%,transparent)}
@media(min-width:900px){.xb-sel>.xb-prev{grid-row:2/span 40}}
@media(prefers-reduced-motion:reduce){.xb-sel *,.xb-sel *::before{animation:none!important;transition:none!important}}
`;const s=document.createElement('style');s.id='brx-css';s.textContent=css;document.head.appendChild(s);
})();

/* leaving Operation for plain Brawl: never keep the Operation session alive (it hijacked the next Brawl launch) */
(function(){const clr=()=>{try{window.__OPM=null;window.OPS_ON=0;if(typeof TACON!=='undefined')TACON=false}catch(e){}};
 try{const _m=menu;menu=function(){clr();return _m.apply(this,arguments)}}catch(e){}
 try{const _c=closeArena;closeArena=function(){clr();return _c.apply(this,arguments)}}catch(e){}
 document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('[data-g="brawl"],[data-open="brawl"],#brawlBtn');if(t)clr()},true)})();
