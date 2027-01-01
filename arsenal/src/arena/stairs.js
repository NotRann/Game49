/* stairs.js — staircases with real steps, for the arenas of maps31.js and maps32.js only (asked for by the owner: no slopes painted as stairs there; the arenas before them keep theirs). Every step is a solid of its own, as high and as deep as it is drawn: 16.5 cm up, 30 cm in, so one walks it with the ordinary step of the body (sim.js, TUNE.step) and bullets, feet and shadows agree with what is seen.
   Kinds: apt  an old block of flats: thick concrete, a parapet with a wooden rail · shop a wide stair of an arcade: pale stone, glass at the sides · exit a fire stair: bare concrete, yellow edges, a wall between the two flights · svc  steel: thin treads with air between them, round bars.
   What the eye gets besides the steps (edges, strings, rails, posts) is drawn by props_hk.js ('stairs9') from the same numbers. Universe: PCM_REALISM_ARENA. */
import { see } from './props.js';
export const RISE = .165, TREAD = .3, STOREY = 3.3;
const MAT = { apt: 'st1', shop: 'st2', exit: 'st3', svc: 'st4' };
/* one straight flight. x, z: the middle of its foot; d: 0 +x · 1 +z · 2 −x · 3 −z, the way it climbs; n steps; w wide; y of the floor it begins on.
   L, R: what stands at its sides, seen by somebody who goes up: 'w' a wall is there already (a rail on it), 'r' open (rail and balusters, solid), 'n' nothing. sol: the steps go down to the floor below */
export function flight(a, x, z, d, { n = 10, w = 1.5, y = 0, kind = 'apt', L = 'w', R = 'w', sol = 0, m } = {}) {
  const c = [1, 0, -1, 0][d], s = [0, 1, 0, -1][d], put = (u, v, l, b, h, y0, mt, o) => a(x + u * c - v * s, z + u * s + v * c, d % 2 ? b : l, d % 2 ? l : b, h, y0, mt, o), M = m || MAT[kind], T = kind === 'svc' ? .05 : .3;
  for (let i = 0; i < n; i++) { const top = y + (i + 1) * RISE, lo = sol ? y : Math.max(y, top - T - (kind === 'svc' ? 0 : RISE * .2)); put((i + .5) * TREAD, 0, TREAD + (kind === 'svc' ? -.02 : 0), w - .02, top - lo, lo, M, i ? { st9: 1 } : { st9: 1, /* all of the flight, for the checks (no door beside a stair) */ fl9: { x: (x + n * TREAD / 2 * c) * (a.sg || 1), z: (z + n * TREAD / 2 * s) * (a.sg || 1), w: d % 2 ? w : n * TREAD, d: d % 2 ? n * TREAD : w, y, h: n * RISE, r: a.sg < 0 ? (d + 2) % 4 : d } }); }
  /* a side that is open keeps a body in: as high as the rail that is drawn, a piece for every two steps */
  for (const [q, v] of [[L, -1], [R, 1]]) if (q === 'r') for (let i = 0; i < n; i += 2) { const k = Math.min(2, n - i), base = y + (i + 1) * RISE; put((i + k / 2) * TREAD, v * (w / 2 - .04), k * TREAD, .07, .98 + (k - 1) * RISE, kind === 'svc' ? base - .1 : base - .25, kind === 'shop' ? 'g' : 'b', { hid: 1 }); }
  see(a, 'stairs9', x, y, z, d, { n, w, kind, L, R, sol });
}
/* a stairwell: up one flight, a landing, back with the other. It takes 3 m by 6 m, from the corner (x0, z0) on.
   ax: 'z' | 'x' the long way · from: 1 one begins at the low end of that axis, −1 at the high end · first: 1 the first flight lies on the low side of the other axis, −1 on the high side
   levels: floors it joins, y0 the lowest, each 3.3 m. Returns the hole every floor above the lowest needs: [x0, x1, z0, z1]. end: 1 at the top an edge with a rail where no further flight begins */
