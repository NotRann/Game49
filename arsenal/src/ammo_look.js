/* ammo_look.js — what every kind of ammunition looks like, in one table: the case, the bullet, the paint on its tip, the hull of a shell and the marking band.
   Used by the see-through magazines, the open top of a magazine, belts, shell tubes, shells on the ground, and the sample rounds that lie beside the gun in the Gunsmith.
   c case · b bullet · t paint on the tip · s form of the tip: '' pointed, h hollow, f blunt · n hull of a shell · band tape on the magazine. Two kinds of shell never share a hull. */
import { Group, Mesh, TorusGeometry, CylinderGeometry } from 'three';
export const LOOK = {
  hv: { t: 'cyn', n: 'cyn', band: 'cyn' }, grain: { t: 'grn', band: 'grn' }, plusp: { c: 'stl', n: 'vio', band: 'vio' }, over: { c: 'stl', t: 'vio', n: 'tan', band: 'vio' },
  fmj: { b: 'brs', band: 'brs' }, ap: { t: 'blk', n: 'gry', band: 'blk' }, apS: { t: 'blk', n: 'gry', band: 'blk' },
  hp: { s: 'h', band: 'cop' }, sp: { s: 'f', t: 'gry', band: 'gry' }, match: { c: 'stl', b: 'cop', t: 'grn', band: 'grn' }, trace: { t: 'org', band: 'org' }, sub: { b: 'blk', s: 'f', band: 'blue' }, inc: { b: 'red', t: 'ylw', band: 'red' },
  dup: { b: 'wht', band: 'wht' }, frang: { b: 'tan', s: 'f', band: 'tan' }, he: { b: 'ylw', t: 'red', s: 'f', band: 'ylw' },
  std: {}, slug: { n: 'blue', band: 'blue' }, flech: { n: 'grn', band: 'grn' }, mag: { n: 'blk', band: 'blk' }, bird: { n: 'wht', band: 'wht' }, drag: { n: 'org', band: 'org' }, frag: { n: 'ylw', band: 'ylw' },
  shock: { band: 'blue', t: 'blue', n: 'blue' }, cryo: { band: 'wht', t: 'wht', n: 'wht' }, plasma: { band: 'vio', t: 'vio', n: 'vio' }, sabot: { b: 'gun', band: 'blk' }, flux: { b: 'cop', band: 'cop' }, quiet: { b: 'blk', band: 'grn' }
};
const SA = ['hv', 'grain', 'plusp', 'fmj', 'ap', 'drag', '', '', 'over', 'fmj'], PA = ['hp', 'fmj', 'hv', 'sub', 'plusp', 'match'];
/* the kind that is loaded. A special one comes before one from the shared slot. '' = as it comes from the factory */
export const kindIn = (a, pist) => !a ? '' : a.xrd || a.xsh || a.xmod || (a.pamm != null ? PA[a.pamm] : a.ammo != null ? (pist ? PA : SA)[a.ammo] : '') || '';
export const lookOf = (a, pist) => LOOK[kindIn(a, pist)] || null;
export const SA_LOOK = (i) => LOOK[SA[i]] || null;
export const HULLS = ['red', ...new Set(Object.values(LOOK).map((l) => l.n).filter(Boolean))];
export const hullOf = (a) => (lookOf(a) || {}).n || 'red';
/* a spring or a rate part from the same slot is no ammunition */ export const isSpring = (a) => !!a && (a.ammo === 6 || a.ammo === 7);
/* the samples: three rounds standing beside the gun, below its lowest part. make(kind look) draws one cartridge along +x. B: boxes of everything on the gun [x0, y0, x1, y1], at: about where */
export function samples(make, mat, look, B, at, spring, pist) {
  const G = new Group(), one = look ? make(look) : null; G.name = 'ammo'; const L = one ? one.userData.len || 5 : 0, big = Math.max(1, Math.min(2.2, (pist ? 6 : 8.5) / (L || 8))), H = one ? L * big : 0, w = one ? Math.max(1.5, (one.userData.r || .5) * 2 * big + 1) : 0, W = (one ? w * 3 : 0) + (spring ? 4 : 0) + 1;
  let best = null; for (const dx of pist ? [3, 6, 9, 12] : [7, 10, 13, 16, 20, 24]) { const x0 = at + dx, y = Math.min(99, ...B.filter((b) => b[2] > x0 - .6 && b[0] < x0 + W + .6).map((b) => b[1])); const v = (y === 99 ? 0 : y) - dx * .22; if (!best || v > best[2]) best = [x0, y === 99 ? 0 : y, v]; }
  const [x0, y0] = best, top = y0 - 1.6, mesh = (g, m) => { const e = new Mesh(g, mat(m)); e.userData.part = 'ammo'; return e; };
  if (one) for (let i = 0; i < 3; i++) { const r = i ? one.clone() : one; r.rotation.z = Math.PI / 2; r.scale.setScalar(big); r.position.set(x0 + w * (i + .5), top - H / 2, 0); r.traverse((m) => { if (m.isMesh) m.userData.part = 'ammo'; }); G.add(r); }
  if (spring) { const x = x0 + (one ? w * 3 + 1.6 : 2), n = 9; for (let i = 0; i < n; i++) { const t = new TorusGeometry(1.1, .16, 6, 18); t.rotateX(Math.PI / 2 + .16); const e = mesh(t, 'stl'); e.position.set(x, top - .3 - i * .85, 0); G.add(e); } const c = mesh(new CylinderGeometry(.42, .42, n * .85 + .4, 10), spring === 6 ? 'red' : 'gun'); c.position.set(x, top - .3 - (n - 1) * .425, 0); G.add(c); }
  return { G, at: [x0 + W / 2, top - (H || 7) / 2, 0] };
}
