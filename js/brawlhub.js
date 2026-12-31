/* brawlhub.js — the Brawl hub: BATTLE · TEAM · CHALLENGES · ARCADE · TOGETHER · FIGHTERS. Universe: PCM_ORIGINAL.
   A page of doors and nothing else: every mode is opened through the button it always had (nh.js fire), every number shown is read from the save it already lives in.
   nh.js calls BHUB.draw(); if this file is missing or throws, nh.js shows its old page. Map of the doors: docs/BRAWL_HUB_MIGRATION.md
   New keys, both additive: pcmBrawlLog (the last 12 results, from the existing g49br event) and pcmBrawlFighter (the fighter chosen in FIGHTERS). */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){return undefined}},E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=(f,d)=>{try{const v=f();return v===undefined?d:v}catch(e){return d}},LS=(k,d)=>T(()=>localStorage.getItem(k)??d,d),LJ=(k,d)=>T(()=>JSON.parse(localStorage.getItem(k))??d,d),SV=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const TABS=[['battle','BATTLE'],['team','TEAM'],['challenges','CHALLENGES'],['arcade','ARCADE'],['together','TOGETHER'],['fighters','FIGHTERS']];
let TAB='battle',C=null,R=null,LOG=LJ('pcmBrawlLog',[]);if(!Array.isArray(LOG))LOG=[];
const still=()=>T(()=>matchMedia('(prefers-reduced-motion:reduce)').matches,false);
const nm=p=>T(()=>G('secDN')(p),'')||p.name,first=p=>nm(p).split(/\s+[•·]\s+/)[0].split(' ')[0],sub1=p=>T(()=>G('brKit')(p).t,'')||'',cls=p=>T(()=>G('BR_CLS')[G('brClassOf')(p)],{})||{},wins=p=>+(T(()=>G('brWins')()[p.name],0)||0);
const byI=i=>T(()=>G('RGP')[i],null)||null,byName=n=>T(()=>G('RGP').find(p=>p&&p.name===n),null)||null,thumb=p=>T(()=>G('thumbSrc')(p),p.img),flat=h=>String(h||'').replace(/<[^>]*>/g,'');
const open_=p=>{try{return G('draftPool')().includes(p)}catch(e){return false}};
const say=t=>{const f=G('toast');f&&f(t)};

/* the fighter the hub speaks about: chosen in FIGHTERS, otherwise the one used last */
function mine(){const n=LS('pcmBrawlFighter',''),p=n&&byName(n);if(p&&open_(p))return{p,chosen:1};const r=T(()=>G('brRecent')(),[]).map(byI).find(q=>q&&open_(q));return r?{p:r}:null}

/* ---------- what happened last. g49br is sent once by brx_modes.js at the end of a Skirmish or Team match (after the last round of a series) ---------- */
addEventListener('g49br',e=>{try{const d=e.detail||{},B=G('BR');if(!B||!B.f)return;const L=s=>B.f.filter(f=>f.s===s&&f.p).slice(0,6).map(f=>f.p.name);LOG.unshift({t:Date.now(),m:B.tb2?'team':'skirm',k:d.mode||'brawl',map:d.map||'',w:d.win?1:0,a:L(0),b:L(1)});LOG=LOG.slice(0,12);SV('pcmBrawlLog',JSON.stringify(LOG))}catch(x){console.warn('brawl log',x)}});

/* ---------- drawn signs of the twelve rule sets ---------- */
const P={brawl:'M5 19 17 7M14 4h6v6M19 19 7 7M10 4H4v6',sd:'M5 10h14v9H5zM9 10V7a3 3 0 0 1 6 0v3M12 13v3M16 4l2-2',dom:'M4 20V5M4 6h7l-2 3 2 3H4M14 20V9M14 10h6l-2 2.5 2 2.5h-6',hp:'M12 21s-6-5.6-6-10a6 6 0 0 1 12 0c0 4.4-6 10-6 10zM12 9v4M10 11h4',ctf:'M6 21V3M6 4h12l-3 4.500L18 13H6',esc:'M3 9h15v5H3zM6 14v4M15 14v4M18 11h3M6 9V6h6v3',kc:'M9 3l9 0v6l-8 12-6-4 8-12zM14 6h.01',vip:'M12 3l2.600 5.300 5.900.9-4.200 4.100 1 5.800L12 16.300 6.700 19.100l1-5.800L3.500 9.200l5.900-.9z',gf:'M3 9h16l2 3H11l-2 3H6l1-3H3zM15 9V6',ls:'M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM5 21c.500-5 3-7.500 7-7.500s6.500 2.500 7 7.500M3 6l3 1M21 6l-3 1',ar:'M5 5h14v14H5zM9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01',rk:'M5 14l7-5 7 5M5 19l7-5 7 5M5 9l7-5 7 5'};
const sig=k=>`<svg class="bu-i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]||P.brawl}"/></svg>`;
/* pictures for each rule set, in the order they take turns */
const ART={brawl:['b_brawl','b_brawlhub'],sd:['op_sd'],dom:['op_dom'],hp:['op_hp'],ctf:['op_tdm','b_bgbattle'],esc:['b_m_wr'],kc:['op_kc'],vip:['battle'],gf:['op_gg','b_tourn'],ls:['op_ls'],ar:['op_ffa','b_team','b_brawl'],rk:['b_tourn']};
const src=k=>`img/menu/${k}.jpg`;
const pic=(k,pos,l)=>`<i class="bu-a" style="background-image:url('${src(k)}')${pos?`;background-position:${pos}`:''}"></i>`;

/* ---------- pixel lettering for ARCADE: 5×7 letters drawn here, no font file ---------- */
const PX={A:'7E1111117E',B:'7F49494936',C:'3E41414122',D:'7F4141221C',E:'7F49494941',F:'7F09090901',G:'3E4149497A',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F020C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'4649494931',T:'01017F0101',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0708700807',Z:'6151494543',0:'3E5149453E',1:'00427F4000',2:'4261514946',3:'2141454B31',4:'1814127F10',5:'2745454539',6:'3C4A494930',7:'0171090503',8:'3649494936',9:'064949291E','-':'0808080808','/':'2010080402',':':'0036360000','!':'00005F0000'};
function px(t,c){let d='',x=0;for(const ch of String(t).toUpperCase()){const g=PX[ch];if(g)for(let i=0;i<5;i++){const b=parseInt(g.substr(i*2,2),16);for(let y=0;y<7;y++)if(b>>y&1)d+=`M${x+i} ${y}h1v1h-1z`}x+=6}return `<svg class="bu-px ${c||''}" viewBox="0 0 ${x-1} 7" style="--w:${x-1}" role="img" aria-label="${E(t)}" shape-rendering="crispEdges"><path d="${d}"/></svg>`}
function beep(a,b){const S=G('SND');try{if(!S||!S.on)return;G('sndInit')();const c=S.ctx;if(!c)return;[[a,0],[b,.07]].forEach(([f,t])=>{const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.035,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.0008,c.currentTime+t+.09);o.connect(g).connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+.1)})}catch(e){}}

