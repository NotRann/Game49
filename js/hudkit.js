/* hudkit.js — shared HUD layer (loaded after js/brtac.js). CSS-first, no edits to core.js.
   · Brawl: landscape = canvas centred between two slim team rails, dock under it; portrait = benched cards compact
   · Menus: landscape drops the duplicate in-page back/title row; floating tabs (dev tab, chat bubble) shrink so they stop covering cards
   · exposes window.HUDKIT.on(el,cond) helpers for later phases */
(function(){
if(window.HUDKIT)return;
const css=document.createElement('style');css.id='hudkitCss';css.textContent=`
:root{--hk-b:env(safe-area-inset-bottom,0px);--hk-l:env(safe-area-inset-left,0px);--hk-r:env(safe-area-inset-right,0px)}
/* ---- floating bits: smaller, quieter ---- */
html body #dvFab{width:22px!important;min-width:0!important;height:40px!important;opacity:.45!important;font-size:12px!important;padding:0!important}
#g49chatBtn{width:46px!important;height:46px!important;font-size:21px!important;opacity:.92}
#bpXP{left:12px!important;bottom:calc(12px + var(--hk-b))!important;transform:none!important;min-width:0!important;width:min(260px,70vw)}
#bpXP.out{transform:translateY(10px)!important}
/* ---- Brawl: active fighter = full card, bench = small avatar chips; no title/vs/relay lines; team shape markers (not colour alone) ---- */
.ar-wrap.br>.br-title{display:none!important}
.bh-row{align-items:start!important}.bh-row>.brs-vs{align-self:start;padding-top:20px}.bh-row>.bh-col{grid-template-columns:minmax(0,1fr)}
.bh-row.team .bh:not(.wait):not(.dead){order:-1}
.bh-cd{gap:6px!important;font-size:17px!important;min-height:28px!important;line-height:1.1}.bh-cd .bcd{width:28px!important;height:28px!important;font-size:16px!important}.bh-ps{font-size:17px!important;padding:2px 5px!important}.bh-hp em{font-size:11px!important}
.ar-wrap.br>.br-feed{width:100%;box-sizing:border-box;padding-left:10px;line-height:1.55!important;font-size:12.5px!important;white-space:nowrap;overflow:hidden}
.bh-row.team .brs-vs{display:none!important}
.bh-row.team{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:6px!important;margin:2px 0 4px!important}
.bh-row.team>.bh-col{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px!important;align-content:start}
.bh-row.team .xb-hl{display:none!important}
.bh-row.team .bh:not(.wait):not(.dead){grid-column:1/-1}
.bh.wait,.bh.dead{padding:2px 5px!important;gap:5px;min-width:0}
.bh.wait img,.bh.dead img{width:22px!important;height:22px!important}
.bh.wait .bh-i b,.bh.dead .bh-i b{font-size:12px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:none}
.bh.wait .bh-ul,.bh.wait .bh-cd,.bh.dead .bh-hp,.bh.dead .bh-ul,.bh.dead .bh-cd,.bh.wait .bh-hp em{display:none!important}
.bh.wait{flex-direction:column;align-items:center;gap:2px!important}.bh.wait .bh-i{width:100%}.bh.wait .bh-hp{height:5px!important}.bh.wait img{width:28px!important;height:28px!important}
.br-bar .tb{padding:4px 2px!important}.br-bar .tb small{white-space:nowrap}
.bh.dead{opacity:.4;filter:grayscale(1)}
.bh.s0 .bh-i b::before{content:"▲ ";color:#fbbf24}.bh.s1 .bh-i b::before{content:"● ";color:#f87171}
.bh-i b{font-size:13px}
.br-bar .tb small{font-size:12px!important}.bst-c i{font-size:12px!important}.br-hint{font-size:12px!important}
.br-bar{grid-auto-flow:column!important;grid-template-columns:none!important;grid-auto-columns:minmax(0,1fr)!important}.br-bar>#brInfo{min-height:46px;border-radius:12px;background:#2a2230;border:1px solid rgba(255,255,255,.14);color:#f3eef0;font-size:18px}.br-bar #brClk{font-size:12px}
.br .br-stat{display:none!important}
.ar-wrap.br.br-info .br-stat{display:grid!important;position:fixed;left:8px;right:8px;bottom:calc(8px + var(--hk-b));z-index:9500;padding:10px;border-radius:14px;background:rgba(10,8,14,.96);border:1px solid rgba(255,255,255,.18);box-shadow:0 10px 40px #000a}
/* a phone has no free corner during a fight, so the chat button waits outside (Team Brawl already does this) */
@media (max-width:699px),(max-height:480px){body:has(#arena:not([hidden]) .ar-wrap.br) #g49chatBtn{display:none!important}}
@media (max-width:480px){.bh{padding:6px 5px!important;gap:5px!important}.bh img{width:36px!important;height:36px!important}.bh-cd{gap:3px!important;font-size:15px!important}.bh-cd .bcd{width:25px!important;height:25px!important;font-size:14px!important}.bh-ps{font-size:15px!important;padding:2px 3px!important}.bh-cd .st{font-size:13px;white-space:nowrap;overflow:hidden;min-width:0}}
/* ---- tablets and computers: helpers left, arena in the middle, log right; the bar leaves the corner to the chat button ---- */
@media (min-width:700px) and (min-height:481px){.ar-wrap.br:not(.tb2)>.br-bar{max-width:min(760px,calc(100% - 150px));margin-left:auto!important;margin-right:auto!important}}
@media (min-width:900px) and (min-height:481px){
 .ar-wrap.br:not(.tb2){display:grid!important;grid-template-columns:minmax(150px,1fr) auto minmax(200px,1fr);max-width:1280px!important;margin:0 auto;align-items:start;gap:6px 14px!important}
 .ar-wrap.br:not(.tb2)>*{grid-column:1/-1}
 .ar-wrap.br:not(.tb2)>.br-stage{grid-column:2;grid-row:2}.ar-wrap.br:not(.tb2)>#brHud{grid-row:1}
 .ar-wrap.br:not(.tb2)>#qDock{grid-column:1;grid-row:2;flex-wrap:wrap;align-self:end;justify-content:flex-end}
 .ar-wrap.br:not(.tb2)>.br-feed{grid-column:3;grid-row:2;white-space:normal}
}
/* ---- landscape phones ---- */
@media (orientation:landscape) and (max-height:480px){
 .nm-top{display:none!important}
 #g49chatBtn{width:40px!important;height:40px!important;font-size:18px!important;bottom:calc(8px + var(--hk-b))!important;right:calc(8px + var(--hk-r))!important}
 #arena .ar-body{padding:0 calc(6px + var(--hk-r)) 0 calc(6px + var(--hk-l))!important}
 .ar-wrap.br{display:grid!important;grid-template-columns:minmax(120px,170px) minmax(0,1fr) minmax(120px,170px);grid-template-rows:minmax(0,1fr) auto;gap:4px 8px!important;height:calc(100dvh - 54px);max-height:calc(100dvh - 54px);align-items:stretch}
 .ar-wrap.br>.br-title{display:none!important}
 #brHud>.bh-col{grid-template-columns:1fr!important}
 #brHud .bh.wait{flex-direction:row;padding:3px 6px!important}#brHud .bh.wait .bh-i b{display:block!important}#brHud .bh.wait .bh-hp{display:none!important}
 .ar-wrap.br>#brHud{display:contents!important}
 #brHud>.bh-col:first-of-type{grid-column:1;grid-row:1/3;align-content:start;overflow:hidden}
 #brHud>.bh-col:last-of-type{grid-column:3;grid-row:1/3;align-content:start;overflow:hidden}
 #brHud>.brs-vs{display:none!important}
 .ar-wrap.br>.br-stage{grid-column:2;grid-row:1;display:flex;justify-content:center;align-items:center;min-height:0;min-width:0;position:relative}
 .br-stage #brC{width:auto!important;height:auto!important;max-width:100%!important;max-height:100%!important;aspect-ratio:auto}
 .ar-wrap.br>.br-bar{grid-column:2;grid-row:2;margin:0!important;padding:4px!important}
 .ar-wrap.br>.br-bar>button{min-height:36px!important;font-size:14px!important}
 .ar-wrap.br>.br-feed{display:none!important}
 .ar-wrap.br:not(.tb2)>#qDock{grid-column:1;grid-row:1/3;align-self:end;flex-wrap:wrap;justify-content:flex-start;gap:6px;min-height:0}#qDock .qb{width:44px;height:44px}#qDock .qb img{width:34px;height:34px}
 .ar-wrap.br.br-info>.br-stat{left:calc(180px + var(--hk-l));right:calc(180px + var(--hk-r))}
}
`;document.head.appendChild(css);
window.HUDKIT={v:3};
/* skill symbols that phones older than about 2022 show as an empty box: use an older symbol there. The test compares the glyph with one that no font has. */
const SYM={'🫡':'🎖️','🫧':'💧','🫨':'😵','🫦':'💋','🛞':'⚙️','🫳':'✋','🪪':'📇','🪖':'⛑️','🪙':'💰','🪂':'☂️','🪡':'📌'};
function lacks(){const c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d',{willReadFrequently:true}),d=s=>{x.clearRect(0,0,24,24);x.font='18px sans-serif';x.textBaseline='top';x.fillStyle='#000';x.fillText(s,1,2);return x.getImageData(0,0,24,24).data.join()};const no=d('\u{1FFFD}');return Object.keys(SYM).filter(s=>d(s)===no)}
function symFix(L){L=L||lacks();if(!L.length||typeof BR_K==='undefined')return 0;let n=0;const f=s=>{let o=s;L.forEach(k=>{o=o.split(k).join(SYM[k])});if(o!==s)n++;return o};Object.values(BR_K).forEach(k=>['ab','ul','ps','wp'].forEach(q=>{if(k&&k[q]&&typeof k[q].ic==='string')k[q].ic=f(k[q].ic)}));return n}
HUDKIT.symFix=symFix;(window.G49LATE||(f=>addEventListener('load',f)))(()=>{try{HUDKIT.sym=symFix()}catch(e){}});
function addInfo(){const w=document.querySelector('.ar-wrap.br'),bar=w&&w.querySelector('.br-bar');if(!bar||bar.querySelector('#brInfo'))return;
 const b=document.createElement('button');b.id='brInfo';b.type='button';b.textContent='ⓘ';b.setAttribute('aria-label','ดูสถานะนักสู้');b.setAttribute('aria-expanded','false');
 b.onclick=e=>{e.stopPropagation();const on=w.classList.toggle('br-info');b.setAttribute('aria-expanded',on)};
 const more=bar.querySelector('.br-more');bar.insertBefore(b,more||null);
 document.addEventListener('click',ev=>{if(w.classList.contains('br-info')&&!ev.target.closest('.br-stat,#brInfo')){w.classList.remove('br-info');b.setAttribute('aria-expanded','false')}},true)}
const _bf=window.brFight;if(typeof _bf==='function'){window.brFight=function(){const r=_bf.apply(this,arguments);setTimeout(addInfo,0);setTimeout(addInfo,400);return r}}
})();
