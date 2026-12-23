/* hands.js — gloved hands with real finger joints. One left hand is modelled (palm faces +z, fingers point +x, index finger on top); the right hand is its mirror.
   Every hand is one or two merged meshes; joints move the vertices on the CPU, and only when the pose has changed. Lengths in cm. */
import { BufferGeometry, BufferAttribute, Mesh, Group, Matrix4, Vector3, Quaternion, CylinderGeometry, SphereGeometry, BoxGeometry } from 'three';
import { mat } from './forge.js';
/* pose: palm depth o, finger root shift b, four fingers × three joint angles (0 = straight, + = closing), thumb = three directions */
const P = (o, b, f, t) => ({ o, b, f: f.flat(), t: t.flat() }), A = (a) => [a, a, a, a];
export const HP = {
  wrap: P(2.5, 0, A([.75, 1.35, .9]), [[-.1, .25, .96], [.55, .15, .82], [1, .05, -.05]]),
  trig: P(2.5, 0, [[.5, .62, .5], [.78, 1.35, .9], [.78, 1.38, .92], [.74, 1.4, .95]], [[-.05, .35, .93], [.75, .2, .62], [1, -.05, -.05]]),
  sel: P(2.5, 0, [[.2, .25, .15], [.78, 1.35, .9], [.78, 1.38, .92], [.74, 1.4, .95]], [[.1, .8, .58], [.75, .5, .35], [.95, -.25, .1]]),
  cup: P(1.9, .7, A([1.32, .42, .22]), [[-.4, .4, .82], [-.05, .5, .86], [.1, .55, .82]]),
  fist: P(1.7, 0, A([1.1, 1.6, 1.1]), [[.3, .1, .95], [.9, -.3, .3], [.6, -.75, 0]]),
  pinch: P(3, 0, [[.75, .95, .45], [.95, 1.15, .7], [1.15, 1.45, 1], [1.2, 1.5, 1.05]], [[.45, .1, .88], [.85, -.1, .5], [.98, -.18, .1]]),
  open: P(1.6, .3, [[.1, .1, .06], [.06, .1, .06], [.08, .12, .08], [.14, .16, .1]], [[.3, .92, .2], [.62, .76, .16], [.8, .58, .1]]),
  over: P(2.1, .5, A([.95, .75, .4]), [[-.3, .35, .88], [.1, .3, .95], [.3, .2, .93]]),
  hook: P(2.4, .2, A([.55, 1.5, 1.1]), [[.1, .5, .86], [.6, .4, .68], [.9, .2, .3]]),
  rest: P(2.4, .2, A([.35, .5, .35]), [[.2, .55, .8], [.6, .4, .68], [.85, .25, .45]]) };
