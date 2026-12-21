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
/* ---- Brawl portrait: benched fighters compact ---- */
.bh.wait{padding-top:2px!important;padding-bottom:2px!important}
.bh.wait img{width:22px!important;height:22px!important}
.bh.wait .bh-i{display:flex;align-items:center;gap:6px}
/* ---- landscape phones ---- */
@media (orientation:landscape) and (max-height:480px){
 .nm-top{display:none!important}
 #g49chatBtn{width:40px!important;height:40px!important;font-size:18px!important;bottom:calc(8px + var(--hk-b))!important;right:calc(8px + var(--hk-r))!important}
 #arena .ar-body{padding:0 calc(6px + var(--hk-r)) 0 calc(6px + var(--hk-l))!important}
 .ar-wrap.br{display:grid!important;grid-template-columns:minmax(120px,170px) minmax(0,1fr) minmax(120px,170px);grid-template-rows:minmax(0,1fr) auto;gap:4px 8px!important;height:calc(100dvh - 54px);max-height:calc(100dvh - 54px);align-items:stretch}
 .ar-wrap.br>.br-title{display:none!important}
 .ar-wrap.br>#brHud{display:contents!important}
 #brHud>.bh-col:first-of-type{grid-column:1;grid-row:1/3;align-content:start;overflow:hidden}
 #brHud>.bh-col:last-of-type{grid-column:3;grid-row:1/3;align-content:start;overflow:hidden}
 #brHud>.brs-vs{display:none!important}
 .ar-wrap.br>.br-stage{grid-column:2;grid-row:1;display:flex;justify-content:center;align-items:center;min-height:0;min-width:0;position:relative}
 .br-stage #brC{width:auto!important;height:auto!important;max-width:100%!important;max-height:100%!important;aspect-ratio:auto}
 .ar-wrap.br>.br-bar{grid-column:2;grid-row:2;margin:0!important;padding:4px!important}
 .ar-wrap.br>.br-bar>button{min-height:36px!important;font-size:14px!important}
 .ar-wrap.br>.br-stat,.ar-wrap.br>.br-feed{display:none!important}
 .bh-row.team .bh{padding:3px 6px!important}
}
`;document.head.appendChild(css);
window.HUDKIT={v:1};
})();
