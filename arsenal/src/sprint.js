/* sprint.js — how a weapon is carried while running flat out (tactical sprint). One table of carriages and one layer of movement on top of the normal pose; range.js draws gun, hands and arms as always.
   one: the firing hand alone holds the gun and the other arm swings. Otherwise both hands stay where they grip.
   p, r: where the gun is, metres in front of the eye and radians (r[0] up: muzzle up, r[1] up: muzzle to the left, r[2]: rolled). m: weight, 1 = a rifle of four kilograms. amp: how far the arm carries it with every stride [sideways, up, fore and aft], rot: the same for turning [nod, yaw, roll]. lag: how late the muzzle follows the hand.
   arm: the free hand [sideways from the middle, height, distance, swing fore and aft, lift in front] */
import { ortho } from './hands.js';
const ARM = [-.2, -.29, -.33, .15, .15];
export const CARRY = {
  ar: { one: 1, p: [.125, -.15, -.33], r: [1.02, .3, .2], m: 1, amp: [.012, .016, .026], rot: [.1, .05, .07], lag: .6, arm: ARM },
  br: { one: 1, p: [.13, -.175, -.33], r: [.84, .36, .24], m: 1.35, amp: [.015, .021, .024], rot: [.14, .06, .1], lag: .85, arm: [-.2, -.3, -.32, .13, .13] },
  smg: { one: 1, p: [.105, -.155, -.3], r: [-.13, .46, .28], m: .7, amp: [.014, .013, .04], rot: [.08, .1, .06], lag: .35, arm: [-.19, -.28, -.33, .16, .17] },
  smgL: { one: 1, p: [.12, -.165, -.32], r: [-.27, .4, .22], m: .95, amp: [.013, .017, .032], rot: [.11, .08, .08], lag: .55, arm: ARM },
  sg: { one: 0, p: [.03, -.2, -.34], r: [.34, .82, .42], m: 1.35, amp: [.03, .02, .012], rot: [.05, .06, .11], lag: .5 },
  sn: { one: 0, p: [.05, -.185, -.37], r: [-.3, .62, .26], m: 1.8, amp: [.022, .024, .012], rot: [.06, .04, .08], lag: .8 },
  mk: { one: 0, p: [.045, -.18, -.36], r: [-.08, .74, .34], m: 1.2, amp: [.022, .018, .014], rot: [.05, .05, .08], lag: .6 },
  lmg: { one: 0, p: [.08, -.185, -.35], r: [-.17, .4, .16], m: 2.2, amp: [.02, .03, .01], rot: [.07, .03, .1], lag: 1 },
  hg: { one: 1, p: [.11, -.15, -.37], r: [.22, .16, .12], m: .3, amp: [.016, .02, .06], rot: [.14, .06, .05], lag: .15, arm: [-.18, -.27, -.35, .17, .18] },
  rv: { one: 1, p: [.115, -.165, -.36], r: [.06, .2, .16], m: .55, amp: [.015, .022, .05], rot: [.2, .06, .06], lag: .35, arm: [-.18, -.28, -.35, .16, .17] },
  ln: { one: 0, p: [.15, -.2, -.33], r: [.12, .2, .1], m: 2.4, amp: [.016, .032, .008], rot: [.06, .025, .08], lag: 1 },
  /* with the sight unit beside the tube: lower and farther out, so that the way ahead stays free */ lnB: { one: 0, p: [.19, -.27, -.34], r: [.08, .16, .12], m: 2.6, amp: [.014, .032, .008], rot: [.05, .02, .08], lag: 1 },
  /* hand weapons: light in one hand, long in one hand, in both, a pair, a shield */
  me: { one: 1, p: [.12, -.19, -.35], r: [-.14, .1, -.04], m: .3, amp: [.02, .024, .07], rot: [.18, .08, .06], lag: .1, arm: [-.18, -.27, -.35, .17, .18] }, meL: { one: 1, p: [.14, -.21, -.33], r: [-.32, -.06, -.12], m: .7, amp: [.018, .024, .05], rot: [.16, .07, .09], lag: .45, arm: ARM }, me2: { one: 0, p: [.05, -.2, -.36], r: [-.1, .5, .3], m: 1.3, amp: [.026, .022, .02], rot: [.07, .06, .1], lag: .6 }, meP: { one: 0, p: [.02, -.18, -.38], r: [0, 0, 0], m: .5, amp: [.012, .02, .03], rot: [.08, .02, .1], lag: .2 }, meS: { one: 0, p: [.06, -.17, -.36], r: [0, 0, .05], m: 1.4, amp: [.014, .024, .014], rot: [.05, .04, .06], lag: .5 } };
