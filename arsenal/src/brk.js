/* brk.js — guns that are opened to load: side-by-side, over-under and the three-barrel pistol.
   Every barrel has its own chamber in w.ch: 'live', 'spent' or ''. w.ammo is only their sum. The reload is planned from what is really in the chambers:
   fired hulls leave (thrown by ejectors, or picked out by hand where the gun only has extractors), live shells stay, and each empty chamber gets its own shell. */
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (x) => (x = cl(x, 0, 1), x * x * (3 - 2 * x)), seg = (u, a, b) => sm((u - a) / (b - a));
export const ANGLE = .62, HINGE = [-1, -2.8], LIFT = 1.5;
/* centre of each bore in weapon space, in the order the barrels fire. ou: the lower barrel first · sxs: right first · tri: right, left, then the rifled one */
export function bores(w) { const s = w.s; if (w.act === 'one') return [[s.pistol ? .5 : 0, 0, s.pistol ? (s.bore1 || .62) : s.gl ? 2.05 : .95]]; return s.pistol ? [[.8, 1.05, .8], [.8, -1.05, .8], [-.9, 0, .5]] : w.act === 'sxs' ? [[0, 2.3, .95], [0, 0, .95]] : [[-2.3, 0, .95], [0, 0, .95]]; }
export const headX = (w) => (w.s.pistol ? -3.15 : -1.15);
export const live = (w) => w.ch.filter((c) => c === 'live').length;
export function fillAll(w) { w.ch = bores(w).map(() => 'live'); w.ammo = w.ch.length; }
/* sets the number of live shells: the barrels that fire first are the empty ones */
export function setLive(w, n) { const N = w.ch.length; w.ch = w.ch.map((_, i) => (i < N - n ? 'spent' : 'live')); w.ammo = live(w); }
/* the barrel that fires next, or -1 */
export const nextBarrel = (w) => w.ch.indexOf('live');
export function fireBarrel(w) { const i = nextBarrel(w); if (i >= 0) { w.ch[i] = 'spent'; w.ammo = live(w); } return i; }
/* a point of the barrels when they hang open by q (0…1) */
export function tilt(x, y, q, out) { const a = -ANGLE * q, c = Math.cos(a), s = Math.sin(a), X = x - HINGE[0], Y = y - HINGE[1]; out.x = HINGE[0] + X * c - Y * s; out.y = HINGE[1] + X * s + Y * c; return out; }
/* n = shells at hand */
export function plan(w, n) { const B = bores(w), need = B.map((_, i) => i).filter((i) => w.ch[i] !== 'live').slice(0, Math.max(0, n)), spent = w.ch.map((c, i) => (c === 'spent' ? i : -1)).filter((i) => i >= 0); return { need, spent, pick: !w.ej && spent.length > 0 }; }
/* seconds → parts and hands. ev = hooks of the range: latch, open, eject, pluck, reach, load(i), close */
export function clip(w, P, k, ev) {
  const sh = w.s.pistol ? .72 : 1, B = bores(w), t = { latch: .1, open: .2, full: .46 }; let c = .56; const E = [[t.latch, ev.latch], [t.full - .05, ev.open]];
  if (P.spent.length && !P.pick) E.push([t.full, ev.eject]);
  if (P.pick) { t.pk0 = c; t.pk1 = c + .42 * sh + .1; E.push([c + .42 * sh, ev.pluck]); c = t.pk1; }
  t.reach = c; const load = []; let q = c + .5 * sh; E.push([c + .16 * sh, ev.reach]); P.need.forEach((i, j) => { const L = { i, a: q, b: q + .3 * sh, e: q + .44 * sh }; load.push(L); E.push([L.b, () => ev.load(i)]); q = L.e; if (j % 2 === 1 && j < P.need.length - 1) q += .42 * sh; });
  if (!load.length) q = c; t.back = q; t.shut = q + .3 * sh; t.hit = t.shut + .17; t.end = t.hit + .3; E.push([t.hit, ev.close]);
  const T = t.end * k, at = (x) => x * k / T, p = { x: 0, y: 0, z: 0 };
  const f = (u, A) => {
    const s = u * T / k, op = s < t.shut ? seg(s, t.open, t.full) + .07 * Math.sin(cl((s - t.full) / .22, 0, 1) * Math.PI) : 1 - Math.pow(cl((s - t.shut) / (t.hit - t.shut), 0, 1), 1.7), g = seg(s, .02, .34) * (1 - seg(s, t.hit + .02, t.end)), hit = Math.sin(cl((s - t.hit) / .2, 0, 1) * Math.PI), fall = Math.sin(cl((s - t.full + .04) / .24, 0, 1) * Math.PI); A.brk = Math.max(0, op);
    if (w.s.pistol) { A.rx += .34 * g; A.rz += .24 * g; A.ry += .1 * g; A.py += .055 * g; A.pz -= .05 * g; A.px -= .05 * g; } else { const Z = [-.12, .62, .48, -.1, .02, -.2]; A.rx += Z[0] * g; A.ry += Z[1] * g; A.rz += Z[2] * g; A.px += Z[3] * g; A.py += Z[4] * g; A.pz += Z[5] * g; }
    A.rx -= .05 * fall; A.py -= .008 * fall; A.rx += .045 * hit; A.py += .006 * hit; A.rth = seg(s, 0, .08) * (1 - seg(s, .26, .4));
    const near = (L, x) => { const i = L.i, b = B[i], h = headX(w) - LIFT + 2.5; return [h - 11 * x, b[0], b[1]]; };
    if (P.pick && s >= t.pk0 - .14 && s < t.reach) { /* both hulls are pinched by their rims and drawn out */ const i = P.spent[P.spent.length - 1], b = B[i], v = seg(s, t.pk0 + .2 * sh, t.pk1 - .06); A.lh = ['bore', seg(s, t.pk0 - .14, t.pk0 + .16 * sh)]; A.bore = [headX(w) - LIFT - 5 * v, b[0], P.spent.length > 1 ? 1 * (w.act === 'sxs' ? 1.15 : 0) : b[1]]; A.lp = 'pinch'; A.lq = 'over'; A.pluck = v; }
    if (load.length && s >= t.reach) {
      const L = load.find((l) => s < l.e) || load[load.length - 1], j = load.indexOf(L), first = j % 2 === 0, x = 1 - seg(s, L.a + .02, L.b), from = first ? L.a - .3 * sh : L.a, on = first ? seg(s, from, L.a + .04) : 1, off = L === load[load.length - 1] ? 1 - seg(s, L.e - .06, L.e + .22 * sh) : 1;
      A.lh = ['bore', Math.min(on, off)]; A.bore = near(L, first ? Math.max(x, 0) : Math.max(0, x) * .7 + (s > L.b ? .02 : 0)); A.lp = 'pinch'; A.lq = 'over'; if (s < from) { const p0 = j ? load[j - 1].e : t.reach; A.lh = ['bag', seg(s, p0 - .02, p0 + .2 * sh)]; A.lp = 'pinch'; if (j || P.pick) { A.lfrom = 'bore'; A.bore = null; } } else if (first && s < L.a + .04) A.lfrom = 'bag';
      A.shell = s > (first ? from - .02 : L.a - .06) && s < L.b; A.shell2 = A.shell && first && j + 1 < load.length && s < L.b || (first && j + 1 < load.length && s >= L.b && s < L.e); if (A.shell2 && !A.shell) A.shellAt = 'two'; A.py -= .005 * Math.sin(cl((s - L.b + .05) / .12, 0, 1) * Math.PI);
    }
  };
  f.brk = 1; f.one = true; f.ins = load.map((L) => at(L.b)); f.T = T; f.tc = at(t.back); f.at = (j) => at(j < load.length ? (load[j].a) : t.back); f.can = () => live(w) > 0; f.ev = E.map(([s, g]) => [at(s), g]).sort((a, b) => a[0] - b[0]); f.t = t; f.k = k; return f;
}
