/* stress.js — what long firing does to the arms. Only what is seen: spread, recoil and damage never read any of this.
   Tired arms breathe and tremble; the hand is less sure at the magazine well. A mistake is an extra movement at normal speed put into the reload, it never slows one down. */
import { seg, curve } from './reload.js';
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), LOAD = { hg: .8, smg: .75, ar: 1, br: 1.15, mk: 1.1, sg: 1.1, lmg: 1.05, sn: 1.2, ln: 1.6 };
export const MODES = ['full', 'arms', 'off'];
export function stress() {
  const S = { v: 0, r: 0, last: -9, mode: 'full', left: 0, luck: 0, force: null, k: 1 }; /* k: how much of it he feels, by his equipment */
  S.shot = (w, now, ads) => { S.last = now; if (S.mode === 'off') return; S.v = Math.min(1, S.v + .024 * S.k * (LOAD[w.cls] || 1) * Math.sqrt(cl(w.feel.rec / 12, .4, 5)) * (ads > .7 ? .9 : 1)); };
  S.step = (dt, now, moving) => { if (now - S.last > 1.4) S.v = Math.max(0, S.v - dt / (moving ? 13 : 9)); };
  /* small movements of the whole weapon */
  S.pose = (A, now, ads) => { if (S.mode === 'off' || S.v < .02) return; const f = S.v, t = f * f, k = 1 - .45 * ads; A.py += k * (f * .0042 * Math.sin(now * 5.2) + t * .0012 * Math.sin(now * 47)); A.px += k * t * .0012 * Math.sin(now * 41 + 1); A.rx += k * (f * .006 * Math.sin(now * 5.2 + .7) + t * .0032 * Math.sin(now * 53)); A.rz += k * t * .005 * Math.sin(now * 37 + 2); A.ry += k * t * .0025 * Math.sin(now * 44); };
  /* the free hand, cm */
  S.hand = (p, now) => { const t = S.mode === 'off' ? 0 : S.r * .3; if (t > .03) { p.x += t * Math.sin(now * 43); p.y += t * Math.sin(now * 51 + 1); p.z += t * .7 * Math.sin(now * 39 + 2); } };
  /* does this change go wrong, and how: 'miss' = the lip of the well is hit first, 'seat' = in, but not latched */
  S.pick = () => { S.r = S.mode === 'off' ? 0 : S.v; if (S.force) { const f = S.force; S.force = null; return f; } if (S.mode !== 'full' || S.r < .3) return null; if (S.left > 0) { S.left--; return null; }
    /* tired hands that got away with it twice do not get away with it a third time */ if (Math.random() > .3 + .6 * (S.r - .3) && ++S.luck < 3) return null; S.luck = 0; S.left = 1; return Math.random() < .6 ? 'miss' : 'seat'; };
  return S;
}
const Z = [0, 0, 0, 0, 0, 0];
const MISS = curve([[0, Z], [.2, [-2.6, 1, -.7, .05, 0, .16]], [.27, [-2.3, 1.2, -1, .09, -.07, .23]], [.52, [2.6, .5, -1.5, .08, -.08, -.1]], [.78, [.3, -.15, -.2, 0, 0, .02]], [1, Z]]);
const SEAT = curve([[0, Z], [.16, Z], [.3, [2.7, 0, 0, 0, 0, .02]], [.42, [2.5, 0, 0, 0, 0, -.02]], [.66, [2.6, 0, 0, 0, 0, 0]], [.8, Z], [1, Z]]);
/* puts the extra movement into a clip f of d seconds: al, seat = when the magazine meets the well and when it locks (shares) */
export function fumble(kind, f, d, ev, al, seat, x) {
  const X = kind === 'miss' ? .66 : .78, a = kind === 'miss' ? al * d + .012 : seat * d - .006, D = d + X, K = kind === 'miss' ? MISS : SEAT, mp = (s) => (s < a ? s : s + X) / D;
  const g = (u, A) => { const s = u * D; if (s < a) return f(s / d, A); if (s > a + X) return f((s - X) / d, A); const q = (s - a) / X, m = K(q); f(a / d, A); if (A.mv) A.mv = Array.from(A.mv).map((v, i) => v + m[i]); if (kind === 'miss') { const j = seg(q, .14, .22) - seg(q, .24, .5); A.rx += .07 * j; A.py += .013 * j; A.rz += .055 * j; } else { const h = seg(q, .5, .66), b = seg(q, .72, .8) - seg(q, .82, 1); if (A.lh) A.lh = [A.lh[0], A.lh[1], h]; A.rx += .075 * b; A.py += .02 * b - .008 * (seg(q, .5, .7) - seg(q, .72, .8)); } };
  Object.assign(g, f); g.fum = kind; const e = ev.map(([u, q]) => [mp(u * d), q]), at = (q) => (a + X * q) / D; if (kind === 'miss') e.push([at(.2), () => { x.snd.play('shell'); x.kick(-.05, .12); x.tell('miss'); }]); else e.push([at(.01), () => x.snd.play('shell')], [at(.28), () => { x.snd.play('mode'); x.tell('seat'); }]); e.sort((p, q) => p[0] - q[0]); return { f: g, d: D, ev: e };
}
/* the same two mistakes with two magazines in one hand. The hand, the block and the well are one movement there, so the movement itself runs back a little and forward again; nothing can come apart. T = moments in seconds, k = their scale */
const MISS2 = curve([[0, 0], [.13, .045], [.42, -.2], [.6, -.17], [1, 0]]), SEAT2 = curve([[0, 0], [.1, 0], [.34, -.17], [.62, -.17], [.82, 0], [1, 0]]);
export function fumbleDuo(kind, f, d, ev, T, k, x) {
  const miss = kind === 'miss', X = .72, a = (miss ? T.al + .012 : T.seat - .006) * k, D = d + X, C = miss ? MISS2 : SEAT2, mp = (s) => (s < a ? s : s + X) / D;
  const g = (u, A) => { const s = u * D; if (s < a) return f(s / d, A); if (s > a + X) return f((s - X) / d, A); const q = (s - a) / X, j = miss ? seg(q, .04, .13) - seg(q, .16, .55) : seg(q, .66, .82) - seg(q, .84, 1); f((a + C(q) * k) / d, A); A.rx += .07 * j; A.py += .016 * j; A.rz += (miss ? .05 : .01) * j; };
  Object.assign(g, f); g.fum = kind; const e = ev.map(([u, q]) => [mp(u * d), q]), at = (q) => (a + X * q) / D; if (miss) e.push([at(.13), () => { x.snd.play('shell'); x.kick(-.05, .12); x.tell('miss'); }]); else e.push([at(.02), () => x.snd.play('shell')], [at(.24), () => { x.snd.play('mode'); x.tell('seat'); }]); e.sort((p, q) => p[0] - q[0]); return { f: g, d: D, ev: e };
}
/* one round at a time: the nose meets the edge of the port and is lined up again ('miss1'), or it does not go all the way and gets a second push ('seat1'). The movement itself runs back a little and forward again, so hand, round and gun stay together. ins: share of the clip at which the round goes in, gap: seconds one round takes */
const ONE_M = curve([[0, 0], [.1, .12], [.42, -1], [.6, -.92], [1, 0]]), ONE_S = curve([[0, 0], [.12, 0], [.4, -1], [.56, -1], [.86, 0], [1, 0]]);
export function fumbleOne(kind, f, d, ev, ins, gap, x) {
  const miss = kind === 'miss', X = miss ? .6 : .5, g0 = cl(gap, .3, .8), a = ins * d - (miss ? .15 * g0 : .014), D = d + X, C = miss ? ONE_M : ONE_S, B = g0 * (miss ? .2 : .12), mp = (s) => (s < a ? s : s + X) / D;
  const g = (u, A) => { const s = u * D; if (s < a) return f(s / d, A); if (s > a + X) return f((s - X) / d, A); const q = (s - a) / X, j = miss ? seg(q, .03, .12) - seg(q, .15, .5) : seg(q, .7, .86) - seg(q, .87, 1); f((a + C(q) * B) / d, A); A.rx += (miss ? .05 : .035) * j; A.py += .009 * j; A.rz += (miss ? .035 : .012) * j; };
  Object.assign(g, f); g.fum = kind + '1'; if (f.at) g.at = (j) => mp(f.at(j) * d); if (f.tc != null) g.tc = mp(f.tc * d);
  const e = ev.map(([u, q]) => [mp(u * d), q]), at = (q) => (a + X * q) / D; if (miss) e.push([at(.1), () => { x.snd.play('shell'); x.kick(-.03, .06); x.tell('miss1'); }]); else e.push([at(.02), () => x.snd.play('shell')], [at(.3), () => x.tell('seat1')]); e.sort((p, q) => p[0] - q[0]); return { f: g, d: D, ev: e };
}
