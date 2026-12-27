/* kitfire.js — bullets of the aftermarket kits (aftermarket.js) that do more than fly straight: they divide, bounce, or are fired a second time by themselves. Built from Match.shot, so walls, water, shields, glass and machines answer as to any other bullet.
   No graphics here. The results carry from: where that piece of the way began */
const hyp = Math.hypot, norm = (d) => { const l = hyp(...d) || 1; return d.map((v) => v / l); };
/* the same gun for a piece that begins d0 metres out with share k of the damage */
const later = (G, d0, k, kf = 1) => ({ ...G, head: 1 + (G.head - 1) * kf, steps: G.steps.map((s) => [s[0] > 1e8 ? s[0] : Math.max(.01, s[0] - d0), s[1] * k, 1]) });
/* two directions square to d */
export const sides = (d) => { const a = Math.abs(d[1]) > .95 ? [1, 0, 0] : [0, 1, 0], r = norm([d[1] * a[2] - d[2] * a[1], d[2] * a[0] - d[0] * a[2], d[0] * a[1] - d[1] * a[0]]); return [r, [r[1] * d[2] - r[2] * d[1], r[2] * d[0] - r[0] * d[2], r[0] * d[1] - r[1] * d[0]]]; };
/* what a bullet bounces off: anything hard and still standing. Soft ground, water, leaves, glass and people stop it */
export const HARD = (m) => !['g9', 'g', 'd', 'n', 'l', 'h', 'w9'].includes(m || 'f');
export function kitShot(M, a, o, dirs, id, mc) {
  const G = M.arcFor(a, id), R = [];
  if (mc && mc.split) { const [far, n, k, wide] = mc.split; for (const d of dirs) { const r = M.shot(a, o, [d], id, false, { far, sub: d !== dirs[0] }); const x = r[r.length - 1]; for (const q of r) R.push(q); if (!x || !x.end) continue; /* nothing in the way: it divides here */ const p = x.p, [u, v] = sides(d), L = []; for (let i = 0; i < n; i++) { const t = i * 2 * Math.PI / n + Math.PI / 2; L.push(norm([0, 1, 2].map((j) => d[j] + (u[j] * Math.cos(t) + v[j] * Math.sin(t)) * wide))); } M.say('split', { p }); for (const q of M.shot(a, p, L, id, false, { G: later(G, far, k), sub: 1 })) R.push({ ...q, from: q.from || p, pc: 1 }); } return R; }
  if (mc && mc.rico) { const [n, keep] = mc.rico; for (const d0 of dirs) { let d = d0, p = o, way = 0, k = 1, x = null; for (let i = 0; i <= n; i++) { const r = M.shot(a, p, [d], id, false, i ? { G: later(G, way, k, .5), sub: 1 } : { sub: d0 !== dirs[0] }); for (const q of r) R.push(i ? { ...q, from: q.from || p, pc: 1 } : q); x = r.find((q) => !q.thru); if (!x || !x.n || x.who >= 0 || x.tg || x.tg9 || x.m === 'b' || !HARD(x.m)) break; const c = d[0] * x.n[0] + d[1] * x.n[1] + d[2] * x.n[2]; if (c > -.02) break; way += hyp(x.p[0] - p[0], x.p[1] - p[1], x.p[2] - p[2]); if (way > 90) break; d = norm([0, 1, 2].map((j) => d[j] - 2 * c * x.n[j])); p = [0, 1, 2].map((j) => x.p[j] + x.n[j] * .03); k *= keep; if (i < n) M.say('rico', { p }); } } return R; }
  return M.shot(a, o, dirs, id, false);
}
/* the second shot of the echo chamber: the same line from the same place. L: what waits */
export const echoOf = (M, a, o, dirs, id, mc) => ({ at: M.t + mc.echo[0], o: o.slice(), D: dirs.map((d) => d.slice()), id, G: later(M.arcFor(a, id), 0, mc.echo[1]) });
export function echoes(M, a, L) { const R = []; for (let i = L.length - 1; i >= 0; i--) { const e = L[i]; if (a.dead > 0 || M.over) { L.splice(i, 1); continue; } if (M.t < e.at) continue; L.splice(i, 1); R.push({ o: e.o, id: e.id, R: M.shot(a, e.o, e.D, e.id, false, { G: e.G, sub: 1 }) }); } return R; }
