/* เกม 49 · folder v2 — layered on top of dossier.js (loads after it; if this file is missing the old folder still works).
   • horizontal tab strip + one INTEL drawer (case board / associates / observer log)
   • biography as a redacted memo (clearance earned from Brawl wins)
   • per-stat open / reveal animations, class covers, medals
   • uncanny special cases: #59, Tally, Grader */
(function(){'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const calm=()=>{try{return document.body.classList.contains('perf')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ST=['วิชาการ','กำลังกาย','ความเป็นทหาร','สังคม','การทำงาน'];
const INTEL=[
 {label:'แฟ้มคดีค้าง',key:'case',cls:'case',tag:'CASE',en:'CASE BOARD',th:'กระดานหลักฐาน',need:3,what:'ชนะ Brawl / มาสเตอรี'},
 {label:'ข่าวกรองความสัมพันธ์',key:'relationship',cls:'net',tag:'NET',en:'ASSOCIATES',th:'เครือข่ายคู่หู · คู่ปรับ',need:2,what:'เล่นกับคู่หู/คู่ปรับ'},
 {label:'ประวัติทางจิตวิทยา',key:'psych',cls:'obs',tag:'OBS',en:'OBSERVER LOG',th:'บันทึกผู้สังเกตการณ์',need:6,what:'ชนะ Brawl / มาสเตอรี'}
];
const SHORT={'ประจำตัว':'ประจำตัว','ชีวประวัติ':'ชีวะ','ผลประเมิน':'ประเมิน','อุปกรณ์':'อุปกรณ์','บันทึกภาคสนาม':'ภาคสนาม','ร่าง':'ร่าง'};
const MON=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const WINS_NEED=[2,4,6,8];

/* ── secret code + dust reward ── */
const CODE='grader49';
const allOpen=()=>LS.get('dz2_all',false)===true;
function addDust(n,why){
 try{const w=window;
  if(w.V27&&typeof V27.addDust==='function'){V27.addDust(n,why);return true}
  if(typeof w.addDust==='function'){w.addDust(n,why);return true}
  if(w.G49&&typeof G49.addDust==='function'){G49.addDust(n,why);return true}}catch(e){}
 /* no dust API found: keep a ledger the game can read (localStorage dz2_dust) */
 LS.set('dz2_dust',(LS.get('dz2_dust',0)||0)+n);return false;
}
const paid=()=>LS.get('dz2_paid',{});
function pay(key,n){const P=paid();if(P[key])return 0;P[key]=1;LS.set('dz2_paid',P);addDust(n,'dossier');return n}
function tryCode(v,fromEl){
 if(String(v||'').trim().toLowerCase()!==CODE)return false;
 LS.set('dz2_all',true);
 const el=fromEl||document.querySelector('#stage .dz2');
 if(el){toast(el,'รหัสถูกต้อง · ปลดล็อกทุกแฟ้มและทุกบรรทัดที่ถูกปกปิด');const c=CTX.get(el);
  if(c&&c.p)setTimeout(()=>{try{window.show&&window.show(c.p.i)}catch(e){}},900)}
 return true;
}
let seqBuf='';
document.addEventListener('keydown',e=>{
 const t=e.target;
 if(t&&t.tagName==='INPUT'&&e.key==='Enter'){if(tryCode(t.value)){t.value=''}return}
 if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
 if(e.key&&e.key.length===1){seqBuf=(seqBuf+e.key.toLowerCase()).slice(-CODE.length);if(seqBuf===CODE){seqBuf='';tryCode(CODE)}}
},true);
document.addEventListener('change',e=>{const t=e.target;if(t&&t.tagName==='INPUT'&&tryCode(t.value))t.value=''},true);

/* ── clearance: earned, not random ── */
function gate(key,c){
 if(!c||!c.p)return null;
 if(allOpen())return{open:true,level:'CLEARED',have:1,need:1};
 if(c.p.betaS||c.special)return{open:true,level:'CLEARED',have:1,need:1};
 const Wm=c.Wm||{},W=c.W||0,st=c.st||0,rv=c.rv,sy=c.sy;
 let have=0,need=0;
 if(key==='case'){need=3;have=W+st*2+(c.q5?2:0)}
 else if(key==='relationship'){need=2;have=(W>=2?1:0)+((rv&&Wm[rv.name]>0)?1:0)+((sy&&Wm[sy.name]>0)?1:0)}
 else if(key==='psych'){need=6;have=W+st*2}
 else return null;
 const open=have>=need;
 return{open,level:open?'CLEARED':'LEVEL II',have:Math.min(have,need),need};
}

/* ── css ── */
function css(){
 if(document.getElementById('dz2s'))return;
 const s=document.createElement('style');s.id='dz2s';
 s.textContent=`
.dz2 .dz-fold{display:flex;flex-direction:column;padding:16px 10px 12px}
.dz2 .dz-back{inset:8px}
.dz2 .dz-tabs{order:-1;position:static;flex-direction:row;gap:3px;margin:0 3px -1px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;z-index:3;-webkit-overflow-scrolling:touch}
.dz2 .dz-tabs::-webkit-scrollbar{display:none}
.dz2 .dz-tabs button{writing-mode:horizontal-tb;flex:1 0 auto;min-width:48px;min-height:44px;padding:4px 7px;border-radius:8px 8px 0 0;white-space:nowrap;scroll-snap-align:center;box-shadow:inset 0 -4px 5px #0002;transform:none;transition:background .2s,color .2s}
.dz2 .dz-tabs button.on{box-shadow:none;transform:none;background:var(--pp);color:var(--ink)}
.dz2 .dz-tabs button.dz2-hid{display:none}
.dz2 .dz-tabs button.dz2-intel{position:sticky;right:0;z-index:2;background:#b3261e;color:#fff;letter-spacing:.08em;font-family:"Special Elite","Sarabun",monospace}
.dz2 .dz-tabs button.dz2-intel.on{background:var(--pp);color:#b3261e}
.dz2 .dz-tabs button.dz2-intel i{font-style:normal;font-size:10px;margin-left:5px;opacity:.85}
.dz2 .dz-stack{order:0}
.dz2 .dz-p{padding-top:10px}
/* per-stat page open */
.dz2[data-stat="0"] .dz-p[data-on]{animation:dz2A .42s cubic-bezier(.2,.8,.3,1)}
.dz2[data-stat="1"] .dz-p[data-on]{animation:dz2B .38s cubic-bezier(.2,1.4,.4,1)}
.dz2[data-stat="2"] .dz-p[data-on]{animation:dz2C .34s steps(7,end)}
.dz2[data-stat="3"] .dz-p[data-on]{animation:dz2D .6s cubic-bezier(.2,.8,.3,1);transform-origin:50% 0}
.dz2[data-stat="4"] .dz-p[data-on]{animation:dz2E .4s cubic-bezier(.3,.9,.3,1)}
@keyframes dz2A{from{opacity:0;transform:translateX(-26px) rotate(-5deg)}}
@keyframes dz2B{from{opacity:0;transform:translateY(-34px) scale(1.05)}}
@keyframes dz2C{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes dz2D{0%{opacity:0;transform:rotate(7deg)}55%{transform:rotate(-2.5deg)}100%{opacity:1}}
@keyframes dz2E{from{opacity:0;transform:translateY(32px);clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
.dz2 .dz-dial svg,.dz2 .dz-dialS svg{animation:dz2dial .9s cubic-bezier(.2,.8,.3,1) both}
@keyframes dz2dial{from{opacity:0;transform:scale(.4) rotate(-20deg)}}
/* class cover tint */
.dz2-r-p48 .dz-fold,.dz2-r-p48 .dz-cover{background:linear-gradient(170deg,#9aa18a,#7c8470)}
.dz2-r-sth .dz-fold,.dz2-r-sth .dz-cover{background:linear-gradient(170deg,#b6c3a4,#93a583)}
.dz2-r-fem .dz-fold,.dz2-r-fem .dz-cover{background:linear-gradient(170deg,#d1aebb,#b78b9c)}
.dz2-r-sec .dz-cover b{color:#e5e5e5;border-color:#e5e5e5}
.dz2 .dz-cover{background-image:repeating-linear-gradient(135deg,transparent 0 9px,#0000000a 9px 10px)}
/* medals */
.dz2-medals{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.dz2-medal{display:inline-flex;align-items:center;gap:5px;padding:3px 9px 3px 6px;border-radius:99px;border:1.5px solid #8a6b2a;background:radial-gradient(circle at 30% 30%,#f5e3a6,#d9b45a);color:#4a3510;font:600 11.5px "Sarabun",sans-serif;box-shadow:0 1px 3px #0004;transform:rotate(-2deg)}
.dz2-medal.e{background:none;border:1.5px dashed #0004;color:#0006;box-shadow:none}
.dz2-medal:nth-child(2){transform:rotate(1.5deg)}.dz2-medal:nth-child(3){transform:rotate(-1deg)}
/* tray */
.dz2-tray .dz2-row{display:grid;grid-template-columns:62px 1fr;gap:10px;width:100%;margin:0 0 10px;padding:9px;border:1.5px solid #2a2620;background:#e5dcc6;color:var(--ink);text-align:left;font-family:inherit;cursor:pointer;position:relative}
.dz2-tray .dz2-row:disabled{cursor:default}
.dz2-stamp2{align-self:start;display:grid;place-items:center;width:58px;height:46px;border:2px solid #b3261e;color:#b3261e;font:700 13px "Special Elite",monospace;letter-spacing:.1em;transform:rotate(-7deg);opacity:.85}
.dz2-row.open .dz2-stamp2{color:#2f6b3a;border-color:#2f6b3a}
.dz2-row b{display:block;font:700 15px "Special Elite","Sarabun",monospace;letter-spacing:.05em}.dz2-row small{display:block;opacity:.75;font-size:12px}
.dz2-prog{height:6px;background:#0002;margin:7px 0 3px;position:relative}.dz2-prog i{position:absolute;inset:0 auto 0 0;background:#2f6b3a}
.dz2-row em{font:normal 600 10.5px "Special Elite",monospace;letter-spacing:.08em;color:#b3261e}.dz2-row.open em{color:#2f6b3a}
.dz2-code{display:flex;gap:6px;margin-top:10px}.dz2-code input{flex:1;min-width:0;min-height:40px;border:1.5px solid #2a2620;background:#f6f0dd;padding:0 10px;font:13px "Special Elite",monospace;color:var(--ink)}.dz2-code button{min-height:40px;padding:0 12px;border:1.5px solid #2a2620;background:#e5dcc6;font:600 12px "Special Elite",monospace;cursor:pointer;color:var(--ink)}
.dz2-hint{font-size:12px;opacity:.7;margin:4px 0 0}
.dz2-bk{border:0;background:none;color:#b3261e;font:600 11px "Special Elite",monospace;padding:0 8px 0 0;cursor:pointer;min-height:32px}
/* memo */
.dz2-memo{font-family:"Special Elite","Sarabun",monospace;margin-bottom:12px;position:relative}
.dz2-mh{display:flex;justify-content:space-between;gap:10px;font-size:11px;border-bottom:1px solid #0003;padding-bottom:6px}
.dz2-mh b{display:block;letter-spacing:.07em;font-size:12.5px}.dz2-mh i{font-family:"Mali",cursive;color:#1f3d8a;font-size:12px}.dz2-mh .r{text-align:right}.dz2-mh .r small{display:block}
.dz2-cls{margin:8px 0 2px;font-size:12px}.dz2-cls s{font-weight:700;margin-right:8px}.dz2-cls i{font-family:"Mali",cursive;color:#1f3d8a}
.dz2-date{text-align:right;font-size:11.5px;margin:4px 0}
.dz2-memo h4{margin:8px 0 2px;font-size:14px;letter-spacing:.08em}.dz2-memo .re{margin:0 0 10px;font-size:13px;font-family:"Sarabun",sans-serif}
.dz2-par{margin:0 0 12px;font:14.5px/1.95 "Sarabun",sans-serif;text-align:left}
.dz2-v{background-image:none}.dz2-v.hl{background:linear-gradient(transparent 55%,#ffe66b88 55%)}
.dz2-bar{display:inline-block;height:1.05em;background:#0b0b0b;vertical-align:-.12em;margin:0 2px;border:0;padding:0;border-radius:1px;max-width:100%;cursor:pointer;position:relative}
.dz2-bar.x{cursor:help}
.dz2-bar.need::after{content:"ชนะ " attr(data-need);position:absolute;right:3px;top:50%;transform:translateY(-52%);color:#e8e1c8;font:600 9px "Special Elite",monospace;letter-spacing:.05em}
.dz2-rev{border-radius:2px;animation-duration:.7s;animation-fill-mode:both}
.dz2[data-stat="0"] .dz2-rev{background-image:linear-gradient(#ffe66b,#ffe66b);background-repeat:no-repeat;background-position:0 78%;background-size:0 45%;animation:dz2hl .9s .1s forwards}
.dz2[data-stat="1"] .dz2-rev{display:inline-block;animation-name:dz2slam;animation-timing-function:cubic-bezier(.2,1.6,.4,1)}
.dz2[data-stat="2"] .dz2-rev{animation-name:dz2step;animation-timing-function:steps(9,end)}
.dz2[data-stat="3"] .dz2-rev{display:inline-block;transform-origin:0 0;animation-name:dz2note}
.dz2[data-stat="4"] .dz2-rev{background:linear-gradient(#0b0b0b,#0b0b0b) 0 50%/100% 1.05em no-repeat;animation-name:dz2feed;color:inherit}
@keyframes dz2hl{to{background-size:100% 45%}}
@keyframes dz2slam{0%{opacity:0;transform:scale(1.8)}60%{transform:scale(.96)}to{opacity:1}}
@keyframes dz2step{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes dz2note{0%{opacity:0;transform:rotate(-8deg) translateY(-8px)}60%{transform:rotate(2deg)}to{opacity:1}}
@keyframes dz2feed{0%{color:transparent;background-size:100% 1.05em}60%{color:transparent;background-size:100% 1px}to{background-size:0 1px}}
.dz2-prev .dz2-bar.need{background:none;color:#1a1a1a;border-bottom:2px dashed #b3261e}
.dz2-ft{display:flex;justify-content:space-between;align-items:flex-end;gap:8px;margin-top:6px;font-size:10.5px}
.dz2-ft .box{border:2px solid #2a2620;padding:3px 8px;font-weight:700;letter-spacing:.05em;line-height:1.5}.dz2-ft .box small{display:block;font-weight:400;font-size:9.5px}
.dz2-ft .box.ok{color:#2f6b3a;border-color:#2f6b3a;transform:rotate(-3deg)}
.dz2-ft .r{text-align:right;opacity:.75}
.dz2-cmp{border:1.5px solid #2a2620;background:#e5dcc6;color:var(--ink);font:11px "Special Elite",monospace;padding:6px 10px;margin:6px 0 4px;cursor:pointer;min-height:36px}
.dz2-toast{position:absolute;left:12px;right:12px;bottom:12px;z-index:9;background:#1b1b1b;color:#f3ecdc;font:12.5px "Sarabun",sans-serif;padding:9px 12px;border-left:4px solid #b3261e;opacity:0;transform:translateY(8px);transition:.25s;pointer-events:none}.dz2-toast.on{opacity:1;transform:none}
/* intel pages */
.dz2-board{position:relative;margin:4px 0 10px;padding:12px 8px 16px;background:#c9a56a;background-image:radial-gradient(#0002 1px,transparent 1.2px);background-size:9px 9px;border:3px solid #7a5a2a;box-shadow:inset 0 0 12px #0005;min-height:190px;display:grid;grid-template-columns:1fr 1fr;gap:18px 14px}
.dz2-board svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.dz2-card{position:relative;z-index:1;padding:8px 9px;background:#f6f0dd;font:12px/1.5 "Sarabun",sans-serif;box-shadow:1px 3px 6px #0005;transform:rotate(var(--rt,-1.5deg))}
.dz2-card:nth-child(2){--rt:1.8deg}.dz2-card:nth-child(3){--rt:-.8deg}.dz2-card:nth-child(4){--rt:1.2deg}
.dz2-card::before{content:"";position:absolute;top:-5px;left:50%;width:10px;height:10px;border-radius:50%;background:#b3261e;box-shadow:0 1px 2px #0006}
.dz2-card small{display:block;font:10px "Special Elite",monospace;opacity:.6;letter-spacing:.08em}
.dz2-card .bk{display:block;height:11px;background:#0b0b0b;margin:4px 0}
.dz2-links{position:relative;min-height:230px;margin:4px 0 8px}
.dz2-links svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.dz2-ln{position:absolute;transform:translate(-50%,-50%);width:92px;padding:5px 4px;text-align:center;font:600 11px "Sarabun",sans-serif;background:#f6f0dd;border:1.5px solid #2a2620;cursor:pointer;color:var(--ink)}
.dz2-ln.syn{border-color:#2f6b3a}.dz2-ln.riv{border-color:#9b211c}.dz2-ln.me{background:#2a2620;color:#f3ecdc;cursor:default}
.dz2-ln.un{background:#0b0b0b;border-color:#0b0b0b;cursor:help;color:#555}
.dz2-ln small{display:block;font:9px "Special Elite",monospace;opacity:.7}
.dz2-log{border-left:3px solid #2a2620;margin:6px 0 10px 6px;padding-left:10px;font:12.5px/1.7 "Sarabun",sans-serif}
.dz2-log div{margin-bottom:6px;position:relative}.dz2-log time{display:block;font:10.5px "Special Elite",monospace;color:#b3261e}
.dz2-log div::before{content:"";position:absolute;left:-15px;top:7px;width:7px;height:7px;background:#2a2620}
.dz2-log .bk{display:inline-block;width:5.5em;height:.95em;background:#0b0b0b;vertical-align:-.1em}
.dz2-meter{display:grid;grid-template-columns:90px 1fr;gap:3px 8px;font:11.5px "Sarabun",sans-serif;margin:8px 0}.dz2-meter u{display:block;height:8px;background:#0002;text-decoration:none;position:relative;align-self:center}.dz2-meter u i{position:absolute;inset:0 auto 0 0;background:#2a2620}
.dz2 .dz2-fold-old{margin-top:10px;border-top:1px dashed #0004;padding-top:6px}
/* ===== uncanny ===== */
.dz2-odd .dz-fold{animation:none}
.dz2-59 .dz-ph img{filter:grayscale(.85) contrast(1.15)}
.dz2-59 .dz-ph::after{content:"";position:absolute;inset:5px 5px 14px;background:inherit;mix-blend-mode:multiply;pointer-events:none}
.dz2-59 .dz-ph.gl img{animation:dz59ph .22s steps(2) 2}
@keyframes dz59ph{0%{transform:translateX(-4px);filter:grayscale(1) hue-rotate(80deg)}50%{transform:translateX(5px) skewX(3deg)}100%{transform:none}}
.dz2-59 .dz-tab{transition:none}.dz2-59 .dz-tab.nf{color:#b3261e;letter-spacing:.3em}
.dz2-59.gl .dz-fold{animation:dz59fold .24s steps(3) 1}
@keyframes dz59fold{0%{transform:translate(0)}20%{transform:translate(-3px,1px) skewX(-.6deg);clip-path:inset(0 0 62% 0)}21%{clip-path:none}45%{transform:translate(4px,-1px)}70%{transform:translate(-2px,0) scaleY(1.003)}100%{transform:none}}
.dz2-59 .dz-tabs button.ph{color:#b3261e}
.dz2-59 .dz2-bar.x::before,.dz2-59 .dz2-bar.need::before{content:attr(data-g);position:absolute;left:4px;top:50%;transform:translateY(-52%);color:#8c1d16;font:10px "Special Elite",monospace;opacity:0;pointer-events:none;white-space:nowrap;overflow:hidden;max-width:96%}
.dz2-59 .dz2-bar.gh::before{opacity:1}
.dz2-59 .dz2-bar.need::after{content:""}
.dz2-tl{position:absolute;right:10px;bottom:8px;width:120px;height:46px;pointer-events:none;z-index:4;opacity:.9}
.dz2-tl path{fill:none;stroke:#2a2620;stroke-width:2.2;stroke-linecap:round;stroke-dasharray:30;stroke-dashoffset:30}
.dz2-tl path.in{animation:dztl .38s ease-out forwards}.dz2-tl path.on{stroke-dashoffset:0}
.dz2-tl path.fade{transition:opacity 1.2s;opacity:0}
@keyframes dztl{to{stroke-dashoffset:0}}
.dz2-tally .dz-h small{color:#8c1d16;opacity:1}
.dz2-tally .dz2-bar.x{background:repeating-linear-gradient(100deg,#0b0b0b 0 5px,#2a2a2a 5px 6px,#0b0b0b 6px 11px)}
.dz2-tally .dz2-rev{text-decoration:line-through;text-decoration-color:#2a2620aa;text-decoration-thickness:2px}
.dz2-tally .dz2-rev::after{content:" 𝍸";text-decoration:none;display:inline-block;color:#2a2620}
.dz2-pen{position:absolute;pointer-events:none;z-index:6;height:2px;background:repeating-linear-gradient(90deg,#c1121f 0 6px,#c1121f 6px 8px);transform-origin:0 50%;transform:scaleX(0);transition:transform .35s ease-out;opacity:.9}
.dz2-pen.on{transform:scaleX(1)}
.dz2-note{position:absolute;pointer-events:none;z-index:6;color:#c1121f;font:600 13px "Mali",cursive;transform:rotate(-4deg);opacity:0;transition:opacity .25s;white-space:nowrap;text-shadow:0 0 1px #fff8}.dz2-note.on{opacity:1}
.dz2-grader .dz-ph::after{content:"F?";position:absolute;right:-6px;top:-6px;width:34px;height:34px;display:grid;place-items:center;color:#c1121f;border:2.5px solid #c1121f;border-radius:50%;font:700 15px "Mali",cursive;transform:rotate(-12deg);background:#fff8}
.dz2-grader .dz2-v.cx{text-decoration:line-through;text-decoration-color:#c1121f;text-decoration-thickness:2px;opacity:.65;transition:opacity .6s}
.dz2-grader .dz2-fix{display:block;color:#c1121f;font:600 13px/1.5 "Mali",cursive;transform:rotate(-1.5deg);margin:-2px 0 4px 14px;animation:dz2note .8s both}
.dz2-tx{position:relative}
@media(prefers-reduced-motion:reduce){.dz2 .dz-p[data-on],.dz2 .dz2-rev,.dz2 .dz-dial svg,.dz2 .dz-dialS svg{animation:none!important}.dz2-59.gl .dz-fold,.dz2-59 .dz-ph.gl img{animation:none!important}}
body.perf .dz2 .dz-p[data-on],body.perf .dz2 .dz2-rev{animation:none!important}
`;
 document.head.appendChild(s);
}

/* ── helpers ── */
function clauses(text){
 const toks=String(text).replace(/\s+/g,' ').trim().split(' ');
 const out=[];const thEnd=/[\u0E00-\u0E7F”"']$/,thStart=/^[\u0E00-\u0E7F“"']/;
 toks.forEach(t=>{if(!t)return;const prev=out[out.length-1];
  if(prev!==undefined&&!(thEnd.test(prev)&&thStart.test(t)))out[out.length-1]=prev+' '+t;else out.push(t)});
 return out;
}
function toast(el,msg){
 let t=el.querySelector('.dz2-toast');const host=el.querySelector('.dz-stack');
 if(!t){t=document.createElement('div');t.className='dz2-toast';t.setAttribute('role','status');host.appendChild(t)}
 t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2400);
}
const paperOf=(el,i)=>el.querySelectorAll('.dz-p')[i];
const labelOf=a=>{const s=a.querySelector('.dz-h span');return s?s.textContent.trim():''};

/* ── tabs + intel drawer ── */
function tabs(el,p,c){
 const nav=el.querySelector('.dz-tabs'),arts=[...el.querySelectorAll('.dz-p')],btns=[...nav.querySelectorAll('button')];
 const idx={};arts.forEach((a,i)=>{const l=labelOf(a);INTEL.forEach(x=>{if(x.label===l)idx[x.key]=i})});
 c.intelIdx=idx;
 btns.forEach((b,i)=>{const l=b.textContent.trim();if(SHORT[l])b.textContent=SHORT[l];
  if(Object.values(idx).includes(i))b.classList.add('dz2-hid')});
 if(!Object.keys(idx).length)return;
 const N=arts.length,have=INTEL.filter(x=>idx[x.key]!=null),open=have.filter(x=>c.gates[x.key]&&c.gates[x.key].open).length;
 const tray=document.createElement('article');tray.className='dz-p dz2-tray';tray.dataset.i=N;
 const fileNo=(arts[0].querySelector('.dz-h small')||{textContent:''}).textContent.replace(/\s*·.*$/,'');
 tray.innerHTML='<div class="dz-h"><span>INTEL · ถาดเอกสารลับ</span><small>'+esc(fileNo)+' · LEVEL '+open+'</small></div>'+
  have.map(x=>{const g=c.gates[x.key]||{open:false,have:0,need:x.need};const pc=Math.round(100*g.have/g.need);
   return '<button type="button" class="dz2-row'+(g.open?' open':'')+'" data-k="'+x.key+'"'+(g.open?'':' aria-disabled="true"')+'><div class="dz2-stamp2">'+x.tag+'</div><div><b>'+x.en+'</b><small>'+x.th+'</small>'+
   (g.open?'<em>CLEARED · เปิดอ่าน ▸</em>':'<div class="dz2-prog"><i style="width:'+pc+'%"></i></div><em>LOCKED · '+g.have+'/'+g.need+' · '+x.what+'</em>')+'</div></button>'}).join('')+
  '<p class="dz2-hint">สิทธิ์เปิดอ่านได้จากผลเล่นจริง — ชนะ Brawl · เก็บมาสเตอรี · เล่นกับคู่หู/คู่ปรับของตัวละครนี้ · ปลดล็อกครั้งแรกได้รับฝุ่น ✨</p>'+
  '<form class="dz2-code" autocomplete="off"><input type="text" inputmode="text" autocapitalize="none" spellcheck="false" placeholder="รหัสลับ" aria-label="รหัสลับ"><button type="submit">ใช้รหัส</button></form>';
 el.querySelector('.dz-stack').appendChild(tray);
 const tb=document.createElement('button');tb.dataset.p=N;tb.className='dz2-intel';tb.innerHTML='INTEL'+(open?'<i>'+open+'</i>':'');
 nav.appendChild(tb);c.trayIdx=N;
 const cf=tray.querySelector('.dz2-code');if(cf)cf.addEventListener('submit',e=>{e.preventDefault();const i=cf.querySelector('input');if(tryCode(i.value,el))i.value='';else{toast(el,'รหัสไม่ถูกต้อง');i.select()}});
 if(!allOpen()){let got=0;have.forEach(x=>{const g=c.gates[x.key];if(g&&g.open&&!c.special)got+=pay('intel|'+p.name+'|'+x.key,15)});if(got)setTimeout(()=>toast(el,'+'+got+' ฝุ่น ✨ · เปิดเอกสาร INTEL'),1800)}
 tray.querySelectorAll('.dz2-row').forEach(r=>r.addEventListener('click',()=>{
  const k=r.dataset.k,g=c.gates[k];
  if(g&&g.open){const b=nav.querySelector('button[data-p="'+idx[k]+'"]');b&&b.click()}
  else toast(el,'ยังเปิดไม่ได้ · ต้อง '+INTEL.find(x=>x.key===k).what+' อีก '+(g?g.need-g.have:'')+' แต้ม')}));
 /* back link inside each intel paper */
 have.forEach(x=>{const a=arts[idx[x.key]],h=a&&a.querySelector('.dz-h');if(!h)return;
  const b=document.createElement('button');b.type='button';b.className='dz2-bk';b.textContent='‹ INTEL';
  b.addEventListener('click',()=>nav.querySelector('button[data-p="'+N+'"]').click());h.insertBefore(b,h.firstChild)});
}

/* ── ID page: medals ── */
function id(el,p,c){
 const a=paperOf(el,0);if(!a)return;const box=a.querySelector('.dz-id');if(!box)return;
 const M=[];if(c.W>0)M.push('⚔ Brawl ×'+c.W);if(c.st>0)M.push('★ มาสเตอรี '+c.st);if(c.tb>0)M.push('🃏 ' + c.tb);
 const d=document.createElement('div');d.className='dz2-medals';
 d.innerHTML=(M.length?M.map(x=>'<span class="dz2-medal">'+esc(x)+'</span>').join(''):'<span class="dz2-medal e">ยังไม่มีเหรียญ</span>');
 box.parentNode.insertBefore(d,box.nextSibling);
 const cov=el.querySelector('.dz-cover .dz-stamp');
 if(cov){const m={army:'ARMY',sth:'MEDICAL',fem:'49 · F',p48:'ALUMNI',sec:'RESTRICTED'};if(m[c.r[2]])cov.textContent=m[c.r[2]]}
}

/* ── biography as a redacted memo ── */
function bio(el,p,c){
 const art=paperOf(el,1);if(!art||labelOf(art)!=='ชีวประวัติ')return;
 const kids=[...art.children];const memo=kids.find(n=>n.classList&&n.classList.contains('dz-memo'));
 const ps=kids.filter(n=>n.matches&&n.matches('p.dz-type')&&n.style.display!=='none'&&(!memo||kids.indexOf(n)<kids.indexOf(memo)));
 if(!ps.length)return;
 const seg=[];let realN=0;
 ps.forEach((pp,pi)=>{const parts=clauses(pp.textContent);const row=[];
  parts.forEach((t,i)=>{const r=h32(p.name+'|'+pi+'|'+i)%100;
   let kind='v';
   if(c.is59){kind=(pi===0&&i===0)?'v':'x'}
   else if(!(pi===0&&i===0)&&r<46&&realN<4&&t.length>10){kind='r';realN++}
   row.push({t,kind});
   if(!(c.is59)&&r>=46&&r<64&&i<parts.length-1)row.push({t:'',kind:'f',w:5+(r%6)*2})});
  if(c.is59&&row.length){const n=row.length;for(let k=0;k<Math.min(3,n);k++)row.push({t:'',kind:'f',w:8+k*5})}
  seg.push(row)});
 let ri=0;seg.forEach(row=>row.forEach(s=>{if(s.kind==='r'){s.need=WINS_NEED[ri]||8;ri++}}));
 const total=seg.reduce((a,r)=>a+r.filter(s=>s.kind!=='f').length,0);
 const realTotal=seg.reduce((a,r)=>a+r.filter(s=>s.kind==='r').length,0);
 const WE=allOpen()?99:c.W;
 const unlocked=s=>WE>=s.need;
 const opened=seg.reduce((a,r)=>a+r.filter(s=>s.kind==='r'&&unlocked(s)).length,0);
 const nick=c.nick,fileNo=c.fileNo;
 const dn=1+h32(p.name+'d')%27,mo=h32(p.name+'m')%12;
 const GHOST=['STORAGE ROOM','UNCOUNTED','48 + 1','ห้ามลบชื่อ','ไม่มีผู้อนุมัติ'];
 const html=seg.map(row=>'<p class="dz2-par">'+row.map((s,k)=>{
  if(s.kind==='v')return '<span class="dz2-v'+((k+s.t.length)%5===0?' hl':'')+'">'+esc(s.t)+' </span>';
  if(s.kind==='f')return '<i class="dz2-bar x" style="width:'+s.w+'em" data-g="'+GHOST[h32(s.t+k+nick)%GHOST.length]+'" tabindex="0" role="button" aria-label="ข้อความถูกปกปิด"></i> ';
  if(c.is59)return '<i class="dz2-bar x" style="width:'+Math.min(22,Math.max(5,Math.round(s.t.length*.5)))+'em" data-g="'+GHOST[h32(s.t)%GHOST.length]+'" tabindex="0" role="button" aria-label="ข้อความถูกปกปิด"></i> ';
  const w=Math.min(26,Math.max(6,Math.round(s.t.length*.52)));
  return unlocked(s)?'<span class="dz2-v dz2-rev" data-i="'+(s.need)+'">'+esc(s.t)+' </span>'
   :'<button type="button" class="dz2-bar need" style="width:'+w+'em" data-need="'+s.need+'" data-t="'+esc(s.t)+'" aria-label="ปิดผนึก ต้องชนะ Brawl '+s.need+' ครั้ง"></button> ';
 }).join('')+'</p>').join('');
 const done=realTotal>0&&opened===realTotal&&!c.is59;
 const box=document.createElement('div');box.className='dz2-memo';
 box.innerHTML='<div class="dz2-mh"><div><b>ARCHIVE PRIMARY INTEREST</b><i>'+esc(nick)+' / สำเนา '+String(1+h32(p.name+'c')%30).padStart(2,'0')+'</i></div><div class="r"><b>PCM49 ARCHIVE</b><small>Mandatory Review</small><small>Case # '+esc(fileNo.replace(/^0?49-/,'49-'))+'</small><small class="dz2-docn">Document # '+(c.is59?'59/—':opened+'/'+total)+'</small></div></div>'+
  '<div class="dz2-cls"><s>TOP SECRET</s><i>downgraded to SECRET</i></div><div class="dz2-date">'+dn+' '+MON[mo]+' 2569</div>'+
  '<h4>MEMORANDUM FOR THE COMMANDER</h4><p class="re"><b>Re:</b> <u>ประวัติโดยสรุปของ '+esc(nick)+'</u></p>'+
  (c.is59?'':'<button type="button" class="dz2-cmp" aria-pressed="false">ฉบับตัดตอน SANITIZED</button>')+
  '<div class="dz2-body">'+html+'</div>'+
  '<div class="dz2-ft"><div class="box'+(done?' ok':'')+'">'+(c.is59?'NO RECORD':done?'DECLASSIFIED':'PARTIALLY DECLASSIFIED')+'<small>'+(c.is59?'ไม่พบต้นฉบับ':'เปิดแล้ว '+opened+' · ปิดอยู่ '+(realTotal-opened))+' · By R.</small></div><div class="r">'+(done?'FULL COPY':'SANITIZED COPY')+'<br>SENSITIVE INFORMATION DELETED</div></div>';
 art.insertBefore(box,ps[0]);ps.forEach(n=>{n.style.display='none';n.classList.add('dz2-oldp')});
 const wr=box;
 wr.querySelectorAll('.dz2-bar.need').forEach(b=>b.addEventListener('click',()=>{
  const need=+b.dataset.need;toast(el,'บรรทัดนี้ปิดผนึก · ต้องชนะ Brawl ด้วยตัวละครนี้ให้ครบ '+need+' ครั้ง (ตอนนี้ '+c.W+')')}));
 wr.querySelectorAll('.dz2-bar.x').forEach(b=>{b.addEventListener('click',()=>toast(el,c.is59?'ไม่พบข้อมูลต้นฉบับ · ห้ามแก้ไขย้อนหลัง':'ส่วนนี้ไม่มีข้อมูลต้นฉบับในคลัง'));
  b.addEventListener('pointerenter',()=>{if(!c.is59||calm())return;b.classList.add('gh');setTimeout(()=>b.classList.remove('gh'),180)})});
 const cmp=wr.querySelector('.dz2-cmp');
 if(cmp)cmp.addEventListener('click',()=>{const on=!wr.classList.contains('dz2-prev');wr.classList.toggle('dz2-prev',on);cmp.setAttribute('aria-pressed',on);cmp.textContent=on?'ฉบับเต็ม DECLASSIFIED (พรีวิว)':'ฉบับตัดตอน SANITIZED';
  wr.querySelectorAll('.dz2-bar.need').forEach(b=>{b.textContent=on?b.dataset.t:''})});
 c.memo=wr;
 if(!allOpen()){let got=0;seg.forEach(row=>row.forEach(s=>{if(s.kind==='r'&&unlocked(s))got+=pay('bio|'+p.name+'|'+s.need,5)}));if(got)setTimeout(()=>toast(el,'+'+got+' ฝุ่น ✨ · ปลดล็อกบรรทัดใหม่'),1200)}
}

/* ── INTEL pages: case board / associates / observer log ── */
function intelPages(el,p,c){
 INTEL.forEach(x=>{const i=c.intelIdx&&c.intelIdx[x.key];if(i==null)return;
  const a=paperOf(el,i),g=c.gates[x.key];if(!a)return;
  const h=a.querySelector('.dz-h');const kids=[...a.children].filter(n=>n!==h);
  const wrap=document.createElement('div');
  if(!g||!g.open){
   wrap.innerHTML='<p class="dz-type">เอกสารนี้ยังไม่ปลดล็อก · ต้อง '+esc(x.what)+' ('+(g?g.have:0)+'/'+(g?g.need:x.need)+')</p>';
   kids.forEach(n=>n.remove());a.appendChild(wrap);return}
  if(p.betaS)return;
  const old=document.createElement('div');old.className='dz2-fold-old';kids.forEach(n=>old.appendChild(n));
  const seed=h32(p.name+'|'+x.key);
  if(x.key==='case'){
   const title=(old.querySelector('.dz-intel-row b')||{}).textContent||'';
   const C=[['EVIDENCE A',title||'บันทึกหลังภารกิจ'],['WITNESS B','ผู้ให้ปากคำ'],['EVIDENCE C',''],['LOCATION','']];
   wrap.innerHTML='<div class="dz2-board"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="#b3261e" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"><line x1="25" y1="18" x2="75" y2="18" vector-effect="non-scaling-stroke"/><line x1="25" y1="18" x2="30" y2="75" vector-effect="non-scaling-stroke"/><line x1="75" y1="18" x2="70" y2="75" vector-effect="non-scaling-stroke"/><line x1="30" y1="75" x2="70" y2="75" vector-effect="non-scaling-stroke"/></g></svg>'+
    C.map((x2,k)=>'<div class="dz2-card"><small>'+x2[0]+'</small>'+(x2[1]?esc(x2[1].slice(0,60)):'<i class="bk"></i><i class="bk" style="width:70%"></i>')+(k===1?'<i class="bk" style="width:55%"></i>':'')+'</div>').join('')+'</div>';
  }else if(x.key==='relationship'){
   const nodes=[...old.querySelectorAll('.dz-net-node')].slice(0,5);
   const pts=[[50,50],[18,18],[82,18],[18,84],[82,84],[50,92]];
   const me='<div class="dz2-ln me" style="left:50%;top:50%"><small>SUBJECT</small>'+esc(c.cs)+'</div>';
   let svg='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">',els='';
   nodes.forEach((n,k)=>{const P=pts[k+1],syn=n.classList.contains('syn');
    svg+='<line x1="50" y1="50" x2="'+P[0]+'" y2="'+P[1]+'" stroke="'+(syn?'#2f6b3a':'#9b211c')+'" stroke-width="2.4" '+(syn?'':'stroke-dasharray="5 4" ')+'vector-effect="non-scaling-stroke"/>';
    els+='<button type="button" class="dz2-ln '+(syn?'syn':'riv')+'" data-go="'+esc((n.dataset.go||''))+'" style="left:'+P[0]+'%;top:'+P[1]+'%"><small>'+(syn?'SYN':'RIV')+'</small>'+esc((n.querySelector('b')||{}).textContent||'')+'</button>'});
   for(let k=nodes.length+1;k<=Math.min(5,nodes.length+2);k++){const P=pts[k];
    svg+='<line x1="50" y1="50" x2="'+P[0]+'" y2="'+P[1]+'" stroke="#2a2620" stroke-width="1.5" stroke-dasharray="3 5" vector-effect="non-scaling-stroke"/>';
    els+='<div class="dz2-ln un" data-un="1" style="left:'+P[0]+'%;top:'+P[1]+'%" role="button" tabindex="0"><small>UNIDENTIFIED</small>██████</div>'}
   svg+='</svg>';
   wrap.innerHTML='<div class="dz2-links">'+svg+me+els+'</div>';
   wrap.querySelectorAll('[data-un]').forEach(u=>u.addEventListener('click',()=>toast(el,'ไม่สามารถระบุตัวตนได้ · ปกปิดตามคำสั่ง')));
  }else{
   const q=(old.querySelector('.dz2-psy-question,.dz-psy-question')||{}).textContent||'';
   const T=['08:14','11:40','15:05','20:30'];
   const L=['ตรวจสอบผู้อยู่ร่วมเหตุการณ์ก่อนตอบ','ไม่ตอบทันที เว้นจังหวะก่อนตัดสินใจ','ทบทวนคำพูดของตนเองภายหลัง','ถอยห่างเมื่อสถานการณ์ยืดเยื้อ'];
   wrap.innerHTML='<div class="dz2-log">'+T.map((t,k)=>'<div><time>'+t+' · OBS-'+(1000+seed%9000+k)+'</time>'+esc(L[(seed+k)%L.length])+' · ผู้บันทึก <i class="bk"></i></div>').join('')+'</div>'+
    '<div class="dz2-meter"><span>ใจเร็ว</span><u><i style="width:'+(20+seed%60)+'%"></i></u><span>ยึดรายละเอียด</span><u><i style="width:'+(20+(seed>>3)%60)+'%"></i></u><span>รักษาระยะ</span><u><i style="width:'+(20+(seed>>5)%60)+'%"></i></u></div>'+
    (q?'<p class="dz-type"><b>คำถามค้าง:</b> '+esc(q)+'</p>':'');
  }
  a.appendChild(wrap);a.appendChild(old);
  old.querySelectorAll('[data-go]').forEach(()=>{});
 });
}

/* ── special cases ── */
function special(el,p,c){
 if(calm())return;
 const kind=c.is59?'59':c.isTally?'tally':c.type==='grader'?'grader':'';
 if(!kind)return;
 el.classList.add('dz2-odd','dz2-'+kind);
 const tabEl=el.querySelector('.dz-tab'),fold=el.querySelector('.dz-fold');
 const timers=[];const T=(f,ms)=>{const h=setTimeout(()=>{if(!el.isConnected)return;f()},ms);timers.push(h);return h};
 const alive=()=>el.isConnected;
 if(kind==='59'){
  /* wrong numbering */
  const N=el.querySelectorAll('.dz-p').length;
  el.querySelectorAll('.dz-h small').forEach((s,i)=>{s.textContent=s.textContent.replace(/\d+\/\d+$/,(i+1+(i>1?1:0))+'/'+(N-1))});
  /* name fails to resolve */
  const real=tabEl?tabEl.textContent:'#59',seq=['#58','#▓▓','NO RECORD','#60','#5▓',real];
  const loop=()=>{if(!alive())return;let k=0;const step=()=>{if(!alive())return;tabEl.textContent=seq[k];tabEl.classList.toggle('nf',k!==seq.length-1);k++;if(k<seq.length)T(step,k===3?260:90);else tabEl.textContent=real};step();T(loop,6000+Math.random()*7000)};
  T(loop,3500);
  /* frame skips + photo glitch + a tab that isn't there */
  const gl=()=>{if(!alive())return;el.classList.add('gl');const ph=el.querySelector('.dz-ph');ph&&ph.classList.add('gl');T(()=>{el.classList.remove('gl');ph&&ph.classList.remove('gl')},500);T(gl,8000+Math.random()*9000)};
  T(gl,5500);
  const nav=el.querySelector('.dz-tabs');
  const ghostTab=()=>{if(!alive()||!nav)return;const bs=[...nav.querySelectorAll('button:not(.dz2-hid)')],b=bs[1+Math.floor(Math.random()*(bs.length-1))];if(!b)return;const o=b.textContent;b.textContent='๕๙';b.classList.add('ph');T(()=>{b.textContent=o;b.classList.remove('ph')},420);T(ghostTab,12000+Math.random()*9000)};
  T(ghostTab,9000);
 }
 if(kind==='tally'){
  const key='dz2tally';let n=LS.get(key,48);if(n<1||n>48)n=48;
  const mk=document.createElementNS('http://www.w3.org/2000/svg','svg');mk.setAttribute('class','dz2-tl');mk.setAttribute('viewBox','0 0 120 46');mk.setAttribute('aria-hidden','true');
  const stack=el.querySelector('.dz-stack');stack.appendChild(mk);
  const draw=cnt=>{mk.innerHTML='';const groups=Math.floor(cnt/5),rest=cnt%5;let x=3,y=8,line=0;
   const stroke=(d,cl)=>{const pa=document.createElementNS('http://www.w3.org/2000/svg','path');pa.setAttribute('d',d);pa.setAttribute('class',cl||'on');mk.appendChild(pa);return pa};
   const grp=(m,slash)=>{for(let i=0;i<m;i++)stroke('M'+(x+i*5)+','+y+' l0,26');if(slash)stroke('M'+(x-3)+','+(y+22)+' l'+(m*5+4)+',-18');x+=m*5+8;if(x>108){x=3;y+=0}};
   for(let g=0;g<Math.min(groups,5);g++)grp(4,true);if(groups>5){/* too many: scribble */}
   if(rest)grp(rest,false)};
  const cnt=()=>{const s=el.querySelector('.dz-h small');return s};
  const tag=()=>{el.querySelectorAll('.dz-h small').forEach(s=>{if(!s.dataset.o)s.dataset.o=s.textContent;s.textContent='นับแล้ว '+n+'/49 · '+s.dataset.o.replace(/^.*?·\s*/,'')})};
  draw(n);tag();
  c.onTally=()=>{if(!alive())return;n++;
   if(n>=49){/* the last mark appears… then is gone */draw(49);tag();T(()=>{const last=mk.lastElementChild;last&&last.classList.add('fade');T(()=>{n=48;draw(48);tag();LS.set(key,n)},1250)},700)}
   else{draw(n);const last=mk.lastElementChild;if(last){last.setAttribute('class','in')}tag();LS.set(key,n)}};
  /* a stroke draws itself while you read */
  const idle=()=>{if(!alive())return;if(n<48){c.onTally()}T(idle,14000+Math.random()*8000)};T(idle,11000);
 }
 if(kind==='grader'){
  const open=LS.get('dz2g',0)+1;LS.set('dz2g',open);
  const stack=el.querySelector('.dz-stack');
  const NOTES=['ตรวจแล้ว','ใครกำลังอ่านอยู่?','−1','ครั้งที่ '+open+' ที่คุณเปิดแฟ้มนี้','ฉันจำได้','ยังไม่ผ่าน','คุณเขียนเองหรือเปล่า?'];
  const pen=document.createElement('div');pen.className='dz2-pen';const note=document.createElement('div');note.className='dz2-note';stack.appendChild(pen);stack.appendChild(note);
  let last=null,hold=null;
  const mark=t=>{const a=t.closest('.dz-p'),r=t.getBoundingClientRect(),s=stack.getBoundingClientRect();
   pen.style.left=(r.left-s.left)+'px';pen.style.top=(r.bottom-s.top+1)+'px';pen.style.width=Math.min(r.width,260)+'px';pen.classList.remove('on');void pen.offsetWidth;pen.classList.add('on');
   note.textContent=NOTES[h32(t.textContent)%NOTES.length];note.style.left=Math.min(r.left-s.left+Math.min(r.width,260)+8,s.width-150)+'px';note.style.top=(r.top-s.top-20)+'px';note.classList.add('on');
   clearTimeout(hold);hold=setTimeout(()=>{note.classList.remove('on');pen.classList.remove('on')},1800)};
  stack.addEventListener('pointerover',e=>{const t=e.target.closest&&e.target.closest('.dz2-v,.dz-type,.dz-hand');if(!t||t===last||!stack.contains(t))return;last=t;mark(t)});
  /* after a while on the biography the pen corrects a line */
  c.onGrader=i=>{if(i!==1||c._fixed)return;T(()=>{if(!alive())return;const vs=[...el.querySelectorAll('.dz2-v:not(.dz2-rev)')];const v=vs[Math.min(1,vs.length-1)];if(!v||c._fixed)return;c._fixed=1;
    v.classList.add('cx');const f=document.createElement('span');f.className='dz2-fix';f.textContent=pickFix(open);v.parentNode.insertBefore(f,v.nextSibling)},6500)};
 }
 c.cleanup=()=>timers.forEach(clearTimeout);
}
function pickFix(n){const L=['ไม่ใช่แบบนี้ ฉันไม่ได้เขียนไว้อย่างนี้','ถ้าคุณกำลังอ่านอยู่ แปลว่าฉันตรวจยังไม่เสร็จ','บรรทัดนี้ไม่ใช่ของฉัน','คุณเปิดมาอีกแล้ว'];return L[n%L.length]}

/* ── public ── */
const CTX=new WeakMap();
function enhance(el,p,c){
 css();
 const gates={};INTEL.forEach(x=>{gates[x.key]=gate(x.key,c)});
 c=Object.assign({},c,{gates,nick:String(p.pcm&&p.real?p.real:p.name).split(' ')[0]});
 el.classList.add('dz2');el.dataset.stat=String(c.t==null?0:c.t);el.classList.add('dz2-r-'+c.r[2]);
 CTX.set(el,c);
 tabs(el,p,c);id(el,p,c);bio(el,p,c);intelPages(el,p,c);special(el,p,c);
}
function onGo(el,i){
 const c=CTX.get(el);if(!c)return;
 const nav=el.querySelector('.dz-tabs');if(!nav)return;
 const intelIdxs=Object.values(c.intelIdx||{});
 const tb=nav.querySelector('.dz2-intel');
 if(tb)tb.classList.toggle('on',i===c.trayIdx||intelIdxs.includes(i));
 const on=nav.querySelector('button.on:not(.dz2-hid)')||tb;
 if(on&&on.scrollIntoView&&!calm())try{on.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}catch(e){}
 else if(on)try{nav.scrollLeft=on.offsetLeft-40}catch(e){}
 if(c.onTally)c.onTally();
 if(c.onGrader)c.onGrader(i);
}
window.DZ2={gate,enhance,onGo};
})();
