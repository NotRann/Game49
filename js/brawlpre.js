/* brawlpre.js — how the screens before a Brawl match look: fighters → loadout → arena → briefing. Universe: PCM_ORIGINAL.
   View layer only. brx.js still writes the screens, owns every choice and reads every data-v button; here the finished screen gets a step line, a picture behind it,
   larger text, and on a wide window the roster beside the fighters. Without this file the screens work as before. Realism does not use these three screens. */
(function(){'use strict';
const G=n=>{try{return(0,eval)(n)}catch(e){}},E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=document.getElementById('arBody'),A=document.getElementById('arena');if(!B||!A)return;
const ST=['นักสู้','ชุดปฏิบัติการ','สนาม'],SEL='.csel.cs-b,.xb-load,.xb-map',BACK={1:'swap',2:'back'};let was=-1,ry=0;
const mode=()=>{try{return window.BRM.mode()}catch(e){return 'brawl'}};
function look(){const R=B.querySelector(SEL);if(!R){if(was>=0){was=-1;ry=0;A.classList.remove('pre-on')}return}if(R.dataset.pre)return;R.dataset.pre='1';
 const i=R.matches('.xb-load')?1:R.matches('.xb-map')?2:0,h=R.querySelector('.cs-h,.xb-top');
 const o=document.createElement('ol');o.className='pre-st';o.setAttribute('aria-label',`ขั้นที่ ${i+1} จาก 3`);o.innerHTML=ST.map((t,k)=>`<li class="${k<i?'ok':k===i?'on':''}"${k===i?' aria-current="step"':''}>${k===i-1?`<button type="button">${t}</button>`:`<span>${t}</span>`}</li>`).join('');h&&h.after(o);
 const b=o.querySelector('button');if(b)b.onclick=()=>{const x=R.querySelector(`[data-v="${BACK[i]}"]`);x&&x.click()};
 /* the picture behind: the arena once one is chosen, the rule set before that */
 let src='';if(i===2){const k=G('BR_MAP');if(k&&k!=='rnd'&&(G('BR_MAPS')||{})[k])src=`img/map/${k}.jpg`}if(!src){const L=window.BHUB&&BHUB.art[R.matches('.t2p')?'ar':mode()];src=`img/menu/${L?L[R.matches('.t2p')?1:0]:'b_bgbattle'}.jpg`}
 A.style.setProperty('--pre',`url('${src}')`);A.classList.add('pre-on');
 if(was!==i){R.classList.add(i>=was?'pre-f':'pre-b');was=i}
 /* fighters, wide window: two columns. Nodes are moved, not copied: their handlers stay */
 if(i===0&&!R.matches('.t2p')){const L=document.createElement('div'),D=document.createElement('div'),bot=R.querySelector('.cs-bot');L.className='pre-l';D.className='pre-r';const ring=R.querySelector('.cs-ring');if(ring&&bot){let n=ring;const mv=[];while(n&&n!==bot){mv.push(n);n=n.nextElementSibling}const cut=mv.findIndex(e=>e.matches('.xb-pl,.pk,.csel-g'));bot.before(L,D);mv.forEach((e,k)=>(cut<0||k<cut?L:D).appendChild(e));const f=D.querySelector('.csel-g');const sc=D;sc.scrollTop=ry;sc.addEventListener('scroll',()=>{ry=sc.scrollTop},{passive:true})}}}
new MutationObserver(look).observe(B,{childList:true});new MutationObserver(()=>{if(A.hidden){was=-1;A.classList.remove('pre-on')}}).observe(A,{attributes:true,attributeFilter:['hidden']});
/* briefing: what wins and what the arena does, and how long until it starts */
new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes)if(n.classList&&n.classList.contains('v27vs'))setTimeout(()=>brief(n),0)}).observe(document.body,{childList:true});
function brief(ov){try{const R=G('BR');if(!R||!ov.isConnected||!ov.classList.contains('xb-vs')||ov.querySelector('.pre-br'))return;const M=(G('BR_MAPS')||{})[R.map]||{},m=R.mode&&window.BRM?BRM.mod(R.mode):null,d=document.createElement('div');d.className='pre-br';
 d.innerHTML=`<dl>${m?`<div><dt>${E(m.n)}</dt><dd>${E(m.d)}</dd></div>`:''}${M.d?`<div><dt>${E(M.n)}</dt><dd>${E(M.d)}</dd></div>`:''}</dl><i><u></u></i>`;ov.appendChild(d)}catch(e){console.warn('briefing',e)}}