/* ================= BATTLE ================= */
const MODES=()=>T(()=>window.BRM.MODES,[]),MD=k=>MODES().find(m=>m.k===k)||{k:'brawl',n:'Skirmish',d:'',sz:[1,2,3]};
const sizes=m=>(m.sz||[1,2,3]).map(n=>`${n}v${n}`).join(' · ');
function goal(m){return m.win?`ชนะ ${m.win} รอบก่อน`:m.goal?`ถึง ${m.goal} แต้มก่อน`:m.k==='esc'?'120 วินาที':m.k==='vip'?'ล้มหัวหน้า':m.k==='rk'?'+25 / −15 แต้มยศ':'ล้มอีกฝั่งให้หมด'}
const rank=()=>T(()=>window.BRM.rank(),null);
const rankBar=()=>{const r=rank();return r?`<div class="bu-rk"><span><b>${E(r.n)}</b><small>${r.p}/100</small></span><i><u style="width:${r.p}%"></u></i></div>`:''};
const ago=t=>{const m=Math.max(0,Math.round((Date.now()-t)/6e4));return m<1?'เมื่อกี้':m<60?`${m} นาทีก่อน`:m<1440?`${Math.floor(m/60)} ชม. ก่อน`:`${Math.floor(m/1440)} วันก่อน`};
function heroText(){const m=MD(T(()=>window.BRM.mode(),'brawl'));return `<h3>${sig(m.k)}${E(m.n)}</h3><p>${E(m.d)}</p><dl><div><dt>ขนาดทีม</dt><dd>${sizes(m)}</dd></div><div><dt>เป้าหมาย</dt><dd>${E(goal(m))}</dd></div>${m.k==='rk'&&rank()?`<div><dt>ยศ</dt><dd>${E(rank().n)} ${rank().p}/100</dd></div>`:''}</dl>`}
function battle(){const cur=T(()=>window.BRM.mode(),'brawl'),M=mine(),tw=Object.values(T(()=>G('brWins')(),{})).reduce((a,b)=>a+(+b||0),0),X=window.BRX;
 const perks=M&&X?T(()=>X.perksOf(M.p).map((j,t)=>`<li>${X.ico(X.PK[t][j],t,30)}<b>${E(X.PK[t][j].n)}</b></li>`).join(''),''):'',pkOn=LS('brPerkOn','1')!=='0';
 return `<div class="bu-bt">
 <section class="bu-hero" aria-label="Skirmish"><div class="bu-art">${(ART[cur]||ART.brawl).slice(0,1).map(k=>pic(k)).join('')}</div>
  <div class="bu-ht"><h2>SKIRMISH</h2><div class="bu-rt" aria-live="polite">${heroText()}</div></div>
  <button type="button" class="bu-go" data-k="skirm">PLAY SKIRMISH</button>
  <div class="bu-rs" role="radiogroup" aria-label="กติกา">${MODES().map(m=>`<button type="button" role="radio" aria-checked="${m.k===cur}" data-md="${m.k}" title="${E(m.d)}">${sig(m.k)}<span>${E(m.n)}</span></button>`).join('')}</div></section>
 <aside class="bu-sd">
  <section class="bu-p bu-me"><h4>${M?(M.chosen?'นักสู้ที่เลือก':'นักสู้ล่าสุด'):'นักสู้'}</h4>${M?`<div class="bu-mp"><img class="fp" src="${E(M.p.img)}" alt=""><div><b>${E(first(M.p))}</b><small>${E(sub1(M.p))}</small><small>${cls(M.p).ic||''} ${E(cls(M.p).n||'')} · ชนะ ${wins(M.p)} ครั้ง</small></div></div><h5>เพิร์กที่ใส่อยู่${pkOn?'':' · ปิดอยู่'}</h5><ul class="bu-pk${pkOn?'':' off'}">${perks}</ul>`:'<p class="bu-em">ยังไม่ได้เลือกนักสู้ เลือกได้ในแท็บ FIGHTERS หรือหลังกด PLAY</p>'}<button type="button" class="bu-b" data-tab="fighters">${M?'เปลี่ยนนักสู้':'เลือกนักสู้'}</button></section>
  <section class="bu-p"><h4>แมตช์ล่าสุด</h4>${LOG.length?`<ol class="bu-lg">${LOG.slice(0,2).map(l=>{const m=MD(l.k),mp=T(()=>G('BR_MAPS')[l.map].n,'');return `<li class="${l.w?'w':'l'}"><b>${l.w?'ชนะ':'แพ้'}</b><span>${E(m.n)}${mp?` · ${E(mp)}`:''}<small>${l.m==='team'?'Team Brawl · ':''}${ago(l.t)}</small></span></li>`}).join('')}</ol>`:'<p class="bu-em">ผลแมตช์จะขึ้นที่นี่หลังเล่นจบ</p>'}</section>
  <section class="bu-p"><h4>ความคืบหน้า</h4>${rankBar()}<p class="bu-tw"><b>${tw.toLocaleString()}</b> ชัยชนะของนักสู้ทุกคนรวมกัน</p></section>
 </aside></div>
 <div class="bu-ex">${window.SM?`<button type="button" class="bu-sl" data-k="smash">${pic('b_smash','50% 40%')}<span><b>Smash 49</b><small>ตีให้กระเด็นตกขอบ · 1v1 หรือทุกคนสู้กันเอง</small></span></button>`:''}${C.viaHQ()?'':`<button type="button" class="bu-sl" data-k="opx">${pic('b_ops','50% 40%')}<span><b>ปฏิบัติการ 49</b><small>Realism แบบเดิม · 1v1 ถึง 3v3</small></span></button>`}</div>`}

/* ================= TEAM ================= */
const facts=L=>`<ul class="bu-fx">${L.map(x=>`<li>${x}</li>`).join('')}</ul>`;
function team(){const n=T(()=>MODES().filter(m=>(m.sz||[2]).some(x=>x>1)).length,12),l=LOG.filter(x=>x.m==='team');
 return `<div class="bu-tm"><section class="bu-bg1"><div class="bu-art">${pic('b_team','50% 55%')}</div><div class="bu-tx"><h2>TEAM BRAWL</h2><p>ทุกคนลงสนามพร้อมกันบนแผนที่ใหญ่ ×3.5 กล้องตามทั้งทีม แตะใครก็ตามคนนั้น</p>${facts(['คุณเลือกครบทั้งสองทีม',`ใช้กติกาได้ ${n} แบบ`,'สั่งทีม รวมพล และโฟกัสเป้าได้'])}${l.length?`<p class="bu-em">Team Brawl ล่าสุด: ชนะ ${l.filter(x=>x.w).length} จาก ${l.length} แมตช์</p>`:''}<div class="bu-gs"><button type="button" class="bu-go" data-go="battle|mTB2">PLAY 2v2</button><button type="button" class="bu-go" data-go="battle|mTB3">PLAY 3v3</button></div></div></section>
 <section class="bu-bg1 sm"><div class="bu-art">${pic('b_tactb','50% 45%')}</div><div class="bu-tx"><h2>TACTICAL BRAWL</h2><p>ตัวละครสู้เอง คุณอ่านข่าวกรองแล้วสั่งแผนให้ทัน</p>${facts(['2v2 หรือ 3v3','ชนะ 2 ใน 3 ปะทะ','PUSH · HOLD · FLANK · RETREAT · FOCUS · SIGNATURE'])}<div class="bu-gs"><button type="button" class="bu-go" data-k="tact">PLAY TACTICAL</button></div></div></section></div>`}

/* ================= CHALLENGES ================= */
const resume=s=>/^▶/.test(s||'');
function challenges(){const D=T(()=>G('dToday')(),null),r=D?T(()=>G('dRec')(),{}):{},b=D&&byI(D.boss),mp=D&&T(()=>G('BR_MAPS')[D.map],null),RB=T(()=>G('RUSH_BUFFS'),{})||{};
 const sb=T(()=>G('svBest')(),null),clk=t=>T(()=>G('svClock')(t),Math.round(t)+'s'),rs=T(()=>G('rushMenuSub')(),''),rb=T(()=>G('rushBest')(),0),ts=T(()=>G('trMenuSub')(),''),ch=T(()=>Object.values(G('trChamps')()).reduce((a,x)=>a+x,0),0),rk=rank();
 const pips=n=>`<i class="bu-pp" aria-hidden="true">${[1,2,3,4,5].map(i=>`<u class="${i<=n?'on':''}"></u>`).join('')}</i>`;
 const card=(k,go,t,art,pos,d,pr,lab)=>`<section class="bu-ch c-${k}"><div class="bu-art">${pic(art,pos)}</div><div class="bu-tx"><h2>${t}</h2><p>${d}</p><div class="bu-pr">${pr}</div><button type="button" class="bu-go" ${go}>${lab}</button></div></section>`;
 const now=new Date(),left=1440-now.getHours()*60-now.getMinutes();
 return `<div class="bu-cg"><section class="bu-ch c-daily"><div class="bu-art">${pic('b_daily','50% 60%')}</div>${b?`<img class="bu-bs" src="${E(b.img)}" alt="">`:''}<div class="bu-tx"><h2>DAILY CHALLENGE</h2>${b?`<p>บอสวันนี้ <b>${E(first(b))}</b>${mp?` ที่ ${E(mp.n)}`:''} เปลี่ยนใหม่ใน ${Math.floor(left/60)} ชม. ${left%60} นาที</p><ul class="bu-bf">${(D.buffs||[]).map(k=>RB[k]?`<li>${RB[k][0]} ${E(RB[k][1])}</li>`:'').join('')}</ul>`:''}<div class="bu-pr">${r.kill?`<b>ล้มบอสแล้ว</b> ใน ${r.kill} วินาที`:r.best?`รอดนานสุดวันนี้ <b>${r.best} วินาที</b>`:'วันนี้ยังไม่ได้ลอง'}${r.tries?` · ลองไปแล้ว ${r.tries} ครั้ง`:''}</div><button type="button" class="bu-go" data-go="battle|mDaily">PLAY DAILY</button></div></section>
 ${card('surv','data-go="battle|mSurv"','SURVIVAL','b_surv','50% 35%','อยู่ให้รอดนานที่สุด เลเวลอัปแล้วเลือกพลังเพิ่ม ทุก 5 นาทีเจอบอส',sb?`ดีที่สุด <b>${clk(sb.t)}</b> · ล้ม ${sb.kills} ตัว${sb.lv?` · Lv ${sb.lv}`:''}`:'ยังไม่มีสถิติ','PLAY SURVIVAL')}
 ${card('rush','data-go="battle|mRush"','BOSS RUSH','b_rush','60% 40%','สู้บอส 5 ตัวติดกันด้วยตัวเดียว เลือกบัฟได้ 3 อย่าง',resume(rs)?`<b>ค้างอยู่</b> ${E(rs.replace(/^▶️?\s*ค้างอยู่\s*·?\s*/,''))}`:`${pips(Math.min(5,Math.max(0,rb-1)))}${rb>=6?' ผ่านครบ 5 บอส':rb?` ไปได้ ${rb-1} จาก 5 บอส`:' ยังไม่มีสถิติ'}`,resume(rs)?'CONTINUE':'PLAY BOSS RUSH')}
 ${card('tourn','data-go="battle|mTour"','TOURNAMENT','b_tourn','50% 45%','สายแข่ง 8 หรือ 16 คน แพ้คัดออก ชิงแชมป์คนเดียว',resume(ts)?`<b>ค้างอยู่</b> ${E(ts.replace(/^▶️?\s*ค้างอยู่\s*·?\s*/,''))}`:ch?`จัดมาแล้ว <b>${ch}</b> ครั้ง`:'ยังไม่เคยจัด',resume(ts)?'CONTINUE':'PLAY TOURNAMENT')}
 ${card('rank','data-k="ranked"','RANKED','op_ls','50% 40%','3v3 กับทีม AI สุ่ม ใช้แต้มยศเดียวกับกติกา “จัดอันดับ” ใน Skirmish ชนะ +25 แพ้ −15',rk?rankBar():'','PLAY RANKED')}</div>`}

