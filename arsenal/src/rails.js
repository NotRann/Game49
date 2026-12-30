/* rails.js — the places along a handguard where something can be clamped on, and what is in the way there. Pure: used by the rules (arena/parts.js), by the drawing (extras.js) and by the tests.
   The measures come from the weapon's own model (spec): length of the handguard and barrel, the places for a laser (la) and for something below (un). Centimetres; x along the barrel, muzzle forward.
   Sides: R right, L left, B below, T on top. Place 1 is the one nearest to the muzzle. */
export const PITCH = 4.8, MOST = 4, SIDES = { R: 'รางขวา', L: 'รางซ้าย', B: 'รางล่าง', T: 'รางบน' };
/* what can be clamped on: [id, English name, note, line of effects, length, sides]. need: only together with one of these. one: a gun has use for one */
export const ACC = [
  ['lamp', 'Compact Weapon Light', 'ไฟฉายสั้น ทำให้ศัตรูใกล้ๆ ตาพร่า แต่เห็นคุณจากไกลและจากด้านข้าง', 'hip-4 inc-1 noise+22 ads+6 stf+4 mv-1', 6, 'RLBT'],
  ['dot', 'Offset Laser', 'เลเซอร์เล็กจุดเขียว ใส่คู่กับตัวหลักได้', 'hip-9 noise+8 ads+2 mv-.2', 4.6, 'RLT'],
  ['stop', 'Hand Stop', 'กันมือไถล จับที่เดิมทุกครั้ง', 'side-4 rec+2 stf+3', 2.6, 'B'],
  ['stub', 'Stub Grip', 'ด้ามสั้น กดปลายปืนลง', 'up-4 ads+3 mv-.3', 3.6, 'B'],
  ['cover', 'Ribbed Rail Cover', 'แผ่นปิดรางยาว จับแน่นตอนยิงต่อเนื่อง', 'inc-4 side-2 ads+2 mv-.4', 8.8, 'RLB'],
  ['weight', 'Rail Weight', 'ตุ้มถ่วงปลายปืน นิ่งขึ้นแต่หนัก', 'up-5 stab-4 ads+6 stf+4 mv-1.2', 4.4, 'RLB'],
  ['sling', 'Sling Mount', 'ห่วงสายสะพาย ปืนชิดตัวตอนวิ่ง', 'stf-6 mv+.8 side+3', 2.4, 'RL'],
  ['pad', 'Pressure Pad', 'สวิตช์ใต้นิ้วของไฟหรือเลเซอร์ ต้องมีอย่างใดอย่างหนึ่งก่อน', 'ads-2 stf-3 inc+3', 4.6, 'LT']
];
const A = Object.fromEntries(ACC.map((a) => [a[0], a])), ONE = { sling: 1, pad: 1 };
export const KEYS = ['R', 'L', 'B', 'T'].flatMap((s) => Array.from({ length: MOST }, (_, i) => 'x' + s.toLowerCase() + (i + 1))), isRail = (k) => /^x[rlbt][1-9]$/.test(k), sideOf = (k) => k[1].toUpperCase(), noOf = (k) => +k[2];
/* length factor of every barrel of the shared slot, as forge.js draws it */ let BL = null; export const barrels = (f) => { BL = f; };
export function guard(s, att) {
  if (!s || s.pistol || !s.hg || s.xbow || s.launcher || s.fic) return null; const B = s.bl; let bl = B ? B.n : 0; if (B && att && att.bar != null && BL && BL[att.bar]) bl = Math.max(s.hg.min || 4, B.vis || 0, bl * BL[att.bar]); const n = Math.min(s.hg.n, Math.max(5, bl - (s.hg.gap == null ? 1.6 : s.hg.gap))), x0 = Math.max(1.4, (s.hg.x || 0) + .6), x1 = (s.hg.x || 0) + n + (att && att.xhg === 'ext' ? 3.2 : 0) - .4; return { x0, x1, n, bl };
}
/* which sides have a rail with these parts: '' or why not. some: could have with another handguard */
export function side(s, d, att, some) { const g = guard(s, att || {}); if (!g) return 'ปืนนี้ไม่มีประกับที่มีราง'; const q = att && att.xhg; if (some || q === 'quad') return s.un || s.la || s.hg.n > 12 ? '' : 'ประกับของปืนนี้ติดรางไม่ได้'; if (q === 'slim') return 'ประกับท่อบางไม่มีราง ใช้ Quad Rail Handguard'; if (d === 'T') return 'ต้องใช้ประกับราง (Quad Rail Handguard) ก่อน'; if (d === 'B') return s.un ? '' : 'ใต้ประกับไม่มีราง ต้องใช้ Quad Rail Handguard'; return s.la ? '' : 'ข้างประกับไม่มีราง ต้องใช้ Quad Rail Handguard'; }
export const count = (s, att) => { const g = guard(s, att || {}); return g ? Math.max(0, Math.min(MOST, Math.floor((g.x1 - g.x0) / PITCH + .001))) : 0; };
/* the middle of a place, along the gun */ export const at = (s, k, att) => { const g = guard(s, att || {}); return g ? g.x1 - PITCH * (noOf(k) - .5) : 0; };
/* everything that takes up room on a side now: [from, to, slot] */
export function taken(s, d, att, not) {
  const o = [], g = guard(s, att); if (!g) return o; if (d === 'R' && att.las != null && not !== 'las' && s.la) { const x = Math.min(s.la.x, g.n - 3.6, g.bl - 4), h = [4, 2.7, 3, 4.4, 2.2, 5.8, 4.7][att.las] || 3; o.push([x - h, x + h, 'las']); }
  if (d === 'B' && att.ub != null && not !== 'ub' && s.un) { const L = att.ub >= 11, x = L ? Math.min(Math.max(s.un.x, 13.4), g.bl - 14) : Math.min(s.un.x, g.n - 2.6, g.bl - 3); o.push(L ? [x - 9, x + 14, 'ub'] : [x - 2.1, x + 2.1, 'ub']); } if (d === 'B' && att.xbp != null && not !== 'xbp') o.push([g.x1 - 5.8, g.x1 - 2.2, 'xbp']);
  for (const k in att) if (isRail(k) && k !== not && sideOf(k) === d && A[att[k]]) { const x = at(s, k, att), h = A[att[k]][4] / 2; o.push([x - h, x + h, k]); } return o;
}
/* '' or why this cannot be clamped on here. i missing: could this place exist on this gun at all. name(k): what is fitted there, in words */
export function fit(s, k, att, i, name) {
  const d = sideOf(k), a = att || {}; if (i == null) return side(s, d, {}, true) || (noOf(k) > count(s, { xhg: 'ext' }) ? 'ประกับสั้นเกินไป' : ''); const w = side(s, d, a); if (w) return w; if (noOf(k) > count(s, a)) return 'ประกับที่ใส่อยู่สั้นเกินไป ไม่มีรางถึงตำแหน่งนี้';
  const q = A[i]; if (!q) return 'ไม่มีชิ้นนี้'; if (!q[5].includes(d)) return `ติด${SIDES[d]}ไม่ได้`; const g = guard(s, a), x = at(s, k, a), h = q[4] / 2; if (x + h > g.x1 + 1.2 || x - h < g.x0 - .8) return `พื้นที่รางไม่พอ ต้องใช้ ${q[4]} ซม.`;
  for (const [f, e, z] of taken(s, d, a, k)) if (x - h < e - .15 && x + h > f + .15) return `ตำแหน่งนี้มี ${name ? name(z) : z} อยู่ เหลือที่ไม่พอ`;
  for (const z in a) if (z !== k && isRail(z) && a[z] === i && ONE[i]) return 'ใส่ชิ้นนี้ไว้แล้ว ปืนหนึ่งกระบอกใช้ได้อันเดียว'; if (i === 'pad' && !(a.las != null || Object.keys(a).some((z) => isRail(z) && z !== k && ['lamp', 'dot'].includes(a[z])))) return 'ต้องมีไฟฉายหรือเลเซอร์บนปืนก่อน'; return '';
}
/* fitted parts that have lost what held them, after something else was changed */ export const loose = (s, att) => { let a = { ...att }; const o = []; for (let n = 0; n < 12; n++) { const k = Object.keys(a).find((z) => isRail(z) && fit(s, z, a, a[z])); if (!k) break; o.push([k, a[k], fit(s, k, a, a[k])]); delete a[k]; } return o; };
/* the slots, in the form of parts.js */ export const SLOTS = Object.fromEntries(KEYS.map((k) => [k, { n: `${SIDES[sideOf(k)]} ${noOf(k)}`, en: `Rail ${sideOf(k)}${noOf(k)}`, rail: 1, p: ACC.filter((q) => q[5].includes(sideOf(k))).map((q) => q.slice(0, 4)) }]));
