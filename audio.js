/* audio.js — menu/battle/season music (shuffled per open) + UI sound effects + mini music player */
(()=>{
const BLOB={menu1:'239621e4cb6fad047c3a1a7ec676e823',menu2:'18fc64685046f120b1d2f419da7ed978',menu3:'c62c86241074e5f1c080c507371c29f0',battle1:'243b132195d47a708af1c6e558ef0035',battle2:'c655ca44b8e005b1335a28e2a04ab0ae',battle3:'47f22b21a03ca183493a76454a95a750',story1:'a2ad57d831463c68bd8a6b8fc64b69ba',xmas:'4ba0ba9c10030bdb828c58d778cd6075',tap:'8e431306eab21fabc1bdf242165051e5',back:'36665784bbbba78b42c11176a5352d36',folder:'f2abe23f44775a8734eb03acc8ec9bda',locked:'325a3edc31758d9914b9d4ebd57f2396',unlock:'768cc672e1ef0277aef1b5ca887db4e2',whoosh:'70508b2989bf7f589c16b22d69b988be',shimmer:'ee053d09faa6e3bdf9e6a77ea68bd637'};
const GH=/github\.io$|^localhost$|^127\./.test(location.hostname)||location.protocol==='file:';
const src=k=>GH?'audio/'+k+'.mp3':'/_blob/'+BLOB[k];
const POOL={menu:['menu1','menu2','menu3','menu4','menu5','menu6','menu7','menu8','menu9','menu10'],battle:['battle1','battle2','battle3','battle4','battle5','battle6','battle7','battle8','battle9'],xmas:['xmas'],story:['story1','story2','story3','story4'],arcade:['arcade1']};
const AV=k=>GH||!!BLOB[k];
if(GH){const have=new Set(Object.values(POOL).flat());['menu','battle','story','xmas','arcade'].forEach(g=>{for(let n=1;n<=12;n++){const k=g+n;if(have.has(k))continue;fetch('audio/'+k+'.mp3',{method:'HEAD'}).then(r=>{if(r.ok&&!POOL[g].includes(k))POOL[g].push(k)}).catch(()=>{})}})}
const LSa=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
let MV=+(LSa('a49vol')||.32),SV=.55,muted=LSa('a49pause')==='1'||LSa('a49mute')==='1',sfxOn=LSa('a49sfx')!=='0'&&LSa('a49mute')!=='1',curK='',hist=[];
let started=false,ctx=null,cur=null,last={};
const fade=(a,to,ms,done)=>{const from=a.volume,t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)requestAnimationFrame(step);else done&&done()};step()};
const poolOf=c=>(c==='arcade'?POOL.battle.concat(POOL.arcade):POOL[c]).filter(AV);
const pick=c=>{let P=poolOf(c);if(!P.length)P=poolOf('menu');let k=P[Math.floor(Math.random()*P.length)];if(P.length>1&&k===last[c])k=P[(P.indexOf(k)+1)%P.length];last[c]=k;return k};
function playCtx(c,force){ctx=c;const old=cur;if(old){fade(old,0,700,()=>{old.pause()})}if(muted||!started){cur=null;UI();return}
 const k=force||pick(c);if(curK&&!force)hist.push(curK);curK=k;const a=new Audio(src(k));a.volume=0;a.preload='auto';a.onended=()=>{if(ctx===c&&cur===a)playCtx(c)};a.play().then(()=>fade(a,MV,900)).catch(()=>{if(cur===a){cur=null;ctx=null;UI()}});cur=a;UI()}
