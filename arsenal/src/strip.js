/* strip.js — rifles that are loaded from above through the open action.
   Open top (iron sights or a small sight mounted ahead of the action): a stripper clip is set in its guide and the thumb pushes the rounds down; the rounds that do not fit stay on the clip.
   Scope over the action: no clip fits under it, so every round goes in by hand, one at a time. The player can stop between two rounds.
   Times here are real seconds; range.js turns them into a clip. Offsets are measured from the loading well, in cm (forward, up, right). */
import { Group, Mesh, CylinderGeometry, BoxGeometry } from 'three';
import { curve, seg, pul, drive } from './reload.js';
export const WELL = [-8.8, .35], PITCH = 1.08, /* block: the clip goes in with the rounds and stays (Mannlicher system) */ SIZE = (w) => (w.id === 'mk|SKS' ? 10 : w.s.block ? w.mag : w.s.clipn || 5);
export const scoped = (w) => w.E.k === 'scope';
const geo = () => { const c = new CylinderGeometry(.52, .54, 5, 10), t = new CylinderGeometry(.09, .4, 2, 10), r = new CylinderGeometry(.6, .6, .22, 10); for (const [g, x] of [[c, -.9], [t, 2.6], [r, -3.45]]) { g.rotateZ(-Math.PI / 2); g.translate(x, 0, 0); } return [[c, 'brs'], [t, 'cop'], [r, 'brs']]; };
/* the clip with its rounds, and a loose round: one set for the range, moved to whichever weapon is in hand */
export function clipModel(mat, keep) {
  const G = new Group(), parts = geo(), rounds = []; parts.forEach(([g]) => keep(g)); const cart = () => { const g = new Group(); parts.forEach(([q, m]) => { const e = new Mesh(q, mat(m)); e.frustumCulled = false; g.add(e); }); return g; };
  for (let i = 0; i < 10; i++) { const c = cart(); c.position.z = i % 2 ? .06 : -.06; G.add(c); rounds.push(c); }
  const steel = new Group(), one = keep(new BoxGeometry(1, 1, 1)); for (const [x, z, a, b] of [[-3.72, 0, .12, 1.2], [-3.45, .64, .6, .1], [-3.45, -.64, .6, .1]]) { const m = new Mesh(one, mat('stl')); m.scale.set(a, 1, b); m.position.set(x, 0, z); m.frustumCulled = false; steel.add(m); } G.add(steel);
  G.visible = false; const loose = cart(); loose.visible = false;
  return { G, loose, /* n rounds on the clip, sunk = how many have gone down into the rifle (may be a fraction) */ set(n, size, sunk, block) { rounds.forEach((r, i) => { const y = (i - sunk) * PITCH; r.visible = i < n && y > -.75; r.position.y = y; }); steel.position.y = ((size - 1) / 2 - (block ? sunk : 0)) * PITCH; steel.visible = !block || sunk < size * .55; steel.scale.y = size * PITCH + .5; } };
}
const POUCH = [-5, -25, 17];
export function strip(w, left) {
  /* a tube is filled round by round. Rifles of those years: fewer rounds missing than a clip holds, and they go in by hand; a clip would not fit */ const block = !!w.s.block && !scoped(w), one = scoped(w) || !!w.s.tubeload || !!w.s.leg && !block && left < SIZE(w), man = w.s.man === 'bolt', size = SIZE(w), was = !!w.open && !man, t0 = was ? .3 : .84, len = one ? .5 : 1.3, n = one ? left : block ? 1 : Math.ceil(left / size), tc = t0 + n * len, T = tc + (man ? 1 : .8), k0 = Math.max(.9, Math.min(1.3, w.rl / (t0 + 1.3 + 1))) * (one ? 1 : w.s.clipq || 1);
  const take = (j) => (block ? size : Math.min(size, left - j * size)), top = (size - 1) * PITCH;
  const hand1 = curve([[0, POUCH], [.4, [1, 2.4, 5.5]], [.56, [.4, 1.5, 1.4]], [.72, [0, .1, .1]], [.8, [0, .5, 1.6]], [1, POUCH]]);
  const clip = curve([[0, [-5, -25, 17, .4, .5]], [.26, [.6, 5.5, 5, .25, .25]], [.38, [0, 1.6, .4, .04, .03]], [.43, [0, 0, 0, 0, 0]], [.8, [0, 0, 0, 0, 0]], [.87, [-.4, 5, 1.6, -.1, -.15]], [1, [-5, -25, 17, .4, .5]]]);
  const f = (u, A) => {
    const s = u * T, tilt = pul(s, .1, .45, tc + .3, T); A.rz += .2 * tilt; A.rx -= .13 * tilt; A.ry += .1 * tilt; A.py += .05 * tilt; A.px -= .07 * tilt; A.pz -= .03 * tilt; /* a butt in line with the barrel would stand in front of the eye */ if (w.s.big9) { A.py -= .075 * tilt; A.pz -= .16 * tilt; A.rx -= .06 * tilt; A.px += .03 * tilt; }
    /* open: handle up, straight back, and it stays there */
    if (man) { A.brot = pul(s, .16, .3, tc + .56, tc + .72); A.bolt = pul(s, .3, .5, tc + .3, tc + .55); } else { A.bolt = was || s > .5 ? 1 : seg(s, .26, .5); if (s > tc) { A.shutB = 1; A.bolt = drive(s, 0, .001, tc + .42, .035); } }
    if (!was && s < .56) A.rh = ['bolt', seg(s, 0, .17)];
    else if (s < tc) {
      const v = was ? seg(s, 0, .24) : seg(s, .56, .8); A.rh = ['well', v]; if (!was) A.rfrom = 'bolt'; A.rp = 'pinch'; A.rq = 'over'; A.ro = POUCH;
      const q = (s - t0) / len, j = Math.floor(q), x = q - j;
      if (q >= 0 && j < n) {
        if (one) { const p = hand1(x); A.ro = [p[0], p[1], p[2]]; A.loose = x > .06 && x < .74; const d = pul(x, .56, .72, .74, .9); A.py -= .006 * d; A.rx -= .02 * d; }
        else { const p = clip(x), m = take(j), z = seg(x, .47, .78) * m; A.clip = x > .04 && x < .97 ? block && x > .8 ? null : { p: Array.from(p), n: size, sunk: z, gone: x > .8 ? m : 0, size, block } : null; A.ro = [p[0], p[1] + top + .5 - (x < .8 ? z * PITCH : m * PITCH - seg(x, .8, .87) * m * PITCH * .4), p[2]]; const d = pul(x, .47, .6, .76, .84); A.py -= .012 * d; A.rx -= .035 * d; A.rz += .02 * d; }
      }
    } else if (s < tc + (man ? .74 : .44)) { A.rh = ['bolt', seg(s, tc, tc + .28)]; A.rfrom = 'well'; A.rfo = POUCH; }
    else { A.rh = ['bolt', 1 - seg(s, tc + (man ? .74 : .5), T)]; if (!man) A.hold = 1.05; }
  };
  f.one = one; f.ins = Array.from({ length: n }, (_, j) => (t0 + (j + (one ? .7 : .42)) * len) / T); f.T = T * k0; f.n = n; f.tc = tc / T; f.at = (j) => (t0 + j * len) / T; f.take = take;
  f.ev = (x) => { const e = (s) => s / T, ev = was ? [] : [[e(.18), () => x.snd.play('mode')], [e(.46), () => { x.snd.play('back'); x.kick(.06); x.out(); }]]; ev.push([e(t0 - .04), () => x.snd.play('cloth')]);
    for (let j = 0; j < n; j++) { const a = t0 + j * len; if (one) ev.push([e(a + .56 * len), () => x.snd.play('shell')], [e(a + .72 * len), () => { x.snd.play('mode'); x.add(1); }]); else { const m = block ? left : take(j); ev.push([e(a + .43 * len), () => { x.snd.play('mode'); x.kick(.04); }]); for (let i = 0; i < m; i++) ev.push([e(a + (.47 + .31 * (i + .8) / m) * len), () => { x.add(1); if (!i || i === m - 1 || i % 2 === 0) x.snd.play('shell'); }]); ev.push([e(a + .83 * len), () => x.snd.play('case')]); } }
    return ev.concat(man ? [[e(tc + .5), () => { x.snd.play('fwd'); x.shut(); x.kick(-.1); }], [e(tc + .7), () => x.snd.play('mode')]] : [[e(tc + .44), () => { x.snd.play('fwd'); x.shut(); x.kick(-.2); }]]); };
  return f;
}