/* ================= ARCADE ================= */
function arcade(){const p=T(()=>G('psRec')(),{}),b=T(()=>G('baRec')(),{}),PS=G('PSS')||{},BA=G('BAS')||{},pm=PS.me!=null&&byI(PS.me),bm=BA.me!=null&&byI(BA.me),BF=G('BOSSF')||[],st=Object.values(b.st||{}).reduce((a,x)=>a+(+x||0),0);
 const cab=(k,t,en,d,rec,go,q,who)=>`<section class="bua-c bua-${k}"><div class="bua-mq">${px(t)}</div><div class="bua-sc"><canvas width="176" height="116" data-cv="${k}" aria-hidden="true"></canvas></div><div class="bua-pn"><p>${d}</p><dl>${rec.map(([a,v])=>`<div><dt>${a}</dt><dd>${v}</dd></div>`).join('')}</dl><div class="bua-bs"><button type="button" data-go="classic|${go}" aria-label="PLAY ${en}">${px('PLAY')}</button>${who?`<button type="button" class="q" data-go="classic|${q}">เล่นต่อกับ ${E(first(who))}</button>`:''}</div></div></section>`;
 return `<div class="bua"><div class="bua-hd">${px('CLASSIC ARCADE','big')}<p>สองเกมตู้ของรุ่น 49 ไม่เกี่ยวกับ Boss Rush</p></div><div class="bua-g">
 ${cab('pen','PENALTY SHOWDOWN','Penalty Showdown','ดวลจุดโทษ ยิงเองและเซฟเอง มี 3 โหมด',[['Gauntlet',p.gb?`${p.gb}/10`:'—'],['Score Attack',p.sb||'—']],'mPen','mPsQ',pm)}
 ${cab('brk','BOSS ASSAULT','Boss Assault','ตีลูกทลายกำแพงแล้วตีบอสข้างหลัง มี 2 โหมด',[['ดาว',BF.length?`${st}/${BF.length*3}`:st],['Endless',b.eb||'—']],'mBrk','mBaQ',bm)}
 </div></div>`}
/* what runs on the two screens: a small loop at 15 frames a second, 176×116 dots. Decoration; it plays no game and says nothing about one */
const DRAW={pen(x,t){const W=176,H=116,q=t%5,k=Math.floor(t/5),gx=(k*37)%3-1,save=(k*7)%5<2,kx=88+(q<1.6?Math.sin(t*3)*10:(save?gx:-gx||1)*Math.min(1,(q-1.6)*3)*42);
  x.fillStyle='#08123a';x.fillRect(0,0,W,H);for(let i=0;i<40;i++){x.fillStyle=['#2b3f8f','#7a2b6b','#1f6b7a'][i%3];x.fillRect((i*29)%W,4+(i*13)%22,3,3+(Math.floor(t*4+i)%3))}
  x.fillStyle='#0c5c33';x.fillRect(0,64,W,H);x.fillStyle='#0f6d3c';for(let i=0;i<4;i++)x.fillRect(0,68+i*14,W,6);
  x.fillStyle='#e9f4ff';x.fillRect(28,26,3,40);x.fillRect(145,26,3,40);x.fillRect(28,24,120,3);x.fillStyle='#ffffff30';for(let i=0;i<12;i++)x.fillRect(34+i*10,27,1,37);for(let i=0;i<4;i++)x.fillRect(31,33+i*8,114,1);
  x.fillStyle='#ffcf33';x.fillRect(kx-6,42,12,16);x.fillStyle='#e7b98f';x.fillRect(kx-4,35,8,7);x.fillStyle='#ffcf33';x.fillRect(kx-14,q>1.6?38:46,28,4);x.fillStyle='#14204f';x.fillRect(kx-6,58,5,7);x.fillRect(kx+1,58,5,7);
  const f=Math.max(0,Math.min(1,(q-1.5)*2.2)),bx=88+gx*42*f,by=100-(100-44)*f,s=Math.round(8-4*f);x.fillStyle='#fff';x.fillRect(bx-s/2,by-s/2,s,s);x.fillStyle='#1b1b1b';x.fillRect(bx-1,by-1,2,2);
  if(q>2.3&&Math.floor(t*4)%2){x.fillStyle=save?'#ff4d7a':'#7dff9a';word(x,save?'SAVE!':'GOAL!',58,84,2)}if(q<1.4){x.fillStyle='#fff';x.fillRect(60,108,56,4);x.fillStyle='#ff4d7a';x.fillRect(60+Math.abs(Math.sin(t*4))*50,107,6,6)}},
 brk(x,t){const W=176,H=116,c=t%14,left=Math.max(0,1-c/12);x.fillStyle='#12061f';x.fillRect(0,0,W,H);x.fillStyle='#2a1046';for(let i=0;i<9;i++)x.fillRect(0,i*13+Math.floor(t*6)%13,W,1);for(let i=0;i<12;i++)x.fillRect(i*16,0,1,H);
  const bx=88+Math.sin(t*1.3)*30;x.fillStyle='#ff4d7a';x.fillRect(bx-14,8,28,20);x.fillRect(bx-18,4,6,10);x.fillRect(bx+12,4,6,10);x.fillStyle='#fff';x.fillRect(bx-9,14,6,5);x.fillRect(bx+3,14,6,5);x.fillStyle='#12061f';x.fillRect(bx-7+Math.sin(t*2)*1.5,15,3,3);x.fillRect(bx+5+Math.sin(t*2)*1.5,15,3,3);x.fillRect(bx-7,23,14,2);
  x.fillStyle='#ffffff40';x.fillRect(38,1,100,2);x.fillStyle='#ffcf33';x.fillRect(38,1,100*(.35+left*.65),2);
  const col=['#23d5ff','#7dff9a','#ffcf33','#ff8a3d'];for(let r=0;r<4;r++)for(let i=0;i<11;i++){const h=((i*7+r*5)%23)/23;if(h<left*1.02||left>.96){x.fillStyle=col[r];x.fillRect(5+i*15,36+r*8,13,6);x.fillStyle='#ffffff50';x.fillRect(5+i*15,36+r*8,13,1)}}
  const tri=(v,a,b)=>{const p=2*(b-a),m=((v%p)+p)%p;return a+(m<b-a?m:p-m)},ox=tri(t*71,4,W-6),oy=tri(t*83,70-Math.round((1-left)*34),101);x.fillStyle='#fff';x.fillRect(ox,oy,4,4);x.fillStyle='#23d5ff';x.fillRect(Math.max(4,Math.min(W-34,ox-13)),105,30,4)}};
function word(x,s,X,Y,z){let q=X;for(const ch of s){const g=PX[ch];if(g)for(let i=0;i<5;i++){const b=parseInt(g.substr(i*2,2),16);for(let y=0;y<7;y++)if(b>>y&1)x.fillRect(q+i*z,Y+y*z,z,z)}q+=6*z}}

/* ================= TOGETHER ================= */
function netLine(){const N=G('NET')||{},can=!!(window.claude&&window.claude.use);if(N.room&&N.ph!=='off'){const on=T(()=>typeof N.room.connected==='function'?N.room.connected():!!N.room.connected,false),c=T(()=>N.room.peers().filter(p=>p.presence&&p.presence.code===N.code).length,1);return{room:1,on,c,code:String(N.code||'').toUpperCase(),role:N.role,st:on?'เชื่อมต่ออยู่':'การเชื่อมต่อหลุด',P:N.P}}
 return{can,st:can?(navigator.onLine===false?'เครื่องนี้ไม่มีอินเทอร์เน็ต':'พร้อมสร้างหรือเข้าห้อง'):'เปิดระบบห้องในหน้านี้ไม่ได้',ok:can&&navigator.onLine!==false}}
function together(){const s=netLine(),nick=LS('netNick',''),soc=T(()=>window.PCM_ONLINE.state().st!=='closed'?window.PCM_SOCIAL.state():null,null);
 return `<div class="bu-to"><section class="bu-bg1 on"><div class="bu-art">${pic('b_bnet','50% 45%')}</div><div class="bu-tx"><h2>ONLINE BRAWL</h2><p>สองเครื่อง คนละทีม แต่ละคนเลือกนักสู้ของตัวเอง แล้วดูไฟต์เดียวกันพร้อมกัน</p>
  <p class="bu-ns ${s.room?(s.on?'ok':'no'):s.ok?'ok':'no'}" role="status"><i></i><span>${E(s.st)}</span></p>
  ${s.room?`<div class="bu-rm"><div><small>โค้ดห้อง</small><b>${E(s.code)}</b></div><dl><div><dt>คุณเป็น</dt><dd>${s.role==='host'?'หัวห้อง':'ผู้เข้าร่วม'}</dd></div><div><dt>ในห้อง</dt><dd>${s.c}/2</dd></div><div><dt>อีกฝั่ง</dt><dd>${s.P?E(String(s.P.nick||'เพื่อน').slice(0,16)):'ยังไม่มา'}</dd></div></dl></div><div class="bu-gs"><button type="button" class="bu-go" data-net="back">BACK TO ROOM</button></div>`
  :`<label class="bu-f"><span>ชื่อเล่นในห้อง</span><input id="bhNick" maxlength="16" value="${E(nick)}" placeholder="เช่น แรนน์" autocomplete="off"></label>
   <div class="bu-2"><div><h3>CREATE ROOM</h3><p>ได้โค้ด 4 ตัว ส่งให้เพื่อน</p><button type="button" class="bu-go" data-net="make">CREATE ROOM</button></div><div><h3>JOIN BY CODE</h3><div class="bu-jn"><input id="bhCode" maxlength="4" placeholder="โค้ด 4 ตัว" aria-label="โค้ดห้อง" autocapitalize="off" autocomplete="off" spellcheck="false"><button type="button" class="bu-go" data-net="join">JOIN</button></div></div></div>`}</div></section>
 <div class="bu-ts"><section class="bu-p"><h4>ข้อมูลห้อง</h4><dl class="bu-dl"><div><dt>ขนาด</dt><dd>1v1 · 2v2 · 3v3</dd></div><div><dt>คนต่อห้อง</dt><dd>2 เครื่อง</dd></div><div><dt>กติกา</dt><dd>ปะทะ</dd></div><div><dt>การเชื่อมต่อ</dt><dd>ตรงถึงกันระหว่างสองเครื่อง</dd></div></dl></section>
 <section class="bu-p"><h4>เครื่องเดียวกัน</h4><p>เลือกทีมทั้งสองฝั่งแล้วดูด้วยกัน</p><div class="bu-bs2"><button type="button" class="bu-b" data-k="same">Brawl เครื่องเดียว</button><button type="button" class="bu-b" data-go="battle|m2p">การ์ด 2 คน</button></div></section>
 ${document.getElementById('g49chatBtn')?`<section class="bu-p"><h4>หาเพื่อนเล่น</h4><p>เกมยังไม่มีรายชื่อห้อง ส่งโค้ดให้กันในแชทโลกได้</p><button type="button" class="bu-b" data-k="chat">เปิดแชทโลก</button></section>`:''}
 ${soc?`<section class="bu-p"><h4>เพื่อนและปาร์ตี้</h4><p>${soc.on?`<span>เพื่อนออนไลน์ ${soc.friends.filter(p=>p.st!=='off').length} คน</span>${soc.party?` <span>ปาร์ตี้ ${soc.party.n}/${soc.party.cap}</span>`:''}`:'เข้าสู่ระบบเพื่อเพิ่มเพื่อนและตั้งปาร์ตี้'}</p><button type="button" class="bu-b" data-k="social">เปิดรายชื่อเพื่อน</button></section>`:''}
 <section class="bu-p bu-no"><h4>ยังไม่มีในเกม</h4><ul><li><b>ค้นหาห้อง</b> ต้องมีเซิร์ฟเวอร์เก็บรายชื่อห้องที่เปิดอยู่</li>${soc?'':'<li><b>เพื่อนและปาร์ตี้</b> ต้องมีบัญชีผู้เล่นและที่เก็บรายชื่อเพื่อน</li>'}<li><b>จับคู่อัตโนมัติ</b> ต้องมีทั้งสองอย่างข้างบน</li></ul></section></div></div>`}
