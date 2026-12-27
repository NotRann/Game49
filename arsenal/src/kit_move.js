/* kit_move.js — how a gun with an aftermarket kit moves in the hands beyond what every gun does: the push of a shot that is twice too large, two barrels that go off a hair apart, a motor that twists the gun, coils that strain while they charge.
   Everything is added to the pose of the moment (A: px py pz metres, rx ry rz radians) and fades toward nothing at the sight, so that the sight stays in line. Nothing here changes where a shot goes.
   t: seconds since the last shot · n: shots in a row · u: 0…1 how far the reload is, -1 when there is none · spv: speed of the barrels · chg: 0…1 charge · ins: 0…1 inspection, -1 none */
const pul = (t, a, b) => (t < 0 || t > a + b ? 0 : t < a ? Math.sin(t / a * Math.PI / 2) : (1 + Math.cos((t - a) / b * Math.PI)) / 2), arc = (u) => Math.sin(Math.PI * Math.max(0, Math.min(1, u)));
const SHOT = {
  monster: (A, t, k) => { const a = pul(t, .05, .42), b = pul(t - .12, .14, .3); A.pz += .05 * a * k; A.py += .016 * a * k; A.rx += (.13 * a - .035 * b) * k; A.rz -= .05 * a * k; },
  kodiak: (A, t, k, n) => { const a = pul(t, .045, .34), s = n % 2 ? 1 : -1; A.pz += .04 * a * k; A.rx += .1 * a * k; A.ry += .035 * s * a * k; A.rz += .06 * s * a * k; },
  twin: (A, t, k) => { const a = pul(t, .03, .16), b = pul(t - .035, .03, .2); A.pz += (.016 * a + .02 * b) * k; A.rx += (.035 * a + .05 * b) * k; },
  breach: (A, t, k) => { const a = pul(t, .045, .3); A.pz += .036 * a * k; A.rx += .085 * a * k; A.py += .008 * a * k; },
  slug: (A, t, k) => { const a = pul(t, .06, .36); A.rx += .09 * a * k; A.pz += .022 * a * k; },
  gravity: (A, t, k) => { /* it draws the gun forward before it pushes */ const a = pul(t, .05, .1), b = pul(t - .1, .09, .36); A.pz += (-.03 * a + .035 * b) * k; A.rx += (-.03 * a + .06 * b) * k; },
  echo: (A, t, k) => { const a = pul(t - .34, .04, .24); A.pz += .02 * a * k; A.rx += .032 * a * k; },
  hyper: (A, t, k, n) => { const a = pul(t, .02, .3) * Math.min(1, n / 6); A.pz += .03 * a * k; A.rx += .07 * a * k; A.rz += .05 * a * k; },
  over: (A, t, k) => { const a = pul(t, .03, .4); A.pz += .03 * a * k; A.rx += .05 * a * k; A.rz -= .035 * a * k; },
  phantom: (A, t, k) => { const a = pul(t, .03, .1); A.pz += .004 * a * k; },
  wild: (A, t, k, n) => { const a = pul(t, .03, .2); A.rz += .06 * a * k * [1, -1, .3][n % 3]; }
};
/* what is heavy hangs lower while it is changed, and lands harder */
const LOAD = { belt: [.03, .1], cyclone: [.032, .12], monster: [.024, .08], kodiak: [.018, .06], twin: [.014, .1], breach: [.012, .05], over: [.008, -.08], carb: [.01, .04], phantom: [-.006, -.03] };
export function kitMove(kit, A, q) {
  const k = 1 - .82 * q.ads, S = SHOT[kit]; if (S && q.t < 1) S(A, q.t, k, q.n || 0);
  if (kit === 'cyclone' && q.spv > .01) { const v = q.spv, w = q.now; A.rz += (.05 * v + .008 * v * Math.sin(w * 71)) * k; A.px += .0016 * v * Math.sin(w * 83) * k; A.py += .0014 * v * Math.sin(w * 97 + 1) * k; }
  if (kit === 'over' && q.chg > 0) { const c = q.chg; A.pz += .014 * c * k; A.rx -= .02 * c * k; A.px += .0012 * c * Math.sin(q.now * 88) * k; A.py += .001 * c * Math.sin(q.now * 71) * k; }
  const L = LOAD[kit]; if (L && q.u >= 0) { const a = arc(q.u); A.py -= L[0] * a; A.rz += L[1] * a; A.rx -= L[1] * .3 * arc((q.u - .55) / .3); }
  if (q.ins >= 0 && kit === 'rider') A.rz += .12 * arc(q.ins * 2);
}
export const MOVES = Object.keys(SHOT);
