/* clear_mag.js — magazines you can see into. Which weapon has one stands in CLR and nowhere else; every other magazine stays closed.
   Inside lies one cartridge for each round that is really in the magazine, under them the follower and the spring. Nothing here counts: setClear(group, n) is told the number, and only touches the picture when it has changed.
   Cartridges and coils are instanced: one draw call for the cases, one for the bullets, one each for follower and spring, however many rounds there are. */
import { InstancedMesh, Matrix4, Group, Mesh, CylinderGeometry, LatheGeometry, BoxGeometry, TorusGeometry, Vector2, Vector3, Quaternion, Euler } from 'three';
/* tint of the plastic: cmk smoke · cdk dark smoke · cam yellowish olive · cnt nearly clear · cbr brown smoke. 'win' = closed body with a window cut through both walls */
const T = (m, l) => l.map((id) => [id, m]);
export const CLR = Object.fromEntries([
  ...T('cmk', ['ar|HK G36', 'ar|HK G36K', 'ar|HK G36C', 'smg|B&T MP9-N', 'smg|B&T APC9', 'smg|REV-46', 'smg|ISO 9mm', 'smg|X-58 Nyx', 'mk|MAR-9', 'mk|SWAT 5.56', 'mk|DM56', 'mk|M8A1', 'ar|CZ 805 BREN A2']),
  ...T('cdk', ['smg|CZ EVO 3 (MWIII)', 'smg|CZ EVO 3 (MW19)', 'smg|CZ EVO 3', 'smg|SIG Sauer MPX']),
  ...T('cam', ['ar|Steyr AUG A3', 'lmg|Steyr AUG HBAR', 'mk|Steyr AUG A1', 'ar|EF88']),
  ...T('cnt', ['ar|SIG SG 550', 'ar|SIG SG 551']),
  ...T('cbr', ['smg|FN P90 (MWII)', 'smg|FN P90 (MW19)', 'smg|Kel-Tec P50', 'smg|AR-57', 'smg|Carbon 57']),
  ...T('win', ['ar|AK-12K', 'ar|AK-15', 'ar|AK-19', 'smg|HK UMP45', 'smg|HK UMP9'])
]);
/* pistols: the factory magazine is closed; the two longer ones are clear plastic */
export const PCLR = { 'hg|Glock 17': 'cmk', 'hg|Glock 18': 'cmk', 'hg|Glock 21 (MW19)': 'cmk', 'hg|Glock 21 (MWIII)': 'cmk' };
export const SKIN = { cmk: [0x3a3f41, .5], cdk: [0x1d2022, .6], cam: [0x5a573a, .46], cnt: [0x83857a, .4], cbr: [0x332b22, .5] };
/* attachments that are another make of magazine keep their own closed body: tan, bakelite, steel, drum */
const SHUT = [6, 7, 8, 9];
export const kindOf = (id, att, pist) => (pist ? (PCLR[id] && (att === 0 || att === 1) ? PCLR[id] : '') : att != null && SHUT.includes(att) ? '' : CLR[id] || '');
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), GEO = new Map(), M = new Matrix4(), P = new Vector3(), Q = new Quaternion(), S = new Vector3(), E = new Euler();
/* shared by all magazines, so a copy costs nothing; dispose() of a copy only frees the video memory, three.js sends it again when needed */
function geo(k, seg) { const id = k + seg; if (GEO.has(id)) return GEO.get(id); let g; const lathe = (p) => { const v = []; for (let i = 0; i < p.length; i += 2) v.push(new Vector2(Math.max(.0005, p[i + 1]), p[i])); const q = new LatheGeometry(v, seg); q.rotateZ(-Math.PI / 2); return q; };
  if (k === 'rc') g = lathe([-.5, 0, -.5, .47, -.47, .5, -.455, .5, -.45, .42, -.43, .42, -.42, .49, .12, .47, .2, .33, .3, .32]); /* rifle: rim, groove, shoulder, neck */ else if (k === 'rb') g = lathe([.29, .3, .36, .29, .44, .17, .5, .03]);
  else if (k === 'pc') g = lathe([-.5, 0, -.5, .48, -.455, .48, -.45, .43, -.42, .43, -.41, .5, .16, .49]); else if (k === 'pb') g = lathe([.15, .47, .3, .43, .43, .28, .5, .08]);
  else if (k === 'fo') g = new BoxGeometry(1, 1, 1); else { g = new TorusGeometry(.5, .035, 4, 14); g.rotateX(Math.PI / 2); }
  GEO.set(id, g); return g; }
/* where round i lies. q: the numbers left in sockets.mb.clr by forge.js */
function lay(q, i, out) { if (q.p === 'x') { /* lying along the barrel (P90): cartridges across the gun, two layers, the next one at the feed end */ out[0] = q.x0 + q.g * i * Math.sign(q.x1 - q.x0); out[1] = q.y + (i % 2 ? 1 : -1) * q.v; out[2] = 0; out[3] = 0; return out; }
  const s = q.y0 - q.g * (q.f ? Math.floor(i / 2) : i), t = cl(-s / q.n, -.3, 1), k = Math.max(0, t), x = q.l * k + q.c * k * k; out[0] = x; out[1] = s; out[2] = q.f ? (i % 2 ? 1 : -1) * (Math.floor(i / 2) % 2 ? q.z : q.z * .36) : (i % 2 ? 1 : -1) * q.z; out[3] = Math.atan2(q.l + 2 * q.c * k, q.n); return out; }
