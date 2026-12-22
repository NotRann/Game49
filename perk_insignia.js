/* perk_insignia.js — PCM GAME · Realism/Brawl perk insignia system (v1)
 * One centralized registry + vector renderer for every perk. Pure vector (SVG), no emoji / unicode symbols / icon fonts.
 *   PIN.svg(id,size,opts)      -> SVG markup string   (DOM: innerHTML)      id = 'rlm:<perk>' | 'brx:<perk>'
 *   PIN.dataUri(id,size,opts)  -> data: URI           (Phaser textures / <img>)
 *   PIN.ids()                  -> all registered ids   PIN.meta(id) -> {set,key,cat,color}
 * opts: {state:'default'|'selected'|'locked'|'active', unlocked:true (reveal anim, DOM only), tier:0..2 (rank pips), label}
 * State is baked into the geometry/colours (no CSS dependency) so the same markup renders in the DOM and as a Phaser texture.
 * Hover / pop / reveal animations are optional CSS (PIN.inject()) and apply to the DOM only.
 * The gameplay perk data (names, descriptions, effects, slots, unlock times) is NOT touched by this file.
 */
(function(G){'use strict';
const CAT={e:'#e24b4a',r:'#378add',s:'#3fb950',d:'#f2a93b',t:'#c084fc'};        // existing gameplay category colours
const CATN={e:'ENFORCER',r:'RECON',s:'STRATEGIST',d:'DEFENDER',t:'SUPPORT'};
const AMBER='#ffb43a',INK='#0b0f13',PLATE='#10161c',STEEL='#6d7782';
/* glyph = 40x40 line drawing, drawn centred; the renderer scales every glyph identically so visual weight stays constant */
const GLYPH={
 rlm:{
  'fasthands':['e',"<path d=\"M22 9 13 22H20L18 31 27 18H20Z\"/>"],
  'doubletime':['e',"<circle cx=\"20\" cy=\"20\" r=\"9\"/><path d=\"M20 14V20L24 22\"/>"],
  'scav':['s',"<rect x=\"11\" y=\"18\" width=\"18\" height=\"12\"/><path d=\"M20 9V17M16.5 13.5 20 17 23.5 13.5\"/>"],
  'light':['e',"<path d=\"M28 10C16 10 11 18 11 30M28 10C28 22 20 28 11 30M11 30 20 20\"/>"],
  'steady':['e',"<circle cx=\"20\" cy=\"20\" r=\"6\"/><path d=\"M20 9V14M20 26V31M9 20H14M26 20H31\"/>"],
  'bandolier':['s',"<path d=\"M12 29V18L14 14 16 18V29ZM18 29V18L20 14 22 18V29ZM24 29V18L26 14 28 18V29Z\"/>"],
  'flak':['s',"<path d=\"M20 9 30 13V20Q30 28 20 32 10 28 10 20V13Z\"/><path d=\"M20 15V26M15 20.5H25\"/>"],
  'tough':['s',"<path d=\"M20 30C10 22 10 13 16 12 18 12 20 14 20 15 20 14 22 12 24 12 30 13 30 22 20 30Z\"/>"],
  'medic':['s',"<path d=\"M17 10H23V17H30V23H23V30H17V23H10V17H17Z\"/>"],
  'gungho':['e',"<path d=\"M10 20H27M22 14 29 20 22 26M10 14V26\"/>"],
  'silent':['r',"<path d=\"M11 17H15L21 12V28L15 23H11Z\"/><path d=\"M25 15 31 25M31 15 25 25\"/>"],
  'ghost':['r',"<path d=\"M12 30V19C12 13 16 10 20 10S28 13 28 19V30L24 27 20 30 16 27Z\"/><path d=\"M17 19V20M23 19V20\"/>"],
  'cold':['r',"<path d=\"M20 9V31M11 14.5 29 25.5M11 25.5 29 14.5\"/>"],
  'tracker':['r',"<path d=\"M10 29 15 24M19 21 23 17M27 14 31 10M26 10H31V15\"/>"],
  'tacmask':['s',"<path d=\"M12 16Q20 8 28 16V22Q28 30 20 31 12 30 12 22Z\"/><path d=\"M16 20V21M24 20V21M17 26H23\"/>"],
  'lowp':['r',"<path d=\"M20 10V27M14 21 20 27 26 21M12 31H28\"/>"],
  'cat':['r',"<path d=\"M9 20Q20 9 31 20Q20 31 9 20Z\"/><path d=\"M20 15V25\"/>"],
  'eagle':['r',"<path d=\"M9 20Q20 9 31 20Q20 31 9 20Z\"/><circle cx=\"20\" cy=\"20\" r=\"3\"/>"],
  'hardline':['s',"<path d=\"M12 17Q20 6 28 17Z\"/><path d=\"M13 17 18 26M27 17 22 26\"/><rect x=\"16\" y=\"26\" width=\"8\" height=\"5\"/>"],
  'bomb':['s',"<circle cx=\"19\" cy=\"23\" r=\"8\"/><path d=\"M24 17 28 12M27 10 30 13\"/>"],
  'overkill':['e',"<path d=\"M10 13 26 29M30 13 14 29M10 13H14M30 13H26\"/>"],
  'amped':['e',"<path d=\"M11 15H28M24 11 28 15 24 19M29 25H12M16 21 12 25 16 29\"/>"],
  'rage':['e',"<path d=\"M20 9C23 15 28 17 28 24A8 8 0 0 1 12 24C12 20 15 19 15 15 17 16 18 17 18 20 20 17 21 13 20 9Z\"/>"],
  'venge':['e',"<path d=\"M20 9 23 16 30 14 26 20 31 25 24 25 22 31 19 25 12 27 15 20 10 15 17 16Z\"/>"],
  'last':['s',"<path d=\"M20 30V12M13 19 20 12 27 19M13 31H27\"/>"],
  'pocket':['s',"<path d=\"M13 15H27L29 31H11Z\"/><path d=\"M16 15V12Q20 8 24 12V15\"/>"],
  'marks':['e',"<path d=\"M20 9V16M20 24V31M9 20H16M24 20H31\"/><circle cx=\"20\" cy=\"20\" r=\"1.8\"/><path d=\"M14.5 13 20 9 25.5 13\"/>"],
  'iron':['s',"<path d=\"M12 11H28V24L20 31 12 24Z\"/><path d=\"M12 17H28\"/>"],
  'demo':['e',"<rect x=\"10\" y=\"16\" width=\"20\" height=\"12\"/><path d=\"M15 21V23M20 21V23M25 21V23M20 16V12M17 12H23\"/>"],
  'intel':['r',"<path d=\"M20 20 29 13M9 20A11 11 0 0 1 20 9M13 20A7 7 0 0 1 20 13\"/><circle cx=\"20\" cy=\"20\" r=\"1.2\"/>"]
 },
 brx:{
  'armor':['d',"<path d=\"M20 9 30 13V20Q30 28 20 32 10 28 10 20V13Z\"/>"],
  'run':['e',"<path d=\"M11 12 19 20 11 28M20 12 28 20 20 28\"/>"],
  'tough':['d',"<rect x=\"11\" y=\"11\" width=\"18\" height=\"18\"/><path d=\"M20 14V26M14 20H26\"/>"],
  'regen':['t',"<polyline points=\"8,21 14,21 17,13 22,28 25,21 32,21\"/>"],
  'hawk':['r',"<path d=\"M8 22Q20 12 32 22Q20 32 8 22Z\"/><circle cx=\"20\" cy=\"22\" r=\"4\"/><path d=\"M9 12Q20 5 31 12\"/>"],
  'sixth':['r',"<circle cx=\"20\" cy=\"20\" r=\"10\"/><path d=\"M20 10V30M10 20H30\"/><circle cx=\"20\" cy=\"20\" r=\"3\"/>"],
  'dodge':['e',"<path d=\"M12 29Q16 12 29 10Q27 23 12 29ZM14 27 24 16\"/>"],
  'flak':['d',"<path d=\"M20 8 31 13 28 27 20 32 12 27 9 13Z\"/><path d=\"M14 18 26 18M15 23 25 23\"/>"],
  'cold':['r',"<path d=\"M20 8V32M10 14 30 26M30 14 10 26\"/><circle cx=\"20\" cy=\"20\" r=\"3\"/>"],
  'scav':['s',"<rect x=\"12\" y=\"12\" width=\"16\" height=\"16\"/><path d=\"M16 12V8H24V12M16 20H24\"/>"],
  'quiet':['e',"<path d=\"M12 28Q14 20 20 20Q26 20 28 28M15 14h.01M20 11h.01M25 14h.01\"/>"],
  'skin':['d',"<path d=\"M20 9Q31 13 30 22Q29 30 20 32Q11 30 10 22Q9 13 20 9Z\"/><path d=\"M15 21H25\"/>"],
  'adren':['e',"<path d=\"M22 8 13 22H20L18 32 27 18H20Z\"/>"],
  'bond':['t',"<circle cx=\"14\" cy=\"20\" r=\"5\"/><circle cx=\"26\" cy=\"20\" r=\"5\"/><path d=\"M19 20H21\"/>"],
  'rof':['e',"<path d=\"M12 28V16L14 12 16 16V28M18 28V16L20 12 22 16V28M24 28V16L26 12 28 16V28\"/>"],
  'aim':['r',"<circle cx=\"20\" cy=\"20\" r=\"8\"/><path d=\"M20 8V14M20 26V32M8 20H14M26 20H32\"/>"],
  'cqc':['e',"<path d=\"M12 28 27 13M24 11 29 16M15 22 18 25M11 29 13 27\"/>"],
  'track':['r',"<path d=\"M10 28 18 20 24 24 31 12\"/><circle cx=\"31\" cy=\"12\" r=\"2.5\"/>"],
  'reload':['s',"<path d=\"M13 10H27L13 30H27Z\"/>"],
  'ultc':['s',"<path d=\"M22 8 13 22H20L18 32 27 17H20Z\"/>"],
  'team':['t',"<circle cx=\"20\" cy=\"13\" r=\"3.5\"/><circle cx=\"13\" cy=\"25\" r=\"3.5\"/><circle cx=\"27\" cy=\"25\" r=\"3.5\"/><path d=\"M17 16 15 22M23 16 25 22M17 25H23\"/>"],
  'sprint':['e',"<path d=\"M9 24H19M12 18H22M15 12H27L31 20 27 28H17\"/>"],
  'alert':['r',"<path d=\"M20 9 31 29H9Z\"/><path d=\"M20 16V22M20 25.5h.01\"/>"],
  'ghost':['r',"<path d=\"M12 30V17Q12 10 20 10Q28 10 28 17V30L24 27 20 30 16 27Z\"/><path d=\"M17 18h.01M23 18h.01\"/>"],
  'demo':['e',"<path d=\"M10 30 20 20M18 12 28 22 24 26 14 16Z\"/>"],
  'pierce':['e',"<path d=\"M9 20H31M25 14 31 20 25 26\"/><path d=\"M17 12V28\"/>"],
  'opener':['e',"<circle cx=\"20\" cy=\"20\" r=\"10\"/><circle cx=\"20\" cy=\"20\" r=\"2\"/><path d=\"M20 6V12M20 28V34\"/>"],
  'quicksig':['s',"<path d=\"M12 30V10L28 15 12 20\"/>"],
  'leader':['t',"<circle cx=\"20\" cy=\"20\" r=\"9\"/><path d=\"M20 8V14M20 26V32M8 20H14M26 20H32\"/>"],
  'follow':['d',"<path d=\"M10 28 20 12 30 28Z\"/><path d=\"M15 28 20 20 25 28\"/>"],
  'scout':['r',"<circle cx=\"13.5\" cy=\"24\" r=\"5.5\"/><circle cx=\"26.5\" cy=\"24\" r=\"5.5\"/><path d=\"M13.5 18.5V12H17M26.5 18.5V12H23M19 24H21\"/>"],
  'encircle':['s',"<circle cx=\"20\" cy=\"20\" r=\"10\" stroke-dasharray=\"4 3\"/><circle cx=\"20\" cy=\"20\" r=\"2\"/>"],
  'undying':['d',"<path d=\"M13 22Q13 11 20 11 27 11 27 22V26H13Z\"/><circle cx=\"17\" cy=\"19\" r=\"1.6\"/><circle cx=\"23\" cy=\"19\" r=\"1.6\"/><path d=\"M17 26V29M20 26V29M23 26V29\"/>"],
  'hunt':['e',"<path d=\"M11 12 20 20 29 12M11 20 20 28 29 20\"/>"],
  'medic':['t',"<circle cx=\"20\" cy=\"20\" r=\"10\"/><path d=\"M20 14V26M14 20H26\"/>"],
  'rage':['e',"<path d=\"M20 8Q28 17 25 23Q27 30 20 32Q12 30 14 22Q16 18 18 21Q17 14 20 8Z\"/>"],
  'intel':['r',"<rect x=\"11\" y=\"9\" width=\"18\" height=\"22\"/><path d=\"M15 15H25M15 20H25M15 25H21\"/>"],
  'informant':['r',"<path d=\"M12 24Q12 12 20 12Q28 12 28 24\"/><path d=\"M9 24H31M20 24V30\"/>"],
  'reflect':['d',"<path d=\"M28 14H13M17 10 13 14 17 18M12 26H27M23 22 27 26 23 30\"/>"],
  'final':['e',"<circle cx=\"20\" cy=\"20\" r=\"10\"/><path d=\"M14 14 26 26M26 14 14 26\"/>"],
  'hard':['d',"<circle cx=\"20\" cy=\"20\" r=\"11\"/><path d=\"M14 20H26M20 14V26\"/>"],
  'overkill':['e',"<rect x=\"9\" y=\"14\" width=\"10\" height=\"14\"/><rect x=\"21\" y=\"12\" width=\"10\" height=\"16\"/>"],
  'revenge':['t',"<path d=\"M10 28 20 10 30 28M14 22H26\"/>"],
  'lastst':['d',"<path d=\"M20 8V32M12 14H28\"/><circle cx=\"20\" cy=\"30\" r=\"2\"/>"],
  'surge':['s',"<path d=\"M10 28Q20 6 30 28\"/><path d=\"M15 28Q20 16 25 28\"/>"],
  'rescuer':['t',"<path d=\"M20 9V31M9 20H31\"/>"]
 }};
/* outer frames (48x48 box). one frame silhouette per category -> category reads at a glance, glyph tells the perk */
const FRAME={
 e:'M24 2.5 43 13.2V34.8L24 45.5 5 34.8V13.2Z',                                  // pointed hexagon
 r:'M24 3A21 21 0 1 1 23.99 3Z',                                                  // roundel
 s:'M15.2 3H32.8L45 15.2V32.8L32.8 45H15.2L3 32.8V15.2Z',                         // octagon
 d:'M7 5H41V26Q41 38 24 45.5 7 38 7 26Z',                                         // heater shield
 t:'M11 3H37L45 11V37L37 45H11L3 37V11Z'};                                        // chamfered square
const ID_RE=/^(rlm|brx):[A-Za-z0-9_]+$/;
const reg={};for(const set in GLYPH)for(const k in GLYPH[set]){const g=GLYPH[set][k];reg[set+':'+k]={set,key:k,cat:g[0],g:g[1]}}
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let uid=0;
function svg(id,size,o){o=o||{};size=size||40;const r=reg[id];
 if(!r)return '<svg class="pin pin-missing" width="'+size+'" height="'+size+'" viewBox="0 0 48 48" role="img" aria-label="unknown perk"><path d="'+FRAME.e+'" fill="none" stroke="#777" stroke-width="1.6" stroke-dasharray="3 3"/></svg>';
 const st=o.state||'default',lock=st==='locked',sel=st==='selected',act=st==='active';
 let col=CAT[r.cat]||CAT.e;if(lock)col=mix(col,STEEL,.78);
 const fr=FRAME[r.cat]||FRAME.e,sw=1.7;                                           // one stroke weight for the whole roster
 const plate=sel?mix(PLATE,col,.24):lock?'#0d1115':PLATE,edge=sel?mix(col,'#ffffff',.18):col;
 const gcol=lock?mix(col,'#000000',.1):sel?mix(col,'#ffffff',.38):col;
 const gl='<g fill="none" stroke="'+gcol+'" stroke-width="'+(2.2)+'" stroke-linecap="round" stroke-linejoin="round" transform="translate(24 24) scale(.7) translate(-20 -20)">'+r.g+'</g>';
 let s='<svg class="pin pin-'+r.cat+(sel?' pin-sel':'')+(lock?' pin-lock':'')+(act?' pin-act':'')+(o.unlocked?' pin-rev':'')+'" width="'+size+'" height="'+size+'" viewBox="0 0 48 48" role="img" aria-label="'+esc(o.label||r.key)+'" data-pin="'+id+'" xmlns="http://www.w3.org/2000/svg">';
 s+='<path d="'+fr+'" transform="translate(0 1.1)" fill="#000" opacity=".45"/>';                                   // drop depth
 s+='<path d="'+fr+'" fill="'+plate+'" stroke="'+edge+'" stroke-width="'+(sel?sw+.5:sw)+'" stroke-linejoin="round" class="pin-fr"/>';
 s+='<path d="'+fr+'" transform="translate(24 24) scale(.84) translate(-24 -24)" fill="none" stroke="'+col+'" stroke-opacity="'+(lock?.28:.4)+'" stroke-width="'+(.9/.84).toFixed(2)+'" stroke-linejoin="round" stroke-dasharray="1.2 3.1"/>'; // perforated inner line
 s+='<path d="'+fr+'" transform="translate(24 24) scale(.97) translate(-24 -24)" fill="none" stroke="#fff" stroke-opacity="'+(lock?.04:.1)+'" stroke-width=".8"/>'; // bevel highlight
 s+=gl;
 if(o.tier!=null){for(let i=0;i<3;i++)s+='<rect x="'+(19+i*4.4)+'" y="41" width="2.6" height="1.6" fill="'+(i<=o.tier?(lock?col:AMBER):'#ffffff')+'" opacity="'+(i<=o.tier?1:.14)+'"/>'}
 if(sel){s+='<g stroke="'+AMBER+'" stroke-width="1.6" fill="none" stroke-linecap="square"><path d="M3 9V3H9M39 3H45V9M45 39V45H39M9 45H3V39"/></g>'}
 if(lock){s+='<g transform="translate(31.5 31.5)"><rect x="-1" y="3" width="11" height="8.4" fill="#0b0f13" stroke="#9aa4ae" stroke-width="1.3"/><path d="M1.6 3V1.2A3.9 3.9 0 0 1 9.4 1.2V3" fill="none" stroke="#9aa4ae" stroke-width="1.3"/><rect x="4" y="5.6" width="2" height="3" fill="#9aa4ae"/></g>'}
 if(act){s+='<circle cx="40" cy="8" r="4.2" fill="'+INK+'" stroke="'+AMBER+'" stroke-width="1.2"/><circle cx="40" cy="8" r="2" fill="'+AMBER+'"/>'}
 return s+'</svg>'}
function dataUri(id,size,o){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(id,size,o))}
function dataUriB64(id,size,o){const x=svg(id,size,o);return 'data:image/svg+xml;base64,'+(typeof btoa==='function'?btoa(unescape(encodeURIComponent(x))):Buffer.from(x).toString('base64'))}
function inject(){if(typeof document==='undefined'||document.getElementById('pin-css'))return;const st=document.createElement('style');st.id='pin-css';
 st.textContent='.pin{display:inline-block;vertical-align:middle;flex:none;overflow:visible;transition:filter .12s}'
 +'.pin:hover,button:hover>.pin,.pk:hover .pin,.xb-po:hover .pin{filter:brightness(1.18) drop-shadow(0 0 1.5px currentColor)}'
 +'.pin-sel .pin-fr{animation:pinPop .26s ease-out}.pin-rev{animation:pinRev .5s ease-out}'
 +'@keyframes pinPop{0%{transform:scale(.94)}60%{transform:scale(1.04)}100%{transform:scale(1)}}'
 +'@keyframes pinRev{0%{opacity:.25;filter:brightness(2.2)}100%{opacity:1;filter:none}}'
 +'.pin-sel .pin-fr,.pin-rev{transform-box:fill-box;transform-origin:center}'
 +'@media(prefers-reduced-motion:reduce){.pin-sel .pin-fr,.pin-rev{animation:none}}';
 document.head.appendChild(st)}
const API={svg:function(id,size,o){inject();return svg(id,size,o)},dataUri,dataUriB64,inject,CAT,CATN,FRAME,
 ids:()=>Object.keys(reg),has:id=>!!reg[id],meta:id=>reg[id]?{set:reg[id].set,key:reg[id].key,cat:reg[id].cat,color:CAT[reg[id].cat]}:null,
 /* validation: every perk in the live data tables must have an icon, and no two perks of a set may share artwork */
 validate:function(rlmPerks,brxPerks){const out={missing:[],dupes:[],badCat:[],count:0};const seen={};
  (rlmPerks||[]).forEach(L=>L.forEach(p=>{const id='rlm:'+p[0];if(!reg[id])out.missing.push(id)}));
  (brxPerks||[]).forEach(L=>L.forEach(p=>{const id='brx:'+p.k;if(!reg[id])out.missing.push(id);else if(reg[id].cat!==p.c)out.badCat.push(id+' icon='+reg[id].cat+' data='+p.c)}));
  for(const id in reg){const key=id.split(':')[0]+'|'+reg[id].g;(seen[key]=seen[key]||[]).push(id);out.count++}
  for(const k in seen)if(seen[k].length>1)out.dupes.push(seen[k]);return out},
 /* back-compat helpers used by realism.html / brx.js */
 rlm:function(k,size,state,o){return API.svg('rlm:'+k,size,Object.assign({state:state||'default'},o||{}))},
 brx:function(P,size,state,o){return API.svg('brx:'+(P&&P.k),size,Object.assign({state:state||'default',label:P&&P.n},o||{}))}};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else G.PIN=API;
})(typeof window!=='undefined'?window:globalThis);