const s=document.createElement('style');s.id='preCss';s.textContent=`
#arena.pre-on::before{content:'';position:absolute;inset:0;z-index:0;background:var(--pre) 50% 40%/cover;filter:brightness(.3) saturate(.7);pointer-events:none}#arena.pre-on .ar-body{position:relative;z-index:1;overflow-x:hidden}#arena.pre-on .ar-top{z-index:3}
#arBody .csel.cs-b,#arBody .xb-load,#arBody .xb-map{background:#0c0f12d9!important;background-image:none!important}
#arBody .ar-wrap.sim:has(>.xb-load),#arBody .ar-wrap.sim:has(>.xb-map){width:min(1280px,100%)!important;max-width:1280px!important}#arBody .xb-load,#arBody .xb-map{width:100%;max-width:none!important;margin:0!important;box-sizing:border-box;border-radius:4px!important}
.pre-st{list-style:none;display:flex;gap:4px;margin:0 0 12px;padding:0}.csel .pre-st{margin:0 14px 10px}.pre-st li{flex:1;min-width:0;border-top:3px solid #ffffff26;color:#a3adb6;font-size:13.5px}.pre-st li.ok{border-color:color-mix(in srgb,var(--a,#f2a93b) 55%,transparent)}.pre-st li.on{border-color:var(--a,#f2a93b);color:#fff;font-weight:600}.pre-st span,.pre-st button{display:block;width:100%;padding:7px 2px 2px;text-align:left;background:none;border:0;color:inherit;font:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pre-st button{padding-bottom:10px;cursor:pointer;color:#d8dee3}.pre-st button:hover{color:#fff;text-decoration:underline}
.pre-f{animation:preF .26s cubic-bezier(.2,.8,.2,1)}.pre-b{animation:preB .26s cubic-bezier(.2,.8,.2,1)}@keyframes preF{from{transform:translateX(26px)}}@keyframes preB{from{transform:translateX(-26px)}}
/* readable sizes */
.xb-load .xb-top h2,.xb-map .xb-top h2{font-size:21px;font-weight:600}.xb-load .xb-bk,.xb-map .xb-bk{width:44px;height:44px}
.xb-load .xb-h,.xb-map .xb-h{font-size:14.5px;letter-spacing:0;color:#eef1f4;font-weight:600;margin:18px 0 8px}.xb-load .xb-sw,.xb-map .xb-sw,.xb-load .xb-mini{min-height:36px;padding:0 13px;font-size:13px;border-radius:3px}
.xb-load .xb-row{padding:10px 12px;margin-bottom:4px;background:#ffffff0d}.xb-load .xb-row small,.xb-load .xb-ps small{font-size:12.5px;color:#a8b2bb}.xb-load .xb-row b{font-size:15.5px}.xb-load .xb-row em,.xb-load .xb-po small,.xb-load .xb-sk small{font-size:13px;color:#c5cdd4}
.xb-load .xb-po b,.xb-load .xb-sk b{font-size:14px}.xb-load .xb-ps{min-height:52px}.xb-load .xb-ps b{font-size:15px}.xb-load .xb-ps.on small,.xb-load .xb-ps.on em{color:#3d2a06}.xb-load .xb-ps em{font-size:12.5px}.xb-load .xb-poh,.xb-load .xb-off,.xb-load .xb-bars,.xb-load .xb-kt,.xb-load .xb-cs{font-size:13px}.xb-load .xb-pn{font-size:24px}.xb-load .xb-rb{font-size:12.5px;padding:3px 8px}
.xb-map .xb-lore,.xb-map .xb-rule{font-size:14.5px;line-height:1.6}.xb-map .xb-mst{font-size:13px;grid-template-columns:72px 1fr}.xb-map .xb-mcap{padding:34px 16px 12px;background:linear-gradient(transparent,#0b0e11f2)}.xb-map .xb-mcap small{font-size:12.5px;letter-spacing:.04em}.xb-map .xb-mcap b{font-size:25px;line-height:1.25}.xb-map .xb-mt b{font-size:13.5px;padding:6px 8px}.xb-map .xb-mt .xb-mpv{height:auto;aspect-ratio:16/9}.xb-map .xb-mt{transition:border-color .15s}.xb-map .xb-mt:hover{border-color:#ffffff66}.xb-map .xb-mt.on{position:relative;box-shadow:0 0 0 1px var(--a)}
.xb-load .xb-bot,.xb-map .xb-bot{margin-inline:-12px;padding:12px 12px calc(12px + env(safe-area-inset-bottom));background:#0c0f12f2;border-top:1px solid #ffffff1f}.xb-load .xb-bot .xb-btn,.xb-map .xb-bot .xb-btn{min-height:50px;font-size:15px;border-radius:3px}.xb-load .xb-bot .pri,.xb-map .xb-bot .pri{font-size:17px;font-weight:700}
.csel.cs-b .cs-go{font-size:17px}.csel.cs-b .cs-ks small{font-size:12.5px}
@media(min-width:900px){.xb-map .xb-cols{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)!important}.xb-map .xb-mhero .xb-mpv{height:min(420px,46dvh)!important}.xb-load .xb-cols{gap:26px}.xb-load .xb-bot,.xb-map .xb-bot{padding-right:80px}}
/* the chat button and the music tab sit on top of these screens: on a small one they wait until the match is chosen */
@media(max-width:899px){body:has(#arena.pre-on:not([hidden])) #g49chatBtn,body:has(#arena.pre-on:not([hidden])) #a49p{display:none!important}#arBody .csel.cs-b .cs-bot{padding-right:10px!important}.xb-load .xb-bot .xb-btn{padding:6px 8px}.xb-map .xb-mhero .xb-mpv{height:200px}}
/* fighters beside the roster */
.pre-l,.pre-r{display:contents}
@media(min-width:1100px) and (min-height:600px){.csel.cs-b:has(>.pre-l){display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1.02fr);grid-template-rows:auto auto auto minmax(0,1fr) auto;height:calc(100dvh - 82px);column-gap:0}.csel.cs-b:has(>.pre-l)>*{grid-column:1/-1}
 .csel.cs-b>.pre-l{display:flex;flex-direction:column;grid-column:1;min-height:0;overflow-y:auto;scrollbar-width:thin}.csel.cs-b>.pre-r{display:block;grid-column:2;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 14px;scrollbar-width:thin}
 .csel.cs-b .pre-l .cs-ring{flex:1 1 300px;height:auto!important;min-height:260px}.csel.cs-b .pre-l .cs-mv{flex-wrap:wrap}.csel.cs-b .pre-l .cs-ks{flex-basis:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.csel.cs-b .pre-l .cs-mv .cs-sq{flex:1 1 300px!important}.pre-l .cs-br{width:120px}.csel.cs-b>.cs-bot{margin:0!important}}
@media(max-height:480px){.pre-st li{font-size:12.5px}.csel .pre-st{margin-bottom:4px}}
/* briefing */
.v27vs.xb-vs .pre-br{position:absolute;left:0;right:0;bottom:calc(46px + env(safe-area-inset-bottom));z-index:3;display:flex;flex-direction:column;align-items:center;gap:12px;padding:0 20px;animation:xvT .5s .35s both;pointer-events:none}.pre-br dl{padding:10px 18px;border-radius:4px;background:#0b0e11d9;display:flex;flex-wrap:wrap;justify-content:center;gap:8px 34px;margin:0;max-width:1000px}.pre-br dl div{flex:0 1 420px;min-width:0}.pre-br dt{font-size:15px;font-weight:600;color:var(--g49a,#f2a93b)}.pre-br dd{margin:0;font-size:14px;line-height:1.5;color:#e6eaee}.pre-br i{display:block;width:min(320px,70vw);height:4px;background:#ffffff26}.pre-br u{display:block;height:100%;background:var(--g49a,#f2a93b);transform-origin:0 50%;animation:preL 3.4s linear both}@keyframes preL{from{transform:scaleX(0)}}
.v27vs.xb-vs:has(.pre-br) .vs-talk{bottom:auto!important;top:calc(58px + env(safe-area-inset-top))!important}
@media(max-height:520px){.v27vs.xb-vs .pre-br{bottom:30px;gap:6px}.pre-br dd{display:none}}@media(max-width:640px){.pre-br dd{font-size:13px}.pre-br dl{gap:6px}.pre-br dl div{flex-basis:100%}}
@media(prefers-reduced-motion:reduce){.pre-f,.pre-b,.pre-br{animation:none!important}}
`;document.head.appendChild(s)})();
