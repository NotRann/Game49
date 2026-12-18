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
const okFor=(P,p)=>!P.only||(P.only==='m')===isMelee(p);
const nm=p=>{try{return pkN(p)}catch(e){return p.name.split(' ')[0]}};
const unitOf=p=>{try{return (window.DZ&&DZ.unit&&DZ.unit(p))||''}catch(e){return ''}};
const callOf=p=>{try{return (window.DZ&&DZ.call&&DZ.call(p))||''}catch(e){return ''}};

/* ---------- perk icons ---------- */
function ico(P,t,sz=30,cls=''){const c=TC[t];return `<svg class="xb-pi ${cls}" width="${sz}" height="${sz}" viewBox="0 0 40 40" style="color:${c}" role="img" aria-label="${E(P?P.n:'')}"><rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" fill="#0e1216" stroke="currentColor" stroke-width="1.4"/>${P?`<g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" transform="translate(20 20) scale(.6) translate(-20 -20)">${P.g}</g>`:''}</svg>`}

/* ---------- perk selection storage ---------- */
let SELP={};try{SELP=JSON.parse(LSg('brPerks','{}'))||{}}catch(e){}
function perksOf(p){const s=(SELP[p.name]||[0,0,0]).slice(0,3);return s.map((j,t)=>{let x=PK[t][j]?j:0;if(!okFor(PK[t][x],p))x=PK[t].findIndex(P=>okFor(P,p));return Math.max(0,x)})}
function setPerk(p,t,j){const s=perksOf(p);s[t]=j;SELP[p.name]=s;LSs('brPerks',JSON.stringify(SELP))}
function rndPerks(p){const s=[0,1,2].map(t=>{const ok=PK[t].map((P,j)=>okFor(P,p)?j:-1).filter(j=>j>=0);return ok[Math.floor(Math.random()*ok.length)]});SELP[p.name]=s;LSs('brPerks',JSON.stringify(SELP))}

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
brPick=function(sel=[],keep){arRound.textContent='🎯 เลือกกำลังพล';const n=BR_N,W=brWins(),favs=(O.favs||[]),keepY=keep?arBody.scrollTop:0;
 let pool=draftPool();pool=pool.filter(p=>favs.includes(p.i)).concat(pool.filter(p=>!favs.includes(p.i)));
 sel=[...Array(2*n)].map((_,j)=>sel[j]!=null&&pool.some(p=>p.i===sel[j])?sel[j]:null);
 if(BR_ACT>=2*n)BR_ACT=0;if(sel[BR_ACT]!=null){const e=sel.findIndex(x=>x==null);if(e>=0)BR_ACT=e}
 const foc=BR_FOC!=null&&pool.some(p=>p.i===BR_FOC)?BR_FOC:(sel[BR_ACT]!=null?sel[BR_ACT]:pool[0].i);
 const full=sel.every(x=>x!=null),sideOf=j=>j<n?0:1,lab=j=>`${sideOf(j)?'B':'A'}${j%n+1}`;
 const slot=j=>{const id=sel[j],p=id!=null?RGP[id]:null,act=j===BR_ACT;return `<div class="xb-sl s${sideOf(j)}${act?' act':''}"><button class="xb-slb" data-v="s:${j}" aria-label="ช่อง ${lab(j)}">${p?`<img src="${p.img}" alt=""><span><b>${E(nm(p))}</b><small>${lab(j)}${n>1&&j%n===0?' · หัวหน้า':''}</small></span>`:`<span class="em"><b>${lab(j)}</b><small>${act?'เลือกด้านล่าง':'ว่าง'}</small></span>`}</button>${p?`<button class="xb-slx" data-v="x:${j}" aria-label="ล้างช่อง">✕</button>`:`<button class="xb-slx" data-v="rs:${j}" aria-label="สุ่มช่องนี้">🎲</button>`}</div>`};
 const P=RGP[foc],k=kitOf(P),at=sel.indexOf(foc),un=unitOf(P),cs=callOf(P);
 const pls=[...new Set(pool.map(platOf).filter(Boolean))].sort((a,b)=>PLO.indexOf(a)-PLO.indexOf(b));if(PLF!=='all'&&!pls.includes(PLF))PLF='all';
 const tile=p=>{const q=sel.indexOf(p.i),w=W[p.name]||0;return `<button class="sp pk3-t xb-t${q>=0?' on s'+sideOf(q):''}${p.i===foc?' foc':''}" data-pl="${E(platOf(p))}" style="--rc:${(BR_CLS[brClassOf(p)]||{}).col||'#888'}" data-v="f:${p.i}" ${pkAttrs(p)}>${pkRole(p)}${favs.includes(p.i)?'<span class="pk3-fv">⭐</span>':''}<img src="${p.img}" alt="" loading="lazy"><b>${E(nm(p))}</b><small>${E(unitOf(p)||k.t)}</small>${w?`<span class="pk3-w">🏆${w}</span>`:''}${q>=0?`<i class="xb-q s${sideOf(q)}">${lab(q)}</i>`:''}</button>`};
 const rec=brRecent().filter(i=>pool.some(p=>p.i===i));
 simScr(`<div class="xb xb-sel"><div class="xb-top"><button class="xb-bk" data-v="back" aria-label="กลับเมนู">‹</button><h2>เลือกกำลังพล</h2><div class="xb-mode">${[1,2,3].map(x=>`<button data-v="n${x}" class="${n===x?'on':''}">${x}v${x}</button>`).join('')}<button data-v="tour" title="ทัวร์นาเมนต์">🏆</button><button data-v="rush" title="Boss Rush">👑</button><button data-v="surv" title="Survival">🧟</button></div></div>
  <div class="xb-strip"><div class="xb-side">${[...Array(n)].map((_,j)=>slot(j)).join('')}</div><span class="xb-vs">VS</span><div class="xb-side">${[...Array(n)].map((_,j)=>slot(n+j)).join('')}</div></div>
  ${n===1?brMatchStrip(sel,n):`${brSynChips(sel.slice(0,n).filter(x=>x!=null).map(i=>RGP[i]))}${brSynChips(sel.slice(n).filter(x=>x!=null).map(i=>RGP[i]))}${brMatchStrip(sel,n)}`}
  <div class="xb-prev"><div class="xb-ph"><img src="${P.img}" alt="">${isBeta(P)?'<span class="xb-beta">BETA</span>':''}</div><div class="xb-pd"><small class="xb-cs">${E(un||'')}${cs&&un?' · ':''}${E(cs)}</small><b class="xb-pn">${E(nm1(P.name))}</b><small class="xb-kt">${E(k.t)}${isBeta(P)?'':` · ❤️ ${brHP(P)}`} · 🏆 ${W[P.name]||0}</small><div class="xb-rbs">${roleBadges(P)}</div>${bars(P)}
   <div class="xb-kit"><span>${k.wp.ic} ${E(k.wp.n)}</span><span>${k.ab.ic} ${E(k.ab.n)}</span><span>${k.ul.ic} ${E(k.ul.n)}</span></div>
   <button class="xb-btn${at>=0?'':' pri'}" data-v="a:${foc}">${at>=0?`✕ เอาออกจาก ${lab(at)}`:`เลือก → ${lab(BR_ACT)}`}</button></div></div>
  ${pls.length>1?`<div class="xb-pl" role="tablist">${['all',...pls].map(w=>`<button data-plt="${E(w)}" class="${PLF===w?'on':''}">${w==='all'?'ทุกหมวด':E(w)}</button>`).join('')}</div>`:''}
  ${pkBar()}
  ${rec.length?`<div class="pk3-rec"><span>🕘 ล่าสุด</span>${rec.map(i=>`<button data-v="f:${i}"><img src="${RGP[i].img}" alt=""></button>`).join('')}</div>`:''}
  <div class="sim-pick pk3-grid xb-grid${PLF!=='all'?' plf':''}" data-plf="${E(PLF)}">${pool.map(tile).join('')}</div>
  <div class="xb-bot"><button class="xb-btn" data-v="rnd">🎲 สุ่มทั้งหมด</button><button class="xb-btn pri" data-v="go" ${!full?'disabled':''}>ต่อไป · ชุดปฏิบัติการ (${sel.filter(x=>x!=null).length}/${2*n})</button></div>
  <div class="xb-hint"><span><kbd>↵</kbd>ต่อไป</span><span><kbd>R</kbd>สุ่ม</span><span><kbd>Esc</kbd>เมนู</span></div></div>`);
 pkWire(arBody);
 const grid=arBody.querySelector('.xb-grid');const plStyle=()=>{grid.classList.toggle('plf',PLF!=='all');grid.dataset.plf=PLF;grid.querySelectorAll('.xb-t').forEach(t=>t.classList.toggle('plh',PLF!=='all'&&t.dataset.pl!==PLF))};plStyle();
 arBody.querySelectorAll('[data-plt]').forEach(b=>b.onclick=()=>{PLF=b.dataset.plt;LSs('brPlt',PLF);arBody.querySelectorAll('[data-plt]').forEach(x=>x.classList.toggle('on',x===b));plStyle()});
 if(keep)arBody.scrollTop=keepY;
 const nextEmpty=()=>{const e=sel.findIndex(x=>x==null);if(e>=0)BR_ACT=e};
 const put=i=>{const q=sel.indexOf(i);if(q>=0){sel[q]=null;BR_ACT=q;return}sel[BR_ACT]=i;nextEmpty()};
 keyNav({Enter:'go',r:'rnd',R:'rnd',Escape:'back'});
 simWait().then(v=>{keyOff();if(v==='back'){BR_FOC=null;return menu()}if(v==='tour')return trStart();if(v==='rush')return rushStart();if(v==='surv')return svPick();
  if(v.startsWith('rs:')){const j=+v.slice(3),c=pool.filter(p=>!sel.includes(p.i));if(c.length){sel[j]=rgPick(c).i;BR_FOC=sel[j]}nextEmpty();return brPick(sel,1)}
  if(v[0]==='n'&&v.length===2){BR_N=+v[1];LSs('brN',BR_N);BR_ACT=0;return brPick(sel)}
  if(v==='rnd'){const r=brRnd(n);if(n===1&&SUP_ON)supRnd(r);brRecentAdd(r);return brIntro(r)}
  if(v==='go'){if(!full)return brPick(sel,1);brRecentAdd(sel);return brIntro(sel)}
  if(v.startsWith('s:')){BR_ACT=+v.slice(2);if(sel[BR_ACT]!=null)BR_FOC=sel[BR_ACT];return brPick(sel,1)}
  if(v.startsWith('x:')){const j=+v.slice(2);sel[j]=null;BR_ACT=j;return brPick(sel,1)}
  if(v.startsWith('f:')){const i=+v.slice(2);BR_FOC=i;if(sel.indexOf(i)<0&&sel[BR_ACT]==null)put(i);return brPick(sel,1)}
  if(v.startsWith('a:')){put(+v.slice(2));return brPick(sel,1)}
  return brPick(sel,1)})};

/* keyboard helper for xb screens (PC) */
let KH=null;function keyNav(map){keyOff();KH=e=>{if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;if(document.getElementById('g49set'))return;const v=map[e.key];if(!v)return;const b=arBody.querySelector(`[data-v="${v}"]`);if(b&&!b.disabled){e.preventDefault();b.click()}};document.addEventListener('keydown',KH)}
function keyOff(){if(KH)document.removeEventListener('keydown',KH);KH=null}

/* ============ 2 · LOADOUT (replaces brIntro / brTeamIntro) ============ */
let LF=0,LT=1;
brTeamIntro=ids=>brIntro(ids);
brIntro=function(ids){const n=ids.length/2,P=ids.map(i=>RGP[i]);arRound.textContent='🎯 ชุดปฏิบัติการ';if(LF>=P.length)LF=0;
 const p=P[LF],k=kitOf(p),sel=perksOf(p),pk=PERK_ON(),hpM=LONG_ON()?1.6:1;
 const tab=(q,j)=>`<button class="xb-ft s${j<n?0:1}${j===LF?' on':''}" data-v="lf:${j}"><img src="${q.img}" alt=""><span>${E(nm(q))}</span></button>`;
 const pslot=t=>{const P0=PK[t][sel[t]];return `<button class="xb-ps${t===LT?' on':''}" data-v="lt:${t}">${ico(P0,t,34)}<span><small>เพิร์ก ${t+1} · ${D.TN[t]}</small><b>${E(P0.n)}</b></span><em>${t?`T+0:${TT[t]}`:'ทันที'}</em></button>`};
 const popt=(P0,j)=>{const ok=okFor(P0,p);return `<button class="xb-po${sel[LT]===j?' on':''}${ok?'':' lk'}" data-v="${ok?'pk:'+j:'lk'}"${ok?'':' aria-disabled="true"'}>${ok?ico(P0,LT,30):'<span class="xb-lk">🔒</span>'}<span><b>${E(P0.n)}</b><small>${ok?E(P0.d):(P0.only==='r'?'เฉพาะระยะไกล':'เฉพาะระยะประชิด')}</small></span></button>`};
 const sideHP=s=>P.slice(s*n,s*n+n).reduce((a,q)=>a+Math.round(brHP(q)*hpM),0);
 simScr(`<div class="xb xb-load"><div class="xb-top"><button class="xb-bk" data-v="swap" aria-label="เปลี่ยนตัว">‹</button><h2>ชุดปฏิบัติการ</h2><span class="xb-tag">${n}v${n} · BRAWL</span></div>
  <div class="xb-fts"><div>${P.slice(0,n).map((q,j)=>tab(q,j)).join('')}</div><span class="xb-vs">VS</span><div>${P.slice(n).map((q,j)=>tab(q,n+j)).join('')}</div></div>
  ${n>1?`<div class="xb-tm"><span class="s0">ทีม A · ❤️ ${sideHP(0)}</span><span class="s1">ทีม B · ❤️ ${sideHP(1)}</span></div>${brSynChips(P.slice(0,n))}${brSynChips(P.slice(n))}`:brMatchStrip(ids,1)}
  <div class="xb-cols"><div class="xb-lc"><div class="xb-prev s${LF<n?0:1}"><div class="xb-ph"><img src="${p.img}" alt="">${isBeta(p)?'<span class="xb-beta">BETA</span>':''}</div><div class="xb-pd"><small class="xb-cs">${E(unitOf(p))}${callOf(p)&&unitOf(p)?' · ':''}${E(callOf(p))}</small><b class="xb-pn">${E(nm1(p.name))}</b><small class="xb-kt">${E(k.t)}${isBeta(p)?'':` · ❤️ ${Math.round(brHP(p)*hpM)}`}${k.sp&&k.sp!==1?` · 💨×${k.sp}`:''}</small><div class="xb-rbs">${roleBadges(p)}</div>${bars(p,pk?perkAdd(p,sel):[0,0,0])}</div></div>
  <div class="xb-h">อุปกรณ์</div>
  <div class="xb-row"><i>${k.wp.ic}</i><span><small>อาวุธ${(G0('BR_WK')||{})[k.wp.k]?' · '+E((G0('BR_WK')||{})[k.wp.k]):''}</small><b>${E(k.wp.n)}</b><em>${brWpD(k.wp)}</em></span></div>
  <div class="xb-row"><i>${k.ab.ic}</i><span><small>สกิล · ทุก ${k.ab.cd}s</small><b>${E(k.ab.n)}</b><em>${k.ab.d||brED(k.ab.e)}</em></span></div>
  <div class="xb-row"><i>${k.ul.ic}</i><span><small>อัลติ</small><b>${E(k.ul.n)}</b><em>${k.ul.d||brED(k.ul.e)}</em></span></div>
  ${brPassives(k).map(([a,b])=>`<div class="xb-row ps"><i>🔷</i><span><small>พาสซีฟ</small><b>${a}</b><em>${b}</em></span></div>`).join('')}
  </div><div class="xb-rc"><div class="xb-h">เพิร์ก <button class="xb-sw${pk?' on':''}" data-v="pkT">${pk?'เปิด':'ปิด'}</button>${pk?`<button class="xb-mini" data-v="pkR">🎲 สุ่มเพิร์ก</button>${n>1?'<button class="xb-mini" data-v="pkC">คัดลอกให้ทั้งทีม</button>':''}`:''}</div>
  ${pk?`<div class="xb-pss">${[0,1,2].map(pslot).join('')}</div><div class="xb-pos"><div class="xb-poh">${D.TN[LT]} · ${LT?`ทำงานที่ T+0:${TT[LT]} (เร็วขึ้นเมื่อทำหรือรับดาเมจ)`:'ทำงานตั้งแต่เริ่ม'}</div>${PK[LT].map(popt).join('')}</div>`:'<p class="xb-off">ปิดเพิร์กอยู่ · ทุกคนสู้ด้วยค่าพื้นฐาน</p>'}
  ${n===1?`<div class="xb-h">ซัพพอร์ต <button class="xb-sw${SUP_ON?' on':''}" data-v="spT">${SUP_ON?'เปิด':'ปิด'}</button></div>${SUP_ON?`<div class="ar-row" style="gap:6px;margin:6px 0">${supBtn(0,ids)}${supBtn(1,ids)}</div>`:''}`:''}
  ${window.MAN?`<div class="ac-btns" style="margin:6px 0 0">${MAN.introBtns()}</div>${MAN.introNote()}`:''}
  ${brRulesRow()}</div></div>
  <div class="xb-bot"><button class="xb-btn" data-v="flip">⇄ สลับฝั่ง</button><button class="xb-btn" data-v="rnd">🎲 คู่ใหม่</button><button class="xb-btn pri wide" data-v="go">ต่อไป · พื้นที่ปฏิบัติการ</button></div>
  <div class="xb-hint"><span><kbd>Tab</kbd>คนถัดไป</span><span><kbd>1-3</kbd>ช่องเพิร์ก</span><span><kbd>↵</kbd>ต่อไป</span><span><kbd>Esc</kbd>กลับ</span></div></div>`);
 keyNav({Enter:'go',Escape:'swap',Tab:`lf:${(LF+1)%P.length}`,'1':'lt:0','2':'lt:1','3':'lt:2'});
 simWait().then(v=>{keyOff();if(window.MAN&&MAN.introAct(v,()=>brIntro(ids)))return;
  if(v.startsWith('lf:')){LF=+v.slice(3);return brIntro(ids)}if(v.startsWith('lt:')){LT=+v.slice(3);return brIntro(ids)}
  if(v.startsWith('pk:')){setPerk(p,LT,+v.slice(3));if(LT<2)LT++;return brIntro(ids)}if(v==='lk')return brIntro(ids);
  if(v==='pkT'){LSs('brPerkOn',pk?'0':'1');return brIntro(ids)}if(v==='pkR'){rndPerks(p);return brIntro(ids)}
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
function mapSel(ids){arRound.textContent='🗺️ พื้นที่ปฏิบัติการ';const keys=Object.keys(BR_MAPS),cur=BR_MAP==='rnd'||!BR_MAPS[BR_MAP]?'rnd':BR_MAP,fair=FAIR_ON();
 const k=cur==='rnd'?null:cur,M=k&&BR_MAPS[k],L=k&&D.LORE[k];
 const pool=fair?keys.filter(x=>D.FAIR.includes(x)):keys;
 simScr(`<div class="xb xb-map"><div class="xb-top"><button class="xb-bk" data-v="back" aria-label="กลับ">‹</button><h2>พื้นที่ปฏิบัติการ</h2><span class="xb-tag">${keys.length} แผนที่</span></div>
  <div class="xb-cols"><div class="xb-lc">${k?`<div class="xb-mhero">${mapPrev(k)}<div class="xb-mcap"><small>GRID ${String(keys.indexOf(k)+1).padStart(2,'0')}${D.FAIR.includes(k)?' · ยุติธรรม':''}</small><b>${M.ic} ${E(M.n)}</b></div></div>
   ${L?`<p class="xb-lore">${E(L[1])}</p>`:''}<p class="xb-rule">${E(M.d)}</p>
   <div class="xb-mst"><span>ขนาด</span>${lv(M.sz?(M.sz>=540?3:2):1,'#f2a93b')}<span>ที่กำบัง</span>${lv(D.CV[k]||0,'#f2a93b')}<span>อันตราย</span>${lv(D.HZ[k]||0,'#e24b4a')}</div>`
  :`<div class="xb-mhero rnd"><div class="xb-mpv" style="--mb:#1b2128"><span class="xb-mic">🎲</span></div><div class="xb-mcap"><small>สุ่มทุกแมตช์</small><b>🎲 สุ่มแผนที่</b></div></div><p class="xb-rule">สุ่มจาก ${pool.length} แผนที่${fair?' (เฉพาะแผนที่ยุติธรรม)':''}</p>`}
  </div><div class="xb-rc"><div class="xb-h">สุ่มเฉพาะแผนที่ยุติธรรม <button class="xb-sw${fair?' on':''}" data-v="fair">${fair?'เปิด':'ปิด'}</button></div>
  <div class="xb-mg"><button class="xb-mt${cur==='rnd'?' on':''}" data-v="m:rnd"><span class="xb-mpv" style="--mb:#1b2128"><span class="xb-mic">🎲</span></span><b>สุ่ม</b></button>${keys.map(x=>{const m=BR_MAPS[x];return `<button class="xb-mt${cur===x?' on':''}${fair&&!D.FAIR.includes(x)?' uf':''}" data-v="m:${x}">${mapPrev(x)}<b>${m.ic} ${E(m.n)}</b></button>`}).join('')}</div></div></div>
  <div class="xb-bot"><button class="xb-btn" data-v="back">‹ ชุดปฏิบัติการ</button><button class="xb-btn pri wide" data-v="go">เริ่มปฏิบัติการ</button></div>
  <div class="xb-hint"><span><kbd>R</kbd>สุ่ม</span><span><kbd>↵</kbd>เริ่ม</span><span><kbd>Esc</kbd>กลับ</span></div></div>`);
 keyNav({Enter:'go',Escape:'back',r:'m:rnd',R:'m:rnd'});
 simWait().then(v=>{keyOff();if(v==='back')return brIntro(ids);if(v==='fair'){LSs('brFair',fair?'0':'1');return mapSel(ids)}
  if(v.startsWith('m:')){BR_MAP=v.slice(2);LSs('brMap',BR_MAP);return mapSel(ids)}
  if(v==='go'){SER=null;return brFight(ids)}return mapSel(ids)})}
window.brMapSel=mapSel;
const _mk=brMapKey;brMapKey=function(k){const kk=k||BR_MAP;if(kk==='rnd'&&FAIR_ON()){const L=D.FAIR.filter(x=>BR_MAPS[x]);if(L.length)return rgPick(L)}return _mk.apply(this,arguments)};

/* ============ 4 · ENGINE: perks · longer brawl · hybrid heal ============ */
const normal=o=>!(o&&(o.tour||o.rush||o.surv||o.daily||o.net||o.replay));
const _fight=brFight;brFight=function(ids,o={}){const r=_fight.apply(this,arguments);try{setup(BR,o||{})}catch(e){console.warn('brx',e)}return r};
function setup(B,o){if(!B||B.sim)return;B.bx=1;const nrm=normal(o)&&B.custom;
 B.f.forEach(f=>{const R=rolesOf(f.p);f.hyb=R.hyb});
 if(nrm&&LONG_ON())B.f.forEach(f=>{f.mx=Math.round(f.mx*1.6);f.hp=f.mx});
 B.pkOn=nrm&&PERK_ON();
 if(B.pkOn)B.f.forEach(f=>{if(f.p.npc)return;f.pk=perksOf(f.p);f.pkA=[0,0,0];f.pkT=0;f.pkB=0;f.pkN=0;f.pkLog=[]});
 if(B.hud)B.f.forEach((f,k)=>{const h=B.hud[k];if(!h||!h.el||!f.pk)return;const d=document.createElement('div');d.className='xb-hl';d.innerHTML=`<i class="ln"><b></b></i>${f.pk.map((j,t)=>`<span class="nd t${t}" style="left:${t*50}%">${ico(PK[t][j],t,20)}</span>`).join('')}`;h.el.after(d);h.pl=d;h.pln=d.querySelector('.ln b');h.pnd=[...d.querySelectorAll('.nd')]});
 const st=document.querySelector('.ar-wrap.br');if(st)st.classList.add('xb-arena');
 vsCount()}
function act(B,f,t){f.pkA[t]=1;const P=PK[t][f.pk[t]];f.pkFl=B.time;f.pkLog.push(P.n);
 switch(P.k){case'armor':f.pkDR=.08;break;case'run':f.sp*=1.1;break;case'tough':{const a=Math.round(f.mx*.08);f.mx+=a;f.hp+=a;break}case'regen':f.pkReg=3;break;case'dodge':f.pkDodge=.08;break;
  case'rof':f.bAspd=(f.bAspd||1)/1.15;break;case'aim':f.w=Object.assign({},f.w,{spd:(f.w.spd||320)*1.12},f.w.r&&f.w.r<900?{r:f.w.r*1.12}:{});break;case'cqc':f.bDmg=(f.bDmg||1)*1.12;break;case'reload':f.pkRl=1;break;case'ultc':f.bUlt=(f.bUlt||1)*1.15;break;
  case'team':B.f.filter(x=>x.s===f.s&&x.hp>0&&!x.bench).forEach(x=>x.sh=Math.min(300,(x.sh||0)+80));break;
  case'undying':f.pkUnd=1;break;case'hunt':f.pkHunt=1;break;case'medic':f.pkMed=1;break;case'rage':f.pkRage=1;break;case'reflect':f.pkRef=.15;break;case'final':f.pkFin=1;break}
 try{brPop(f.x,f.y-f.r-34,'◆ '+P.n,TC[t],15);brFeed(`📻 ${nm1(f.p.name)}: ${P.n} ทำงาน`)}catch(e){}}
const _step=brStep;brStep=function(dt){const r=_step.apply(this,arguments);try{const B=BR;if(B&&B.pkOn&&!B.over)B.f.forEach(f=>{if(!f.pk||f.hp<=0||f.bench||f.off)return;f.pkT+=dt;const g=f.pkT+f.pkB;f.pkG=g;
  for(let t=0;t<3;t++)if(!f.pkA[t]&&g>=TT[t])act(B,f,t);
  if(f.pkReg){f.pkReg-=dt;if(f.pkReg<=0){f.pkReg=3;brHeal(f,f.mx*.01)}}
  if(f.pkRl&&f.abT>0)f.abT-=dt*.136;
  if(f.pkMed===1&&f.hp<f.mx*.4){f.pkMed=2;f.pkN++;brHeal(f,f.mx*.1);brFeed(`📻 ${nm1(f.p.name)}: พยาบาลสนาม!`)}
  if(f.pkRage===1&&f.hp<f.mx*.3){f.pkRage=2;f.pkN++;f.bAspd=(f.bAspd||1)/1.2;f.sp*=1.1;brPop(f.x,f.y-f.r-34,'◆ คลั่ง!',TC[2],16)}})}catch(e){}return r};
const _dmg=brDmg;brDmg=function(src,tgt,amt,kind,o={}){const B=BR;
 if(!B||!B.pkOn||!src||!tgt||B.over||tgt.hp<=0||tgt.off)return _dmg.apply(this,arguments);
 const foe=src!==tgt&&src.s!==tgt.s&&kind!=='self';
 if(foe&&kind!=='dot'&&kind!=='refl'&&tgt.pkDodge&&Math.random()<tgt.pkDodge){tgt.pkN=(tgt.pkN||0)+1;try{brPop(tgt.x,tgt.y-tgt.r-14,'หลบ!','#5dcaa5',15)}catch(e){}return}
 if(foe){let m=1;if(tgt.pkDR)m*=1-tgt.pkDR;if(src.pkHunt&&tgt.hp<tgt.mx*.3)m*=1.15;if(src.pkFin&&kind==='ult')m*=1.2;amt*=m}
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
 if(B.pkOn)B.f.forEach((f,k)=>{const h=B.hud[k];if(!h||!h.pl)return;const g=f.pkG||0;h.pln.style.width=Math.min(100,g/TT[2]*100)+'%';h.pnd.forEach((e,t)=>e.classList.toggle('on',!!f.pkA[t]));h.pl.classList.toggle('fl',B.time-(f.pkFl??-9)<.8)})}catch(e){}return r};

/* ---------- result: stamp + perk report ---------- */
const _res=brResult;brResult=function(){const r=_res.apply(this,arguments);try{const B=BR,el=document.getElementById('brEnd'),w=el&&el.querySelector('.br-win');if(!B||!w)return r;
 const W=B.f.filter(f=>f.s===B.over.w),mvp=W.reduce((a,b)=>(b.dealt||0)>(a.dealt||0)?b:a);
 w.insertAdjacentHTML('afterbegin',`<div class="xb-stamp">ภารกิจสำเร็จ · ทีม ${B.over.w?'B':'A'}</div>`);
 const rep=B.f.filter(f=>f.pkLog&&f.pkLog.length).map(f=>`<span class="s${f.s}"><b>${E(nm1(f.p.name))}</b> ${f.pk.map((j,t)=>f.pkA[t]?ico(PK[t][j],t,18):'').join('')}${f.pkN?` <em>ทริกเกอร์ ${f.pkN}</em>`:''}</span>`).join('');
 w.insertAdjacentHTML('beforeend',`<div class="xb-mvp">MVP · <b>${E(nm1(mvp.p.name))}</b> · ดาเมจ ${Math.round(mvp.dealt||0)}</div>${rep?`<div class="xb-prep"><small>เพิร์กที่ทำงาน</small>${rep}</div>`:''}`)}catch(e){}return r};

/* ---------- VS overlay extras (used by v27 vsShow) ---------- */
function vsInfo(f){try{const u=unitOf(f.p),pk=f.pk||(BR&&BR.custom&&PERK_ON()&&!f.p.npc?perksOf(f.p):null);return `${u?`<em class="xb-vu">${E(u)}</em>`:''}${pk?`<i class="xb-vp">${pk.map((j,t)=>ico(PK[t][j],t,26)).join('')}</i>`:''}`}catch(e){return ''}}
function vsMid(run){try{const M=BR_MAPS[run.map]||{};return `<em class="xb-vm">${M.ic||''} ${E(M.n||'')}</em><i class="xb-cd">T−3</i>`}catch(e){return ''}}
function vsCount(){let n=3;const tick=()=>{const el=document.querySelector('.v27vs .xb-cd');if(!el)return;n--;el.textContent=n>0?`T−${n}`:'เริ่ม';if(n>0)setTimeout(tick,700)};setTimeout(tick,700)}

/* ============ 5 · CODEX: เพิร์ก + พื้นที่ ============ */
const _cx=codex;
function cxTabs(top){return [['f','👥 ตัวละคร'],['r','🔗 สัมพันธ์'],['s','🧩 ทีม'],['b','👹 บอส'],['fb','⚽ ฟุตบอล'],['m','🗺️ พื้นที่'],['pk','◆ เพิร์ก'],['o','🎮 โหมด']].map(([k,n])=>`<button data-v="t:${k}" class="${top===k?'on':''}">${n}</button>`).join('')}
codex=function(tab='f',sel=null){const top=String(tab).split(':')[0];
 if(top!=='pk'&&top!=='m'){const r=_cx.apply(this,arguments);try{const t=arBody.querySelector('.cx-tabs');if(t){t.innerHTML=cxTabs(top);t.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>codex(b.dataset.v.slice(2)))}arBody.querySelector('.ar-wrap')?.classList.add('xb-cx')}catch(e){}return r}
 arRound.textContent='📖 คลังข่าวกรอง';let body='';const sub=String(tab).split(':')[1];
 if(top==='pk'){body=`<p class="ar-sub">เลือกได้ 1 เพิร์กต่อชั้นในหน้าชุดปฏิบัติการ · ชั้น 1 ทำงานตั้งแต่เริ่ม · ชั้น 2 ที่ T+0:15 · ชั้น 3 ที่ T+0:30 · ทำหรือรับดาเมจแล้วเกจขึ้นเร็วขึ้น · ใช้เฉพาะ Brawl ปกติ</p>`+
  PK.map((L,t)=>`<p class="cx-h" style="color:${TC[t]}">ชั้น ${t+1} · ${D.TN[t]} <small>${t?`T+0:${TT[t]}`:'ทันที'}</small></p><div class="xb-cxp">${L.map(P=>`<div class="xb-cxc">${ico(P,t,44)}<span><b>${E(P.n)}</b>${P.only?`<em>${P.only==='r'?'เฉพาะระยะไกล':'เฉพาะระยะประชิด'}</em>`:''}<small>${E(P.d)}</small><i>${E(P.lore)}</i></span></div>`).join('')}</div>`).join('')+
  `<p class="cx-h">ไฮบริด</p><div class="tr-path"><div><b>ไฮบริด · ฮีล 60%</b><br><small>ตัวละครที่มีทั้งบทบาทซัพพอร์ตและบทบาทสายดาเมจ ฮีลได้ผลเพียง 60%</small></div></div>`}
 else if(sub&&BR_MAPS[sub]){const M=BR_MAPS[sub],L=D.LORE[sub]||[M.n,'',''],ks=Object.keys(BR_MAPS),i=ks.indexOf(sub),pv=ks[(i-1+ks.length)%ks.length],nx=ks[(i+1)%ks.length];
  body=`<div class="cx-nav"><button class="ar-btn" data-v="t:m:${pv}">◀</button><button class="ar-btn" data-v="t:m">☰ ทั้งหมด</button><button class="ar-btn" data-v="t:m:${nx}">▶</button></div>
   <div class="xb-mhero">${mapPrev(sub)}<div class="xb-mcap"><small>GRID ${String(i+1).padStart(2,'0')}${D.FAIR.includes(sub)?' · ยุติธรรม':''}</small><b>${M.ic} ${E(M.n)}</b></div></div>
   <p class="cx-h">${E(L[0])}</p><p class="xb-lore">${E(L[1])}</p><p class="xb-lore">${E(L[2])}</p>
   <p class="cx-h">กฎของพื้นที่</p><p class="xb-rule">${E(M.d)}</p>
   <div class="xb-mst"><span>ขนาด</span>${lv(M.sz?(M.sz>=540?3:2):1,'#f2a93b')}<span>ที่กำบัง</span>${lv(D.CV[sub]||0,'#f2a93b')}<span>อันตราย</span>${lv(D.HZ[sub]||0,'#e24b4a')}</div>`}
 else{const ks=Object.keys(BR_MAPS);body=`<p class="ar-sub">${ks.length} พื้นที่ · แตะเพื่ออ่านประวัติและกฎ</p><div class="xb-mg">${ks.map(x=>{const m=BR_MAPS[x];return `<button class="xb-mt" data-v="t:m:${x}">${mapPrev(x)}<b>${m.ic} ${E(m.n)}</b></button>`}).join('')}</div>
   <p class="cx-h">กฎทุกพื้นที่</p><div class="tr-path"><div><b>☠️ Sudden Death</b><br><small>หลังเวลาที่ตั้งไว้ สนามหดตัว ทุกคนเสียเลือด</small></div><div><b>⚖️ แผนที่ยุติธรรม</b><br><small>เปิดในหน้าเลือกพื้นที่ สุ่มเฉพาะแผนที่ที่ไม่มีอันตรายรุนแรง</small></div></div>`}
 simScr(`<p class="ar-h">📖 คลังข่าวกรอง</p><div class="ac-btns main cx-tabs">${cxTabs(top)}</div>${body}<button class="ar-btn" data-v="back" style="justify-content:center;margin-top:10px">กลับเมนู</button>`);arBody.querySelector('.ar-wrap')?.classList.add('xb-cx');
 simWait().then(v=>{if(v==='back')return menu();if(v.startsWith('t:'))return codex(v.slice(2));return codex(tab)})};

window.BRX={vsInfo,vsMid,ico,PK,perksOf,statsOf,rolesOf};

/* ============ CSS ============ */
const css=`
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
.xb-bot{display:flex;align-items:flex-end;gap:6px;margin-top:10px;position:sticky;bottom:0;padding:8px 0 2px;background:linear-gradient(transparent,var(--bg) 30%)}.xb-bot>.xb-btn{flex:1}.xb-bot>.wide{flex:2}.xb-bot>.npk-bot{flex:2;display:flex;flex-direction:column;gap:3px;margin:0}.xb-bot .npk-bot .xb-btn{width:100%}.xb-bot .npk-tray{text-align:center;font-size:11px;color:var(--mt)}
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
@media(min-width:900px){.ar-wrap.sim:has(>.xb){width:min(1100px,100%)!important;max-width:1100px!important}.xb-map{width:100%}.xb-map .xb-lc{position:sticky;top:8px;align-self:start}.xb-sel,.xb-load,.xb-map{max-width:1080px;margin:0 auto}.xb-sel{display:grid;grid-template-columns:minmax(0,1fr) 360px;column-gap:14px}.xb-sel>*{grid-column:1}.xb-sel>.xb-prev{grid-column:2;grid-row:2/span 6;align-self:start;position:sticky;top:8px;grid-template-columns:1fr}.xb-sel>.xb-prev .xb-ph img{width:100%;height:300px}
 .xb-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.xb-rc>.xb-h:first-child{margin-top:0}
 .xb-pos{grid-template-columns:1fr}.xb-mhero .xb-mpv{height:300px}}
`;const s=document.createElement('style');s.id='brx-css';s.textContent=css;document.head.appendChild(s);
})();
