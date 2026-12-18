/* beta.js — 🧪 BETA roster: PCM49 (card-only) + PCM50 from the card game, playable, no stats, fixed random kit */
(function(){
const G=n=>{try{return(0,eval)(n)}catch(e){}};
const h32=s=>{let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0};
const cp=o=>JSON.parse(JSON.stringify(o));
let BETA=[];
/* PCM50 people who sit outside the female number range but belong in the หญิง tab */
const F50=new Set(['ชุติกาญจน์ กุลจิระจรูญ','สิริกร สภาพงศ์ภักดี','อจลญา แตงน้อย','อัญญรินทร์ ทรัพย์ส่งแสง']);
/* Beta relationships are generated from the live roster, never hard-coded by name. */
function registerBetaRelations(){
 const V=window.V27;if(!V||typeof V.addBetaRelations!=='function')return;
 const syn=[],riv=[];
 ['β','50m','50f'].forEach(group=>{
  const L=BETA.filter(p=>p.cat===group).sort((a,b)=>a.i-b.i),n=L.length;if(n<2)return;
  const make=(out,step)=>{
   for(let i=0;i<n;i++){
    const j=(i+step)%n;
    if(i===j)continue;
    if(n%2===0&&i>j)continue;
    out.push({a:L[i].name,b:L[j].name,group});
   }
  };
  if(n%2){make(syn,1);make(riv,2)}
  else{
   for(let i=0;i<n;i+=2){syn.push({a:L[i].name,b:L[i+1].name,group})}
   for(let i=0;i<n;i+=2){riv.push({a:L[i].name,b:L[i+1].name,group})}
   /* Rotate rival pair boundaries so each character has a different rival. */
   if(n>=4){riv.splice(0,riv.length);for(let i=0;i<n;i+=2){const a=L[(i+1)%n],b=L[(i+2)%n];if(a!==b)riv.push({a:a.name,b:b.name,group})}}
  }
 });
 V.addBetaRelations({syn,riv});
}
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
  const no=e.set==='P50'?(+String(e.k).replace(/\D/g,'')+1):0,c50=no?((no>=61&&no<=98)||F50.has(e.n)?'50f':'50m'):'β';
  const p={i:RGP.length,name:e.n,s:[3,3,3,3,3],ov:3,rar:1,cat:c50,betaS:1,beta50:no?1:0,notes:{pros:[],cons:[]},img:e.img,th:e.th};
  RGP.push(p);BETA.push(p)});
 registerBetaRelations();
 return true}
function hook(){
 const A0=G('ALLP');if(typeof A0==='function'&&!A0._beta){const f=function(){return A0().concat(BETA)};f._beta=1;window.ALLP=f}
 const D0=G('draftPool');if(typeof D0==='function'&&!D0._beta){const f=function(){return D0().concat(BETA)};f._beta=1;window.draftPool=f}
 const bar=document.querySelector('.tabs'),TB=G('tabs');
 if(bar&&!bar.querySelector('[data-c="50m"]'))[['50m','ชาย'],['50f','หญิง']].forEach(([c,t])=>{const x=document.createElement('button');x.setAttribute('role','tab');x.dataset.c=c;x.innerHTML=t+' <small></small>';bar.appendChild(x);try{TB.push(x)}catch(e){}x.onclick=()=>G('setCat')(c)});
 const has48=!!(bar&&bar.querySelector('[data-c="48"]'));
 const GEN={'48':['48'],'49':['ง','จ','ญ','β','ลับ'],'50':['50m','50f']},genOf=c=>Object.keys(GEN).find(k=>GEN[k].includes(c))||'49';
 const LSg=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
 let gr=document.getElementById('genRow');
 if(!gr&&bar){gr=document.createElement('div');gr.id='genRow';gr.className='genrow';gr.setAttribute('role','tablist');gr.setAttribute('aria-label','รุ่น');
  gr.innerHTML=(has48?['48']:[]).concat(['49','50']).map(g=>`<button role="tab" data-g="${g}">${g==='48'?'PCM48':'รุ่น '+g} <small></small></button>`).join('');
  bar.parentElement.insertBefore(gr,bar);
  gr.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g;let c=LSg('g49gen'+g);if(!GEN[g].includes(c))c=GEN[g][0];if(c==='ลับ'){const sb=document.getElementById('secTab');if(!sb||sb.hidden)c='ง'}G('setCat')(c)})}
 const sync=c=>{const g=genOf(c);LSg('g49gen'+g,c);if(gr)gr.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-selected',b.dataset.g===g));
  if(bar){bar.classList.toggle('g48',g==='48');bar.querySelectorAll('button[data-c]').forEach(b=>b.classList.toggle('gx',!GEN[g].includes(b.dataset.c)))}};
 const S0=G('setCat');if(typeof S0==='function'&&!S0._beta){const f=function(c){const r=S0.apply(this,arguments);sync(c);return r};f._beta=1;window.setCat=f}
 const T0=G('tabCounts');if(typeof T0==='function'&&!T0._beta){const f=function(){T0();const A=G('ALLP')(),n=c=>A.filter(p=>G('inCat')(p,c)).length;
  ['β','50m','50f'].forEach(c=>{const b=document.querySelector('.tabs button[data-c="'+c+'"] small');if(b)b.textContent='('+n(c)+' คน)'});
  if(gr)gr.querySelectorAll('[data-g]').forEach(b=>{const s=b.querySelector('small');if(s)s.textContent='('+GEN[b.dataset.g].filter(c=>c!=='ลับ').reduce((a,c)=>a+n(c),0)+' คน)'})};f._beta=1;window.tabCounts=f}
 document.querySelectorAll('.tabs').forEach(t=>t.classList.add('three'));
 try{sync(G('cat')||'ง')}catch(e){}
 try{G('render')()}catch(e){}}
function go(){if(build())hook();else setTimeout(go,400)}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();
const st=document.createElement('style');st.textContent='.genrow{max-width:820px;margin:0 auto 8px;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px}.genrow button{font:inherit;font-weight:700;font-size:19px;padding:12px 6px;border-radius:12px;border:2px solid rgba(127,127,127,.35);background:rgba(127,127,127,.12);color:inherit;cursor:pointer;line-height:1.2}.genrow button small{display:block;font-size:12px;font-weight:600;opacity:.7}.genrow button[aria-selected=true]{border-color:var(--g49a,#f59e0b);background:color-mix(in srgb,var(--g49a,#f59e0b) 18%,transparent);color:var(--g49a,#f59e0b)}.tabs button.gx{display:none!important}.tabs.g48{display:none!important}.thumb[data-beta]::after{content:"BETA";position:absolute;left:4px;top:4px;font:700 9px/1 sans-serif;letter-spacing:.05em;padding:2px 4px;border-radius:3px;background:#7c3aed;color:#fff}.thumb{position:relative}';document.head.appendChild(st);
let BI=new Set;new MutationObserver(()=>{if(BI.size!==BETA.length)BI=new Set(BETA.map(p=>p.i));if(!BI.size)return;document.querySelectorAll('.thumb:not([data-beta])').forEach(b=>{if(BI.has(+b.dataset.i))b.dataset.beta=1})}).observe(document.documentElement,{childList:true,subtree:true});
window.G49_BETA=()=>BETA;
})();
