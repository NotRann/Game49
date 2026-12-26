/* touch_layout.js — where the touch controls of ARENA FPS stand. Numbers only, no page: checked by arsenal/tools/arena_touch_check.mjs.
   One unit is one CSS pixel on a phone that is 390 high; other screens scale it. A control keeps to an edge (a: l r c, v: b t), so nothing depends on one screen size.
   LEFT moving · MIDDLE and everything free: looking · RIGHT fighting, in an arc round the fire button · LOWER MIDDLE equipment, and picking up on its own above it */
export const MIN = 44, GAP = 4;
/* k: [edge, edge, x, y, size, critical, may be hidden, hidden at first, name] */
export const DEF = {
  js: ['l', 'b', 104, 104, 116, 1, 0, 0, 'จอยเดิน'], f: ['r', 'b', 118, 108, 86, 1, 0, 0, 'ยิง'], ads: ['r', 'b', 200, 64, 62, 1, 0, 0, 'เล็ง'], jump: ['r', 'b', 38, 134, 60, 1, 0, 0, 'กระโดด ข้าม ปีน'], slide: ['r', 'b', 38, 58, 60, 1, 0, 0, 'ย่อ สไลด์ แตะซ้ำตอนสไลด์: หงายหลัง ตอนกระโดด: พุ่ง (ยืนแตะสองครั้ง: หมอบ)'],
  rl: ['r', 'b', 124, 197, 50, 1, 0, 0, 'บรรจุ'], sw: ['r', 'b', 56, 208, 50, 1, 0, 0, 'สลับปืน'], ml: ['r', 'b', 199, 144, 48, 0, 1, 0, 'ฟาด (ค้าง: อาวุธประชิด)'], zm: ['r', 'b', 187, 208, 44, 0, 1, 0, 'กำลังขยาย'], nv: ['r', 'b', 40, 274, 44, 0, 1, 0, 'กล้องกลางคืน'],
  le: ['r', 'b', 262, 36, 50, 0, 1, 0, 'อุปกรณ์สังหาร'], ta: ['r', 'b', 324, 36, 50, 0, 1, 0, 'อุปกรณ์ยุทธวิธี'], gl: ['r', 'b', 386, 36, 46, 0, 1, 0, 'ลูกระเบิดใต้ลำกล้อง'], us: ['r', 'b', 324, 98, 56, 1, 0, 0, 'หยิบ เปิด วาง กู้'],
  ps: ['c', 't', 132, 28, 44, 1, 0, 0, 'พัก'], mo: ['c', 't', 196, 28, 44, 1, 0, 0, 'ปุ่มอื่น'], skb: ['l', 't', 84, 150, 46, 1, 0, 0, 'รางวัลต่อเนื่อง'],
  pr: ['r', 'b', 112, 256, 46, 0, 1, 1, 'หมอบ พุ่ง'], tc: ['l', 'b', 196, 60, 46, 0, 1, 1, 'วิ่งเร็ว'], f2: ['l', 'b', 60, 208, 60, 0, 1, 1, 'ยิงด้วยมือซ้าย']
};
/* drawn wider than high: half of what is added */ const WIDE = { us: 26, skb: 50 }, ARC = ['ads', 'jump', 'slide', 'rl', 'sw', 'ml', 'zm', 'nv', 'pr'], cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const unit = (w, h, k = 1) => cl(Math.min(h / 390, w / 760), .74, 1.45) * k;
export const FRESH = () => [{ n: 'มาตรฐาน', b: {} }, { n: 'สี่นิ้ว', b: { f2: { h: 0 }, pr: { h: 0 }, tc: { h: 0 } } }, { n: 'ปุ่มใหญ่', b: { f: { s: 1.14 }, ads: { s: 1.12 }, jump: { s: 1.08 }, slide: { s: 1.08 }, us: { s: 1.12 } }, gap: 1.14 }];
const cap = (q) => [[q.x - q.e, q.y], [q.x + q.e, q.y]];
/* gap between two controls, below 0 they touch. Wide ones are pills */
export function dist(p, q) { let d = 1e9; if (!p.e && !q.e) d = Math.hypot(p.x - q.x, p.y - q.y); else { const [a, b] = cap(p), [c, e] = cap(q), dx = Math.max(0, c[0] - b[0], a[0] - e[0]); d = Math.hypot(dx, p.y - q.y); } return d - p.r - q.r; }
/* P: a saved layout. S: safe edges {l,t,r,b}. → { u, L: [{ k, x, y, r, e, o, hid }] } with the centre in pixels */
export function solve(P, w, h, S = { l: 0, t: 0, r: 0, b: 0 }, k = 1) {
  const B = P.b || {}, u = unit(w - S.l - S.r, h - S.t - S.b, k), gap = P.gap || 1, L = [], F = { ...pos('f') };
  function pos(q) { const D = DEF[q], o = B[q] || {}; return { a: o.a || D[0], v: o.v || D[1], x: o.x == null ? D[2] : o.x, y: o.y == null ? D[3] : o.y, own: o.x != null }; }
  for (const q in DEF) { const D = DEF[q], o = B[q] || {}, p = pos(q), s = Math.max(MIN, D[4] * (o.s || 1) * u) / 2, e = (WIDE[q] || 0) * (o.s || 1) * u; let X = p.x, Y = p.y; if (gap !== 1 && !p.own && ARC.includes(q)) { X = F.x + (X - F.x) * gap; Y = F.y + (Y - F.y) * gap; }
    let a = p.a; if (P.hand) { a = a === 'l' ? 'r' : a === 'r' ? 'l' : a; } let x = a === 'l' ? S.l + X * u : a === 'r' ? w - S.r - X * u : (w + S.l - S.r) / 2 + X * u, y = p.v === 't' ? S.t + Y * u : h - S.b - Y * u;
    L.push({ k: q, x, y, r: s, e, o: o.o == null ? 1 : o.o, hid: o.h == null ? !!D[7] : !!o.h && !!D[6], crit: !!D[5] }); }
  const inside = (q) => { q.x = cl(q.x, S.l + q.r + q.e + 4, w - S.r - q.r - q.e - 4); q.y = cl(q.y, S.t + q.r + 4, h - S.b - q.r - 4); }; L.forEach(inside);
  return { u, L };
}
/* picking up keeps this far from what is pressed in a fight */ export const APART = 12, need = (a, b) => ((a.k === 'us' && /^(f2?|ads)$/.test(b.k)) || (b.k === 'us' && /^(f2?|ads)$/.test(a.k)) ? APART : 0);
/* moves apart what touches. The fire button and the stick stay, the others give way */
export function part(L, w, h, S = { l: 0, t: 0, r: 0, b: 0 }) { const V = L.filter((q) => !q.hid), wt = (q) => (q.k === 'f' || q.k === 'js' ? 0 : 1); for (let n = 0; n < 240; n++) { let hit = 0; for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) { const a = V[i], b = V[j], d = dist(a, b) - GAP - need(a, b); if (d >= -.01) continue; hit = 1; let x = b.x - a.x, y = b.y - a.y; if (a.e || b.e) x *= .4; let l = Math.hypot(x, y); if (l < .5) { x = 1; y = -1; l = 1.4; } const A = wt(a), C = wt(b), t = A + C || 2, m = (-d + .6) / t; a.x -= x / l * m * (A || (t === 2 ? 1 : 0)); a.y -= y / l * m * (A || (t === 2 ? 1 : 0)); b.x += x / l * m * (C || (t === 2 ? 1 : 0)); b.y += y / l * m * (C || (t === 2 ? 1 : 0)); } for (const q of V) { q.x = cl(q.x, S.l + q.r + q.e + 4, w - S.r - q.r - q.e - 4); q.y = cl(q.y, S.t + q.r + 4, h - S.b - q.r - 4); } if (!hit) return true; } return !bad(L, w, h, S).length; }
/* what is wrong with a layout: [[key, key or '', what]] */
export function bad(L, w, h, S = { l: 0, t: 0, r: 0, b: 0 }) { const o = [], V = L.filter((q) => !q.hid); for (const q of L) { if (q.hid && q.crit) o.push([q.k, '', 'hidden']); if (!q.hid && (q.x - q.r - q.e < S.l || q.x + q.r + q.e > w - S.r || q.y - q.r < S.t || q.y + q.r > h - S.b)) o.push([q.k, '', 'outside']); if (!q.hid && q.r * 2 < MIN - .5) o.push([q.k, '', 'small']); } for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) { const d = dist(V[i], V[j]); if (d < 0) o.push([V[i].k, V[j].k, 'overlap']); else if (d < need(V[i], V[j])) o.push([V[i].k, V[j].k, 'near']); } return o; }
/* a dragged control back into units, held to the nearest edge. hand: the layout is mirrored */
export function keep(k, x, y, w, h, S, u, hand) { const cx = (w + S.l - S.r) / 2, l = (x - S.l) / u, r = (w - S.r - x) / u, c = (x - cx) / u, a0 = Math.abs(c) * u < w * .1 ? 'c' : l < r ? 'l' : 'r', t = (y - S.t) / u, b = (h - S.b - y) / u, v = t < b ? 't' : 'b', R = (n) => Math.round(n * 10) / 10; const a = hand && a0 !== 'c' ? (a0 === 'l' ? 'r' : 'l') : a0; return { a, v, x: R(a0 === 'l' ? l : a0 === 'r' ? r : c), y: R(v === 't' ? t : b) }; }
/* the area in which a finger takes the stick */
export const stickZone = (x, y, w, h, hand) => (hand ? x > w * .6 : x < w * .4) && y > h * .28;
