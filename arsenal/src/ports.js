/* ports.js — the opening the empties come out of, for every weapon by the way its own action works.
   The opening is really cut out of the receiver (or the slide): every wall in the way is clipped against the shape, a lined pocket is put behind it, and the bolt that lies in the pocket moves in it.
   Which weapon has which: OF below, first line that fits. One entry of FAM is one way of building it.
   side  R right · L left · B below · 0 no opening (revolvers, break-open, caseless, energy)
   len, h  size in cm · dx, dy  moved from the place given by the model (spec.am) · cut  corners: [front top, rear top, rear bottom, front bottom] as [along, up]
   cover  dust = sprung flap below the opening, open once the bolt has moved · lid = flap hinged on top   defl  bump, wedge = what throws the case clear   bolt  round, flat, none (the weapon has its own)
   ej  where the case goes: right, up, forward (a share of the speed; for side L the right is turned round) */
import { BufferGeometry, BufferAttribute } from 'three';
const c4 = (a, b, c, d) => [a, b, c, d], Z = [0, 0], q = (v) => [v, v];
export const FAM = {
  ar: { side: 'R', len: 5.4, h: 1.5, cut: c4(q(.2), q(.2), q(.12), q(.12)), cover: 'dust', defl: 'bump', bolt: 'round', ej: [1.5, .9, -.35] },
  arP: { side: 'R', len: 4.6, h: 1.4, cut: c4(q(.2), q(.2), q(.12), q(.12)), cover: 'dust', defl: 'bump', bolt: 'round', ej: [1.5, .8, -.3] },
  ar10: { side: 'R', len: 7, h: 1.75, cut: c4(q(.22), q(.22), q(.14), q(.14)), cover: 'dust', defl: 'bump', bolt: 'round', ej: [1.6, 1, -.3] },
  mod: { side: 'R', len: 5.8, h: 1.55, cut: c4(q(.3), q(.3), q(.1), q(.1)), defl: 'wedge', bolt: 'round', ej: [1.5, 1, -.1] },
  modL: { side: 'R', len: 7.2, h: 1.7, cut: c4(q(.3), q(.3), q(.1), q(.1)), defl: 'wedge', bolt: 'round', ej: [1.6, 1, -.1] },
  g36: { side: 'R', len: 6.2, h: 1.5, cut: c4(Z, Z, q(.35), Z), defl: 'wedge', bolt: 'round', ej: [1.4, 1, .1] },
  sig: { side: 'R', len: 6.6, h: 1.45, cut: c4(q(.12), q(.5), q(.12), q(.12)), bolt: 'flat', ej: [1.5, 1.1, .4] },
  ar18: { side: 'R', len: 6, h: 1.4, cut: c4(Z, Z, Z, Z), cover: 'dust', bolt: 'round', ej: [1.5, .9, .1] },
  ak: { side: 'R', len: 7.6, h: 1.5, dy: .3, cut: c4([.5, .5], [.2, .2], Z, [.9, .5]), bolt: 'flat', ej: [1.6, 1.3, .8] },
  akS: { side: 'R', len: 5.2, h: 1.4, dy: .3, cut: c4([.4, .4], [.2, .2], Z, [.6, .4]), bolt: 'flat', ej: [1.5, 1.2, .6] },
  hk: { side: 'R', len: 6, h: 1.6, cut: c4(q(.2), [.5, .5], [.9, .8], [.4, .3]), bolt: 'round', ej: [1.7, 1.1, .7] },
  mp5: { side: 'R', len: 3.8, h: 1.35, cut: c4(q(.18), [.4, .4], [.6, .6], [.3, .3]), bolt: 'round', ej: [1.5, 1.1, .5] },
  fal: { side: 'R', len: 6.6, h: 1.8, cut: c4(q(.15), q(.15), [.7, .5], q(.15)), bolt: 'flat', ej: [1.6, 1.1, .6] },
  garand: { side: 'R', len: 7.4, h: 1.3, cut: c4(q(.3), q(.3), q(.1), q(.1)), bolt: 'round', ej: [.9, 1.7, .7] },
  stg: { side: 'R', len: 5.6, h: 1.6, cut: c4(Z, Z, Z, Z), cover: 'dust', bolt: 'flat', ej: [1.5, 1, .4] },
  bar: { side: 'R', len: 7.2, h: 1.7, cut: c4(q(.7), q(.2), q(.2), q(.7)), bolt: 'flat', ej: [1.5, 1.1, .3] },
  rim: { side: 'R', len: 3.4, h: 1.1, cut: c4(q(.3), q(.3), q(.3), q(.3)), bolt: 'round', ej: [1.2, .8, .1] },
  smg: { side: 'R', len: 4.4, h: 1.35, cut: c4(q(.3), q(.3), q(.12), q(.12)), defl: 'wedge', bolt: 'round', ej: [1.4, .9, .1] },
  smgR: { side: 'R', len: 4.4, h: 1.4, cut: c4([.9, .5], q(.15), [.9, .5], q(.15)), bolt: 'round', ej: [1.4, 1, .2] },
  tube: { side: 'R', len: 4.6, h: 1.5, cut: c4(q(.45), q(.45), q(.45), q(.45)), bolt: 'round', ej: [1.4, 1.2, .1] },
  uzi: { side: 'R', len: 4.2, h: 1.7, cut: c4(q(.12), q(.12), q(.12), q(.12)), bolt: 'flat', ej: [1.3, 1.3, .1] },
  grease: { side: 'R', len: 5.2, h: 1.7, cut: c4(Z, Z, Z, Z), cover: 'lid', bolt: 'round', ej: [1.3, 1.2, .1] },
  vec: { side: 'R', len: 3.4, h: 1.3, cut: c4(q(.35), q(.1), q(.35), q(.1)), bolt: 'flat', ej: [1.4, .7, .3] },
  mp7: { side: 'R', len: 3.6, h: 1.05, cut: c4(q(.3), q(.1), q(.1), q(.3)), bolt: 'round', ej: [1.4, .8, .2] },
  bp: { side: 'R', len: 6, h: 1.6, cut: c4(q(.35), q(.35), q(.35), q(.35)), defl: 'wedge', bolt: 'round', ej: [1.6, .5, .5] },
  aug: { side: 'R', len: 6.2, h: 1.7, cut: c4([.6, .6], [.3, .3], [.3, .3], [.6, .6]), defl: 'wedge', bolt: 'round', ej: [1.6, .5, .6] },
  sa80: { side: 'R', len: 6, h: 1.6, cut: c4(Z, Z, Z, Z), cover: 'dust', defl: 'bump', bolt: 'round', ej: [1.5, .7, .9] },
  bpS: { side: 'R', len: 4.4, h: 1.4, cut: c4(q(.3), q(.3), q(.3), q(.3)), bolt: 'round', ej: [1.5, .5, .4] },
  front: { side: 'R', at: 'fore', len: 3.2, h: 1.3, cut: c4([.9, .5], q(.1), q(.1), [.2, .2]), bolt: 'none', chute: 1, ej: [.35, .1, 1.5] },
  mg: { side: 'R', len: 6.2, h: 1.5, cut: c4(q(.15), q(.15), q(.15), q(.15)), cover: 'dust', bolt: 'round', ej: [1.6, .7, .1] },
  mgR: { side: 'R', len: 6.4, h: 1.6, cut: c4(q(.4), q(.15), q(.15), q(.4)), bolt: 'round', ej: [1.6, .8, .2] },
  pk: { side: 'L', dx: -6.6, len: 5.4, h: 1.4, cut: c4(Z, Z, q(.3), q(.3)), cover: 'dust', bolt: 'flat', ej: [1.6, .6, .1] },
  down: { side: 'B', len: 5.6, h: 1.8, cut: c4(q(.3), q(.3), q(.3), q(.3)), bolt: 'flat', ej: [.15, -1.4, .1] },
  downR: { side: 'R', dx: -1.6, dy: -3.55, len: 6, h: 1.25, cut: c4(q(.2), q(.2), q(.3), q(.3)), bolt: 'none', chute: 1, ej: [.8, -1.2, .1] },
  downS: { side: 'B', len: 7.6, h: 2.2, cut: c4(q(.5), q(.5), q(.5), q(.5)), bolt: 'none', lifter: 1, ej: [.2, -1.3, .1] },
  p57: { side: 'B', dx: 4, len: 4, h: 1.7, cut: c4(q(.2), q(.2), q(.2), q(.2)), bolt: 'none', ej: [.1, -.6, .05] },
  p90: { side: 'B', len: 3.6, h: 1.7, cut: c4(q(.3), q(.3), q(.3), q(.3)), bolt: 'none', ej: [.1, -.6, .05] },
  shot: { side: 'R', len: 7.8, h: 1.75, cut: c4([.5, .35], [.25, .25], [.25, .25], [.5, .35]), bolt: 'round', shell: 1, ej: [1.5, .9, .1] },
  shotA: { side: 'R', len: 8, h: 1.9, cut: c4([.3, .3], [.7, .5], [.7, .5], [.3, .3]), bolt: 'flat', shell: 1, ej: [1.6, 1, .3] },
  shotM: { side: 'R', len: 7.6, h: 1.75, dy: .3, cut: c4([.5, .4], q(.2), Z, [.8, .5]), bolt: 'flat', shell: 1, ej: [1.6, 1.2, .5] },
  lever: { side: 'R', len: 6, h: 1.35, cut: c4(q(.5), q(.3), q(.3), q(.5)), bolt: 'round', ej: [1.1, 1.4, -.2] },
  big: { side: 'R', len: 11, h: 2.1, cut: c4(q(.4), q(.4), q(.3), q(.3)), defl: 'bump', bolt: 'round', ej: [1.8, .8, .1] },
  bolt: { side: 'R', len: 8, h: 1.5, cut: c4(q(.5), q(.3), q(.3), q(.5)), bolt: 'own', ej: [1.1, 1.2, -.25] },
  boltL: { side: 'R', len: 10.5, h: 1.9, cut: c4(q(.5), q(.4), q(.4), q(.5)), bolt: 'own', ej: [1.2, 1.2, -.25] },
  pist: { side: 'S', ej: [1.3, 1.2, -.3] },
  pistT: { side: 'R', len: 4, h: 1.3, cut: c4(q(.2), q(.2), q(.2), q(.2)), bolt: 'round', hdl: 0, ej: [1.2, 1.4, .1] },
  none: { side: 0 }
};
/* [class or *, name, family] */
const OF = [
  ['ln', /./, 'none'], ['hg', /Model 500|Python|RSh|Mateba|1858|Judge|Redhawk|MTs-569|REX|Stubb|Mojave|Astaroth|TP-82|SASS|Thunder|Lantern|Sparrow/, 'none'], ['hg', /./, 'pist'],
  ['*', /G11|X9 Mav|Coilgun|FT300|Crossbow|Torque 35|Hornbill|Stormcell|Longwave|Ionfall|Gecko|Lodestone|Sunder|Mekong|Fathom|Arcspread|Static M3|XR-3 Ion|MORS|Warden/, 'none'],
  ['*', /Citori|Stevens DB|DT11|M79/, 'none'],
  ['*', /AR-57/, 'p57'], ['*', /P90|Carbon 57/, 'p90'], ['ar', /F2000|Maddox RFB/, 'front'],
  ['sg', /Ithaca|KSG|DP-12/, 'downS'], ['lmg', /MG 34|MG 42|MG3 |MG80|RAPP|GPMG|MG5|MG4|Ameli|RPD|MK\.78/, 'down'], ['lmg', /PKM|Pecheneg|Type 73|Feng/, 'pk'],
  ['sg', /Saiga|Vepr/, 'shotM'], ['sg', /Ironhide|SSG-410/, 'lever'], ['sg', /USAS|AA-12|SG-12|Origin|Riveter|Akita|SCX|Flock/, 'shotA'], ['sg', /Striker/, 'none'], ['sg', /./, 'shot'],
  ['mk', /Marlin|MK2 Carbine/, 'lever'], ['*', /M82|XM109|Lynx|Signal \.50|KORD/, 'big'], ['mk', /10-22/, 'rim'], ['smg', /MGV/, 'rim'],
  ['*', /M14|EBR|SKS|Type 63|M21|M34 Nova/, 'garand'],
  ['*', /AUG|MX9|EF88/, 'aug'], ['*', /L85|L86|L22/, 'sa80'], ['smg', /Tavor 9|LAPA|Razor|P50|Arm Pistol/, 'bpS'],
  ['*', /FAMAS|QBZ|QBU|Groza|ShAK|Tavor|TKB|VHS|Geist|Hyeon|BAL-27|Squall|XM325|Swordfish|Carrack|SVU|WA2000|Whisperline/, 'bp'],
  ['*', /UMP|PDC-45/, 'smgR'], ['*', /MP5|Shroud/, 'mp5'], ['*', /HK33|CETME Model|HK91/, 'hk'], ['*', /FAL\b|FALO|SA58|Han 86/, 'fal'], ['*', /STG44|FG 42/, 'stg'], ['*', /BAR$/, 'bar'],
  ['smg', /Bizon|Vityaz|AKS/, 'akS'], ['*', /AK|AN-94|Galil|AS Val|RPK|Vintorez|Dragunov|AEK|Type 88|PU-21|Sokol|Kastov|Longbow|Sleeper|Shuttle|Taphan|PP-19|Banyan|Estuary/, 'ak'],
  ['*', /SIG SG|SWAT 5|Stoner 63A/, 'sig'], ['*', /AR-18|K1A|K2$|LSV/, 'ar18'], ['*', /G36|MG36|PL8|M8A1/, 'g36'],
  ['*', /SCAR-H|SSR|Patriot|BREN 2|ARX200|TAQ-M|DM56|Heron|Relay|Shadow SK/, 'modL'], ['*', /SCAR|HAMR|ACR|HK433|APC556|BREN|DS20|Axion|MXR|EGRT|VX Comp|Monsoon|Twinrail|KRS|Needlework/, 'mod'],
  ['*', /SR-25|716|SPEAR|HCAR|M110|M28|MAR-9|Mjolnir|MK35|FTAC Recon|C25/, 'ar10'],
  ['smg', /Uzi|MAC-10|OTs|RAMA|Gremlin|Nyx|FIVE-0/, 'uzi'], ['smg', /M3A1|Milano/, 'grease'], ['smg', /PPSh|TEC-9|Striga/, 'tube'], ['smg', /Vector/, 'vec'], ['smg', /MP7|Kogot|LC10|MPC/, 'mp7'],
  ['smg', /CMMG|LWRC|MPX|RK-9|Colt 633/, 'arP'], ['smg', /./, 'smg'],
  ['lmg', /Minimi|M249|Stoner|XMG|Mammoth|FiNN|Eradicator|Evolvere|ChainSAW/, 'mg'], ['lmg', /M60|Negev|APOC|RAAL|Buffalo/, 'mgR'],
  ['sn', /CheyTac|Imperium|AX50|HDR|BFG|SFG|Hecate|DSR|Vykhlop|Signalman|20mm/, 'boltL'], ['mk', /SA-B/, 'boltL'], ['sn', /./, 'bolt'], ['mk', /Mosin|Obrez|Mauser|Remington|Mini Fix|Oris/, 'bolt'], 
  ['*', /./, 'ar']
];
/* a conversion that changes the action changes the opening with it. '' = what it puts in place of the receiver has none */
const KIT = { over: 'none', breach: 'shot', slug: '', monster: 'big' };
export const familyOf = (id, kit) => { if (kit && KIT[kit]) return KIT[kit]; const [c, n] = id.split('|'); for (const [k, re, f] of OF) if ((k === '*' || k === c) && re.test(n)) return f; return 'ar'; };
/* the outline, walking round it: along, up; from the front top corner backwards */
export function outline(F, x, y) { const a = x + F.len / 2, b = x - F.len / 2, t = y + F.h / 2, u = y - F.h / 2, [ft, rt, rb, fb] = F.cut, P = []; const put = (px, py) => { const l = P[P.length - 1]; if (!l || Math.hypot(l[0] - px, l[1] - py) > .02) P.push([px, py]); }; put(a, t - ft[1]); put(a - ft[0], t); put(b + rt[0], t); put(b, t - rt[1]); put(b, u + rb[1]); put(b + rb[0], u); put(a - fb[0], u); put(a, u + fb[1]); return P; }
/* the triangles of geometry g without what lies inside all the planes [nx, ny, nz, d]: inside is n·p > d */
export function carve(g, planes) {
  const A = g.attributes, K = Object.keys(A), size = K.map((k) => A[k].itemSize), W = size.reduce((a, b) => a + b, 0), oP = size.slice(0, K.indexOf('position')).reduce((a, b) => a + b, 0), n = A.position.count, out = []; let hit = false;
  const get = (i) => { const v = new Float32Array(W); let o = 0; K.forEach((k, j) => { for (let c = 0; c < size[j]; c++) v[o++] = A[k].array[i * size[j] + c]; }); return v; }, side = (v, p) => p[0] * v[oP] + p[1] * v[oP + 1] + p[2] * v[oP + 2] - p[3], mix = (a, b, t) => { const v = new Float32Array(W); for (let i = 0; i < W; i++) v[i] = a[i] + (b[i] - a[i]) * t; return v; };
  const fan = (L) => { for (let i = 1; i < L.length - 1; i++) out.push(L[0], L[i], L[i + 1]); };
  for (let i = 0; i < n; i += 3) { const T = [get(i), get(i + 1), get(i + 2)]; if (planes.some((p) => T.every((v) => side(v, p) <= 1e-5))) { out.push(...T); continue; }
    let L = T; hit = true; for (const p of planes) { const I = [], O = []; for (let k = 0; k < L.length; k++) { const a = L[k], b = L[(k + 1) % L.length], da = side(a, p), db = side(b, p); (da > 0 ? I : O).push(a); if (da > 0 !== db > 0) { const m = mix(a, b, da / (da - db)); I.push(m); O.push(m); } } if (O.length > 2) fan(O); L = I; if (L.length < 3) break; } }
  if (!hit) return g; const o = new BufferGeometry(); let off = 0; K.forEach((k, j) => { const a = new Float32Array(out.length * size[j]); out.forEach((v, i) => { for (let c = 0; c < size[j]; c++) a[i * size[j] + c] = v[off + c]; }); off += size[j]; o.setAttribute(k, new BufferAttribute(a, size[j])); }); return o; }
/* a flat strip of walls: quads [[p, q, r, s] …], each lit from the side it faces */
export function quads(Q) { const P = [], N = [], U = []; for (const [a, b, c, d] of Q) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; for (const p of [a, b, c, a, c, d]) { P.push(...p); N.push(n[0] / l, n[1] / l, n[2] / l); U.push(p[0] / 7, (p[1] + p[2]) / 7); } } const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(U), 2)); return g; }
