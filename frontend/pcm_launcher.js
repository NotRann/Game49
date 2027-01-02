/* PCM frontend · multi-engine launcher: registry + lifecycle + adapters over the entry points that already exist.
   The launcher owns presentation hand-off only. It never talks to an engine's simulation, never renames a save,
   and never changes the Realism parent⇄child postMessage contract (brx.js rlmLaunch keeps owning that iframe). */
(function(){'use strict';
const PCM=window.PCM,S=PCM.svc;
const REG=[];
const exists={};   /* HEAD-check cache: validates that an engine's entry file is deployed */
const head=u=>exists[u]||(exists[u]=fetch(u,{method:'HEAD',cache:'no-store'}).then(r=>({ok:r.ok,known:true,status:r.status})).catch(()=>({ok:true,known:false})));

const engines=PCM.engines={
 register(d){
  if(!d||!d.id||!d.displayName||!Array.isArray(d.actions)||!d.actions.length||d.actions.some(a=>typeof a.run!=='function'))throw new Error('engine definition incomplete: '+(d&&d.id));
  if(REG.some(e=>e.id===d.id))throw new Error('engine already registered: '+d.id);
  REG.push(Object.assign({capabilities:[],featured:[],accent:'#f2a93b',tagline:'',description:'',art:'',available:()=>({ok:true}),summary:()=>({})},d));return d.id},
 /* what PLAY shows */ list:()=>REG.filter(e=>!e.hidden),get:id=>REG.find(e=>e.id===id)};

/* ---------- lifecycle ---------- */
const L={state:'idle',cur:null,t0:0,seen:false,miss:0,timer:0,hooks:{out:()=>Promise.resolve(),back:()=>{},error:()=>{},cover:()=>{}},mo:null,gt:0};
const vis=el=>!!el&&el.isConnected&&!el.hidden&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
/* is any engine UI (or an existing overlay we hand off to) on screen? */
/* a hub that only served as the base under an overlay (Realism, Smash…) must not become a destination when that overlay closes */
const stray=()=>{try{if(!window.NH||NH.from!=='none'||!NH.curHub())return false;const a=document.getElementById('arena');if(!vis(a))return false;const t=document.elementsFromPoint(innerWidth/2,innerHeight/2).find(e=>!e.closest('.hq-cur'));return !!(t&&t.closest('#arBody .nh'))}catch(e){return false}};
const inEngine=()=>!stray()&&anyUI();
const anyUI=()=>vis(document.getElementById('arena'))||!!document.getElementById('oph')||!!document.getElementById('rlm-fr')||document.body.classList.contains('tcg-open')||
 !!document.querySelector('#smRoot,#tbRoot,#bxR,#bxPov')||!!document.getElementById('g49bp')||!!document.getElementById('g49set')||!!document.querySelector('[data-pcm-engine]');

function stopWatch(){clearInterval(L.timer);L.timer=0;if(L.mo){L.mo.disconnect();L.mo=null}clearTimeout(L.gt);L.gt=0}
function restore(kind,info){stopWatch();const was=L.cur;L.state='idle';L.cur=null;L.seen=false;L.miss=0;
 try{if(window.NH)NH.from='';const a=document.getElementById('arena');if(a&&!a.hidden)G('closeArena')()}catch(e){}
 try{kind==='error'?L.hooks.error(info,was):L.hooks.back(info,was)}catch(e){console.warn('pcm restore',e)}}
function watch(){stopWatch();L.t0=Date.now();L.seen=false;L.miss=0;
 /* instant path: the observer runs before the next paint, so the page underneath never shows between an engine closing and the HQ returning.
    `gone` covers the screen at once; 90 ms later the HQ is restored if the engine UI is really gone (not just swapping overlays). */
 const gone=()=>{if(L.state!=='active')return;if(inEngine()){L.seen=true;L.miss=0;return}if(!L.seen||L.gt)return;try{L.hooks.cover(true)}catch(e){}
  L.gt=setTimeout(()=>{L.gt=0;if(L.state!=='active')return;if(inEngine())try{L.hooks.cover(false)}catch(e){}else restore('back',{reason:'closed'})},90)};
 try{L.mo=new MutationObserver(gone);L.mo.observe(document.body,{childList:true,attributes:true,attributeFilter:['class']});const a=document.getElementById('arena');a&&L.mo.observe(a,{attributes:true,attributeFilter:['hidden','class','style']})}catch(e){}
 gone();
 L.timer=setInterval(()=>{if(L.state!=='active'){stopWatch();return}
  if(inEngine()){L.seen=true;L.miss=0;return}
  L.miss++;
  if(L.seen&&L.miss>=3)restore('back',{reason:'closed'});                                  /* engine UI went away → back to HQ */
  else if(!L.seen&&Date.now()-L.t0>4500)restore('error',{reason:'no-engine-ui',msg:'เอนจินไม่ตอบสนอง · ลองอีกครั้ง'}); /* launch call returned but nothing opened */
 },400)}

const launcher=PCM.launcher={
 hooks:L.hooks,get state(){return L.state},get current(){return L.cur},
 inEngine,
 launch(id,actionId,cfg){const e=engines.get(id);return e?launcher._go(e,actionId,cfg):Promise.resolve({ok:false,reason:'unknown-engine'})},
 /* hand-off to an existing overlay that is not an engine (season pass, settings, collection…): same lifecycle, never registered */
 /* need: how much of PCM.late has to be there first (index.html). 0 nothing, 1 Realism, Arena and Gunsmith, 2 everything */
 handoff(key,label,run,root,need){return launcher._go({need,id:'ui:'+key,displayName:label,available:()=>({ok:true}),actions:[{id:'open',run,root}]},'open')},
 async _go(e,actionId,cfg){const id=e.id;
  if(L.state!=='idle')return{ok:false,reason:'busy'};                                      /* duplicate-launch prevention */
  L.state='launching';L.cur={id,action:actionId||e.actions[0].id};
  const a9=e.actions.find(x=>x.id===L.cur.action)||e.actions[0],nd=a9.need??e.need??2;if(PCM.late&&!PCM.late.have(nd)){try{L.hooks.wait&&L.hooks.wait(e)}catch(x){}await PCM.late.want(nd)}                         /* the files of the modes are still on their way */
  let av;try{av=await e.available()}catch(x){av={ok:false,reason:String(x&&x.message||x)}}
  if(!av||!av.ok){const was=L.cur;L.state='idle';L.cur=null;L.hooks.error({reason:'unavailable',msg:av&&av.reason||'ไม่พร้อมใช้งาน'},was);return{ok:false,reason:'unavailable'}}
  const a=e.actions.find(x=>x.id===L.cur.action)||e.actions[0];
  try{S.SS('pcmLast',id);localStorage.setItem('pcmLastGo',id)}catch(x){}
  try{await L.hooks.out(e,a)}catch(x){}
  try{try{if(window.NH)NH.from=''}catch(x){}const r=a.run(cfg||{})||{};L.state='active';try{if(window.NH)NH.from=a.root||'none'}catch(x){}S.nav.go('engine:'+id);if(!r.navigates)watch();return{ok:true,navigates:!!r.navigates}}
  catch(x){console.warn('pcm launch failed',id,x);const was=L.cur;L.state='idle';L.cur=null;L.hooks.error({reason:'exception',msg:'เปิดไม่สำเร็จ: '+(x&&x.message||x)},was);return{ok:false,reason:'exception'}}},
 /* explicit return (used by 🏠 and tests); the watcher does the same thing when the engine closes itself */
 returnToHQ(){if(L.state==='idle')return false;restore('back',{reason:'manual'});return true},
 _l:L};

/* ---------- adapters ---------- */
const G=n=>{try{return (0,eval)(n)}catch(e){return undefined}};
/* 8 of the 15 missions can be played in the published build */const Q6_PLAY=8;
const q6Progress=()=>{const d=S.J('g49_q6',{}),m=(d.progress&&d.progress.missions)||{};let n=0;for(let i=1;i<=15;i++){const k='m'+(i<10?'0':'')+i;if(m[k]&&m[k].done)n++}return n};

/* the first-person arena: REALISM's Quick Match, and the button of the Operations screen */
/* everything the arena is made of. Its modules ask for one another in a row, so a slow line paid its delay more than forty times; asked for here they all travel at once.
   Checked by frontend/tests/arena_loadtime_test.py: a module that is missing here fails the test. arena_touch.js and touch_layout.js are for phones only */
const AV='arsenal/arena.js?v=186'; PCM.arenaSrc=AV; const AFILES='arena arena_last arena_kit arena_keys arena_loadout arena_perks bench_rules optic_ui aftermarket_ui gunsmith_ui armory_ui armory_lab upkeep camo_ui fic_hud mouse_in bot_kits arena_show arena_ops ww2_hud arena_load arena_feedback announcer voice/lines arena_hud arena_nav nexus_hud arena_orbit arena_rail arena_cave arena_aero arena_ascent arena_zero arena_ruin arena_tide arena_power arena_near arena_gfxlab arena_train arena_report arena_events arena_edge arena_remote arena_threat gear_sound sound.min arena_sound arena_reclab arena_lobby arena_online arena_assault arena_inspect arena_jet viewer.min'.split(' ');
let AW=null;
/* fetched and compiled, not run. Returns how many files there are and how many have come: real numbers, for the screen */
PCM.arenaWarm=()=>{if(AW)return AW;const v=AV.split('?')[1],L=AFILES.concat(matchMedia('(pointer:coarse)').matches||'ontouchstart'in window&&innerWidth<900?['arena_touch','touch_layout']:[]);AW={n:L.length,got:0,on:null};let mp=false;try{mp=document.createElement('link').relList.supports('modulepreload')}catch(e){}
  const one=()=>{AW.got++;if(AW.on)AW.on()};for(const f of L){const u=new URL('arsenal/'+f+'.js?'+v,document.baseURI).href;if(mp){const l=document.createElement('link');l.rel='modulepreload';l.href=u;l.onload=l.onerror=one;document.head.appendChild(l)}else fetch(u).then(r=>r.blob()).then(one,one)}return AW};
PCM.arenaFiles=()=>AFILES.slice();
/* who has played it before most likely wants it again: brought while the menu rests, never on a line the player wants to save */
const slowLine=()=>{const c=navigator.connection;return!!c&&(c.saveData||/2g/.test(c.effectiveType||''))};
if(!navigator.webdriver||window.ARENA_SHOW)setTimeout(()=>{let had=false;try{had=!!localStorage.getItem('pcmArena')}catch(e){}if(had&&!slowLine())(window.requestIdleCallback||setTimeout)(()=>PCM.arenaWarm(),{timeout:4000})},2500);
/* a finger or the mouse on anything that leads there */
document.addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest&&e.target.closest('button,a,[data-v],[data-id]');if(b&&/quick match|arena fps|realism/i.test(b.textContent||''))PCM.arenaWarm()},{capture:true,passive:true});
/* the figures over the running game (lab/overlay.js), for the developer: Ctrl+Shift+P. Not loaded before */
PCM.perfOverlay=async()=>{PCM._ov=PCM._ov||await import(new URL('lab/overlay.js?v=1',document.baseURI).href);return PCM._ov.toggle()};document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.shiftKey&&e.code==='KeyP'&&!e.repeat){e.preventDefault();PCM.perfOverlay()}},true);
PCM.openArena=(map,night)=>{const ph=document.createElement('div');ph.dataset.pcmEngine='arenafps-load';ph.setAttribute('role','status');ph.style.cssText='position:fixed;inset:0;z-index:2147459000;background:#0a0c0f;color:#eef1f4;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;padding:0 max(22px,4.4vw) calc(34px + env(safe-area-inset-bottom));font:400 15px/1.4 Kanit,system-ui,sans-serif';
  ph.innerHTML='<b style="font:700 clamp(30px,6vw,64px)/1 Oswald,Kanit,sans-serif">ARENA FPS</b><span></span><i style="display:block;height:3px;background:#ffffff1f"><i style="display:block;height:100%;width:0;background:#ff8a3d"></i></i>';document.body.appendChild(ph);
  const W=PCM.arenaWarm(),say=()=>{ph.children[1].textContent=W.got<W.n?`กำลังโหลดไฟล์ ${W.got} / ${W.n}`:'กำลังเปิด';ph.children[2].firstChild.style.width=W.got/W.n*100+'%'};W.on=say;say();
  import(new URL(AV,document.baseURI).href).then(m=>{PCM.arenafps=m;return m.open(map,night)}).catch(e=>{console.warn('arena fps',e);AW=null}).finally(()=>{W.on=null;ph.remove()})};

