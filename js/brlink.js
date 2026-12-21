/* brlink.js — Link roles + Codex (best / good / poor pairs) for Brawl.
   Data comes from the real kits (brKit(p).ab/ul effects). Does not change any gameplay; only the pick screen.
   Link roles (10): ctrl Controller · ender Ender · heal Healer · summ Summoner · buff Buffer · guard Guardian · eng Engager · deb Debuffer · trap Trapper · wild Wildcard
   Link types (6): hold ตรึง · pull ดึงเข้า · expose เปิดช่อง · kill ปิดจ๊อบ · chain ต่อไม้ตาย · rescue ช่วยชีวิต */
(function(){
if(window.LK)return;
const ROLES={
 ctrl:{n:'Controller',c:'#085041',b:'#E1F5EE',d:'<circle cx="12" cy="12" r="0"/><path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M8 9l8 6M16 9l-8 6"/>'},
 ender:{n:'Ender',c:'#712B13',b:'#FAECE7',d:'<path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>'},
 heal:{n:'Healer',c:'#27500A',b:'#EAF3DE',d:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'},
 summ:{n:'Summoner',c:'#3C3489',b:'#EEEDFE',d:'<circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/>'},
 buff:{n:'Buffer',c:'#633806',b:'#FAEEDA',d:'<path d="M6 11l6-6 6 6M6 19l6-6 6 6"/>'},
 guard:{n:'Guardian',c:'#0C447C',b:'#E6F1FB',d:'<path d="M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6z"/>'},
 eng:{n:'Engager',c:'#72243E',b:'#FBEAF0',d:'<path d="M3 12h14M13 7l5 5-5 5M3 7h5M3 17h5"/>'},
 deb:{n:'Debuffer',c:'#2C2C2C',b:'#EFEFEF',d:'<path d="M6 5l6 6 6-6M6 13l6 6 6-6"/>'},
 trap:{n:'Trapper',c:'#085041',b:'#E1F5EE',d:'<path d="M3 16h18"/><path d="M4 16l2.2-7 2.2 7 2.2-7 2.2 7 2.2-7 2.2 7 2.2-7 2.2 7"/>'},
 wild:{n:'Wildcard',c:'#3C3489',b:'#EEEDFE',d:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="15" r="1"/><circle cx="12" cy="12" r="1"/>'}};
const LINKS={
 hold:{n:'ตรึง',d:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>'},
 pull:{n:'ดึงเข้า',d:'<path d="M3 12h7M7 9l3 3-3 3M21 12h-7M17 9l-3 3 3 3"/>'},
 expose:{n:'เปิดช่อง',d:'<path d="M12 3l8 3v6c0 4.5-3.5 7.5-8 9-4.5-1.5-8-4.5-8-9V6z"/><path d="M12 3l-2 6 3 3-2 5"/>'},
 kill:{n:'ปิดจ๊อบ',d:'<path d="M12 21C6 16 3 12.5 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3.5-3 7-9 12z"/><path d="M9 11h6"/>'},
 chain:{n:'ต่อไม้ตาย',d:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'},
 rescue:{n:'ช่วยชีวิต',d:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'}};
const svg=(d,s,st)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${st?` style="${st}"`:''}>${d}</svg>`;
const roleIcon=(r,s=18)=>`<span class="lk-ri" title="${ROLES[r].n}" style="width:${s+8}px;height:${s+8}px;background:${ROLES[r].b};color:${ROLES[r].c}">${svg(ROLES[r].d,s)}</span>`;
const linkIcon=(l,s=16)=>`<span class="lk-li" title="${LINKS[l].n}">${svg(LINKS[l].d,s)}</span>`;

/* effect key -> role */
const EFX={
 ctrl:'freeze sleep charm stare timestop hypno pull argue sleepCtr bedPush judge',
 deb:'silence confuse slow sp_nerf quiz mood equalize swapHp mic',
 trap:'decoy trapRing mine cheese',
 ender:'nuke execute multiHit burst shoot bomb holdbomb truck crash3 penalty royal shark rush night wave quake',
 heal:'heal healPct hot cleanse revive holy unsplint',
 guard:'invuln dr shield parry reflect hide',
 eng:'dash leap swapPos rewind charge',
 buff:'dmgUp grow majorUp focus assist sp_ult sp_cd flag',
 summ:'summon ratArmy paperSpawn dulSkill dulUlt orbX',
 wild:'randomAb randomUlt copyAb coin draw singRoll'};
const E2R={};Object.entries(EFX).forEach(([r,s])=>s.split(' ').forEach(k=>{E2R[k]=r}));
const CLS2R={front:'guard',assn:'eng',mark:'ender',blast:'ender',ctrl:'ctrl',sup:'heal',summ:'summ',trap:'trap'};
const EM={ctrl:['hold','pull'],trap:['hold'],deb:['expose'],summ:['expose'],eng:['pull']};
const ND={ender:['hold','pull','expose','kill'],eng:['hold','expose'],heal:['rescue'],guard:['rescue'],summ:['chain'],buff:['chain'],ctrl:['chain'],deb:['chain'],trap:['kill'],wild:['hold','pull','expose','kill','rescue','chain']};
const OFF=['ender','eng','buff','ctrl','trap','deb','summ'];
const cache=new Map();
function of(p){
 if(!p)return null;const key=p.name;if(cache.has(key))return cache.get(key);
 let k=null;try{k=brKit(p)}catch(e){}
 const sc={};
 const add=(e,w)=>{if(!e||typeof e!=='object')return;Object.keys(e).forEach(x=>{const r=E2R[x];if(r)sc[r]=(sc[r]||0)+w})};
 if(k){add(k.ab&&k.ab.e,1);add(k.ul&&k.ul.e,1.4)}
 let cl='mark';try{cl=brClassOf(p)}catch(e){}
 const fb=CLS2R[cl]||'ender';if(CLS2R[cl])sc[CLS2R[cl]]=(sc[CLS2R[cl]]||0)+1.2;
 const list=Object.entries(sc).sort((a,b)=>b[1]-a[1]);
 const main=list.length?list[0][0]:fb,sec=list.find(x=>x[0]!==main);
 const r={main,sec:sec?sec[0]:null,est:!list.length,cls:cl};
 r.emits=new Set([...(EM[main]||[]),...(r.sec?(EM[r.sec]||[]):[])]);
 r.needs=new Set([...(ND[main]||[]),...(r.sec?(ND[r.sec]||[]):[])]);
 cache.set(key,r);return r}
function pair(A,B){
 let s=0;const why=[];
 const inter=(X,Y)=>[...X.emits].filter(l=>Y.needs.has(l));
 [[A,B],[B,A]].forEach(([X,Y])=>{const it=inter(X,Y);if(it.length){s+=3+(it.length>1?1:0);why.push({t:'link',l:it,from:X===A?0:1})}});
 const ma=A.main,mb=B.main;
 if((ma==='buff'&&mb==='ender')||(mb==='buff'&&ma==='ender')){s+=4;why.push({t:'amp'})}
 else if((ma==='buff'&&OFF.includes(mb)&&mb!=='buff')||(mb==='buff'&&OFF.includes(ma)&&ma!=='buff')){s+=2;why.push({t:'amp'})}
 if((['heal','guard'].includes(ma)&&OFF.includes(mb))||(['heal','guard'].includes(mb)&&OFF.includes(ma))){s+=2;why.push({t:'cover'})}
 if(ma!==mb)s+=1;else{s-=(ma==='ctrl'||ma==='summ')?1:2;why.push({t:'dup'})}
 if(ma==='wild'||mb==='wild'){s=Math.min(s,4);why.push({t:'wild'})}
 return{s,why}}
const tierOf=s=>s>=5?3:s>=3?2:s>=1?1:0;
const TIER=[['▲','แย่'],['●','พอใช้'],['◆','ดี'],['★','ดีมาก']];
function vs(cand,team){
 const C=of(cand);if(!C||!team.length)return null;
 let best=null;team.forEach(m=>{const M=of(m);if(!M)return;const r=pair(C,M);r.m=m;if(!best||r.s>best.s)best=r});
 if(!best)return null;
 const roles=team.map(m=>(of(m)||{}).main);
 if(C.main==='ender'&&!roles.includes('ender'))best.s+=1;
 if(roles.filter(x=>x===C.main).length>=2)best.s-=1;
 best.tier=tierOf(best.s);best.cand=cand;return best}
function whyText(r,cand){
 const C=of(cand),M=of(r.m),out=[];
 r.why.forEach(w=>{
  if(w.t==='link'){out.push(w.l.map(l=>LINKS[l].n).join('/')+' → '+ROLES[(w.from===0?M:C).main===C.main&&false?C.main:(w.from===0?M.main:C.main)].n)}
  else if(w.t==='amp')out.push('บัฟเสริมแรงตัวจบ');
  else if(w.t==='cover')out.push('คุ้มกันและฟื้นฟูทีม');
  else if(w.t==='dup')out.push('บทบาทซ้ำกัน');
  else if(w.t==='wild')out.push('ผลสุ่ม ไม่การันตี')});
 return out.join(' · ')||'ไม่มี Link ต่อกัน'}
window.LK={ROLES,LINKS,of,pair,vs,TIER,roleIcon,linkIcon,whyText,svg};

/* ---------------- pick-screen UI ---------------- */
const css=document.createElement('style');css.id='lkCss';css.textContent=`
.lk-ri{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex:none;vertical-align:middle}
.lk-li{display:inline-flex;vertical-align:middle;margin:0 2px}
.pk3-t{position:relative}
.pk3-t .lk-r{position:absolute;left:3px;bottom:3px;z-index:2;pointer-events:none}
.pk3-t .lk-t{position:absolute;right:3px;top:3px;z-index:3;min-width:22px;height:20px;padding:0 4px;border-radius:6px;font-size:12px;font-weight:700;line-height:20px;text-align:center;pointer-events:none}
.lk-t.t3{background:#0b6b3a;color:#d1fae5}.lk-t.t2{background:#1d4ed8;color:#dbeafe}.lk-t.t1{background:#92400e;color:#fef3c7}.lk-t.t0{background:#991b1b;color:#fee2e2}
.lk-bar{display:flex;align-items:center;gap:8px;margin:4px 0 8px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);font-size:13px;line-height:1.45}
.lk-bw{display:flex;flex-direction:column;gap:6px;flex:none}
.lk-bar button{white-space:nowrap;min-height:36px;padding:4px 10px;border-radius:10px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:12.5px}
.lk-bar button.on{background:#fde047;color:#1a1206;border-color:#fde047}
.lk-bar .tx{flex:1;min-width:0}
.lk-bar small{display:block;opacity:.75;font-size:12px}
.lk-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:3px}
.lk-badge{display:inline-block;padding:0 6px;border-radius:6px;font-weight:700;font-size:12px}
`;document.head.appendChild(css);

const SORT_KEY='lkSort';let SORT=(()=>{try{return localStorage.getItem(SORT_KEY)!=='0'}catch(e){return true}})();
const poolByName=()=>{const m=new Map();try{RGP.forEach(p=>m.set(p.name,p))}catch(e){}return m};

function ctx(root){
 const act=root.querySelector('.xb-sl.act,.pk3-slot.act');if(!act)return null;
 const side=act.classList.contains('s1')?1:0;
 const tiles=[...root.querySelectorAll('.pk3-t[data-pt],.xb-t[data-pt]')];
 const names=new Map();const byName=poolByName();
 const team=tiles.filter(t=>t.classList.contains('on')&&t.classList.contains('s'+side)).map(t=>byName.get(t.dataset.pt)).filter(Boolean);
 return{side,tiles,team,byName}}

function decorate(root){
 root=root||document.getElementById('arBody');if(!root)return;
 const c=ctx(root);if(!c)return;
 const grid=root.querySelector('.pk3-grid,.xb-pl~*,.sim-pick');
 const sd=root.querySelector('.xb-side,.pk3-team');const n=sd?sd.children.length:1;
 const many=n>1;
 c.tiles.forEach(t=>{
  t.querySelectorAll('.lk-r,.lk-t').forEach(e=>e.remove());
  const p=c.byName.get(t.dataset.pt);if(!p)return;const L=of(p);if(!L)return;
  const r=document.createElement('span');r.className='lk-r';r.innerHTML=roleIcon(L.main,13);t.appendChild(r);
  t.dataset.lkr=L.main;
  if(many&&c.team.length&&!c.team.includes(p)){const v=vs(p,c.team);if(v){const b=document.createElement('span');b.className='lk-t t'+v.tier;b.textContent=TIER[v.tier][0];b.setAttribute('aria-label','Codex '+TIER[v.tier][1]);t.appendChild(b);t.dataset.lkt=v.tier;t.dataset.lks=v.s}}
  else{delete t.dataset.lkt;delete t.dataset.lks}
 });
 reorder(root,c,many);
 bar(root,c,many);
}
function reorder(root,c,many){
 if(!c)return;const sorted=SORT&&many&&c.team.length;
 c.tiles.forEach((t,i)=>{if(!t.dataset.lkIdx)t.dataset.lkIdx=i});
 if(!sorted){c.tiles.forEach(t=>{if(t.dataset.lkOrd){t.style.order='';delete t.dataset.lkOrd}});return}
 c.tiles.forEach(t=>{const sel=t.classList.contains('on');const s=+(t.dataset.lks||0);const ord=sel?-1:(40-s)*1000+(+t.dataset.lkIdx||0)/1;t.style.order=Math.round(ord);t.dataset.lkOrd=1})}
function bar(root,c,many){
 let el=root.querySelector('.lk-bar');
 const host=root.querySelector('.xb-strip,.pk3-vs');if(!host)return;
 if(!el){el=document.createElement('div');el.className='lk-bar';const sy=host.nextElementSibling&&host.nextElementSibling.classList.contains('syn-row')?host:host;host.parentNode.insertBefore(el,host.nextSibling)}
 if(!many){el.style.display='none';return}
 el.style.display='';
 const foc=root.querySelector('.pk3-t.foc,.xb-t.foc'),byName=c.byName;
 let line='<small>เลือกตัวแรกของทีมนี้ แล้วรายชื่อจะเรียงตามความเข้ากัน (★ ดีมาก ◆ ดี ● พอใช้ ▲ แย่)</small>';
 if(c.team.length){
  const names=c.team.map(p=>`${roleIcon(of(p).main,12)} ${(typeof pkN==='function'?pkN(p):p.name)}`).join(' + ');
  line=`<div class="lk-row">${names}</div>`;
  const fp=foc?byName.get(foc.dataset.pt):null;
  if(fp&&!c.team.includes(fp)){const v=vs(fp,c.team);if(v){const L=of(fp);line+=`<div class="lk-row"><span class="lk-badge lk-t t${v.tier}">${TIER[v.tier][0]} ${TIER[v.tier][1]}</span> ${roleIcon(L.main,12)} ${(typeof pkN==='function'?pkN(fp):fp.name)} · ${whyText(v,fp)}${L.est?' <small>(ประมาณการ)</small>':''}</div>`}}
  else line+='<small>แตะตัวละครเพื่อดูว่าเข้ากับทีมนี้แค่ไหน</small>'}
 el.innerHTML=`<div class="tx"><b>🔗 Codex คู่หู</b>${line}</div><div class="lk-bw"><button type="button" class="${SORT?'on':''}" aria-pressed="${SORT}" data-lkb="sort">เรียงตามคู่หู</button><button type="button" data-lkb="auto">ทีมอัตโนมัติ</button></div>`;
 el.querySelector('[data-lkb=sort]').onclick=e=>{e.stopPropagation();SORT=!SORT;try{localStorage.setItem(SORT_KEY,SORT?'1':'0')}catch(_){}decorate(root)};
 el.querySelector('[data-lkb=auto]').onclick=e=>{e.stopPropagation();autoTeam(root)};
}
function autoTeam(root){
 const c=ctx(root);if(!c)return;const total=[...root.querySelectorAll('.xb-sl.s'+c.side+',.pk3-slot.s'+c.side)].length;
 if(c.team.length>=total||!c.team.length)return;
 const cand=c.tiles.filter(t=>!t.classList.contains('on')).map(t=>({t,p:c.byName.get(t.dataset.pt)})).filter(x=>x.p).map(x=>({...x,v:vs(x.p,c.team)})).filter(x=>x.v).sort((a,b)=>b.v.s-a.v.s);
 if(!cand.length)return;
 cand[0].t.click();
 setTimeout(()=>{const r=document.getElementById('arBody');if(r){const c2=ctx(r);if(c2&&c2.team.length>c.team.length&&c2.team.length<total)autoTeam(r)}},120)}

const _bp=window.brPick;if(typeof _bp==='function'){window.brPick=function(){const r=_bp.apply(this,arguments);try{decorate()}catch(e){console.warn('lk',e)}return r}}
const _pa=window.pkApply;if(typeof _pa==='function'){window.pkApply=function(root){const r=_pa.apply(this,arguments);try{decorate(root&&root.closest?root:null)}catch(e){}return r}}
})();
