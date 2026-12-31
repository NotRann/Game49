/* PCM Game · new battle + story hubs (wrap the old arena menu, keep every mode) */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){return undefined}},SET=(n,v)=>{try{(0,eval)(n+'='+JSON.stringify(v))}catch(e){}};
const GH=/github\.io|localhost|127\.0|file:/.test(location.href);
const IMG={brawl:['aad4946f127a9d9de12bf992dfa34a95','d59c5700bc6c84dd0a020dbc46cf2697'],turn:['fb9d2dc3b0972f109193986b57ef17dc','6c3a5d9207ad87e2d28d824cf8734a55'],surv:['560cb89bd57132793c667688509370b0','2f3abff00a6e926bbd2d055b41da089c'],tower:['732358dc06fc55e1cb82d4dc585118fb','0c1d388d213c2e76424357e2701ac16f'],rogue:['fbe3af6614340bce979a0db512e42998','3cd7ae63129ac89afd6a527647bbed64'],online:['13b778afabcb782d567d210104694496','bb6c46626d311d8e8f54bd20dd54e63a'],mission:['25448f9484a97eb977e928468232c1ce','059b277833552b42f6a8ee23bf72e576'],kardia:['150ba857dcd18ed3cb4298fbd2dc8364','b8ce84db72dfe9abacc33e2765627bdb'],hexe:['3ff5f8e641bf02d4e44953e667d9f7be','d7b3da902af86c95b93a750edef42091'],lt:['55b7238a78390ce147581a976beb2064','c444f3fbf24f1edc078f4030b7b9c916'],li:['9fc2b7ae0d074f1ad4b7fc67a55a67ac','1d699dc00207010853104bcf85ea0c75'],q:['99da659e2f77a4f9ba0462e2e6bf5c9e','654e6625425128557833e0976895d4cb'],bgbattle:['50ce2b9318acecf49b2f31ab6d57b5d7','2d0c39f273943f25db3aa31e758ac494'],bgstory:['25a4baf98c0ab156710502f7a6caa72a','adcfe69fccd2d72106ba46a5650fd0c7']};
/* tiles without their own art yet fall back to a themed image (CSS layers: own file on top, fallback below).
   Drop img/menu/b_<key>.jpg (+ img/menu/pc/b_<key>.jpg) and it takes over automatically. */
const FB={cmd:'quest',team:'brawl',auto:'turn',td:'tower',mini:'mission',tourn:'brawl',rush:'surv',daily:'mission',bnet:'online',local:'turn',mine:'bgbattle',ww:'rogue',beta:'tower',quest:'mission',advc:'mission',codex:'bgstory',patch:'bgbattle',smash:'brawl',tactb:'brawl',breach:'ops'};
const BP={tactb:'40% 55%',tourn:'30% 40%',rush:'70% 35%',daily:'50% 70%',bnet:'60% 50%',local:'25% 50%',mine:'75% 60%',ww:'40% 30%',beta:'80% 40%',quest:'20% 60%',advc:'55% 45%',codex:'35% 55%',patch:'65% 65%',smash:'68% 50%'};
const file=(k,pc)=>GH?`img/menu/${pc?'pc/':''}b_${k}.jpg`:(IMG[k]?'/_blob/'+IMG[k][pc?1:0]:null);
const FBG={cardtb:'turn',vsbot:'team',smash:'brawl',q6:'bgstory'};
const urls=(k,pc)=>[file(k,pc),FBG[k]&&file(FBG[k],pc),!GH&&FB[k]&&file(FB[k],pc)].filter(Boolean).map(u=>`url('${u}')`).join(',');
const bg=k=>`--im:${urls(k)};--pc:${urls(k,1)}${BP[k]?`;--bp:${BP[k]}`:''}`;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ROOT='battle',RAW=0;
/* Where the player came from. Set by the HQ launcher: 'brawl' | 'mini' | 'story' | 'battle' = that hub was opened from the main menu; 'none' = a screen or overlay was opened
   directly (Realism, Smash, patch notes…). Rule: back goes one level up, and the level above whatever was opened from the main menu is the main menu, never the battle menu. */
let FROM='',HUB='';
const curHub=()=>{const b=document.getElementById('arBody');return b&&b.querySelector('.nh')?HUB:''};
const leave=()=>{const c=G('closeArena');c?c():(document.getElementById('arena').hidden=true)};
function upFrom(){if(!FROM||FROM==='battle')return false;if(FROM==='none'||curHub()===FROM){leave();return true}({brawl:brawlHub,mini:miniHub,story:storyHub}[FROM])();return true}
const orig=window.menu;if(typeof orig!=='function')return;
{const a=document.getElementById('arena');if(a)new MutationObserver(()=>{if(a.hidden)BK=''}).observe(a,{attributes:true,attributeFilter:['hidden']})}
const body=()=>document.getElementById('arBody');
/* which hub a mode was opened from: 'bh' = Brawl. A mode that ends with menu('') then returns to Brawl and not to the page above it */let BK='';
function fire(g,id,back){BK=back||'';RAW=1;try{window.menu(g)}finally{RAW=0}const b=document.getElementById(id);if(b){b.click();SET('MENU_G',back!==undefined?back:(ROOT==='story'?'story':''));return true}return false}
/* open a mode by its button id from anywhere (quest board, reminders) without going through the retired list pages */
function goId(id){if(id==='mClassic'){window.menu('classic');return true}const MG=G('MENU_GROUPS')||{};const k=Object.keys(MG).find(x=>(MG[x].ids||[]).includes(id));if(!k)return false;return fire(k,id,k==='classic'?(window.BHUB&&BHUB.tab('arcade'),'bh'):k==='mini'?(window.MHUB?'more':'mini'):k==='story'?'story':'')}
function hubWrap(kind,inner,bgs){try{const r=G('RB');if(r)r.gone=1}catch(e){}if(FROM&&FROM!=='battle')inner=inner.replace('‹ แบทเทิล','‹ เมนูหลัก');const B=body();B.innerHTML=`<div class="nh nh-${kind}" style="${bgs||bg(kind==='battle'?'bgbattle':'bgstory')}"><i class="nh-bg"></i><div class="nh-in">${inner}</div></div>`;B.scrollTop=0;const ar=document.getElementById('arena');ar&&ar.classList.add('nh-on');return B.firstChild}
const OWNBG={prof:'local',ach:'tourn',med:'quest'};
const tile=(k,t,en,sub,extra,cls)=>`<button class="nh-t ${cls||''}" data-k="${k}" style="${bg(k==='mission'?'cmd':k==='opx'?'ops':k==='skirm'?'brawl':OWNBG[k]||k)}"><i class="nh-img"></i><span class="nh-tx"><small>${en}</small><b>${t}</b>${sub?`<span>${sub}</span>`:''}</span>${extra||''}<i class="nh-ar">›</i></button>`;
const P2H=['มีใครบางคนแอบอยู่ในแถบรูปเพื่อน · ลองแตะเขาดู','โน้ตสามแผ่นซ่อนอยู่ในแถบรูปเพื่อน · ตามหาให้ครบ','หน้ากากแขวนอยู่บนรูปเพื่อน · แตะเพื่อคืนทีละใบ','มีโน้ตจากอิทธิพัทธ์ในแถบรูป · อ่านแล้วอยู่นิ่ง ๆ ฟังเสียงเคาะ','เมนูเริ่มเรียงแถว · นับใหม่อีกครั้ง'];
function p2Launch(a){try{localStorage.setItem('p2Play','1');sessionStorage.setItem('p2Run','1')}catch(e){}try{const s=G('p2S')();if(!s.act){s.act=1;G('p2W')(s)}if(s.t)s.t=0;G('p2W')(s)}catch(e){}
 try{G('closeArena')()}catch(e){document.getElementById('arena').hidden=true}document.querySelectorAll('.nh-sheet').forEach(x=>x.hidden=true);
 try{const h=document.getElementById('g49home');h&&h.remove()}catch(e){}
 try{if(G('O'))G('O').view='single';G('applyOpts')&&G('applyOpts')()}catch(e){}window.scrollTo(0,0);
 const t=document.createElement('div');t.className='nh-p2t';t.innerHTML=`<b>👁️ he.exe · Part 2 · องก์ ${a}</b><span>${P2H[a-1]||''}</span>`;document.body.appendChild(t);setTimeout(()=>t.classList.add('out'),6000);setTimeout(()=>t.remove(),6600);
 if(a===5){setTimeout(()=>{try{G('p2Go3d')(5)}catch(e){}},800)}}
