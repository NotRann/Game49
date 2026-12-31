/* moregames.js — MORE GAMES: card games, strategy, mini games and the unfinished ones on one shelf. Universe: PCM_ORIGINAL.
   A page of doors: every game is opened through the button it always had (nh.js fire) and keeps its own save. Records are read, never written.
   nh.js calls MHUB.draw(); if this file is missing or throws, nh.js shows its old pages. Map of the doors: docs/MORE_GAMES_AND_STORY_MAP.md */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){return undefined}},E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(f,d)=>{try{const v=f();return v===undefined||v===null?d:v}catch(e){return d}},LJ=(k,d)=>T(()=>JSON.parse(localStorage.getItem(k)),d),N=n=>(+n||0).toLocaleString();
const sum=a=>(a||[]).reduce((x,y)=>x+(+y||0),0),cleared=k=>(LJ(k,{}).st||[]).filter(x=>x>0).length;
const best3=()=>{const b=LJ('m3',{}).best||{},v=Object.entries(b).filter(([,x])=>+x>0);return v.length?v.map(([k,x])=>`${{time:'Time Attack',boss:'Boss'}[k]||k} ${N(x)}`).join(' · '):''};
const bkk=()=>new Date(Date.now()+7*3600e3).toISOString().slice(0,10);
function dle(){const D=LJ('dle',{}),d=(D.days||{})[bkk()]||{},m=['classic','zoom'].filter(k=>d[k]&&d[k].done),s=D.st||{},st=Math.max(0,...Object.values(s).map(x=>+x.cur||0));return{left:2-m.length,st}}
/* id · group and button in core.js · category · art · name · what it is · who plays · record */
const CAT=[['cards','การ์ดและเทิร์นเบส','Card & Turn-Based'],['mini','มินิเกมและจำลอง','Mini Games & Simulation'],['strat','กลยุทธ์','Strategy & Tactics'],['lab','ยังทำไม่เสร็จ เล่นได้ แต่อาจเปลี่ยน','Experimental']];
const L=[
 {k:'vsbot',c:'cards',g:'battle',b:'mCpu',a:'b_vsbot',n:'Versus Bot',d:'การ์ดเทิร์นเบสกับคอม 1v1 ถึง 3v3',w:'คนเดียว'},
 {k:'online',c:'cards',g:'battle',b:'mNet',a:'b_online',n:'ออนไลน์ 2 เครื่อง',d:'การ์ดหรือฟุตบอลกับเพื่อน ใช้โค้ดห้อง',w:'2 เครื่อง'},
 {k:'local',c:'cards',g:'battle',b:'m2p',a:'b_local',n:'Local Play',d:'การ์ดเทิร์นเบส ผลัดกันกดเครื่องเดียว',w:'2 คน'},
 {k:'rogue',c:'cards',g:'adv',b:'mRogue',a:'b_rogue',n:'Roguelite',d:'ผจญภัย 3 ชั้น มีอีเวนต์ ร้านค้า และไอเทม',w:'คนเดียว',sv:'rogue',r:()=>{const b=T(()=>G('rgBest')(),null);return b?(b.won?'ผ่านครบแล้ว':`ไกลสุด ชั้น ${b.l} ด่าน ${b.s}`):''}},
 {k:'tower',c:'cards',g:'adv',b:'mTower',a:'b_tower',n:'Tower',d:'พาทีมไต่ชั้นไปเรื่อย ๆ จนกว่าจะแพ้',w:'คนเดียว',sv:'tower',r:()=>{const b=T(()=>G('towerBest')(),0);return b?`สูงสุด ชั้น ${b}`:''}},
 {k:'auto',c:'cards',g:'adv',b:'mAuto',a:'b_auto',n:'Auto Battle',d:'ซื้อตัว จัดทีม แล้วปล่อยให้สู้เอง',w:'คนเดียว',sv:'auto',r:()=>{const b=T(()=>G('acBest')(),0);return b?`ไกลสุด รอบ ${b}`:''}},
 {k:'tcg',c:'cards',run:()=>TCG.open('hub'),ok:()=>!!(window.TCG&&TCG.open),a:'tcg',n:'การ์ดสะสม 49',d:'เปิดซอง สะสม และจัดเด็คการ์ดของรุ่น',w:'คนเดียว'},
 {k:'cmd',c:'strat',g:'adv',b:'mCmd',a:'b_cmd',n:'ผู้บังคับหมู่ 49',d:'แทคติกบนตาราง 8×8 สิบสองภารกิจ',w:'คนเดียว',r:()=>{const n=cleared('cmdMeta');return n?`ผ่าน ${n}/12 ภารกิจ`:''}},
 {k:'td',c:'strat',g:'adv',b:'mTD',a:'b_td',n:'Attack on Thos',d:'วางป้อมเพื่อนกันศัตรูไม่ให้ถึงหอ',w:'คนเดียว',r:()=>{const b=Math.max(0,...Object.values(LJ('tdSave',{}).best||{}).map(Number));return b?`ไกลสุด เวฟ ${b}`:''}},
 {k:'m3',c:'mini',g:'mini',b:'mM3',a:'b_m_m3',n:'เรียงแถว 49',d:'จับคู่ 3 เม็ด แบบจับเวลาหรือสู้บอส',w:'คนเดียว',r:best3},
 {k:'ww',c:'mini',g:'adv',b:'mWL',a:'b_m_ww',n:'วอร์ดวน 49',d:'จับคู่ 3 แบบโรกไลก์ อัปเกรดติดตัวถาวร',w:'คนเดียว',r:()=>{const m=LJ('wardMeta',{});return m.wins?`ชนะ ${m.wins} จาก ${m.runs} รอบ`:m.runs?`เล่นแล้ว ${m.runs} รอบ`:''}},
 {k:'fb',c:'mini',g:'mini',b:'mFB',a:'b_m_fb',n:'Candidate Cup',d:'ฟุตบอล 3v3 หรือ 5v5 กับทีมเพื่อน',w:'1–2 คน',r:()=>{const r=LJ('fbRec',{});return r.m?`ชนะ ${r.w||0} จาก ${r.m} แมตช์`:''}},
 {k:'dle',c:'mini',g:'mini',b:'mDle',a:'b_m_dle',n:'49-dle',d:'ทายเพื่อนประจำวันจากค่าพลังหรือจากรูป',w:'ทุกวัน',r:()=>{const d=dle();return d.st?`ทายถูกติดกัน ${d.st} วัน`:''}},
 {k:'wr',c:'mini',g:'mini',b:'mWR',a:'b_m_wr',n:'เวรวุ่น 49',d:'ดูแลวอร์ด 6 เตียงให้รอดทั้งกะ',w:'คนเดียว',r:()=>{const n=cleared('rushMeta');return n?`ผ่าน ${n}/10 กะ`:''}},
 {k:'hell',c:'mini',g:'mini',b:'mHell',a:'b_m_hell',n:'Hell Week',d:'เอาตัวรอดหนึ่งสัปดาห์ก่อนสอบใหญ่',w:'คนเดียว',sv:'hell',r:()=>{const v=Object.values(LJ('hwBest',{})),b=['A','B','C','D','F'].find(g=>v.includes(g));return b?`เกรดดีสุด ${b}`:''}},
 {k:'dorm',c:'mini',g:'mini',b:'mDorm',a:'b_m_dorm',n:'Dorm Manager',d:'เป็นหัวหน้าหอ ดูแลลูกหอ 12 สัปดาห์',w:'คนเดียว',sv:'dorm',r:()=>{const b=+T(()=>localStorage.getItem('dmBest'),0);return b?`คะแนนดีสุด ${b}`:''}},
 {k:'dg',c:'lab',g:'battle',b:'mBetaDg',a:'b_beta',pos:'20% 60%',n:'ดันเจี้ยน',d:'ตะลุยห้องทีละชั้น มีบอสท้ายโซน',w:'คนเดียว',beta:1,r:()=>{const d=LJ('g49dungeon',{});return d.best?`ลึกสุด ชั้น ${d.best}`:''}},
 {k:'lw',c:'lab',g:'battle',b:'mBetaLw',a:'op_tdm',n:'Lane War',d:'ส่งเพื่อนลง 3 เลน ยึดจุด แล้วทุบฐาน',w:'คนเดียว',beta:1,r:()=>{const d=LJ('g49lane',{});return d.games?`ชนะ ${d.wins||0} จาก ${d.games} แมตช์`:''}}];
