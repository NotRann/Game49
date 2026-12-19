/* Squad (callsign) logos: img/squad/<name>.png (or .jpg). Falls back to a drawn hex badge with the squad letter. */
(function(){
const COL={Alpha:'#f2a93b',Bravo:'#ef4444',Charlie:'#22d3ee',Delta:'#8b5cf6',Echo:'#14b8a6',Foxtrot:'#f97316',Golf:'#22c55e',Hotel:'#eab308',India:'#a3e635',Juliet:'#ec4899',Kilo:'#3b82f6',Lima:'#cbd5e1',Mike:'#b91c1c',November:'#e2e8f0',Sierra:'#64748b',Zulu:'#d6a75b'};
const E=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function of(p){try{if(!p)return '';if(/^รัญชน์ เทวา/.test(p.name))return 'Zulu';const s=window.DZ&&DZ.sq&&DZ.sq(p);return s&&s.w||''}catch(e){return ''}}
function logo(name,s,cls){if(!name||!COL[name])return '';s=s||28;const l=name.toLowerCase();
 return `<span class="sq-b ${cls||''}" title="${E(name)}" data-l="${E(name[0])}" style="--sc:${COL[name]};width:${s}px;height:${s}px;font-size:${Math.round(s*.5)}px"><img src="img/squad/${l}.png" alt="" loading="lazy" onerror="if(!this.dataset.j){this.dataset.j=1;this.src='img/squad/${l}.jpg'}else{this.parentNode.classList.add('fb');this.remove()}"></span>`}
function badge(p,s,cls){return logo(of(p),s,cls)}
const css=document.createElement('style');css.textContent=`.sq-b{display:inline-grid;place-items:center;flex:none;position:relative;line-height:1;vertical-align:middle}.sq-b img{width:100%;height:100%;object-fit:contain;border-radius:22%;filter:drop-shadow(0 1px 3px #000c)}.sq-b.fb{background:linear-gradient(145deg,var(--sc),#0008);clip-path:polygon(25% 4%,75% 4%,100% 50%,75% 96%,25% 96%,0 50%);color:#0b0d10;font-weight:900}.sq-b.fb::after{content:attr(data-l)}.sq-b.cor{position:absolute;left:4px;top:4px;z-index:3;pointer-events:none}.sq-b.cor-r{position:absolute;right:4px;top:4px;z-index:3;pointer-events:none}`;
(document.head||document.documentElement).appendChild(css);
const css2='.dz-ph,.pk3-t,.xb-sl,.xb-slb,.vs-p{position:relative}';css.textContent+=css2;
window.SQ={COL,of,logo,badge};
})();