try{const f0=G('p2Fast');if(typeof f0==='function'){const nf=function(){try{if(localStorage.getItem('p2Play')==='1')return true}catch(e){}return f0.apply(this,arguments)};window.p2Fast=nf;(0,eval)('p2Fast=window.p2Fast')}}catch(e){}
/* opened from the HQ: only what has no entry of its own there. 'play' = modes, 'mine' = own characters, quests, collections; '' = everything (classic home) */
const OWN={prof:'profBtn',ach:'achBtn',med:'medBtn'};let PART='',Q1=0;const viaHQ=()=>!!(window.PCM&&PCM.launcher&&PCM.launcher.state!=='idle');
function battleHub(){BK='';/* Q1 is the game itself: opened from the story page it lists every mode, and back leads to the story page */const q1=Q1;Q1=0;if(!q1&&upFrom())return;const part=viaHQ()&&!q1?PART:'';if(part==='play'&&more())return;HUB='battle';ROOT='battle';SET('MENU_G','');const t=document.getElementById('arTitle');if(t)t.textContent=part==='mine'?'📚 ของฉัน':part?'🎲 โหมดอื่น ๆ':'⚔️ แบทเทิล';
 const sv=G('svList')?G('svList')():[],MG=G('MENU_GROUPS')||{},MN=G('MODE_NOTES')||{},mnNew=G('mnNew')||(()=>0);
 const idNew=id=>Object.keys(MN).some(k=>MN[k].id===id&&mnNew(k));
 const sub=(f,d)=>{try{return f()}catch(e){return d}};
 const tw=sub(()=>G('towerBest')(),0),ab=sub(()=>G('acBest')(),0);
 const chip=(g,id,t)=>`<span data-go="${g}|${id}">${t}</span>`;
 const calOn=(()=>{const a=sub(()=>G('advDay')(),null);if(a!==null)return !!a;const d=new Date();return d.getMonth()===11&&d.getDate()<=25})();
 const cats=Object.entries(MG).filter(([k,M])=>!M.hide&&k!=='story');
 const svB=sv.filter(([k])=>{const g=cats.find(([,M])=>(M.sv||[]).includes(k));return !g||g[0]!=='mini'});
 const sec=(ic,t,en,cnt,cls,body)=>`<section class="nh-sec"><p class="nh-h nh-sh"><span>${ic}</span><b>${t}</b><small>${en}</small></p><div class="nh-grid nh-b ${cls||''}" style="--n:${cnt}">${body}</div></section>`;
 const mineRow=[tile('mine','ตัวละครของฉัน','MY CHARACTERS','สร้างตัวเองได้ · ใช้ได้ทุกโหมด','','sm'),tile('quest','เควสต์ร่าง','QUESTS','ทุกร่างลับได้จากเควสต์ · Mastery','','sm'),calOn?tile('advc','ปฏิทินคริสต์มาส','ADVENT','เปิดวันละช่อง · 1–25 ธ.ค.','','sm'):'',tile('codex','Codex','CODEX','คู่ปรับ · ซินเนอร์จี · แผนที่ · ท่าทุกคน','','sm')].filter(Boolean);
 /* from the HQ: what used to sit only in the ☰ sheet of the character page */
 if(part==='mine')for(const [k,id,...x] of [['prof','profBtn','บัตรประจำตัว','ID CARD','โปรไฟล์และสถิติของคุณ'],['ach','achBtn','ความสำเร็จ','ACHIEVEMENTS','เหรียญที่ได้แล้วและที่เหลือ'],['med','medBtn','ทบทวนความรู้','STUDY','คลังทบทวนและแบบฝึก']])if(document.getElementById(id))mineRow.push(tile(k,...x,'','sm'));
 const w=hubWrap('battle',`
  ${svB.length&&part!=='mine'?`<p class="nh-h nh-sh"><span>▶️</span><b>เล่นต่อ</b><small>CONTINUE</small></p><div class="nh-sv">${svB.map(([k,ic,t,d])=>{const g=cats.find(([,M])=>(M.sv||[]).includes(k));return `<button class="nh-c" data-sv="${k}" data-g="${g?g[0]:'adv'}"><span>${ic}</span><b>${t}</b><small>${d}</small></button>`}).join('')}</div>`:''}
  ${part==='mine'?'':part?sec('🃏','การ์ด · กลยุทธ์','CARDS & STRATEGY',3,'nh-two',[['cardtb','Card turn base','CARD TURN BASE','Versus Bot · Online · Tower · Roguelite · Auto Battle · Local Play'],['mission','ผู้บังคับหมู่ 49','COMMANDER','แทคติกตาราง 8×8 · 12 ภารกิจ · เลื่อนยศ'],['td','Attack on Thos','TOWER DEFENSE','วางป้อมเพื่อนกันศัตรู']].map(x=>tile(...x,'','wb')).join('')):sec('⚔️','ต่อสู้','FIGHT',4,'nh-two',
   tile('brawlhub','Brawl','BRAWL','Skirmish · Team · Challenges · Arcade · Together · Fighters','<em></em>','d2')+
   tile('cardtb','Card turn base','CARD TURN BASE','Versus Bot · Online · Tower · Roguelite · Auto Battle · Local Play','','d2'))}
  ${part?'':sec('🎖️','กลยุทธ์','STRATEGY',3,'nh-two',
   tile('mission','ผู้บังคับหมู่ 49','COMMANDER','แทคติกตาราง 8×8 · 12 ภารกิจ · เลื่อนยศ','','sm d2')+
   tile('breach','REALISM: BREACH','BREACH','เคลียร์อาคารหลายชั้น · ตัวประกัน · เก็บกู้ · จับกุม · ตัดสินใจก่อนใช้กำลัง','','sm d2')+
   tile('td','Attack on Thos','TOWER DEFENSE','วางป้อมเพื่อนกันศัตรู','','sm d2'))}
  ${part?'':sec('🕹️','มินิเกม','MINI GAMES',1,'nh-one',
   tile('mini','มินิเกม','MINI GAMES','วอร์ดวน 49 · กีฬา · Simulation · เรียงแถว 49 · Candidate Cup · 49-dle · Hell Week · Dorm','','wb'))}
  ${part==='play'?'':sec('📚','ตัวละคร · เควสต์ · ข้อมูล','COLLECTION',mineRow.length,'nh-fit',mineRow.join(''))}
  ${part==='mine'?'':sec('🧪',part?'ทดลอง':'ทดลอง · อัปเดต','LABS',part?1:2,'nh-two',
   tile('beta','BETA','IN DEVELOPMENT','กำลังพัฒนา',`<span class="nh-ch">${chip('battle','mBetaDg','🗝️ ดันเจี้ยน')}${chip('battle','mBetaLw','🛡️ Lane War')}</span>`,'sm cs d2')+
   (part?'':tile('patch','Patch Notes','PATCH NOTES','อัปเดตและบันทึกการเปลี่ยนแปลง','','sm d2')))}
  `);
 w.querySelectorAll('.nh-t').forEach(b=>b.onclick=e=>{const ch=e.target.closest('[data-go]');const k=b.dataset.k;
  const map={brawl:['battle','mBrawl'],team:['battle','mTB2'],turn:['battle','mCpu'],surv:['battle','mSurv'],tower:['adv','mTower'],rogue:['adv','mRogue'],online:['battle','mNet'],auto:['adv','mAuto'],td:['adv','mTD'],tourn:['battle','mTour'],rush:['battle','mRush'],daily:['battle','mDaily'],bnet:['battle','mNetB'],local:['battle','m2p'],mine:['battle','mMine'],ww:['adv','mWL'],beta:['battle','mBetaDg'],quest:['battle','mQB'],advc:['battle','mAdv']};
  if(ch){const[g,id]=ch.dataset.go.split('|');fire(g,id,k==='mini'?'mini':undefined);return}
  if(OWN[k]){const x=document.getElementById(OWN[k]);x&&x.click();return}
  if(k==='smash'){if(window.SM)SM.open();return}
  if(k==='breach'){if(window.BXU)BXU.open();return}
  if(k==='tactb'){if(window.TB)TB.open();return}
  if(k==='brawlhub'){window.BHUB&&BHUB.tab('battle');brawlHub();return}
  if(k==='cardtb'){cardHub();return}
  if(k==='mission'){fire('adv','mCmd');return}
  if(k==='mini'){window.menu('mini');return}
  if(k==='codex'){try{G('codex')()}catch(e){}return}
  if(k==='patch'){try{G('mnAll')()}catch(e){}return}
  if(k==='advc'){try{V27.adv();return}catch(e){console.warn('advent',e)}}
  if(k==='quest'){try{V27.qb();return}catch(e){console.warn('quest',e)}}
  const m=map[k];if(m&&!fire(m[0],m[1]))window.menu(m[0])});
 w.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(b.dataset.sv){RAW=1;try{window.menu(b.dataset.g)}finally{RAW=0}const x=body().querySelector(`[data-sv="${b.dataset.sv}"]`);x&&x.click();return}window.menu(b.dataset.g)});}

