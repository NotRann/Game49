/* audio.js — menu/battle/season music (shuffled per open) + UI sound effects + mute toggle */
(()=>{
const BLOB={menu1:'239621e4cb6fad047c3a1a7ec676e823',menu2:'18fc64685046f120b1d2f419da7ed978',menu3:'c62c86241074e5f1c080c507371c29f0',battle1:'243b132195d47a708af1c6e558ef0035',battle2:'c655ca44b8e005b1335a28e2a04ab0ae',battle3:'47f22b21a03ca183493a76454a95a750',story1:'a2ad57d831463c68bd8a6b8fc64b69ba',xmas:'4ba0ba9c10030bdb828c58d778cd6075',tap:'8e431306eab21fabc1bdf242165051e5',back:'36665784bbbba78b42c11176a5352d36',folder:'f2abe23f44775a8734eb03acc8ec9bda',locked:'325a3edc31758d9914b9d4ebd57f2396',unlock:'768cc672e1ef0277aef1b5ca887db4e2',whoosh:'70508b2989bf7f589c16b22d69b988be',shimmer:'ee053d09faa6e3bdf9e6a77ea68bd637'};
const GH=/github\.io$|^localhost$|^127\./.test(location.hostname)||location.protocol==='file:';
const src=k=>GH?'audio/'+k+'.mp3':'/_blob/'+BLOB[k];
const POOL={menu:['menu1','menu2','menu3','menu4','menu5','menu6','menu7','menu8','menu9'],battle:['battle1','battle2','battle3','battle4','battle5','battle6','battle7'],xmas:['xmas'],story:['story1','story2'],arcade:['arcade1']};
const AV=k=>GH||!!BLOB[k];
if(GH){const have=new Set(Object.values(POOL).flat());['menu','battle','story','xmas','arcade'].forEach(g=>{for(let n=1;n<=12;n++){const k=g+n;if(have.has(k))continue;fetch('audio/'+k+'.mp3',{method:'HEAD'}).then(r=>{if(r.ok&&!POOL[g].includes(k))POOL[g].push(k)}).catch(()=>{})}})}
const MV=.32,SV=.55;
let muted=false;try{muted=localStorage.getItem('a49mute')==='1'}catch(e){}
let started=false,ctx=null,cur=null,last={};
const fade=(a,to,ms,done)=>{const from=a.volume,t0=performance.now();const step=()=>{const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k<1)requestAnimationFrame(step);else done&&done()};step()};
const poolOf=c=>(c==='arcade'?POOL.battle.concat(POOL.arcade):POOL[c]).filter(AV);
const pick=c=>{let P=poolOf(c);if(!P.length)P=poolOf('menu');let k=P[Math.floor(Math.random()*P.length)];if(P.length>1&&k===last[c])k=P[(P.indexOf(k)+1)%P.length];last[c]=k;return k};
function playCtx(c){ctx=c;const old=cur;if(old){fade(old,0,700,()=>{old.pause()})}if(muted||!started){cur=null;return}
 const a=new Audio(src(pick(c)));a.volume=0;a.preload='auto';a.onended=()=>{if(ctx===c&&cur===a)playCtx(c)};a.play().then(()=>fade(a,MV,900)).catch(()=>{if(cur===a){cur=null;ctx=null}});cur=a}
const PG=(location.pathname.match(/(dungeon|lanewar|lastink|xmas)\.html/)||[])[1],PGC={dungeon:'battle',lanewar:'battle',lastink:'story',xmas:'xmas'}[PG];
let ARC=false;const now=()=>{if(PGC)return PGC;if(document.body.classList.contains('tcg-open'))return 'xmas';const ar=document.getElementById('arena');if(!ar||ar.hidden){ARC=false;return 'menu'}if(document.querySelector('#arena .nh-mini'))ARC=true;else if(document.querySelector('#arena .nh'))ARC=false;if(document.querySelector('#arena .nh-story'))return 'story';return ARC?'arcade':'battle'};
setInterval(()=>{if(!started)return;const c=now();if(c!==ctx)playCtx(c)},600);
const cache={};function sfx(k){if(muted||!started||!BLOB[k])return;try{const b=cache[k]||(cache[k]=new Audio(src(k)));const a=b.cloneNode();a.volume=SV;a.play().catch(()=>{})}catch(e){}}
window.A49={sfx,get ok(){return started&&!muted}};
const start=()=>{if(muted)return;if(!started){started=true;playCtx(now());return}if(!cur||cur.paused)playCtx(now())};
['pointerdown','pointerup','click','touchend','keydown'].forEach(t=>addEventListener(t,start,{capture:true,passive:true}));
const CL='button,a,[role="button"],[onclick],.thumb,[data-pn],[data-pk],[data-a],[data-v],summary,label';
document.addEventListener('click',e=>{if(e.target.closest('#a49m'))return;const t=e.target,el=t.closest(CL);if(!el)return;
 const txt=((el&&(el.getAttribute('aria-label')||el.textContent))||'').trim().slice(0,24),cls=((el&&el.className)||'')+'';
 if(t.closest('.lk,.locked,[aria-disabled="true"],[disabled]')||/^🔒/.test(txt))return sfx('locked');
 if(/กลับ|^‹|^✕|^×|ปิด|^back|^close/i.test(txt)||/back|close|\bx\b/i.test(cls))return sfx('back');
 
 sfx('tap')},true);
new MutationObserver(M=>{if(!started||muted)return;for(const m of M)for(const n of m.addedNodes){if(n.nodeType!==1)continue;const c=(n.className||'')+'';if(/toast|ach|unl|reward|tcg-st/i.test(c)&&/ปลดล็อก|unlock|ได้รับ/i.test(n.textContent||'')){sfx('unlock');return}}}).observe(document.documentElement,{childList:true,subtree:true});
const btn=()=>{let b=document.getElementById('a49m');if(!b){b=document.createElement('button');b.id='a49m';b.type='button';b.onclick=()=>{muted=!muted;try{localStorage.setItem('a49mute',muted?'1':'0')}catch(e){}if(muted){if(cur){const a=cur;fade(a,0,300,()=>a.pause());cur=null}}else{started=true;ctx=null}upd()};document.body.appendChild(b)}const upd=()=>{b.textContent=muted?'🔇':'🔊';b.setAttribute('aria-label',muted?'เปิดเสียง':'ปิดเสียง')};upd()};
const st=document.createElement('style');st.textContent='#a49m{position:fixed;left:12px;bottom:12px;z-index:2147483000;width:40px;height:40px;border-radius:50%;border:1px solid #ffffff33;background:#0b0d10cc;color:#fff;font-size:18px;line-height:1;cursor:pointer;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}#a49m:focus-visible{outline:2px solid #fbbf24}';
document.head.appendChild(st);
if(document.body)btn();else addEventListener('DOMContentLoaded',btn);
document.addEventListener('visibilitychange',()=>{if(!cur)return;document.hidden?cur.pause():(!muted&&cur.play().catch(()=>{}))});
})();
