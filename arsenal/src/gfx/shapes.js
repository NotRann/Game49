/* shapes.js — cages for subdiv.js: vehicles and other round things of the arenas. Everything of our own, no make is meant. x forward, y up, z to the side, metres, standing at 0.
   Marks: 'b' body, 'g' glass, 'd' dark, 'l' lamp, 'r' rear lamp, 'm' bare metal, 'c' second colour */
import { Cage, block, step } from './subdiv.js';
/* a vehicle's skin from cross sections. S: [x, [[y, z] …]] from the sill up to the middle of the roof, one half; glass(i, j): the number of the pane a field of the net belongs to */
function hull(S, glass, o = {}) {
  const C = new Cage(), R = S.map(([x, L]) => L.map(([y, z, dx = 0]) => C.pt(x + dx, y, z))), G = {}; C.skin(R, { t: (i, j) => { const g = glass(i, j); return g ? 'g|' + g : 'b'; }, flip: 1 }); const a = R[0], z = R[R.length - 1], n = a.length;
  /* nose and tail closed by strips from one side to the other: half a strip, the other half comes from the mirror */ const cap = (L, x, f) => { const M = L.map((p) => C.pt(x, C.v[p][1], 0)); for (let j = 0; j < n - 1; j++) { const q = [L[j], M[j], M[j + 1], L[j + 1]].filter((v, i, A) => A.indexOf(v) === i && !(i && Math.hypot(...C.v[v].map((c, k) => c - C.v[A[i - 1]][k])) < 1e-6)); if (q.length > 2) C.face(f ? q.reverse() : q, 'b'); } }; cap(a, S[0][0] + (o.nose || 0), 0); cap(z, S[S.length - 1][0] - (o.tail || 0), 1);
  for (const [i, j, s] of o.sharp || []) { if (R[i + 1]) C.crease(R[i][j], R[i + 1][j], s); } for (let i = 0; i < R.length - 1; i++) C.crease(R[i][0], R[i + 1][0], 2); C.mirror(2);
  /* rounded once before the windows are cut out: cut out first, the body draws back from its own window frames */ const O = step(C); O.t.forEach((t, i) => { if (t !== 'b' && t[1] === '|') { (G[t] = G[t] || []).push(i); O.t[i] = 'b'; } }); for (const g in G) O.pane(G[g], .05, .014, 'g'); return O;
}
/* seven rows: sill, lower side, waist, shoulder, upper edge, half way in, middle */
export const car = () => hull([
  [2.12, [[.3, .6], [.44, .68], [.56, .7], [.66, .64], [.7, .5], [.71, .26], [.71, 0]]],
  [1.98, [[.27, .78], [.42, .87], [.6, .88], [.74, .8], [.8, .62], [.82, .32], [.82, 0]]],
  [1.5, [[.26, .82], [.42, .9], [.64, .905], [.82, .84], [.88, .66], [.91, .34], [.915, 0]]],
  [.92, [[.25, .82], [.42, .9], [.66, .91], [.88, .86], [.965, .7], [.99, .36], [.995, 0]]],
  [.26, [[.25, .82], [.42, .9], [.67, .915], [.92, .87], [1.375, .63], [1.42, .34], [1.43, 0]]],
  [-.42, [[.25, .82], [.42, .9], [.68, .915], [.93, .87], [1.41, .635], [1.455, .34], [1.465, 0]]],
  [-1.08, [[.25, .82], [.42, .9], [.68, .915], [.94, .865], [1.38, .61], [1.42, .33], [1.43, 0]]],
  [-1.72, [[.26, .82], [.42, .9], [.68, .905], [.93, .85], [1, .68], [1.03, .36], [1.035, 0]]],
  [-2.06, [[.28, .78], [.44, .87], [.66, .87], [.87, .79], [.96, .62], [.98, .32], [.98, 0]]],
  [-2.16, [[.33, .64], [.46, .72], [.64, .73], [.8, .66], [.86, .5], [.87, .26], [.87, 0]]]
], (i, j) => (j === 3 && i >= 3 && i <= 6 ? (i < 5 ? 1 : 2) : j >= 4 && i === 3 ? 3 : j >= 4 && i === 6 ? 4 : 0), { nose: .03, tail: .03 });
export const van = () => hull([
  [2.56, [[.34, .7], [.5, .78], [.72, .8], [.86, .74], [.93, .58], [.95, .3], [.95, 0]]],
  [2.42, [[.31, .88], [.5, .96], [.78, .96], [.98, .88], [1.06, .68], [1.09, .34], [1.09, 0]]],
  [1.68, [[.3, .9], [.5, .98], [.9, .985], [1.2, .93], [1.3, .76], [1.33, .38], [1.33, 0]]],
  [1.08, [[.3, .9], [.5, .98], [.95, .985], [1.32, .95], [2.08, .84], [2.17, .42], [2.18, 0]]],
  [.5, [[.3, .9], [.5, .98], [.95, .985], [1.34, .955], [2.18, .86], [2.29, .43], [2.3, 0]]],
  [-1, [[.3, .9], [.5, .98], [.95, .985], [1.34, .955], [2.18, .86], [2.3, .43], [2.31, 0]]],
  [-2.42, [[.31, .9], [.5, .97], [.95, .975], [1.34, .95], [2.16, .85], [2.28, .42], [2.29, 0]]],
  [-2.56, [[.36, .82], [.52, .88], [.95, .89], [1.34, .87], [2.06, .78], [2.16, .38], [2.17, 0]]]
], (i, j) => (j === 3 && (i === 2 || i === 3) ? 1 : j >= 4 && i === 2 ? 2 : 0), { nose: .03, tail: .02 });
export const cab = () => hull([
  [4.08, [[.55, .98], [.8, 1.08], [1.1, 1.1], [1.42, 1.08], [1.56, .98], [1.58, .5], [1.58, 0]]],
  [3.96, [[.52, 1.08], [.8, 1.14], [1.1, 1.15], [1.5, 1.13], [1.72, 1.02], [1.74, .5], [1.74, 0]]],
  [3.68, [[.52, 1.08], [.8, 1.14], [1.1, 1.15], [1.55, 1.14], [2.52, 1.02], [2.6, .5], [2.61, 0]]],
  [2.9, [[.55, 1.08], [.8, 1.14], [1.1, 1.15], [1.55, 1.14], [2.58, 1.03], [2.7, .5], [2.71, 0]]],
  [2.28, [[.58, 1.08], [.8, 1.14], [1.1, 1.15], [1.55, 1.14], [2.56, 1.02], [2.68, .5], [2.69, 0]]],
  [2.18, [[.62, 1], [.82, 1.06], [1.1, 1.07], [1.55, 1.06], [2.46, .94], [2.58, .46], [2.59, 0]]]
], (i, j) => (j === 3 && i === 2 ? 1 : j >= 4 && i === 1 ? 2 : 0), { nose: .02, tail: .01 });
/* a tyre and its rim: turned, so rings are enough. r: radius, w: width; axis z */
export const wheel = (r, w) => { const C = new Cage(), n = 10, P = [[.42, -.5, 'd'], [.8, -.5, 'd'], [.97, -.36, 'd'], [1, 0, 'd'], [.97, .36, 'd'], [.8, .5, 'd'], [.66, .5, 'd'], [.62, .36, 'm'], [.5, .3, 'm'], [.2, .38, 'm'], [.08, .42, 'm']], R = P.map(([a, b]) => Array.from({ length: n }, (_, i) => C.pt(Math.cos(i / n * 6.2832) * a * r * 1.03, Math.sin(i / n * 6.2832) * a * r * 1.03, b * w))); C.skin(R, { ring: 1, flip: 1, t: (i) => P[i][2] }); C.face(R[R.length - 1].slice(), 'm'); C.rim(R[6], 3); C.rim(R[7], 2); return C; };
/* a sandbag, a sack */ export const bag = () => { const C = block(new Cage(), 1, 1, 1, .3, 'b'); for (const p of C.v) { const e = Math.abs(p[0]) * 2; p[1] *= 1 - .34 * e * e; p[2] *= 1 - .22 * e * e; p[1] -= .06 * (1 - e) * (p[1] > 0 ? 1 : 0); } return C; };
/* a drum with its two beads */ export const drum = () => { const C = new Cage(), n = 10, P = [[.9, 0], [1, .02], [.955, .06], [.955, .31], [1.02, .34], [.955, .37], [.955, .64], [1.02, .67], [.955, .7], [.955, .95], [1, .985], [.92, .985], [.9, .955]], R = P.map(([a, y]) => Array.from({ length: n }, (_, i) => C.pt(Math.cos(i / n * 6.2832) * a * 1.03, y, Math.sin(i / n * 6.2832) * a * 1.03))); C.skin(R, { ring: 1, t: 'b' }); C.face(R[P.length - 1].slice().reverse(), 'b'); for (const j of [1, 10, 11]) C.rim(R[j], 2); return C; };
/* a heap of leaves: a ball that has been pushed about. s: which one */ export const crown = (s) => { let q = s * 7919 + 13; const R = () => (q = q * 16807 % 2147483647) / 2147483647, C = block(new Cage(), 1.5, 1.2, 1.5, .33, 'b'); for (const p of C.v) { const l = Math.hypot(...p) || 1, k = .72 + R() * .5; for (let i = 0; i < 3; i++) p[i] = p[i] / l * k * (i === 1 ? .8 : 1); } return C; };