/* ---------- Mini Games hub (replaces the old text list; every mode keeps its original launcher) ---------- */
const mimg=(f,pc)=>GH?`img/menu/${pc?'pc/':''}b_${f}.jpg`:'';
const mbg=f=>GH?`--im:url('${mimg(f)}');--pc:url('${mimg(f,1)}')`:'';
/* dedicated art: img/menu/b_m_<key>.jpg (one 16:9 image used on phone and desktop); until it exists the layer below shows the reused image */
const mbgx=(k,fb)=>GH?`--im:url('img/menu/b_m_${k}.jpg'),url('${mimg(fb)}');--pc:url('img/menu/b_m_${k}.jpg'),url('${mimg(fb,1)}')`:'';
const mtile=(k,t,en,sub,o)=>{o=o||{};return `<button class="nh-t nm-t ${o.cls||''}" data-k="${k}" style="${mbgx(k,o.img||k)};--bp:${o.bp||'50% 50%'};--a1:${o.a1||'#1c2230'};--a2:${o.a2||'#0b0d10'}"><i class="nh-img"></i>${o.st?'<i class="nm-st"></i>':''}<span class="nh-tx"><small>${en}</small><b>${t}${o.badge?`<u class="nm-nw">${o.badge}</u>`:''}</b>${sub?`<span>${sub}</span>`:''}</span>${o.extra||''}${o.rs||''}<i class="nh-ar">›</i></button>`};
const MINI={ww:['adv','mWL'],m3:['mini','mM3'],fb:['mini','mFB'],dle:['mini','mDle'],wr:['mini','mWR'],hell:['mini','mHell'],dorm:['mini','mDorm']};
const BRAWL={local:['battle','m2p'],skirm:['battle','mBrawl'],surv:['battle','mSurv'],daily:['battle','mDaily'],tourn:['battle','mTour'],rush:['battle','mRush'],team:['battle','mTB2']};
function brawlHub(){if(FROM==='none')return leave();BK='';HUB='brawl';ROOT='battle';SET('MENU_G','bh');const t=document.getElementById('arTitle');if(t)t.textContent='🗳️ Brawl';
 /* the hub with six tabs: js/brawlhub.js. The page below is the old one and stays for when that file is missing or fails */
 if(window.BHUB){try{return BHUB.draw({fire,wrap:hubWrap,viaHQ,body,set:SET})}catch(e){console.warn('brawl hub',e)}}
 const MN=G('MODE_NOTES')||{},mnNew=G('mnNew')||(()=>0),idNew=id=>Object.keys(MN).some(k=>MN[k].id===id&&mnNew(k));
 const sub=(f,d)=>{try{return f()}catch(e){return d}};
 const w=hubWrap('mini',`
  <div class="nm-top"><button type="button" class="nm-back" data-act="back">‹ แบทเทิล</button><p class="nm-ti">🗳️ Brawl</p><span class="nm-sp"></span></div>
  <div class="nh-grid nh-b">
   ${tile('skirm','Skirmish','SKIRMISH','ปะทะเร็ว 1v1–3v3 · เพิร์ก · สตรีค · ยึดพื้นที่ · S&D',idNew('mBrawl')?'<em></em>':'','w2')}
   ${tile('team','Team Brawl','TEAM BRAWL','แมพใหญ่ ×3.5 · ลงสนามพร้อมกัน',`<span class="nh-ch"><span data-go="battle|mTB2">👥 2v2</span><span data-go="battle|mTB3">👥 3v3</span></span>`,'cs')}
   ${tile('surv','Survival','SURVIVAL',sub(()=>G('svMenuSub')(),'อยู่รอดให้นานที่สุด'))}
   ${tile('daily','Daily Challenge','DAILY',sub(()=>G('dailyMenuSub')(),'รอดให้นานสุด vs บอสประจำวัน'))}
   ${tile('tourn','Tournament','TOURNAMENT',sub(()=>G('trMenuSub')(),'สาย 8 / 16 คน ชิงแชมป์'))}
   ${tile('rush','Boss Rush','BOSS RUSH',sub(()=>G('rushMenuSub')(),'สู้บอส 5 ตัวติดกัน'),'','w2')}
   ${viaHQ()?'':tile('opx','ปฏิบัติการ 49','OPERATIONS','Gunsmith · อุปกรณ์ · คาโม · เล่นคนเดียว 1v1–3v3','<em></em>','w2')}
   ${viaHQ()?'':tile('local','Local Play','LOCAL PLAY','2 คนเครื่องเดียว · เล่นกับเพื่อนบนเครื่องเดียวกัน','','w2')}
  </div>`,bg('bgbattle'));
 w.querySelector('[data-act=back]').onclick=()=>battleHub();
 w.querySelectorAll('.nh-t').forEach(b=>b.onclick=e=>{const ch=e.target.closest('[data-go]');if(ch){const[g,id]=ch.dataset.go.split('|');fire(g,id,'bh');return}
  const k=b.dataset.k;if(k==='opx'){try{if(window.OPHUB)OPHUB();else window.OPS&&OPS.open()}catch(err){console.warn('ops',err)}return}const m=BRAWL[k];if(m&&!fire(m[0],m[1],'bh'))window.menu('battle')})}
const CTB={vsbot:['battle','mCpu'],online:['battle','mNet'],tower:['adv','mTower'],rogue:['adv','mRogue'],auto:['adv','mAuto'],local:['battle','m2p']};
/* MORE GAMES: js/moregames.js. The card page and the mini game page below are the old ones and stay for when that file is missing or fails. cat: a category to open on; none = as it was left */
function moreHub(cat){if(FROM==='none')return leave();BK='';const own=FROM==='mini'||!viaHQ();HUB=own?'mini':'battle';ROOT='battle';SET('MENU_G','more');const t=document.getElementById('arTitle');if(t)t.textContent='🎲 More Games';
 return MHUB.draw({fire,wrap:hubWrap,kind:own?'mini':'battle',body,again:()=>{moreHub();BK='more'},hold:()=>{BK='more';SET('MENU_G','more')}},cat)}
const more=cat=>{if(!window.MHUB)return false;try{moreHub(cat);return true}catch(e){console.warn('more games',e);return false}};
function cardHub(){if(FROM==='none')return leave();if(more('cards'))return;BK='';HUB='card';ROOT='battle';SET('MENU_G','ctb');const t=document.getElementById('arTitle');if(t)t.textContent='🃏 Card turn base';
 const sub=(f,d)=>{try{return f()}catch(e){return d}};
 const tw=sub(()=>G('towerBest')(),0),ab=sub(()=>G('acBest')(),0);
 const w=hubWrap('mini',`
  <div class="nm-top"><button type="button" class="nm-back" data-act="back">‹ แบทเทิล</button><p class="nm-ti">🃏 Card turn base</p><span class="nm-sp"></span></div>
  <section class="nh-sec"><div class="nh-grid nh-b nh-adv" style="--n:6">
   ${tile('vsbot','Versus Bot','VERSUS','สู้กับคอม 1v1–3v3 · เทิร์นเบส')}
   ${tile('online','ออนไลน์','ONLINE','2 เครื่อง · การ์ด · ฟุตบอล · ใช้โค้ดห้อง')}
   ${tile('tower','Tower','TOWER','ไต่ไปเรื่อยๆ · สูงสุด '+(tw?'ชั้น '+tw:'-'))}
   ${tile('rogue','Roguelite','ROGUELITE','ผจญภัย 3 ชั้น อีเวนต์ ร้าน ไอเทม')}
   ${tile('auto','Auto Battle','AUTO BATTLE','จัดทีมแล้วให้สู้เอง · สถิติ '+(ab?'รอบ '+ab:'-'))}
   ${tile('local','Local Play','LOCAL PLAY','2 คนเครื่องเดียว')}
  </div></section>`,bg('bgbattle'));
 w.querySelector('[data-act=back]').onclick=()=>battleHub();
 w.querySelectorAll('.nh-t').forEach(b=>b.onclick=()=>{const m=CTB[b.dataset.k];if(m&&!fire(m[0],m[1],'ctb'))window.menu('battle')})}