/* REALISM — launches through Operations (OPHUB), which owns loadout, rewards and the realism.html iframe contract.
   The Phaser runtime is not offered: it is non-production until the parity/real-device criteria in REALISM_PHASER_MIGRATION_REPORT.md are met. */
engines.register({id:'realism',displayName:'REALISM',tape:'BETA',accent:'#9db39c',art:'img/menu/op_tdm.jpg',
 tagline:'Tactical military combat',description:'Quick Match เป็นมุมมองบุคคลที่หนึ่ง วิ่ง สไลด์ ปีน และแต่งปืนเองได้ ส่วนโหมดมุมบนแบบเดิมอยู่ใน Legacy Mode',
 capabilities:['8 modes','tactical equipment','loadouts','night ops + NVG','dynamic lighting','destruction'],
 featured:['8 โหมด · TDM FFA GG DOM HP S&D KC LS','10 สนาม · ฝน ฝุ่น ไฟไหม้ กลางคืน + NVG','อุปกรณ์ยุทธวิธี · ชุดอาวุธ · เพิร์ก','ที่กำบังพังได้ · แสงไดนามิก'],
 entryPoint:'realism.html?v=37',
 briefing:[{k:'MODES',v:'FFA · TDM · DOM · HP · KC · S&D · GG · Parkour'},{k:'MAPS',v:'21 สนาม · 2 เส้นทางวิ่ง'},{k:'PLAYERS',v:'สูงสุด 10 ต่อ 10 กับบอท · ยังไม่มีออนไลน์'},{k:'LEGACY',v:'มุมบน · 8 โหมด · 10 สนาม · 41 สภาพสนาม'}],
 async available(){if(typeof OPHUB!=='function'||!window.OPS||!OPS.kit||!OPS.reward)return{ok:false,reason:'ระบบปฏิบัติการ 49 ยังโหลดไม่เสร็จ · รีเฟรชหน้า'};
  const h=await head('realism.html');return h.ok?{ok:true}:{ok:false,reason:'ไม่พบไฟล์ realism.html ('+h.status+')'}},
 summary:()=>{const o=S.safe(()=>OPS.state(),null);return o?{line:'Rank '+OPS.rankOf(o.xp||0).r}:{}},
 actions:[
  {id:'qm',need:1,label:'Quick Match',sub:'บุคคลที่หนึ่ง · เลือกโหมด สนาม ปืน',run:()=>PCM.openArena()},
  {id:'legacy',label:'Legacy Mode',sub:'Quick Match แบบเดิม · มุมบน',run:()=>{S.safe(()=>NH.brawl()); OPHUB('qm')}},
  {id:'archive',need:1,label:'แฟ้มปฏิบัติการ',sub:'แคมเปญ แผนที่โลก และไทม์ไลน์ของทุกภารกิจ',run:()=>{if(!window.RLMARC)throw new Error('RLMARC');RLMARC.open({play:(k,n)=>PCM.openArena(k,n)})}},
  {id:'cp',label:'Operation MERIDIAN',sub:'ภารกิจต่อเนื่อง 5 ด่าน',run:()=>{S.safe(()=>NH.brawl()); OPHUB('cp')}},
  {id:'arsenal',label:'ชุดลงสนาม',sub:'เพิร์ก · อุปกรณ์ · คาโม ของแต่ละคน',run:()=>{S.safe(()=>NH.brawl()); if(!window.OPS||!OPS.open)throw new Error('OPS'); OPS.open()}},
  {id:'breach',label:'Realism: Breach',sub:'เคลียร์อาคารหลายชั้น',run:()=>{if(!window.BXU)throw new Error('BXU');BXU.open()}}]});

