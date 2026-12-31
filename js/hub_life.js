/* hub_life.js — the character page (the belt #belt and the personnel folder "PCM ARCHIVE" in #stage) lives only while it is looked at.
   It is the ground the whole site stands on, always in the document. Until now it was only hidden when somebody wrote overflow:hidden on <body> itself (body.ovl);
   the match of REALISM locks scrolling by a rule on <html>, ARENA FPS and the main menu by none, so there it stayed drawn, turned its belt and answered the arrow keys underneath.
   Here: whatever covers the screen → body.hub-off: not laid out, not drawn, no focus, no belt (core.js, dossier.js look at the same class), no arrow keys.
   A game mode closes the open folder as well. It is made again when the page itself is opened, never by leaving the mode. Loads after js/archive.js. */
(function(){'use strict';
const B=document.body,stage=document.getElementById('stage'),arena=document.getElementById('arena');if(!stage)return;
const st=document.createElement('style');st.textContent='body.hub-off>header,body.hub-off #app,body.hub-off>.bgphoto,body.hub-off .cls-band,body.hub-off #betaFab{display:none!important}';document.head.appendChild(st);
/* the full screens. Modes: a match or its menus; the others may come and go over an open folder without closing it */
const MODE='#rlm-fr,#pcmAF,#oph,#smRoot,#tbRoot,#bxR,#bxPov,[data-pcm-engine]',OVER='#pcmHQ,#pcmArs,#rlmArc',shown=e=>!!e&&!e.hidden&&e.style.display!=='none';
/* from the launch until the main menu is back, the moment in between as well */ const mode=()=>!!(window.PCM&&PCM.launcher&&PCM.launcher.state!=='idle')||shown(arena)||!!document.querySelector(MODE)||B.classList.contains('ingame')||B.classList.contains('tcg-open'),over=()=>[...document.querySelectorAll(OVER)].some(e=>e.style.display!=='none');
let off=false,cut=false;
const close=()=>{if(!stage.querySelector('.dz'))return;stage.replaceChildren();cut=true;B.classList.remove('dz-on','dz-term')};
function look(){const m=mode(),o=m||over();if(m&&!cut)close();if(o===off)return;off=o;B.classList.toggle('hub-off',o);
 if(o){const a=document.activeElement;if(a&&a!==B&&(stage.contains(a)||(document.getElementById('app')||B).contains(a)))a.blur();return}
 if(cut){cut=false;try{const c=(0,eval)('cur');if(c!=null)window.show(c,false)}catch(e){console.warn('hub',e)}}dispatchEvent(new Event('hubon'))}
new MutationObserver(look).observe(B,{childList:true,attributes:true,attributeFilter:['class']});if(arena)new MutationObserver(look).observe(arena,{attributes:true,attributeFilter:['hidden','style']});
/* a folder that something draws while the page is covered is not kept either */
new MutationObserver(()=>{if(off&&mode()&&stage.querySelector('.dz')){cut=false;close()}}).observe(stage,{childList:true});
window.PCMHub={get off(){return off},look};look()})();