function miniHub(cat){if(FROM==='none')return leave();if(more(cat))return;BK='';HUB='mini';ROOT='battle';SET('MENU_G','mini');const t=document.getElementById('arTitle');if(t)t.textContent='🎮 มินิเกม';
 const sv=(()=>{try{return G('svList')()}catch(e){return[]}})(),has=k=>sv.some(x=>x[0]===k);
 const rs=k=>has(k)?`<span class="nm-rs" data-sv="${k}">▶ เล่นต่อ</span>`:'';
 const w=hubWrap('mini',`
  <div class="nm-top"><button type="button" class="nm-back" data-act="back">‹ แบทเทิล</button><p class="nm-ti">🎮 มินิเกม</p><span class="nm-sp"></span></div>
  <p class="nh-h nm-h">🕹️ ARCADE</p>
  <div class="nm-g">
   ${mtile('m3','เรียงแถว 49','MATCH-3','จับคู่ 3 เม็ด · Time Attack · Boss',{img:'ww',bp:'50% 92%',badge:'ใหม่',a1:'#0e3a5f',a2:'#1a1040'})}
   ${mtile('ww','วอร์ดวน 49','MATCH-3 ROGUELITE','จับคู่ 3 · 3 ชั้น · อัปเกรดถาวร',{img:'ww',bp:'40% 30%',a1:'#2a1a4a',a2:'#0b0d10'})}
  </div>
  <p class="nm-mv">Penalty Showdown กับ Boss Assault ย้ายไปอยู่ในหน้า Brawl แท็บ ARCADE แล้ว</p>
  <p class="nh-h nm-h">⚽ กีฬา</p>
  <div class="nm-g">
   ${mtile('fb','Candidate Cup','FOOTBALL','ฟุตบอล 3v3 · 5v5 · 🌐 ออนไลน์',{img:'bgbattle',a1:'#0f5a2a',a2:'#06280f',st:1,cls:'nm-f nm-fb'})}
  </div>
  <p class="nh-h nm-h">🎮 SIMULATION</p>
  <div class="nm-g">
   ${mtile('dle','49-dle','DAILY GUESS','ทายเพื่อนประจำวัน · Classic · Zoom · โจทย์ใหม่ทุกวัน',{img:'codex',a1:'#14532d',a2:'#0b1d12'})}
   ${mtile('wr','เวรวุ่น 49','WARD RUSH','บริหารวอร์ด 6 เตียง · 10 กะ + เวรดึกไม่รู้จบ',{img:'mission',a1:'#0c4a6e',a2:'#0b1620'})}
   ${mtile('hell','Hell Week','SURVIVAL WEEK','เอาตัวรอด 1 สัปดาห์ก่อนสอบ',{img:'daily',a1:'#7c2d12',a2:'#1c0d08',rs:rs('hell')})}
   ${mtile('dorm','Dorm Manager','MANAGEMENT','บริหารหอ 12 สัปดาห์',{img:'mini',a1:'#3b2a6b',a2:'#120e22',rs:rs('dorm')})}
  </div>`,mbg('mini')||bg('bgbattle'));
 w.querySelector('[data-act=back]').onclick=()=>battleHub();
 w.querySelectorAll('.nh-t').forEach(b=>b.onclick=e=>{
  const r=e.target.closest('[data-sv]');
  if(r){RAW=1;try{window.menu('mini')}finally{RAW=0}const x=body().querySelector(`[data-sv="${r.dataset.sv}"]`);if(x){x.click();SET('MENU_G','mini')}return}
  const m=MINI[b.dataset.k];if(m)fire(m[0],m[1],'mini')})}

const SD={1:'ห้องเรียนหนึ่งห้อง นักเรียนสี่สิบเก้าคน และเกมที่ไม่มีใครขอให้เล่น',2:'ไฟล์ที่ไม่ควรเปิด และกล้องที่ยังบันทึกอยู่ตอนไม่มีใครดู',3:'อีกด้านของการ์ดใบเดียวกัน ในโลกที่ทุกคนมีป้ายติดตัว',4:'พยานคนสุดท้าย และเรื่องที่ต้องมีคนพูดซ้ำให้ยังเป็นจริง',5:'บทสุดท้ายในห้องเรียน และสิ่งที่ยังเขียนไม่เสร็จ'},P2A=['Act 1 · Borrowed Face','Act 2 · Three Notes','Act 3 · The Storage Room','Act 4 · The Knock','Act 5 · Count Again'];
/* Q6: 0 = Part I open, 1 = Part I complete with an ending, 2 = Part II complete too (same rule as q6-src/src/core/progress.js) */
const q6State=()=>{try{const d=JSON.parse(localStorage.getItem('g49_q6')||'{}'),m=(d.progress&&d.progress.missions)||{};let n=0;for(let i=1;i<=15;i++)if(m['m'+(i<10?'0':'')+i]&&m['m'+(i<10?'0':'')+i].done)n++;const p1=n===15&&['preserved_record','final_edit','dead_frequency','next_line'].includes(d.ending);return p1&&d.part2&&d.part2.done?2:p1?1:0}catch(e){return 0}};
let OLDS=0;
/* STORY: js/storyhub.js draws the page. The buttons of the old story list are kept, hidden, inside it: they open the stories as they always did */
function storyNew(old){const g=id=>old.querySelector('#'+id),keep=document.createElement('div'),lab=b=>{const s=b.querySelector('span:not(.ic)')||b,sm=s.querySelector('small');return[[...s.childNodes].filter(x=>x!==sm).map(x=>x.textContent).join('').trim(),sm?sm.textContent.trim():'']},map={kardia:'mRPG',lt:'mBetaLT',li:'mLastInk',hexe:'mHx'};
 const ids=['mRecap','mQ1','mHx','mHxS','mP2B','mRPG','mBetaLT','mLastInk'],rep=[...old.querySelectorAll('[data-hxr]')],all=[...old.querySelectorAll('.mv-g > button,.mv-g > a')],more=all.filter(b=>!ids.includes(b.id)&&!b.dataset.hxr);
 const p2=(()=>{let s={};try{s=G('p2S')()||{}}catch(e){}let o=false;try{o=!!G('p2Eligible')()}catch(e){}return{act:s.act||0,open:o}})();
 const press=e=>()=>e.click(),live=!!g('mHx');
 return SHUB.draw({wrap:hubWrap,body,desc:SD,acts:P2A,live,p2,q6c:q6State(),hx:()=>G('hxProg')().n||0,
  extra(k){if(k==='hexe'){const L=[];if(p2.open&&p2.act<=5&&g('mHx'))L.push(['Part 1 · 5 คืน','เปิดหน้าแรกของ he.exe',press(g('mHx'))]);if(g('mHxS'))L.push([...lab(g('mHxS')),press(g('mHxS'))]);rep.forEach(b=>L.push([lab(b)[0],'เล่นซ้ำ · '+lab(b)[1],press(b)]));if(g('mP2B'))L.push([...lab(g('mP2B')),press(g('mP2B'))]);return L}return[]},
  go(k,act){if(k==='q'){if(viaHQ())Q1=1;battleHub();return}if(k==='q6'){location.href='q6/index.html';return}if(k==='hexe'&&act){p2Launch(act);return}const e=g(map[k]);if(e)e.click()},
  keep(w){old.hidden=true;w.appendChild(old);if(more.length){const d=document.createElement('section');d.className='sx-mo';d.innerHTML='<h2 class="sx-h">เพิ่มเติม</h2>';keep.className='nh-more';more.forEach(b=>keep.appendChild(b));d.appendChild(keep);w.querySelector('.nh-in').appendChild(d)}}})}
