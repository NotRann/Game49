/* byhand.js — weapons that are loaded by hand: revolvers, the grenade launcher, rockets and crossbows.
   The path of the round (or speed loader) is given in the weapon's own space and the hand follows it, so nothing can float next to the fingers. Times are in seconds. */
import { Group, Mesh, CylinderGeometry, Vector3 } from 'three';
import { seg, pul, curve } from './reload.js';
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
/* how far and about which line the cylinder swings out: revolvers to the left on a crane below, the launcher to the left below its top strap */
/* or, on a hinged frame (hng: where the hinge is), tips forward with the barrel and strap */ export const TIP = .95;
export const CRANE = (w) => (w.s.hng ? { y: -2.9, a: 0 } : w.s.cyl ? { y: 7.2, a: 1.25 } : { y: -2.9, a: -1.36 });
export function cylPt(w, x, y, z, k, out) { if (w.s.hng) { const [a, b] = w.s.hng, t = -TIP * k, C = Math.cos(t), S = Math.sin(t); return (out || new Vector3()).set(a + (x - a) * C - (y - b) * S, b + (x - a) * S + (y - b) * C, z); } const c = CRANE(w), t = c.a * k, C = Math.cos(t), S = Math.sin(t), h = y - c.y; return (out || new Vector3()).set(x, c.y + h * C - z * S, h * S + z * C); }
const ringR = (w) => (w.s.cyl ? 3.9 : w.D.mag[2] * .58);
/* middle of chamber i, at depth x, as the cylinder stands now */
export function chamber(w, i, x, k) { const a = i * 1.047 + (w.cylA || 0), r = ringR(w); return cylPt(w, x, Math.cos(a) * r + (w.s.cyl ? 0 : .1), Math.sin(a) * r, k); }
/* ---------- the things a hand can hold: x runs forward, 0 = the end that is pushed ---------- */
export function props(mat, keep) {
  const G = new Group(), T = {}, cyl = (r0, r1, a, b, m, y = 0, z = 0) => { const g = keep(new CylinderGeometry(r1, r0, b - a, 14)); g.rotateZ(-Math.PI / 2); g.translate((a + b) / 2, y, z); const q = new Mesh(g, mat(m)); q.userData.part = 'round'; return q; };
  const add = (k, ...m) => { const g = new Group(); m.forEach((q) => g.add(q)); g.visible = false; G.add(g); T[k] = g; return g; };
  add('round', cyl(.62, .62, 0, .25, 'brs'), cyl(.55, .53, .2, 3.6, 'brs'), cyl(.5, .2, 3.6, 5, 'cop'));
  add('gren', cyl(2, 2, 0, .4, 'gun'), cyl(1.9, 1.9, .3, 4.6, 'stl'), cyl(1.95, 1.95, 4.4, 6.4, 'od'), cyl(1.9, .7, 6.4, 9.6, 'ylw'));
  { const g = add('loader', cyl(1.5, 1.5, -1.5, -.5, 'blk'), cyl(.75, .85, -3.6, -1.5, 'gun')); const rs = []; for (let i = 0; i < 6; i++) { const c = new Group(); c.add(cyl(.62, .62, -.4, 0, 'brs'), cyl(.55, .53, 0, 3.4, 'brs'), cyl(.5, .2, 3.4, 4.8, 'cop')); g.add(c); rs.push(c); } g.userData.rs = rs; }
  add('dart', cyl(.3, .3, 0, 33, 'gun'), cyl(.5, .05, 33, 37, 'stl'), ...[0, 2.094, 4.189].map((a) => cyl(.12, .12, 1, 6, 'org', Math.cos(a) * .75, Math.sin(a) * .75)));
  G.visible = false; const e = new Vector3(); void e;
  return { G, set(it, w) { G.visible = !!it; if (!it) return; for (const k in T) T[k].visible = k === it.k; G.position.set(it.p[0], it.p[1], it.p[2]); G.rotation.set(it.r ? it.r[0] : 0, it.r ? it.r[1] : 0, it.r ? it.r[2] : 0, 'ZYX'); if (it.k === 'loader') { const r = ringR(w), rs = T.loader.userData.rs; T.loader.children[0].scale.set(1, (r + .45) / 1.5, (r + .45) / 1.5); rs.forEach((c, i) => { c.visible = !it.bare && i < Math.min(6, w.mag); c.position.set(0, Math.cos(i * 1.047) * r, Math.sin(i * 1.047) * r); }); } } };
}
const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k], arr = (v) => [v.x, v.y, v.z];
const pose = (A, p) => { A.px += p[0]; A.py += p[1]; A.pz += p[2]; A.rx += p[3]; A.ry += p[4]; A.rz += p[5]; };
/* from the belt to a point, by way of a point behind it, then straight in. g: 0 belt → 1 lined up → 2 in */
const way = (bag, pre, end, g) => (g < 1 ? lerp3(bag, pre, sm(g)) : lerp3(pre, end, sm(g - 1)));
/* ---------- revolvers ---------- */
/* a dry (or thrown-out) cylinder takes a speed loader; with live rounds left only the fired cases are changed, one by one */
export function revolver(w, o) {
  const S = cl(w.rl / 1.5, .85, 1.25), all = o.all, n = o.n, R = all ? 2.95 : 1.12 + .62 * n + .62, D = R * S, s = (x) => x * S / D, L0 = all ? 0 : s(1.12), st = s(.62), bag = [w.tr[0] - 3, -25, -13], X = -7.35;
  const O = [-.03, .1, -.05, .2, .04, -.2], U = [-.045, .11, -.03, .95, .02, -.2], N = [-.01, .13, -.07, -.04, .06, -.12], z = [0, 0, 0, 0, 0, 0], plus = (a, b) => a.map((q, i) => q + b[i]);
  const path = curve(all ? [[0, z], [s(.2), O], [s(.5), U], [s(.62), plus(U, [0, -.012, 0, -.05, 0, 0])], [s(.72), plus(U, [0, .004, 0, .03, 0, 0])], [s(1.05), N], [s(1.62), N], [s(1.68), plus(N, [.004, -.012, -.004, -.05, 0, 0])], [s(1.86), N], [s(2.34), plus(O, [0, -.02, 0, -.12, .2, .3])], [s(2.46), plus(O, [0, -.03, 0, -.16, .24, .5])], [1, z]] : [[0, z], [s(.2), O], [s(.5), plus(O, [0, .01, 0, .16, 0, 0])], [s(1), N], [1 - s(.55), N], [1 - s(.32), plus(O, [0, -.03, 0, -.16, .24, .4])], [1, z]]);
  const sh0 = all ? s(2.14) : 1 - s(.6), sh1 = all ? s(2.34) : 1 - s(.4), i0 = o.live;
  const f = (u, A) => {
    pose(A, path(u)); const k = (A.swing = seg(u, s(.14), s(.3)) * (1 - seg(u, sh0, sh1))); A.rth = pul(u, 0, s(.08), s(.14), s(.24));
    const c = arr(cylPt(w, -3, .1, 0, k)), side = [c[0], c[1] - .4 - ringR(w), c[2] - 1.4];
    if (u < s(all ? .36 : .4)) { A.lh = ['spot', seg(u, s(.02), s(.14)), side]; A.lp = 'rest'; return; }
    if (all && u < s(1.02)) { const h = seg(u, s(.36), s(.5)), p = pul(u, s(.54), s(.6), s(.68), s(.78)), rod = w.s.hng ? side : arr(cylPt(w, 3.6 - 2 * p, .1, 0, 1)); const dn = seg(u, s(.72), s(1.02)); A.lh = ['spot', 1, lerp3(lerp3(side, rod, h), [bag[0] - 2.6, bag[1], bag[2]], dn)]; A.lp = dn > .4 ? 'pinch' : w.s.hng ? 'rest' : 'palm'; A.lq = dn > .4 ? 'load' : h > .4 && !w.s.hng ? 'back2' : 'side'; A.rod = p; return; }
    if (!all && u < L0 - s(.06)) { const h = seg(u, s(.4), s(.55)), v = u / s(1) , pick = arr(chamber(w, Math.max(0, Math.floor((v - .5) * 2 * n * .999)), X - 1.2, 1)); A.rod = .45 * pul(u, s(.42), s(.52), s(.84), s(.95)); A.lh = ['spot', 1, lerp3(lerp3(side, pick, h), bag, seg(u, s(.76), L0 - s(.1)))]; A.lp = 'pinch'; A.lq = 'load'; return; }
    if (all && u < sh0 - s(.02)) { const g = seg(u, s(1.02), s(1.36)) + seg(u, s(1.4), s(1.6)), out = seg(u, s(1.7), s(1.92)), cc = (x) => arr(cylPt(w, x, .1, 0, 1)), p = out > 0 ? lerp3(cc(X), [X - 8, -16, -15], out * out) : way(bag, cc(X - 8), cc(X), g); A.item = { k: 'loader', p, r: [(w.cylA || 0) + CRANE(w).a + .5 * pul(u, s(1.6), s(1.68), s(1.72), s(1.9)), 0, -.5 * (1 - cl(g, 0, 1)) - .8 * out - (w.s.hng ? TIP : 0)], bare: u > s(1.66) }; const kn = lerp3([p[0] - 2.6, p[1], p[2]], side, seg(u, s(1.92), sh0 - s(.02))); if (u > s(1.92)) A.item = null; A.lh = ['spot', 1, kn]; A.lp = 'pinch'; A.lq = 'load'; return; }
    if (!all && u >= L0 - s(.06) && u < sh0) { const q = Math.max(0, (u - L0) / st), j = Math.min(n - 1, Math.floor(q)), v = q - j, tgt = (x) => arr(chamber(w, j, x, 1)), g = seg(v, .02, .5) + seg(v, .52, .76), back = seg(v, .8, 1), p = way(bag, tgt(X - 5), tgt(X), g); if (v < .77 && q < n) A.item = { k: 'round', p, r: [0, 0, -.6 * (1 - cl(g, 0, 1)) - (w.s.hng ? TIP : 0)] }; const h = v < .77 ? p : lerp3(tgt(X), j === n - 1 ? side : bag, back); A.lh = ['spot', 1, [h[0] - .2, h[1], h[2]]]; A.lp = 'pinch'; A.lq = 'load'; return; }
    A.lh = ['spot', 1 - seg(u, sh1, 1 - s(.04)), side]; A.lp = 'rest';
  };
  f.T = D; f.free = 1; const ev = [[s(.1), 'latch'], [s(.26), 'open']];
  if (all) ev.push([s(.6), 'dump'], [s(1), 'cloth'], [s(1.58), 'in'], [s(1.665), 'load'], [s(1.7), 'latch']); else { ev.push([s(.46), 'lift'], [s(.62), 'pick'], [s(1), 'cloth']); for (let i = 0; i < n; i++) ev.push([L0 + st * (i + .77), 'one']); f.one = true; f.at = (j) => L0 + st * j; f.tc = L0 + st * n; f.can = () => o.has(); }
  ev.push([sh1, 'shut']); f.keys = ev; void i0; return f;
}
/* ---------- a cylinder that stays where it is, loaded through a gate on its right side (Nagant): one case out with the rod, the next round in, one chamber on ---------- */
export function gate(w, o) {
  const n = Math.max(1, o.n), S = cl(w.rl / 3.4, .85, 1.2), st0 = .92, D = (.78 + st0 * n + .5) * S, s = (x) => x * S / D, L0 = s(.78), st = s(st0), X = -7.35, r = ringR(w), at = (x) => [x, .1 + r * .34, r * .94 + .1], bag = [w.tr[0] - 3, -25, -9];
  const O = [-.05, .1, -.05, .3, .34, .5], path = curve([[0, [0, 0, 0, 0, 0, 0]], [s(.34), O], [s(.6), O.map((q, i) => q + [0, -.006, 0, -.03, 0, .02][i])], [1 - s(.42), O], [1, [0, 0, 0, 0, 0, 0]]]), side = [X + 3, -2.6, 1.2], rod = [3.4, -.9, r * .94];
  const f = (u, A) => {
    pose(A, path(u)); A.rth = pul(u, 0, s(.08), s(.14), s(.24)); if (u < L0) { A.lh = ['spot', seg(u, s(.06), s(.3)), lerp3(side, rod, seg(u, s(.42), s(.74)))]; A.lp = u < s(.44) ? 'rest' : 'pinch'; A.lq = 'load'; return; }
    const q = (u - L0) / st, j = Math.min(n - 1, Math.floor(q)), v = q - j; A.spin = j + (q < n ? seg(v, .84, .98) : 1); if (q >= n) { A.lh = ['spot', 1 - seg(u, L0 + st * n + s(.1), 1 - s(.04)), side]; A.lp = 'rest'; return; }
    /* the rod is pushed back through the chamber, the empty case falls; then the hand fetches a round */ const push = pul(v, .04, .16, .18, .28); if (v < .28) { A.lh = ['spot', 1, [rod[0] - 2.2 * push, rod[1], rod[2]]]; A.lp = 'pinch'; A.lq = 'load'; return; }
    const g = seg(v, .36, .62) + seg(v, .64, .8), p = way(bag, at(X - 4.6), at(X), g); if (v > .36 && v < .82) A.item = { k: 'round', p, r: [0, 0, -.5 * (1 - cl(g, 0, 1))] }; const h = v < .36 ? lerp3(rod, bag, seg(v, .28, .36)) : v < .82 ? p : lerp3(at(X), rod, seg(v, .84, 1)); A.lh = ['spot', 1, [h[0] - .2, h[1], h[2] + (v < .82 ? .2 : 0)]]; A.lp = 'pinch'; A.lq = 'load';
  };
  f.T = D; f.free = 1; f.one = true; f.at = (j) => L0 + st * j; f.tc = L0 + st * n; f.can = () => o.has(); f.keys = [[s(.12), 'latch'], [s(.7), 'pick']]; for (let i = 0; i < n; i++) f.keys.push([L0 + st * (i + .17), 'case1'], [L0 + st * (i + .4), 'cloth'], [L0 + st * (i + .8), 'one'], [L0 + st * (i + .9), 'wind']); f.keys.push([1 - s(.3), 'latch']); return f;
}
/* ---------- six-shot grenade launcher: the cylinder swings out to the left, its spring is wound, one grenade at a time ---------- */
export function launcher6(w, o) {
  const n = o.n, S = cl(w.rl / 3.7, .85, 1.2), step = .74, a0 = 1.5, D = (a0 + step * n + .95) * S, s = (x) => x * S / D, L0 = s(a0), stp = s(step), bag = [w.tr[0] - 4, -30, -14], X = -14.6;
  const O = [-.02, .07, -.1, .1, -.34, -.26], U = [-.02, .1, -.08, .62, -.24, -.24], path = curve([[0, [0, 0, 0, 0, 0, 0]], [s(.3), O], [s(.62), U], [s(.86), U], [s(1.3), O], [1 - s(.85), O], [1 - s(.6), O.map((q, i) => q + [0, -.02, 0, -.06, .1, .16][i])], [1, [0, 0, 0, 0, 0, 0]]]), sh0 = 1 - s(.9), sh1 = 1 - s(.58);
  const f = (u, A) => {
    pose(A, path(u)); const k = (A.swing = seg(u, s(.26), s(.5)) * (1 - seg(u, sh0, sh1))), c = arr(cylPt(w, -6, 0, 0, k)), side = [c[0], c[1] - 3, c[2] - 6.6];
    if (u < L0) { const wind = pul(u, s(1), s(1.12), s(1.36), s(1.44)); A.spin = -2 * seg(u, s(1.06), s(1.36)); const t = 1.4 * wind; A.lh = ['spot', seg(u, s(.04), s(.24)) , [side[0], side[1] + 2.2 * t, side[2]]]; A.lp = 'rest'; if (u > L0 - s(.2)) { A.lh[2] = lerp3(A.lh[2], bag, seg(u, L0 - s(.2), L0)); } return; }
    A.spin = -2;
    if (u < sh0) { const q = (u - L0) / stp, j = Math.min(n - 1, Math.floor(q)), v = q - j, tgt = (x) => arr(chamber(w, j, x, 1)), g = seg(v, .02, .5) + seg(v, .52, .78), back = seg(v, .82, 1), p = way(bag, tgt(X - 8), tgt(X + 4), g); if (v < .79 && q < n) A.item = { k: 'gren', p: [p[0] - (g > 1 ? 4 * seg(g, 1, 2) : 0), p[1], p[2]], r: [0, 0, -.5 * (1 - cl(g, 0, 1))] }; const e = A.item ? A.item.p : tgt(X); const h = back > 0 ? lerp3(e, j === n - 1 ? [side[0] - .4, side[1] + 1.2, side[2] + 1.2] : bag, back) : e; A.lh = ['spot', 1, [h[0] + .4, h[1] - 1.2, h[2] - 1.2]]; A.lp = 'pinch'; A.lq = 'load'; return; }
    A.lh = ['spot', 1 - seg(u, sh1 + s(.04), 1 - s(.04)), side]; A.lp = 'rest';
  };
  f.T = D; f.one = true; f.at = (j) => L0 + stp * j; f.tc = L0 + stp * n; f.can = () => o.has(); f.keys = [[s(.1), 'latch'], [s(.4), 'open'], [s(.66), 'dump'], [s(1.1), 'wind'], [s(1.24), 'wind'], [s(1.36), 'wind']]; for (let i = 0; i < n; i++) f.keys.push([L0 + stp * (i + .78), 'one']); f.keys.push([sh1, 'shut']); return f;
}
const RK9 = {
  trough: { T: 3.7, in: 2.3, h: [30, 30], L: [.1, -.07, .24, .26, .74, -.1], mv: [[0, [18, -40, -30, 0, .3, .4]], [.75, [18, -40, -30, 0, .3, .4]], [1.35, [12, 9, -9, 0, .16, .16]], [1.75, [7, 8.5, 0, 0, .02, .05]], [2.1, [2.6, 1.6, 0, 0, 0, .02]], [2.3, [0, 0, 0, 0, 0, 0]], [10, [0, 0, 0, 0, 0, 0]]] },
  rear: { T: 3.6, in: 2.4, h: [-40, -66], L: [.4, .05, -.72, .02, -1.3, -.12], mv: [[0, [-60, -44, -20, 0, .2, .3]], [.75, [-60, -44, -20, 0, .2, .3]], [1.3, [-62, -7, -8, 0, -.1, .08]], [1.6, [-58, 0, 0, 0, 0, 0]], [1.72, [-55, 0, 0, 0, 0, 0]], [2.4, [0, 0, 0, 0, 0, 0]], [10, [0, 0, 0, 0, 0, 0]]] } };
