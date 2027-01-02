/* PCM frontend · HQ — cinematic intro + headquarters main menu + PLAY selector.
   Replaces the look of home.js (the classic screen stays available: ?home=classic, or localStorage pcmHome='classic').
   Owns presentation and navigation only. Gameplay, saves and engine messaging stay in their own modules.
   Background: the title.js still-life (G49TITLE) as long as nothing is chosen; over it one picture for every section (img/hub), faded in while its button is under the mouse, focused or opened. */
(function(){'use strict';
const PCM=window.PCM,S=PCM&&PCM.svc;if(!S||!PCM.launcher)return;
const q=new URLSearchParams(location.search);
if(q.has('nohome')||q.get('home')==='classic'||S.LS('pcmHome')==='classic'||!window.G49HOME)return;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Date(Date.now()+7*36e5).toISOString().slice(0,10);
const G=n=>{try{return (0,eval)(n)}catch(e){return undefined}};
/* the legacy brief gate: home.js clicked #start before handing off to any feature; keep that behaviour */
const ensureStarted=()=>{try{const b=document.getElementById('start');if(b&&!document.body.classList.contains('started'))b.click()}catch(e){}};

/* the Arsenal (3D viewer included) is imported on first use only. A placeholder keeps the launcher informed while the module downloads. */
function openArsenal(){const ph=document.createElement('div');ph.dataset.pcmEngine='arsenal-load';ph.style.cssText='position:fixed;inset:0;z-index:2147468990;background:#0a0c0f';document.body.appendChild(ph);
 import(new URL('arsenal/arsenal.js?v=180',document.baseURI).href).then(m=>{PCM.arsenal=m;return m.open()}).catch(e=>{console.warn('arsenal',e);setTimeout(()=>toast('เปิดคลังอาวุธไม่สำเร็จ · ตรวจการเชื่อมต่อแล้วลองอีกครั้ง'),700)}).finally(()=>ph.remove());
 const wait=()=>{if(document.getElementById('pcmArs'))ph.remove();else if(ph.isConnected)requestAnimationFrame(wait)};wait()}
/* the firing range, straight from the main menu */
function openRange(){const ph=document.createElement('div');ph.dataset.pcmEngine='range-load';ph.style.cssText='position:fixed;inset:0;z-index:2147459990;background:#0a0c0f';document.body.appendChild(ph);const u=new URL('arsenal/proving.js?v=180',document.baseURI).href;
 import(u).catch(()=>import(u+'&r='+Date.now())).then(m=>{PCM.range=m;return m.open()}).catch(e=>{console.warn('range',e);setTimeout(()=>toast('เปิดสนามยิงไม่สำเร็จ · ตรวจการเชื่อมต่อแล้วลองอีกครั้ง'),700)}).finally(()=>ph.remove())}
/* CAREER: who he is and what he has done. Loaded when it is first asked for, lies over the main menu */
function openCareer(){if(late(1))return after(openCareer,1);const go9=G('profLoad');if(!window.PROF&&go9)return go9(openCareer);pushAway();PCM.openArsenal=openArsenal;import(new URL('frontend/pcm_career.js?v=1',document.baseURI).href).then(m=>{PCM.career=Object.assign({},m,{onclose:()=>{drawProf();drawNav();/* its step in the history goes with it, unless it was that step that closed it */if(!crBack&&history.state&&history.state.away){rewinding=true;try{history.back()}catch(e){}setTimeout(()=>{rewinding=false},700)}}});return m.open()}).catch(e=>{console.warn('career',e);toast('เปิด Career ไม่สำเร็จ · ตรวจการเชื่อมต่อแล้วลองอีกครั้ง')})}
/* ---- sections: every entry has a real destination (checked at run time; hidden when its module is missing) ---- */
const SECS=[
 {k:'play',n:'PLAY',th:'เลือกประสบการณ์',d:'Realism · Brawl · Campaign · การ์ด · มินิเกม — ทุกอย่างที่เล่นได้อยู่ที่นี่',ok:()=>PCM.engines.list().length>0,run:()=>openPlay()},
 {k:'operators',n:'DOSSIER',th:'คลังข่าวกรอง',d:'แฟ้มเพื่อนรุ่น 49 · SYN-RIV · หน่วย · เหตุการณ์ · เอกสาร · หลักฐาน',ok:()=>true,run:()=>{const go=()=>{ensureStarted();pushAway();hide(true)};if(!PCM.late||PCM.late.read)return go();curtainOn('กำลังโหลด');PCM.late.texts().then(()=>{curtainOff();if(R)go()})}},
 {k:'arsenal',n:'ARSENAL',th:'คลังอาวุธ',d:'ดูอาวุธทุกชิ้นแบบ 3D หมุนได้รอบตัว · ค่าพลัง · จัดชุดอาวุธ',ok:()=>!!(window.OPX_DATA&&OPX_DATA.WP),run:()=>PCM.launcher.handoff('arsenal','ARSENAL',()=>openArsenal(),'',1)},
 {k:'progress',n:'PROGRESSION',th:'พาส · ภารกิจ',d:'เส้นทางรางวัลของซีซัน · ภารกิจรายวันและรายสัปดาห์ · เป้าหมายพิเศษ',ok:()=>!!(window.TCG&&TCG.pass),run:()=>PCM.launcher.handoff('pass','PASS',()=>TCG.pass(),'',0)},
 {k:'settings',n:'SETTINGS',th:'ตั้งค่า',d:'เสียง · ประสิทธิภาพ · การควบคุม · เซฟ · แพตช์โน้ต',ok:()=>!!(window.G49S&&G49S.open),run:()=>PCM.launcher.handoff('settings','SETTINGS',()=>G49S.open())}];
/* secondary (restrained): features that existed on the old home and the ☰ sheet — kept reachable, not promoted */
const SEC2=[
 {k:'career',n:'Career',ok:()=>typeof G('profLoad')==='function',run:()=>openCareer()},
 {k:'range',n:'สนามยิงปืน',ok:()=>!!(window.GSM&&window.OPS&&window.OPX_DATA),run:()=>PCM.launcher.handoff('range','RANGE',()=>openRange(),'',1)},
 {k:'cards',n:'การ์ดสะสม 49',ok:()=>!!(window.TCG&&TCG.open),run:()=>PCM.launcher.handoff('tcg','CARDS',()=>TCG.open('hub'))},
 {k:'mine',n:'ของฉัน · เควสต์',ok:()=>!!(window.NH&&NH.battle),run:()=>PCM.launcher.handoff('mine','MINE',()=>NH.battle('mine'),'battle')},
 {k:'notes',n:'แพตช์โน้ต',ok:()=>!!(window.NH&&typeof G('mnAll')==='function'),run:()=>PCM.launcher.handoff('notes','NOTES',()=>{NH.battle('mine');G('mnAll')()})}];

/* ---- routes: every main-menu section has an address (?hq=play|operators|arsenal|progress|settings; the older campaign and challenges still work and lead to PLAY on the Campaign card and to PROGRESSION — a query param, because the game's own core.js owns location.hash for its #ng/#jo category switch).
   Menu highlight and the PLAY view are addressable and Back closes PLAY; overlays owned by other modules (settings, season pass…) are not
   re-opened from a bare URL — only the section is selected, so a shared link never launches an engine by itself. ---- */
const routeOf=()=>{let k=new URLSearchParams(location.search).get('hq')||'';if(k==='challenges')k='progress';return /^[a-z]+$/.test(k)?k:''};
const depth=()=>(history.state&&history.state.pcm&&history.state.d)||0;
function setRoute(k,push){try{const u=new URL(location.href);if(u.searchParams.get('hq')===k&&!push)return;u.searchParams.set('hq',k);history[push?'pushState':'replaceState']({pcm:1,play:push?1:0,d:push?depth()+1:depth()},'',u.pathname+u.search+u.hash)}catch(e){}}
function applyRoute(){const k=routeOf();if(!R||!k)return false;const L=secs(),i=L.findIndex(x=>x.k===(k==='campaign'?'play':k));if(i<0)return false;
 if(k==='play'||k==='campaign'){if(view!=='play')openPlay(k==='campaign'?'campaign':undefined,true);else if(k==='campaign'){const c=R.querySelector('.pc[data-e="campaign"]');c&&c.dispatchEvent(new Event('focusin'))}}
 else{if(view==='play')closePlay(true);pick(i,true)}return true}
/* ---- browser / phone back ----
   Opening anything from HQ adds one history step ("away"). Back then closes one level of whatever is open, exactly like its own ‹ / ✕ button,
   and lands on the main menu — never outside the site and never on the page underneath. A running match is not killed by a stray back swipe. */
function pushAway(){try{history.pushState({pcm:1,away:1,d:depth()+1},'')}catch(e){}}
let rewinding=false,crBack=false;
function rewind(){const n=depth();if(n>0){rewinding=true;try{history.go(-n)}catch(e){}setTimeout(()=>{rewinding=false},700)}}
const shown=e=>!!e&&e.getClientRects().length>0;
function inMatch(){if(document.getElementById('rlm-fr'))return true;const b=G('BR'),f=G('FB');return !!(b&&!b.over&&!b.dead&&document.querySelector('#arena:not([hidden]) canvas'))||!!(f&&!f.over&&document.querySelector('#arena:not([hidden]) canvas'))}
function stepBack(){if(PCM.range&&document.getElementById('pcmPG'))return PCM.range.back();if(window.RLMARC&&RLMARC.isOpen)return RLMARC.close();if(PCM.arenafps&&document.getElementById('pcmAF')&&!document.getElementById('pcmArs')&&PCM.arenafps.back())return true;for(const q of ['.hx .hx-q','#cm #cmX','#wr #wrX','#dl #dlX','#pf #pfX','#pcmCR .bk','.nh-sheet:not([hidden]) .nh-shx','.v27m header [data-x]','#pfX','#mdX','#pcmArs .ars-bk','#g49set .gs-bk','#g49bp .bp-bk','#tcg .tg-x','.tcg .tg-x','#smRoot .sm-hd [data-act=back]','#smRoot .sm-hd .sm-x','#tbRoot .bk','#bxR:not(:has(#bxT)) .bk','#oph .o-bk','.csel .xb-bk','#arX']){const e=[...document.querySelectorAll(q)].find(shown);if(e&&q==='#arX'&&shown(document.getElementById('kd')))return false; /* Kardia lies over the hub and has its own way out */if(e){e.click();return true}}return false}
window.addEventListener('popstate',()=>{
 if(!rewinding&&PCM.career&&PCM.career.isOpen&&PCM.career.isOpen()){crBack=true;PCM.career.close();crBack=false;return}
 if(rewinding){rewinding=false;if(R&&view==='menu'){const L=secs();L[sel]&&setRoute(L[sel].k)}return}
 if(!R){if(PCM.launcher.state==='idle'){show({quick:true});return}      /* character app → main menu */
  if(!inMatch())stepBack();if(PCM.launcher.inEngine())pushAway();return}
 if(R.querySelector('.hq-int:not(.out)'))return;const wantPlay=!!(history.state&&history.state.play);
 if(wantPlay){applyRoute();return}
 if(view==='play')closePlay(true);const k=routeOf(),L=secs(),i=L.findIndex(x=>x.k===k);if(i>=0)pick(i,true)});
/* page restored from the back/forward cache (e.g. back from Q6): scripts resume with HQ hidden, so bring it back */
window.addEventListener('pageshow',e=>{if(e.persisted){PCM.launcher.returnToHQ();if(!R)show({quick:true})}});
/* ---- DOM ---- */
let R=null,stage=null,sel=0,view='menu',playFocus=null,introT=[],kd=null,busy=false,curtain=null;
const reduced=()=>S.gfx.reduced();
/* the game modes come a moment after the menu (index.html, PCM.late). What belongs to them is in the menu from the start and waits for them when it is pressed */const late=(n=2)=>!!(PCM.late&&!PCM.late.have(n)),after=(f,n=2)=>{if(!late(n))return f();curtainOn('กำลังโหลด');PCM.late.want(n).then(()=>{curtainOff();f()})};
const secs=()=>SECS.filter(s=>{try{return s.ok()||late(1)&&s.k==='arsenal'}catch(e){return false}});

function css(){if(document.getElementById('pcmHqCss'))return;const s=document.createElement('style');s.id='pcmHqCss';s.textContent=`
/* the page under the menu is not worked out and fetches no pictures */body:has(>#pcmHQ) #app{content-visibility:hidden}
#pcmHQ{--ac:#f2a93b;--ink:#eef1f4;--mut:#aab2ba;--line:#ffffff1f;position:fixed;inset:0;z-index:2147470000;background:#07080c;color:var(--ink);font-family:"Kanit",system-ui,sans-serif;overflow:hidden;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
#pcmHQ *{box-sizing:border-box}:where(#pcmHQ) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0;text-align:left}
#pcmHQ #hmIntro.pcm-stage{position:absolute;inset:0;z-index:0;cursor:default;transform:none;background:#070605 center/cover no-repeat;opacity:0;transition:opacity .9s ease}#pcmHQ.on #hmIntro.pcm-stage{opacity:1}#pcmHQ.quick #hmIntro.pcm-stage{transition-duration:.5s}
#pcmHQ .tt-ui{display:none!important}
.hq-bg{position:absolute;inset:0;z-index:0;overflow:hidden;opacity:0;transition:opacity .9s ease;pointer-events:none}#pcmHQ.on .hq-bg{opacity:1}#pcmHQ.quick .hq-bg{transition-duration:.5s}
.hq-b{position:absolute;inset:0;opacity:0;transition:opacity .75s ease}.hq-b.on{opacity:1}.hq-b i{position:absolute;inset:-14px;background:center/cover no-repeat;background-position:var(--bp,64%) 50%;transform:translate3d(var(--px,0),var(--py,0),0) scale(1.02);transition:transform .5s cubic-bezier(.2,.7,.3,1);will-change:transform}
.hq-b.on i{animation:hqDrift 34s ease-in-out infinite alternate}@keyframes hqDrift{from{scale:1}to{scale:1.045}}.hq-bg.par .hq-b.on i{animation:none}/* the camera screen showed the old desk: with a real picture behind it, it only covers it */#pcmHQ.pics .hq-mon{display:none}
#pcmHQ .hq-shade{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,#07080cf5 0%,#07080cd0 30%,#07080c55 55%,transparent 75%),linear-gradient(0deg,#07080ccc 0%,transparent 28%),linear-gradient(180deg,#07080c99 0%,transparent 22%)}
/* the season-XP toast (#bpXP) is above HQ in z-order; it is informational, so it must never swallow taps meant for HQ */
body:has(#pcmHQ) #bpXP{pointer-events:none!important}
/* the document underneath is wider than a phone screen; while the HQ covers it, it must not widen the viewport */
/* the ☰ sheet of the character page: cards and battle have their entry in the main menu (the buttons stay, other modules press them) */
#tcgBtn,#battleBtn{display:none!important}
html:has(#pcmHQ),html:has(#pcmHQ) body{overflow:hidden!important;max-width:100vw}
/* top bar */
.hq-top{z-index:2;position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:calc(18px + env(safe-area-inset-top)) max(24px,4vw) 0;gap:16px;pointer-events:none}.hq-top>*{pointer-events:auto}
.hq-brand{font-family:"Oswald","Kanit",sans-serif;font-weight:700;font-size:clamp(20px,3.2vw,30px);letter-spacing:.04em;display:flex;align-items:stretch;gap:.14em;line-height:1}.hq-brand em{font-style:normal;background:var(--ac);color:#120d06;padding:0 .12em}
.hq-brand small{display:block;font:500 10px "Kanit";letter-spacing:.5em;color:var(--mut);margin-top:6px}
.hq-prof{display:flex;align-items:center;gap:12px;font-size:12.5px;color:#d6dbe0;background:#07080c99;border:1px solid var(--line);padding:7px 12px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);min-width:0}
.hq-prof:hover,.hq-prof:focus-visible{border-color:var(--ac)!important;outline:0}#pcmHQ button.hq-prof{background:#07080c99;border:1px solid var(--line);padding:7px 12px;min-height:44px;color:#d6dbe0;font-size:12.5px}.hq-prof b{font-weight:600;max-width:11em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hq-prof .bar{display:block;width:84px;height:3px;background:#ffffff26;margin-top:5px}.hq-prof .bar i{display:block;height:100%;background:var(--ac)}
.hq-acc[hidden]{display:none!important}#pcmHQ #hqSoc em{font-style:normal;min-width:19px;padding:0 5px;background:var(--ac);color:#191104;font-weight:600;text-align:center}#pcmHQ #hqSoc .py{color:var(--ac)}#pcmHQ #hqSoc>*{flex:none}#pcmHQ #hqLang{flex:none;text-align:center}@media(max-width:560px){#pcmHQ .hq-top>div:last-child{gap:6px!important;max-width:100%}#pcmHQ #hqAcc{min-width:44px;justify-content:center;padding:7px 10px}#pcmHQ #hqAcc span,#pcmHQ #hqSoc .py{display:none}#pcmHQ #hqSoc{gap:7px;padding:7px 10px;flex:none}#pcmHQ #hqProf{flex:0 1 auto;padding:6px 9px;gap:8px;overflow:hidden}#pcmHQ .hq-top:has(#hqSoc:not([hidden])) #hqProf>div:nth-of-type(n+2){display:none}}#pcmHQ .hq-acc .ad{width:8px;height:8px;border-radius:50%;background:#8a949d;flex:none}#pcmHQ .hq-acc .ad.k{background:#69c27a}#pcmHQ .hq-acc .ad.w{background:var(--ac)}#pcmHQ .hq-acc .ad.x{background:#e2604f}
.hq-prof .dot{width:8px;height:8px;border-radius:50%;background:var(--ac);box-shadow:0 0 0 3px #f2a93b44;flex:none}
/* nav */
.hq-nav{z-index:2;position:absolute;left:max(24px,4.5vw);top:50%;transform:translateY(-46%);display:flex;flex-direction:column;gap:clamp(2px,.8vh,8px);width:min(440px,44vw)}
.hq-n{position:relative;display:flex;align-items:baseline;gap:14px;padding:clamp(4px,1vh,10px) 14px;min-height:44px;opacity:.62;transition:opacity .2s,transform .25s cubic-bezier(.2,.8,.3,1)}
.hq-n::before{content:'';position:absolute;left:0;top:14%;bottom:14%;width:3px;background:var(--ac);transform:scaleY(0);transition:transform .22s}
.hq-n i{font:500 11px "Oswald";letter-spacing:.18em;color:var(--mut);font-style:normal;width:2em;flex:none}
.hq-n b{font-family:"Oswald","Kanit",sans-serif;font-weight:600;font-size:clamp(20px,4.9vh,38px);letter-spacing:.07em;line-height:1.05}.hq-n span{font-size:12px;color:var(--mut);margin-left:auto;white-space:nowrap}
.hq-n.on{opacity:1;transform:translateX(8px)}.hq-n.on::before{transform:none}.hq-n.on i{color:var(--ac)}
.hq-n:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
.hq-sec2{display:flex;gap:18px;margin:clamp(6px,1.6vh,16px) 0 0 14px;flex-wrap:wrap}.hq-sec2 button{font-size:12.5px;color:var(--mut);letter-spacing:.04em;padding:8px 2px;min-height:36px;border-bottom:1px solid transparent}.hq-sec2 button:hover,.hq-sec2 button:focus-visible{color:var(--ink);border-color:var(--ac);outline:0}
.hq-sec2 em{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--ac);margin-left:6px;vertical-align:middle}
/* context */
.hq-ctx{z-index:2;position:absolute;right:max(24px,4.5vw);bottom:calc(46px + env(safe-area-inset-bottom));width:min(400px,32vw);padding:18px 20px;background:#07080ccc;border:1px solid var(--line);border-left:3px solid var(--ac);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:hqUp .3s both}
@keyframes hqUp{from{opacity:0;transform:translateY(8px)}}
.hq-ctx small{font:600 10.5px "Oswald";letter-spacing:.26em;color:var(--ac)}.hq-ctx h3{margin:4px 0 6px;font:600 24px "Oswald","Kanit";letter-spacing:.06em}.hq-ctx p{margin:0;font-size:13px;line-height:1.5;color:#cdd3d9}
.hq-ctx .meta{margin-top:10px;font-size:11.5px;color:var(--mut)}
.hq-ft{z-index:2;position:absolute;left:0;right:0;bottom:calc(12px + env(safe-area-inset-bottom));text-align:center;font-size:10.5px;letter-spacing:.14em;color:#8a929a}
/* PLAY */
.hq-play{z-index:3;position:absolute;inset:0;display:none;flex-direction:column;background:#07080cd9;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);padding:calc(14px + env(safe-area-inset-top)) max(16px,3vw) calc(14px + env(safe-area-inset-bottom))}
.hq-play.on{display:flex;animation:hqF .3s both}@keyframes hqF{from{opacity:0}}
.hp-h{display:flex;align-items:center;gap:14px;flex:none;margin-bottom:10px}.hp-h button{min-width:44px;min-height:44px;font-size:26px;border:1px solid var(--line);text-align:center}
.hp-h h2{margin:0;font:600 26px "Oswald","Kanit";letter-spacing:.1em}.hp-h span{font-size:12px;color:var(--mut)}
.hp-c{flex:1;min-height:0;display:flex;gap:12px}
.pc{position:relative;flex:1 1 0;min-width:0;overflow:hidden;border:1px solid var(--line);background:#0e1013;display:flex;flex-direction:column;justify-content:flex-end;transition:flex-grow .35s cubic-bezier(.2,.8,.3,1),border-color .2s}
.pc.on{flex-grow:1.5;border-color:var(--ac)}.pc .art{position:absolute;inset:0;background:var(--art) center/cover;filter:brightness(.5) saturate(.85);transition:filter .3s,transform .6s}.pc.on .art{filter:brightness(.72) saturate(1);transform:scale(1.03)}
.pc::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#07080cf5 0%,#07080c99 42%,transparent 72%)}
.pc>.in>*{flex:none}.pc>.in{flex:none;position:relative;z-index:1;padding:16px 18px;display:flex;flex-direction:column;gap:6px;min-height:0}
.pc small{font:600 10.5px "Oswald";letter-spacing:.26em;color:var(--ac)}.pc{container-type:inline-size}.pc h3{margin:0;font:700 clamp(20px,min(13cqw,5.4vh),44px) "Oswald","Kanit";overflow-wrap:anywhere;letter-spacing:.06em;line-height:1}
.pc p{margin:2px 0 0;font-size:13px;line-height:1.5;color:#d3d8dd}.pc ul{margin:6px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:3px;font-size:12px;color:#b9c0c7}.pc li::before{content:'';display:inline-block;width:5px;height:5px;background:var(--ac);margin-right:8px;vertical-align:middle}
.pc .meta{font-size:11.5px;color:var(--ac);margin-top:4px;min-height:1em}.pc .pc-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.pc .a{min-height:44px;padding:8px 14px;border:1px solid #ffffff3d;background:#07080c99;display:flex;flex-direction:column;justify-content:center}.pc .a b{font:600 14px "Oswald","Kanit";letter-spacing:.1em}.pc .a span{font-size:10.5px;color:var(--mut)}
.pc .a.pri{background:var(--ac);color:#120d06;border-color:var(--ac)}.pc .a.pri span{color:#120d06b0}.pc .a:hover:not(:disabled),.pc .a:focus-visible{border-color:var(--ac);outline:0}.pc .a.pri:hover{filter:brightness(1.08)}
.pc .tape{position:absolute;z-index:2;top:26px;right:-46px;width:190px;transform:rotate(38deg);pointer-events:none;text-align:center;font:700 14px/26px "Oswald","Kanit";letter-spacing:.34em;text-indent:.34em;color:#14100a;background:#f2b632;border-block:5px solid #14100a;border-image:repeating-linear-gradient(115deg,#14100a 0 9px,#f2b632 9px 18px) 5;box-shadow:0 4px 14px #0009}
@media(max-width:700px),(max-height:520px){#pcmHQ .pc .tape{top:14px;right:-44px;width:150px;font-size:11px;line-height:18px;border-width:4px 0}}@media(max-height:520px) and (min-width:560px){#pcmHQ .pc:has(.tape){flex-grow:1.6}#pcmHQ .pc.on:has(.tape){flex-grow:2}#pcmHQ .pc:has(.tape) .pc-acts{gap:6px}#pcmHQ .pc:has(.tape) .a{padding:6px 10px}#pcmHQ .pc:has(.tape) .a b{font-size:12.5px;letter-spacing:.04em}}
.pc .a:disabled{opacity:.45;cursor:not-allowed}.pc .why{font-size:11.5px;color:#e9a6a0;margin-top:6px}
.pc .brief{margin-top:8px;border-top:1px solid #ffffff22;padding-top:8px;max-width:46em}.pc .pbh{display:flex;justify-content:space-between;font:600 10px "Oswald";letter-spacing:.24em;color:var(--mut);margin-bottom:6px}.pc .pbh em{font-style:normal;color:#c0584d}
.pc .brief dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:12px;line-height:1.4}.pc .brief dt{font:500 10.5px "Oswald";letter-spacing:.16em;color:var(--ac);padding-top:2px}.pc .brief dd{margin:0;color:#dfe3e6;position:relative;overflow:hidden}
.pc .brief dd::after{content:'';position:absolute;inset:1px 0;background:#000;transform-origin:right;transform:scaleX(0);opacity:0}
.pc.on .brief dd::after{animation:hqRed .7s var(--d,0ms) cubic-bezier(.2,.8,.3,1) both}@keyframes hqRed{0%{transform:scaleX(1);opacity:1}100%{transform:scaleX(0);opacity:1}}
.pc:not(.on) .brief,.pc:not(.on) ul,.pc:not(.on) .pc-acts .a:not(.pri){display:none}
/* overlays */
.hq-int{position:absolute;inset:0;background:#000;z-index:5;display:flex;align-items:center;justify-content:center;flex-direction:column;transition:opacity 1.1s ease}.hq-int.out{opacity:0;pointer-events:none}
.hq-lk{font-family:"Oswald","Kanit",sans-serif;font-weight:700;display:flex;gap:.14em;font-size:clamp(54px,15vw,150px);line-height:.9;opacity:0;transform:translateY(6px);letter-spacing:.01em}.hq-lk em{font-style:normal;background:var(--ac);color:#120d06;padding:0 .08em;opacity:0;transition:opacity .8s}
.hq-lk.a{opacity:1;transform:none;transition:opacity 1s,transform 1.2s cubic-bezier(.2,.8,.3,1)}.hq-lk.b em{opacity:1}
.hq-rule{width:0;height:1px;background:var(--ac);margin:18px 0 12px;transition:width 1.2s cubic-bezier(.2,.8,.3,1)}.hq-rule.a{width:min(280px,50vw)}
.hq-sub{font:500 clamp(10px,1.8vw,14px) "Kanit";letter-spacing:.62em;margin-right:-.62em;color:var(--mut);opacity:0;transition:opacity .9s}.hq-sub.a{opacity:1}
.hq-skip{position:absolute;right:max(18px,3vw);top:calc(16px + env(safe-area-inset-top));min-height:44px;padding:0 14px;font-size:12px;letter-spacing:.14em;color:var(--mut);border:1px solid var(--line)!important;opacity:0;transition:opacity .5s}.hq-skip.a{opacity:1}.hq-skip:hover,.hq-skip:focus-visible{color:var(--ink);outline:0}
.hq-hint{position:absolute;bottom:calc(22px + env(safe-area-inset-bottom));font-size:11px;letter-spacing:.18em;color:#6f767d;opacity:0;transition:opacity .6s}.hq-hint.a{opacity:1}
.hq-ui{opacity:0;transition:opacity .6s}#pcmHQ.ui .hq-ui{opacity:1}
.hq-cur{position:fixed;inset:0;z-index:2147470500;background:#000;opacity:0;pointer-events:none;transition:opacity .28s}.hq-cur.on{opacity:1;pointer-events:auto}.hq-cur span{position:absolute;left:0;right:0;top:50%;text-align:center;font:600 13px "Oswald","Kanit";letter-spacing:.4em;color:var(--mut)}
.hq-err{position:absolute;left:50%;bottom:calc(60px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;max-width:min(520px,92vw);background:#1a0f0e;border:1px solid #c0584d;padding:12px 16px;font-size:13px;display:flex;gap:14px;align-items:center}.hq-err button{min-height:36px;padding:0 12px;border:1px solid #ffffff3d}
/* portrait / narrow: not the desktop menu shrunk — a bottom sheet of full-width rows, context folded into the rows */
@media (max-aspect-ratio:11/10),(max-width:720px){
 .hq-shade{background:linear-gradient(0deg,#07080c 0%,#07080cf2 40%,#07080c8c 54%,transparent 70%),linear-gradient(180deg,#07080c99 0%,transparent 20%)}.hq-b i{inset:-8px -8px 34% -8px;background-position:50% 50%;-webkit-mask-image:linear-gradient(#000 62%,transparent 98%);mask-image:linear-gradient(#000 62%,transparent 98%)}
 .hq-top{flex-direction:column;align-items:flex-start;gap:10px}.hq-prof{font-size:12px;padding:6px 10px}
 .hq-nav{left:0;right:0;top:auto;bottom:calc(28px + env(safe-area-inset-bottom));transform:none;width:auto;padding:0 18px;max-height:62vh;overflow-y:auto;gap:0;-webkit-overflow-scrolling:touch}
 .hq-n{min-height:58px;padding:8px 6px;border-bottom:1px solid #ffffff12;align-items:center;flex-wrap:wrap;column-gap:14px;row-gap:0;opacity:.92}.hq-n b{font-size:21px}.hq-n.on{transform:none}.hq-n span{flex:1 0 100%;margin:0 0 0 calc(2em + 14px);font-size:11.5px;white-space:normal;text-align:left;line-height:1.3}.hq-n i{align-self:center}
 .hq-ctx{display:none}.hq-sec2{margin:8px 0 0 6px;gap:14px}
 .hp-c{flex-direction:column;overflow-y:auto;-webkit-overflow-scrolling:touch}.pc{flex:none;min-height:250px}.pc.on{flex-grow:0;min-height:370px}.pc:not(.on) .pc-acts .a.pri{display:flex}
}
@media (max-height:460px) and (min-aspect-ratio:11/10){.hq-nav{top:70px;transform:none;gap:0}.hq-n{min-height:34px;padding:2px 14px}.hq-n b{font-size:clamp(17px,4.6vh,24px)}.hq-sec2{margin-top:2px}.hq-sec2 button{min-height:32px}.hq-top{padding-top:calc(10px + env(safe-area-inset-top))}.pc ul,.pc .brief{display:none!important}.pc .pc-acts .a span{display:none}.pc .pc-acts .a{min-height:36px;padding:4px 10px}.pc .why{margin-top:2px}.hq-ctx{padding:12px 14px;width:min(340px,36vw)}.hq-ctx h3{font-size:19px;margin:2px 0 4px}.hq-ctx p{font-size:12px}.hq-prof .bar{display:none}.hq-ft{display:none}.pc>.in{padding:10px 12px}.pc p,.pc.on p{display:none}.hp-c{overflow-x:auto}.pc{flex:1 0 168px}.pc.on{flex:1.3 0 236px}.pc h3{font-size:clamp(17px,12cqw,26px)}}
@media (prefers-reduced-motion:reduce){#pcmHQ .brief dd::after{display:none}#pcmHQ *{animation:none!important;transition:none!important}}body.perf #pcmHQ .brief dd::after{display:none}body.perf #pcmHQ *{animation:none!important;transition-duration:.01s!important}
`;document.head.appendChild(s)}

function profHTML(){const p=S.profile();const nm=p.name?esc(p.name):'PCM';const pct=Math.max(0,Math.min(100,p.tierPct||0)),q=S.safe(()=>PROF.read(),null);
 return `${p.dot?'<i class="dot" title="มีของรอรับ"></i>':''}<div><b>${nm}</b><span class="bar" aria-hidden="true"><i style="width:${q?q.pct:pct}%"></i></span></div>`+
 (q?`<div>Lv ${q.L}</div>`:'')+(p.ops?`<div title="Operations rank">OPS ${p.ops.rank}</div>`:'')+`<div>✨ ${(p.dust||0).toLocaleString()}</div>`}

function build(){css();R=document.createElement('div');R.id='pcmHQ';R.setAttribute('role','dialog');R.setAttribute('aria-label','PCM Game HQ');
 R.innerHTML=`<div class="pcm-stage" id="hmIntro"></div><div class="hq-bg" aria-hidden="true"></div><div class="hq-shade"></div>
 <div class="hq-top hq-ui"><div class="hq-brand"><div><span>PCM</span> <em>GAME</em><small>FOR PCM · BY PCM</small></div></div><div style="display:flex;align-items:center;gap:10px"><button class="hq-lang" id="hqLang" data-i18n="off" aria-label="Language / ภาษา" style="min-width:52px;height:40px;border:1px solid #ffffff38;background:#0009;color:#eef1f4;font:600 13px/1 Kanit,sans-serif;pointer-events:auto;cursor:pointer">${window.PCM_LANG&&PCM_LANG.get()==='en'?'ไทย':'EN'}</button><button class="hq-prof hq-acc" id="hqSoc" hidden></button><button class="hq-prof hq-acc" id="hqAcc" hidden></button><button class="hq-prof" id="hqProf" aria-label="Career · เลเวลและสถิติของคุณ" title="เปิด Career"></button></div></div>
 <nav class="hq-nav hq-ui" id="hqNav" aria-label="เมนูหลัก"></nav><aside class="hq-ctx hq-ui" id="hqCtx" aria-live="polite"></aside>
 <div class="hq-ft hq-ui">↑ ↓ เลือก · ENTER ยืนยัน · ESC ย้อนกลับ</div>
 <section class="hq-play" id="hqPlay" aria-label="PLAY"></section>`;document.body.appendChild(R);drawNav();drawProf();drawAcc();drawSoc();if(!window.PROF&&typeof G('profLoad')==='function')G('profLoad')(()=>drawProf());mountStage();S.safe(()=>PCM.intel&&PCM.intel.mount(R))}

/* the player's account (online/account.js). While the service is not switched on there is no button */
const ACC={guest:['บัญชี',''],loading:['บัญชี',''],setup:['ตั้งชื่อผู้เล่น','w'],authed:['ออนไลน์','k'],expired:['เข้าสู่ระบบอีกครั้ง','w'],failed:['บัญชี','x'],offline:['ออฟไลน์','x'],interrupted:['กำลังเชื่อมต่อ','w']};
function drawAcc(){const e=R&&R.querySelector('#hqAcc');if(!e)return;const s=S.safe(()=>window.PCM_ONLINE.state(),null),a=s&&ACC[s.st];e.hidden=!a||s.st==='loading';if(e.hidden)return;const q=s.sync.ask?['เลือกเซฟ','w']:a;e.innerHTML=`<i class="ad ${q[1]}" aria-hidden="true"></i><span>${q[0]}</span>`;e.setAttribute('aria-label','บัญชีผู้เล่น · '+q[0]);e.onclick=()=>{S.audio.sfx('tap');PCM_ONLINE.open()}}
/* friends and party (online/social.js): there for a player with an account, with the number of things that wait for an answer */
function drawSoc(){const e=R&&R.querySelector('#hqSoc');if(!e)return;const s=S.safe(()=>window.PCM_SOCIAL.state(),null);e.hidden=!s||!s.on;if(e.hidden)return;const n=s.friends.filter(p=>p.st!=='off').length;e.innerHTML=`<span>เพื่อน</span><b>${n}/${s.friends.length}</b>${s.party?`<span class="py">ปาร์ตี้ ${s.party.n}</span>`:''}${s.unread?`<em>${s.unread}</em>`:''}`;e.setAttribute('aria-label',s.unread?`เพื่อนและปาร์ตี้ มีเรื่องใหม่ ${s.unread}`:'เพื่อนและปาร์ตี้');e.onclick=()=>{S.audio.sfx('tap');PCM_SOCIAL.open()}}
addEventListener('pcm-online',()=>{if(R){drawAcc();drawSoc();drawProf()}});addEventListener('pcm-social',()=>{if(R)drawSoc()});
function drawProf(){const e=R&&R.querySelector('#hqProf');if(e){e.innerHTML=profHTML();e.onclick=()=>{S.audio.sfx('tap');openCareer()}}}
function drawNav(){const L=secs(),nav=R.querySelector('#hqNav');if(sel>=L.length)sel=0;const n=S.notify();
 nav.innerHTML=L.map((s,i)=>`<button class="hq-n${i===sel?' on':''}" data-i="${i}" data-k="${s.k}" role="menuitem"><i>${String(i+1).padStart(2,'0')}</i><b>${s.n}</b><span>${esc(s.th)}</span></button>`).join('')+
 `<div class="hq-sec2">${SEC2.filter(s=>{try{return s.ok()||late(1)&&s.k==='range'}catch(e){return false}}).map(s=>`<button data-x="${s.k}">${esc(s.n)}${s.k==='cards'&&n.length?'<em></em>':''}</button>`).join('')}</div>`;
 nav.querySelectorAll('.hq-n').forEach(b=>{const i=+b.dataset.i;b.onclick=()=>{pick(i);S.audio.sfx('tap');L[i].run()};if(!S.gfx.touch())b.onmouseenter=()=>{if(view==='menu'){pick(i,true);scene(L[i].k)}};b.onfocus=()=>{pick(i,true);scene(L[i].k)}});
 /* no button under the mouse and none focused: back to the hub's own picture */if(!S.gfx.touch())nav.onmouseleave=()=>{clearTimeout(homeT);homeT=setTimeout(()=>{if(R&&view==='menu'&&!nav.matches(':hover')&&!nav.querySelector('.hq-n:focus-visible'))scene('')},260)};nav.onfocusout=()=>{clearTimeout(homeT);homeT=setTimeout(()=>{if(R&&view==='menu'&&!nav.matches(':hover')&&!nav.contains(document.activeElement))scene('')},260)};
 nav.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{S.audio.sfx('tap');SEC2.find(x=>x.k===b.dataset.x).run()});drawCtx()}
function pick(i,quiet){const L=secs();sel=(i+L.length)%L.length;if(view==='menu'&&L[sel])setRoute(L[sel].k);R.querySelectorAll('.hq-n').forEach((b,k)=>b.classList.toggle('on',k===sel));drawCtx();if(!quiet){if(L[sel]&&view==='menu')scene(L[sel].k);S.audio.sfx('tap')}}
function drawCtx(){const L=secs(),s=L[sel];if(!s||!R)return;const p=S.profile();let meta='',last='';
 if(s.k==='arsenal'){const q9=String(S.LS('pcmArsLast')||''),w=window.OPX_DATA&&OPX_DATA.nmOf?OPX_DATA.nmOf(q9):q9.split('|')[1];if(w)last=w}
 if(s.k==='progress'&&p.tierMax)meta=`${esc(p.season)} · Lv ${p.tier}/${p.tierMax}`;
 else if(s.k==='arsenal'&&(p.ops||last))meta=[p.ops?`OPS RANK ${p.ops.rank} · ${p.ops.pct}%`:'',last?'เปิดดูล่าสุด: '+esc(last):''].filter(Boolean).join('<br>');
 else if(s.k==='play'){const l=S.LS('pcmLast'),e=l&&PCM.engines.get(l);meta=e?'ล่าสุด: '+e.displayName:''}
 const c=R.querySelector('#hqCtx');c.style.animation='none';void c.offsetWidth;c.style.animation='';c.innerHTML=`<small>${String(sel+1).padStart(2,'0')} / ${String(L.length).padStart(2,'0')}</small><h3>${s.n}</h3><p>${esc(s.d)}</p>${meta?`<div class="meta">${meta}</div>`:''}`}

/* ---- stage: the title.js still-life with the pictures of the sections over it; dispose it whenever HQ is hidden (frees canvas memory on iOS) ---- */
/* one picture for a section, a narrower cut of it for upright phones. A picture is fetched once and its layer stays; the next and the previous section are fetched ahead */
/* the desk of title.js stands still while a picture or the PLAY page lies over it: it was painted thirty times a second for nobody */let holdT=0;const rest=()=>{clearTimeout(holdT);const f=()=>{try{G49TITLE.hold&&G49TITLE.hold(!!R&&(view==='play'||!!R.querySelector('.hq-b.on')))}catch(e){}};if(R&&(view==='play'||R.querySelector('.hq-b.on')))holdT=setTimeout(f,850);else f()};
let bgK='',bgOff=null;const pics=new Map(),shots=new Map(),held=[],slim=()=>matchMedia('(max-aspect-ratio:11/10),(max-width:720px)').matches;
function pic(k){const u='img/hub/'+k+(slim()?'_m':'')+'.jpg?v=1';let p=pics.get(u);if(!p){p=new Promise((ok,no)=>{const m=new Image();m.decoding='async';m.onload=()=>{shots.set(k,u);held.push(m);ok(u)};m.onerror=()=>{pics.delete(u);no(new Error(u))};m.src=u});pics.set(u,p)}return p}
let homeT=0;
function scene(k,now){if(!R)return;const B=R.querySelector('.hq-bg');if(!B)return;clearTimeout(homeT);bgK=k;const box=R;if(!k){B.querySelectorAll('.hq-b').forEach(x=>x.classList.remove('on'));rest();return}
 pic(k).then(u=>{if(R!==box)return;let e=B.querySelector(`[data-b="${k}"]`);if(!e){e=document.createElement('div');e.className='hq-b';e.dataset.b=k;e.innerHTML='<i></i>';B.appendChild(e);void e.offsetWidth}const i=e.firstChild,q=`url("${u}")`;if(i.style.backgroundImage!==q)i.style.backgroundImage=q;
  if(bgK!==k)return; /* another section was chosen while this one was on its way */ if(now)e.style.transition='none';B.querySelectorAll('.hq-b').forEach(x=>x.classList.toggle('on',x===e));if(now){void e.offsetWidth;e.style.transition=''}rest();
  const L=secs(),n=L.findIndex(x=>x.k===k);for(const d of[1,-1]){const s=L[(n+d+L.length)%L.length];if(s)pic(s.k).catch(()=>{})}}).catch(()=>{if(R!==box||bgK!==k)return;/* no picture: the hub's own one stays */B.querySelectorAll('.hq-b').forEach(x=>x.classList.remove('on'));rest()})}
/* the picture leans a little against the mouse. Not on touch, not with reduced motion or the low setting */
function lean(){const B=R.querySelector('.hq-bg');if(!B||S.gfx.touch()||reduced()||document.body.classList.contains('perf'))return;let raf=0,x=0,y=0;const f=()=>{raf=0;B.style.setProperty('--px',(-x*9).toFixed(1)+'px');B.style.setProperty('--py',(-y*6).toFixed(1)+'px')},m=e=>{x=e.clientX/innerWidth*2-1;y=e.clientY/innerHeight*2-1;B.classList.add('par');if(!raf)raf=requestAnimationFrame(f)};window.addEventListener('pointermove',m,{passive:true});bgOff=()=>{window.removeEventListener('pointermove',m);cancelAnimationFrame(raf)}}
const turn=()=>{if(R&&bgK)scene(bgK)};try{matchMedia('(max-aspect-ratio:11/10),(max-width:720px)').addEventListener('change',turn)}catch(e){}
function mountStage(){stage=R.querySelector('#hmIntro');rest();if(bgOff){bgOff();bgOff=null}bgK='';R.classList.add('pics');oldStage();lean();/* the first pictures are fetched while nobody waits for them */setTimeout(()=>{if(R)secs().slice(0,2).forEach(s=>pic(s.k).catch(()=>{}))},900)}
function oldStage(){
 const photos=S.safe(()=>{const pool=typeof ALLP==='function'?ALLP():(typeof PEOPLE!=='undefined'?PEOPLE:[]);return pool.filter(p=>p&&p.img).map(p=>p.img)},[]);
 let ok=false;try{ok=!!(window.G49TITLE&&G49TITLE.mount(stage,S.gfx.touch()||reduced()?{photos,top:'',dpr:1.25,fps:30,fallback:()=>stageFallback()}:{photos,top:'',fallback:()=>stageFallback()}))}catch(e){}
 if(!ok)stageFallback()}
function stageFallback(){if(stage)stage.style.backgroundImage="linear-gradient(#07080c66,#07080c66),url('img/menu/b_ops.jpg')"}

/* ---- intro ---- */
function introMode(){const pref=S.LS('g49intro'),seen=S.LS('pcmHqSeen');
 if(pref==='skip')return'none';if(!seen)return'full';if(pref==='always')return'full';if(pref==='daily')return seen!==today()?'full':'quick';return'quick'}
function clearIntro(){introT.forEach(clearTimeout);introT=[]}
let returning=false;   /* coming back from a section: always the main menu, never a re-opened sub-view */
function finishIntro(){clearIntro();const I=R&&R.querySelector('.hq-int');S.SS('pcmHqSeen',today());S.audio.ambience(false);
 R.classList.add('on','ui');if(I){I.classList.add('out');setTimeout(()=>I.remove(),reduced()?10:1200)}
 view='menu';S.nav.go('hq');if(returning){returning=false;const k=routeOf(),L=secs(),i=L.findIndex(x=>x.k===k);if(i>=0)pick(i,true)}else if(!applyRoute()){const L=secs();L[sel]&&setRoute(L[sel].k)}}
function runIntro(mode){
 if(mode==='none'||mode==='quick'||reduced()){R.classList.add(mode==='quick'?'quick':'q');requestAnimationFrame(()=>requestAnimationFrame(()=>{R.classList.add('on');introT.push(setTimeout(finishIntro,reduced()?60:(mode==='none'?30:380)))}));return}
 const I=document.createElement('div');I.className='hq-int';I.innerHTML=`<div class="hq-lk" id="il"><span>PCM</span><em>GAME</em></div><div class="hq-rule" id="ir"></div><div class="hq-sub" id="is">FOR PCM · BY PCM</div><button class="hq-skip" id="isk" aria-label="ข้ามอินโทร">ข้าม · SKIP</button><div class="hq-hint" id="ih">${S.audio.unlocked()?'':'แตะเพื่อเปิดเสียง · '}แตะที่ใดก็ได้เพื่อข้าม</div>`;R.appendChild(I);
 const $=id=>I.querySelector('#'+id),T=(ms,f)=>introT.push(setTimeout(f,ms));
 let amb=false;const gesture=()=>{if(!amb&&S.audio.unlocked()){amb=true;S.audio.ambience(true)}};
 I.addEventListener('pointerdown',e=>{gesture();setTimeout(finishIntro,60)});
 $('isk').onclick=e=>{e.stopPropagation();finishIntro()};
 T(300,()=>{$('il').classList.add('a');$('isk').classList.add('a')});T(900,()=>$('ir').classList.add('a'));T(1500,()=>$('il').classList.add('b'));T(1900,()=>$('is').classList.add('a'));T(2300,()=>$('ih').classList.add('a'));
 T(3500,()=>{R.classList.add('on');S.audio.sfx('whoosh')});T(4300,()=>{R.classList.add('ui');I.classList.add('out')});T(5500,finishIntro);
 if(S.audio.unlocked()){amb=true;S.audio.ambience(true)}}

/* ---- PLAY ---- */
function briefHTML(e){const B=e.briefing||[];if(!B.length)return `<ul>${e.featured.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>`;
 return `<div class="brief"><div class="pbh"><span>BRIEFING</span><em>PCM-INTERNAL</em></div><dl>${B.map((r,i)=>`<dt>${esc(r.k)}</dt><dd style="--d:${i*110}ms"><span>${esc(r.live?S.safe(r.live,''):r.v)}</span></dd>`).join('')}</dl></div>`}
function cardHTML(e,i){const sm=S.safe(()=>e.summary(),{}),av=late(e.need??2)?{ok:true}:S.safe(()=>e.available(),{ok:true});
 return `<article class="pc" data-e="${e.id}" style="--ac:${e.accent};--art:url('${e.art}')"><div class="art"></div>${e.tape?`<span class="tape">${esc(e.tape)}</span>`:''}<div class="in"><small>${esc(e.tagline.toUpperCase())}</small><h3>${esc(e.displayName)}</h3><p>${esc(e.description)}</p>
 ${briefHTML(e)}<div class="meta">${esc(sm.line||'')}</div>
 <div class="pc-acts">${e.actions.map((a,k)=>{const sub=a.live?S.safe(a.live,a.sub):a.sub;return `<button class="a${k===0?' pri':''}" data-a="${a.id}"><b>${esc(a.label)}</b><span>${esc(sub||'')}</span></button>`}).join('')}</div><div class="why" role="status"></div></div></article>`}
function openPlay(focus,fromRoute){/* only somebody with a rank has something on the cards that comes out of those files */if(late(1)&&S.LS('g49ops'))return after(()=>{if(R&&view!=='play')openPlay(focus,fromRoute)},1);if(PCM.late)PCM.late.want(1);view='play';scene('play');if(!fromRoute)setRoute(focus==='campaign'?'campaign':'play',true);S.nav.go('play');const P=R.querySelector('#hqPlay'),L=PCM.engines.list();
 P.innerHTML=`<div class="hp-h"><button id="hpBack" aria-label="กลับ">‹</button><div><h2>PLAY</h2><span>เลือกประสบการณ์ · แต่ละอันมีเซฟและหน้าตาของตัวเอง</span></div></div><div class="hp-c">${L.map(cardHTML).join('')}</div>`;
 P.classList.add('on');R.querySelector('#hqNav').setAttribute('inert','');
 const last=S.LS('pcmLast');playFocus=focus||(L.find(e=>e.id===last)||L[0]).id;
 const set=id=>{playFocus=id;P.querySelectorAll('.pc').forEach(c=>c.classList.toggle('on',c.dataset.e===id))};set(playFocus);
 P.querySelector('#hpBack').onclick=()=>closePlay();
 P.querySelectorAll('.pc').forEach(c=>{c.addEventListener('mouseenter',()=>{if(!S.gfx.touch())set(c.dataset.e)});c.addEventListener('click',()=>set(c.dataset.e));c.addEventListener('focusin',()=>set(c.dataset.e))
  c.querySelectorAll('.a').forEach(b=>b.onclick=ev=>{ev.stopPropagation();set(c.dataset.e);S.audio.sfx('tap');go(c.dataset.e,b.dataset.a,c)})});
 /* availability is async (entry-file check): disable + explain, never silently fail */
 L.forEach(e=>Promise.resolve(/* its files are still on their way: the launcher waits for them and asks then */late(e.need??2)?{ok:true}:S.safe(()=>e.available(),{ok:true})).then(av=>{if(av&&av.ok===false){const c=P.querySelector(`.pc[data-e="${e.id}"]`);if(!c)return;c.querySelectorAll('.a').forEach(b=>b.disabled=true);c.querySelector('.why').textContent=av.reason||''}}));
}
function closePlay(fromRoute){const P=R.querySelector('#hqPlay');P.classList.remove('on');R.querySelector('#hqNav').removeAttribute('inert');view='menu';S.nav.go('hq');if(fromRoute!==true){const L=secs();setRoute(L[sel]?L[sel].k:'play')}S.audio.sfx('back');if(!R.querySelector('#hqNav').matches(':hover'))scene('');rest()}

/* ---- launch hand-off ---- */
function curtainOn(label){if(!curtain){curtain=document.createElement('div');curtain.className='hq-cur';curtain.innerHTML='<span></span>';document.body.appendChild(curtain)}curtain.firstChild.textContent=label||'';/* the picture of the section stays behind the word while the section loads */{const k=(secs()[sel]||{}).k,u=k&&shots.get(k);curtain.style.background=u?`linear-gradient(#07080c8c,#07080cd9),#07080c url("${u}") 64% 50%/cover no-repeat`:''}const c=curtain;requestAnimationFrame(()=>{if(curtain===c)c.classList.add('on')})}
function curtainOff(){if(!curtain)return;const c=curtain;curtain=null;c.classList.remove('on');setTimeout(()=>c.remove(),420)}
async function go(eid,aid,card){if(busy||PCM.launcher.state!=='idle')return;busy=true;try{await PCM.launcher.launch(eid,aid)}finally{busy=false}}

function toast(msg,retry){if(!R)return;R.querySelectorAll('.hq-err').forEach(x=>x.remove());const t=document.createElement('div');t.className='hq-err';t.setAttribute('role','alert');t.innerHTML=`<span>${esc(msg)}</span><button>ปิด</button>`;
 t.querySelector('button').onclick=()=>t.remove();R.appendChild(t);setTimeout(()=>t.remove(),9000)}

PCM.launcher.hooks.out=(e,a)=>new Promise(res=>{ensureStarted();S.audio.sfx('whoosh');curtainOn(e.displayName);setTimeout(async()=>{for(let i=0;i<20&&rewinding;i++)await new Promise(r=>setTimeout(r,40));   /* let a pending history rewind settle: it would cancel a page navigation */
 if(!a.navigates)pushAway();hide();res();setTimeout(curtainOff,reduced()?60:380)},reduced()?40:300)});
PCM.launcher.hooks.back=()=>{show({quick:true});setTimeout(()=>cover(false),60)};
let cov=null;function cover(on){if(on){if(!cov){cov=document.createElement('div');cov.style.cssText='position:fixed;inset:0;z-index:2147469999;background:#07080c';document.documentElement.appendChild(cov)}}else if(cov){cov.remove();cov=null}}
PCM.launcher.hooks.cover=cover;PCM.launcher.hooks.wait=e=>curtainOn(e&&e.displayName||'กำลังโหลด');
window.addEventListener('pcm-late',e=>{if(R&&e.detail===1){drawProf();if(view==='menu')drawNav()}});
PCM.launcher.hooks.error=(info)=>{curtainOff();cover(false);if(!R||!document.body.contains(R))show({quick:true});setTimeout(()=>toast((info&&info.msg)||'เปิดไม่สำเร็จ'),120)};

/* ---- show / hide ---- */
function onKey(e){if(!R||!document.body.contains(R)||R.style.display==='none'||busy)return;
 if(R.querySelector('.hq-int:not(.out)')){if(['Enter',' ','Escape'].includes(e.key)){e.preventDefault();finishIntro()}return}
 if(view==='play'){if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();closePlay()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const L=PCM.engines.list(),i=L.findIndex(x=>x.id===playFocus),n=L[(i+(e.key==='ArrowRight'?1:-1)+L.length)%L.length];const c=R.querySelector(`.pc[data-e="${n.id}"] .a.pri`);c&&c.focus()}return}
 if(e.key==='Enter'&&!(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#pcmHQ'))){e.preventDefault();const t=secs()[sel];t&&(S.audio.sfx('tap'),t.run());return}
 if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();pick(sel+1);focusSel()}else if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();pick(sel-1);focusSel()}}
