/* solo_spawn.js — where somebody comes back in the two modes in which everybody is against everybody: Free For All and Gun Game (m.solo). The other modes choose as before (sim.js, spawn).
   Sim.spawn weighs every place: distance to enemies, whether one sees it, strikes, water. Here is what counts on top of that when there is no own side of the map:
   the way an enemy looks, a fight going on close by, where people have just fallen, where somebody has just come back, whether there is more than one way out.
   People walk through each other in every mode, there is nothing solid about them (nothing in sim.js or climb.js asks where others stand), so somebody near makes a place worse but never forbids it. */
const hyp = Math.hypot;
/* places by the net of ways: they have ground, room to stand and a way on by construction. Spread over the whole map: it is cut into squares, one place from each in turn */
export function places(M, n = 30) { const N = M.nav, m = M.w.m, L = []; if (!M.cells9) { const C = new Map(), k = 9; for (const i of N.live) { const q = N.N[i]; if ((q.e || []).length < 2 || Math.abs(q.x) > m.size[0] / 2 - 1.5 || Math.abs(q.z) > m.size[1] / 2 - 1.5) continue; const c = Math.floor(q.x / k) + '|' + Math.floor(q.z / k) + '|' + Math.floor(q.y / 3); (C.get(c) || C.set(c, []).get(c)).push(q); } M.cells9 = [...C.values()]; }
  const K = M.cells9; if (!K.length) return L; const off = Math.floor(M.rnd() * K.length), st = Math.max(1, Math.floor(K.length / n)); for (let i = 0; i < K.length && L.length < n; i += st) { const c = K[(off + i) % K.length], q = c[Math.floor(M.rnd() * c.length)]; if (M.w.free(q.x, q.z, q.y + .05, .4, 1.8)) L.push([q.x, q.z, 0, q.y]); } return L; }
/* what is remembered: who fell where, who came back where. Two short lists */
export const fell = (M, b) => { const L = M.fell9 = M.fell9 || []; L.push([b.x, b.z, b.y, M.t]); if (L.length > 14) L.shift(); };
export const came = (M, b, x, y, z) => { const L = M.came9 = M.came9 || []; L.push([x, z, y, M.t, b.i]); if (L.length > 18) L.shift(); };
/* points for a place, on top of the others. seen(q): the line of sight asked already (enemy q sees it) */
export function weigh(M, b, x, y, z, seen) { let s = 0, eyes = 0; const t = M.t; for (const q of M.P) { if (q === b || q.dead || !q.x && !q.z) continue; const d = hyp(q.x - x, q.z - z), up = Math.abs(q.y - y); if (d < 15 && up < 4) s -= (15 - d) * 1.6 + (d < 3 ? 160 : d < 7 ? 60 : 0); /* he is in a fight: he fired a moment ago or has just been hit */ if (d < 20 && (t - (q.fired9 == null ? -9 : q.fired9) < 2.5 || t - q.hurt < 2.5)) s -= 14 * (1 - d / 26); if (seen(q)) { const a = Math.atan2(z - q.z, x - q.x) - q.yaw, c = Math.cos(a); s -= c > .5 ? 60 : c > 0 ? 14 : 4; if (c <= .5) eyes++; } }
  /* on a small open map somebody nearly always sees it. The second and third pair of eyes far away count less than one man close by, unless they look this way */ if (eyes > 1) s += 9 * (eyes - 1);
  for (const [fx, fz, fy, ft] of M.fell9 || []) { const age = t - ft, d = hyp(fx - x, fz - z); if (age < 14 && d < 11 && Math.abs(fy - y) < 4) s -= 13 * (1 - age / 14) * (1 - d / 13); }
  for (const [cx, cz, cy, ct, ci] of M.came9 || []) { const age = t - ct, d = hyp(cx - x, cz - z); if (d < 9 && Math.abs(cy - y) < 4) s -= (ci === b.i ? 22 : 10) * Math.max(0, 1 - age / (ci === b.i ? 40 : 15)); }
  return s; }