/* ---------- rocket: brought up from the bag, tail into the tube, turned until its pin drops into the notch ---------- */
export function rocket(w) {
  /* other ways than from the front: laid into an open trough, or pushed into the tube from behind (s.rk9) */ if (w.s.rk9) { const q = RK9[w.s.rk9], S = cl(w.rl / q.T, .85, 1.2), D = q.T * S, s = (x) => x * S / D, path = curve([[0, [0, 0, 0, 0, 0, 0]], [s(.5), q.L], [s(q.in), q.L], [s(q.in + .08), q.L.map((v, i) => v + [0, -.006, .012, -.02, 0, 0][i])], [s(q.in + .4), q.L], [1, [0, 0, 0, 0, 0, 0]]]), mv = curve(q.mv.map(([t, v]) => [t > 9 ? 1 : s(t), v])); const f = (u, A) => { pose(A, path(u)); A.rk = mv(u); A.rkx = q.h[0] + (q.h[1] - q.h[0]) * seg(u, s(q.in - .6), s(q.in)); A.lh = ['rk', u < s(.7) ? seg(u, s(.08), s(.55)) : 1 - seg(u, s(q.in + .45), s(q.in + .95))]; A.lp = 'cup'; A.lq = 'under'; A.wig = 0; }; f.T = D; f.keys = [[s(.6), 'cloth'], [s(.74), 'show'], [s(q.in - .5), 'latch'], [s(q.in), 'in'], [s(q.in + .34), 'load'], [s(q.in + .5), 'latch']]; return f; }
  const S = cl(w.rl / 3.6, .85, 1.2), D = 3.5 * S, s = (x) => x * S / D, L = [.05, -.01, .42, .3, .72, -.12], path = curve([[0, [0, 0, 0, 0, 0, 0]], [s(.5), L], [s(1.75), L.map((q, i) => q + [0, .006, 0, .02, .01, 0][i])], [s(2.36), L], [s(2.44), L.map((q, i) => q + [0, -.004, .016, -.03, 0, 0][i])], [s(2.75), L], [1, [0, 0, 0, 0, 0, 0]]]);
  /* the whole round is 97 cm long and 56 of it go into the tube. It is brought up tail first, held at the motor; as it slides in, the hand runs forward to the warhead and gives the last push, turn and click there */
  const O = [66, -46, -30, 0, .3, .5], mv = curve([[0, O], [s(.75), O], [s(1.3), [64, -9, -6, 0, .06, .1]], [s(1.55), [60, 0, 0, 0, 0, 0]], [s(1.66), [58, 0, 0, 0, 0, 0]], [s(2.34), [.8, 0, 0, 0, 0, 0]], [s(2.66), [.8, 0, 0, 0, 0, 0]], [s(2.72), [0, 0, 0, 0, 0, 0]], [1, [0, 0, 0, 0, 0, 0]]]);
  const f = (u, A) => { pose(A, path(u)); A.rk = mv(u); A.rspin = -.7 * (1 - seg(u, s(2.44), s(2.66))); A.rkx = 14 + 25 * seg(u, s(1.72), s(2.3)); A.lh = ['rk', u < s(.7) ? seg(u, s(.08), s(.55)) : 1 - seg(u, s(2.8), s(3.3))]; A.lp = 'cup'; A.lq = 'under'; A.wig = 0; };
  f.T = D; f.keys = [[s(.6), 'cloth'], [s(.74), 'show'], [s(1.64), 'latch'], [s(2.36), 'in'], [s(2.7), 'load'], [s(2.72), 'latch']]; return f;
}
/* ---------- crossbow: string drawn to the catch, bolt laid in the groove and slid back against it ---------- */
export function crossbow(w) {
  const S = cl(w.rl / 2.3, .85, 1.2), D = 2.9 * S, s = (x) => x * S / D, tip = w.s.tip || 7, L = [.03, .045, -.15, -.16, .2, -.16], path = curve([[0, [0, 0, 0, 0, 0, 0]], [s(.34), L], [s(.56), L.map((q, i) => q + [0, -.01, -.012, -.05, 0, 0][i])], [s(1.02), L.map((q, i) => q + [0, .012, .03, .05, 0, 0][i])], [s(1.2), L], [s(2.3), L.map((q, i) => q + [0, 0, 0, .1, 0, 0][i])], [1, [0, 0, 0, 0, 0, 0]]]), bag = [w.tr[0] - 4, -30, -16];
  const f = (u, A) => { pose(A, path(u)); const d = (A.draw = seg(u, s(.52), s(1))), str = [tip + (-8 - tip) * d + .6, .9, 0];
    if (u < s(1.24)) { A.lh = ['spot', seg(u, s(.06), s(.44)), lerp3(str, bag, seg(u, s(1.06), s(1.24)))]; A.lp = 'hook'; A.lq = 'over'; return; }
    const g = seg(u, s(1.3), s(1.72)), g2 = seg(u, s(1.76), s(2.08)), p = lerp3(lerp3([bag[0], bag[1], bag[2]], [1, 1.4, 0], g), [-9, .8, 0], g2); if (u < s(2.12)) A.item = { k: 'dart', p, r: [0, .35 * (1 - g), .5 * (1 - g)] }; A.lh = ['spot', 1 - seg(u, s(2.2), s(2.66)), [p[0] + 9, p[1] + .3, p[2]]]; A.lp = 'pinch'; A.lq = 'over'; };
  f.T = D; f.keys = [[s(.5), 'cloth'], [s(.66), 'wind'], [s(.84), 'wind'], [s(1), 'cock'], [s(1.28), 'cloth'], [s(1.8), 'in'], [s(2.1), 'load']]; return f;
}
/* ---------- long magazines that lie on top of the receiver, and the FG 42's on the left ---------- */
export function flat(w) { if (w.TG) return w.TG; const m = w.mgBox; const front = /G11/.test(w.id), side = !!w.side; if (w.sideR) return (w.TG = { p: [w.MH.x, -2.4, 12], q: 'under', ps: 'cup', kind: 'side', piv: [w.MH.x, 0, 3], d: [-.18, .98] }); const tl = w.s.mg && w.s.mg.tilt; if (tl) { const c = Math.cos(tl), n = Math.sin(tl); return (w.TG = { p: [-7, -.6 - 10 * n - 2.4 * c, -1.4 - 10 * c + 2.4 * n], q: 'under', ps: 'cup', kind: 'side', piv: [-7, -.6, -1.4], d: [-n, -c] }); } return (w.TG = side ? { p: [-6.6, -2.4, -13], q: 'under', ps: 'cup', kind: 'side', piv: [-6.6, 0, -3] } : { p: [front ? m.x1 - 5 : m.x0 + 8, m.y1 + 1.1, 0], q: 'over', ps: 'over', kind: front ? 'front' : 'top', piv: [front ? m.x1 : m.x1 - .5, m.y0, 0] }); }
/* v: 0 seated … 1 clear of the gun; far: carried out of sight */
export function flatAt(w, v, far, fresh) { const t = flat(w), a = seg(v, 0, .45), b = seg(v, .35, 1); let q; if (t.kind === 'top') q = [-2 * b, .3 * a + 4.5 * b, -5 * b, 0, 0, -.2 * a]; else if (t.kind === 'front') q = [16 * a + 19 * b, 0 + 1.2 * b, -3 * b, 0, 0, .05 * b]; else q = t.d ? [.6 * a, 10 * b * t.d[0], 10 * b * t.d[1], 0, .1 * a, 0] : [.6 * a, -.6 * a, -9 * b, 0, .12 * a, 0]; const F = t.kind === 'side' ? [-2, -26, -22, .5, .3, 0] : t.kind === 'front' ? [-18, -34, -22, 0, .3, -.4] : [4, -34, -24, .3, .2, -.3]; void fresh; return q.map((x, i) => x + F[i] * far); }
