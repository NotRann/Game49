/* balance.js — damage of every weapon in ARENA FPS and the firing range, in steps by distance, for 150 health. REALISM is not touched.
   How it works: every kind of weapon has a time it should need to kill at four distances (GOAL). For each single gun this time is moved a little: up when it is easy to use (big magazine, small spread, little climb, quick to the eye, long reach, quick reload), down when it is hard to use or when the catalogue gives it more punch.
   Then the gun's own real rhythm (bursts with their pause, bolts, pumps, triggers that need the finger again) says how many hits fit into that time, and the damage follows from the hits. So a slow gun hits harder and a fast one softer, and both take about as long.
   The distances of the steps come from the reach of the gun in the catalogue, so they differ from gun to gun. */
import { handling, CLASS, HP, HPK, hpk } from './gunplay.js'; import { MECH } from './fiction.js'; import { SEMISN, boltOf, LIMB, HANDMK } from './bolt.js';
const cl = (v, a, b) => Math.max(a, Math.min(b, v)), ln = Math.log, S = (s) => new Set(s.split('|'));
/* worked by hand, as their models are */

const PUMP = S('Coupler 12|M10 Breacher|Mossberg 590M|Mossberg 500|Remington 870|Mossberg 590|Ithaca 37|Remington 870 MCS|VLK Rogue|Kel-Tec KSG|KS-23M|Serbu Super-Shorty|Ithaca Stakeout|Remington 870 DM|.410 Ironhide|SSG-410|Winchester M1897|Winchester M12'), TWIN = S('Warlord|DP-12|Echo 12'), BREAK = S('Citori 725 (MWII)|Citori 725 (MW19)|Stevens DB|Beretta DT11'), AUTOSG = S('USAS-12|Riveter|MX Guardian|AA-12|Akita Akimbo');
/* two bullets for one pull: the table is worked out for the pull, each bullet does half of it */ export const PAIR = S('AF2011-A1');
/* how a shotgun is worked: hand, semi or auto */ export const shellKind = (w) => (AUTOSG.has(w[0]) ? 'auto' : PUMP.has(w[0]) || TWIN.has(w[0]) || BREAK.has(w[0]) ? 'hand' : 'semi');
/* seconds from the first to the last hit: near, middle, far, beyond */
/* v3.53: everything about 8 % quicker than at 3.49; v3.77: again about an eighth quicker, for whoever wants kills to come sooner */ const QK = .84;
export const GOAL = Object.fromEntries(Object.entries({ smg: [.33, .46, .68, .9], ar: [.42, .47, .58, .72], br: [.38, .41, .47, .56], lmg: [.41, .44, .49, .58], mk: [.33, .33, .36, .48], tb: [.4, .42, .46, .6], hg: [.52, .66, .92, 1.2], au: [.44, .6, .9, 1.2], mg: [.48, .6, .82, 1.08] }).map(([k, L]) => [k, L.map((v) => v * QK)]));
/* what is ordinary for a class: damage, rounds a minute, magazine, reload, reach */
const MEAN = { smg: [26, 830, 32, 1.95, 16], ar: [30, 720, 31, 2.3, 32], br: [40, 560, 21, 2.6, 40], lmg: [31.5, 690, 90, 3.6, 41], mk: [54, 350, 15, 2.3, 48], hg: [30, 360, 12, 1.7, 15] };
/* the rhythm of a gun: { t(k): when hit k (0 = first) lands if nothing misses, si: shortest time between two pulls of the trigger } */
export function rhythm(w) {
  const [n, , c, sub, , rpm, mag] = w, iv = 60 / Math.max(20, rpm), semi = (si) => ({ si, t: (k) => k * si }), hand = (() => { const d = cl(iv * .8, .38, 1.15) + .03; return { si: 0, t: (k) => k * d, man: 1 }; })(), burst = (b, m, p) => ({ si: 0, b, t: (k) => Math.floor(k / b) * ((b - 1) * m + p) + (k % b) * m });
  /* PCM's own that do not fire the way their kind does */ if (n === 'Static M3') return burst(3, 60 / Math.max(500, rpm), .22); if (n === 'Estuary R4') return semi(.18); if (c === 'sn') return SEMISN.has(n) ? semi(sub === 'am' ? 1 : .68) : hand; if (c === 'mk') return HANDMK.has(n) ? hand : sub === 'tb' ? burst(3, 60 / Math.max(500, rpm), .22) : semi(cl(iv, .16, .22));
  if (c === 'sg') return TWIN.has(n) ? { si: .26, t: (k) => Math.floor(k / 2) * (.26 + cl(120 / rpm - .25, .4, .75)) + (k % 2) * .26 } : PUMP.has(n) ? hand : BREAK.has(n) ? semi(.24) : AUTOSG.has(n) ? { si: 0, t: (k) => k * iv } : semi(cl(iv * .7, .26, .34));
  if (c === 'hg') return sub === 'au' ? { si: .16, t: (k) => k * iv } : semi(mag <= 1 ? .2 : sub === 'mg' ? cl(iv, .19, .33) : .18); if (sub === 'bu') return burst(3, 60 / Math.max(500, rpm), .22); if (sub === 'hb') return burst(2, 60 / 1800, .22);
  return { si: 0, t: (k) => k * iv };
}
const r1 = (x) => Math.round(x * 10) / 10, r5 = (x) => Math.round(x * 2) / 2;
/* steps: [up to metres, damage, factor above the waist]; the last one has no end. head: factor for the head */
export function balance(w) {
  const [n, , c, sub, d, rpm, mag, reach, rl] = w, R = reach * (/* guns that already kill in one or two get reach instead of speed */ ['sg', 'sn', 'mk'].includes(c) ? 1.28 : 1.08), Y = rhythm(w), fix = (L) => L.map((q) => [q[0], Math.ceil(q[1] * HPK * 10 - 1e-9) / 10, q[2]]), out = (steps, head, x) => ({ steps, head, si: Y.si, rng: steps[0][0], every: Y.t(1), man: !!Y.man, ...x });
  /* close combat. Heavy: one hit, but slow. Two weapons: quick, short reach. A knife is the middle */ if (c === 'me') { const [far, dm] = { hv: [2.9, 200], du: [2.4, 100], sh: [2.2, 100], sp: [2.5, 135] }[sub] || [2.6, 110]; return out([[far, hpk(dm), 1], [1e9, hpk(dm), 1]], 1.6); } if (c === 'ln') return out([[1e9, HP, 1]], 1);
  /* one shot above the waist inside the reach of the gun, two further away. Anti-materiel: anywhere, then above the waist */
  /* worked by hand: the same, further for the heavy ones, less in the legs, and above the waist it still counts for a little at any distance */
  { const B = boltOf(w); if (B) { const D = r1(cl(d * 1.4, 130, 185)), k = r5(R * .74 * B.reach); return out(fix([[k, D, 1.55], [r5(k * 1.5), D, 1.2], [1e9, 110, 1.2]]), 2, { limb: LIMB }); } }
  if (c === 'sn') { const D = r1(cl(d * 1.4, 130, 185)), k = r5(R * .46); return sub === 'am' ? out(fix([[r5(R * .46), r1(cl(d * 1.9, 202, 260)), 1], [r5(R * .8), 139, 1.45], [1e9, 125, 1]]), 2) : out(fix([[k, D, 1.55], [r5(k * 1.5), D, 1.2], [1e9, 110, 1]]), 2); }
  if (c === 'mk' && (rpm < 120 || mag <= 1)) return out(fix([[r5(cl(R * .8, 24, 46)), r1(cl(d * 1.3, 132, 150)), 1.55], [r5(cl(R * 1.4, 44, 80)), 118, 1], [1e9, 101, 1]]), 2);
  /* marksman rifles worked by hand: one shot above the waist close up. Further away it falls off sooner and deeper than with a sniper rifle, which does that over the whole arena */ if (c === 'mk' && Y.man) return out(fix([[r5(cl(R * .36, 9, 24)), r1(cl(d * 2.4, 131, 145)), 1.55], [r5(cl(R * .72, 18, 48)), 112, 1], [r5(R * 1.15), 101, 1], [1e9, 70, 1]]), 2);
  if (c === 'hg' && mag <= 1) return out(fix([[r5(cl(R * .7, 8, 18)), r1(cl(d * 1.6, 132, 155)), 1.55], [r5(cl(R * 1.3, 16, 30)), 105, 1], [1e9, 70, 1]]), 2);
  if (c === 'sg') { /* a pellet, eight in a shell. Pump: six of the eight kill. Two barrels: the same, the second shot is quick, the pattern dies early. Self-loading: seven or eight close up, else two shells. Automatic: always two. The first step reaches about a third further than it did at 200 health */
    const slow = rpm <= 75, k = cl(R * .86, 6, 11.5) * (slow ? 1.18 : 1), D = PUMP.has(n) ? (slow ? 33.5 : cl(d / 5, 25.5, 29.5)) : BREAK.has(n) || TWIN.has(n) ? 26.5 : AUTOSG.has(n) ? 17.5 : cl(d / 6.6, 19.5, 22); return out([[r5(k), r1(D), 1], [r5(k * 1.7), r1(D * .66), 1], [r5(k * 2.9), r1(D * .42), 1], [1e9, r1(D * .2), 1]], 1.25); }
  const kind = c === 'mk' ? (sub === 'tb' ? 'tb' : 'mk') : c === 'hg' ? (sub === 'au' ? 'au' : sub === 'mg' ? 'mg' : 'hg') : c, G = GOAL[kind], M = MEAN[c], K = CLASS[c], H = handling(w, {}, {});
  /* how easy it is, how hard it hits */
  const easy = .45 * ln(mag / M[2]) - .55 * ln(H.base / K.base) - .45 * ln(H.inc / K.inc) - .55 * ln(H.t / K.t) - .3 * ln(rl / M[3]) + .5 * ln(reach / M[4]), punch = ln(d * rpm / (M[0] * M[1])), q = ((MECH[c + '|' + n] || {}).tf || 1) * (1 + .12 * Math.tanh(easy)) * (1 - .1 * Math.tanh(punch * 1.4)), u = cl((d / M[0] - .8) / .5, 0, 1);
  const D = [cl(R * .62, 6, 34), cl(R * 1.05, 11, 58), cl(R * 1.6, 17, 85), 1e9], low = c === 'mk' ? 2 : 3; let last = low, was = low, top = 999; const steps = D.map((to, i) => { /* hits are whole numbers: a gun that ends up a little too quick for its step gets a shorter one, a slow one a longer */ const pick = (from, g, pen) => { let k = from, b = 9; for (let h = from; h <= 14; h++) { const t9 = Y.t(h - 1), e = Math.abs(t9 - g * q) * (pen ? (t9 < g * .86 ? 3 : t9 > g * 1.16 ? 2 : 1) : 1); if (e < b - 1e-9) { b = e; k = h; } } return k; }; /* never more hits than at v3.49 */ was = pick(was, G[i] / QK, 0); let k = Math.max(last, Math.min(was, pick(last, G[i], 1))); last = k; const lo = HP / k, hi = HP / (k - 1); let v = Math.ceil((lo + (hi - lo) * (.03 + .5 * u)) * 10) / 10; if (v >= top) v = Math.max(lo, top - .1); top = v; const up = kind === 'mk' ? 1.2 : 1; /* marksman rifles: the count holds for hits above the waist, lower down it takes one more */ return [to > 1e8 ? to : r5(to * cl(Y.t(was - 1) / (G[i] / QK * q), .82, 1.2)), Math.ceil(v / up * 10) / 10, up]; });
  /* steps that need the same number of hits are one step */
  const S9 = steps.filter((s, i) => i === steps.length - 1 || Math.ceil(HP / (s[1] * s[2]) - 1e-9) !== Math.ceil(HP / (steps[i + 1][1] * s[2]) - 1e-9)); if (PAIR.has(n)) S9.forEach((s) => { s[1] = Math.ceil(s[1] * 5) / 10; }); return out(S9, c === 'mk' && kind === 'mk' ? 2.25 : 1.6, { rng: steps[1][0], q });
}
/* what a hit does at a distance: [damage, factor above the waist] */
export const at = (G, D) => { for (const s of G.steps) if (D <= s[0]) return s; return G.steps[G.steps.length - 1]; };
/* seconds and hits to kill at a distance, trunk only (or the head), nothing missed. Shotguns: share of the pellets that hit */
export function ttk(w, D, o = {}) { const G = o.G || balance(w), s = at(G, D), v = s[1] * (o.head ? G.head : o.legs ? G.limb || 1 : s[2]) * (w[2] === 'sg' ? Math.max(1, Math.round(8 * (o.share || 1))) : PAIR.has(w[0]) ? 2 : 1), k = Math.ceil(HP / v - 1e-9); return { hits: k, t: rhythm(w).t(k - 1), dmg: v }; }