export function well(a, x0, z0, { ax = 'z', from = 1, first = 1, y = 0, levels = 2, kind = 'apt', open = 0, landing } = {}) {
  const U = ax === 'z' ? z0 : x0, V = ax === 'z' ? x0 : z0, at = (u, v) => { const p = from > 0 ? U + u : U + 6 - u, q = first > 0 ? V + v : V + 3 - v; return ax === 'z' ? [q, p] : [p, q]; }, dU = ax === 'z' ? (from > 0 ? 1 : 3) : from > 0 ? 0 : 2, dB = (dU + 2) % 4;
  /* for somebody who goes up the first flight: is the other flight to his right? */ const other = (ax === 'z') === (from * first > 0) ? 'L' : 'R', mid = kind === 'exit' ? 'w' : 'r', wall = open ? 'r' : 'w';
  for (let i = 0; i < levels - 1; i++) { const Y = y + i * STOREY, [ax0, az0] = at(1.5, .75), [bx, bz] = at(4.5, 2.25);
    flight(a, ax0, az0, dU, { y: Y, kind, sol: i === 0 && kind !== 'svc' ? 1 : 0, [other]: mid, [other === 'L' ? 'R' : 'L']: wall }); flight(a, bx, bz, dB, { y: Y + STOREY / 2, kind, [other]: mid, [other === 'L' ? 'R' : 'L']: wall });
    { const [lx, lz] = at(5.25, 1.5), t = kind === 'svc' ? .1 : .3; a(lx, lz, ax === 'z' ? 3 : 1.5, ax === 'z' ? 1.5 : 3, t, Y + STOREY / 2 - t, landing || MAT[kind], { st9: 1 }); see(a, 'landing9', lx, Y + STOREY / 2, lz, ax === 'z' ? 1 : 0, { kind, open, back: from }); if (open) { /* out of doors: the far edge and the two ends */ const [ex, ez] = at(5.96, 1.5); a(ex, ez, ax === 'z' ? 3 : .08, ax === 'z' ? .08 : 3, 1, Y + STOREY / 2, 'b', { hid: 1 }); for (const v of [.04, 2.96]) { const [sx, sz] = at(5.25, v); a(sx, sz, ax === 'z' ? .08 : 1.5, ax === 'z' ? 1.5 : .08, 1, Y + STOREY / 2, 'b', { hid: 1 }); } } }
    if (kind === 'exit') { const [wx, wz] = at(3, 1.5); a(wx, wz, ax === 'z' ? .12 : 2.9, ax === 'z' ? 2.9 : .12, STOREY + (i === levels - 2 ? 1 : 0), Y, 'st3'); } }
  { /* the top: a rail where the way up ends */ const Y = y + (levels - 1) * STOREY, [rx, rz] = at(1.46, .75); a(rx, rz, ax === 'z' ? 1.5 : .08, ax === 'z' ? .08 : 1.5, 1, Y, 'b', { hid: 1 }); see(a, 'rail9', rx, Y, rz, ax === 'z' ? 0 : 1, { l: 1.5, kind }); }
  /* where no wall stands round it: rails at the edge of the hole, on every floor it comes up to */ if (open) for (let i = 1; i < levels; i++) { const Y = y + i * STOREY; for (const [u, v, l, q] of [[3.75, -.05, 4.5, 0], [3.75, 3.05, 4.5, 0], [6.05, 1.5, 3.2, 1]]) { const [gx, gz] = at(u, v), long = (ax === 'z') !== !!q; a(gx, gz, long ? .08 : l, long ? l : .08, 1, Y, 'b', { hid: 1 }); see(a, 'rail9', gx, Y, gz, long ? 1 : 0, { l, kind }); } }
  const [p0, q0] = at(1.5, 0), [p1, q1] = at(6, 3); return [Math.min(p0, p1), Math.max(p0, p1), Math.min(q0, q1), Math.max(q0, q1)];
}
/* a floor with holes in it, laid out of as few plates as a simple merging finds. y: its upper side */
export function plate(a, x0, x1, z0, z1, y, holes = [], m = 'b', t = .3) {
  const H = holes.filter((h) => h && h[0] < x1 && h[1] > x0 && h[2] < z1 && h[3] > z0), X = [...new Set([x0, x1, ...H.flatMap((h) => [h[0], h[1]])].filter((v) => v >= x0 && v <= x1))].sort((p, q) => p - q), Z = [...new Set([z0, z1, ...H.flatMap((h) => [h[2], h[3]])].filter((v) => v >= z0 && v <= z1))].sort((p, q) => p - q); const open = [];
  for (let j = 0; j < Z.length - 1; j++) { const cz = (Z[j] + Z[j + 1]) / 2, row = []; for (let i = 0; i < X.length - 1; i++) { const cx = (X[i] + X[i + 1]) / 2; if (H.some((h) => cx > h[0] && cx < h[1] && cz > h[2] && cz < h[3])) continue; const l = row[row.length - 1]; if (l && Math.abs(l[1] - X[i]) < 1e-6) l[1] = X[i + 1]; else row.push([X[i], X[i + 1]]); }
    for (const [p, q] of row) { const o = open.find((e) => Math.abs(e[0] - p) < 1e-6 && Math.abs(e[1] - q) < 1e-6 && Math.abs(e[3] - Z[j]) < 1e-6); if (o) o[3] = Z[j + 1]; else open.push([p, q, Z[j], Z[j + 1]]); } }
  for (const [p, q, e, f] of open) a((p + q) / 2, (e + f) / 2, q - p, f - e, t, y - t, m);
}