/* the numbers. M0: the magazine as drawn, cap: rounds it holds */
export function plan(o, cap, k, pist) { const N = Math.max(1, Math.min(120, Math.round(cap))); if (o.x) { const [x0, x1, y, w] = o.x, g = Math.abs(x1 - x0) / N, r = Math.min(g * 1.94, .98); return { p: 'x', k, N, x0, x1, y, w, g, r, v: Math.min(.5, r * .46), L: w * .84, b: 1 }; }
  const f = o.fat && o.fat > 1 ? 1 : 0, d = o.d || 6, w = (o.w || 2.4) * (o.fat || 1), up = pist ? o.up : 1.5, y0 = up + .05, room = o.n + y0 - 1.5, rows = f ? N / 2 : N, r = Math.min(room / rows * 1.9, f ? w * .24 : w * .44, 1.24), g = Math.min(room / rows, r * .56); return { p: 'b', k, N, n: o.n, c: o.c || 0, l: o.l || 0, d, w, y0, g, r, f, z: Math.max(0, f ? w / 2 - .16 - r / 2 : Math.min(w / 2 - .14 - r / 2, r * .42)), L: Math.min(d * .84, 6.2), b: d < 4.7 ? 1 : 0, lip: 1 }; }
/* everything inside one magazine, in the magazine's own frame (origin at its mouth) */
export function inside(q, mat, o = {}) { const G = new Group(), seg = o.lo ? 6 : o.hi > 1 ? 12 : 8, k = q.b ? 'p' : 'r', n = q.N, add = (name, e) => { e.name = name; e.frustumCulled = false; e.castShadow = false; e.receiveShadow = !o.lo; if (!o.lo) e.layers.enable(1); e.userData.part = 'round'; G.add(e); return e; }; G.name = 'clr'; G.userData.clr = q;
  const a = add('c', new InstancedMesh(geo(k + 'c', seg), mat('brs'), n)), b = add('b', new InstancedMesh(geo(k + 'b', seg), mat('cop'), n)), v = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) { lay(q, i, v); P.set(v[0], v[1], v[2]); if (q.p === 'x') E.set(0, Math.PI / 2, 0); else E.set(0, 0, v[3]); S.set(q.L, q.r, q.r); if (q.lip && o.own && i < 2) S.setScalar(0); /* in first person the two in the lips are drawn by rounds.js */ M.compose(P, Q.setFromEuler(E), S); a.setMatrixAt(i, M); b.setMatrixAt(i, M); }
  add('f', new Mesh(geo('fo', 0), mat('gry'))); if (!o.lo) add('s', new InstancedMesh(geo('sp', 0), mat('stl'), COIL)); show(G, n, true); return G; }
const COIL = 9, V = [0, 0, 0, 0];
function show(G, k, force) { const q = G.userData.clr, n = cl(Math.round(k), 0, q.N); if (!force && G.userData.n === n) return false; G.userData.n = n; let f, s; for (const e of G.children) if (e.name === 'c' || e.name === 'b') { e.count = n; e.visible = n > 0; } else if (e.name === 'f') f = e; else s = e;
  if (q.p === 'x') { const d = Math.sign(q.x1 - q.x0), x = q.x0 + d * (q.g * n + .15), e = q.x1 + d * .1, h = q.v * 2 + q.r; f.position.set(x + d * .3, q.y, 0); f.scale.set(.6, h * .92, q.w * .82); f.rotation.set(0, 0, 0); f.visible = (e - x) * d > .5; if (s) { const a = x + d * .7, L = Math.max(0, (e - a) * d); s.visible = L > .4; for (let i = 0; i < COIL; i++) { P.set(a + d * L * (i + .5) / COIL, q.y, 0); E.set(0, 0, Math.PI / 2 + (i % 2 ? 1 : -1) * Math.min(.5, L / COIL / h * .9)); S.set(h * .8, 1, q.w * .74); M.compose(P, Q.setFromEuler(E), S); s.setMatrixAt(i, M); } s.instanceMatrix.needsUpdate = true; } return true; }
  /* box: the follower stands under the last round and the spring fills what is left down to the floor plate, along the curve of the body */
  const y = q.y0 - q.g * (q.f ? Math.ceil(n / 2) : n) - .12, at = (h) => { const t = cl(-h / q.n, 0, 1); V[0] = q.l * t + q.c * t * t; V[3] = Math.atan2(q.l + 2 * q.c * t, q.n); return V; }, w = q.w - .34; at(y); f.position.set(V[0], y - .22, 0); f.rotation.set(0, 0, V[3]); f.scale.set(q.d * .86, .5, w); if (s) { const a = y - .5, L = Math.max(0, a + q.n - .5); s.visible = L > .3; for (let i = 0; i < COIL; i++) { const h = a - L * (i + .5) / COIL; at(h); P.set(V[0], h, 0); E.set(0, 0, V[3] + (i % 2 ? 1 : -1) * Math.min(.4, L / COIL / (q.d * .7) * .9)); S.set(q.d * .72, 1, w * .74); M.compose(P, Q.setFromEuler(E), S); s.setMatrixAt(i, M); } s.instanceMatrix.needsUpdate = true; } return true; }
/* tell every see-through magazine under g how many rounds it holds; m = the partner of a taped pair. Copies made with clone() carry their numbers along and can be set on their own */
export function setClear(g, k, m) { let c = 0; g.traverse((e) => { if (e.userData.clr) { c++; const n = e.userData.mate ? m : k; if (n != null) show(e, n); } }); return c; }
export const clearN = (g) => { let n = null; g.traverse((e) => { if (e.userData.clr && !e.userData.mate) n = e.children[0].visible ? e.children[0].count : 0; }); return n; };
