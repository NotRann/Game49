/* net_wire.js — what the two ends of an online match agree on: the size of a step, how keys become one number, which fields of a body are its movement, how a shot is worked out. No page, no server, no graphics.
   The words that travel are JSON. They are small, one packet thirty times a second each way, and can be read by a person who looks for a mistake. */
import { MECH } from './fiction.js'; import { tune, arcWith } from './parts.js'; import { handling, cone, pattern, shotHeat } from './gunplay.js'; import { aimOf } from './aim.js'; import { ROUNDS } from './gear.js'; import { kitShot, sigShot, echoOf } from './kitfire.js'; import { arcade } from './sim.js';
export const VER = 1, F = 1 / 120, /* packets a second */ HZ = 30, STEP = 4;
/* what is asked of a step: one bit each. HOLD: his own device kept him still in it (countdown, end, dead), so the server does too */
export const K = { jump: 1, crouch: 2, slide: 4, prone: 8, tac: 16, busy: 32, ads: 64, auto: 128, hold: 256, use: 512, load: 1024, dark: 2048 };
export const pack = (i) => (i.jump ? 1 : 0) | (i.crouch ? 2 : 0) | (i.slide ? 4 : 0) | (i.prone ? 8 : 0) | (i.tac ? 16 : 0) | (i.busy ? 32 : 0) | (i.ads ? 64 : 0) | (i.auto ? 128 : 0) | (i.hold ? 256 : 0) | (i.use ? 512 : 0) | (i.load ? 1024 : 0) | (i.dark ? 2048 : 0);
export const unpack = (b, mx, mz, climb, aw) => ({ mx, mz, climb, aw, jump: !!(b & 1), crouch: !!(b & 2), slide: !!(b & 4), prone: !!(b & 8), tac: !!(b & 16), busy: !!(b & 32), ads: !!(b & 64), auto: !!(b & 128) });
export const q2 = (v) => Math.round(v * 100) / 100, q3 = (v) => Math.round(v * 1000) / 1000, q4 = (v) => Math.round(v * 1e4) / 1e4;
/* everything about a body that decides where it goes next */
export const MOVE = ['x', 'y', 'z', 'vx', 'vy', 'vz', 'on', 'cr', 'slide', 'scd', 'air', 'buf', 'land', 'sup', 'su', 'sy', 'supR', 'stk', 'prone', 'pr', 'pHold', 'pHeld', 'dive', 'dvF', 'dvS', 'dvCd', 'wasC', 'wasP', 'wasT', 'noJ', 'slT', 'slN', 'slF', 'rec', 'en', 'enX', 'enW', 'tac', 'tk', 'rn9', 'duck', 'trc', 'trl', 'trk', 'anch', 'stun', 'boost', 'chill', 'lgT', 'bsh', 'tr', 'lg'];
export const stateOf = (b) => { const o = {}; for (const k of MOVE) { const v = b[k]; if (v === undefined) continue; o[k] = v && typeof v === 'object' ? { ...v, pane: null } : typeof v === 'number' ? Math.round(v * 1e5) / 1e5 : v; } return o; };
export const putState = (b, s) => { for (const k of MOVE) { const v = s[k]; if (v === undefined) { if (k === 'tr' || k === 'lg') b[k] = null; else delete b[k]; } else b[k] = v && typeof v === 'object' ? { ...v } : v; } };
/* the same row of chances on both ends: shot number n of a player */
export const chance = (seed) => { let a = (seed >>> 0) + 0x9e3779b9 | 0; return () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const seedOf = (match, seat, n) => Math.imul(match ^ seat * 7919, 2654435761) + n * 40503 | 0;
/* one gun with its parts, as the server needs it: how it spreads, what it does, how fast it may fire. The same functions as play.js uses for the hands */
export function armsOf(W, id, att) {
  const w = W(id), a = att || {}, T = tune(w, a), H = handling(w, a), kit = T.kit, mc = kit && kit.mc, base = arcade(w); H.A = aimOf(w, H.t, T); H.adsUp *= .5;
  const mq = mc ? { heat: mc.heat, chg: mc.chg, quiet: !mc.heat && !mc.chg, kit: mc } : MECH[id] || null, arc = { ...arcWith(base, w, T) }, me = w[2] === 'me'; if ((MECH[id] || {}).quiet9) arc.hear = (arc.hear || 24) * .5;
  return { id, w, att: a, T, H, arc, mq, me, /* shortest time between two shots, with some room for the clock of a phone */ gap: me ? Math.max(.16, (base.biv || .4) * .5) : Math.min(60 / Math.max(20, (base.rpm || 100) * 1.1 * Math.max(1, T.k('cyc'))), (base.si || 9) / Math.max(1, T.k('cyc'))) * .93, /* a full reload takes at least this long */ rl: Math.max(.25, (base.rl || 1.5) * T.k('rl') * .36) };
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (d) => { const l = Math.hypot(d[0], d[1], d[2]) || 1; return [d[0] / l, d[1] / l, d[2] / l]; };
/* one pull of the trigger. a: who; q: { id, o, d, e (how far the sight is up), melee, alt (second shape of the gun), left (rounds in the gun before it), mp (muzzle) }; x: { H, mq, t (his own clock), rnd, put(arc), spend(n), top(n), L (what goes off later) }.
   The player's own device and the server run exactly this. On his device nobody is hurt by it: there it only draws */
export function volley(M, a, q, x) {
  const id = q.id, G = M.arcFor(a, id), Q = q.melee ? null : x.mq, hy = Q && Q.hyb, on = !!(hy && q.alt), H = x.H, e = q.melee ? 1 : q.e, rnd = x.rnd, wob = q.melee ? 0 : cone(a, H, e, x.t), pt = q.melee ? 0 : G.pel === 2 ? (G.am && G.am.apart || .0035) : pattern(H, e), ca = rnd() * 6.283, cr = Math.sqrt(rnd()) * wob, f = norm(q.d), rt = norm(cross(f, [0, 1, 0])), up = cross(rt, f), D = [];
  a.muz = null; if (q.mp && (G.splash || G.rkt)) a.muz = M.w.sees(q.o, q.mp) ? q.mp : q.o; if (!q.melee) { shotHeat(a, H, e, x.t); if (M.heard) M.heard(a, G.hear || 24); }
  const N = on && hy.pel || G.pel, p9 = on && hy.pat || pt; for (let i = 0; i < N; i++) { const t = rnd() * 6.283, r = N > 1 ? Math.sqrt((i + rnd()) / N) * p9 : 0, u = Math.cos(ca) * cr + Math.cos(t) * r, v = Math.sin(ca) * cr + Math.sin(t) * r; D.push(norm([0, 1, 2].map((j) => f[j] + rt[j] * u + up[j] * v))); }
  if (on) { x.put({ ...G, steps: hy.steps, dmg: hy.steps[0][1] }); x.spend(hy.use - 1); } const mc = Q && Q.kit; if (mc && mc.twin && q.left > 1) { x.spend(1); const s = Math.sin(mc.twin[1]), c = Math.cos(mc.twin[1]); for (const d of D.slice()) D.push(d.map((v, j) => v * c + up[j] * s)); }
  if (on && hy.fly) { x.put(G); if (M.fly) M.fly(a, hy.fly, id, q.mp && M.w.sees(q.o, q.mp) ? q.mp : q.o, D[0], { k: 'g40' }); return { R: [], wob, fly: 1 }; }
  const R = mc && mc.s && !(mc.split || mc.rico || mc.pull || mc.wild) ? sigShot(M, a, q.o, D, id, mc, { left: q.left, top: x.top, L: x.L }) : mc && (mc.split || mc.rico || mc.pull || mc.wild) ? kitShot(M, a, q.o, D, id, mc) : M.shot(a, q.o, D, id, q.melee); if (mc && mc.echo) x.L.push(echoOf(M, a, q.o, D, id, mc)); if (on) x.put(G);
  const Z = Q && Q.zap; if (Z) for (const r of R) { const b = r.who >= 0 && M.P[r.who]; if (!b || b === a || b.dead > 0 || !M.foe(a, b)) continue; b.zp = (b.zp || []).filter((t) => t > M.t - Z[1]); b.zp.push(M.t); if (b.zp.length >= Z[0] && !(b.emp > 0)) { b.zp = []; b.emp = Z[2]; M.say('daze', { i: b.i, a: a.i, g: 'emp', s: Z[2], from: q.o }); } } return { R, wob };
}
/* whose number is what in the words of a match. The device of a player calls him 0 and his side 0 */
const NOT = new Set(['brk', 'crack', 'door', 'cave', 'held', 'locked', 'lamp', 'spark', 'fuse', 'calam', 'zone', 'plant']);
export const eachWho = (e, f) => { if (!NOT.has(e.k)) for (const k of ['i', 'to']) if (typeof e[k] === 'number' && !(k === 'to' && e.k !== 'lunge')) e[k] = f(e[k]); for (const k of ['a', 'by']) if (typeof e[k] === 'number') e[k] = f(e[k]); if (e.k === 'hacked' && typeof e.was === 'number') e.was = f(e.was); if (Array.isArray(e.as)) e.as = e.as.map(f); const r = Array.isArray(e.r) ? e.r : e.r && typeof e.r === 'object' ? [e.r] : null; if (r) for (const q of r) if (q && typeof q.who === 'number') q.who = f(q.who); return e; };
export const roundsOf = ROUNDS;