/* how the hand is turned in weapon space for each way of holding (columns: where +x, +y, +z of the left hand go) */
const Qb = (x, y, z) => new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(...x), new Vector3(...y), new Vector3(...z)));
export const HQ = { side: new Quaternion(), under: Qb([0, 0, 1], [1, 0, 0], [0, 1, 0]), over: Qb([0, 0, 1], [-1, 0, 0], [0, -1, 0]), back: Qb([0, 1, 0], [0, 0, 1], [1, 0, 0]), rover: Qb([0, 0, -1], [-1, 0, 0], [0, 1, 0]), runder: Qb([0, 0, -1], [1, 0, 0], [0, -1, 0]) };
const LEN = [[3.4, 2.4, 2], [3.7, 2.6, 2.1], [3.4, 2.4, 2], [2.8, 2, 1.7]], TL = [3.1, 2.6, 2.1], RY = [2.95, .95, -1.05, -2.95];
const seg = (len, r0, r1, n) => { const g = new CylinderGeometry(r1, r0, len, n, 1, true); g.rotateZ(-Math.PI / 2); g.translate(len / 2, 0, 0); return g; }, ball = (x, r, n) => { const g = new SphereGeometry(r, n, Math.max(4, n - 3)); g.translate(x, 0, 0); return g; }, box = (w, h, d, x, y, z) => { const g = new BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
export class Hand {
  constructor(side, hi) {
    this.side = side; this.g = new Group(); const n = hi > 1 ? 10 : 7, parts = [], add = (g, bone, m) => { g = g.toNonIndexed(); parts.push({ p: g.attributes.position.array, n: g.attributes.normal.array, bone, m }); }; const R = 'rub', K = 'blk';
    /* bone 0 = palm. Tapered blocks read as a padded glove; the cuff closes the wrist */
    add(box(6.6, 7.6, 1.7, -.9, 0, 0), 0, R); add(box(5, 6.6, .5, -.7, 0, -1), 0, K); add(box(2.6, 5.4, 2.1, -4.9, -.1, 0), 0, R); add(box(1.2, 5.9, 2.5, -6.4, -.1, 0), 0, K); add(box(3, 2.4, 1.5, -2.6, 2.6, 1), 0, R); for (let f = 0; f < 4; f++) add((() => { const s = new SphereGeometry(1.06, n, n - 3); s.scale(1.2, .95, .7); s.translate(2, RY[f], -.55); return s; })(), 0, K);
    for (let f = 0; f < 4; f++) { const s = f === 3 ? .88 : 1, L = LEN[f]; for (let j = 0; j < 3; j++) { const r0 = [.98, .9, .82][j] * s, r1 = [.9, .82, .7][j] * s, b = 1 + f * 3 + j; add(seg(L[j], r0, r1, n), b, R); add(ball(0, r0 * 1.02, n), b, j === 1 ? K : R); if (j === 2) add(ball(L[j], r1, n), b, K); } }
    for (let j = 0; j < 3; j++) { const r0 = [1.1, 1, .92][j], r1 = [1, .92, .78][j]; add(seg(TL[j], r0, r1, n), 13 + j, R); add(ball(0, r0 * 1.02, n), 13 + j, j ? K : R); if (j === 2) add(ball(TL[j], r1, n), 15, K); }
    this.meshes = [R, K].map((m) => { const L = parts.filter((q) => q.m === m), N = L.reduce((a, q) => a + q.p.length, 0), g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(N), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3)); const uv = new Float32Array(N / 3 * 2); let k = 0; for (const q of L) for (let i = 0; i < q.p.length; i += 3) { uv[k++] = (q.p[i] + q.p[i + 2]) * .16; uv[k++] = (q.p[i + 1] + q.p[i + 2]) * .16; } g.setAttribute('uv', new BufferAttribute(uv, 2)); const e = new Mesh(g, mat(m)); e.frustumCulled = false; e.castShadow = e.receiveShadow = true; e.layers.enable(1); e.userData.part = 'hand'; this.g.add(e); return { g, L }; });
    this.B = Array.from({ length: 16 }, () => new Matrix4()); this.cur = Float32Array.from(this.vec('wrap')); this.last = null; this.wrist = new Vector3(); this.set('wrap');
  }
  vec(k) { const p = HP[k] || HP.wrap; return [p.o, p.b, ...p.f, ...p.t]; }
  set(k) { this.cur.set(this.vec(k)); this.build(); }
  /* move the joints toward a pose; r = share of the way this frame */
  to(k, r, wig = 0) { const t = this.vec(k), c = this.cur; let d = 0; for (let i = 0; i < c.length; i++) { const e = t[i] - c[i]; c[i] += e * r; d += Math.abs(e); } if (d > .004 || wig || this.wig) { this.wig = wig; this.build(wig); } }
  build(wig = 0) {
    const c = this.cur, m = this.side, B = this.B, o = c[0], b = c[1]; B[0].makeTranslation(0, 0, -o); const X = Hand.x, Y = Hand.y, Z = Hand.z, T = Hand.t;
    for (let f = 0; f < 4; f++) { let a = 0; T.set(2.1 + b, RY[f] * .98, -o); for (let j = 0; j < 3; j++) { a += c[2 + f * 3 + j] + (wig && j < 2 ? wig * Math.sin(f * 1.3 + j) : 0); X.set(Math.cos(a), 0, Math.sin(a)); Z.set(-Math.sin(a), 0, Math.cos(a)); Y.set(0, 1, 0); B[1 + f * 3 + j].makeBasis(X, Y, Z).setPosition(T); T.addScaledVector(X, LEN[f][j]); } }
    T.set(-3.1, 2.5, -o + 1.1); for (let j = 0; j < 3; j++) { X.set(c[14 + j * 3], c[15 + j * 3], c[16 + j * 3]).normalize(); Y.set(0, 1, 0); if (Math.abs(X.y) > .95) Y.set(1, 0, 0); Z.crossVectors(X, Y).normalize(); Y.crossVectors(Z, X); B[13 + j].makeBasis(X, Y, Z).setPosition(T); T.addScaledVector(X, TL[j]); }
    for (const { g, L } of this.meshes) { const P1 = g.attributes.position, N1 = g.attributes.normal, p = P1.array, n = N1.array; let k = 0; for (const q of L) { const e = B[q.bone].elements, a = q.p, h = q.n; for (let t = 0; t < a.length; t += 9) for (let v = 0; v < 3; v++) { const i = t + (m < 0 && v ? (3 - v) * 3 : v * 3), x = a[i], y = a[i + 1], z = a[i + 2], u = h[i], w = h[i + 1], s = h[i + 2]; p[k] = e[0] * x + e[4] * y + e[8] * z + e[12]; p[k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; p[k + 2] = (e[2] * x + e[6] * y + e[10] * z + e[14]) * m; n[k] = e[0] * u + e[4] * w + e[8] * s; n[k + 1] = e[1] * u + e[5] * w + e[9] * s; n[k + 2] = (e[2] * u + e[6] * w + e[10] * s) * m; k += 3; } } P1.needsUpdate = N1.needsUpdate = true; }
    this.wrist.set(-7, -.1, -o * m);
  }
  dispose() { this.meshes.forEach((q) => q.g.dispose()); }
}
Hand.x = new Vector3(); Hand.y = new Vector3(); Hand.z = new Vector3(); Hand.t = new Vector3();
