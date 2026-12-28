/* belts.js — the visible stretch of an ammunition belt. The rounds sit one pitch apart on a line that comes out of the box, passes outside the feed block and lies flat in the tray,
   first round in the feed groove. The same line can hang over the edge of a fresh box or be carried by the hand, so the rounds never leave each other. y up from the box top, z right, cm. */
import { InstancedMesh, Matrix4, Vector3 } from 'three';
export const PITCH = 1.17, MAXR = 16;
const box = (M) => { const dr = M.k === 'drum', zb = dr ? -Math.min(3, (M.w || 6) * .35) : -(M.w || 6) / 2; return { zb, m: dr ? zb + .7 : zb + 1.1, up: M.bup || M.up || 5 }; };
/* control points [y, z]: L laid in the tray · M carried across · D hanging over the side of the box */
const shapes = (M) => { const { zb, m, up } = box(M), o = Math.min(zb - .6, -4.72); return {
  L: [[-1.2, m], [.5, m - .25], [1.5, (m + o) / 2 - .5], [up * .62, o], [up + .55, o + .12], [up + 1.42, o + 1.5], [up + 1.42, -1.4], [up + 1.42, .3]],
  M: [[-1.2, m], [.7, m - .4], [1.9, o - .3], [up * .7, o - 1.2], [up + 1.4, o - 1.1], [up + 2.9, o + .2], [up + 3.7, -2.6], [up + 3.3, -1]],
  D: [[-1.2, m], [.1, m], [.62, m - .5], [.62, zb - .1], [-.1, zb - .72], [-1.3, zb - .8], [-2.6, zb - .78], [-3.9, zb - .72]] }; };
const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
/* q: 0 laid · 1 in the hand above the tray · 2 hanging. Returns [y, z] of each round, first = the leading round */
export function rounds(M, q, n = MAXR) {
  const S = shapes(M), A = q <= 1 ? S.L : S.M, B = q <= 1 ? S.M : S.D, k = Math.max(0, Math.min(1, q <= 1 ? q : q - 1)), P = A.map((p, i) => [p[0] + (B[i][0] - p[0]) * k, p[1] + (B[i][1] - p[1]) * k]), N = P.length, pts = [];
  for (let i = N - 1; i > 0; i--) for (let s = 0; s < 8; s++) { const t = 1 - s / 8, g = (j) => P[Math.max(0, Math.min(N - 1, j))]; pts.push([cr(g(i - 2)[0], g(i - 1)[0], g(i)[0], g(i + 1)[0], t), cr(g(i - 2)[1], g(i - 1)[1], g(i)[1], g(i + 1)[1], t)]); } pts.push(P[0]);
  const out = [pts[0]]; let a = pts[0]; for (let i = 1; i < pts.length && out.length < n; i++) { let d = Math.hypot(pts[i][0] - a[0], pts[i][1] - a[1]); while (d >= PITCH && out.length < n) { const f = PITCH / d; a = [a[0] + (pts[i][0] - a[0]) * f, a[1] + (pts[i][1] - a[1]) * f]; out.push(a); d = Math.hypot(pts[i][0] - a[0], pts[i][1] - a[1]); } }
  return out;
}
/* one linked round, tip forward: case, shoulder, bullet, rim and the two steel loops of the link */
export const one = (g, y, z) => { g.cx(-3.1, 1.15, .5, 'brs', { y, z }).cx(1.1, 1.7, .5, 'brs', { y, z, r2: .35 }).cx(1.65, 2.2, .34, 'brs', { y, z }).cx(2.15, 3.7, .33, 'cop', { y, z, r2: .05 }).cx(-3.2, -3.02, .52, 'brs', { y, z }).cx(-2, -1.35, .575, 'lnk', { y, z }).cx(-.7, .5, .575, 'lnk', { y, z }); };
export const draw = (g, M) => { const R = rounds(M, 0); for (let i = R.length - 1; i >= 0; i--) one(g, R[i][0], R[i][1]); return R.length; };
/* moving belt for the range: takes the last modelled round (= the leading one) as its pattern */
export function live(mg, mb, up, own, dye) {
  const NL = rounds(mb, 0).length, R0 = rounds(mb, 0)[0], X = mb.x, Y = mb.y, L = []; mg.traverse((m) => { if (m.isMesh && !m.isInstancedMesh && ['brs', 'cop', 'lnk'].includes(m.material.name) && m.userData.part === 'magazine') L.push(m); }); if (!L.length) return null;
  const I = L.map((m) => { const s = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), c = s.attributes.position.count / NL; for (const k in s.attributes) { const a = s.attributes[k], q = a.itemSize; a.array = a.array.slice((NL - 1) * c * q, NL * c * q); a.count = c; } s.translate(-X, -(Y + R0[0]), -R0[1]); s.computeBoundingSphere(); m.visible = false; m.userData.noshow = 1; const e = up(new InstancedMesh(s, dye && dye(m.material.name) || m.material, MAXR)); e.userData.belt = 1; own.push(s); mg.add(e); return e; });
  const T = new Matrix4(), lead = new Vector3(); let n = -1, q = -1, R = [], F = 0, key = -9; const set = () => { const v = q < 0 ? 0 : q; if (v !== key) { key = v; R = rounds(mb, v, MAXR + 1); } const k = Math.min(R.length, MAXR, Math.max(0, n)); for (let i = 0; i < k; i++) { /* F: how far the belt still has to travel to its next place; the free stretch swings while it is pulled */ const a = R[i], b = R[Math.min(i + 1, R.length - 1)], w = F * Math.sin(Math.PI * Math.min(1, i / Math.max(3, k - 1))) * .22; T.makeTranslation(X, Y + a[0] + (b[0] - a[0]) * F + w, a[1] + (b[1] - a[1]) * F - w * .7); I.forEach((e) => e.setMatrixAt(i, T)); } I.forEach((e) => { e.count = k; e.visible = k > 0; e.instanceMatrix.needsUpdate = true; }); if (R.length) lead.set(X + .4, Y + R[0][0], R[0][1]); };
  return { feed(f) { if (Math.abs(f - F) > .004) { F = f; set(); } }, count(k) { if (k !== n) { n = k; set(); } }, lay(v) { if (Math.abs(v - q) > 1e-4) { q = v; set(); } }, lead, meshes: I.length };
}