const until=(f,ms=6000)=>new Promise(res=>{const t0=Date.now(),k=()=>{let v;try{v=f()}catch(e){}if(v||Date.now()-t0>ms)res(v||null);else setTimeout(k,40)};k()});
/* the room pages of js/online.js do the work: this fills in what was typed here and presses their own buttons */
async function net(a){const nick=(document.getElementById('bhNick')||{}).value,code=((document.getElementById('bhCode')||{}).value||'').trim().toLowerCase();
 if(a==='join'&&!/^[a-z0-9]{4}$/.test(code)){say('โค้ดห้องต้องมี 4 ตัว');const i=document.getElementById('bhCode');i&&i.focus();return}
 if(nick!=null)SV('netNick',nick.trim().slice(0,16));
 if(!C.fire('battle','mNetB','bh'))return;if(a==='back')return;
 const b=await until(()=>document.getElementById(a==='make'?'netMk':'netJn'));if(!b)return;if(a==='join'){const i=document.getElementById('netCd');if(i)i.value=code}b.click()}

/* ================= FIGHTERS ================= */
const F={q:'',c:'',s:'all',o:'def',sel:null,list:null};
function roster(){const seen=new Set(),out=[],FAM=G('FAM_OF')||{},add=p=>{if(!p||p.npc||p.kb||seen.has(p.i)||p.i==null)return;seen.add(p.i);out.push(p)};
 T(()=>G('draftPool')().forEach(add));T(()=>G('SECRET').forEach(add));
 const X=window.V27&&V27.fx||{};return out.map((p,k)=>({p,k,on:open_(p),fam:FAM[p.name]||p.name,known:!X.known||X.known(p.name)}))}
const label=o=>o.on||o.known?nm(o.p):'???';
const SIL='data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 125"><rect width="100" height="125" fill="#15181c"/><circle cx="50" cy="44" r="21" fill="#2b3138"/><path d="M8 125c3-30 20-44 42-44s39 14 42 44z" fill="#2b3138"/></svg>');
function stars(n){const X=window.V27&&V27.fx;return X?X.stars(n):0}
function shown(){let L=F.list.slice();const q=F.q.trim().toLowerCase(),fav=T(()=>G('O').favs,[])||[];
 if(q)L=L.filter(o=>(o.on||o.known)&&(nm(o.p)+' '+o.p.name+' '+sub1(o.p)+' '+(cls(o.p).n||'')).toLowerCase().includes(q));if(F.c)L=L.filter(o=>(o.on||o.known)&&T(()=>G('brClassOf')(o.p),'')===F.c);
 if(F.s==='on')L=L.filter(o=>o.on);if(F.s==='off')L=L.filter(o=>!o.on);if(F.s==='form')L=L.filter(o=>o.fam!==o.p.name);if(F.s==='fav')L=L.filter(o=>fav.includes(o.p.i));
 const key={def:o=>(o.on?0:1e4)+o.k,name:null,wins:o=>-wins(o.p)*1e4+o.k,mas:o=>-(window.V27&&V27.fx?V27.fx.wins(o.p.name):0)*1e4+o.k,hp:o=>o.on?-T(()=>G('brHP')(o.p),0):0}[F.o];
 return F.o==='name'?L.sort((a,b)=>label(a).localeCompare(label(b),'th')):L.sort((a,b)=>key(a)-key(b))}
function grid(){const L=shown(),fav=T(()=>G('O').favs,[])||[];return L.length?L.map(o=>{const s=o.on?stars(o.p.name):0;return `<button type="button" class="bu-ft${o.on?'':' lk'}${F.sel===o.p.i?' on':''}" data-f="${o.p.i}" aria-pressed="${F.sel===o.p.i}" aria-label="${E(label(o))}${o.on?'':' ยังไม่ปลดล็อก'}"><img src="${o.on||o.known?E(thumb(o.p)):SIL}" alt="" loading="lazy" decoding="async"><b>${E(o.on||o.known?first(o.p):'???')}</b><small>${o.on?E(sub1(o.p)):'ยังไม่ปลดล็อก'}</small>${s?`<i class="st" aria-label="Mastery ${s} ดาว">${'★'.repeat(s)}</i>`:''}${fav.includes(o.p.i)?'<i class="pn" aria-label="ปักหมุด">◆</i>':''}</button>`}).join(''):'<p class="bu-em">ไม่พบนักสู้ตามที่ค้นหา</p>'}
function detail(){const o=F.list.find(x=>x.p.i===F.sel);if(!o)return '';const p=o.p,X=window.V27&&V27.fx,fam=F.list.filter(x=>x.fam===o.fam),k=T(()=>G('brKit')(p),null),B=window.BRX,st=o.on&&B?T(()=>B.statsOf(p),null):null,w=X?X.wins(p.name):0,s=stars(p.name),next=[10,30,75].find(n=>w<n),ch=T(()=>G('trChamps')()[p.name],0)||0,fav=(T(()=>G('O').favs,[])||[]).includes(p.i),cur=LS('pcmBrawlFighter','')===p.name;
 const forms=fam.length>1?`<h5>ร่างทั้งหมด · เปิดแล้ว ${fam.filter(x=>x.on).length}/${fam.length}</h5><div class="fd-fm">${fam.map(x=>`<button type="button" data-f="${x.p.i}" class="${x.p.i===p.i?'on':''}${x.on?'':' lk'}" aria-label="${E(label(x))}${x.on?'':' ยังไม่ปลดล็อก'}" title="${E(label(x))}"><img src="${x.on||x.known?E(thumb(x.p)):SIL}" alt=""></button>`).join('')}</div>`:'';
 if(!o.on){const L=X&&o.known?X.lock(p.name):null,pc=L?Math.min(100,Math.round(L.c/L.m*100)):0;return `<div class="fd-h lk"><img src="${o.known?E(p.img):SIL}" alt=""><div><h3>${E(label(o))}</h3><p>ยังไม่ปลดล็อก</p></div></div>${L?`<h5>วิธีปลดล็อก</h5><p>${E(L.d)}</p><div class="fd-q"><i><u style="width:${pc}%"></u></i><small>${L.m>=100?pc+'%':`${Math.floor(L.c)}/${L.m}`}</small></div><button type="button" class="bu-b" data-a="quest">ดูในกระดานเควสต์</button>`:'<p>ตัวลับ ต้องหาวิธีปลดล็อกเอง</p>'}${forms}`}
 const kit=(t,a,d)=>a?`<div><dt>${t}</dt><dd><b>${E(a.n)}</b><small>${E(flat(d))}</small></dd></div>`:'';
 return `<div class="fd-h"><img src="${E(p.img)}" alt=""><div><h3>${E(nm(p))}</h3><p>${E(sub1(p))}</p><p>${cls(p).ic||''} ${E(cls(p).n||'')} · HP ${T(()=>G('brHP')(p),'—')}</p></div></div>
 <div class="fd-ac"><button type="button" class="bu-go" data-a="use">${cur?'เล่น Skirmish ด้วยคนนี้':'เลือกคนนี้'}</button><button type="button" class="bu-b" data-a="fav" aria-pressed="${fav}">${fav?'◆ ปักหมุดแล้ว':'◇ ปักหมุด'}</button><button type="button" class="bu-b" data-a="codex">Codex</button></div>
 ${st?`<div class="fd-st">${['ดาเมจ','ระยะ','ความเร็ว'].map((l,i)=>`<span>${l}</span><i><u style="width:${st[i]}%"></u></i><em>${st[i]}</em>`).join('')}</div>`:''}
 <h5>Mastery</h5><div class="fd-q"><span class="fd-ms">${[1,2,3].map(i=>`<i class="${i<=s?'on':''}">★</i>`).join('')}</span><i><u style="width:${next?Math.round(w/next*100):100}%"></u></i><small>${next?`${w}/${next} ชนะ`:`${w} ชนะ · ครบแล้ว`}</small></div>${ch?`<p>แชมป์ Tournament ${ch} ครั้ง</p>`:''}
 ${k?`<h5>ชุดท่า</h5><dl class="fd-k">${kit('อาวุธ',k.wp,T(()=>G('brWpD')(k.wp),''))}${kit(`สกิล${k.ab&&k.ab.cd?` · ทุก ${k.ab.cd} วิ`:''}`,k.ab,k.ab&&(k.ab.d||T(()=>G('brED')(k.ab.e),'')))}${kit('อัลติ',k.ul,k.ul&&(k.ul.d||T(()=>G('brED')(k.ul.e),'')))}${T(()=>G('brPassives')(k),[]).map(([n,d])=>kit('พาสซีฟ',{n:flat(n)},d)).join('')}</dl>`:''}${forms}`}