/* BRAWL — in-page canvas engine, entered through the existing hub (online/lockstep untouched) */
engines.register({id:'brawl',displayName:'BRAWL',accent:'#e0944a',art:'img/menu/b_brawl.jpg',
 tagline:'Arena combat',description:'สู้กันในสนาม ตัวละครรุ่น 49 สกิล อัลติ ที่กำบังและกำแพงพังได้ สนามเปลี่ยนสภาพได้',
 capabilities:['Skirmish · Team · Survival','Daily · Tournament · Boss Rush','arcade','arena variants','destructible arenas','online'],
 featured:['Skirmish · Team · Survival · Daily','Tournament · Boss Rush · Arcade','สนามซากกำแพง พังได้ทุกอย่าง','แมพวอร์ด 6 สภาพสนาม'],
 entryPoint:'index.html (in-page)',
 briefing:[{k:'MODES',v:'Skirmish · Team · Survival · Daily · Tournament · Boss Rush'},{k:'ARENA',v:'ซากกำแพง · พังได้ทุกชิ้น'},{k:'WARD',v:'6 สภาพสนาม · Standard Ruined Structural Industrial Night Disaster'},{k:'ARCADE',v:'Penalty Showdown · Boss Assault'},{k:'ONLINE',v:'แท็บ TOGETHER · ใช้โค้ดห้อง'}],
 available:()=>window.NH&&NH.brawl?{ok:true}:{ok:false,reason:'เมนู Brawl ยังโหลดไม่เสร็จ'},
 actions:[
  {id:'hub',root:'brawl',label:'Brawl',sub:'Skirmish · Team · Challenges · Arcade · Together · Fighters',run:()=>{NH.brawl()}},
  {id:'smash',label:'Smash 49',sub:'ตีให้กระเด็นตกขอบ',run:()=>{if(!window.SM)throw new Error('SM');S.safe(()=>NH.brawl());SM.open()}},
  {id:'tact',label:'Tactical Brawl',sub:'สั่งแผน PUSH / HOLD / FLANK',run:()=>{if(!window.TB)throw new Error('TB');S.safe(()=>NH.brawl());TB.open()}}]});

