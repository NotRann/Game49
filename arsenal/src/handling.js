/* handling.js — how a gun of its own weight moves in the hands while the man moves: the rhythm of walking, lying, crawling, crouching, sliding, jumping and landing, strafing, the shoulder behind a long burst. range.js adds it to the pose of the gun; hands and arms follow as always.
   Only what is seen. It fades out as the sight comes up, so a raised sight always shows where the shot goes; spread, times and speeds are decided elsewhere and are not touched.
   Order, strongest first: dead · over an edge (vault) · changing guns · throwing, a device · reload, clearing · blow with the gun · looking at the gun · aiming · tactical sprint · run · lying, sliding, crouching · walking · standing. The first ones are clips of range.js; what is below them here only fades. */
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), RV = /Model 500|Python|RSh-12|Mateba|1858|Judge|Redhawk|Thunder|TP-82/;
/* what a gun of this class weighs against a rifle of four kilograms, and how long it takes to raise without parts (seconds, the middle of its class) */
const MASS = { hg: .3, smg: .7, ar: 1, br: 1.25, mk: 1.25, sg: 1.05, sn: 1.65, lmg: 2.3, ln: 2.1, me: .35 }, MID = { hg: .146, smg: .158, ar: .201, br: .241, mk: .272, sg: .23, sn: .403, lmg: .368, ln: .331 };
/* the normal run, both hands on the gun. [place, turn] like POSES in range.js. Flat out: sprint.js */
export const RUNS = {
  ar: [[.05, -.12, -.4], [-.3, .9, .28]], br: [[.055, -.14, -.4], [-.2, .84, .36]], smg: [[.055, -.135, -.36], [-.5, .62, .16]], sg: [[.035, -.13, -.4], [.2, 1.02, .42]], mk: [[.045, -.145, -.39], [-.04, .94, .38]], sn: [[.05, -.17, -.4], [.12, .98, .46]],
  lmg: [[.085, -.18, -.38], [-.14, .58, .18]], hg: [[.035, -.12, -.34], [.46, .3, .1]], rv: [[.045, -.135, -.34], [.3, .34, .16]], ln: [[.11, -.18, -.37], [.12, .42, .14]]
};
/* stances: [right, up, back, muzzle up, left, rolled]. C crouched, P lying still, W crawling, S sliding */
const Q = {
  long: { C: [-.012, .006, .018, .015, .03, .06], P: [-.03, .012, .032, 0, .02, .04], W: [-.045, -.055, .02, -.1, .62, .6], S: [.015, .012, .04, .1, .06, .34] },
  smg: { C: [-.016, .01, .02, .02, .05, .09], P: [-.03, .01, .02, .01, .04, .06], W: [-.03, -.05, .01, -.08, .5, .5], S: [.02, .02, .03, .06, .12, .5] },
  hg: { C: [-.012, .012, .03, .02, .02, .05], P: [-.02, .016, -.045, 0, 0, .02], W: [.035, -.06, -.05, .12, .14, .36], S: [.03, .026, -.02, .05, 0, .24] },
  sg: { C: [-.01, .004, .02, .03, .04, .08], P: [-.03, .008, .03, .01, .03, .05], W: [-.045, -.055, .02, -.06, .6, .62], S: [.01, .02, .04, .14, .04, .28] },
  sn: { C: [-.016, .004, .022, .01, .02, .03], P: [-.04, .006, .046, .015, .01, 0], W: [-.05, -.065, .03, -.08, .7, .7], S: [.0, -.02, .05, .06, .06, .16] },
  lmg: { C: [-.012, -.014, .02, 0, .02, .1], P: [-.045, .002, .05, .02, 0, 0], W: [-.03, -.07, .03, -.05, .5, .42], S: [0, -.025, .05, .04, .05, .14] },
  ln: { C: [0, .002, .01, 0, .01, .02], P: [-.01, -.006, .02, .03, 0, 0], W: [.0, -.06, .02, .05, .3, .24], S: [0, -.02, .04, .1, .02, .1] },
  me: { C: [0, .01, .02, .05, 0, .06], P: [-.01, -.01, .0, .1, .1, .1], W: [.03, -.05, -.02, .2, .2, .3], S: [.03, .03, 0, .1, 0, .3] }
};
const own = (id, n) => { let h = 2166136261 ^ n * 7919; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15; return ((h >>> 0) % 10007 / 10006 - .5) * 2; };
/* one gun with its parts. ads: seconds to raise it as it is now, parts included: what makes it slower to raise makes it swing slower as well. len: cm */
export function handOf(w, len) {
  const c = w.kind === 'melee' ? 'me' : w.cls || 'ar', rv = c === 'hg' && RV.test(w.id), a = MID[c] && w.feel && w.feel.ads ? cl(w.feel.ads / MID[c], .72, 1.5) : 1, m = (MASS[c] || 1) * (rv ? 1.7 : 1) * a * (1 + .05 * own(w.id, 1)), arm = len > 10 ? cl(len / (c === 'hg' ? 21 : c === 'smg' ? 62 : 88), .7, 1.45) : 1;
  return { c, m, arm, run: RUNS[rv ? 'rv' : c] || null, q: Q[c] || Q.long,
    /* the push of a shot goes over sooner in a light gun, later in a heavy one; how far it goes stays as it is */ tau: cl(Math.pow(m, -.17), .8, 1.2), damp: rv ? .8 : c === 'hg' ? .86 : c === 'lmg' ? 1.1 : 1 + .06 * own(w.id, 2),
    /* walking: steps, how far, how much it nods and rolls */ step: cl(Math.pow(m, -.06), .92, 1.08) * (1 + .03 * own(w.id, 3)), bob: cl(.8 + .24 * m, .84, 1.4), nod: .012 * arm / Math.max(.6, Math.sqrt(m)), roll: .012 * (1 + .25 * own(w.id, 4)), ph: own(w.id, 5) * .35,
    /* breathing: slow with a heavy gun */ air: cl(Math.pow(m, -.12), .86, 1.16) * (1 + .06 * own(w.id, 6)), hold: { lmg: 1.5, smg: 1.1, ar: 1, br: 1.15, hg: .6, mk: .4, sn: .2, sg: .6 }[c] || 0 };
}
export class Handling {
  constructor() { this.h = null; this.w = null; this.a = this.c = this.p = this.s = this.cr = this.f = this.u = this.ph = this.fp = 0; this.y = this.yv = this.x = this.xv = this.v = 0; this.on = true; this.bx = this.by = this.bn = this.bl = 0; }
  /* b: the man { sp speed, cr crouched 0…1, pr lying 0…1, sl sliding, on on the ground, vy, lat to the right, m/s }. g: { idle hands free of any clip, run pose is a run, hot seconds since the last shot, auto, n shots in a row, move } */
  step(dt, w, len, b, g, calm) {
    if (this.w !== w || this.len !== len) { this.w = w; this.len = len; this.h = handOf(w, len); } const h = this.h, k = (r) => 1 - Math.exp(-dt * r), hv = Math.min(1.4, Math.sqrt(h.m)), to = (n, v, up, dn) => { this[n] += (v - this[n]) * k(v > this[n] ? up : dn); if (Math.abs(this[n]) < 1e-4) this[n] = 0; };
    const lying = b.pr > .5, sl = b.sl && !(b.su > 0) ? 1 : 0; /* on the back: the gun lies over the chest, muzzle between the feet, pulled in and turned a little to the left */ to('u', b.su > .02 ? b.su : 0, 15 / hv, 8 / hv); to('p', b.pr, 9 / hv, 9 / hv); to('c', lying || sl || b.su > .1 ? 0 : b.cr, 10 / hv, 10 / hv); to('s', sl, 13 / hv, 9 / hv);
    /* crawling: the gun is laid over the arms; back in front of the eye at once when it is needed */ const cw = lying && b.sp > .35 && g.idle && !g.busy && g.hot > .7 ? 1 : 0; to('cr', cw, 5.5 / hv, 15); this.fp += dt * (1.2 + 3.1 * b.sp);
    /* steps: as many as the legs make, not more */ const wk = b.on && !lying && !sl ? cl(b.sp / 4.6, 0, 1.45) : 0; to('a', wk, 9, 11); this.ph += dt * (2.6 + 1.12 * b.sp) * h.step;
    /* long fire: the shoulder goes in behind the gun, and gives when it stops */ to('f', g.auto && g.n > 2 && g.hot < .16 ? h.hold : 0, 7, 5);
    /* in the air it stays behind, on landing it comes down. Two small springs, slower with weight */ const hit = b.on && !this.on ? cl(-this.v, 0, 9) : 0; this.on = b.on; this.v = b.vy; const O = 15 / hv, st = Math.min(dt, .033), ty = b.on ? 0 : cl(-b.vy * .0042 * hv, -.03, .032), tx = lying ? 0 : -cl(b.lat, -6, 6) * .0021 * hv; this.yv -= hit * .036 * hv; this.yv += (O * O * (ty - this.y) - 2 * .55 * O * this.yv) * st; this.y = cl(this.y + this.yv * st, -.07, .06); this.xv += (O * O * .6 * (tx - this.x) - 1.3 * O * this.xv) * st; this.x = cl(this.x + this.xv * st, -.03, .03);
    const br = calm ? 0 : 1, A = this.a * h.bob * br * (1 - .35 * this.c); this.bx = Math.sin(this.ph + h.ph) * .0078 * A; this.by = Math.abs(Math.cos(this.ph)) * .0088 * A; this.bn = Math.cos(this.ph * 2 + h.ph) * h.nod * A; this.bl = Math.sin(this.ph) * h.roll * A; this.br = br; }
  /* adds it to the pose. e: how far the sight is not up, 0…1; run: 0 while he runs with the gun carried */
  pose(A, e, still) {
    if (e <= .001) return; const h = this.h, q = h.q, add = (v, k) => { if (k < .001) return; A.px += v[0] * k; A.py += v[1] * k; A.pz += v[2] * k; A.rx += v[3] * k; A.ry += v[4] * k; A.rz += v[5] * k; }, w = this.cr, u = still;
    add(q.C, this.c * e * u); add(q.P, this.p * (1 - w) * e * u); add(q.W, this.p * w * e); add(q.S, this.s * e * u); if (this.u > .001) { const z = this.u * e, m = Math.min(1.25, Math.max(.75, h.arm || 1)), sh = this.br * Math.sin(this.fp * 2.3) * Math.min(1, this.u * 1.4); A.px += -.05 * z * m; A.py += (.03 + .003 * sh) * z; A.pz += .075 * z * m; A.rx += (.13 + .006 * sh) * z; A.ry += .1 * z; A.rz += .5 * z * m; } if (w > .01) { const s = Math.sin(this.fp), n = w * e * this.p * this.br; A.px += .02 * s * n; A.pz -= .03 * s * n; A.ry += .07 * s * n; A.rz += .08 * s * n; A.py += .012 * Math.abs(Math.cos(this.fp)) * n; }
    const f = this.f * e; if (f) { A.pz += .013 * f; A.px -= .006 * f; A.rx -= .01 * f; } A.py += this.y * e; A.rx -= this.y * 1.5 * h.arm * e; A.px += this.x * e; A.rz += this.x * 3.2 * e; A.ry -= this.x * 1.1 * e; A.rx += this.bn * e; A.rz += this.bl * e; }
}