function fighters(){F.list=roster();const on=F.list.filter(o=>o.on).length,CL=G('BR_CLS')||{};if(F.sel==null||!F.list.some(o=>o.p.i===F.sel)){const m=mine();F.sel=m?m.p.i:(F.list[0]||{p:{}}).p.i}
 const ch=(g,v,l)=>`<button type="button" data-${g}="${v}" aria-pressed="${F[g==='fs'?'s':'c']===v}">${l}</button>`;
 return `<div class="bu-fi"><div class="fi-l"><div class="fi-t"><p><b>${on}</b>/${F.list.length} ปลดล็อกแล้ว</p><div><button type="button" class="bu-b" data-k="quest">เควสต์ร่าง</button><button type="button" class="bu-b" data-k="codex">Codex</button><button type="button" class="bu-b" data-k="own">ตัวละครของฉัน</button></div></div>
 <div class="fi-f"><input type="search" id="bhQ" value="${E(F.q)}" placeholder="ค้นหาชื่อ ฉายา หรือคลาส" aria-label="ค้นหานักสู้" autocomplete="off"><select id="bhO" aria-label="เรียงตาม">${[['def','ลำดับเดิม'],['name','ชื่อ'],['wins','ชนะมากสุด'],['mas','Mastery'],['hp','HP']].map(([k,l])=>`<option value="${k}"${F.o===k?' selected':''}>${l}</option>`).join('')}</select></div>
 <div class="fi-c">${ch('fs','all','ทั้งหมด')}${ch('fs','on','ปลดล็อกแล้ว')}${ch('fs','off','ยังไม่ปลดล็อก')}${ch('fs','form','เฉพาะร่าง')}${ch('fs','fav','ปักหมุด')}</div><div class="fi-c">${ch('fc','','ทุกคลาส')}${Object.entries(CL).map(([k,c])=>ch('fc',k,`${c.ic} ${E(c.n)}`)).join('')}</div>
 <p class="fi-n" role="status"></p><div class="fi-g">${grid()}</div></div><aside class="fi-d" aria-live="polite"><button type="button" class="fi-x" aria-label="ปิด">✕</button><div class="fi-dd">${detail()}</div></aside></div>`}
function pickF(i,open){F.sel=i;const D=R.querySelector('.fi-d');R.querySelectorAll('.fi-g .bu-ft').forEach(b=>{const o=+b.dataset.f===i;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});R.querySelector('.fi-dd').innerHTML=detail();D.scrollTop=0;if(open)D.classList.add('up')}
function reGrid(){R.querySelector('.fi-g').innerHTML=grid();R.querySelector('.fi-n').textContent=`แสดง ${shown().length} จาก ${F.list.length}`}
function useF(){const o=F.list.find(x=>x.p.i===F.sel);if(!o||!o.on)return;if(LS('pcmBrawlFighter','')===o.p.name)return play();SV('pcmBrawlFighter',o.p.name);say(`${first(o.p)} เป็นนักสู้ของคุณแล้ว`);pickF(F.sel)}

/* ================= frame ================= */
const BODY={battle,team,challenges,arcade,together,fighters};
/* Skirmish: the same button as always. A fighter chosen in FIGHTERS stands ready on the first place */
function play(){const n=LS('pcmBrawlFighter',''),p=n&&byName(n);if(!C.fire('battle','mBrawl','bh')){window.menu('battle');return}if(p&&open_(p)&&C.body().querySelector('.csel,.xb-sel')&&MD(T(()=>window.BRM.mode(),'')).k!=='ar')G('brPick')([p.i])}
function act(k){if(k==='skirm')return play();
 if(k==='ranked'){try{window.BRM.setMode('rk')}catch(e){}return play()}
 if(k==='smash'){window.SM&&SM.open();return}if(k==='tact'){if(window.TB){OV='tact';TB.open()}return}
 if(k==='opx'){try{if(window.OPHUB)OPHUB();else window.OPS&&OPS.open()}catch(e){console.warn('ops',e)}return}
 if(k==='same'){C.fire('battle','mBrawl','bh');return}
 if(k==='social'){window.PCM_SOCIAL&&PCM_SOCIAL.open();return}
 if(k==='chat'){const b=document.getElementById('g49chatBtn');b&&b.click();return}
 if(k==='quest'){try{V27.qb()}catch(e){console.warn('quest',e)}return}
 if(k==='codex'){C.set('MENU_G','bh');try{G('codex')()}catch(e){console.warn('codex',e)}return}
 if(k==='own'){C.fire('battle','mMine','bh');return}}
function setMode(k){const h=R.querySelector('.bu-hero');try{window.BRM.setMode(k)}catch(e){return}R.querySelectorAll('[data-md]').forEach(b=>{const on=b.dataset.md===k;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1});h.querySelector('.bu-rt').innerHTML=heroText();AN=0;turn(h.querySelector('.bu-art'),(ART[k]||ART.brawl)[0]);rotT=0}
function turn(box,k){if(!box)return;const o=box.lastElementChild;if(o&&o.style.backgroundImage.includes(`/${k}.jpg`))return;const d=document.createElement('div');d.innerHTML=pic(k);const n=d.firstChild;n.classList.add('in');box.appendChild(n);setTimeout(()=>{while(box.children.length>1)box.firstElementChild.remove()},900)}
let AN=0,rotT=0,LOOP=0,OV='';
function show(t,focus){if(!BODY[t])t='battle';TAB=t;const m=R.querySelector('.bu-m');R.dataset.tab=t;R.querySelectorAll('.bu-tabs [role=tab]').forEach(b=>{const on=b.dataset.tab===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on){if(focus)b.focus({preventScroll:true});const s=b.parentNode;if(s.scrollWidth>s.clientWidth)s.scrollTo({left:b.offsetLeft-(s.clientWidth-b.offsetWidth)/2,behavior:still()?'auto':'smooth'})}});
 m.setAttribute('aria-labelledby','bht-'+t);m.innerHTML=BODY[t]();m.classList.remove('go');void m.offsetWidth;m.classList.add('go');C.body().scrollTop=0;if(t==='fighters')reGrid();if(t==='battle')R.querySelectorAll('[data-md]').forEach(b=>b.tabIndex=b.getAttribute('aria-checked')==='true'?0:-1)}
function draw(c){C=c;if(OV==='tact'){/* its match was left with the back button: its orders and notes go too */OV='';try{TB.close()}catch(e){}}const w=C.wrap('mini bhub',`<div class="bu-top"><div class="bu-tabs" role="tablist" aria-label="Brawl">${TABS.map(([k,l])=>`<button type="button" role="tab" id="bht-${k}" data-tab="${k}" aria-controls="bu-m">${l}</button>`).join('')}</div></div><div class="bu-m" id="bu-m" role="tabpanel"></div>`,`--im:url('${src('b_bgbattle')}');--pc:url('${src('b_bgbattle')}')`);
 R=w;const cv=document.createElement('canvas');cv.className='bu-du';cv.setAttribute('aria-hidden','true');w.querySelector('.nh-bg').after(cv);show(TAB);
 w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!w.contains(b))return;const d=b.dataset;
  if(d.tab){if(d.tab==='arcade')beep(330,660);show(d.tab);return}if(d.md)return setMode(d.md);
  if(d.go){if(TAB==='arcade')beep(520,1040);const[g,id]=d.go.split('|');if(!C.fire(g,id,'bh'))window.menu(g);return}
  if(d.net)return net(d.net);if(d.k)return act(d.k);
  if(d.f)return pickF(+d.f,1);if(d.fs!=null||d.fc!=null){const s=d.fs!=null;F[s?'s':'c']=s?d.fs:d.fc;w.querySelectorAll(s?'[data-fs]':'[data-fc]').forEach(x=>x.setAttribute('aria-pressed',x===b));return reGrid()}
  if(b.classList.contains('fi-x')){w.querySelector('.fi-d').classList.remove('up');return}
  if(d.a==='use')return useF();if(d.a==='quest'){const o=F.list.find(x=>x.p.i===F.sel);try{V27.qb(o.p.name)}catch(x){}return}
  if(d.a==='codex'){C.set('MENU_G','bh');try{G('codex')('f',F.sel)}catch(x){console.warn('codex',x)}return}
  if(d.a==='fav'){try{const O=G('O');O.favs=O.favs.includes(F.sel)?O.favs.filter(x=>x!==F.sel):[F.sel,...O.favs];G('applyOpts')()}catch(x){}pickF(F.sel);reGrid();w.querySelector('.fi-dd [data-a=fav]').focus({preventScroll:true})}});
 w.addEventListener('input',e=>{if(e.target.id==='bhQ'){F.q=e.target.value;reGrid()}if(e.target.id==='bhO'){F.o=e.target.value;reGrid()}});
 w.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='bhCode'){e.preventDefault();return net('join')}if(e.key==='Escape'&&w.querySelector('.fi-d.up')&&innerWidth<960){e.stopPropagation();w.querySelector('.fi-d').classList.remove('up');return}
  const s=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(!s)return;const t=e.target.closest('[role=tab],[role=radio]');if(!t)return;const L=[...t.parentNode.children],n=L[(L.indexOf(t)+s+L.length)%L.length];e.preventDefault();if(n.dataset.tab)show(n.dataset.tab,1);else{setMode(n.dataset.md);n.focus()}});
 if(!still()&&matchMedia('(hover:hover) and (pointer:fine)').matches)w.addEventListener('pointermove',e=>{w.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));w.style.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3))},{passive:true});
 loop(w,cv);return w}
