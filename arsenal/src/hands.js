/* hands.js — one continuous human hand, bare or gloved. A left hand is modelled (palm faces +z, fingers point +x, index finger on top); the right hand is its mirror.
   The skin is grown once from a distance field (bones, tendons, pads, web, knuckles, glove panels), then bent by 16 joints. Every joint has a half-way helper so knuckles stay round.
   fit() closes each finger on the real triangles of the weapon until it touches. Lengths in cm. */
import { BufferGeometry, BufferAttribute, Mesh, Group, Matrix4, Vector3, Quaternion, MeshStandardMaterial, Color } from 'three';
import { patch } from './forge.js';
/* pose: palm depth o, finger root shift b, four fingers × three joint angles (0 = straight, + = closing), thumb = three directions */
const P = (o, b, f, t) => ({ o, b, f: f.flat(), t: t.flat() }), A = (a) => [a, a, a, a];
export const HP = {
  wrap: P(2.5, 0, [[.7, 1.2, .7], [.75, 1.32, .85], [.8, 1.36, .9], [.84, 1.4, .9]], [[-.1, .25, .96], [.55, .15, .82], [1, .05, -.05]]),
  trig: P(2.5, 0, [[.5, .62, .5], [.78, 1.35, .9], [.78, 1.38, .92], [.74, 1.4, .95]], [[-.05, .35, .93], [.75, .2, .62], [1, -.05, -.05]]),
  sel: P(2.5, 0, [[.2, .25, .15], [.78, 1.35, .9], [.78, 1.38, .92], [.74, 1.4, .95]], [[.1, .8, .58], [.75, .5, .35], [.95, -.25, .1]]),
  cup: P(1.9, .7, [[1.2, .42, .2], [1.3, .42, .22], [1.34, .45, .25], [1.3, .52, .3]], [[-.4, .4, .82], [-.05, .5, .86], [.1, .55, .82]]),
  cupf: P(1.9, .7, [[1.2, .42, .2], [1.3, .42, .22], [1.34, .45, .25], [1.3, .52, .3]], [[-.25, .8, .55], [.02, .97, .26], [.08, .99, .06]]),
  fist: P(1.7, 0, A([1.1, 1.6, 1.1]), [[.3, .1, .95], [.9, -.3, .3], [.6, -.75, 0]]),
  pinch: P(3, 0, [[.75, .95, .45], [.95, 1.15, .7], [1.15, 1.45, 1], [1.2, 1.5, 1.05]], [[.45, .1, .88], [.85, -.1, .5], [.98, -.18, .1]]),
  open: P(1.6, .3, [[.16, .22, .12], [.12, .2, .12], [.16, .24, .15], [.24, .3, .18]], [[.3, .92, .2], [.62, .76, .16], [.8, .58, .1]]),
  reach: P(2.2, .2, [[.34, .5, .3], [.38, .58, .34], [.44, .64, .38], [.5, .7, .42]], [[.2, .7, .68], [.6, .58, .5], [.86, .34, .3]]),
  over: P(2.1, .5, [[.85, .7, .38], [.92, .75, .4], [.96, .78, .42], [1, .82, .46]], [[-.3, .35, .88], [.1, .3, .95], [.3, .2, .93]]),
  hook: P(2.4, .2, [[.5, 1.4, 1], [.55, 1.5, 1.1], [.62, 1.52, 1.1], [.7, 1.5, 1.1]], [[.1, .5, .86], [.6, .4, .68], [.9, .2, .3]]),
  draw: P(2.2, .2, [[.42, 1.45, .95], [.46, 1.5, 1], [.62, 1.35, .9], [.78, 1.2, .8]], [[.35, .6, .7], [.8, .5, .34], [.96, .26, .05]]),
  rake: P(2.2, .1, [[.95, .75, .5], [1, .8, .5], [1.05, .85, .55], [1.1, .9, .6]], [[.12, .72, .68], [.22, .84, .5], [.3, .88, .36]]),
  slap: P(1.5, .1, [[.1, .14, .1], [.08, .12, .08], [.1, .14, .1], [.16, .18, .12]], [[.5, .66, .55], [.82, .5, .25], [.93, .34, .1]]),
  press: P(2, .2, [[.5, .7, .4], [.6, .85, .5], [.7, .95, .55], [.8, 1, .6]], [[.35, .5, .78], [.8, .35, .48], [.97, .2, .1]]),
  push: P(2.6, .1, [[.62, .9, .5], [.85, 1.1, .7], [1.05, 1.3, .9], [1.15, 1.4, .95]], [[.5, .35, .78], [.92, .1, .36], [.99, -.02, .1]]),
  palm: P(1.4, .2, [[.12, .26, .16], [.1, .24, .16], [.14, .28, .18], [.22, .34, .2]], [[.3, .8, .5], [.66, .7, .25], [.84, .52, .12]]),
  magp: P(2.1, .1, [[.8, 1.05, .6], [.85, 1.15, .7], [.95, 1.3, .8], [1.05, 1.4, .9]], [[.1, .5, .86], [.6, .25, .74], [.92, .1, .36]]),
  rest: P(2.4, .2, [[.3, .45, .3], [.35, .5, .35], [.4, .55, .38], [.45, .6, .4]], [[.2, .55, .8], [.6, .4, .68], [.85, .25, .45]]) };
