/* aim.js — how long a gun takes to come up to the eye, from everything the hands may be doing, and how fast its owner walks with it there. One source for the hands (play.js), for walking (sim.js) and for the numbers on the screens (arena_loadout.js).
   The time from standing still is handling().t: class, sub class, length, magazine, the gun itself and the fitted parts. Here is what comes on top of it. */
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
/* the small difference between two guns that are alike on paper: balance, sight height, slack in the stock. At most 4.5 %, always the same for the same gun */
export const own = (id) => { let h = 2166136261; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return ((h >>> 0) % 10007 / 10006 - .5) * 2; };
/* out: letting it down, share of bringing it up. run, tac, slide, dive, swap: added time as a share. stf: milliseconds until it fires after tactical sprint. aw: walking speed while aiming, share of walking */
export const BASE = {
  hg: { out: .72, run: .14, tac: .3, slide: .16, dive: .42, swap: .08, stf: 125, aw: .76 }, smg: { out: .76, run: .17, tac: .36, slide: .16, dive: .48, swap: .11, stf: 145, aw: .72 }, ar: { out: .8, run: .22, tac: .46, slide: .24, dive: .56, swap: .15, stf: 170, aw: .63 }, br: { out: .83, run: .25, tac: .52, slide: .28, dive: .6, swap: .17, stf: 190, aw: .57 },
  lmg: { out: .92, run: .34, tac: .66, slide: .38, dive: .72, swap: .24, stf: 240, aw: .46 }, mk: { out: .85, run: .26, tac: .52, slide: .31, dive: .62, swap: .18, stf: 200, aw: .55 }, sn: { out: .88, run: .2, tac: .4, slide: .34, dive: .5, swap: .16, stf: 230, aw: .46 }, sg: { out: .8, run: .2, tac: .4, slide: .18, dive: .54, swap: .14, stf: 160, aw: .66 }, ln: { out: .92, run: .3, tac: .58, slide: .36, dive: .66, swap: .22, stf: 250, aw: .48 } };
/* t: handling().t with the parts in it; T: tune() of the same parts. Seconds, and a share for aw */
export function aimOf(w, t, T) {
  const B = BASE[w[2]] || BASE.ar, id = w[2] + '|' + w[0], s = T.k('stf'), q = (n, a) => 1 + a * own(id + n), up = (k) => t * (1 + B[k] * q(k, .16) * s);
  return { in: t, out: t * B.out * q('out', .06), run: up('run'), tac: up('tac'), slide: up('slide'), dive: up('dive'), swap: up('swap'), stf: B.stf * q('stf', .06) * s / 1000, aw: cl(B.aw * q('aw', .035) * Math.pow(T.k('ads'), -.3), .34, .88) };
}
