/* lunge.js — close combat of the player: who the blow is meant for, the short step toward him, and the moment in which it can land. Rules only. The blow itself (damage, walls, points) stays Match.shot and Match.butt; this file only says in which direction and when.
   All numbers that can be tuned are here. Metres, seconds, radians. */
export const LUNGE = {
  more: 1.3,       /* how far beyond the reach of the weapon somebody is still worth a step */
  max: 4.2,        /* never further than this, between the middles of the two bodies */
  cone: [.62, .3], /* half the angle in which he has to be: close up, and at the greatest distance */
  up: 1.25,        /* difference in height */
  stop: 1.3,       /* where the step ends: this far from him */
  min: .14,        /* less than this is not worth a step */
  v: 9.4,          /* the fastest it gets (a slide starts at 10.6) */
  out: .1,         /* it runs out for this long after the blow */
  steer: 2.4,      /* how fast its direction follows him, a second */
  chase: .45,      /* what it may add in all when he moves away */
  view: [1.7, .13],/* the view turns toward him: a second, and in all */
  air: .6, low: .7, tired: .7, /* shares: off the ground, crouching, out of breath */
  en: .12,         /* breath of the tactical sprint that a step costs */
  cd: .55, miss: .95, /* until the next step: after a hit, after a miss */
  arc: .52,        /* how far beside him the view may be when the blow lands */
  win: .09         /* how long after its moment the blow can still land */
};
const hyp = Math.hypot, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), cl = (v, a, b) => Math.max(a, Math.min(b, v));
export function lungeFor(M) {
  const mid = (b) => b.y + (b.pr > .5 ? .25 : b.cr > .5 ? .62 : 1.05);
  /* may he be hit from here at all: no wall, no closed door, no pane between, tested to the chest and to the head */ const clear = (o, b) => { const e = M.eyeOf(b); return M.w.sees(o, [b.x, mid(b), b.z]) || M.w.sees(o, [e[0], e[1] - .08, e[2]]); };
  const fit = (a, b) => b && b !== a && !b.dead && M.harms(a, b) && M.foe(a, b) && !(b.prot > 0) && !(b.camo > 0);
  /* the one the blow is meant for: inside the angle, nearest to the line of sight; distance counts a little */
  M.meleeAim = (a, far, ang) => { const o = M.eyeOf(a), R = Math.min(LUNGE.max, far); let best = null; for (const b of M.P) { if (!fit(a, b)) continue; const dx = b.x - a.x, dz = b.z - a.z, d = hyp(dx, dz); if (d > R || Math.abs(b.y - a.y) > LUNGE.up) continue; const off = d < .45 ? 0 : Math.abs(wrap(Math.atan2(dz, dx) - a.yaw)), lim = ang || LUNGE.cone[0] + (LUNGE.cone[1] - LUNGE.cone[0]) * cl((d - 1) / (LUNGE.max - 1), 0, 1); /* his width counts */ if (off - Math.atan2(.3, Math.max(.3, d)) > lim) continue; const s = off + d * .09; if (best && s >= best.s || !clear(o, b)) continue; best = { i: b.i, b, d, off, s }; } return best; };
  /* can one get there on foot: no wall, no hole, no step that is too high */ const way = (a, ux, uz, n) => { let y = a.y; for (let s = .3; s <= n; s += .3) { const x = a.x + ux * s, z = a.z + uz * s, g = M.w.ground(x, z, y + .56, .2); if (g < y - .9 && a.on) return s - .3; if (g > y) y = g; if (!M.w.free(x, z, Math.max(y, a.y) + .08, .3, a.cr > .5 ? 1.1 : 1.7)) return Math.max(0, s - .35); } return n; };
  /* a blow begins. far: reach of the weapon, sec: seconds until it lands. i: the keys. Returns the step or null */
  M.lunge = (a, far, sec, i) => { /* when the blow began: only for how it is seen (hold.js) */ a.swS = M.t; a.swN = (a.swN || 0) + 1; a.lg = null; a.lgN = 0; const T = M.meleeAim(a, far + .34 + LUNGE.more); a.lgA = { far, hit: M.t + sec, i: T ? T.i : -1 }; if (!T || a.tr || a.ctl || a.dive > 0 || a.pr > .5 || a.stun > 0 || M.t < (a.lgT || 0) || i && i.mz < -.3) return null; let need = T.d - LUNGE.stop; if (need < LUNGE.min) return null; const b = T.b, ux = (b.x - a.x) / T.d, uz = (b.z - a.z) / T.d, k = (a.on ? 1 : LUNGE.air) * (a.cr > .4 && !a.slide ? LUNGE.low : 1) * (a.en != null && a.en < LUNGE.en ? LUNGE.tired : 1); need = Math.min(need * k, way(a, ux, uz, need)); if (need < LUNGE.min) return null; if (a.en != null) a.en = Math.max(0, a.en - LUNGE.en); a.tac = false;
    a.lgN = 1; a.lg = { i: T.i, t: 0, sec, need, max: need + LUNGE.chase, went: 0, dir: Math.atan2(uz, ux), v: Math.min(LUNGE.v, need / Math.max(.05, sec)), v0: hyp(a.vx, a.vz), turn: 0 }; M.say('lunge', { i: a.i, to: T.i, d: T.d, n: need }); return a.lg; };
  /* before the body moves: the speed of the step. Collisions, steps and falling stay with move() */
  M.lungeStep = (a, dt, i) => { const q = a.lg; if (!q) return; q.on = !i || i.mz > .3; const b = M.P[q.i]; q.t += dt; if (a.dead || a.tr || a.ctl || a.stun > 0 || !b || b.dead || q.t > q.sec + LUNGE.out) return M.lungeEnd(a); if (q.x != null) { const w = hyp(a.x - q.x, a.z - q.z); q.went += w; if (q.t > .05 && w < q.v * dt * .2) return M.lungeEnd(a); } q.x = a.x; q.z = a.z; const dx = b.x - a.x, dz = b.z - a.z, d = hyp(dx, dz), left = Math.min(d - LUNGE.stop, q.max - q.went); if (left <= .02) return M.lungeEnd(a);
    /* round a corner or out of the angle: it goes no further */ const to = Math.atan2(dz, dx), da = wrap(to - q.dir); if (Math.abs(da) > .7 || !clear(M.eyeOf(a), b)) return M.lungeEnd(a); q.dir = wrap(q.dir + cl(da, -LUNGE.steer * dt, LUNGE.steer * dt)); const ux = Math.cos(q.dir), uz = Math.sin(q.dir), rest = q.sec - q.t; if (!(way(a, ux, uz, .35) > .05)) return M.lungeEnd(a);
    /* quick away, soft at the end */ const v = Math.min(q.v * (rest > 0 ? 1 : Math.max(.25, 1 + rest / LUNGE.out)), left / dt, LUNGE.v) * Math.min(1, .45 + q.t / .05), on = a.vx * ux + a.vz * uz, side = -a.vx * uz + a.vz * ux, keep = Math.exp(-dt * 14), w = Math.max(on, v) / (a.on && !a.slide ? Math.max(.5, 1 - 9 * dt) : 1); if (!a.slide || on < v) { a.vx = ux * w - uz * side * keep; a.vz = uz * w + ux * side * keep; }
    /* the view follows a little, softly, and only while it helps */ const off = wrap(to - a.yaw), room = LUNGE.view[1] - Math.abs(q.turn); if (a.me && Math.abs(off) > .04 && room > 0) { const s = cl(off * Math.min(1, dt * 9), -LUNGE.view[0] * dt, LUNGE.view[0] * dt), z = cl(s, -room, room); a.yaw = wrap(a.yaw + z); q.turn += z; } };
  /* over: who runs goes on running, who stood still stands again after a short step */
  M.lungeEnd = (a) => { const q = a.lg; if (!q) return; a.lg = null; const v = hyp(a.vx, a.vz), top = q.on ? Math.max(6.5, q.v0) : Math.max(2.4, Math.min(6.5, q.v0)); if (v > top && !a.slide) { a.vx *= top / v; a.vz *= top / v; } a.lgT = Math.max(a.lgT || 0, M.t + LUNGE.cd); };
  /* the moment of the blow. The view itself comes first (a head that is really aimed at stays a head); who is missed by a hand's breadth inside reach and arc is hit in the chest. Returns [yaw, pitch] and whether somebody is there */
  M.meleeLine = (a, far) => { const o = M.eyeOf(a), c = Math.cos(a.pitch), d = [Math.cos(a.yaw) * c, Math.sin(a.pitch), Math.sin(a.yaw) * c], w = M.w.ray(o, d, far); let D = w ? w[0] : far; for (const b of M.P) if (!b.dead && M.harms(a, b) && M.hitBody(b, o, d, D)) return { o, yaw: a.yaw, pitch: a.pitch, i: b.i, how: 'view' }; /* a machine he is looking at */ if (M.ents.length && M.entRay(a, o, d, D)) return { o, yaw: a.yaw, pitch: a.pitch, i: -1, how: 'view' }; const T = M.meleeAim(a, far + .32, LUNGE.arc); if (!T) return { o, yaw: a.yaw, pitch: a.pitch, i: -1, how: '' }; const b = T.b; /* body to body the line starts inside him: a little further back then */ if (T.d < .5) { const u = T.d > .05 ? [(b.x - a.x) / T.d, (b.z - a.z) / T.d] : [Math.cos(a.yaw), Math.sin(a.yaw)], q = [o[0] - u[0] * .5, o[1], o[2] - u[1] * .5]; if (M.w.sees(o, q)) { o[0] = q[0]; o[2] = q[2]; } } for (const y of [mid(b), M.eyeOf(b)[1] - .32]) { const yaw = Math.atan2(b.z - o[2], b.x - o[0]), pitch = Math.atan2(y - o[1], Math.max(.05, hyp(b.x - o[0], b.z - o[2]))), k = Math.cos(pitch), u = [Math.cos(yaw) * k, Math.sin(pitch), Math.sin(yaw) * k], h = M.w.ray(o, u, far); if (M.hitBody(b, o, u, h ? h[0] : far)) return { o, yaw, pitch, i: b.i, how: 'arc' }; } return { o: M.eyeOf(a), yaw: a.yaw, pitch: a.pitch, i: -1, how: '' }; };
  /* a blow without a step costs nothing here: its own time is the pause */ M.meleeDone = (a, hit) => { if (!a.lgN) return; a.lgN = 0; a.lgT = Math.max(a.lgT || 0, M.t + (hit ? LUNGE.cd : LUNGE.miss)); };
}