/* one slow loop for everything that moves on the page: dust, the turning pictures, the two arcade screens, the room line. Ends when the page is gone; does nothing while it is covered or in the background */
function loop(w,cv){const id=++LOOP,x=cv.getContext('2d'),N=innerWidth<760?14:30,D=[...Array(N)].map(()=>({x:Math.random(),y:Math.random(),v:.012+Math.random()*.03,s:.6+Math.random()*1.7,p:Math.random()*6})),calm=still();let last=0,netS='';
 const tick=now=>{if(id!==LOOP||!w.isConnected)return;requestAnimationFrame(tick);const dt=(now-last)/1000;if(dt<.064)return;last=now;if(document.hidden||document.getElementById('arena').hidden||w.offsetParent===null)return;const d=Math.min(dt,.2);
  if(TAB==='arcade'){for(const c of w.querySelectorAll('canvas[data-cv]')){const g=c.getContext('2d');DRAW[c.dataset.cv](g,calm?c.dataset.cv==='pen'?.8:2:now/1000)}if(!calm)return;}
  if(TAB==='together'){const s=netLine(),k=[s.st,s.c,s.P&&s.P.nick,s.code].join('|');if(netS&&k!==netS&&!/INPUT/.test((document.activeElement||{}).tagName||''))show('together');netS=k}else netS='';
  if(TAB==='battle'&&!calm){rotT+=d;if(rotT>9){rotT=0;const L=ART[T(()=>window.BRM.mode(),'brawl')]||ART.brawl;if(L.length>1){AN=(AN+1)%L.length;turn(w.querySelector('.bu-hero .bu-art'),L[AN])}}}
  if(calm)return;const W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}x.clearRect(0,0,W,H);for(const q of D){q.y-=q.v*d;q.x+=Math.sin(now/2600+q.p)*.004*d*4;if(q.y<-.02){q.y=1.02;q.x=Math.random()}x.globalAlpha=.16+.2*Math.abs(Math.sin(now/1700+q.p));x.fillStyle='#ffc27a';x.beginPath();x.arc(q.x*W,q.y*H,q.s,0,7);x.fill()}};
 requestAnimationFrame(tick)}
window.BHUB={draw,tab(t){if(BODY[t])TAB=t;return TAB},get cur(){return TAB},/* a screen that lies over the hub asks where its back button leads */back(k){if(OV!==k)return false;OV='';window.menu('bh');return true},get log(){return LOG.slice()},play,list:()=>roster(),art:ART};

