/* camo.js — weapon camouflage. Every pattern is painted here by code (no images, nothing taken from another game); the generation names only say which era's look a pattern leans toward.
   A camouflage is laid on in weapon space from three sides (triplanar): the pattern has the same size in centimetres on every gun, runs on across neighbouring parts and never stretches.
   It covers painted and coated surfaces; rubber, checkering, bare steel, lenses, brass and marks keep their own look, and coated edges still wear through to steel. */
import { DataTexture, RepeatWrapping, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace, RGBAFormat, Color } from 'three';
import { CAMO } from './camo_data.js';
export { CAMO };
export const byId = Object.fromEntries(CAMO.map((c) => [c.id, c]));
/* weapon id → { b: whole weapon, m: magazine ('' = as the weapon, '-' = factory), a: 1 = attachments too }. Filled by the pages that show weapons */
export const user = {};
/* ---------- painting ---------- */
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 2147483647 - 58); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const md = (a, n) => ((a % n) + n) % n, sm = (x) => x * x * (3 - 2 * x), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k;
/* tiling value noise with px × py cells over the tile */
const N = (u, v, px, py, s) => { const x = u * px, y = v * py, a = Math.floor(x), b = Math.floor(y), f = sm(x - a), g = sm(y - b), q = (i, j) => hash(md(a + i, px), md(b + j, py), s); return mix(mix(q(0, 0), q(1, 0), f), mix(q(0, 1), q(1, 1), f), g); };
const F = (u, v, px, py, s) => N(u, v, px, py, s) * .55 + N(u, v, px * 2, py * 2, s + 1) * .27 + N(u, v, px * 4, py * 4, s + 2) * .13 + N(u, v, px * 9, py * 9, s + 3) * .05;
/* tiling cells: [distance, second distance, number of the cell]. kx, ky stretch the cells */
const cells = (u, v, n, s, jit = .9, kx = 1, ky = 1) => { const x = u * n, y = v * n, a = Math.floor(x), b = Math.floor(y); let d = 9, e = 9, id = 0; const R = kx !== 1 || ky !== 1 ? 2 : 1; for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const p = md(a + i, n), q = md(b + j, n), ox = a + i + .5 + (hash(p, q, s) - .5) * jit - x, oy = b + j + .5 + (hash(p, q, s + 7) - .5) * jit - y, r = Math.hypot(ox * kx, oy * ky); if (r < d) { e = d; d = r; id = hash(p, q, s + 13); } else if (r < e) e = r; } return [d, e, id]; };
const lay = (P, L) => { let c = P[0]; for (let i = 0; i < L.length; i++) if (L[i]) c = P[Math.min(P.length - 1, i + 1)]; return c; };
const mixc = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)], shade = (c, k) => [c[0] * k, c[1] * k, c[2] * k], ramp = (P, t) => { const x = md(t, 1) * P.length, i = Math.floor(x); return mixc(P[i % P.length], P[(i + 1) % P.length], sm(x - i)); };
/* each returns [r, g, b, mask]; mask 0…1 is what glows or shimmers on the moving finishes */
const PAINT = {
  blob: (u, v, P, s, o) => { const k = o.k || 4, w = (N(u, v, 40, 40, s + 90) - .5) * .05; return [...lay(P, P.slice(1).map((_, i) => F(u, v, k + i, k + i + 1, s + i * 11) + w > (o.t || .54) + i * .025)), 1]; },
  brush: (u, v, P, s, o) => { const w = (N(u, v, 90, 7, s + 50) - .5) * .16; return [...lay(P, P.slice(1).map((_, i) => F(u + v * (i & 1 ? 1 : -1), v, o.k || 3, (o.k || 3) * 3, s + i * 9) + w > .55 + i * .02)), 1]; },
  tiger: (u, v, P, s) => { const y = v + (F(u, v, 3, 3, s) - .5) * .34; return [...lay(P, P.slice(1).map((_, i) => F(u, y, 2 + i, 11 + i * 3, s + 5 + i * 7) > .56 + i * .03)), 1]; },
  pixel: (u, v, P, s, o) => { const q = o.q || 48, a = (Math.floor(u * q) + .5) / q, b = (Math.floor(v * q) + .5) / q, k = o.k || 5; return [...lay(P, P.slice(1).map((_, i) => F(a, b, k + i, k + 1 + i, s + i * 11) + (hash(Math.floor(u * q), Math.floor(v * q), s + i) - .5) * .13 > .555 + i * .025)), 1]; },
  splinter: (u, v, P, s, o) => { const c = cells(u + .17 * v * 0, v, o.k || 5, s, 1, .55, 1.25), r = o.rain ? (N(u, v, 150, 9, s + 3) > .83 ? .72 : 1) : 1; return [...shade(P[Math.floor(c[2] * P.length) % P.length], r), 1]; },
  fleck: (u, v, P, s) => { const c = F(u, v, 5, 5, s), d = N(u, v, 62, 62, s + 4) * .6 + N(u, v, 110, 110, s + 9) * .4; let k = P[0]; for (let i = 1; i < P.length; i++) if (d + (F(u, v, 4 + i, 5 + i, s + i * 8) - .5) * .95 > .62 + i * .012) k = P[i]; void c; return [...k, 1]; },
  multi: (u, v, P, s) => { let c = mixc(P[0], P[1], cl((F(u, v, 3, 4, s) - .38) * 5)); for (let i = 2; i < P.length; i++) c = mixc(c, P[i], cl((F(u, v, 3 + i * 2, 5 + i * 2, s + i * 9) - .55 - i * .006) * (i > 3 ? 40 : 14))); return [...c, 1]; },
  topo: (u, v, P, s, o) => { const h = F(u, v, 3, 3, s) * (o.n || 16), f = Math.abs(h - Math.round(h)), l = cl(1 - (f - .07) / .06), big = Math.round(h) % 4 === 0 ? 1 : .62; const b = P[1 + Math.floor(h / 4) % Math.max(1, P.length - 2)] || P[0]; return [...mixc(P.length > 2 ? b : P[0], P[P.length - 1], l * big), l * big]; },
  hex: (u, v, P, s, o) => { const n = o.n || 8, m = Math.round(n * 1.1547 / 2) * 2, x = u * n, y = v * m; let d = 9, e = 9, id = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const b = Math.floor(y) + j, a = Math.floor(x - (md(b, 2) ? .5 : 0)) + i, X = a + .5 + (md(b, 2) ? .5 : 0) - x, Y = (b + .5 - y) * .866, r = Math.hypot(X, Y); if (r < d) { e = d; d = r; id = hash(md(a, n), md(b, m), s); } else if (r < e) e = r; } const g = cl((e - d) / .13), k = P[1 + Math.floor(id * (P.length - 1)) % (P.length - 1)]; return [...mixc(P[0], shade(k, .92 + .16 * (1 - d)), g), o.fill ? id : 1 - g]; },
  scale: (u, v, P, s, o) => { const c = cells(u, v, o.n || 14, s, o.j == null ? .55 : o.j, 1, .8), g = cl((c[1] - c[0]) / .16), b = F(u, v, 3, 3, s + 20), k = mixc(P[1], P[2] || P[1], cl((b - .4) * 5)); return [...mixc(P[0], shade(P[3] && b + c[2] * .25 > .74 ? P[3] : k, .78 + .4 * (1 - c[0])), g), 1 - g]; },
  carbon: (u, v, P, s, o) => { const n = o.n || 36, x = u * n, y = v * n, a = Math.floor(x), b = Math.floor(y), up = md(a + b, 4) < 2, f = up ? x - a : y - b, k = .72 + .5 * Math.sin(f * Math.PI) + (up ? .12 : -.06); return [...shade(P[0], k), up ? 1 : 0]; },
  worn: (u, v, P, s) => { const w = F(u, v, 7, 7, s) * .6 + N(u, v, 60, 60, s + 3) * .4, c = shade(P[0], .94 + .12 * N(u, v, 5, 5, s + 8)); return w > .6 ? [...P[1], 0] : w > .575 && P[2] ? [...P[2], 0] : [...c, 1]; },
  damas: (u, v, P, s, o) => { const w = F(u, v, 3, 3, s) * 5 + N(u, v, 9, 9, s + 5) * .9, k = .5 + .5 * Math.sin(6.2832 * (v * (o.n || 9) + w)); const q = Math.pow(k, 1.6); return [...mixc(P[0], P[1], q), q]; },
  solid: (u, v, P, s) => [...shade(P[0], .97 + .06 * N(u, v, 60, 4, s)), N(u, v, 6, 6, s)],
  facet: (u, v, P, s, o) => { const n = o.n || 7, x = u * n, y = v * n, a = Math.floor(x), b = Math.floor(y), f = x - a, g = y - b, d = md(a + b, 2) ? f + g < 1 : f > g, id = hash(md(a, n) * 2 + (d ? 1 : 0), md(b, n), s), id2 = hash(md(a, n) * 2 + (d ? 1 : 0), md(b, n), s + 3); return [...shade(P[Math.floor(id2 * P.length)], .55 + .75 * id), id]; },
  shards: (u, v, P, s, o) => { const c = cells(u, v, o.n || 6, s, 1), g = cl((c[1] - c[0]) / .05); return [...mixc(P[P.length - 1], shade(P[Math.floor(c[2] * (P.length - 1))], .7 + .6 * md(c[2] * 7, 1)), g), c[2]]; },
  zebra: (u, v, P, s, o) => { const w = F(u, v, 2, 2, s) * 4.6, k = Math.sin(6.2832 * (v * (o.n || 5) + w)); return [...(k > (o.t || .1) ? P[1] : P[0]), k > .1 ? 1 : 0]; },
  swirl: (u, v, P, s) => { const w = F(u, v, 2, 3, s) * 2.4 + F(u, v, 5, 4, s + 9) * .7; return [...ramp(P, w * 1.6), md(w * 3, 1)]; },
  circuit: (u, v, P, s, o) => { const n = o.n || 12, x = u * n, y = v * n, a = Math.floor(x), b = Math.floor(y), f = Math.abs(x - a - .5), g = Math.abs(y - b - .5), q = (i, j, k) => hash(md(a + i, n), md(b + j, n), s + k) > .5, R = q(0, 0, 1), L = q(-1, 0, 1), U = q(0, 0, 2), Dn = q(0, -1, 2); const X = x - a - .5, Y = y - b - .5; let l = 0; if (g < .055 && (X > 0 ? R : L)) l = 1; if (f < .055 && (Y > 0 ? U : Dn)) l = 1; const c = Math.hypot(f, g), deg = R + L + U + Dn; if (deg === 1 && c < .17) l = c > .09 ? 1 : 0; return [...mixc(shade(P[0], .9 + .2 * hash(md(a, n), md(b, n), s)), P[1], l), l]; },
  marble: (u, v, P, s) => { const w = Math.abs(F(u, v, 3, 3, s) - .5 + (N(u, v, 14, 14, s + 6) - .5) * .06), w2 = Math.abs(F(u, v, 4, 5, s + 30) - .5), l = Math.max(cl(1 - w / .018), cl(1 - w2 / .008) * .7); return [...mixc(mixc(P[0], P[1], F(u, v, 2, 2, s + 40) * .8), P[2], l), l]; },
  splat: (u, v, P, s) => { let c = P[0], m = 0; for (let i = 1; i < P.length; i++) { const q = cells(u, v, 5 + i * 4, s + i * 5, 1), r = q[2] * .4 + (N(u, v, 34, 34, s + i) - .5) * .16; if (q[0] < r) { c = P[i]; m = 1; } } return [...c, m]; },
  hazard: (u, v, P, s, o) => { const k = md((u + v) * (o.n || 4), 1) < .5, w = F(u, v, 8, 8, s) * .6 + N(u, v, 70, 70, s + 2) * .4 > .64; return w ? [...P[2], 0] : [...(k ? P[0] : P[1]), k ? 1 : 0]; },
  frost: (u, v, P, s) => { const c = cells(u, v, 9, s, 1), r = Math.abs(F(u, v, 6, 6, s + 3) - .5) * 9, l = cl(1 - r) * cl(1.3 - c[0] * 1.3); return [...mixc(mixc(P[0], P[1], F(u, v, 3, 3, s + 9)), P[2], cl(l + (N(u, v, 120, 120, s) > .9 ? .5 : 0))), l]; }
};
const hx = (c) => { const n = parseInt(c, 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
/* n × n pixels of one pattern */
export function paint(c, n) { const f = PAINT[c.p], P = c.c.map(hx), d = new Uint8Array(n * n * 4), s = c.s || 1; for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i += 4) { const q = f(x / n, y / n, P, s, c.o || {}); d[i] = cl(q[0], 0, 255); d[i + 1] = cl(q[1], 0, 255); d[i + 2] = cl(q[2], 0, 255); d[i + 3] = cl(q[3]) * 255; } return d; }
/* ---------- textures: made when a finish is first shown, the oldest is let go ---------- */
const TX = new Map(); let SZ = 512; export const camoDetail = (n) => { SZ = n; };
export function tex(c) { let t = TX.get(c.id); if (t) return t; t = new DataTexture(paint(c, SZ), SZ, SZ, RGBAFormat); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.colorSpace = SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; TX.set(c.id, t); return t; }
export const loaded = () => [...TX.keys()], drop = (id) => { const t = TX.get(id); if (t) { t.dispose(); TX.delete(id); } }, freeCamo = () => { for (const k of [...TX.keys()]) drop(k); };
/* ---------- which surfaces take it ---------- */
const NO = new Set(['rub', 'chk', 'brc', 'smk', 'stl', 'chr', 'hole', 'lnk', 'brs', 'cop', 'red', 'ylw', 'wht', 'gls', 'cmk', 'cdk', 'cam', 'cnt', 'cbr', 'glr', 'lens', 'lzr', 'lzg', 'lzb', 'lmp']);
const BODY = new Set(['receiver', 'cover', 'handguard', 'stock', 'grip', 'frame', 'slide', 'pump', 'lever']), ALL = new Set(['barrel', 'charge', 'sights', 'mrel', 'bcatch', 'magcatch', 'bolt']), ATT = new Set(['underbarrel', 'muzzle', 'optic', 'laser']);
export function zone(id, part, m) { const u = user[id]; if (!u || NO.has(m)) return ''; const b = byId[u.b], g = part === 'magazine' ? (u.m === '-' ? null : byId[u.m] || b) : BODY.has(part) ? b : ALL.has(part) ? (b && b.all ? b : null) : ATT.has(part) ? (u.a ? b : null) : null; return g ? g.id : ''; }
/* ---------- shader ---------- */
const ANIM = {
  /* moving parts of the finish. cM = mask of the pattern, uA and uB = its two glow colours, T = time */
  flow: 'vec3 q = vOP * .13; float a = vn(q * 2. + vec3(T * .12, 0., T * .05)), f = vn(q * 3.4 + a * 2.6 - vec3(T * .16, T * .05, 0.)); float r = pow(1. - abs(f * 2. - 1.), 7.); glow = mix(uA, uB, vn(q * 1.3 + T * .07)) * r * 1.5; base *= .55 + .5 * a;',
  nebula: 'vec3 q = vOP * .1; float a = vn(q * 1.7 + T * .03), f = vn(q * 4. + a * 3. + vec3(0., T * .04, 0.)); glow = mix(uA, uB, a) * pow(f, 3.) * 1.15; vec3 c = floor(vOP * 3.2); float s = h31(c); vec3 o = fract(vOP * 3.2) - .5; glow += vec3(1.) * step(.955, s) * smoothstep(.3, .0, length(o)) * (.55 + .45 * sin(T * (1. + s * 3.) + s * 60.)) * 1.4;',
  pulse: 'float w = .5 + .5 * sin(T * 1.7 - vOP.x * .16 + vn(vOP * .2) * 4.); glow = mix(uB, uA, w) * cM * (.18 + 1.1 * w * w);',
  react: 'float w = .12 + H * 1.5 * (.75 + .25 * sin(T * 9. + vOP.x * .4)); glow = mix(uB, uA, clamp(H * 1.3, 0., 1.)) * cM * w;',
  irid: 'vec3 V = normalize(vViewPosition); float f = 1. - abs(dot(normalize(vNormal), V)); float h = f * 1.35 + vn(vOP * .12 + T * .04) * .8 + cM * .15; vec3 k = .5 + .5 * cos(6.2832 * (h + vec3(0., .33, .67))); base = mix(base, base * .35 + mix(uA, uB, vn(vOP * .09)) * .22 + k * .5, uK);',
  gem: 'vec3 V = normalize(vViewPosition); float f = abs(dot(normalize(vNormal), V)); float s = sin(cM * 40. + f * 7. + T * .8); glow = mix(uB, uA, cM) * pow(max(s, 0.), 18.) * .9; base *= .75 + .5 * fract(cM * 5.3 + f);',
  ember: 'vec3 q = vOP * vec3(.2, .16, .2); float a = vn(q * 2. - vec3(0., T * .5, 0.)), f = vn(q * 5. + a * 2. - vec3(0., T * .9, 0.)) * .6 + a * .4; float e = smoothstep(.5, .78, f); glow = mix(uB, uA, e) * e * 1.6; base *= .5 + .5 * a;',
  arc: 'vec3 q = vOP * .16; float a = vn(q * 2. + T * .6), f = vn(q * 4.5 + a * 1.6 + vec3(T * .35, -T * .2, 0.)), r = pow(1. - abs(f * 2. - 1.), 22.); glow = mix(uB, uA, r) * r * (1. + 1.2 * step(.8, h31(vec3(floor(T * 7.), 1., 2.))));'
};
/* additions to the forge shader for one finish: declarations, code that runs before edges wear through, code for the glow, uniforms */
export function shade3(c, FX) {
  const an = ANIM[c.an] ? c.an : '', s = 1 / (c.cm || 16);
  return { key: 'c' + an, uni: { uCam: { value: tex(c) }, uCs: { value: s }, uCm: { value: c.m == null ? -1 : c.m }, uCr: { value: c.r == null ? -1 : c.r }, uA: { value: new Color('#' + (c.g || ['ffffff'])[0]) }, uB: { value: new Color('#' + (c.g || ['', 'ffffff'])[1]) }, uK: { value: c.k == null ? .8 : c.k }, uT: FX.uT, uHot: FX.uHot },
    dec: 'varying vec3 vON; uniform sampler2D uCam; uniform float uCs, uCm, uCr, uK, uT, uHot; uniform vec3 uA, uB; vec3 cGlow = vec3(0.);\n',
    body: `{ vec3 w3 = pow(abs(normalize(vON)), vec3(10.)); w3 /= w3.x + w3.y + w3.z; vec3 q3 = vOP * uCs; vec4 c4 = texture2D(uCam, q3.zy) * w3.x + texture2D(uCam, q3.xz + .37) * w3.y + texture2D(uCam, q3.xy) * w3.z; vec3 base = c4.rgb * (uCm > .6 ? .92 : .66), glow = vec3(0.); float cM = c4.a, T = uT, H = uHot; ${an ? ANIM[an] : ''} diffuseColor.rgb = base; if (uCm >= 0.) metalnessFactor = uCm; else metalnessFactor *= .35; if (uCr >= 0.) roughnessFactor *= uCr / max(.05, roughness); else roughnessFactor = max(roughnessFactor, .58); cGlow = glow; }`,
    glow: 'totalEmissiveRadiance += cGlow;' };
}