const PG=(location.pathname.match(/(dungeon|lanewar|lastink|xmas)\.html/)||[])[1],PGC={dungeon:'battle',lanewar:'battle',lastink:'story',xmas:'xmas'}[PG];
let ARC=false;const now=()=>{if(PGC)return PGC;if(document.body.classList.contains('tcg-open'))return 'xmas';const ar=document.getElementById('arena');if(!ar||ar.hidden){ARC=false;return 'menu'}if(document.querySelector('#arena .nh-mini'))ARC=true;else if(document.querySelector('#arena .nh'))ARC=false;if(document.querySelector('#arena .nh-story'))return 'story';return ARC?'arcade':'battle'};
setInterval(()=>{if(!started)return;const c=now();if(c!==ctx)playCtx(c)},600);
const cache={};function sfx(k){if(!sfxOn||!started||!BLOB[k])return;try{const b=cache[k]||(cache[k]=new Audio(src(k)));const a=b.cloneNode();a.volume=SV;a.play().catch(()=>{})}catch(e){}}
window.A49={sfx,get ok(){return started&&sfxOn}};
const start=e=>{if(e&&e.target&&e.target.closest&&e.target.closest('#a49p'))return;if(!started){started=true;if(!muted)playCtx(now());UI();return}if(!muted&&(!cur||cur.paused))playCtx(now())};
['pointerdown','pointerup','click','touchend','keydown'].forEach(t=>addEventListener(t,start,{capture:true,passive:true}));
const CL='button,a,[role="button"],[onclick],.thumb,[data-pn],[data-pk],[data-a],[data-v],summary,label';
document.addEventListener('click',e=>{if(e.target.closest('#a49p'))return;const t=e.target,el=t.closest(CL);if(!el)return;
 const txt=((el&&(el.getAttribute('aria-label')||el.textContent))||'').trim().slice(0,24),cls=((el&&el.className)||'')+'';
 if(t.closest('.lk,.locked,[aria-disabled="true"],[disabled]')||/^🔒/.test(txt))return sfx('locked');
 if(/กลับ|^‹|^✕|^×|ปิด|^back|^close/i.test(txt)||/back|close|\bx\b/i.test(cls))return sfx('back');
 
 sfx('tap')},true);
new MutationObserver(M=>{if(!started||!sfxOn)return;for(const m of M)for(const n of m.addedNodes){if(n.nodeType!==1)continue;const c=(n.className||'')+'';if(/toast|ach|unl|reward|tcg-st/i.test(c)&&/ปลดล็อก|unlock|ได้รับ/i.test(n.textContent||'')){sfx('unlock');return}}}).observe(document.documentElement,{childList:true,subtree:true});
const NM=k=>{const m=/^([a-z]+)(\d*)$/.exec(k||'');if(!m)return '—';const T={menu:'Menu',battle:'Battle',story:'Story',xmas:'Winter',arcade:'Arcade'}[m[1]]||m[1];return T+(m[2]?' '+m[2]:'')};
const CX={menu:'เมนูหลัก',battle:'แบทเทิล',story:'เนื้อเรื่อง',xmas:'Season 0',arcade:'อาร์เคด'};
let P=null;
function UI(){if(!P)return;const on=!!cur&&!muted;P.classList.toggle('on',on);P.querySelector('.ap-t').textContent=muted?'หยุดเพลงไว้':started?NM(curK):'แตะที่ใดก็ได้เพื่อเริ่มเพลง';P.querySelector('.ap-c').textContent=(CX[ctx||now()]||'')+(poolOf(ctx||now()).length>1?' · สุ่ม '+poolOf(ctx||now()).length+' เพลง':'');P.querySelector('[data-a=pp]').textContent=muted?'▶':'❚❚';P.querySelector('[data-a=pp]').setAttribute('aria-label',muted?'เล่นเพลง':'หยุดเพลง');P.querySelector('[data-a=sfx]').textContent=sfxOn?'🔔 เสียงปุ่ม':'🔕 เสียงปุ่ม';P.querySelector('[data-a=sfx]').setAttribute('aria-pressed',sfxOn);P.querySelector('input').value=Math.round(MV*100)}
const mk=()=>{if(P)return;P=document.createElement('div');P.id='a49p';
 P.innerHTML='<button class="ap-b" data-a="tg" aria-label="เครื่องเล่นเพลง" aria-expanded="false"><i></i><i></i><i></i></button><div class="ap-pn" role="dialog" aria-label="เครื่องเล่นเพลง"><div class="ap-hd"><div><b class="ap-t"></b><small class="ap-c"></small></div><button data-a="x" aria-label="ปิด">✕</button></div><div class="ap-ct"><button data-a="pv" aria-label="เพลงก่อนหน้า">⏮</button><button data-a="pp" class="ap-pp"></button><button data-a="nx" aria-label="เพลงถัดไป">⏭</button></div><label class="ap-v"><span>🔈</span><input type="range" min="0" max="100" aria-label="ความดังเพลง"><span>🔊</span></label><button data-a="sfx" class="ap-s"></button></div>';
 document.body.appendChild(P);
 const open=v=>{P.classList.toggle('open',v);P.querySelector('[data-a=tg]').setAttribute('aria-expanded',v)};
 P.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;started=true;
  if(a==='tg')open(!P.classList.contains('open'));
  else if(a==='x')open(false);
  else if(a==='pp'){muted=!muted;LSa('a49pause',muted?'1':'0');LSa('a49mute','0');if(muted){if(cur){const x=cur;fade(x,0,300,()=>x.pause());cur=null}}else playCtx(now())}
  else if(a==='nx'){if(muted){muted=false;LSa('a49pause','0')}playCtx(now())}
  else if(a==='pv'){if(muted){muted=false;LSa('a49pause','0')}const k=hist.pop();if(k){const c=curK;playCtx(now(),k);hist.length&&hist[hist.length-1]===c||0}else if(cur){cur.currentTime=0}}
  else if(a==='sfx'){sfxOn=!sfxOn;LSa('a49sfx',sfxOn?'1':'0');LSa('a49mute','0')}
  UI()});
 P.querySelector('input').addEventListener('input',e=>{MV=e.target.value/100;LSa('a49vol',MV);if(cur)cur.volume=MV});
 document.addEventListener('pointerdown',e=>{if(P.classList.contains('open')&&!e.target.closest('#a49p'))open(false)},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
 UI()};
