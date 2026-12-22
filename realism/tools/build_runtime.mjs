// Builds the Phaser page shell (HTML + CSS only) from realism.html. The simulation is NOT generated any more: it lives in realism/native/ and is edited there.
// realism.html keeps its own copy until cutover; realism/tools/map_sweep.py compares the two frame by frame.
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../../realism.html', import.meta.url), 'utf8');
// 4. runtime shell page
let h = src;
const s0 = h.indexOf('<script>\n(()=>{');
h = h.slice(0, s0) + '<script src="vendor/phaser-4.3.0.min.js"></script>\n<script type="module" src="native/index.js?v=6"></script>\n<script type="module" src="match/boot.js?v=6"></script>\n</body></html>\n';
h = h.replace('<div id="stage">\n<canvas id="cv"></canvas>', '<div id="stage">\n<div id="phaser"></div>\n<canvas id="cv"></canvas>');
h = h.replace(/src="(perk_insignia|realism_perks_data|opx_data|realism_maps)\.js/g, 'src="../$1.js');
h = h.replace('</style>', '#phaser{position:absolute;inset:0}#phaser canvas{width:100%;height:100%;display:block}#cv{background:transparent;z-index:0}body.pmenu #sPs,body.pmenu #sEnd{opacity:0;pointer-events:none}body.pm-open #cv{pointer-events:none}body.pm-open #top,body.pm-open #feed,body.pm-open #bl,body.pm-open #br,body.pm-open #mm,body.pm-open #tc{visibility:hidden}body.ptouch #tc{display:none!important}body.ptouch #cv{pointer-events:none}body.ptouch.tcport #br{bottom:var(--tcb)!important}body.ptouch.tcleft:not(.tcport) #bl{left:calc(190px + var(--sl))!important;top:calc(8px + var(--st))!important}body.ptouch,body.ptouch #phaser canvas{touch-action:none;overscroll-behavior:none;-webkit-user-select:none;user-select:none}body.phud #top,body.phud #feed,body.phud #bl,body.phud #br,body.phud #mm{display:none!important}</style>');
fs.writeFileSync(new URL('../play.html', import.meta.url), h);
console.log('play.html written');