/* ARENA FPS — first person, loaded on demand; offline against computer players. It has no card of its own any more (REALISM > Quick Match opens it); the entry stays so that it can be started by name */
engines.register({id:'arenafps',need:1,hidden:true,displayName:'ARENA FPS',accent:'#ff8a3d',art:'img/menu/op_ffa.jpg',
 tagline:'Fast first-person arena',description:'ยิงมุมมองบุคคลที่หนึ่ง วิ่งเร็ว สไลด์ กระโดดต่อเนื่อง ใช้ปืนและชิ้นส่วนจาก Gunsmith',
 capabilities:['first person','21 arenas','8 modes','computer players'],featured:['Free For All · Team Deathmatch','Domination · Hardpoint · Search & Destroy','Kill Confirmed · Gun Game','Parkour จับเวลา','21 สนาม'],
 entryPoint:'arsenal/arena.js',
 briefing:[{k:'MODES',v:'FFA · TDM · DOM · HP · KC · S&D · GG · Parkour'},{k:'MAPS',v:'21 สนาม · 2 เส้นทางวิ่ง'},{k:'PLAYERS',v:'สูงสุด 10 ต่อ 10 กับบอท · ยังไม่มีออนไลน์'}],
 available:()=>window.GSM&&window.OPS?{ok:true}:{ok:false,reason:'ระบบอาวุธยังโหลดไม่เสร็จ'},
 actions:[{id:'play',label:'ลงสนาม',sub:'เลือกโหมด · สนาม · ปืน',run:()=>PCM.openArena()}]});