document.addEventListener('visibilitychange',()=>{if(!cur)return;document.hidden?cur.pause():(!muted&&cur.play().catch(()=>{}))});
const st=document.createElement('style');st.textContent='#a49p{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;font:14px/1.3 system-ui,sans-serif;color:#fff}#a49p button{font:inherit;color:inherit;cursor:pointer}#a49p .ap-b{width:44px;height:44px;border-radius:50%;border:1px solid #ffffff33;background:#0b0d10d9;display:flex;align-items:flex-end;justify-content:center;gap:3px;padding:0 0 13px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}#a49p .ap-b i{width:4px;height:6px;border-radius:2px;background:#f2a93b}#a49p.on .ap-b i{animation:apEq 1s ease-in-out infinite}#a49p.on .ap-b i:nth-child(2){animation-delay:.25s}#a49p.on .ap-b i:nth-child(3){animation-delay:.5s}@keyframes apEq{50%{height:18px}}#a49p:not(.on) .ap-b i{background:#9aa3ad}#a49p .ap-pn{display:none;position:absolute;left:0;bottom:54px;width:min(300px,calc(100vw - 24px));background:#0b0d10f0;border:1px solid #ffffff26;border-radius:14px;padding:12px 14px;box-shadow:0 12px 30px #0008;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}#a49p.open .ap-pn{display:block}#a49p .ap-hd{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}#a49p .ap-hd b{display:block;font-size:16px}#a49p .ap-hd small{display:block;opacity:.65;font-size:12px;margin-top:2px}#a49p .ap-hd button{background:none;border:0;opacity:.7;width:32px;height:32px}#a49p .ap-ct{display:flex;justify-content:center;gap:14px;margin:12px 0 8px}#a49p .ap-ct button{width:44px;height:44px;border-radius:50%;border:1px solid #ffffff2e;background:#ffffff12;font-size:16px}#a49p .ap-ct .ap-pp{width:52px;height:52px;background:#f2a93b;color:#111;border:0;font-weight:700}#a49p .ap-v{display:flex;align-items:center;gap:8px;margin:4px 0 10px}#a49p .ap-v input{flex:1;accent-color:#f2a93b;height:28px}#a49p .ap-s{width:100%;min-height:40px;border-radius:10px;border:1px solid #ffffff26;background:#ffffff0d}#a49p .ap-s[aria-pressed=false]{opacity:.6}#a49p button:focus-visible,#a49p input:focus-visible{outline:2px solid #f2a93b;outline-offset:2px}@media (prefers-reduced-motion:reduce){#a49p.on .ap-b i{animation:none;height:12px}}';
document.head.appendChild(st);
if(document.body)mk();else addEventListener('DOMContentLoaded',mk);
})();