function storyHub(){BK='';if(FROM==='none')FROM='story';HUB='story';ROOT='story';RAW=1;try{orig('story')}finally{RAW=0}SET('MENU_G','story');const t=document.getElementById('arTitle');if(t)t.textContent='📖 เนื้อเรื่อง';
 const B=body(),old=B.querySelector('.ar-wrap');if(!old)return;
 if(window.SHUB&&!OLDS){try{return storyNew(old)}catch(e){console.warn('story hub',e);OLDS=1;return storyHub()}}
 const heads=[...old.querySelectorAll('.mv-s')];const prog=i=>{const h=heads.find(x=>x.textContent.trim().startsWith('Q'+i));const p=h&&h.querySelector('.sq-p');return p?p.textContent:''};
 const qT=i=>{const h=heads.find(x=>x.textContent.trim().startsWith('Q'+i));if(!h)return'';const c=h.cloneNode(true);c.querySelectorAll('.sq-p').forEach(x=>x.remove());return c.textContent.replace(/^Q\d\s*·\s*/,'').trim()};
 const hx=!!document.getElementById('mHx');
 const bar=old.querySelector('.sq-bar');const keep=document.createElement('div');keep.className='nh-more';
 const keepR=document.getElementById('mRecap');
 const hxS=document.createElement('div');hxS.className='nh-hxs';const p1=document.createElement('div'),p2=document.createElement('div');p1.className=p2.className='nh-hxg';
 ['mHx','mHxS'].forEach(id=>{const e=document.getElementById(id);if(e)p1.appendChild(e)});old.querySelectorAll('[data-hxr]').forEach(e=>p2.appendChild(e));const pb=document.getElementById('mP2B');if(pb)p2.appendChild(pb);
 if(p1.children.length){hxS.insertAdjacentHTML('beforeend','<p class="nh-hxh">PART 1 · 5 คืน</p>');hxS.appendChild(p1)}{const ps=(()=>{try{return G('p2S')()}catch(e){return{}}})(),el=(()=>{try{return G('p2Eligible')()}catch(e){return false}})(),a=ps.act||0;
  const T=P2A;
  const box=document.createElement('div');box.className='nh-p2';
  box.innerHTML=!el?'<p class="nh-p2n">🔒 จบ Part 1 ก่อนเพื่อเปิด Part 2</p>':(a<=5?`<button class="ar-btn pri nh-p2go" data-act="${Math.max(1,a)}"><span class="ic">▶️</span><span>เล่นต่อ · ${T[Math.max(1,a)-1]}<small>Part 2 · องก์ ${Math.max(1,a)}/5</small></span></button>`:'')+`<div class="nh-p2l">${T.map((t,i)=>{const n=i+1,ok=a>n,cur=a===n||(!a&&n===1);return `<span class="${ok?'ok':cur?'cur':''}">${ok?'✅':cur?'▶':'🔒'} ${t}</span>`}).join('')}</div>`;
  hxS.insertAdjacentHTML('beforeend','<p class="nh-hxh">PART 2 · องก์ 1–5</p>');hxS.appendChild(box);if(p2.children.length){hxS.insertAdjacentHTML('beforeend','<p class="nh-hxh">PART 2 · เล่นซ้ำ</p>');hxS.appendChild(p2)}
  const go=box.querySelector('.nh-p2go');if(go)go.onclick=()=>p2Launch(+go.dataset.act)}
 const ids=['mRecap','mQ1','mHx','mHxS','mP2','mP2B','mRPG','mBetaLT','mLastInk'];const other=[...old.querySelectorAll('.mv-g > button')].filter(b=>!ids.includes(b.id)&&!b.dataset.hxr);other.forEach(e=>keep.appendChild(e));
 const hidden=document.createElement('div');hidden.hidden=true;['mQ1','mRPG','mBetaLT','mLastInk'].forEach(id=>{const e=document.getElementById(id);if(e)hidden.appendChild(e)});
 const DESC=SD;
 const st=(i,k,t,en,sub)=>tile(k,`<em class="nh-q">Q${i}</em> ${t}`,en,`${esc(DESC[i])}${sub?'<br>'+esc(sub):''}`,'');
 const tr=(lab,h,cls)=>`<div class="nh-tr ${cls||''}"><i class="nh-dot">${lab}</i>${h}</div>`;
 const q6c=q6State();
 const w=hubWrap('story',`<div class="nh-bar"></div>
  <div class="nh-tl">
   <p class="nh-tlh">TIMELINE</p>
   ${tr('Q1',st(1,'q','PCM Game','CLASS 49',prog(1)))}
   ${tr('Q2',hx?st(2,'hexe','he.exe','HE.EXE',prog(2)):`<div class="nh-t nh-lock" style="${bg('hexe')}"><i class="nh-img"></i><span class="nh-tx"><small>Q2</small><b>🔒 ???</b><span>ยังไม่ถึงเวลา</span></span></div>`)}
   ${tr('Q3',st(3,'kardia','Kardia','THE OTHER SIDE OF THE CARD',prog(3)))}
   ${tr('Q4',st(4,'lt','ด้ายสุดท้าย','THE LAST THREAD',prog(4)))}
   ${tr('Q5',st(5,'li','หมึกสุดท้าย','THE LAST INK',prog(5)),'nh-last')}
   <p class="nh-tlh nh-unk">UNKNOWN TIMELINE</p>
   ${tr('?',q6c===0?tile('q6','<em class="nh-q">Q6</em> THE DEAD FREQUENCY','Q6 · THE DEAD FREQUENCY','เทปม้วนเดียว กับสายที่ดังก่อนเวลา','<span class="nh-beta">BETA</span>','nh-q6'):q6c===1?tile('q6','<em class="nh-q">Q6</em> THE MORNING AFTER','PART II · TRANSMISSION RECEIVED','Part I · The Dead Frequency · archived','','nh-q6'):tile('q6','<em class="nh-q">—</em> ','NO ACTIVE TRANSMISSION','','','nh-q6'),'nh-unk')}</div>${keepR?`<button class="nh-recap" style="${bg('bgstory')}"><i class="nh-img"></i><span class="nh-tx"><small>STORY SO FAR</small><b>📖 เรื่องที่ผ่านมา</b><span>สรุป Kardia · he.exe · ด้ายสุดท้าย · หมึกสุดท้าย เท่าที่เล่นถึง</span></span><i class="nh-ar">›</i></button>`:''}${keep.children.length?'<p class="nh-h">เพิ่มเติม</p>':''}`);
 const nb=w.querySelector('.nh-bar');if(nb)nb.remove();if(keepR){hidden.appendChild(keepR);const rc=w.querySelector('.nh-recap');rc.onclick=()=>keepR.click()}w.querySelector('.nh-in').appendChild(keep);w.appendChild(hidden);
 const sh=document.createElement('div');sh.className='nh-sheet';sh.hidden=true;sh.innerHTML='<div class="nh-shb"><div class="nh-shh"><b>👁️ he.exe</b><button class="nh-shx" aria-label="ปิด">✕</button></div></div>';sh.querySelector('.nh-shb').appendChild(hxS);w.appendChild(sh);
 sh.onclick=e=>{if(e.target===sh||e.target.closest('.nh-shx'))sh.hidden=true};
 const map={q:'mQ1',hexe:'mHx',kardia:'mRPG',lt:'mBetaLT',li:'mLastInk'};
 w.querySelectorAll('.nh-t[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k==='q'){if(viaHQ()){Q1=1;battleHub();return}battleHub();return}if(k==='q6'){location.href='q6/index.html';return}if(k==='hexe'&&hxS.querySelectorAll('button').length>1){sh.hidden=false;return}const e=document.getElementById(map[k]);if(e)e.click()})}
/* ---------- inside menus (Battle / Adventure / Minigames lists): search · section chips · recents · compact rows ---------- */
const RC='nhRecent',recGet=()=>{try{return JSON.parse(localStorage.getItem(RC)||'[]')}catch(e){return[]}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#arBody .mv-c[id]');if(!b)return;
 const ic=((b.querySelector('.ic')||{}).textContent||'').trim(),sp=b.querySelector('span:not(.ic)'),n=((sp&&sp.childNodes[0]&&sp.childNodes[0].textContent)||'').trim();if(!n)return;
 try{const a=recGet().filter(x=>x.id!==b.id);a.unshift({id:b.id,ic,n});localStorage.setItem(RC,JSON.stringify(a.slice(0,6)))}catch(_){}},true);
function tuneInside(){
 const B=body(),wrap=B&&B.querySelector('.ar-wrap'),g=wrap&&wrap.querySelector('.mv-g');
 if(!g||wrap.querySelector('.nh-ib'))return;
 const items=[...g.querySelectorAll('.mv-c')];if(items.length<5)return;
 wrap.classList.add('nh-ix');
 let sec='';[...g.children].forEach(el=>{if(el.classList.contains('mv-s')){sec=el.textContent.trim();el.dataset.ns=sec}else el.dataset.ns=sec});
 const secs=[...new Set([...g.children].filter(e=>e.classList.contains('mv-s')).map(e=>e.dataset.ns))];
 const bar=document.createElement('div');bar.className='nh-ib';
 bar.innerHTML=`<input type="search" class="nh-q" placeholder="🔎 ค้นหาโหมด…" aria-label="ค้นหาโหมด" autocomplete="off">${secs.length>1&&!wrap.querySelector('.bm-tabs')?`<div class="nh-chips"><button type="button" class="on" data-s="">ทั้งหมด</button>${secs.map(x=>`<button type="button" data-s="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}`;
 const h=wrap.querySelector('.ar-h');h?h.after(bar):wrap.prepend(bar);
 const have=recGet().filter(r=>items.some(i=>i.id===r.id)).slice(0,4);
 if(have.length){const rc=document.createElement('div');rc.className='nh-rec';rc.innerHTML='<small>เล่นล่าสุด</small>'+have.map(r=>`<button type="button" data-id="${esc(r.id)}"><span>${esc(r.ic)}</span>${esc(r.n)}</button>`).join('');bar.after(rc);rc.onclick=e=>{const b=e.target.closest('button[data-id]');if(b){const t=document.getElementById(b.dataset.id);t&&t.click()}}}
 let S='',Q='';
 const apply=()=>{const q=Q.trim().toLowerCase();let any=0;const vis={};
  items.forEach(i=>{const ok=(!S||i.dataset.ns===S)&&(!q||i.textContent.toLowerCase().includes(q));i.classList.toggle('nh-hide',!ok);if(ok){any++;vis[i.dataset.ns]=1}});
  g.querySelectorAll('.mv-s').forEach(x=>x.classList.toggle('nh-hide',!vis[x.dataset.ns]));
  const rc=wrap.querySelector('.nh-rec');if(rc)rc.classList.toggle('nh-hide',!!(q||S));
  let em=wrap.querySelector('.nh-empty');if(!any){if(!em){em=document.createElement('p');em.className='nh-empty';em.textContent='ไม่พบโหมดที่ค้นหา';g.after(em)}}else if(em)em.remove()};
 bar.querySelector('.nh-q').oninput=e=>{Q=e.target.value;apply()};
 bar.querySelectorAll('.nh-chips button').forEach(b=>b.onclick=()=>{S=b.dataset.s;bar.querySelectorAll('.nh-chips button').forEach(x=>x.classList.toggle('on',x===b));apply()});
}
window.menu=function(g){const ar=document.getElementById('arena');ar&&ar.classList.remove('nh-on');
 if(RAW)return orig.apply(this,arguments);
 const MG_AL=G('MG_AL')||{};const tg=g!==undefined?(MG_AL[g]||g):G('MENU_G');
 const MN=G('MODE_NOTES');if(!tg&&MN&&MN.gen&&MN.gen.major&&G('mnNew')&&G('mnNew')('gen'))return orig.apply(this,arguments);
 if(tg==='story')return storyHub();
 if(tg==='mini'){if(FROM==='none'&&g!==undefined)FROM='mini';return miniHub(g!==undefined?'mini':undefined)}
 if(tg==='more')return miniHub();
 if(tg==='bh')return brawlHub();
 if(tg==='ctb')return cardHub();
 if(tg==='classic'){const r=orig.apply(this,arguments);const bk=document.getElementById('mBack');if(bk){bk.textContent='‹ Brawl';bk.onclick=()=>{window.BHUB&&BHUB.tab('arcade');brawlHub()}}return r}
 /* a mode opened from Brawl ends: back to the tab it came from */if(!tg&&BK==='bh')return brawlHub();if(!tg&&BK==='more')return miniHub();
 return battleHub()};
try{menu=window.menu}catch(e){}
/* exits: ‹ กลับ goes up one level; from a hub it closes */
const X=document.getElementById('arX');if(X){X.textContent='‹ กลับ';X.setAttribute('aria-label','กลับ')}
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('#arX');if(!x)return;const B=body();if(!B)return;
 if(B.querySelector('.nh-mini')){e.stopImmediatePropagation();e.preventDefault();battleHub();return}
 if(FROM==='story'&&HUB==='battle'&&B.querySelector('.nh')){e.stopImmediatePropagation();e.preventDefault();storyHub();return}
 if(B.querySelector('.nh')){window.dispatchEvent(new CustomEvent('nhclose',{detail:ROOT}));return}
 e.stopImmediatePropagation();e.preventDefault();try{SET('G',null)}catch(_){}
 if(B.querySelector('#mBack')){ROOT==='story'?storyHub():battleHub();return}
 window.menu()},true);
window.NH={get from(){return FROM},set from(v){FROM=v||'';const b=document.querySelector('#arBody .nm-back');if(b&&FROM&&FROM!=='battle')b.textContent='‹ เมนูหลัก'},curHub,/* tab: 'battle' unless another is named */brawl:tab=>{window.BHUB&&BHUB.tab(typeof tab==='string'?tab:'battle');if(FROM)FROM='brawl';document.getElementById('arena').hidden&&G('openArena')&&G('openArena')();brawlHub()},go:goId,mini:()=>{if(FROM)FROM='mini';document.getElementById('arena').hidden&&G('openArena')&&G('openArena')();miniHub('mini')},/* the whole shelf */more:()=>{if(FROM)FROM='battle';PART='play';document.getElementById('arena').hidden&&G('openArena')&&G('openArena')();miniHub('')},battle:p=>{if(FROM)FROM='battle';PART=typeof p==='string'?p:'';document.getElementById('arena').hidden&&G('openArena')&&G('openArena')();battleHub()},story:()=>{if(FROM)FROM='story';G('openArena')&&document.getElementById('arena').hidden&&G('openArena')();storyHub()}};
const s=document.createElement('style');s.textContent=`
#arena.nh-on .ar-body{padding:0}
.nh{position:relative;flex:none;align-self:stretch;width:100%;min-height:100%;color:#eef1f4;font-family:"Kanit",system-ui,sans-serif;background:#0b0d10}
.nh-bg{position:absolute;left:0;right:0;top:0;height:min(100%,max(720px,100vh));background-image:var(--im);background-position:center top;background-size:cover;filter:brightness(.38) saturate(.85);-webkit-mask-image:linear-gradient(180deg,#000 55%,transparent);mask-image:linear-gradient(180deg,#000 55%,transparent)}.nh-bg::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#0b0d1099,#0b0d1000 70%)}.nh::after{content:'';position:absolute;left:0;right:0;bottom:0;height:min(40%,420px);pointer-events:none;background:linear-gradient(180deg,#0b0d1000,#14110c 70%,#0b0d10)}.nh>.nh-in{z-index:1}
.nh-in{position:relative;padding:12px 12px 90px;max-width:1100px;margin:0 auto}
.nh-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.nh-tl{position:relative;padding-left:46px;display:flex;flex-direction:column;gap:10px}.nh-tr::before{content:"";position:absolute;left:-27px;top:34px;bottom:-14px;width:2px;background:#f2a93bb0}.nh-tr.nh-last::before,.nh-tr.nh-unk::before{display:none}
.nh-tlh{margin:0;font:700 10px 'Oswald',system-ui,sans-serif;letter-spacing:.3em;color:var(--g49a,#f2a93b);opacity:.85}.nh-tlh.nh-unk{margin-top:8px;color:#9aa7b4}
.nh-tr{position:relative}.nh-tr .nh-t{width:100%;min-height:96px;grid-column:auto}.nh-tr .nh-t:first-child{min-height:96px}
.nh-dot{position:absolute;left:-46px;top:12px;width:40px;height:22px;display:flex;align-items:center;justify-content:center;font:700 11px 'Oswald',system-ui,sans-serif;font-style:normal;letter-spacing:.08em;color:#14161d;background:var(--g49a,#f2a93b);border-radius:11px;z-index:2}
.nh-tr.nh-unk .nh-dot{background:#14161d;color:#9aa7b4;border:2px dashed #9aa7b4;width:36px;left:-44px}.nh-tr.nh-unk .nh-t{border-style:dashed;border-color:#9aa7b466}
.nh-tl .nh-t.nh-q6{grid-column:auto;min-height:96px}
.nh-t{position:relative;overflow:hidden;border:1px solid #ffffff1a;background:#15181c;color:inherit;font:inherit;text-align:left;cursor:pointer;padding:0;display:flex;align-items:flex-end;border-radius:4px;min-height:118px}
.nh-t.big,.nh-t.wide,.nh-s5 .nh-t:first-child{grid-column:1/-1;min-height:150px}.nh-s5 .nh-t.nh-q6{grid-column:1/-1;min-height:110px}.nh-beta{position:absolute;top:10px;right:10px;z-index:3;background:#ffb43a;color:#14161d;font:800 10px/1 'Oswald',system-ui,sans-serif;letter-spacing:.18em;padding:4px 8px;border-radius:3px;font-style:normal;box-shadow:0 2px 8px #0008}
.nh-img{position:absolute;inset:0;background-image:var(--im);background-position:var(--bp,50% 45%);background-size:cover;filter:saturate(.85) brightness(.8);transition:transform .5s cubic-bezier(.2,.8,.3,1)}
.nh-t::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#0b0d10f0 0%,#0b0d1066 55%,transparent 85%)}
.nh-t::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--g49a,#f2a93b);transform:scaleY(0);transition:transform .2s;z-index:2}
.nh-t:hover::before,.nh-t:focus-visible::before,.nh-t:active::before{transform:none}.nh-t:hover .nh-img{transform:scale(1.05)}.nh-t:focus-visible{outline:2px solid var(--g49a,#f2a93b);outline-offset:2px}
.nh-tx{position:relative;z-index:1;display:flex;flex-direction:column;padding:10px 12px;min-width:0}
.nh-tx small{font-family:"Oswald",sans-serif;font-size:10px;letter-spacing:.22em;color:var(--g49a,#f2a93b)}
.nh-tx b{font-size:clamp(17px,5vw,24px);line-height:1.15;font-weight:600;text-shadow:0 2px 10px #000}.nh-t.big .nh-tx b,.nh-s5 .nh-t:first-child .nh-tx b{font-size:clamp(24px,7.5vw,34px)}
.nh-tx>span{font-size:11.5px;color:#cfd5db;margin-top:2px;text-shadow:0 1px 6px #000;line-height:1.4}
.nh-q{font-style:normal;font-family:"Oswald",sans-serif;font-size:.7em;color:#0b0d10;background:var(--g49a,#f2a93b);padding:0 5px;vertical-align:middle}
.nh-ar{position:absolute;right:10px;bottom:8px;z-index:1;font-style:normal;font-size:22px;color:#ffffffa0}
.nh-t>em{position:absolute;top:10px;right:10px;z-index:2;width:11px;height:11px;border-radius:50%;background:#ef4444;box-shadow:0 0 0 3px #ef444455}
.nh-ch{position:absolute;right:36px;bottom:10px;z-index:2;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.nh-ch span{background:#0b0d10d0;border:1px solid color-mix(in srgb,var(--g49a,var(--g49a,#f2a93b)) 53%,transparent);padding:7px 10px;font-size:12.5px;min-height:34px;display:flex;align-items:center}
.nh-t.wide .nh-tx{padding-right:46%}
.nh-lock{cursor:default;opacity:.7}.nh-lock .nh-img{filter:grayscale(1) brightness(.35) blur(2px)}
.nh-h{margin:16px 2px 8px;font-size:12px;letter-spacing:.2em;color:var(--g49a,#f2a93b);font-family:"Oswald","Kanit",sans-serif}
.nh-cats,.nh-sv{display:grid;grid-template-columns:1fr;gap:6px}
.nh-c{display:grid;grid-template-columns:30px 1fr auto;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-align:left;border:1px solid #ffffff1a;background:#15181ccc;color:#eef1f4;font:inherit;padding:10px 12px;cursor:pointer;border-radius:4px;min-height:52px}
.nh-c>span{grid-row:1/3;font-size:20px;text-align:center}.nh-c b{font-size:15px;font-weight:600}.nh-c small{grid-column:2;font-size:11.5px;color:#aeb6bf;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nh-c i{grid-row:1/3;grid-column:3;font-style:normal;color:#ffffff80;font-size:20px}.nh-c em{font-style:normal;font-size:11px}
.nh-c:hover{border-color:color-mix(in srgb,var(--g49a,var(--g49a,#f2a93b)) 53%,transparent)}
.nh-row{display:flex;gap:6px;margin-top:10px}.nh-s{flex:1;border:1px solid #ffffff1a;background:#15181ccc;color:#eef1f4;font:inherit;padding:10px;cursor:pointer;border-radius:4px;min-height:44px}
.nh-bar{margin-bottom:10px}.nh-bar .sq-bar{margin:0;background:#0b0d10b0}
.nh-sheet{position:fixed;inset:0;z-index:50;background:#000a;display:flex;align-items:flex-end;justify-content:center}.nh-sheet[hidden]{display:none}.nh-shb{width:100%;max-width:560px;background:#12151b;border-top:2px solid var(--g49a,#f2a93b);border-radius:12px 12px 0 0;padding:12px 12px calc(16px + env(safe-area-inset-bottom));max-height:80vh;overflow:auto}.nh-shh{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.nh-shh b{font-size:17px}.nh-shx{width:40px;height:40px;border-radius:4px;border:1px solid #ffffff22;background:#1c2026;color:#fff;cursor:pointer}.nh-p2go{width:100%;margin:0 0 6px!important}.nh-p2l{display:flex;flex-direction:column;gap:3px;font-size:12.5px;color:#7b8590}.nh-p2l .ok{color:#86efac}.nh-p2l .cur{color:#fff;font-weight:600}.nh-p2n{color:#9aa3ad;font-size:13px;margin:0}
.nh-p2t{position:fixed;left:50%;top:calc(70px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147481000;background:#0b0d10f2;border:1px solid color-mix(in srgb,var(--g49a,var(--g49a,#f2a93b)) 53%,transparent);border-left:4px solid var(--g49a,#f2a93b);color:#e8ecef;padding:10px 14px;max-width:92vw;display:flex;flex-direction:column;gap:2px;font-family:'Kanit',sans-serif;font-size:13px;transition:opacity .5s}.nh-p2t b{color:var(--g49a,#f2a93b)}.nh-p2t.out{opacity:0}
.nh-hxg{display:grid;grid-template-columns:1fr 1fr;gap:6px}.nh-hxh{margin:10px 0 6px;font-family:'Oswald','Kanit',sans-serif;font-size:12px;letter-spacing:.2em;color:var(--g49a,#f2a93b)}.nh-hxh:first-child{margin-top:0}
.nh-recap{position:relative;overflow:hidden;width:100%;margin-top:8px;min-height:70px;display:flex;align-items:center;border:1px solid #ffffff1a;border-left:4px solid var(--g49a,#f2a93b);background:#15181c;color:inherit;font:inherit;text-align:left;cursor:pointer;padding:0;border-radius:4px}.nh-recap .nh-img{background-position:50% 60%;filter:brightness(.45) saturate(.8)}.nh-recap .nh-tx b{font-size:17px}.nh-recap .nh-tx{padding:10px 40px 10px 14px}.nh-hxs .ar-btn{margin:0;width:100%}.nh-hxs .mv-s{display:none}
.nh-more{display:grid;grid-template-columns:1fr 1fr;gap:6px}.nh-more .ar-btn{margin:0}
@media(min-width:760px){.nh-in{padding:20px 24px 60px}.nh-bg{background-image:var(--pc)}
 .nh-grid.nh-b{grid-template-columns:repeat(4,1fr)}.nh-grid.nh-s5{grid-template-columns:repeat(5,1fr)}
 .nh-t{min-height:300px}.nh-img{background-image:var(--pc);background-position:var(--bp,50% 40%)}.nh-t.big{grid-column:span 2;min-height:300px}.nh-t.wide{grid-column:auto;min-height:300px}.nh-t.wide .nh-tx{padding-right:12px;padding-bottom:84px}.nh-ch{left:12px;right:12px;bottom:12px;flex-direction:column;align-items:stretch}.nh-s5 .nh-t:first-child{grid-column:auto;min-height:380px}.nh-s5 .nh-t{min-height:380px}
 .nh-t.big .nh-img{background-image:var(--im)}
 .nh-cats{grid-template-columns:repeat(2,1fr)}.nh-sv{grid-template-columns:repeat(2,1fr)}.nh-more{grid-template-columns:repeat(4,1fr)}}
.nh-t.mg{grid-column:1/-1;flex-direction:column;align-items:stretch;justify-content:flex-end;min-height:150px}
.nh-t.mg .nh-ar{display:none}
.nh-t.mg .nh-ch{position:relative;left:auto;right:auto;bottom:auto;z-index:2;display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:0 12px 12px}
@media(min-width:760px){.nh-t.mg{grid-column:span 2;min-height:300px}.nh-t.mg .nh-img{background-image:var(--im);background-position:50% 55%}}
.nh-gh{grid-column:1/-1;margin:12px 2px 0}
.nh-sec{margin:0 0 6px}.nh-sh{display:flex;align-items:center;gap:8px;margin:20px 2px 10px}.nh-sh span{font-size:15px}.nh-sh b{font-family:"Kanit",sans-serif;font-weight:600;font-size:14px;letter-spacing:.04em;color:#eef1f4}.nh-sh small{font-family:"Oswald",sans-serif;font-size:10px;letter-spacing:.22em;color:var(--g49a,#f2a93b);opacity:.85}.nh-sh::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,color-mix(in srgb,var(--g49a,#f2a93b) 55%,transparent),transparent)}
.nh-sec .nh-grid{grid-template-columns:1fr 1fr}.nh-sec .nh-t{min-height:132px}.nh-sec .nh-t.d2,.nh-sec .nh-t.wb{grid-column:1/-1}.nh-sec .nh-fit>.nh-t:last-child:nth-child(odd),.nh-sec .nh-adv>.nh-t:last-child:nth-child(odd){grid-column:1/-1}
.nh-sec .nh-fight .nh-t.d2{min-height:170px}.nh-sec .nh-one .nh-t{min-height:170px}
@media(min-width:760px){.nh-sec .nh-grid{gap:10px}.nh-sec .nh-fight{grid-template-columns:repeat(4,1fr)}.nh-sec .nh-two{grid-template-columns:1fr 1fr}.nh-sec .nh-adv{grid-template-columns:repeat(3,1fr)}.nh-sec .nh-one{grid-template-columns:1fr}.nh-sec .nh-fit{grid-template-columns:repeat(var(--n,4),1fr)}
 .nh-sec .nh-t.d2{grid-column:span 2}.nh-sec .nh-two .nh-t.d2,.nh-sec .nh-one .nh-t.wb{grid-column:auto}.nh-sec .nh-fight .nh-t{min-height:280px}.nh-sec .nh-adv .nh-t{min-height:210px}.nh-sec .nh-one .nh-t{min-height:230px}.nh-sec .nh-two .nh-t,.nh-sec .nh-fit .nh-t{min-height:160px}.nh-sec .nh-adv>.nh-t:last-child:nth-child(odd),.nh-sec .nh-fit>.nh-t:last-child:nth-child(odd){grid-column:auto}
 .nh-sec .nh-fit .nh-t:last-child:nth-child(odd){grid-column:auto}.nh-sec .nh-t.cs .nh-ch{left:auto;right:auto;position:relative;flex-direction:row;padding:0 12px 12px}}
.nh-t.sm{min-height:104px}.nh-t.w2,.nh-t.w3{grid-column:1/-1}
.nh-t.cs{flex-direction:column;align-items:stretch;justify-content:flex-end}.nh-t.cs .nh-ar{display:none}
.nh-t.cs .nh-ch{position:relative;left:auto;right:auto;bottom:auto;z-index:2;display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 12px}.nh-t.cs .nh-ch span{flex:1 1 auto;justify-content:center}
.nh-end{margin-top:22px}
@media(min-width:760px){.nh-t.half .nh-img{background-image:var(--im);background-position:var(--bp,50% 50%)}.nh-t.sm{min-height:170px}.nh-t.w2,.nh-t.half{grid-column:span 2}.nh-t.w3{grid-column:span 3}}
.nh-ib{position:sticky;top:0;z-index:6;margin:6px -2px 8px;padding:8px 2px;background:linear-gradient(#0b0d10 75%,#0b0d1000)}
.nh-q{width:100%;box-sizing:border-box;min-height:44px;padding:0 14px;border-radius:8px;border:1px solid #ffffff22;background:#15181c;color:#eef1f4;font:inherit;font-size:15px}.nh-q:focus{outline:2px solid var(--g49a,#f2a93b);border-color:transparent}
.nh-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 0 2px;scrollbar-width:none}.nh-chips::-webkit-scrollbar{display:none}
.nh-chips button{flex:none;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid #ffffff22;background:#15181c;color:#dfe4e8;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}.nh-chips button.on{background:var(--g49a,#f2a93b);border-color:var(--g49a,#f2a93b);color:#0b0d10;font-weight:600}
.nh-rec{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 8px}.nh-rec small{width:100%;font-family:"Oswald","Kanit",sans-serif;letter-spacing:.2em;font-size:11px;color:var(--g49a,#f2a93b)}
.nh-rec button{min-height:40px;padding:0 12px;border-radius:8px;border:1px solid color-mix(in srgb,var(--g49a,var(--g49a,#f2a93b)) 40%,transparent);background:#15181c;color:#eef1f4;font:inherit;font-size:13px;cursor:pointer;display:flex;gap:6px;align-items:center}
.nh-hide{display:none!important}.nh-empty{text-align:center;color:#9aa3ad;margin:18px 0}
.nh-ix .mv-g{grid-template-columns:1fr;gap:6px}
.nh-ix .mv-c{flex-direction:row;align-items:center;gap:12px;padding:10px 12px;min-height:58px;text-align:left;border-left:3px solid transparent}
.nh-ix .mv-c:hover,.nh-ix .mv-c:focus-visible{border-left-color:var(--g49a,#f2a93b)}
.nh-ix .mv-c .ic{font-size:26px;flex:none;width:34px;text-align:center}
.nh-ix .mv-c>span:not(.ic){display:flex;flex-direction:column;min-width:0}
.nh-ix .mv-s{color:var(--g49a,#f2a93b);font-family:"Oswald","Kanit",sans-serif;letter-spacing:.06em;margin-top:14px}
.nh-ix .mv-g .mv-c:last-child:nth-child(odd){grid-column:auto}
@media(min-width:760px){.nh-ix .mv-g{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.nh-img{transition:none}}
/* mini games hub */
.nm-top{display:flex;align-items:center;gap:10px;margin:2px 0 6px}.nm-ti{flex:1;margin:0;text-align:center;font-size:clamp(22px,6vw,30px);font-weight:600;text-shadow:0 2px 14px #000}.nm-sp{width:92px}
.nm-back{min-height:44px;padding:0 14px;border-radius:8px;border:1px solid #ffffff26;background:#15181ccc;backdrop-filter:blur(6px);color:#eef1f4;font:inherit;font-size:14px;font-weight:600;cursor:pointer;white-space:nowrap}.nm-back:hover{border-color:color-mix(in srgb,var(--g49a,var(--g49a,#f2a93b)) 53%,transparent)}
.nm-h{margin:18px 2px 8px;display:flex;align-items:center;gap:10px}.nm-h::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,color-mix(in srgb,var(--g49a,var(--g49a,#f2a93b)) 40%,transparent),transparent)}
.nm-mv{margin:8px 2px 0;font-size:12.5px;color:#aeb6bf}.nm-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.nh-t.nm-t{min-height:132px;border-radius:10px;border-color:#ffffff22;background:linear-gradient(135deg,var(--a1),var(--a2));box-shadow:0 6px 22px #0007}
.nh-t.nm-t.nm-w,.nh-t.nm-t.nm-f{grid-column:1/-1;min-height:158px}
.nm-t .nh-img{filter:saturate(.95) brightness(.78);background-position:50% 50%,var(--bp)}
.nm-t::after{background:linear-gradient(0deg,#0b0d10f2 0%,#0b0d1088 48%,#0b0d1018 100%)}
.nm-t .nh-tx b{font-size:clamp(18px,5vw,24px)}
.nm-nw{font-style:normal;text-decoration:none;font-size:11px;font-weight:600;padding:1px 8px;border-radius:6px;background:#facc15;color:#422006;margin-left:8px;vertical-align:middle}
.nm-st{position:absolute;inset:0;z-index:0;background:repeating-linear-gradient(90deg,#16a34a40 0 40px,#15803d26 40px 80px);mix-blend-mode:soft-light;pointer-events:none}
.nm-fb{border-color:#22c55e!important}.nm-fb .nh-tx small{color:#4ade80}.nm-fb::before{background:#22c55e}
.nm-rs{position:absolute;top:10px;right:10px;z-index:3;min-height:32px;padding:0 11px;border-radius:6px;display:flex;align-items:center;background:var(--g49a,#f2a93b);color:#0b0d10;font-size:12.5px;font-weight:600;box-shadow:0 2px 10px #0009}
@media(min-width:760px){.nm-g{grid-template-columns:repeat(4,1fr)}
 .nh-t.nm-t{min-height:210px}.nh-t.nm-t.nm-w{grid-column:span 2;min-height:250px}.nh-t.nm-t.nm-f{grid-column:1/-1;min-height:170px}
 .nm-t .nh-img{background-image:var(--pc)}}
`;document.head.appendChild(s);
})();
