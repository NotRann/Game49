/* region.js — where an arena ends. The size of a map is only the frame it is drawn in; what may be fought over, where there is ground, what lies below it and what kills is said here, for all maps in one place. No graphics, no page.
   A map may say (def.region, or EDGES in edges.js):
     area  outlines [[x, z] …] of the ground to fight on, any shape, several may touch or overlap. none: the frame itself
     not   outlines inside it that do not count
     land  outlines of solid ground. none: ground everywhere. Beyond it one falls
     pits  [{ x0, x1, z0, z1, y, top }] rooms and tunnels below the ground, floor at y; top 1: covered, one walks over it. Pits that touch are one room. Walls, floor and cover are made out of this (dig)
     water { y, dead } level of deep water outside the land, seconds until it kills · void: height at which a fall ends · t: seconds to come back · walls 1: the old outer wall stays (it is part of the building)
   Heights: an outline counts for every floor above and below it; a pit is always inside. */
const seg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], u = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * u, z - a[1] - dz * u); };
export const inPoly = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
/* metres to the outline: positive inside */ export const depth = (P, x, z) => { let d = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) d = Math.min(d, seg(x, z, P[j], P[i])); return inPoly(P, x, z) ? d : -d; };
export const area = (P) => { let s = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) s += P[j][0] * P[i][1] - P[i][0] * P[j][1]; return Math.abs(s / 2); };
/* pencils for outlines */
export const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
export const arc = (cx, cz, r, a0, a1, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cz + Math.sin(a) * r]; });
/* one half given, the other laid down: turned (s −1, −1) or mirrored left to right */ export const twin = (P, mir) => (mir ? [...P, ...P.slice().reverse().map(([x, z]) => [-x, z])] : [...P, ...P.map(([x, z]) => [-x, -z])]).filter(([x, z], i, A) => { const [a, b] = A[(i + A.length - 1) % A.length]; return Math.hypot(a - x, b - z) > .05; });
export const T_BACK = 5, HYST = .4;
export function regionOf(d) {
  const r = d.region; if (!r) return null; const [W, D] = d.size, frame = rect(-W / 2, W / 2, -D / 2, D / 2), A = r.area && r.area.length ? r.area : [frame], N = r.not || [], L = r.land || null, P = r.pits || [];
  const pit = (x, z) => P.some((p) => x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1), pitAt = (x, z) => P.find((p) => x >= p.x0 && x <= p.x1 && z >= p.z0 && z <= p.z1) || null, onLand = (x, z) => !L || L.some((q) => inPoly(q, x, z));
  return { A, N, L, P, water: r.water || null, void: r.void == null ? -12 : r.void, t: r.t || T_BACK, walls: !!r.walls, frame, rim: r.rim || null, pit, pitAt, onLand,
    /* how far inside; negative: outside. y: height of the feet */ in: (x, z, y = 0) => { if (y < -1 && pit(x, z)) return 9; let m = -1e9; for (const a of A) m = Math.max(m, depth(a, x, z)); for (const n of N) m = Math.min(m, -depth(n, x, z)); return m; },
    /* solid earth at ground level under a point */ earth: (x, z) => onLand(x, z) && !(P.length && pit(x, z)),
    /* the same for somebody r wide: one foot on the edge is enough */ foot: (x, z, q) => { const e = (a, b) => onLand(a, b) && !(P.length && pit(a, b)); return e(x, z) || e(x + q, z) || e(x - q, z) || e(x, z + q) || e(x, z - q); } };
}
/* walls, floors and covers of what lies below the ground, as solids like all others. m: { w wall, f floor, c cover } */
export function dig(add, P, M = {}) { const T = .3, eq = (a, b) => Math.abs(a - b) < .02; for (const p of P) { const w = p.x1 - p.x0, d = p.z1 - p.z0, cx = (p.x0 + p.x1) / 2, cz = (p.z0 + p.z1) / 2; add(cx, cz, w, d, T, p.y - T, p.f || M.f || 'a', { dug: 1, und: p.top ? 1 : 0 }); if (p.top) add(cx, cz, w, d, .28, -.28, p.c || M.c || 'f', { dug: 1, lid: 1 });
    /* a side stays open where another pit begins */ for (const [ax, at, a, b, sg] of [['z', p.x0, p.z0, p.z1, -1], ['z', p.x1, p.z0, p.z1, 1], ['x', p.z0, p.x0, p.x1, -1], ['x', p.z1, p.x0, p.x1, 1]]) { let open = []; for (const q of P) { if (q === p) continue; const face = ax === 'z' ? (sg < 0 ? q.x1 : q.x0) : (sg < 0 ? q.z1 : q.z0), lo = ax === 'z' ? q.z0 : q.x0, hi = ax === 'z' ? q.z1 : q.x1, over = ax === 'z' ? q.x0 < at - .02 && q.x1 > at + .02 : q.z0 < at - .02 && q.z1 > at + .02; if (!eq(face, at) && !over) continue; const s = Math.max(lo, a), e = Math.min(hi, b); if (e - s > .02) { open.push([s, e, q.y]); } }
      open.sort((u, v) => u[0] - v[0]); let u = a; const put = (s, e, y0, y1) => { if (e - s < .03 || y1 - y0 < .03) return; const c = (s + e) / 2, l = e - s; ax === 'z' ? add(at + sg * T / 2, c, T, l, y1 - y0, y0, p.w || M.w || 'w', { dug: 1 }) : add(c, at + sg * T / 2, l, T, y1 - y0, y0, p.w || M.w || 'w', { dug: 1 }); }; for (const [s, e, y] of open) { put(u, s, p.y - T, -.02); if (y > p.y + .02) put(s, e, p.y - T, y - T); u = Math.max(u, e); } put(u, b, p.y - T, -.02); } } }
/* every simulation step, for every living body: outside too long, in deep water, or fallen out of the world. Simulation time only. */
export function edgeFor(M) { const w = M.w, R = w.rg; if (!R || M.M.course || M.M.range) return null; M.edge = R; const out = (b, why) => { b.oob = 0; b.wet9 = 0; b.why = why; M.kill(b, null, '', 0); M.say('fell', { i: b.i, why }); };
  return (dt) => { for (const b of M.P) { if (b.dead || b.dummy) { b.oob = 0; b.wet9 = 0; continue; } if (b.y < R.void) { out(b, 'fall'); continue; } if (R.water && b.y < R.water.y - .5 && !R.pit(b.x, b.z)) { if (!b.wet9) M.say('edge', { i: b.i, st: 'water' }); b.wet9 = (b.wet9 || 0) + dt; b.vx *= Math.max(0, 1 - 3 * dt); b.vz *= Math.max(0, 1 - 3 * dt); if (b.vy < -1.6) b.vy = -1.6; if (b.wet9 >= (R.water.dead == null ? 1.6 : R.water.dead)) out(b, 'water'); continue; } b.wet9 = 0;
    const d = R.in(b.x, b.z, b.y); if (b.oob > 0) { if (d > HYST) { b.oob = 0; M.say('edge', { i: b.i, st: 'back' }); } else { b.oob -= dt; if (b.oob <= 1e-6) out(b, 'edge'); } } else if (d < 0) { b.oob = R.t; M.say('edge', { i: b.i, st: 'out', t: R.t }); } } }; }