let C=null,R=null,F='',Q='',Y=0;
const by=k=>L.find(x=>x.k===k),have=x=>!x.ok||T(x.ok,false),src=a=>`img/menu/${a}.jpg`;
const saves=()=>T(()=>G('svList')(),[]).filter(s=>L.some(x=>x.sv===s[0]));
/* what was opened last: nh.js keeps the ids of the buttons pressed (nhRecent) */
const recent=()=>{const r=LJ('nhRecent',[]);if(!Array.isArray(r))return null;for(const x of r){const g=L.find(y=>y.b===x.id);if(g)return g}return null};
const list=()=>{const q=Q.trim().toLowerCase();return L.filter(x=>have(x)&&(!F||x.c===F)&&(!q||(x.n+' '+x.d+' '+CAT.find(c=>c[0]===x.c).slice(1).join(' ')).toLowerCase().includes(q)))};
const box=(x,sv)=>{const r=x.r?T(x.r,''):'';return `<article class="gx-b c-${x.c}"><button type="button" class="gx-o" data-k="${x.k}"><span class="gx-a" style="background-image:url('${src(x.a)}')${x.pos?`;background-position:${x.pos}`:''}">${x.beta?'<i class="gx-be">BETA</i>':''}</span><span class="gx-l"><b>${E(x.n)}</b><span>${E(x.d)}</span><small><em>${E(x.w)}</em>${r?`<em class="r">${E(r)}</em>`:''}</small></span></button>${sv?`<button type="button" class="gx-r" data-sv="${x.sv}">เล่นต่อ <span>${E(sv[2].replace(/^[^·]*·\s*/,''))}</span></button>`:''}</article>`};
function shelf(){const S=saves(),A=list();if(!A.length)return '<p class="gx-no">ไม่พบเกมที่ค้นหา</p>';return CAT.map(([c,th,en])=>{const g=A.filter(x=>x.c===c);return g.length?`<section class="gx-s c-${c}" aria-label="${en}"><h2>${en}<span>${th}</span></h2><div class="gx-g">${g.map(x=>box(x,S.find(s=>s[0]===x.sv))).join('')}</div></section>`:''}).join('')}
function top(){const S=saves(),r=recent(),d=dle(),P=[];
 if(S.length)P.push(`<section class="gx-p"><h2>ค้างอยู่</h2>${S.slice(0,3).map(s=>`<button type="button" class="gx-c" data-sv="${s[0]}"><img src="${src(by(s[0]).a)}" alt=""><span><b>${E(s[2])}</b><small>${E(s[3])}</small></span><i>เล่นต่อ</i></button>`).join('')}</section>`);
 if(r)P.push(`<section class="gx-p"><h2>เล่นล่าสุด</h2><button type="button" class="gx-c" data-k="${r.k}"><img src="${src(r.a)}" alt=""><span><b>${E(r.n)}</b><small>${E(r.d)}</small></span><i>เปิด</i></button></section>`);
 P.push(`<section class="gx-p"><h2>โจทย์วันนี้</h2><button type="button" class="gx-c" data-k="dle"><img src="${src('b_m_dle')}" alt=""><span><b>49-dle</b><small>${d.left===2?'ยังไม่ได้ทายวันนี้':d.left?'ทายแล้ว 1 จาก 2 แบบ':'ทายครบแล้ววันนี้'}${d.st?` · ติดกัน ${d.st} วัน`:''}</small></span><i>${d.left?'ทาย':'ดูผล'}</i></button></section>`);
 return P.join('')}
