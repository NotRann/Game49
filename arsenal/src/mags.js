/* mags.js — every magazine is its own object with its own number of rounds.
   The rounds in the chamber stay in the weapon; the rest leaves with the magazine. A kept magazine goes back to the pouch with what is left in it and can be used again, a dropped one is gone until the range is reset.
   Nothing here refills, merges or copies rounds: the sum of weapon + pouch only changes by shooting, dropping or refill(). */
import { Group, Mesh, BoxGeometry, Vector3, Quaternion, Matrix4 } from 'three';
import { seg } from './reload.js';
let ID = 1;
export const KEEP = ['auto', 'keep', 'drop'];
export const detach = (w) => w.kind === 'mag' || w.kind === 'belt';
/* belt guns fire from an open bolt: nothing waits in the chamber */
/* …and so do some submachine guns and the AA-12: w.chamber says how many rounds wait outside the magazine (ammo_data.js) */
export const chambered = (w) => (w.kind !== 'belt' && !(w.kind === 'mag' && w.chamber === 0) && w.cased !== false && w.ammo > 0 && !w.open && !['stove', 'feed', 'seat', 'lift'].includes(w.fault) ? 1 : 0);
export function stock(w) { if (!detach(w)) return; const b = w.D.mb || {}, big = ['drum', 'twin'].includes(b.k) || w.kind === 'belt'; w.slots = w.spare && !w.hand ? w.spare : w.s.pistol ? 3 : big ? 2 : 4; w.mags = Array.from({ length: w.slots }, () => ({ id: ID++, n: w.mag })); w.magId = ID++; w.noMag = 0; w.next = null; w.used = w.flip = 0; join(w); }
/* two magazines taped together. The partner is still one of the spare magazines (m.on), it only travels with the weapon.
   A fresh pair: the first change turns the pair over. After that both halves are used and the next change is an ordinary one, which brings the next pair. */
