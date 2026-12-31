/* hq_notices.js — the notice bars of the character page stand in the main menu; the same elements, with their own buttons. (Was the lower half of dz_term.js.) */
(function(){'use strict';
/* ---------- notices: from the character page into the main menu ---------- */
const BARS=['winBan','xmBan','ktBan','lkBan','nxtBan','kdBan'];
let box=null;
function notices(){const hq=document.getElementById('pcmHQ'),L=BARS.map(i=>document.getElementById(i)).filter(b=>b&&b.parentNode!==box);
 if(L.length&&!box){box=document.createElement('section');box.id='hqNews';box.setAttribute('aria-label','ประกาศ')}if(!box)return;
 L.forEach(b=>box.appendChild(b));
 /* the menu is built anew each time it opens; in between the bars wait unseen, so nothing puts up a second set */
 if(hq&&hq.classList.contains('ui')){if(box.parentNode!==hq)hq.appendChild(box);box.hidden=!box.childElementCount}else if(box.parentNode!==document.body){box.hidden=true;document.body.appendChild(box)}}
notices();setInterval(notices,400);

const s=document.createElement('style');s.id='hqNt';s.textContent=`
#pcmHQ:has(.hq-play.on) #hqNews{visibility:hidden}#hqNews{position:absolute;z-index:2;left:58px;top:92px;width:min(440px,calc(100vw - 48px));display:grid;gap:8px}#hqNews[hidden]{display:none}
#pcmHQ #hqNews>*{margin:0!important;width:100%!important;max-width:none;box-sizing:border-box;border-radius:0!important;border:1px solid #ffffff24!important;border-left:3px solid #f2a93b!important;background:#0a0d11e0!important;box-shadow:none!important;padding:9px 12px!important;color:#eef1f3!important;min-height:52px;font-size:13px}
#pcmHQ #hqNews #xmBan{border-left-color:#3fa45c!important}
#pcmHQ #hqNews b{font-size:14.5px;color:#fff}#pcmHQ #hqNews small{color:#b6bfc6;font-size:12px}#pcmHQ #hqNews .i{font-size:22px}
@media(max-width:760px),(orientation:portrait){#hqNews{left:32px;top:126px;width:min(560px,calc(100vw - 64px))}}@media(max-width:560px){#hqNews{left:24px;width:calc(100vw - 48px)}}
@media(max-height:560px) and (orientation:landscape){#hqNews{left:auto;right:38px;top:60px;width:min(304px,38vw);gap:6px}#pcmHQ #hqNews>*{min-height:44px;padding:5px 9px!important;gap:8px!important}#pcmHQ #hqNews b{font-size:13px;line-height:1.35}#pcmHQ #hqNews small{display:none}#pcmHQ #hqNews .i{font-size:18px}}
`;document.head.appendChild(s);
})();
