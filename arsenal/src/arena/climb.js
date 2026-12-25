/* climb.js — over and onto things: vaults, high vaults, stepping up, pulling up to a ledge. Used by the one movement controller (move in sim.js) for the player and for computer players alike.
   Nothing here is only a picture: the obstacle is measured on the solid boxes of the map, the way and the landing are tested for room, and the body then follows that way.
   A place may be climbed onto when people get there anyway (it is part of the net of ways the map has), or when it is a single low piece of cover standing on such ground. So boundary walls, stacked crates and closed roofs stay out of reach. */
const hyp = Math.hypot, cl = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (t) => t * t * (3 - 2 * t), seg = (u, a, b) => sm(cl((u - a) / (b - a), 0, 1));
export const CLIMB = { low: 1.02, mid: 1.4, high: 1.9, max: 2.3, thin: 1, reach: .62, lead: .1, drop: 2.6, cool: .22, crate: 1.8 };
/* share of the time after which the body is up and goes over. The hand is there first, then the body rises */
export const RISE = { step: .4, low: .36, slide: .34, mid: .47, up: .5, high: .56, ledge: .6 };
/* n: name, T: seconds [standing, running, tactical sprint], keep: share of the speed left at the end, hands: 0 none, 1 the left one, 2 both (the gun goes down) */
export const WAYS = {
  step: { n: 'ก้าวขึ้น', T: [.42, .34, .32], keep: .82, hands: 0 }, low: { n: 'ข้ามเตี้ย', T: [.52, .44, .38], keep: .93, hands: 1 }, mid: { n: 'ข้าม', T: [.8, .68, .6], keep: .76, hands: 1 }, high: { n: 'ปีนข้าม', T: [1.2, 1.1, 1.05], keep: .34, hands: 2 },
  up: { n: 'ปีนขึ้น', T: [.8, .7, .64], keep: .5, hands: 1 }, ledge: { n: 'โหนขึ้น', T: [1.14, 1.06, 1.02], keep: .14, hands: 2 }, slide: { n: 'สไลด์ข้าม', T: [.5, .46, .42], keep: .9, hands: 1 } };