const st=document.createElement('style');st.id='bhCss';st.textContent=`
.nh.nh-mini.bhub{--am:var(--g49a,#f2a93b);--ln:#ffffff1f;--sf:#14171bf2;--mt:#b3bac2;background:#0a0c0e;font-size:14px;line-height:1.5;overflow-x:clip}
.bhub .nh-bg{height:100%;max-height:900px;filter:brightness(.42) saturate(.7);background-position:50% 30%;translate:calc(var(--px,0)*-10px) calc(var(--py,0)*-6px);scale:1.03}
.bu-du{position:absolute;left:0;top:0;width:100%;height:min(100%,900px);pointer-events:none}.bhub[data-tab=arcade] .bu-du,.bhub[data-tab=arcade] .nh-bg{display:none}
.bhub>.nh-in{box-sizing:border-box;width:100%;max-width:1320px;padding:0 24px 84px}.bhub button,.bhub input,.bhub select{font:inherit}
.bhub h2,.bhub h3,.bhub h4,.bhub h5,.bhub p,.bhub ul,.bhub ol,.bhub dl,.bhub dd{margin:0;padding:0;list-style:none}.bhub :focus-visible{outline:2px solid #fff;outline-offset:2px}
/* top: name and tabs */
.bu-top{position:sticky;top:0;z-index:8;display:flex;margin:0 -24px 16px;padding:0 6px;background:#0b0d0f;border-bottom:1px solid var(--ln)}
.bu-tabs{position:relative;display:flex;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none}.bu-tabs::-webkit-scrollbar{display:none}
.bu-tabs button{position:relative;flex:none;min-height:56px;padding:0 20px;border:0;background:none;color:var(--mt);font:500 16px 'Oswald','Kanit',sans-serif;letter-spacing:.04em;cursor:pointer;transition:color .15s}
.bu-tabs button::after{content:'';position:absolute;left:12px;right:12px;bottom:0;height:3px;background:var(--am);transform:scaleX(0);transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.bu-tabs button:hover{color:#fff}.bu-tabs button[aria-selected=true]{color:#fff}.bu-tabs button[aria-selected=true]::after{transform:none}.bu-tabs button:focus-visible{outline-offset:-4px}
.bu-m.go{animation:bhIn .28s cubic-bezier(.2,.8,.2,1)}@keyframes bhIn{from{opacity:0;transform:translateY(8px)}}
/* pictures */
.bu-art{position:absolute;inset:0;overflow:hidden}.bu-a{position:absolute;inset:-10px;background-size:cover;background-position:50% 40%;translate:calc(var(--px,0)*-14px) calc(var(--py,0)*-9px)}.bu-a.in{animation:bhF .85s ease both}@keyframes bhF{from{opacity:0}}
.nh .bu-a{filter:brightness(var(--g49img,1))}
/* buttons */
.bu-go{min-height:48px;padding:0 26px;border:0;border-radius:3px;background:var(--am);color:#140f06;font:700 17px 'Oswald','Kanit',sans-serif!important;letter-spacing:.03em;cursor:pointer;transition:filter .15s,transform .08s;white-space:nowrap}.bu-go:hover{filter:brightness(1.12)}.bu-go:active{transform:translateY(1px)}
.bu-b{min-height:44px;padding:0 16px;border:1px solid #ffffff38;border-radius:3px;background:#1c2025;color:#eef1f4;cursor:pointer}.bu-b:hover{border-color:var(--am)}
.bu-i{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
/* BATTLE */
.bu-bt{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px}
.bu-hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:1fr auto;align-items:end;gap:16px 24px;min-height:max(500px,min(760px,calc(100dvh - 152px)));padding:24px;overflow:hidden;border-radius:4px;background:#111}
.bu-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0a0c0ee6 0,#0a0c0e8a 42%,#0a0c0e00 72%),linear-gradient(0deg,#0a0c0ef2 0,#0a0c0ec0 26%,#0a0c0e00 58%)}.bu-hero>*:not(.bu-art){position:relative;z-index:1}
.bu-hero h2{font:700 clamp(54px,7.2vw,104px)/.92 'Oswald',sans-serif;color:#fff;margin-bottom:14px}
.bu-rt{max-width:520px;min-height:150px}.bu-rt h3{display:flex;align-items:center;gap:9px;font-size:22px;font-weight:600;color:var(--am);line-height:1.3}.bu-rt p{margin:4px 0 12px;font-size:15px;color:#e6e9ec}.bu-rt dl{display:flex;flex-wrap:wrap;gap:6px 26px}.bu-rt dt{font-size:12.5px;color:var(--mt)}.bu-rt dd{font-size:15px;font-weight:600}
.bu-hero>.bu-go{min-height:68px;padding:0 40px;font-size:25px!important;margin-bottom:4px}
.bu-rs{grid-column:1/-1;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px}
.bu-rs button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:5px;min-width:0;min-height:74px;padding:10px 3px 7px;border:0;border-radius:3px;background:#0d1013d9;color:#c5cbd1;font-size:12px;line-height:1.25;text-align:center;cursor:pointer;transition:background .15s,color .15s}.bu-rs button:hover{background:#22272d;color:#fff}.bu-rs button[aria-checked=true]{background:var(--am);color:#140f06;font-weight:600}
@media(max-width:1180px) and (min-width:760px){.bu-rs{grid-template-columns:repeat(6,minmax(0,1fr))}}
.bu-sd{display:flex;flex-direction:column;gap:10px;min-width:0}.bu-p{padding:14px 16px;border-radius:4px;background:var(--sf)}.bu-p h4{font-size:15px;font-weight:600;margin-bottom:8px}.bu-p h5{font-size:12.5px;font-weight:500;color:var(--mt);margin:10px 0 6px}.bu-p p{color:#d5dade}
.bu-me{flex:1 0 auto}.bu-mp{display:flex;gap:14px;align-items:center}.bu-mp .fp{width:76px;aspect-ratio:4/5;object-fit:cover;object-position:50% 14%;border-radius:3px;flex:none;background:#23282e}.bu-mp b{display:block;font-size:21px;line-height:1.2}.bu-mp small{display:block;font-size:13px;color:var(--mt)}
.bu-pk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.bu-pk li{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}.bu-pk b{font-weight:500;font-size:12.5px;line-height:1.3}.bu-pk.off{opacity:.45}.bu-me .bu-b{width:100%;margin-top:12px}
.bu-em{color:var(--mt)!important;font-size:13.5px}.bu-lg li{display:grid;grid-template-columns:44px 1fr;align-items:start;padding:5px 0;border-top:1px solid #ffffff14}.bu-lg li:first-child{border:0;padding-top:0}.bu-lg b{color:#7fd6a0}.bu-lg .l b{color:#ff9a8f}.bu-lg small{display:block;font-size:12.5px;color:var(--mt)}
.bu-rk span{display:flex;justify-content:space-between;align-items:baseline}.bu-rk small{color:var(--mt);font-size:13px;font-variant-numeric:tabular-nums}.bu-rk i,.fd-q>i,.fd-st i{display:block;height:6px;background:#ffffff1f;border-radius:3px;overflow:hidden}.bu-rk i{margin-top:5px}.bu-rk u,.fd-q u,.fd-st u{display:block;height:100%;background:var(--am)}.bu-tw{margin-top:10px!important}
.bu-ex{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-top:14px}.bu-sl{position:relative;overflow:hidden;display:flex;align-items:flex-end;min-height:112px;padding:16px;border:0;border-radius:4px;background:#111;color:#fff;text-align:left;cursor:pointer}.bu-sl::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0a0c0ee6,#0a0c0e33)}.bu-sl span{position:relative;z-index:1}.bu-sl b{display:block;font-size:20px;line-height:1.2}.bu-sl small{color:#d5dade;font-size:13.5px}.bu-sl:hover .bu-a{scale:1.03}.bu-sl .bu-a{transition:scale .4s}
/* TEAM and TOGETHER: a picture with its text at the bottom */
.bu-bg1{position:relative;overflow:hidden;display:flex;align-items:flex-end;min-height:max(520px,calc(100dvh - 170px));padding:28px;border-radius:4px;background:#111}.bu-bg1::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#0a0c0ef7 8%,#0a0c0ec7 42%,#0a0c0e00 78%)}
.bu-tx{position:relative;z-index:1;width:100%}.bu-tx h2{font:700 clamp(30px,3.6vw,50px)/1 'Oswald',sans-serif;color:#fff;margin-bottom:10px}.bu-tx p{font-size:15px;color:#e6e9ec;max-width:56ch}
.bu-tm{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:14px}.bu-tm .bu-bg1:first-child h2{font-size:clamp(46px,6vw,84px)}
.bu-fx{margin:12px 0!important}.bu-fx li{position:relative;padding:3px 0 3px 18px!important;color:#e6e9ec}.bu-fx li::before{content:'';position:absolute;left:0;top:12px;width:8px;height:3px;background:var(--am)}
.bu-gs{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.bu-tm .bu-bg1:first-child .bu-go{min-height:60px;padding:0 34px;font-size:21px!important}
/* CHALLENGES */
.bu-cg{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr);grid-auto-rows:minmax(calc((100dvh - 190px)/2),auto);gap:14px}
.bu-ch{position:relative;overflow:hidden;display:flex;align-items:flex-end;min-height:290px;padding:20px;border-radius:4px;background:#111}.bu-ch::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#0a0c0efa 12%,#0a0c0ecf 48%,#0a0c0e1a 84%)}.bu-ch .bu-tx h2{font-size:30px;margin-bottom:6px}.bu-ch .bu-tx p{font-size:14px}
.bu-pr{min-height:44px;display:flex;flex-wrap:wrap;align-items:center;gap:0 6px;margin:6px 0 10px;color:#d5dade}.bu-pr b{color:#fff}.bu-pr .bu-rk{width:100%;max-width:300px}
.c-daily{grid-row:span 2;padding:26px}.c-daily .bu-tx h2{font-size:clamp(34px,3.3vw,50px)}.c-daily .bu-tx p{font-size:15px}.bu-bs{position:absolute;right:0;top:0;height:66%;width:78%;object-fit:cover;object-position:50% 12%;-webkit-mask-image:linear-gradient(0deg,transparent 4%,#000 46%),linear-gradient(90deg,transparent,#000 50%);-webkit-mask-composite:source-in;mask-image:linear-gradient(0deg,transparent 4%,#000 46%),linear-gradient(90deg,transparent,#000 50%);mask-composite:intersect;filter:grayscale(.75) contrast(1.05) brightness(.78)}
.bu-bf{margin:10px 0!important}.bu-bf li{padding:2px 0!important}.bu-pp{display:inline-flex;gap:4px;margin-right:4px}.bu-pp u{width:18px;height:6px;background:#ffffff2b}.bu-pp u.on{background:var(--am)}
/* TOGETHER */
.bu-to{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:14px;align-items:start}.bu-ts{display:grid;gap:14px}.bu-to .bu-bg1 h2{font-size:clamp(40px,5vw,68px)}
.bu-ns{display:flex;align-items:center;gap:9px;margin:12px 0!important}.bu-ns i{width:10px;height:10px;border-radius:50%;background:#ff8a7d}.bu-ns.ok i{background:#6fdc98}
.bu-f{display:block;max-width:340px}.bu-f span{display:block;font-size:13px;color:var(--mt);margin-bottom:4px}.bu-to input{width:100%;min-width:0;min-height:48px;padding:0 14px;border:1px solid #ffffff42;border-radius:3px;background:#0a0c0ed9;color:#fff;font-size:16px}.bu-to input:focus{border-color:var(--am);outline:0}
.bu-2{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:18px;align-items:end}.bu-2 h3{font:600 19px 'Oswald',sans-serif;margin-bottom:4px}.bu-2 p{margin-bottom:10px}.bu-jn{display:flex;gap:8px}.bu-jn input{letter-spacing:.3em;text-transform:uppercase;font-weight:600}.bu-jn input::placeholder{letter-spacing:0;text-transform:none;font-weight:400}
.bu-rm{display:flex;flex-wrap:wrap;gap:14px 34px;align-items:center}.bu-rm small{display:block;color:var(--mt)}.bu-rm>div>b{font:700 54px/1 'Oswald',sans-serif;letter-spacing:.14em;color:var(--am)}.bu-rm dl{display:flex;gap:24px}.bu-rm dt,.bu-dl dt{color:var(--mt);font-size:13px}.bu-rm dd{font-weight:600}
.bu-dl div{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid #ffffff14}.bu-dl div:first-child{border:0;padding-top:0}.bu-dl dd{text-align:right}.bu-bs2{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.bu-ts .bu-p>.bu-b{margin-top:10px}.bu-no{background:none;border:1px dashed #ffffff33}.bu-no li{padding:4px 0!important;color:var(--mt)}.bu-no b{color:#e6e9ec;font-weight:600}
/* FIGHTERS */
.bu-fi{display:grid;grid-template-columns:minmax(0,1fr) 370px;gap:18px;align-items:start}.fi-l{min-width:0}.fi-t{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px}.fi-t p b{font-size:22px}.fi-t div{display:flex;flex-wrap:wrap;gap:8px}
.fi-f{display:grid;grid-template-columns:1fr auto;gap:8px}.fi-f input,.fi-f select{min-height:46px;padding:0 14px;border:1px solid #ffffff33;border-radius:3px;background:#0f1215;color:#fff;font-size:16px;min-width:0}
.fi-c{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding-top:8px}.fi-c::-webkit-scrollbar{display:none}.fi-c button{flex:none;min-height:40px;padding:0 14px;border:1px solid #ffffff26;border-radius:3px;background:#14171b;color:#d5dade;cursor:pointer;white-space:nowrap;font-size:13.5px}.fi-c button[aria-pressed=true]{background:#eef1f4;color:#0f1215;border-color:#eef1f4;font-weight:600}
.fi-n{margin:10px 0 8px!important;font-size:13px;color:var(--mt)}.fi-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}.fi-g>.bu-em{grid-column:1/-1}
.bu-ft{position:relative;padding:0 0 8px;border:0;border-radius:3px;overflow:hidden;background:#171b1f;color:#eef1f4;text-align:left;cursor:pointer;content-visibility:auto;contain-intrinsic-size:112px 176px}.bu-ft img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 14%;background:#23282e}.bu-ft b,.bu-ft small{display:block;padding:0 9px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bu-ft b{margin-top:6px;font-size:14.5px;line-height:1.35;font-weight:600}.bu-ft small{font-size:12px;color:var(--mt)}.bu-ft:hover{background:#242a30}.bu-ft.on{box-shadow:inset 0 0 0 2px var(--am)}.bu-ft.on::after{content:'';position:absolute;inset:0;border:2px solid var(--am);border-radius:3px;pointer-events:none}.bu-ft.lk img{filter:grayscale(1) brightness(.42)}.bu-ft.lk b{color:#b3bac2}
.bu-ft .st{position:absolute;left:7px;top:5px;font-style:normal;font-size:13px;color:#ffd166;text-shadow:0 1px 3px #000}.bu-ft .pn{position:absolute;right:7px;top:5px;font-style:normal;font-size:13px;color:var(--am);text-shadow:0 1px 3px #000}
.fi-d{position:sticky;top:72px;max-height:calc(100dvh - 140px);overflow:auto;padding:18px;border-radius:4px;background:#171b1f}.fi-x{display:none}.fi-d h5{font-size:13px;font-weight:600;color:var(--am);margin:16px 0 6px}
.fd-h{display:flex;gap:14px;align-items:flex-end}.fd-h img{width:132px;aspect-ratio:4/5;object-fit:cover;object-position:50% 12%;border-radius:3px;flex:none;background:#23282e}.fd-h.lk img{filter:grayscale(1) brightness(.5)}.fd-h h3{font-size:21px;line-height:1.25;font-weight:600}.fd-h p{color:var(--mt)}
.fd-ac{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.fd-ac .bu-go{grid-column:1/-1;font:600 16px 'Kanit',sans-serif!important;letter-spacing:0}
.fd-st{display:grid;grid-template-columns:auto 1fr 30px;gap:6px 10px;align-items:center;margin-top:14px;font-size:13px}.fd-st em{font-style:normal;text-align:right;font-variant-numeric:tabular-nums}
.fd-q{display:flex;align-items:center;gap:10px}.fd-q>i{flex:1}.fd-q small{color:var(--mt);font-size:13px;white-space:nowrap}.fd-ms i{font-style:normal;font-size:17px;color:#ffffff30}.fd-ms i.on{color:#ffd166}.fi-dd>.bu-b{margin-top:12px}
.fd-k>div{padding:8px 0;border-top:1px solid #ffffff14}.fd-k>div:first-child{border:0;padding-top:0}.fd-k dt{font-size:12.5px;color:var(--mt)}.fd-k small{display:block;font-size:13px;color:#c9cfd5}.fd-k b{font-weight:600}
.fd-fm{display:flex;flex-wrap:wrap;gap:6px}.fd-fm button{width:52px;height:62px;padding:0;border:2px solid transparent;border-radius:3px;overflow:hidden;background:#23282e;cursor:pointer}.fd-fm button.on{border-color:var(--am)}.fd-fm img{width:100%;height:100%;object-fit:cover;object-position:50% 14%}.fd-fm .lk img{filter:grayscale(1) brightness(.4)}
/* ARCADE: a dark room with two cabinets. Its own look: dots, neon, glass */
.nh.nh-mini.bhub[data-tab=arcade]{background:radial-gradient(ellipse 90% 60% at 50% 0,#2a1150 0,#12071f 55%,#08040f)}.bhub[data-tab=arcade] .bu-top{background:#0d0618;border-color:#ff4d9a55}.bhub[data-tab=arcade]::after{background:none}
.bhub[data-tab=arcade] .bu-tabs button[aria-selected=true]{color:#23d5ff}.bhub[data-tab=arcade] .bu-tabs button[aria-selected=true]::after{background:#ff4d9a}
.bu-px{display:block;height:auto;width:calc(var(--w)*var(--d,3px));max-width:100%;fill:currentColor}
.bua{position:relative;padding-top:6px}.bua::before{content:'';position:absolute;left:-24px;right:-24px;bottom:-84px;height:44%;pointer-events:none;background:repeating-linear-gradient(90deg,#ff4d9a26 0 1px,transparent 1px 64px),repeating-linear-gradient(0deg,#23d5ff1f 0 1px,transparent 1px 34px);-webkit-mask-image:linear-gradient(transparent,#000);mask-image:linear-gradient(transparent,#000);transform:perspective(420px) rotateX(38deg);transform-origin:50% 100%}
.bua-hd{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;margin:4px 0 14px;color:#ff4d9a;text-align:center}.bua-hd .bu-px{--d:min(5.4px,1.02vw);filter:drop-shadow(0 0 10px #ff4d9a99)}.bua-hd p{color:#d9cdf0;font-size:14.5px}
.bua-g{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,374px));justify-content:center;gap:34px}
.bua-c{--n:#23d5ff;display:flex;flex-direction:column;border-radius:16px 16px 6px 6px;background:#1a0f2b;border:3px solid #2f1c4d;box-shadow:0 0 0 2px #0a0512,0 0 34px -6px var(--n);overflow:hidden}.bua-brk{--n:#ffcf33}
.bua-mq{display:flex;justify-content:center;align-items:center;min-height:52px;padding:8px;color:#12071f;background:var(--n);box-shadow:inset 0 0 26px #ffffff80,0 0 22px var(--n)}.bua-mq .bu-px{--d:3.4px}
.bua-sc{position:relative;margin:14px 20px 0;padding:9px;border-radius:12px;background:#050308}.bua-sc canvas{display:block;width:100%;aspect-ratio:176/116;image-rendering:pixelated;border-radius:14px/10px;background:#08123a}.bua-sc::after{content:'';position:absolute;inset:9px;border-radius:14px/10px;pointer-events:none;background:repeating-linear-gradient(0deg,#0006 0 1px,transparent 1px 3px),radial-gradient(ellipse at 50% 45%,transparent 58%,#000a 100%),linear-gradient(155deg,#ffffff24 0,transparent 30%)}
.bua-pn{padding:12px 20px 18px}.bua-pn>p{color:#efe8ff;font-size:15px}.bua-pn dl{margin:6px 0 12px}.bua-pn dl div{display:flex;justify-content:space-between;gap:12px;padding:5px 0;border-bottom:1px dotted #ffffff33}.bua-pn dt{color:#bbaed6}.bua-pn dd{text-align:right;color:var(--n);font-weight:600}
.bua-bs{display:flex;flex-direction:column;gap:9px}.bua-bs button{display:flex;align-items:center;justify-content:center;min-height:56px;border:0;border-radius:6px;background:#ff4d9a;color:#fff;box-shadow:0 5px 0 #8e1f54;cursor:pointer;transition:transform .06s,box-shadow .06s}.bua-bs button .bu-px{--d:4px}.bua-bs button:hover{background:#ff6bac}.bua-bs button:active{transform:translateY(4px);box-shadow:0 1px 0 #8e1f54}.bua-bs .q{min-height:46px;background:#2f1c4d;box-shadow:0 4px 0 #1a0f2b;font-size:14.5px}.bua-bs .q:hover{background:#40276a}
.bhub[data-tab=arcade] .bu-m.go{animation:acOn .34s steps(5) both}@keyframes acOn{0%{opacity:0;filter:brightness(3)}40%{opacity:1;filter:brightness(1.8)}}
/* smaller screens: everything in one column, tabs scroll, the chosen fighter comes up from below */
@media(max-width:959px){.bu-bt,.bu-tm,.bu-to{grid-template-columns:minmax(0,1fr)}.bu-sd{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}.bu-hero{min-height:470px}.bu-bg1{min-height:430px}.bu-bg1.sm{min-height:370px}
 .bu-cg{grid-template-columns:1fr 1fr;grid-auto-rows:auto}.c-daily{grid-column:1/-1;grid-row:auto;min-height:380px}.bu-bs{width:52%;height:100%}
 .bu-fi{grid-template-columns:minmax(0,1fr)}.fi-d{position:fixed;left:0;right:0;bottom:0;top:auto;z-index:60;max-height:84dvh;padding:18px 18px calc(22px + env(safe-area-inset-bottom));border-radius:12px 12px 0 0;border-top:2px solid var(--am);box-shadow:0 -20px 60px #000c;transform:translateY(105%);visibility:hidden;transition:transform .26s cubic-bezier(.2,.8,.2,1),visibility 0s .26s}.fi-d.up{transform:none;visibility:visible;transition:transform .26s cubic-bezier(.2,.8,.2,1)}
 .fi-x{display:flex;align-items:center;justify-content:center;position:sticky;float:right;top:0;z-index:2;width:44px;height:44px;margin:-6px -6px 0 0;border:0;border-radius:3px;background:#2a3036;color:#fff;font-size:17px;cursor:pointer}}
@media(max-width:759px){body:has(.bhub) #a49p{top:auto!important;bottom:calc(16px + env(safe-area-inset-bottom))!important;transform:none!important}.bhub>.nh-in{padding:0 12px 92px}.bu-top{margin:0 -12px 12px;padding:0}.bu-tabs{padding:0 6px;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 14px calc(100% - 26px),transparent);mask-image:linear-gradient(90deg,transparent 0,#000 14px calc(100% - 26px),transparent)}.bu-tabs button{min-height:50px;padding:0 14px;font-size:15.5px}
 .bu-hero{grid-template-columns:minmax(0,1fr);grid-template-rows:auto;align-content:end;gap:14px;padding:200px 16px 16px}.bu-hero .bu-art{bottom:auto;height:330px}.bu-hero::after{background:linear-gradient(0deg,#0c0e11 0,#0c0e11 calc(100% - 330px),#0c0e1100 calc(100% - 90px))}.bu-hero h2{font-size:62px;margin-bottom:6px}.bu-rt{min-height:158px}.bu-rt h3{font-size:20px}.bu-hero>.bu-go{min-height:60px;font-size:22px!important}
 .bu-rs{grid-template-columns:repeat(4,minmax(0,1fr));order:3}.bu-rs button{min-height:72px}.bu-sd{grid-template-columns:1fr}
 .bu-bg1{padding:180px 16px 18px;min-height:0}.bu-bg1::after,.bu-ch::after{background:linear-gradient(0deg,#0a0c0ef7 30%,#0a0c0ea8 62%,#0a0c0e00 92%)}.bu-bg1 .bu-go{flex:1 1 130px}.bu-tm .bu-bg1:first-child h2,.bu-to .bu-bg1 h2{font-size:46px}.bu-to .bu-bg1{padding-top:120px}
 .bu-cg{grid-template-columns:1fr;gap:12px}.bu-ch{min-height:0;padding:104px 16px 16px}.c-daily{padding-top:190px}.bu-bs{width:80%;height:290px}.bu-ch .bu-go{width:100%}.bu-2{grid-template-columns:1fr;gap:20px}.bu-2 .bu-go{width:100%}.bu-jn .bu-go{width:auto;flex:none}
 .fi-t div{display:grid;grid-template-columns:repeat(3,1fr);width:100%}.fi-t .bu-b{padding:0 4px;font-size:13.5px}.fi-g{grid-template-columns:repeat(3,minmax(0,1fr))}.fi-f select{max-width:130px}
 .bua-g{grid-template-columns:minmax(0,430px);gap:22px}.bua-hd{margin:14px 0 18px}.bua-hd .bu-px{--d:3.6px}.bua-mq .bu-px{--d:3px}.bua-sc{margin:14px 14px 0}.bua-pn{padding:14px 14px 18px}}
@media(max-height:520px) and (min-width:560px){.bu-tabs button{min-height:44px}.bu-hero{min-height:0;padding:22px}.bu-hero h2{font-size:52px}.bu-bg1{min-height:0;padding-top:70px}.bu-rt{min-height:120px}}
@media(prefers-reduced-motion:reduce){.bu-m.go,.bu-a.in,.bhub[data-tab=arcade] .bu-m.go{animation:none}.fi-d,.fi-d.up,.bu-tabs button::after{transition:none}}
`;document.head.appendChild(st)})();
