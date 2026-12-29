/* kick.js — what a shot does to the gun itself, in the hands: back into the shoulder, muzzle up, a turn about the grip, and in long fire a push that builds up and lets go again when the trigger is released.
   Not the view: where the shots go is decided by arena/recoil.js, which moves the eye and the bullet with it. This file only moves the picture of the gun, so nothing here can change a hit.
   Every movement is a damped oscillator solved exactly for the time that has passed, not step by step: 30, 60 and 144 pictures a second show the same movement. Nothing is drawn by chance: shot number n of a gun is always the same. No objects are made while firing.
   Metres and radians outside; the table is in centimetres and degrees. */
import { KIND, sign } from './arena/recoil.js'; import { MASS } from './reload.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), D = Math.PI / 180;
/* one shot of an ordinary gun of its kind. b back, p muzzle up, r rolled, y to the side (from the hip) · B, P the same with the sight at the eye: shorter, but still there · w how fast it swings (a heavy gun slowly), z how much it is held (1 = no swinging past) · L how far long fire pushes the shoulder back, n shots until most of that is there, t seconds until it has let go */
export const BODY = {
  smg: { b: 1.55, p: 1.2, r: .8, y: .5, B: .85, P: .26, w: 43, z: .8, L: .7, n: 7, t: .16 }, ar: { b: 2.4, p: 1.9, r: .95, y: .5, B: 1.25, P: .36, w: 35, z: .78, L: .9, n: 5, t: .22 }, br: { b: 3.1, p: 2.7, r: 1.2, y: .5, B: 1.9, P: .62, w: 28, z: .78, L: 1.0, n: 4, t: .28 },
  lmg: { b: 2.3, p: 1.25, r: 1.1, y: .7, B: 1.5, P: .32, w: 26, z: .84, L: 1.9, n: 9, t: .42 }, mk: { b: 3.5, p: 3.0, r: 1.1, y: .4, B: 2.1, P: .75, w: 24, z: .8, L: .5, n: 3, t: .26 }, sn: { b: 6.2, p: 4.8, r: 1.7, y: .5, B: 3.5, P: 1.4, w: 16, z: .82, L: 0, n: 1, t: .3 },
  sg: { b: 5.4, p: 5.6, r: 1.9, y: .6, B: 3.3, P: 1.9, w: 18, z: .8, L: .5, n: 3, t: .3 }, hg: { b: 2.0, p: 6.4, r: 1.3, y: .7, B: 1.4, P: 1.7, w: 31, z: .8, L: .3, n: 4, t: .18 }, mp: { b: 1.7, p: 3.6, r: 1.5, y: 1.0, B: 1.1, P: .8, w: 37, z: .78, L: .9, n: 5, t: .16 },
  rv: { b: 3.1, p: 10.5, r: 2.1, y: .6, B: 2.1, P: 3.0, w: 20, z: .8, L: 0, n: 2, t: .2 }, ln: { b: 5.2, p: 2.6, r: 1.1, y: .3, B: 3.0, P: .9, w: 13, z: .86, L: 0, n: 1, t: .35 } };
