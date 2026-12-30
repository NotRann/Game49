/* duo.js — two magazines in one hand. Both methods use the same bookkeeping and nothing else in common.
   Married: the fresh magazine is laid flat against the side of the one in the weapon, both are drawn out as one block, the block moves sideways and the fresh one goes in.
   L: the fresh magazine lies across the bottom of the old one, both come out as an L, the hand turns the L a quarter turn and the fresh one, now upright, goes in.
   V is the frame of the OLD magazine; the hand is fixed to V, the fresh magazine is V·rel until it is latched. So neither can float or jump. */
import { Matrix4, Vector3, Quaternion } from 'three';
import { seg } from './reload.js';
export const TECH = ['auto', 'tac', 'pouch', 'mar', 'ell'];
/* what the hand can really do with this magazine */
export function fits(w) { if (w.mag < 2) return { mar: 0, ell: 0, why: 'shape' }; /* a single round has nothing to pair */
  const b = w.D.mb; if (w.kind !== 'mag' || !b || w.top || w.side || b.belt || b.rot || b.taped || w.s.helix || ['drum', 'twin'].includes(b.k)) return { mar: 0, ell: 0, why: 'shape' };
  const bull = !w.s.pistol && b.x < w.tr[0] - 6, [W, D, N, C9] = b.q || [b.w || 2.4, b.d || 6, b.n || 14, b.c || 0]; return { mar: W <= 3.6 && D <= 9 && N <= 26 ? 1 : 0, ell: !bull && D <= 8 && N <= 22 && C9 < 5 ? 1 : 0, why: bull ? 'bullpup' : 'size' };
}
export function choose(w, want, rock) { const f = fits(w), box = !['shape'].includes(f.why); if (want === 'mar' || want === 'ell') return f[want] ? want : 'pouch'; if (want !== 'auto') return want; if (!box || w.s.pistol || f.why === 'bullpup') return 'pouch'; return f.ell && !rock ? 'ell' : f.mar ? 'mar' : 'pouch'; }
/* moments in seconds: at the pouch · fresh one drawn · together · catch pressed · old one clear · changed over · in line · latched · old one free · over the pouch · put away · end */
export const TT = { mar: { at: .3, dr: .58, to: .98, rel: 1.1, out: 1.34, al: 1.66, seat: 1.92, free: 2.2, ov: 2.5, in: 2.68, end: 3.05 }, ell: { at: .3, dr: .58, to: .92, rel: 1.06, out: 1.32, al: 1.9, seat: 2.16, free: 2.4, ov: 2.7, in: 2.88, end: 3.25 } };
const one = new Vector3(1, 1, 1), Z = new Vector3(0, 0, 1), Y = new Vector3(0, 1, 0), a = new Vector3(), b = new Vector3(), c = new Vector3(), qa = new Quaternion(), qb = new Quaternion();
/* d.way keeps the turn going the same way round for the whole move: near half a turn the shorter way changes from frame to frame */
const mix = (A, B, k, out, d) => { A.decompose(a, qa, c); B.decompose(b, qb, c); a.lerp(b, k); let q = qa.dot(qb); if (d) { if (!d.way) d.way = q < 0 ? -1 : 1; if (d.way < 0) { qb.set(-qb.x, -qb.y, -qb.z, -qb.w); q = -q; } } if (!d || q >= 0) qa.slerp(qb, k); else { const h = Math.acos(Math.max(-.98, q)), i = 1 / Math.sin(h), x = Math.sin((1 - k) * h) * i, y = Math.sin(k * h) * i; qa.set(qa.x * x + qb.x * y, qa.y * x + qb.y * y, qa.z * x + qb.z * y, qa.w * x + qb.w * y).normalize(); } return out.compose(a, qa, one); };
export function setup(w, kind) {
  const m = w.D.mb, al = m.a || 0, dn = new Vector3(Math.sin(al), -Math.cos(al), 0), W = m.w || 2.4, rel = new Matrix4(), H = {};
  if (kind === 'mar') { const off = -(W + .45); a.copy(dn).multiplyScalar(w.s.pistol ? 1.2 : 2.4); a.z = off; rel.makeTranslation(a.x, a.y, a.z); H.p = w.MG.clone().lerp(w.MB, .45); H.off = off; }
  else { qa.setFromAxisAngle(Z, -Math.PI / 2 - al * .5); const mid = w.MG.clone().lerp(w.MB, .1).applyQuaternion(qa), at = w.MB.clone().addScaledVector(dn, (m.d || 6) * .5 + .35); at.x += w.s.pistol ? 1.5 : 2.6; rel.compose(at.sub(mid), qa, one); H.p = w.MB.clone().addScaledVector(dn, w.s.pistol ? 1.2 : .2); H.p.z = -.2; H.off = 0; }
  return { kind, rel, inv: rel.clone().invert(), H, T: TT[kind], drop: w.s.pistol ? 7 : 0, V: new Matrix4(), B: new Matrix4(), old: 1 };
}
const M1 = new Matrix4(), M2 = new Matrix4(), M3 = new Matrix4(), up = new Matrix4();
/* s seconds in · gun(u) = matrix of a magazine at share u of the ordinary reload (its own way out and in: straight, or rocked about the front lug) · slot(i, up) = matrix in the pouch */
export function frame(d, s, t, gun, slot, n) {
  const T = d.T, L = d.kind === 'ell', u = s < T.rel ? t.rel * Math.min(1, s / T.rel) : s < T.out ? t.rel + (t.out - t.rel) * (s - T.rel) / (T.out - T.rel) : s < T.al ? t.out + (t.al - t.out) * seg(s, T.out, T.al) : s < T.seat ? t.al + (t.seat - t.al) * (s - T.al) / (T.seat - T.al) : t.seat + (1 - t.seat) * (s - T.seat) / (T.end - T.seat);
  const r = { u, rise: seg(s, .02, .26) * (1 - seg(s, T.dr + .05, T.dr + .3)) + seg(s, T.free, T.ov) * (1 - seg(s, T.in + .02, T.end - .05)), hk: 0, close: 0, amt: seg(s, 0, T.at) * (1 - seg(s, T.in + .04, T.end - .03)), w: 1 };
  const top = n * .5 + 3, V = d.V;
  if (s < T.to) { /* the hand is on the fresh one: out of its slot, up to the weapon from below, and against the old one */
    M1.multiplyMatrices(slot(1, top * seg(s, T.at + .06, T.dr)), d.inv); const k = seg(s, T.dr - .08, T.to - .1), q = 1 - seg(s, T.to - .16, T.to); M2.copy(gun(0)); up.makeTranslation(L ? 1.5 * q : 0, -(d.drop + 5 * q), L ? -2 * q : -3.2 * q); M2.premultiply(up); mix(M1, M2, k, V, d.w1 || (d.w1 = {})); r.hk = (L ? .78 : 2.35) * (1 - k); r.grab = s < T.at ? 0 : 1; }
  else if (s < T.rel) V.makeTranslation(0, -d.drop, 0);
  else if (s < T.out) { V.copy(gun(u)); if (d.drop) { V.decompose(a, qa, c); a.y = Math.min(a.y, -d.drop); V.compose(a, qa, one); } }
  else if (s < T.al) { /* changing over: sideways as a block, or a quarter turn */ const k = seg(s, T.out, T.al), g = Math.sin(Math.PI * k); M1.copy(gun(t.out)); if (d.drop) { M1.decompose(a, qa, c); a.y = Math.min(a.y, -d.drop); M1.compose(a, qa, one); } M2.multiplyMatrices(gun(t.al), d.inv); mix(M1, M2, k, V); up.makeTranslation(L ? 4 * g : 0, -(L ? 3.5 : 2.2) * g, -(L ? 4 : 1) * g);
    if (L) { /* the open side of the L is shown to the eye while it turns, about its own corner */ V.decompose(a, qa, c); b.copy(d.H.p).applyQuaternion(qa).add(a); qb.setFromAxisAngle(Y, -.95 * g); a.sub(b).applyQuaternion(qb).add(b); V.compose(a, qb.multiply(qa), one); } V.premultiply(up); }
  else if (s < T.seat) V.multiplyMatrices(gun(u), d.inv);
  else { /* the fresh one stays; the old one slides down past it and goes home */
    M1.copy(d.inv); up.makeTranslation(L ? -2 : 0, -(L ? 9 : n * .75 + 4) * seg(s, T.seat + .05, T.free), -(L ? 6 : 1.5) * seg(s, T.seat + .12, T.free)); M1.premultiply(up); M3.copy(slot(0, top * (1 - seg(s, T.ov, T.in)))); const k = seg(s, T.free - .04, T.ov); mix(M1, M3, k, V, d.w2 || (d.w2 = {})); r.hk = 2.35 * k; r.close = seg(s, T.free - .1, T.free + .08); }
  d.B.multiplyMatrices(V, d.rel); return r;
}
export const swapAt = (d) => (d.T.out + d.T.al) / 2;