function redraw(){R.querySelector('.gx-sh').innerHTML=shelf();R.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===F))}
function play(k){const x=by(k);if(!x||!have(x))return;Y=C.body().scrollTop;if(x.run){try{x.run()}catch(e){console.warn('more',k,e)}return}if(!C.fire(x.g,x.b,'more')){console.warn('more: no button',x.b);const t=G('toast');t&&t('เปิดไม่สำเร็จ · ลองรีเฟรชหน้า');return}
 const t=document.getElementById('arTitle');if(t&&/แบทเทิล/.test(t.textContent))t.textContent='🎲 More Games';
 /* games that lie over the page leave the old list under them: put this page there instead */if(C.body().querySelector('#mBack')&&C.body().querySelector('.mv-g'))C.again()}
function resume(k){Y=C.body().scrollTop;C.hold();try{G('svResume')(k)}catch(e){console.warn('more resume',e)}}
function draw(c,cat){C=c;if(cat!==undefined){F=cat;Q='';Y=0}const n=L.filter(have).length;
 R=C.wrap(C.kind+' mgames',`<div class="gx-t"><h1>MORE GAMES</h1><p>เกมอื่นของรุ่น 49 ทั้งหมด ${n} เกม แต่ละเกมมีเซฟของตัวเอง</p></div><div class="gx-n">${top()}</div>
 <div class="gx-f"><input type="search" id="gxQ" value="${E(Q)}" placeholder="ค้นหาเกม" aria-label="ค้นหาเกม" autocomplete="off"><div role="group" aria-label="หมวด">${[['','ทั้งหมด'],...CAT.map(x=>[x[0],x[2]])].map(([k,t])=>`<button type="button" data-c="${k}" class="c-${k||'all'}">${t}</button>`).join('')}</div></div><div class="gx-sh"></div>`,`--im:url('${src('b_mini')}');--pc:url('${src('b_mini')}')`);
 redraw();if(Y)C.body().scrollTop=Y;
 R.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.sv)return resume(b.dataset.sv);if(b.dataset.k)return play(b.dataset.k);if(b.dataset.c!==undefined){F=b.dataset.c;redraw()}});
 R.querySelector('#gxQ').oninput=e=>{Q=e.target.value;redraw()};return R}