function focusSel(){try{R.querySelectorAll('.hq-n')[sel].focus({preventScroll:true})}catch(e){}}

function show(o){o=o||{};if(R&&document.body.contains(R)){R.style.display='';return}
 build();document.addEventListener('keydown',onKey);
 returning=!!o.quick;const mode=o.quick?'quick':introMode();runIntro(mode);S.nav.go('hq');if(o.quick&&depth()>0)rewind()}
function hide(keepPage){if(!R)return;if(keepPage&&PCM.late)PCM.late.want(2);clearIntro();S.audio.ambience(false);document.removeEventListener('keydown',onKey);
 /* dispose the stage (stops its animation loop and frees its canvases) */
 if(bgOff){bgOff();bgOff=null}S.safe(()=>PCM.intel&&PCM.intel.unmount());R.remove();R=null;stage=null;view='menu';if(keepPage)S.nav.go('app')}

/* ---- take over from home.js ---- */
(function(){const H=document.getElementById('g49home');if(H)H.remove();const x=document.getElementById('nhIntroHide');x&&x.remove();
 const prev=window.G49HOME;window.G49HOME={show:()=>show({quick:true}),redraw:()=>{if(R){drawProf();drawNav();S.safe(()=>PCM.intel&&PCM.intel.refresh())}},classic:prev,_hq:true};
 /* first paint: whatever the previous boot step hid stays hidden under HQ, which covers the screen */
 const boot=()=>{show();document.documentElement.classList.remove('pre-hq')};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()})();
PCM.hq={show:()=>show({quick:true}),hide,state:()=>({visible:!!R,view,sel,intro:!!(R&&R.querySelector('.hq-int:not(.out)'))}),skip:()=>finishIntro(),introMode,sections:()=>secs().map(s=>s.k)};
})();