/* a push that leads to exactly this height: height of the swing for a push of 1 */
const top = (w, z) => { const s = Math.sqrt(1 - z * z); return Math.exp(-z / s * Math.atan2(s, z)) / w; };
/* the body of one gun. w: the gun of range.js · R: its profile from recoil.js or null (workshop) · hm: its weight from handling.js */
export function bodyOf(w, R, hm) {
  const k = R ? R.k : w.s.launcher ? 'ln' : w.s.rev ? 'rv' : w.cls === 'hg' && (w.modes || []).includes('auto') ? 'mp' : BODY[w.cls] ? w.cls : 'ar', T = BODY[k], K = KIND[k], S = sign(w.id), rpm = w.rpm || K.m[1], ref = K.climb ? K.climb * 60 / rpm * Math.pow(rpm / K.m[1], .25) : K.one;
  /* its own strength: from its path in recoil.js (round, rate, parts fitted) and what it is known for. A fast gun pushes less with each shot */
  const E = cl(Math.sqrt(R ? R.up / ref : 1) * (R ? R.imp : 1 + .08 * S[1]) * Math.pow(K.m[1] / rpm, K.climb ? .28 : 0), .55, 1.74), m = hm || MASS[w.cls] || 1, om = T.w * cl(R ? Math.pow(R.rec / K.rec, .4) : 1, .8, 1.2) * cl(Math.pow(m / ({ hg: .3, mp: .3, rv: .5, smg: .7, br: 1.25, mk: 1.25, sn: 1.65, lmg: 2.3, ln: 2.1 }[k] || 1), -.25), .85, 1.18), gap = 60 / rpm;
  /* at the eye the muzzle has to be down again before the next round leaves: the sight must not point past the place that is hit */ const oa = Math.max(om * 1.25, Math.min(80, 3.5 / (T.z * gap)));
  return { id: w.id, k, E, om, oa, z: T.z, gap, b: T.b * .01 * E, p: T.p * D * E, r: T.r * D * E, y: T.y * D * E, B: T.B * .01 * E, P: T.P * D * E, L: T.L * .01 * E, n: T.n, t: T.t / cl(om / T.w, .8, 1.2), g: 1 / top(om, T.z), ga: 1 / top(oa, T.z), S, bias: R ? R.bias : S[2] * .7,
    /* rifles whose whole barrel comes back into the gun, centimetres */ slide: /Barrett M82|Barrett XM109|GM6/.test(w.id) ? 2.6 : 0 };
}
const N = 5; /* back, muzzle up, roll, side; muzzle up at the eye */
export class Kick {
  constructor() { this.x = new Float64Array(N); this.v = new Float64Array(N); this.B = null; this.rest(); }
  rest() { this.x.fill(0); this.v.fill(0); this.l = this.lt = 0; this.i = 0; this.at = 9; this.z = this.zb = this.p = this.r = this.y = this.a = 0; }
  /* another gun, or the same with other parts */
  take(B) { if (this.B && B && this.B.id === B.id) { this.B = B; return; } this.B = B; this.rest(); }
  /* one shot. lean −1…1: to which side the view is being pushed · f: how he stands (crouched less, in the air more) */
  shot(lean = 0, f = 1) { const B = this.B; if (!B) return; if (this.at > B.t + B.gap) this.i = 0; const i = this.i++, q = Math.sin(i * 2.4 + B.S[4] * 3), k = f * (1 + .1 * q) * (1 - .12 * this.lt), v = this.v, s = lean * .7 + B.bias * .3 + .25 * Math.sin(i * 1.7 + B.S[3] * 3);
    v[0] += B.b * k * B.g; v[1] += B.p * k * B.g * (i ? .92 : 1); v[2] -= B.r * s * f * B.g; v[3] -= B.y * s * f * B.g; v[4] += B.P * k * B.ga; this.lt += (1 - this.lt) * (1 - Math.exp(-1 / B.n)); this.at = 0; }
  step(dt) { const B = this.B; if (!B || dt <= 0) return; this.at += dt;
    for (let c = 0; c < N; c++) { const x = this.x[c], v = this.v[c]; if (!x && !v) continue; const o = c === 4 ? B.oa : B.om, a = B.z * o, d = o * Math.sqrt(1 - B.z * B.z), e = Math.exp(-a * dt), C = Math.cos(d * dt), S = Math.sin(d * dt), q = (v + a * x) / d; this.x[c] = e * (x * C + q * S); this.v[c] = e * (v * C - (a * v + o * o * x) / d * S); if (Math.abs(this.x[c]) < 1e-6 && Math.abs(this.v[c]) < 1e-5) this.x[c] = this.v[c] = 0; }
    /* the shoulder: gives while shots follow each other, comes forward again only when they stop */ const w9 = Math.min(.18, B.gap * 1.6), free = Math.max(0, Math.min(dt, this.at - w9)); if (free > 0) this.lt *= Math.exp(-free / B.t); if (this.lt < 1e-4) this.lt = 0; this.l += (this.lt - this.l) * (1 - Math.exp(-dt / .06)); if (!this.lt && this.l < 1e-4) this.l = 0; }
  /* where the gun is now. e: how far the sight is up, 0…1 · cap: the most it may come toward the eye then, metres. → z back, p up, r roll, y side from the hip; a up at the eye, zb back at the eye */
  read(cap = 9) { const B = this.B, X = this.x; if (!B) return this; this.z = X[0] + B.L * this.l; this.p = X[1] + .35 * D * this.l * (B.L ? 1 : 0); this.r = X[2]; this.y = X[3]; this.a = X[4]; const q = (X[0] / B.b) * B.B + B.L * .55 * this.l; /* softly held off the eye, never against a stop */ this.zb = q > 0 ? cap * (1 - Math.exp(-q / cap)) : q; return this; }
  /* the barrel of a gun that recoils inside its own frame: centimetres back */
  get barrel() { const B = this.B, t = this.at; return !B || !B.slide || t > .3 ? 0 : B.slide * (t < .035 ? Math.sin(t / .035 * Math.PI / 2) : (1 - (t - .035) / .265) ** 2); }
}