export const mate = (w) => (w.mags && w.D.mb && w.D.mb.taped ? w.mags.find((m) => m.on) || null : null);
function join(w) { if (!w.mags) return; w.mags.forEach((m) => { m.on = 0; }); if (w.D.mb && w.D.mb.taped) { const m = best(w); if (m) m.on = 1; } }
export const canFlip = (w) => { const m = mate(w); return !!m && !w.noMag && m.n > w.ammo - chambered(w) && (!w.used || best(w) === m); };
export const total = (w) => (w.mags || []).reduce((a, m) => a + m.n, 0);
/* the fullest magazine in the pouch */
export const best = (w) => (w.mags || []).reduce((a, m) => (m.n > 0 && (!a || m.n > a.n) ? m : a), null);
/* the magazine leaves the weapon. lost = it falls to the ground */
export function unload(w, lost) { if (w.noMag || !w.mags) return; const c = chambered(w); w.oldN = Math.max(0, w.ammo - c); if (w.flip) w.mags.push({ id: w.magId, n: w.oldN, on: 1 }); else { if (lost && w.D.mb && w.D.mb.taped) w.mags = w.mags.filter((m) => !m.on || m === w.next); w.mags.forEach((m) => { m.on = 0; }); if (!lost) w.mags.push({ id: w.magId, n: w.oldN }); } w.ammo = c; w.magId = null; w.noMag = 1; }
/* the chosen one is in and latched */
export function seat(w) { const m = w.next && w.mags.includes(w.next) ? w.next : best(w); if (!m) return; w.mags.splice(w.mags.indexOf(m), 1); w.ammo += m.n; w.magId = m.id; w.noMag = 0; w.next = null; if (w.flip) { w.flip = 0; w.used = 1; } else { w.used = 0; join(w); } }
/* ---------- the pouch: rises into view, takes the used magazine, gives the fresh one ---------- */
export const HOLD_T = 1.12;
const Q0 = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(0, 0, 1), new Vector3(0, -1, 0), new Vector3(1, 0, 0))), tiltQ = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), .5), a = new Vector3(), b = new Vector3(), q = new Quaternion(), qi = new Quaternion(), O = new Vector3();
export function pouch(w, mat, U) {
  const mb = w.D.mb, n = mb.n || 14, W = Math.min(7, (mb.w || 2.4) + 1.5), D = Math.min(11, (mb.d || 6) + (mb.c || 0) * .5 + 1.6), H = Math.min(11, n * .62), G = new Group(), geo = new BoxGeometry(1, 1, 1), box = (x, y, z, sx, sy, sz, m) => { const e = new Mesh(geo, mat(m)); e.position.set(x, y, z); e.scale.set(sx, sy, sz); e.frustumCulled = false; G.add(e); return e; };
  G.scale.setScalar(U); const N = 3, x0 = -(N - 1) / 2 * W; box(0, -H / 2 - .4, -D / 2 - .1, N * W + 3, H + 5, .7, 'od');
  for (let i = 0; i < N; i++) { const x = x0 + i * W; box(x, -H / 2, D / 2, W - .3, H, .4, 'od'); box(x, -H / 2, -D / 2 + .5, W - .3, H + .6, .4, 'od'); for (const s of [1, -1]) box(x + s * (W / 2 - .3), -H / 2, 0, .35, H, D, 'od'); box(x, -H + .3, 0, W - .3, .4, D, 'blk'); box(x, -1.6, D / 2 + .24, W - .2, 1.1, .16, 'blk'); box(x, -H * .5, D / 2 + .24, 1.4, H * .9, .14, 'blk'); }
  /* a magazine in a slot: rounds down, base up, .42 of it still outside */
  const mag = (i) => { const c = w.P.magazine.clone(true), g = new Group(); c.position.set(0, 0, 0); c.quaternion.identity(); c.visible = true; g.add(c); g.userData.c = c; G.add(g); place(g, i, 0); return g; };
  const at = (i, up, p) => p.set(x0 + i * W, n * .42 + up, 0);
  function place(g, i, up) { at(i, up, a); g.quaternion.copy(Q0); b.copy(w.MB).applyQuaternion(Q0); g.position.copy(a).sub(b); }
  const spare = w.mags.length > 1 ? mag(2) : null, fresh = mag(1); let used = null;
  return { G, n, dispose() { G.removeFromParent(); G.traverse((m) => m.isInstancedMesh && m.dispose()); geo.dispose(); }, used() { if (!used) used = mag(0); }, take() { fresh.visible = false; }, spare,
    /* where the magazine is while slot i holds it by `up` cm above rest, in weapon space */
    pose(i, up, wg, P2, Q2) { G.updateWorldMatrix(true, false); at(i, up, a); b.copy(w.MB).applyQuaternion(Q0); a.sub(b).applyMatrix4(G.matrixWorld); wg.updateWorldMatrix(true, false); a.applyMatrix4(new Matrix4().copy(wg.matrixWorld).invert()); wg.matrixWorld.decompose(O, qi, b); qi.invert(); G.matrixWorld.decompose(O, q, b); Q2.copy(qi).multiply(q).multiply(Q0); P2.copy(a); },
    follow(C, rise, narrow) { a.set(narrow ? -.085 : -.13, (narrow ? -.31 : -.235) - .3 * (1 - rise), -.47).applyMatrix4(C.matrixWorld); G.position.copy(a); G.quaternion.copy(C.quaternion).multiply(tiltQ); } };
}
/* times inside the hold, in seconds */
export const steps = (s, n) => { const up = n * .5 + 3; return { rise: seg(s, -.12, .16) * (1 - seg(s, .86, 1.12)), slot: s < .5 ? 0 : 1, k: s < .5 ? seg(s, 0, .28) : 1 - seg(s, .84, HOLD_T), up: s < .5 ? up * (1 - seg(s, .28, .43)) : up * seg(s, .66, .84), hide: s >= .47 && s < .64, over: seg(s, .47, .62) }; };