/* CAMPAIGN — Story hub (in-page) and Q6 (separate page, full navigation; progress stays in its own save) */
engines.register({id:'campaign',displayName:'STORY · CAMPAIGN',accent:'#cdb98a',art:'img/menu/story.jpg',
 tagline:'Single-player narrative',description:'เนื้อเรื่องของรุ่น 49 เล่นต่อจากเซฟเดิม ทุกบทและทุกฉากจบอยู่ครบ',
 capabilities:['story hub','Q1–Q5','Q6'],
 featured:['Kardia · ด้ายสุดท้าย · หมึกสุดท้าย','เล่นต่อจากเซฟเดิม','Q6 (BETA) · เซฟแยกของตัวเอง'],
 entryPoint:'index.html (story hub) · q6/index.html',
 briefing:[{k:'STORY',v:'Kardia · ด้ายสุดท้าย · หมึกสุดท้าย'},{k:'SAVE',v:'เล่นต่อจากเซฟเดิม'},{k:'Q6',live:()=>`ผ่าน ${q6Progress()} · เล่นได้ ${Q6_PLAY} จาก 15 ภารกิจ · BETA`}],
 available:()=>window.NH&&NH.story?{ok:true}:{ok:false,reason:'เมนูเนื้อเรื่องยังโหลดไม่เสร็จ'},
 summary:()=>{const n=q6Progress();return{line:n?`Q6 · ผ่าน ${n} ภารกิจ`:''}},
 actions:[
  {id:'story',root:'story',label:'Story',sub:'เล่นต่อ · เส้นเวลา · เรื่องที่ผ่านมา',run:()=>{NH.story()}},
  {id:'q6',navigates:true,label:'Q6',sub:'BETA · เซฟแยก',live:()=>{const n=q6Progress();return n?`ผ่าน ${n} ภารกิจ · เล่นต่อ`:'BETA · เริ่มใหม่'},
   run:()=>{location.href='q6/index.html';return{navigates:true}}}]});

