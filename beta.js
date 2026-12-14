/* beta.js — 🧪 BETA roster: PCM49 (card-only) + PCM50 from the card game, playable, no stats, fixed random kit */
(function(){
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const cp=o=>JSON.parse(JSON.stringify(o));
let BETA=[];
function build(){
 const RGP=G('RGP'),PEOPLE=G('PEOPLE'),BRK=G('BR_K'),BRC=G('BR_CLASS'),T=window.TCG;
 if(!RGP||!PEOPLE||!BRK||!T||!T.pool)return false;
 const pool=Object.values(T.pool()||{}).filter(e=>(e.set==='B49'&&/^W/.test(e.k))||e.set==='P50');
 if(!pool.length)return false;
 const donors=PEOPLE.filter(p=>BRK[p.name]);
 pool.forEach(e=>{
  if(RGP.some(q=>q.name===e.n))return;
  const h=h32(e.n),A=donors[h%donors.length],B=donors[(h>>>8)%donors.length],C=donors[(h>>>16)%donors.length];
  const kA=BRK[A.name],kit=Object.assign(cp(kA),{t:'Beta Recruit',wp:cp(kA.wp),ab:cp(BRK[B.name].ab),ul:cp(BRK[C.name].ul)});
  BRK[e.n]=kit;try{if(BRC)BRC[e.n]=G('brClassOf')(A)}catch(x){}
  const p={i:RGP.length,name:e.n,s:[3,3,3,3,3],ov:3,rar:1,cat:'β',betaS:1,beta50:e.set==='P50'?1:0,notes:{pros:[],cons:[]},img:e.img,th:e.th};
  RGP.push(p);BETA.push(p)});
 return true}
function hook(){
 const A0=G('ALLP');if(typeof A0==='function'&&!A0._beta){const f=function(){return A0().concat(BETA)};f._beta=1;window.ALLP=f}
 const D0=G('draftPool');if(typeof D0==='function'&&!D0._beta){const f=function(){return D0().concat(BETA)};f._beta=1;window.draftPool=f}
 const T0=G('tabCounts');if(typeof T0==='function'&&!T0._beta){const f=function(){T0();const b=document.querySelector('.tabs button[data-c="β"] small');if(b)b.textContent='('+BETA.length+' คน)'};f._beta=1;window.tabCounts=f}
 document.querySelectorAll('.tabs').forEach(t=>t.classList.add('three'));
 try{G('render')()}catch(e){}}
function go(){if(build())hook();else setTimeout(go,400)}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();
const st=document.createElement('style');st.textContent='.thumb[data-beta]::after{content:"BETA";position:absolute;left:4px;top:4px;font:700 9px/1 sans-serif;letter-spacing:.05em;padding:2px 4px;border-radius:3px;background:#7c3aed;color:#fff}.thumb{position:relative}';document.head.appendChild(st);
let BI=new Set;new MutationObserver(()=>{if(BI.size!==BETA.length)BI=new Set(BETA.map(p=>p.i));if(!BI.size)return;document.querySelectorAll('.thumb:not([data-beta])').forEach(b=>{if(BI.has(+b.dataset.i))b.dataset.beta=1})}).observe(document.documentElement,{childList:true,subtree:true});
window.G49_BETA=()=>BETA;
})();
