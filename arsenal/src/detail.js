/* detail.js — the small things on a finished gun that nobody draws by hand 400 times: screws, parting lines, pressed fields, the calibre and a number engraved on the side.
   It does not guess where they go. While a gun is drawn every flat piece leaves its outline here; a detail is set only where that outline really is, with a margin, and where nothing else sits. Only close up (hi 2): from farther away nobody sees them.
   What a gun gets is decided by its id, so it is the same every time and differs from the next one. */
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ (h >>> 13)) >>> 0; };
const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const yi = p[i + 1], yj = p[j + 1]; if (yi > y !== yj > y && x < (p[j] - p[i]) * (y - yi) / (yj - yi) + p[i]) c = !c; } return c; };
const near = (p, x, y) => { let d = 1e9; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const ax = p[j], ay = p[j + 1], vx = p[i] - ax, vy = p[i + 1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy || 1))); d = Math.min(d, Math.hypot(x - ax - vx * t, y - ay - vy * t)); } return d; };
/* a field of half-centimetre cells on one side of a slab: 1 where something can be put */
const Q = .4;
function field(s, side, all) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let i = 0; i < s.p.length; i += 2) { x0 = Math.min(x0, s.p[i]); x1 = Math.max(x1, s.p[i]); y0 = Math.min(y0, s.p[i + 1]); y1 = Math.max(y1, s.p[i + 1]); } const nx = Math.ceil((x1 - x0) / Q), ny = Math.ceil((y1 - y0) / Q), F = new Uint8Array(nx * ny), z = s.w / 2, m = Math.max(.34, s.b + .22);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + (i + .5) * Q, y = y0 + (j + .5) * Q; F[j * nx + i] = inside(s.p, x, y) && near(s.p, x, y) > m && !(s.h || []).some((h) => inside(h, x, y) || near(h, x, y) < .4) ? 1 : 0; }
  for (const b of all) { if (b.s && b.s.p === s.p || (side > 0 ? b.max.z : -b.min.z) < z - .015) continue; const a = Math.max(0, Math.floor((b.min.x - .24 - x0) / Q)), c = Math.min(nx - 1, Math.floor((b.max.x + .24 - x0) / Q)), d = Math.max(0, Math.floor((b.min.y - .24 - y0) / Q)), e = Math.min(ny - 1, Math.floor((b.max.y + .24 - y0) / Q)); for (let j = d; j <= e; j++) for (let i = a; i <= c; i++) F[j * nx + i] = 0; }
  /* largest free rectangle at least so large; score(w, h) says what is wanted */
  const best = (mw, mh, score) => { let B = null, bs = 0; const H = new Int32Array(nx); for (let j = 0; j < ny; j++) { for (let i = 0; i < nx; i++) H[i] = F[j * nx + i] ? H[i] + 1 : 0; for (let i = 0; i < nx; i++) { let h = 1e9; for (let k = i; k < nx && H[k]; k++) { h = Math.min(h, H[k]); const w = (k - i + 1) * Q, g = h * Q; if (w < mw || g < mh) continue; const q = score(w, g); if (q > bs) { bs = q; B = [x0 + i * Q, x0 + (k + 1) * Q, y0 + (j + 1 - h) * Q, y0 + (j + 1) * Q]; } } } } return B; };
  const take = (r) => { for (let j = Math.max(0, Math.floor((r[2] - y0) / Q)); j < Math.min(ny, Math.ceil((r[3] - y0) / Q)); j++) for (let i = Math.max(0, Math.floor((r[0] - x0) / Q)); i < Math.min(nx, Math.ceil((r[1] - x0) / Q)); i++) F[j * nx + i] = 0; };
  const free = (x, y, r) => { for (let j = Math.floor((y - r - y0) / Q); j <= Math.floor((y + r - y0) / Q); j++) for (let i = Math.floor((x - r - x0) / Q); i <= Math.floor((x + r - x0) / Q); i++) if (j < 0 || i < 0 || j >= ny || i >= nx || !F[j * nx + i]) return false; return true; };
  let n = 0; for (const v of F) n += v; return { x0, x1, y0, y1, z, best, take, free, area: n * Q * Q };
}
const DARK = new Set(['kwh', 'kcl', 'tan', 'wht', 'tnm', 'cer', 'snd', 'snp', 'stl', 'chr', 'hzy', 'gry', 'gym', 'msl', 'ttn', 'od', 'odm', 'brz', 'abz']), WOOD = /^w|^la?m|^bch|^bak|^bk|^wal/, SOFT = new Set(['rub', 'chk', 'hole', 'tape', 'skin', 'brs', 'cop', 'gls', 'lens', 'red']);
/* text: what is engraved. slot(text): where it stands in the shared sheet */
export function detail(g, s, id, text, slot) {
  const L = g.rec, all = g.boxes; g.rec = null; g.boxes = null; if (!L || !L.length || s.melee || s.launcher) return; const h = hash(id), rnd = (k) => ((Math.imul(h ^ (k * 2654435761), 1597334677) >>> 0) % 1000) / 1000, kitted = !!s.kit;
  const screw = (x, y, z, sd, r, k, m) => { const o = sd * z; g.cz(x, y, r * 1.28, .05, 'hole', { z: o }).cz(x, y, r, .16, m, { z: o + sd * .02 }); if (k === 0) g.push(x, y, 0, rnd(x * 9 | 0) * 3.1).bx(-r * .8, r * .8, -r * .13, r * .13, .06, 'hole', { b: .005, z: o + sd * .085 }).pop(); else g.cz(x, y, r * .48, .06, 'hole', { z: o + sd * .085, s: k === 1 ? 6 : 5 }); };
  let words = 0; const style = Math.floor(rnd(1) * 3), size = (q) => { let a = 0; for (let i = 0, j = q.p.length - 2; i < q.p.length; j = i, i += 2) a += q.p[j] * q.p[i + 1] - q.p[i] * q.p[j + 1]; return Math.abs(a) / 2; };
  for (const part of ['receiver', 'slide', 'frame', 'cover', 'handguard', 'stock', 'panel']) {
    const S = L.filter((q) => q.part === part && !q.z && q.w > 1.6 && !SOFT.has(q.m)).map((q) => ({ ...q, a: size(q) })).filter((q) => q.a > 16).sort((a, b) => b.a - a.a).slice(0, part === 'receiver' ? 3 : 1); g.to(part);
    for (const q of S) for (const sd of [1, -1]) {
      const f = field(q, sd, all), wood = WOOD.test(q.m), T = f.y1 - f.y0; if (f.area < 3) continue; const metal = part === 'receiver' || part === 'slide' || part === 'cover' || part === 'frame';
      /* engraving: once on each side of the largest piece, on the flat, small as on a real gun */
      if (metal && words < 2 && !(words & (sd > 0 ? 1 : 2))) { const r = f.best(3.2, .8, (w, k) => Math.min(w, 7) * 2 + Math.min(k, 1.2)); if (r) { const k = Math.min(1.02, (r[1] - r[0]) / 8, (r[3] - r[2]) * .95), w = 8 * k, x = (r[0] + r[1]) / 2, y = (r[2] + r[3]) / 2; g.decal(x - w / 2, x + w / 2, y - k / 2, y + k / 2, sd * (f.z + .012), sd, slot(text[sd > 0 ? 1 : 0]), DARK.has(q.m) ? 'mrd' : 'mrk'); f.take([x - w / 2 - .3, x + w / 2 + .3, y - k / 2 - .3, y + k / 2 + .3]); words |= sd > 0 ? 1 : 2; } }
      /* a parting line where two halves meet, as long as the flat allows */
      if (!wood) { const r = f.best(part === 'stock' ? 5 : 6, .4, (w, k) => (k < 1.7 ? w : w * .8)); if (r && rnd(part.length + 3) < (part === 'stock' ? .9 : .75)) { const y = r[2] + (r[3] - r[2]) * (part === 'handguard' ? .5 : .3 + rnd(5) * .4); g.bx(r[0] + .1, r[1] - .1, y - .035, y + .035, .05, 'hole', { b: .004, z: sd * f.z }); f.take([r[0], r[1], y - .2, y + .2]); } }
      /* a pressed or milled field in what is still empty */
      if (!wood && part !== 'slide') { const r = f.best(2.6, 1.2, (w, k) => Math.min(w, 9) * Math.min(k, 2.6)); if (r) { const x0 = r[0] + .15, x1 = Math.min(r[1] - .15, r[0] + 9), y0 = r[2] + .12, y1 = Math.min(r[3] - .12, r[2] + 2.6), c = Math.min(.5, (y1 - y0) * .3), P = style === 0 ? [x0 + c, y0, x1, y0, x1, y1 - c, x1 - c, y1, x0, y1, x0, y0 + c] : style === 1 ? [x0, y0, x1, y0, x1 - c, y1, x0 + c, y1] : [x0, y0, x1, y0, x1, y1, x0, y1]; if (metal) g.ex(P, .1, q.m, { b: .035, z: sd * (f.z + .02), keep: 1 }); else for (let i = 0, y = y0 + .2; y < y1 - .1 && i < 7; i++, y += .42) g.bx(x0 + i * .12 * (style - 1), x1 + i * .12 * (style - 1), y, y + .16, .12, q.m, { b: .03, z: sd * f.z }); f.take(r); } }
      /* screws and pins near the ends */
      { const n = wood && s.leg ? 0 : part === 'receiver' ? 4 : wood && (part === 'handguard' || s.leg) ? 0 : 2, C = []; for (let i = 0; i < 40 && C.length < n; i++) { const x = f.x0 + (f.x1 - f.x0) * (i % 2 ? .97 - (i >> 1) * .045 : .03 + (i >> 1) * .045), y = f.y0 + T * (.2 + .6 * rnd(i + 11)); if (C.every((c) => Math.abs(c - x) > 3.2) && f.free(x, y, .42)) { C.push(x); screw(x, y, f.z, sd, wood ? .3 : .2 + .08 * rnd(7), wood ? 0 : style, wood ? 'blu' : 'gun'); } } }
    }
  }
  void kitted;
}
