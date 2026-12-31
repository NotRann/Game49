/* เกม 49 · folder v2 — layered on top of dossier.js (loads after it; if this file is missing the old folder still works).
   • horizontal tab strip
   • biography as a redacted memo (clearance earned from Brawl wins)
   • per-stat open / reveal animations, class covers, medals
   • uncanny special cases: #59, Tally, Grader */
(function(){'use strict';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const calm=()=>{try{return document.body.classList.contains('perf')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ST=['วิชาการ','กำลังกาย','ความเป็นทหาร','สังคม','การทำงาน'];
const SHORT={'ประจำตัว':'ประจำตัว','ชีวประวัติ':'ชีวะ','ผลประเมิน':'ประเมิน','อุปกรณ์':'อุปกรณ์','บันทึกภาคสนาม':'ภาคสนาม','ร่าง':'ร่าง'};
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
/* tolerant match: phone keyboards add capitals / spaces / full-width characters */
function codeOK(v){const t=String(v||'').normalize('NFKC').replace(/[\u200b-\u200f\u2060\ufeff\s\-_.·]/g,'').toLowerCase();return t===CODE}
function tryCode(v,fromEl){
 if(!codeOK(v))return false;
 LS.set('dz2_all',true);
 const el=fromEl||document.querySelector('#stage .dz2');
 if(el){toast(el,'รหัสถูกต้อง · ปลดล็อกทุกแฟ้มและทุกบรรทัดที่ถูกปกปิด');const c=CTX.get(el);
  if(c&&c.p)setTimeout(()=>{try{window.show&&window.show(c.p.i)}catch(e){}},900)}
 return true;
}
let seqBuf='';
document.addEventListener('keydown',e=>{
 const t=e.target;
 if(t&&t.tagName==='INPUT'&&e.key==='Enter'){if(!t.closest('.dz2-code'))tryCode(t.value);return}
 if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
 if(e.key&&e.key.length===1){seqBuf=(seqBuf+e.key.toLowerCase()).slice(-CODE.length);if(seqBuf===CODE){seqBuf='';tryCode(CODE)}}
},true);
/* never touch the text: the game's own 🔑 box (Dev Console, same code) must still read it */
document.addEventListener('change',e=>{const t=e.target;if(t&&t.tagName==='INPUT'&&!t.closest('.dz2-code'))tryCode(t.value)},true);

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
.dz2-hint{font-size:12px;opacity:.7;margin:10px 0 0}
/* memo */
.dz2-memo{font-family:"Special Elite","Sarabun",monospace;margin-bottom:12px;position:relative}
.dz2-mh{display:flex;justify-content:space-between;gap:10px;font-size:11px;border-bottom:1px solid #0003;padding-bottom:6px}
.dz2-mh b{display:block;letter-spacing:.07em;font-size:12.5px}.dz2-mh i{font-family:"Mali",cursive;color:#1f3d8a;font-size:12px}.dz2-mh .r{text-align:right}.dz2-mh .r small{display:block}
.dz2-memo h4{margin:8px 0 2px;font-size:14px;letter-spacing:.08em}.dz2-memo .re{margin:0 0 10px;font-size:13px;font-family:"Sarabun",sans-serif}
.dz2-par{margin:0 0 12px;font:14.5px/1.95 "Sarabun",sans-serif;text-align:left}
.dz2-v{background-image:none}
.dz2-left{margin:4px 0 0;padding-top:8px;border-top:1px dashed #0004;font:13px/1.6 "Sarabun",sans-serif}.dz2-left.ok{color:#2f6b3a}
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
.dz2-ft{display:flex;justify-content:space-between;align-items:flex-end;gap:8px;margin-top:6px;font-size:10.5px}
.dz2-ft .box{border:2px solid #2a2620;padding:3px 8px;font-weight:700;letter-spacing:.05em;line-height:1.5}.dz2-ft .box small{display:block;font-weight:400;font-size:9.5px}
.dz2-ft .box.ok{color:#2f6b3a;border-color:#2f6b3a;transform:rotate(-3deg)}
.dz2-ft .r{text-align:right;opacity:.75}
.dz2-toast{position:absolute;left:12px;right:12px;bottom:12px;z-index:9;background:#1b1b1b;color:#f3ecdc;font:12.5px "Sarabun",sans-serif;padding:9px 12px;border-left:4px solid #b3261e;opacity:0;transform:translateY(8px);transition:.25s;pointer-events:none}.dz2-toast.on{opacity:1;transform:none}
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
function tabs(el){el.querySelectorAll('.dz-tabs button').forEach(b=>{const l=b.textContent.trim();if(SHORT[l])b.textContent=SHORT[l]})}

/* ── ID page: medals ── */
function id(el,p,c){
 const a=paperOf(el,0);if(!a)return;const box=a.querySelector('.dz-id');if(!box)return;
 const M=[];if(c.W>0)M.push('⚔ Brawl ×'+c.W);if(c.st>0)M.push('★ มาสเตอรี '+c.st);if(c.tb>0)M.push('🃏 ' + c.tb);
 if(M.length){const d=document.createElement('div');d.className='dz2-medals';d.innerHTML=M.map(x=>'<span class="dz2-medal">'+esc(x)+'</span>').join('');box.parentNode.insertBefore(d,box.nextSibling)}
 const cov=el.querySelector('.dz-cover .dz-stamp');
 if(cov){const m={army:'ARMY',sth:'MEDICAL',fem:'49 · F',p48:'ALUMNI',sec:'RESTRICTED'};if(m[c.r[2]])cov.textContent=m[c.r[2]]}
}

/* ── biography: some lines are sealed until this person has won often enough. Which ones, and from how many wins, follows from the name and the text and never changes ──
   plan() is the only place that decides it: the paper below, the ledger and the index of the archive (DZ2.needs) all ask here */
function plan(name,paras,is59){const seg=[];let real=0,ri=0;
 paras.forEach((tx,pi)=>{const parts=clauses(tx),row=[];parts.forEach((t,i)=>{const r=h32(name+'|'+pi+'|'+i)%100;let kind='v';
   if(is59)kind=(pi===0&&i===0)?'v':'x';else if(!(pi===0&&i===0)&&r<46&&real<4&&t.length>10){kind='r';real++}
   row.push({t,kind})});
  if(is59&&row.length){const n=row.length;for(let k=0;k<Math.min(3,n);k++)row.push({t:'',kind:'f',w:8+k*5})}
  seg.push(row)});
 seg.forEach(row=>row.forEach(s=>{if(s.kind==='r')s.need=WINS_NEED[ri++]||8}));return seg}
const needs=(p,paras)=>p.name==='#59'?[]:plan(p.name,paras,false).flat().filter(s=>s.kind==='r').map(s=>s.need);
function bio(el,p,c){
 const art=paperOf(el,1);if(!art||labelOf(art)!=='ชีวประวัติ')return;
 const kids=[...art.children];const memo=kids.find(n=>n.classList&&n.classList.contains('dz-memo'));
 const ps=kids.filter(n=>n.matches&&n.matches('p.dz-type')&&n.style.display!=='none'&&(!memo||kids.indexOf(n)<kids.indexOf(memo)));
 if(!ps.length)return;
 const seg=plan(p.name,ps.map(n=>n.textContent),c.is59);
 /* a variant: only its statement. The sentence made from its data stays counted, so what was earned is earned */
 const shown=(window.DZ_VAR||{})[p.name]&&seg.length>1?seg.slice(1):seg;
 const total=shown.reduce((a,r)=>a+r.filter(s=>s.kind!=='f').length,0);
 const realTotal=shown.reduce((a,r)=>a+r.filter(s=>s.kind==='r').length,0);
 const WE=allOpen()?99:c.W;
 const unlocked=s=>WE>=s.need;
 const opened=shown.reduce((a,r)=>a+r.filter(s=>s.kind==='r'&&unlocked(s)).length,0);
 const nick=c.nick,fileNo=c.fileNo;
 const GHOST=['STORAGE ROOM','UNCOUNTED','48 + 1','ห้ามลบชื่อ','ไม่มีผู้อนุมัติ'];
 const html=shown.map(row=>'<p class="dz2-par">'+row.map((s,k)=>{
  if(s.kind==='v')return '<span class="dz2-v">'+esc(s.t)+' </span>';
  if(s.kind==='f')return '<i class="dz2-bar x" style="width:'+s.w+'em" data-g="'+GHOST[h32(s.t+k+nick)%GHOST.length]+'" tabindex="0" role="button" aria-label="ข้อความถูกปกปิด"></i> ';
  if(c.is59)return '<i class="dz2-bar x" style="width:'+Math.min(22,Math.max(5,Math.round(s.t.length*.5)))+'em" data-g="'+GHOST[h32(s.t)%GHOST.length]+'" tabindex="0" role="button" aria-label="ข้อความถูกปกปิด"></i> ';
  const w=Math.min(26,Math.max(6,Math.round(s.t.length*.52)));
  return unlocked(s)?'<span class="dz2-v dz2-rev" data-i="'+(s.need)+'">'+esc(s.t)+' </span>'
   :'<button type="button" class="dz2-bar need" style="width:'+w+'em" data-need="'+s.need+'" aria-label="ปิดผนึก ต้องชนะ Brawl '+s.need+' ครั้ง"></button> ';
 }).join('')+'</p>').join('');
 const done=realTotal>0&&opened===realTotal&&!c.is59;
 const box=document.createElement('div');box.className='dz2-memo';
 const nx=shown.flat().filter(s=>s.kind==='r'&&!unlocked(s)).map(s=>s.need)[0];
 box.innerHTML=c.is59?'<div class="dz2-mh"><div><b>ไม่พบเจ้าของแฟ้ม</b><i>'+esc(nick)+'</i></div><div class="r"><small class="dz2-docn">Document # 59/—</small></div></div><div class="dz2-body">'+html+'</div><div class="dz2-ft"><div class="box">NO RECORD<small>ไม่พบต้นฉบับ</small></div></div>':
  '<div class="dz2-body">'+html+'</div>'+(realTotal?'<p class="dz2-left'+(done?' ok':'')+'">'+(done?'<b>เปิดครบทุกบรรทัดแล้ว</b>':'<b>เปิดแล้ว '+opened+' จาก '+realTotal+' บรรทัด</b> <span>บรรทัดถัดไปเปิดเมื่อชนะ Brawl ด้วยตัวละครนี้ครบ '+nx+' ครั้ง (ตอนนี้ '+c.W+')</span>')+'</p>':'');
 art.insertBefore(box,ps[0]);ps.forEach(n=>{n.style.display='none';n.classList.add('dz2-oldp')});
 const wr=box;
 wr.querySelectorAll('.dz2-bar.need').forEach(b=>b.addEventListener('click',()=>{
  const need=+b.dataset.need;DZ.snd('lock');toast(el,'บรรทัดนี้ปิดผนึก · ต้องชนะ Brawl ด้วยตัวละครนี้ให้ครบ '+need+' ครั้ง (ตอนนี้ '+c.W+')')}));
 wr.querySelectorAll('.dz2-bar.x').forEach(b=>{b.addEventListener('click',()=>toast(el,c.is59?'ไม่พบข้อมูลต้นฉบับ · ห้ามแก้ไขย้อนหลัง':'ส่วนนี้ไม่มีข้อมูลต้นฉบับในคลัง'));
  b.addEventListener('pointerenter',()=>{if(!c.is59||calm())return;b.classList.add('gh');setTimeout(()=>b.classList.remove('gh'),180)})});
 c.memo=wr;
 if(!allOpen()){let got=0;seg.forEach(row=>row.forEach(s=>{if(s.kind==='r'&&unlocked(s))got+=pay('bio|'+p.name+'|'+s.need,5)}));if(got)setTimeout(()=>toast(el,'+'+got+' ฝุ่น ✨ · ปลดล็อกบรรทัดใหม่'),1200)}
}

const seals=()=>LS.get('dz2_seals',[]);/* kept from the observer file, which is out of the game for now; nothing writes to it */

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
  const ghostTab=()=>{if(!alive()||!nav)return;const bs=[...nav.querySelectorAll('button:not(.dz2-hid)')],b=bs[1+Math.floor(Math.random()*(bs.length-1))];if(!b)return;const o=b.innerHTML;b.textContent='๕๙';b.classList.add('ph');T(()=>{b.innerHTML=o;b.classList.remove('ph')},420);T(ghostTab,12000+Math.random()*9000)};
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
 c=Object.assign({},c,{nick:String(p.pcm&&p.real?p.real:p.name).split(' ')[0]});
 el.classList.add('dz2');el.dataset.stat=String(c.t==null?0:c.t);el.classList.add('dz2-r-'+c.r[2]);
 CTX.set(el,c);
 tabs(el);id(el,p,c);bio(el,p,c);special(el,p,c);
}
function onGo(el,i){
 const c=CTX.get(el);if(!c)return;
 const nav=el.querySelector('.dz-tabs');if(!nav)return;
 const on=nav.querySelector('button.on');
 if(on)try{const L=Math.max(0,on.offsetLeft-(nav.clientWidth-on.offsetWidth)/2);if(nav.scrollTo&&!calm())nav.scrollTo({left:L,behavior:'smooth'});else nav.scrollLeft=L}catch(e){}
 if(c.onTally)c.onTally();
 if(c.onGrader)c.onGrader(i);
}
/* read only, for the index of the archive (js/archive_data.js) */
window.DZ2={enhance,onGo,all:allOpen,paid,seals,needs};
})();