/* how the hand is turned in weapon space for each way of holding (columns: where +x, +y, +z of the left hand go) */
const Qb = (x, y, z) => new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(...x), new Vector3(...y), new Vector3(...z)));
const ortho = (x, z) => { const X1 = new Vector3(...x).normalize(), Z1 = new Vector3(...z); Z1.addScaledVector(X1, -Z1.dot(X1)).normalize(); const Y1 = new Vector3().crossVectors(Z1, X1); return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(X1, Y1, Z1)); };
export const HQ = { side: new Quaternion(), under: Qb([0, 0, 1], [1, 0, 0], [0, 1, 0]), over: Qb([0, 0, 1], [-1, 0, 0], [0, -1, 0]), back: Qb([0, 1, 0], [0, 0, 1], [1, 0, 0]), rover: Qb([0, 0, -1], [-1, 0, 0], [0, 1, 0]), load: ortho([.72, .62, .3], [-.42, .74, .52]), rakeL: ortho([-.06, .86, .5], [.02, -.45, .88]), rakeT: ortho([-.08, .42, .9], [.03, -.88, .42]), rakeR: ortho([-.06, .86, -.5], [.02, .45, .88]), slap: ortho([.34, -.12, .93], [.1, -.98, -.12]), uhook: ortho([.1, .45, .88], [-.15, .86, -.42]), runder: Qb([0, 0, -1], [1, 0, 0], [0, -1, 0]) };
/* ---------- skeleton (straight, slightly spread: the shape the skin is grown in) ---------- */
const LEN = [[3.5, 2.35, 2.05], [3.8, 2.6, 2.15], [3.5, 2.4, 2.05], [2.75, 1.85, 1.75]], RX = [2.05, 2.35, 1.95, 1.2], RY = [2.78, .93, -.98, -2.72], SPL = [.2, .06, -.09, -.27], REST = [.03, 0, -.03, -.07];
const RAD = [[1, .87, .79, .64], [1.02, .9, .81, .66], [.97, .85, .77, .62], [.86, .74, .67, .54]], TB = new Vector3(-4.7, 1.9, .55), TL = [4.1, 3, 2.55], TR = [1.35, 1.12, .98, .74], TD = new Vector3(.6, .74, .3).normalize(), T0 = new Vector3(-3.1, 2.5, 1.1), WX = -7.1;
const v = () => new Vector3(), smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const fdir = SPL.map((a) => [Math.cos(a), Math.sin(a), 0]);
/* thumb frame while growing: X along it, Z toward the pad side */
const TX = TD.clone(), TZ = new Vector3(.35, -.62, .7).addScaledVector(TX, -new Vector3(.35, -.62, .7).dot(TX)).normalize(), TY = new Vector3().crossVectors(TZ, TX);
/* rounded cone between two points on a chain: distance and position along it */
const cone = (px, py, pz, ax, ay, az, dx, dy, dz, L, r0, r1) => { px -= ax; py -= ay; pz -= az; const t = Math.max(0, Math.min(L, px * dx + py * dy + pz * dz)), x = px - dx * t, y = py - dy * t, z = pz - dz * t; return Math.sqrt(x * x + y * y + z * z) - (r0 + (r1 - r0) * t / L); };
const ell = (x, y, z, a, b, c) => { const k0 = Math.sqrt(x * x / a / a + y * y / b / b + z * z / c / c), k1 = Math.sqrt(x * x / a ** 4 + y * y / b ** 4 + z * z / c ** 4); return k1 < 1e-6 ? -Math.min(a, b, c) : k0 * (k0 - 1) / k1; };
const box = (x, y, z, a, b, c, r) => { const qx = Math.abs(x) - a + r, qy = Math.abs(y) - b + r, qz = Math.abs(z) - c + r; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(0, Math.max(qx, qy, qz)) - r; };
/* st: 0 tactical glove · 1 fingerless glove · 2 bare hand */
function field(st) {
  const th = st === 2 ? 0 : .1; let who = 0, along = 0, pad = 0, lat = 0;
  const f = (x, y, z, tag) => {
    /* palm: narrower and thicker at the wrist, a shallow hollow in the middle */
    const u = Math.max(0, Math.min(1, (x + 7) / 9)), hw = 2.55 + 1.15 * Math.sin(u * 1.5), ht = 1.28 - .36 * u; let d = box(x + 2.6, y - .1, z + .1, 4.6, hw, ht, .95);
    d = smin(d, ell(x + 3.5, y - 1.75, z - .75, 2.9, 1.5, 1.2), .8); d = smin(d, ell(x + 3.6, y + 2, z - .55, 3.1, 1.25, 1.1), .7); d = smin(d, ell(x - .9, y, z - .45, 1.1, 3.4, .85), .6); d = Math.max(d, -(ell(x + 1.9, y + .1, z - 2.35, 2.6, 1.7, 1.45) + .1));
    /* wrist and the start of the forearm */
    { const t = Math.max(0, Math.min(1, (-x - 6) / 6)), e = Math.max(0, Math.min(1, (x + 7.5) / 4)), w = Math.sqrt(((y - .05) / (2.55 + t * .3)) ** 2 + (z / (1.8 + t * .35 - e * .75)) ** 2), q = Math.max((w - 1) * 1.8, x + 2.6, -x - 13.4); d = smin(d, q, 1.4); }
    let best = d, id = 0, ta = 0, df = 1e9; if (tag) { who = x < WX ? 6 : 0; along = x < WX ? (WX - x) : x; pad = z; lat = y; }
    for (let i = 0; i < 4; i++) {
      const D = fdir[i], L = LEN[i], R = RAD[i], rx = x - RX[i], ry = y - RY[i], T = L[0] + L[1] + L[2], t = rx * D[0] + ry * D[1]; if (t < -2.4) continue; const la = -rx * D[1] + ry * D[0]; let c = 1e9, s = 0;
      const flat = 1 + .1 * Math.max(0, Math.min(1, t)); /* a finger is a little wider than deep */
      for (let j = 0; j < 3; j++) { const bulge = 0; c = smin(c, cone(t, la / 1, z * flat, s, 0, 0, 1, 0, 0, L[j], R[j] + bulge, R[j + 1]), .25); s += L[j]; }
      /* knuckles on the back, soft pads on the palm side */
      c = smin(c, Math.hypot(t - .05, la, z + .3) - R[0] * .92, .5); c = smin(c, Math.hypot(t - L[0], la, z + .12) - R[1] * 1.0, .3); s = 0; for (let j = 0; j < 3; j++) { c = smin(c, ell(t - s - L[j] * .52, la, z - R[j] * .3, L[j] * .42, R[j] * .82, R[j] * .86), .3); s += L[j]; }
      const cut = st === 1 ? L[0] + L[1] * .42 : 1e9, g = st === 2 ? 0 : t < cut ? th : 0; c -= g; if (st === 1 && Math.abs(t - cut + .12) < .5) c -= .09 * Math.max(0, 1 - ((t - cut + .12) / .22) ** 2);
      /* tactical glove: shell over each knuckle and a panel on the first bone */
      if (st === 0) { c = Math.min(c, Math.max(ell(t - .05, la, z + .62, 1.25, .92, .72), -(z + .2)) + .0); c = smin(c, box(t - L[0] * .56, la, z + R[0] * .86, L[0] * .24, .55, .2, .16), .12); }
      if (c < df) { df = c; if (tag) { along = 0; let a = t, q = 0; for (let j = 0; j < 3; j++) { if (a > L[j] && j < 2) { a -= L[j]; q = j + 1; } else break; } ta = q + a / L[q]; id = i + 1; pad = z; lat = la; } }
      best = c < 1.6 && best < 1.6 ? smin(best, c, t < 1.5 ? .7 : .05) : Math.min(best, c);
    }
    { const rx = x - TB.x, ry = y - TB.y, rz = z - TB.z, t = rx * TX.x + ry * TX.y + rz * TX.z, a = rx * TY.x + ry * TY.y + rz * TY.z, b = rx * TZ.x + ry * TZ.y + rz * TZ.z; let c = 1e9, s = 0; for (let j = 0; j < 3; j++) { c = smin(c, cone(t, a, b * 1.08, s, 0, 0, 1, 0, 0, TL[j], TR[j], TR[j + 1]), .3); s += TL[j]; } c = smin(c, ell(t - TL[0] - TL[1] - TL[2] * .45, a, b - .28, 1.25, .86, .72), .3); c = smin(c, Math.hypot(t - TL[0], a, b + .2) - 1.06, .4); const cut = st === 1 ? TL[0] + TL[1] * .62 : 1e9; c -= st === 2 ? 0 : t < cut ? th : 0; if (st === 1 && Math.abs(t - cut + .12) < .5) c -= .09 * Math.max(0, 1 - ((t - cut + .12) / .22) ** 2);
      if (tag && c < Math.min(df, d) - (t < TL[0] ? 0 : 0)) { let q = 0, e = t; for (let j = 0; j < 3; j++) { if (e > TL[j] && j < 2) { e -= TL[j]; q = j + 1; } else break; } ta = q + e / TL[q]; id = 5; df = c; const m = Math.max(0, Math.min(1, (ta - .55) / .7)), e2 = m * m * (3 - 2 * m); pad = z * (1 - e2) + b * e2; lat = a; } best = smin(best, c, t < TL[0] + .6 ? 1.5 : .12); }
    if (st !== 2) { /* wrist strap */ const w = Math.sqrt(((y - .05) / 2.78) ** 2 + (z / 2.06) ** 2); best = Math.min(best, Math.max((w - 1.06) * 2, Math.abs(x + 7.7) - .95)); if (st === 0) best = smin(best, box(x + 1.4, y - .2, z + 1.02, 1.9, 2.5, .22, .2), .2); }
    if (tag) { if (id && df < d + .25) { who = id; along = ta; } else { who = x < WX ? 6 : 0; along = x < WX ? WX - x : x; pad = z; lat = y; } } return best;
  };
  f.tag = () => [who, along, pad, lat]; return f;
}
/* surface nets over a sparse grid */
function grow(st, c) {
  const f = field(st), x0 = -13.6, y0 = -5, z0 = -2.6, nx = Math.ceil(25.4 / c), ny = Math.ceil(15 / c), nz = Math.ceil(7.2 / c), sx = nx + 1, sxy = sx * (ny + 1), G = new Float32Array(sxy * (nz + 1)).fill(9), B = 4;
  for (let k = 0; k <= nz; k += B) for (let j = 0; j <= ny; j += B) for (let i = 0; i <= nx; i += B) { const h = (B - 1) / 2; if (f(x0 + (i + h) * c, y0 + (j + h) * c, z0 + (k + h) * c) > B * c * 1.25) continue; for (let r = k; r < Math.min(nz + 1, k + B); r++) for (let q = j; q < Math.min(ny + 1, j + B); q++) for (let p = i; p < Math.min(nx + 1, i + B); p++) G[r * sxy + q * sx + p] = f(x0 + p * c, y0 + q * c, z0 + r * c); }
  const id = new Int32Array(G.length).fill(-1), pos = [], ix = [], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], O = [0, 1, sx, sx + 1, sxy, sxy + 1, sxy + sx, sxy + sx + 1];
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const b = k * sxy + j * sx + i; let m = 0; for (let q = 0; q < 8; q++) if (G[b + O[q]] < 0) m |= 1 << q; if (!m || m === 255) continue; let X = 0, Y = 0, Z = 0, n = 0; for (const [a, e] of E) { const A1 = G[b + O[a]], B1 = G[b + O[e]]; if (A1 < 0 === B1 < 0) continue; const t = A1 / (A1 - B1); X += (a & 1) + ((e & 1) - (a & 1)) * t; Y += (a >> 1 & 1) + ((e >> 1 & 1) - (a >> 1 & 1)) * t; Z += (a >> 2) + ((e >> 2) - (a >> 2)) * t; n++; } id[b] = pos.length / 3; pos.push(x0 + (i + X / n) * c, y0 + (j + Y / n) * c, z0 + (k + Z / n) * c); }
  for (let k = 1; k < nz; k++) for (let j = 1; j < ny; j++) for (let i = 1; i < nx; i++) { const b = k * sxy + j * sx + i, a = G[b] < 0; const q = (o, u, w) => { if (a === G[b + o] < 0) return; const p = id[b - u - w], r = id[b - w], s = id[b], t = id[b - u]; if (p < 0 || r < 0 || s < 0 || t < 0) return; a ? ix.push(p, r, s, p, s, t) : ix.push(p, s, r, p, t, s); }; q(1, sx, sxy); q(sx, sxy, 1); q(sxy, 1, sx); }
  const N = pos.length / 3, nor = new Float32Array(N * 3), tag = new Float32Array(N * 4), e = .06; for (let i = 0; i < N; i++) { let x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; for (let r = 0; r < 2; r++) { const d = f(x, y, z), a = f(x + e, y, z) - d, b = f(x, y + e, z) - d, g = f(x, y, z + e) - d, l = Math.hypot(a, b, g) || 1; if (r === 0 && Math.abs(d) < c) { x -= a / l * d * .8; y -= b / l * d * .8; z -= g / l * d * .8; } nor[i * 3] = a / l; nor[i * 3 + 1] = b / l; nor[i * 3 + 2] = g / l; } pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; f(x, y, z, 1); tag.set(f.tag(), i * 4); }
  /* skin weights, first by joint, then spread over the surface so nothing tears between thumb, palm and wrist. By joint: parent → half-way helper → child across every joint. Bones: 0 palm · 1+2k helper, 2+2k child of joint k (12 finger, 3 thumb, wrist) */
  const bi = new Uint8Array(N * 2), bw = new Float32Array(N); for (let i = 0; i < N; i++) {
    const w = tag[i * 4], s = tag[i * 4 + 1]; let a = 0, b = 0, m = 0; const at = (q, J, par) => { /* q = cm past joint J */ const W = 1; if (q <= -W) return 0; const t = q / W; if (t < 0) { a = par; b = 1 + 2 * J; m = t + 1; } else if (t < 1) { a = 1 + 2 * J; b = 2 + 2 * J; m = t; } else { a = b = 2 + 2 * J; m = 1; } m = m * m * (3 - 2 * m); return 1; };
    if (w >= 1 && w <= 5) { const k = w - 1, L = k < 4 ? LEN[k] : TL, j = Math.min(2, Math.max(0, Math.floor(s))), t = (s - j) * L[j]; const J = k * 3; at(t * (j ? 1.45 : k === 4 ? .62 : 1), J + j, j ? 2 * (J + j) : 0); if (j < 2 && t > L[j] * .5) at((t - L[j]) * 1.45, J + j + 1, 2 + 2 * (J + j)); } else if (w === 6) at((s - .6) * .42, 15, 0); else at((-s + WX - .6) * .42, 15, 0);
    bi[i * 2] = a; bi[i * 2 + 1] = b; bw[i] = m; }
  let W0 = new Float32Array(N * 33), W1 = new Float32Array(N * 33); const deg = new Float32Array(N); for (let i = 0; i < N; i++) { W0[i * 33 + bi[i * 2]] += 1 - bw[i]; W0[i * 33 + bi[i * 2 + 1]] += bw[i]; } for (let i = 0; i < ix.length; i++) deg[ix[i]] += 2;
  for (let it = 0; it < 9; it++) { W1.fill(0); for (let t = 0; t < ix.length; t += 3) { const a = ix[t] * 33, b = ix[t + 1] * 33, g = ix[t + 2] * 33; for (let q = 0; q < 33; q++) { const x = W0[a + q], y = W0[b + q], z = W0[g + q]; if (x || y || z) { W1[a + q] += y + z; W1[b + q] += x + z; W1[g + q] += x + y; } } } for (let i = 0; i < N; i++) { const w = tag[i * 4], s = tag[i * 4 + 1], k = w >= 1 && w <= 4 && s > .55 || w === 5 && s > 1.4 ? (it < 2 ? .4 : 0) : .7; for (let q = 0; q < 33; q++) W1[i * 33 + q] = W0[i * 33 + q] * (1 - k) + W1[i * 33 + q] / (deg[i] || 1) * k; } const t = W0; W0 = W1; W1 = t; }
  const b4 = new Uint8Array(N * 4), w4 = new Float32Array(N * 4); for (let i = 0; i < N; i++) { let sum = 0; for (let k = 0; k < 4; k++) { let m = 0, at = 0; for (let q = 0; q < 33; q++) if (W0[i * 33 + q] > m) { m = W0[i * 33 + q]; at = q; } b4[i * 4 + k] = at; w4[i * 4 + k] = m; sum += m; W0[i * 33 + at] = 0; } for (let k = 0; k < 4; k++) w4[i * 4 + k] /= sum || 1; }
  return { N, p: new Float32Array(pos), n: nor, tag, b4, w4, ix: N > 65535 ? new Uint32Array(ix) : new Uint16Array(ix) };
}
const CACHE = {}, skin = (st, c) => CACHE[st + '|' + c] || (CACHE[st + '|' + c] = grow(st, c));
/* ---------- look: fabric, leather, stitching, skin, nails; everything follows the hand's own coordinates ---------- */
export const TONES = [0xe0b294, 0xc68f6a, 0x9a6a48, 0x66432f], GLOVE = { st: 0, tone: 1 };
const HU = { uSt: { value: 0 }, uTone: { value: new Color(TONES[1]) } }; let HM = null;
export function handMat() {
  if (HM) return HM; const m = new MeshStandardMaterial({ color: 0xffffff, roughness: .8, metalness: 0 }); m.name = 'hand'; patch(m, 0); const f0 = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => { f0(sh, r); Object.assign(sh.uniforms, HU); sh.vertexShader = 'attribute vec3 bp; attribute vec4 fa; varying vec3 vB; varying vec4 vF;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vB = bp; vF = fa;');
    const LOOK = `varying vec3 vB; varying vec4 vF; uniform float uSt; uniform vec3 uTone; float hH = 0.; float hR = .8;
float ln(float x, float w){ return 1. - smoothstep(w * .5, w * 1.5, abs(x)); }
vec3 hand(out float H, out float R){ float id = floor(vF.x + .5), t = vF.y, pd = vF.z, la = vF.w; bool fin = id > .5 && id < 5.5; float j = fract(t), n1 = vn(vB * 1.3), n2 = vn(vB * 5.), n3 = vn(vB * 17.); H = 0.;
 float cut = id > 4.5 ? 1.6 : 1.4; bool sk = uSt > 1.5 || (uSt > .5 && fin && t > cut);
 if (sk) { vec3 c = uTone; c *= .9 + .16 * n1 + .1 * n2; float jn = fin ? max(ln(j, .09), ln(j - 1., .09)) * step(.5, t) : 0.; float back = smoothstep(.1, -.4, pd);
  c = mix(c, c * vec3(1.12, .74, .68), .32 * jn * back + .25 * smoothstep(.2, .9, pd) * (.6 + .4 * n1) + (fin ? .3 * smoothstep(2.5, 3., t) : 0.));
  float cr = 0.; if (fin) { float q = min(abs(j), abs(1. - j)); cr = (ln(q, .012) + .7 * ln(q - .05, .01) + .5 * ln(q - .09, .009)) * step(.4, t) * step(t, 2.7) * (.5 + .5 * n2); } else { cr = .7 * ln(vB.y - 1.2 + .25 * vB.x + .06 * vB.x * vB.x, .05) * step(0., pd) + .6 * ln(vB.x + 7.1 + .1 * sin(vB.y * 2.), .06); }
  H -= .022 * cr; c *= 1. - .2 * cr; H += .005 * n3 + .012 * n2; R = .56 + .14 * n2 + .08 * smoothstep(0., .8, pd);
  if (!fin && pd < -.3) { float ve = ln(vB.y - .9 - .35 * sin(vB.x * .8), .16) + ln(vB.y + 1.1 - .3 * sin(vB.x * .7 + 1.), .15); H += .035 * ve; c = mix(c, c * vec3(.86, .93, .98), .3 * ve); }
  if (fin && t > 2.4) { vec2 q = vec2((t - 2.74) / .2, la / (id > 4.5 ? .62 : .5)); float e = pow(abs(q.x), 3.5) + pow(abs(q.y), 3.5), nl = (1. - smoothstep(.82, 1., e)) * smoothstep(-.2, -.38, pd); vec3 nc = mix(uTone * vec3(1.12, .93, .88), vec3(.62, .42, .34), .4); nc = mix(nc, vec3(.62, .52, .42), smoothstep(.7, .84, q.x)); c = mix(c, nc, nl); R = mix(R, .3, nl); H += .035 * nl - .05 * (smoothstep(.75, .98, e) - smoothstep(1., 1.3, e)) * smoothstep(-.1, -.3, pd); }
  return c; }
 /* glove */ bool strap = !fin && vB.x < -6.75 && vB.x > -8.65; float of = .15 * (fin ? 1. - smoothstep(id > 4.5 ? 1. : 0., id > 4.5 ? 1.5 : .6, t) : 1.), fw = length(fwidth(vB)), palm = smoothstep(.12, .3, pd + of), wv = sin((vB.x + vB.y) * 40.) * sin((vB.x - vB.y) * 40.) * smoothstep(.055, .02, fw); vec3 cl = vec3(.036, .039, .038) * (.92 + .16 * n1), lt = vec3(.062, .046, .032) * (.8 + .4 * n1) * (.85 + .3 * n3), c = mix(cl, lt, palm); R = mix(.95, .66 + .16 * n2, palm); H += mix(.006 * wv, .006 * n3 + .02 * vn(vB * 7.), palm);
 float sm1 = pd + of - .21; H -= .04 * ln(sm1, .035); float st1 = ln(sm1 - .1, .022) * smoothstep(-.2, .3, sin((fin ? t * 28. : vB.x * 11.))); c = mix(c, vec3(.17, .15, .11), .75 * st1); H += .015 * st1;
 if (fin) { float q = min(j, 1. - j); H -= .03 * (ln(q - .02, .014) + ln(q - .09, .012)) * (1. - palm) * step(.5, t); if (uSt < .5) { float kn = (1. - smoothstep(.2, .34, abs(t - .02))) * smoothstep(-.34, -.55, pd); float pn = (1. - smoothstep(.22, .25, abs(t - .56))) * smoothstep(-.62, -.74, pd) * step(t, 1.); float k = max(kn, pn); c = mix(c, vec3(.022, .023, .025), k); R = mix(R, .5 + .1 * n2, k); H = mix(H, .012 * n3, k); if (t > 2.55 && pd > .1) { c *= 1.35; H += .02 * sin(t * 90.) * smoothstep(.06, .03, fw); } } else if (abs(t - cut + .05) < .06) { c *= .7; H += .02; } }
 else if (strap) { c = vec3(.04, .042, .044) * (.85 + .3 * n2); H = .02 * sin(vB.y * 26.) * .4 + .015 * n3; R = .9; float e = min(abs(vB.x + 6.85), abs(vB.x + 8.55)); c = mix(c, vec3(.13, .12, .1), ln(e - .12, .03) * smoothstep(-.2, .3, sin(vB.y * 14. + vB.z * 14.))); if (pd < -1. && abs(vB.y - .4) < 1.) { c *= .55; R = .6; } }
 else if (vB.x < -8.6) { c = cl * .85; H = .02 * sin(vB.x * 9.); } else if (uSt < .5 && pd < -.98 && vB.x > -3.4 && vB.x < .6 && abs(vB.y - .2) < 2.6) { c = vec3(.026, .027, .029); R = .55; H = .01 * n3 - .05 * (ln(vB.y - 1.1, .05) + ln(vB.y + .7, .05)); }
 return c; }
`;
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', LOOK + 'void main() {').replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb = hand(hH, hR);').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = hR;').replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
 { vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); float a = dFdx(hH) * .01, b = dFdy(hH) * .01; vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 g = sign(dt) * (a * r1 + b * r2); float fw = length(fwidth(vB)); normal = normalize(mix(normal, normalize(abs(dt) * normal - g), smoothstep(.5, .08, fw))); }`); };
  m.customProgramCacheKey = () => 'forgehand2'; return (HM = m);
}
/* ---------- the hand ---------- */
const B0 = (m) => m.elements;
const X = v(), Y = v(), Z = v(), T = v(), D = v(), q0 = new Quaternion(), q1 = new Quaternion(), M = new Matrix4(), ONE = new Vector3(1, 1, 1), BX = new Vector3(1, 0, 0);
export class Hand {
  constructor(side, hi) {
    this.side = side; this.hi = hi; this.g = new Group(); this.B = Array.from({ length: 33 }, () => new Matrix4()); this.I = []; this.cur = Float32Array.from(this.vec('wrap')); this.wrist = v(); this.fore = new Vector3(-1, 0, 0); this.fl = v(); this.mesh = null; this.st = -1;
    /* resting frames, inverted */
    const I = this.I; I[0] = new Matrix4(); for (let f = 0; f < 4; f++) { let s = 0; const c = fdir[f]; for (let j = 0; j < 3; j++) { M.makeBasis(X.set(c[0], c[1], 0), Y.set(-c[1], c[0], 0), Z.set(0, 0, 1)).setPosition(RX[f] + c[0] * s, RY[f] + c[1] * s, 0); I[2 + 2 * (f * 3 + j)] = I[1 + 2 * (f * 3 + j)] = M.clone().invert(); s += LEN[f][j]; } }
    { let s = 0; for (let j = 0; j < 3; j++) { M.makeBasis(TX, TY, TZ).setPosition(TB.x + TX.x * s, TB.y + TX.y * s, TB.z + TX.z * s); I[25 + 2 * j] = I[26 + 2 * j] = M.clone().invert(); s += TL[j]; } } I[31] = I[32] = new Matrix4().makeTranslation(-WX, 0, 0); this.qT = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(TX, TY, TZ)); this.style(GLOVE.st); this.set('wrap');
  }
  style(st) { if (st === this.st) return; this.st = st; HU.uSt.value = st; HU.uTone.value.set(TONES[GLOVE.tone]); const S = this.S = skin(st, this.hi > 1 ? .27 : .33), g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(S.N * 3), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(S.N * 3), 3)); g.setAttribute('bp', new BufferAttribute(S.p, 3)); g.setAttribute('fa', new BufferAttribute(S.tag, 4)); g.setAttribute('uv', new BufferAttribute(new Float32Array(S.N * 2), 2)); g.setAttribute('wear', new BufferAttribute(new Float32Array(S.N), 1)); let ix = S.ix; if (this.side < 0) { ix = S.ix.slice(); for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } } g.setIndex(new BufferAttribute(ix, 1)); if (this.mesh) { this.mesh.geometry.dispose(); this.mesh.geometry = g; } else { const e = this.mesh = new Mesh(g, handMat()); e.frustumCulled = false; e.castShadow = e.receiveShadow = true; e.layers.enable(1); e.userData.part = 'hand'; this.g.add(e); } this.fl.set(9, 9, 9); this.cur && this.build(); }
  vec(k) { if (typeof k !== 'string') return k; const p = HP[k] || HP.wrap; return [p.o, p.b, ...p.f, ...p.t]; }
  set(k) { this.cur.set(this.vec(k)); this.build(); }
  /* move the joints toward a pose; r = share of the way this frame. Outer joints follow the inner ones a little later */
  to(k, r, wig = 0) { const t = this.vec(k), c = this.cur; let d = 0; for (let i = 0; i < c.length; i++) { const e = t[i] - c[i], l = i > 1 && i < 14 ? [1.15, 1, .86][(i - 2) % 3] * [1.08, 1, .95, .9][(i - 2) / 3 | 0] : 1; c[i] += e * Math.min(1, r * l); d += Math.abs(e); } { const e = (this.lift || 0) - (this.lf || 0); this.lf = (this.lf || 0) + e * Math.min(1, r * 1.1); d += Math.abs(e); } if (d > .004 || wig || this.wig) this.dirty = 1; this.wig = wig; }
  /* bone frames for a pose vector */
  bones(c, wig = 0) {
    const B = this.B, o = c[0], b = c[1]; B[0].makeTranslation(0, 0, -o);
    for (let f = 0; f < 4; f++) { let a = 0, pa = 0; T.set(RX[f] + b, RY[f], -o); const s0 = REST[f] * 1.6 + (f ? 0 : this.lf || 0); for (let j = 0; j < 3; j++) { pa = a; a += c[2 + f * 3 + j] + (wig && j < 2 ? wig * Math.sin(f * 1.3 + j) : 0); const sp = s0 * Math.max(0, 1 - a * .7); for (let h = 0; h < 2; h++) { const g = h ? a : (pa + a) / 2, C = Math.cos(sp), S = Math.sin(sp); X.set(Math.cos(g) * C, S, Math.sin(g) * C); Z.set(-Math.sin(g), 0, Math.cos(g)); Y.crossVectors(Z, X); B[1 + h + 2 * (f * 3 + j)].makeBasis(X, Y, Z).setPosition(T); } T.addScaledVector(X, LEN[f][j]); } }
    /* thumb: directions of the three bones; it rolls toward the fingers as it closes */
    D.set(c[14], c[15], c[16]).normalize().multiplyScalar(3.1).add(T0).sub(TB).normalize(); T.copy(TB); T.z -= o; let pq = this.pq || (this.pq = new Quaternion()); pq.copy(this.qT); for (let j = 0; j < 3; j++) { if (j) D.set(c[14 + j * 3], c[15 + j * 3], c[16 + j * 3]).normalize(); X.copy(TX); q0.setFromUnitVectors(X, D).multiply(this.qT); q0.multiply(q1.setFromAxisAngle(BX, .35)); q1.copy(pq).slerp(q0, .5); B[25 + 2 * j].compose(T, q1, ONE); B[26 + 2 * j].compose(T, q0, ONE); pq.copy(q0); T.addScaledVector(D, TL[j]); }
    /* wrist: the forearm end follows the arm */
    T.set(WX, 0, -o); q0.setFromUnitVectors(X.set(-1, 0, 0), D.copy(this.fore).normalize()); q1.identity().slerp(q0, .5); B[31].compose(T, q1, ONE); B[32].compose(T, q0, ONE);
  }
  /* highest point of the four fingertips for a pose, once the hand is turned by q and put at p */
  tipY(c, q, p) { this.bones(this.vec(c)); let y = -1e9; for (let f = 0; f < 4; f++) for (const h of [0, 1]) { const e = B0(this.B[2 + 2 * (f * 3 + 1 + h)]); X.set(e[12] + e[0] * LEN[f][1 + h], e[13] + e[1] * LEN[f][1 + h], (e[14] + e[2] * LEN[f][1 + h]) * this.side).applyQuaternion(q); y = Math.max(y, X.y + p.y + .75); } this.dirty = 1; return y; }
  /* bend the skin. fore = direction of the forearm in this hand's own space */
  build(wig = 0) {
    if (!this.S) return; this.bones(this.cur, wig); const S = this.S, m = this.side, B = this.B, I = this.I, e = this.E || (this.E = new Float32Array(33 * 12)); for (let i = 0; i < 33; i++) { M.multiplyMatrices(B[i], I[i]); const q = M.elements, k = i * 12; e[k] = q[0]; e[k + 1] = q[1]; e[k + 2] = q[2]; e[k + 3] = q[4]; e[k + 4] = q[5]; e[k + 5] = q[6]; e[k + 6] = q[8]; e[k + 7] = q[9]; e[k + 8] = q[10]; e[k + 9] = q[12]; e[k + 10] = q[13]; e[k + 11] = q[14]; }
    const g = this.mesh.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, P0 = S.p, N0 = S.n, b4 = S.b4, w4 = S.w4; for (let i = 0, k = 0, h = 0; i < S.N; i++, k += 3, h += 4) { let m0 = 0, m1 = 0, m2 = 0, m3 = 0, m4 = 0, m5 = 0, m6 = 0, m7 = 0, m8 = 0, tx = 0, ty = 0, tz = 0; for (let q = 0; q < 4; q++) { const w = w4[h + q]; if (w < .004) break; const a = b4[h + q] * 12; m0 += e[a] * w; m1 += e[a + 1] * w; m2 += e[a + 2] * w; m3 += e[a + 3] * w; m4 += e[a + 4] * w; m5 += e[a + 5] * w; m6 += e[a + 6] * w; m7 += e[a + 7] * w; m8 += e[a + 8] * w; tx += e[a + 9] * w; ty += e[a + 10] * w; tz += e[a + 11] * w; } const x = P0[k], y = P0[k + 1], z = P0[k + 2], r = N0[k], s = N0[k + 1], t = N0[k + 2]; p[k] = m0 * x + m3 * y + m6 * z + tx; p[k + 1] = m1 * x + m4 * y + m7 * z + ty; p[k + 2] = (m2 * x + m5 * y + m8 * z + tz) * m; n[k] = m0 * r + m3 * s + m6 * t; n[k + 1] = m1 * r + m4 * s + m7 * t; n[k + 2] = (m2 * r + m5 * s + m8 * t) * m; }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; this.wrist.set(WX, 0, -this.cur[0] * m); this.dirty = 0; this.fl.copy(this.fore);
  }
  /* point the wrist along the arm; dir in this hand's mesh space (already mirrored for the right hand) */
  arm(dir) { this.fore.set(dir.x, dir.y, dir.z * this.side); if (this.dirty || this.wig || this.fore.distanceToSquared(this.fl) > 1e-5) this.build(this.wig); }
  /* close on real geometry. tris: Float32Array of triangles in this hand's own space (z already mirrored). Returns a pose vector */
  fit(k, tris, opt = {}) {
    const lf0 = this.lf; this.lf = 0; const goal = Float32Array.from(this.vec(k)), out = Float32Array.from(this.vec(opt.from || 'reach')), n = tris.length / 9, B = this.B, pt = v(), sk = opt.skip || []; if (!n) { this.lf = lf0; return goal; }
    const bs = new Float32Array(n * 4), d2 = (x, y, z, r) => { for (let i = 0, k = 0; i < n; i++, k += 4) { const a = x - bs[k], b = y - bs[k + 1], e = z - bs[k + 2], q = r + bs[k + 3]; if (a * a + b * b + e * e > q * q) continue; if (near(tris, i * 9, x, y, z) < r * r) return true; } return false; }, th = this.st === 2 ? 0 : .08;
    for (let i = 0; i < n; i++) { const t = i * 9, k = i * 4, x = (tris[t] + tris[t + 3] + tris[t + 6]) / 3, y = (tris[t + 1] + tris[t + 4] + tris[t + 7]) / 3, z = (tris[t + 2] + tris[t + 5] + tris[t + 8]) / 3; let m = 0; for (let q = 0; q < 9; q += 3) m = Math.max(m, Math.hypot(tris[t + q] - x, tris[t + q + 1] - y, tris[t + q + 2] - z)); bs[k] = x; bs[k + 1] = y; bs[k + 2] = z; bs[k + 3] = m; }
    if (!opt.o) { let o = 8.5; const lo = opt.min || .9; const hit = (q) => { for (const x of [-4.2, -1.9, .4]) for (const y of [-2.3, 0, 2.3]) if (d2(x, y, -q + .12, .98 + th)) return true; return false; }; while (o > lo && !hit(o)) o -= .1; out[0] = o; } else out[0] = goal[0]; out[1] = goal[1];
    const seg = (bone, L, r0, r1, sl) => { const e = B[bone].elements; for (const t of [.25, .6, 1]) { const x = e[12] + e[0] * L * t, y = e[13] + e[1] * L * t, z = e[14] + e[2] * L * t; if (d2(x, y, z, (r0 + (r1 - r0) * t + th) * .96 + (sl || 0))) return true; } return false; };
    for (let f = 0; f < 4; f++) { if (sk.includes(f)) { for (let j = 0; j < 3; j++) out[2 + f * 3 + j] = goal[2 + f * 3 + j]; continue; } const mx = [1.45, 1.75, 1.15], st0 = [0, 1, 2].map((j) => Math.min(goal[2 + f * 3 + j] * .3, .35)), froz = [0, 0, 0], a = st0.slice(); for (let j = 0; j < 3; j++) out[2 + f * 3 + j] = a[j]; const rate = [1, 1.15, .72]; for (let s = 0; s < 40; s++) { const old = a.slice(); for (let j = 0; j < 3; j++) if (!froz[j]) a[j] = Math.min(mx[j], a[j] + .05 * rate[j]); for (let j = 0; j < 3; j++) out[2 + f * 3 + j] = a[j]; this.bones(out); let c = -1; for (let j = 0; j < 3; j++) if (seg(2 + 2 * (f * 3 + j), LEN[f][j], RAD[f][j], RAD[f][j + 1], opt.pad)) c = j; if (c >= 0) { for (let j = 0; j <= c; j++) if (!froz[j]) { a[j] = old[j]; froz[j] = 1; } for (let j = 0; j < 3; j++) out[2 + f * 3 + j] = a[j]; } if (froz[2] || (froz[1] && a[2] >= mx[2]) || a.every((q, j) => froz[j] || q >= mx[j])) break; } }
    if (!opt.thumb) { const op = opt.open || HP.open.t, a = out; let fz = 0; for (let i = 0; i < 9; i++) a[14 + i] = op[i]; let last = a.slice(14); for (let s = 1; s <= 16 && fz < 3; s++) { for (let j = fz; j < 3; j++) for (let q = 0; q < 3; q++) a[14 + j * 3 + q] = op[j * 3 + q] + (goal[14 + j * 3 + q] - op[j * 3 + q]) * Math.min(1, s / 14); this.bones(a); let c = -1; for (let j = 1; j < 3; j++) if (seg(26 + 2 * j, TL[j], TR[j], TR[j + 1])) c = j; if (c >= 0) { for (let j = fz; j <= c; j++) for (let q = 0; q < 3; q++) a[14 + j * 3 + q] = last[j * 3 + q]; fz = c + 1; } last = a.slice(14); } } else for (let i = 0; i < 9; i++) out[14 + i] = goal[14 + i];
    if (opt.idx) { /* the index finger off the trigger: straight, raised along the frame, laid against the metal */ const a = Float32Array.from(out); let best = null; for (const L of opt.idx === 2 ? [.17, .11, .05] : [.42, .34, .26, .18, .1]) { this.lf = L; let q = -.24; for (; q < .34; q += .02) { a[2] = q; a[3] = .07; a[4] = .05; this.bones(a); if ([0, 1, 2].some((j) => seg(2 + 2 * j, LEN[0][j], RAD[0][j], RAD[0][j + 1]))) break; } if (q > -.23 && (!best || q > best[0] + .12)) best = [q - .02, L]; if (best && best[0] > -.1) break; } best = best || [-.2, .3]; out.idx = [best[0], .07, .05, best[1]]; }
    this.lf = lf0; return out;
  }
  dispose() { this.mesh.geometry.dispose(); }
}
/* squared distance from a point to a triangle */
function near(t, i, px, py, pz) {
  const ax = t[i], ay = t[i + 1], az = t[i + 2], abx = t[i + 3] - ax, aby = t[i + 4] - ay, abz = t[i + 5] - az, acx = t[i + 6] - ax, acy = t[i + 7] - ay, acz = t[i + 8] - az, apx = px - ax, apy = py - ay, apz = pz - az, d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz, q = (u, w) => { const x = apx - abx * u - acx * w, y = apy - aby * u - acy * w, z = apz - abz * u - acz * w; return x * x + y * y + z * z; };
  if (d1 <= 0 && d2 <= 0) return q(0, 0); const bb = abx * abx + aby * aby + abz * abz, cc = acx * acx + acy * acy + acz * acz, bc = abx * acx + aby * acy + abz * acz, d3 = d1 - bb, d4 = d2 - bc; if (d3 >= 0 && d4 <= d3) return q(1, 0); const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return q(d1 / (d1 - d3), 0); const d5 = d1 - bc, d6 = d2 - cc; if (d6 >= 0 && d5 <= d6) return q(0, 1); const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return q(0, d2 / (d2 - d6)); const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const w = (d4 - d3) / (d4 - d3 + d5 - d6); return q(1 - w, w); } const dn = 1 / (va + vb + vc); return q(vb * dn, vc * dn);
}
/* weapon triangles near a hand, in that hand's own space. skipping: parts the fingers must not lean on */
export function trisFor(g, pos, quat, side, reach, use) {
  const inv = quat.clone().invert(), out = [], p = [v(), v(), v()], r2 = reach; g.traverse((m) => { if (!m.isMesh || !m.visible || m.isInstancedMesh || !m.userData.part || !use(m.userData.part, m)) return; const G = m.geometry, a = G.attributes.position.array, ix = G.index && G.index.array, n = ix ? ix.length : a.length / 3; M.identity(); let q = m; while (q && q !== g) { q.updateMatrix(); M.premultiply(q.matrix); q = q.parent; } const sk = m.userData.part === 'hand' ? 12 : 3; for (let i = 0; i < n; i += sk) { let lo = 1e9; for (let k = 0; k < 3; k++) { const s = (ix ? ix[i + k] : i + k) * 3; p[k].set(a[s], a[s + 1], a[s + 2]).applyMatrix4(M).sub(pos).applyQuaternion(inv); p[k].z *= side; } const x0 = Math.min(p[0].x, p[1].x, p[2].x), x1 = Math.max(p[0].x, p[1].x, p[2].x), y0 = Math.min(p[0].y, p[1].y, p[2].y), y1 = Math.max(p[0].y, p[1].y, p[2].y), z0 = Math.min(p[0].z, p[1].z, p[2].z), z1 = Math.max(p[0].z, p[1].z, p[2].z); if (x0 > r2 || x1 < -8 || y0 > 8 || y1 < -6 || z0 > 8 || z1 < -7) continue; void lo; for (let k = 0; k < 3; k++) out.push(p[k].x, p[k].y, p[k].z); } });
  return new Float32Array(out);
}