/* ground that is part of the map's net of ways */
const known = (w, x, y, z, r, dy) => { const N = w.nav; if (!N) return true; const a = N.close(x, y, z); if (a < 0) return false; const n = N.N[a]; return hyp(n.x - x, n.z - z) < r && Math.abs(n.y - y) < dy; };
const under = (w, x, y, z) => { let r = null; w.near(x - .05, x + .05, z - .05, z + .05, (b) => { if (b.r < 0 && x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1 && Math.abs(b.y1 - y) < .06) r = b; }); return r; };
/* what lies ahead of a body that wants to go to (dx, dz). Returns a way or null. T: the rules of movement */
export function look(w, b, dx, dz, T) {
  const sp = hyp(b.vx, b.vz), far = T.r + CLIMB.reach + Math.min(.55, sp * CLIMB.lead), y0 = b.y; let u1 = -1, top = 0;
  /* the edge: the first place ahead that is too high for a step */ for (let u = T.r * .7; u <= far; u += .07) { const g = w.ground(b.x + dx * u, b.z + dz * u, y0 + CLIMB.max + .04, .06); if (g > y0 + T.step + .02) { u1 = u; top = g; break; } } if (u1 < 0) return null; const rel = top - y0; if (rel > CLIMB.max) return null;
  /* straight on, not along it; no slopes */ const h = w.ray([b.x - dx * .1, top - .08, b.z - dz * .1], [dx, 0, dz], u1 + .5); if (h) { if (Math.abs(h[2]) > .3) return null; const dot = -(h[1] * dx + h[3] * dz); if (dot < .5) return null; if (dot < .995) { const k = .62; dx = dx * (1 - k) - h[1] * k; dz = dz * (1 - k) - h[3] * k; const l = hyp(dx, dz); dx /= l; dz /= l; } }
  /* it goes on rising behind the edge: that is a wall with a foot, or stairs */ let u2 = -1; for (let u = u1 + .06; u <= u1 + CLIMB.thin + .12; u += .07) { const g = w.ground(b.x + dx * u, b.z + dz * u, top + .5, .06); if (g > top + .12) return null; if (g < top - .35) { u2 = u; break; } }
  const X = (u) => b.x + dx * u, Z = (u) => b.z + dz * u, room = (u, y, hh, r = .27) => w.free(X(u), Z(u), y + .04, r, hh); if (!room(0, y0 + Math.min(rel, 1.2), 1.1, .2)) return null; /* room over the head while rising */ if (rel > 1.2 && !w.free(b.x, b.z, top - .5, .2, 1.1)) return null;
  let r = null;
  if (u2 > 0 && u2 - u1 <= CLIMB.thin && rel <= CLIMB.high) { /* over it */ const u3 = u2 + T.r + .12, g = w.ground(X(u3), Z(u3), top, .2); if (g > -50 && y0 - g <= CLIMB.drop && room((u1 + u2) / 2, top, 1.05) && room(u3, Math.max(g, y0 < g ? g : g), T.h, T.r) && room(u3, top - .3, 1.05) && known(w, X(u3), g, Z(u3), 1.7, .6)) r = { k: b.slide > 0 && rel <= CLIMB.mid ? 'slide' : rel <= CLIMB.low ? 'low' : rel <= CLIMB.mid ? 'mid' : 'high', u3, y3: g }; }
  if (!r) { /* onto it */ const u3 = u1 + T.r + .16; if (!room(u3, top, T.h, T.r * .9) || w.ground(X(u3), Z(u3), top + .1, .1) < top - .1) return null; const q = under(w, X(u3), top, Z(u3)); if (q && q.m === 'w') return null; const ok = known(w, X(u3), top, Z(u3), 1.35, .35) || !!q && w.nav && top <= 6.9 && q.h <= CLIMB.crate && rel <= CLIMB.crate && known(w, X(u3), q.y0, Z(u3), 2.2, .4) || !w.nav; if (!ok) return null; r = { k: rel <= .84 ? 'step' : rel <= CLIMB.mid ? 'up' : 'ledge', u3, y3: top }; }
  const D = w.m.size; if (Math.abs(X(r.u3)) > D[0] / 2 - .3 || Math.abs(Z(r.u3)) > D[1] / 2 - .3) return null;
  return { ...r, rel, top, dx, dz, u1, edge: [X(u1), top, Z(u1)], to: [X(r.u3), r.y3, Z(r.u3)] };
}
export function begin(b, r, T) { const sp = hyp(b.vx, b.vz), W = WAYS[r.k], q = b.tac ? 2 : sp > T.walk * .62 ? 1 : 0; b.tr = { ...r, t: 0, T: W.T[q], q, hands: W.hands, from: [b.x, b.y, b.z], v: Math.min(sp, T.walk * T.tac) * W.keep }; if (q && r.k !== 'step') b.tr.v = Math.max(b.tr.v, T.walk * .2); b.slide = 0; b.on = false; b.vy = 0; if (W.hands === 2) b.tac = false; b.trn = (b.trn || 0) + 1; return b.tr; }
/* one step along the way. Feet first rise to the edge while the body stays in front of it, then it goes over. Returns true at the end */
export function follow(b, dt, T) {
  const r = b.tr; r.t += dt; const u = Math.min(1, r.t / r.T), over = !['step', 'up', 'ledge'].includes(r.k), a = RISE[r.k], near = Math.max(0, r.u1 - T.r - .02), q = u < a ? near * sm(u / a) : near + (r.u3 - near) * (over ? 1 - Math.pow(1 - (u - a) / (1 - a), 1.25) : sm((u - a) / (1 - a)) * .55 + (u - a) / (1 - a) * .45);
  const up = r.top + .05, rise = r.from[1] + (up - r.from[1]) * (r.hands === 2 ? .3 * seg(u, a * .22, a * .55) + .7 * seg(u, a * .55, a) : r.hands ? seg(u, a * .26, a) : seg(u, 0, a)), y = over ? (u < a ? rise : q < r.u3 - .24 ? up : /* down only once the body is clear of the wall */ up + (r.y3 - up) * cl((q - (r.u3 - .24)) / .24, 0, 1) ** 1.4) : u < a ? rise : up + (r.y3 - up) * seg(u, .85, 1);
  const x = r.from[0] + r.dx * q, z = r.from[2] + r.dz * q; b.vx = (x - b.x) / dt; b.vz = (z - b.z) / dt; b.x = x; b.z = z; b.y = y; b.vy = 0; const c = over ? pulse(u, .1, a, .72, 1) : r.k === 'step' ? 0 : pulse(u, .2, a, .7, 1); b.cr += cl(c - b.cr, -dt * 7, dt * 7);
  if (u < 1) return false; b.x = r.from[0] + r.dx * r.u3; b.z = r.from[2] + r.dz * r.u3; b.y = r.y3; b.vx = r.dx * r.v; b.vz = r.dz * r.v; b.on = true; b.air = 0; b.trc = CLIMB.cool; b.trk = r.k; b.tr = null; return true;
}
const pulse = (u, a, b, c, d) => (u < b ? seg(u, a, b) : 1 - seg(u, c, d));
