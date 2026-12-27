/* ready.js — a weapon that has just been taken up is made ready: one short movement of whatever really works THIS weapon, then it is in the hands. Drawn with the same hands and moving parts as reloads and inspections.
   way(w)      what there is to work: bolt · pump · lever · slide · slap (handle caught in its notch and knocked down) · handle · carrier (no handle, the bolt itself) · cyl · brk · cover · front (warhead, string) · sel (nothing moves: the selector is felt)
   readyUp(w)  { D seconds, k pose, f(u, A), ev }. full = the first time: all the way. Otherwise, or with a round more in it than the magazine holds, only far enough to see that it is loaded.
   Nothing is counted here. A weapon that lay on the ground counts as uncocked: its rounds stay in the magazine count they had. */
import { P2, action } from './inspect2.js';
import { gunStep, seg, pul } from './inspect.js';
import { profile } from './reload.js';
const FA = /Colt M4A1|M16A[1-4]|MK18|C7A2|C8A3|Model 723|HK416|HK HK416|M27 IAR|MCX/;
export function way(w) {
  const P = w.P, s = w.s; if (w.kind === 'melee') return 'melee'; if (s.brk) return 'brk'; if (s.rev || s.cyl) return 'cyl'; if (s.aki) return 'sel'; if (P.rocket || P.string) return 'front';
  if (s.man === 'bolt' && P.bolt) return 'bolt'; if (s.man === 'pump' && P.pump) return 'pump'; if (s.man === 'lever' && P.lever) return 'lever'; if (s.endless && !P.charge) return 'sel'; if (s.pistol && P.slide) return 'slide';
  if (P.charge) return profile(w).slap ? 'slap' : 'handle'; if (P.bolt && (s.am || [-8])[0] > -20) return 'carrier'; if (P.cover && s.hatch) return 'cover'; return 'sel';
}
/* seconds, all of it; heavy things take longer */
const SEC = { bolt: .74, pump: .52, lever: .6, slide: .54, slap: .82, handle: .62, carrier: .64, cyl: .74, brk: .62, cover: .8, front: .62, sel: .44, melee: .3 }, HEAVY = { lmg: 1.12, sn: 1.06, ln: 1.05, br: 1.04, smg: .94, hg: 1 };
/* the slow look of an inspection played as one stroke: back with the arm, a moment there, let go: the spring does the rest */
const line = (T) => (u) => { for (let i = 1; i < T.length; i++) if (u <= T[i][0]) { const a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); } return 1; };
const SPRING = line([[0, .08], [.2, .22], [.26, .25], [.5, .4], [.6, .72], [.645, .84], [.7, .88], [1, 1]]), ARM = line([[0, .06], [.18, .18], [.44, .42], [.52, .68], [.76, .82], [.84, .9], [1, 1]]);
const mul = (k, m) => k.map((v) => v * m);
export function readyUp(w, full) {
  const y = way(w), one = w.ammo > w.mag && w.mag > 0, dry = !(w.ammo > 0), open = !!w.open || dry && !!w.hold0 && y !== 'bolt', q = open ? 0 : full && !one ? 1 : .4, D = SEC[y] * (HEAVY[w.cls] || 1) * (full ? 1 : .84), N = null;
  let k = P2.port, f = N, ev = [];
  if (y === 'slap' && q === 1) { /* back, up into the notch; the open palm comes down on it and it flies shut */ k = P2.portL; f = (u, A) => {
    const a = seg(u, .14, .34), x = seg(u, .6, .68), hand = pul(u, -.06, .12, .74, .95); A.lh = ['charge', hand]; if (u < .46) { A.lp = 'rake'; A.lq = w.rk; } else { A.lp = 'slap'; A.lq = 'slap'; } const up = pul(u, .42, .54, .6, .68); A.lup = 4.2 * up - 3.4 * pul(u, .66, .7, .72, .8); A.lo = [0, 0, -1.6 * up - 1.2 * pul(u, .66, .7, .72, .8)];
    A.charge = Math.max(A.charge, a * (1 - seg(u, .67, .71))); A.bolt = Math.max(A.bolt, A.charge); A.cup = pul(u, .34, .4, .64, .67); A.hold = 1; A.look = a > .2 && x < 1 ? 1 : 0; const n = pul(u, .655, .69, .7, .84); A.py -= .012 * n; A.rx -= .07 * n; A.rz -= .05 * n; }; ev = [[.2, 'back'], [.38, 'mode'], [.67, 'fwd']]; }
  else if (['bolt', 'pump', 'lever', 'slide', 'handle', 'slap', 'carrier'].includes(y)) {
    const s = action(w, 'rd', q), W = q && ['bolt', 'pump', 'lever'].includes(y) ? ARM : SPRING, kick = W === ARM ? .7 : .62; k = s.k;
    f = (u, A) => { s.f(W(u), A); if (y === 'slide') { A.lp = 'over'; if (u > kick) A.relax = 1; } if ((y === 'handle' || y === 'slap') && w.chK !== 'right' && q === 1 && u > kick) A.relax = 1; const h = pul(u, .18, .46, .54, .66) * q, n = pul(u, kick - .03, kick + .03, kick + .05, kick + .24) * (q ? 1 : 0); /* the pull drags the gun back and turns it, the bolt going home knocks it forward */ A.pz += (.02 * h - .016 * n); A.rx += .035 * h - .045 * n; A.rz += .05 * h; A.py -= .006 * n; if (FA.test(w.id) && full && q === 1) { /* this one has a forward assist: the thumb of the firing hand gives it a push */ const t = pul(u, .74, .82, .84, .94); A.rth = Math.max(A.rth, t); A.rx -= .03 * t; } };
    ev = !q ? [[.4, 'mode']] : y === 'bolt' ? [[.2, 'boltup'], [.36, 'back'], [.66, 'fwd'], [.8, 'boltdown']] : W === ARM ? [[.26, 'back'], [.72, 'fwd']] : [[.34, 'back'], [.625, 'fwd']].concat(FA.test(w.id) && full && q === 1 ? [[.83, 'mode']] : []);
  } else if (y === 'cyl') { const rv = !!w.s.rev; k = P2.cyl; f = (u, A) => { if (rv) { A.swing = pul(u, .06, .24, .6, .72); A.lh = ['cyl', pul(u, -.04, .12, .74, .96), 0]; A.lp = 'rest'; A.spin = 6 * seg(u, .24, .6); A.look = A.swing; } else { A.lh = ['cyl', pul(u, -.04, .16, .76, .98), 0]; A.lp = 'open'; A.spin = seg(u, .22, .7); A.look = 1; } A.rz -= .1 * pul(u, .6, .7, .72, .9); }; ev = rv ? [[.1, 'mode'], [.3, 'mode'], [.42, 'mode'], [.54, 'mode'], [.71, 'fwd']] : [[.3, 'mode'], [.68, 'mode']]; }
  else if (y === 'brk') { k = P2.brk; f = (u, A) => { A.brk = .62 * pul(u, .1, .36, .46, .7); A.rx += .12 * A.brk; A.look = A.brk; const n = pul(u, .66, .72, .74, .92); A.rx += .06 * n; A.py += .008 * n; }; ev = [[.12, 'mode'], [.7, 'fwd']]; }
  else if (y === 'cover') { k = P2.feed; f = (u, A) => { A.hatch = .5 * pul(u, .16, .4, .48, .66); A.rh = ['hatch', pul(u, -.04, .14, .7, .94)]; A.rp = 'rest'; A.look = 1; }; ev = [[.18, 'mode'], [.66, 'fwd']]; }
  else if (y === 'front') { const s = gunStep(w.P.rocket ? 'r' : 'z', w, null, 1); if (s && (w.P.string || w.ammo > 0)) { k = mul(s.k || P2.port, .8); f = (u, A) => s.f(Math.min(1, .06 + u * .94), A); ev = [[.44, w.P.rocket ? 'in' : 'cloth']]; } }
  else if (y === 'melee') { k = [0, .02, 0, .16, 0, .1]; f = (u, A) => { A.rp = u > .12 && u < .5 ? 'open' : null; A.rz += .16 * Math.sin(u * 6.28) * (1 - u); }; ev = [[.55, 'cloth']]; }
  if (!f) { k = w.s.pistol ? P2.slide : P2.sel; f = (u, A) => { A.rp = 'sel'; A.wig2 = .12 * Math.max(pul(u, .24, .34, .36, .46), pul(u, .5, .6, .62, .72)); }; ev = [[.35, 'mode'], [.61, 'mode']]; }
  return { y, D, k: mul(k, w.cls === 'hg' ? .8 : y === 'melee' ? 1 : .72), f, ev, q };
}
/* the place of the gun during it: it arrives there from the way up and leaves for the ready position */
export const lean = (A, k, t) => { A.px += k[0] * t; A.py += k[1] * t; A.pz += k[2] * t; A.rx += k[3] * t; A.ry += k[4] * t; A.rz += k[5] * t; };