window.MHUB={draw,list:L,cats:CAT};
const s=document.createElement('style');s.id='gxCss';s.textContent=`
.nh.mgames{--fe:#12261f;--pa:#f1e8d4;--ik:#1d211c;background:var(--fe);font-size:14.5px;line-height:1.5;overflow-x:clip}.mgames .nh-bg{height:300px;filter:brightness(.5) saturate(.8);background-image:var(--im);background-position:50% 62%;-webkit-mask-image:linear-gradient(#000,transparent);mask-image:linear-gradient(#000,transparent)}.mgames .nh-bg::after{background:none}
.nh.mgames::after{height:100%;top:0;background:repeating-linear-gradient(45deg,#ffffff05 0 2px,transparent 2px 5px);z-index:0}.mgames>.nh-in{box-sizing:border-box;width:100%;max-width:1320px;padding:26px 24px 90px}.mgames button,.mgames input{font:inherit}.mgames h1,.mgames h2,.mgames p{margin:0}.mgames :focus-visible{outline:3px solid #fff;outline-offset:2px}
.mgames .c-cards{--c:#5b9be0}.mgames .c-strat{--c:#e0684a}.mgames .c-mini{--c:#f0b83c}.mgames .c-lab{--c:#b58be8}
.gx-t h1{font:700 clamp(44px,6vw,78px)/.95 'Oswald','Kanit',sans-serif;color:var(--pa)}.gx-t p{margin-top:8px;color:#d6e2da}
.gx-n{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px;margin:20px 0 22px;align-items:start}.gx-p{padding:12px;border-radius:10px;background:#0b1914d9}.gx-p h2{font-size:14.5px;font-weight:600;color:#c9d8cf;margin-bottom:8px}
.gx-c{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:0;border:0;background:none;color:#fff;text-align:left;cursor:pointer}.gx-c+.gx-c{margin-top:8px}#arBody .gx-c img{width:84px;height:56px;border-radius:6px;object-fit:cover;flex:none;margin:0;border:0}.gx-c span{flex:1;min-width:0}.gx-c b{display:block;font-weight:600;line-height:1.3}.gx-c small{display:block;font-size:13px;color:#b9cabf}.gx-c i{flex:none;font-style:normal;font-weight:600;padding:9px 14px;border-radius:6px;background:var(--pa);color:var(--ik)}.gx-c:hover i{background:#fff}
.gx-f{position:sticky;top:0;z-index:6;display:flex;gap:12px;align-items:center;margin:0 -24px;padding:10px 24px;background:#0f211b}.gx-f input{flex:0 1 260px;min-width:0;min-height:46px;padding:0 14px;border:1px solid #ffffff3d;border-radius:8px;background:#0b1914;color:#fff;font-size:16px}.gx-f>div{display:flex;gap:6px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none}.gx-f>div::-webkit-scrollbar{display:none}
.gx-f button{--c:var(--pa);flex:none;min-height:46px;padding:0 16px;border:0;border-bottom:4px solid var(--c);border-radius:8px 8px 4px 4px;background:#1b352b;color:#e6efe9;cursor:pointer;white-space:nowrap}.gx-f button:hover{background:#244738}.gx-f button[aria-pressed=true]{background:var(--c);color:var(--ik);font-weight:600}
.gx-s{margin-top:28px}.gx-s h2{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;font:700 30px/1.15 'Oswald','Kanit',sans-serif;color:var(--c)}.gx-s h2 span{font:400 15px 'Kanit',sans-serif;color:#d6e2da}.gx-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px;margin-top:14px}
.gx-b{position:relative;display:flex;flex-direction:column;border-radius:10px;overflow:hidden;background:var(--pa);box-shadow:0 5px 0 #0003,0 10px 24px #0005;transition:transform .16s}.gx-b:hover{transform:translateY(-4px)}
.gx-o{display:flex;flex-direction:column;flex:1;padding:0;border:0;background:none;color:var(--ik);text-align:left;cursor:pointer}.gx-a{position:relative;display:block;width:100%;aspect-ratio:16/9;background-size:cover;background-position:50% 50%;border-bottom:8px solid var(--c);filter:brightness(var(--g49img,1))}.gx-be{position:absolute;right:10px;top:10px;padding:3px 10px;border-radius:4px;background:var(--c);color:#170b26;font-style:normal;font-weight:700;font-size:13px}
.gx-l{display:flex;flex-direction:column;flex:1;padding:12px 14px 13px}.gx-l b{font-size:20px;line-height:1.25;font-weight:700}.gx-l>span{margin:3px 0 10px;color:#454b43}.gx-l small{display:flex;flex-wrap:wrap;gap:2px 12px;margin-top:auto;font-size:13.5px}.gx-l em{font-style:normal;color:#5b6158}.gx-l .r{font-weight:600;color:var(--ik)}
.gx-r{min-height:46px;margin:0 12px 12px;padding:6px 12px;border:0;border-radius:6px;background:var(--ik);color:#fff;font-weight:600!important;cursor:pointer}.gx-r span{font-weight:400;color:#cdd6cc;margin-left:4px}.gx-r:hover{background:#333a31}
.c-lab .gx-a::after{content:'';position:absolute;left:0;right:0;bottom:0;height:12px;background:repeating-linear-gradient(-45deg,var(--c) 0 12px,#1c1328 12px 24px)}.gx-no{padding:40px 0;text-align:center;color:#d6e2da}
@media(min-width:1180px){.gx-sh{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}.gx-s{grid-column:1/-1}.gx-s.c-strat:not(:only-child),.gx-s.c-lab:not(:only-child){grid-column:auto}.gx-s.c-strat .gx-g,.gx-s.c-lab .gx-g{align-content:start}}
@media(max-width:759px){.gx>.nh-in{padding:18px 12px 92px}.gx-t h1{font-size:46px}.gx-n{grid-template-columns:minmax(0,1fr);gap:8px;margin:16px 0}.gx-f{flex-direction:column;align-items:stretch;gap:8px;margin:0 -12px;padding:8px 12px}.gx-f input{flex:none}.gx-f button{min-height:44px}
 .gx-g{grid-template-columns:minmax(0,1fr);gap:10px}.gx-b .gx-o{flex-direction:row;align-items:stretch}.gx-b .gx-a{flex:0 0 38%;width:auto;aspect-ratio:auto;min-height:116px;border:0;border-right:7px solid var(--c)}.gx-l{padding:11px 12px}.gx-l b{font-size:18px}.gx-l>span{margin-bottom:6px;font-size:14px}.c-lab .gx-a::after{display:none}.gx-r{margin:0;border-radius:0}.gx-s h2{font-size:27px}
 body:has(.mgames) #a49p{top:auto!important;bottom:calc(16px + env(safe-area-inset-bottom))!important}}
@media(max-height:520px){.gx-f{position:static}}@media(prefers-reduced-motion:reduce){.gx-b{transition:none}}
`;document.head.appendChild(s)})();