/* MORE — everything else that is played: card battles, strategy, the BETA modes and the mini games. The old "all modes" page repeated Brawl, Smash, Breach and the patch notes; from here it lists only what has no entry of its own */
engines.register({id:'more',displayName:'MORE GAMES',accent:'#e9dcbf',art:'img/menu/b_mini.jpg',
 tagline:'Cards · strategy · mini games',description:'การ์ดเทิร์นเบส เกมวางแผน มินิเกม และเกมที่กำลังทดลอง รวม 18 เกม',
 capabilities:['card battles','online','strategy','mini games'],featured:['การ์ดเทิร์นเบส · ออนไลน์','Tower · Roguelite · Auto Battle','ผู้บังคับหมู่ 49 · Attack on Thos','มินิเกม 7 เกม'],
 entryPoint:'index.html (in-page)',
 briefing:[{k:'CARDS',v:'Versus Bot · Online · Tower · Roguelite · Auto Battle'},{k:'STRATEGY',v:'ผู้บังคับหมู่ 49 · Attack on Thos'},{k:'MINI',v:'เรียงแถว 49 · Candidate Cup · 49-dle · Hell Week · Dorm'},{k:'BETA',v:'ดันเจี้ยน · Lane War'}],
 available:()=>window.NH&&NH.battle?{ok:true}:{ok:false,reason:'เมนู More Games ยังโหลดไม่เสร็จ'},
 actions:[
  {id:'modes',root:'battle',label:'More Games',sub:'การ์ด · กลยุทธ์ · มินิเกม · BETA',run:()=>{NH.more?NH.more():NH.battle('play')}},
  {id:'mini',root:'mini',label:'มินิเกม',sub:'จับคู่ 3 · กีฬา · Simulation',run:()=>{NH.mini()}}]});
})();