const RV = /Model 500|Python|RSh-12|Mateba|1858|Judge|Redhawk|Thunder|TP-82/;
/* w: weapon as range.js holds it, len: its length in cm */
export function carryOf(w, len) {
  if (w.kind === 'melee') { const h = w.me[3]; return CARRY['df'.includes(h) ? 'meP' : h === 's' ? 'meS' : '2pg'.includes(h) ? 'me2' : 'clt'.includes(h) ? 'meL' : 'me']; }
  const c = w.cls; if (c === 'hg') return CARRY[RV.test(w.id) ? 'rv' : 'hg']; if (c === 'ln' && w.s.rh && w.s.rh[2]) return CARRY.lnB; if (c === 'smg') return CARRY[len > 66 ? 'smgL' : 'smg']; return CARRY[c] || CARRY.ar; }
/* the running itself. k: how far the pose is taken up, h: how far the free hand has left the gun, ph: where in the stride */
export class Runner {
  constructor() { this.k = this.h = this.ph = this.a = 0; this.c = null; }
  /* on: running flat out with idle hands. sp: metres a second, air: off the ground */
  step(dt, on, c, sp, air) { if (on) this.c = c; this.k += ((on ? 1 : 0) - this.k) * (1 - Math.exp(-dt * (on ? 8 : 13))); if (!on && this.k < .002) this.k = 0; const one = on && c.one; /* off the gun once it is on its way up; back at once */ const t = one && this.k > .22 ? 1 : 0, v = t ? 4.6 : 11; this.h = Math.max(0, Math.min(1, this.h + Math.sign(t - this.h) * Math.min(Math.abs(t - this.h), v * dt))); this.a += ((air ? .25 : Math.min(1.1, sp / 8.6)) - this.a) * (1 - Math.exp(-dt * 6)); if (!air) this.ph = (this.ph + dt * (3.4 + sp * .78)) % (Math.PI * 2); }
  /* adds the stride to the pose A. br: 1, or less when movement is reduced */
  pose(A, br) { const c = this.c, k = this.k * this.a * br; if (!c || k < .002) return; const s = Math.sin(this.ph), l = Math.sin(this.ph - c.lag), b = Math.cos(this.ph * 2 - .3), bl = Math.cos(this.ph * 2 - .3 - c.lag); A.px += c.amp[0] * s * k; A.py += c.amp[1] * b * k * .8; A.pz -= c.amp[2] * s * k; A.rx += (c.rot[0] * l + c.rot[0] * .35 * bl) * k; A.ry += c.rot[1] * l * k; A.rz += c.rot[2] * (c.one ? l : s) * k; }
  /* the free hand in the eye's axes: place and turn. aspect: on an upright phone it stays inside the picture */
  hand(aspect, br) { const c = this.c, [x, y, z, sw, up] = c.arm || ARM /* a gun that takes both hands was drawn while the free hand was still on its way */, s = -Math.sin(this.ph) * this.a * (.35 + .65 * br), f = Math.max(0, s), e = this.h * this.h * (3 - 2 * this.h), arc = Math.sin(Math.PI * e), nx = x * Math.max(.62, Math.min(1, aspect * .75)); return { k: e, p: [nx + .055 * f - .02 * Math.min(0, s) - .05 * arc, y + up * f - .1 * Math.max(0, -s) - .03 * arc, z - sw * s], q: ortho([.12 + .2 * f, .3 + .45 * f, -.9], [.95, -.2, .12]) }; }
}
