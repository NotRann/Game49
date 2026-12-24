/* stress.js — what long firing does to the arms. Only what is seen: spread, recoil and damage never read any of this.
   Tired arms breathe and tremble; the hand is less sure at the magazine well. A mistake is an extra movement at normal speed put into the reload, it never slows one down. */
import { seg, curve } from './reload.js';
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), LOAD = { hg: .8, smg: .75, ar: 1, br: 1.15, mk: 1.1, sg: 1.1, lmg: 1.05, sn: 1.2, ln: 1.6 };
export const MODES = ['full', 'arms', 'off'];
export function stress() {
  const S = { v: 0, r: 0, last: -9, mode: 'full', left: 0, force: null };
  S.shot = (w, now, ads) => { S.last = now; if (S.mode === 'off') return; S.v = Math.min(1, S.v + .0165 * (LOAD[w.cls] || 1) * Math.sqrt(cl(w.feel.rec / 12, .4, 5)) * (ads > .7 ? .9 : 1)); };
  S.step = (dt, now, moving) => { if (now - S.last > .45) S.v = Math.max(0, S.v - dt / (moving ? 7 : 4.6)); };
  /* small movements of the whole weapon */
  S.pose = (A, now, ads) => { if (S.mode === 'off' || S.v < .02) return; const f = S.v, t = f * f, k = 1 - .45 * ads; A.py += k * (f * .0042 * Math.sin(now * 5.2) + t * .0012 * Math.sin(now * 47)); A.px += k * t * .0012 * Math.sin(now * 41 + 1); A.rx += k * (f * .006 * Math.sin(now * 5.2 + .7) + t * .0032 * Math.sin(now * 53)); A.rz += k * t * .005 * Math.sin(now * 37 + 2); A.ry += k * t * .0025 * Math.sin(now * 44); };
  /* the free hand, cm */
  S.hand = (p, now) => { const t = S.mode === 'off' ? 0 : S.r * .3; if (t > .03) { p.x += t * Math.sin(now * 43); p.y += t * Math.sin(now * 51 + 1); p.z += t * .7 * Math.sin(now * 39 + 2); } };
  /* does this change go wrong, and how: 'miss' = the lip of the well is hit first, 'seat' = in, but not latched */
  S.pick = () => { S.r = S.mode === 'off' ? 0 : S.v; if (S.force) { const f = S.force; S.force = null; return f; } if (S.mode !== 'full') return null; if (S.left > 0) { S.left--; return null; } if (S.r < .4 || Math.random() > .16 + .45 * (S.r - .4)) return null; S.left = 2; return Math.random() < .6 ? 'miss' : 'seat'; };
  return S;
}
const Z = [0, 0, 0, 0, 0, 0];
const MISS = curve([[0, Z], [.2, [-1.9, .9, -.5, .03, 0, .09]], [.27, [-1.5, 1.1, -.7, .05, -.04, .13]], [.52, [1.4, .3, -1, .05, -.05, -.05]], [.78, [.3, -.15, -.2, 0, 0, .02]], [1, Z]]);
const SEAT = curve([[0, Z], [.16, Z], [.34, [1.25, 0, 0, 0, 0, .012]], [.44, [1.25, 0, 0, 0, 0, -.012]], [.66, [1.3, 0, 0, 0, 0, 0]], [.8, Z], [1, Z]]);
/* puts the extra movement into a clip f of d seconds: al, seat = when the magazine meets the well and when it locks (shares) */
export function fumble(kind, f, d, ev, al, seat, x) {
  const X = kind === 'miss' ? .5 : .6, a = kind === 'miss' ? al * d + .012 : seat * d - .006, D = d + X, K = kind === 'miss' ? MISS : SEAT, mp = (s) => (s < a ? s : s + X) / D;
  const g = (u, A) => { const s = u * D; if (s < a) return f(s / d, A); if (s > a + X) return f((s - X) / d, A); const q = (s - a) / X, m = K(q); f(a / d, A); if (A.mv) A.mv = Array.from(A.mv).map((v, i) => v + m[i]); if (kind === 'miss') { const j = seg(q, .14, .22) - seg(q, .24, .5); A.rx += .035 * j; A.py += .006 * j; A.rz += .03 * j; } else { const h = seg(q, .5, .66), b = seg(q, .72, .8) - seg(q, .82, 1); if (A.lh) A.lh = [A.lh[0], A.lh[1], h]; A.rx += .05 * b; A.py += .012 * b - .008 * (seg(q, .5, .7) - seg(q, .72, .8)); } };
  Object.assign(g, f); g.fum = kind; const e = ev.map(([u, q]) => [mp(u * d), q]), at = (q) => (a + X * q) / D; if (kind === 'miss') e.push([at(.2), () => { x.snd.play('shell'); x.kick(-.05, .12); }]); else e.push([at(.01), () => x.snd.play('shell')], [at(.36), () => x.snd.play('mode')]); e.sort((p, q) => p[0] - q[0]); return { f: g, d: D, ev: e };
}
