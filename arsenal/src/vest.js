/* vest.js — magazines come out of the pouches the player wears. arena/view.js says where each pouch is at this moment (it hangs on the chest or the belt of his own body); here a magazine is laid into it, rounds down and base up, and the place is worked out in the space of the weapon, so that the hand of range.js goes there.
   Same face to range.js as the pouch of mags.js, which is used where nobody has a body (shooting range, Gunsmith). Nothing here counts rounds. */
import { Group, Matrix4, Quaternion, Vector3 } from 'three';
/* flat against the body: the front of the magazine to the right, base up */
const QV = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(1, 0, 0), new Vector3(0, -1, 0), new Vector3(0, 0, -1)));
const Q0 = new Quaternion(), W = new Matrix4(), I = new Matrix4(), T = new Matrix4(), one = new Vector3(1, 1, 1), s = new Vector3(), a = new Vector3();
/* chest: rifles and submachine guns · belt: pistols and loose rounds · big: drums, boxes and belts, in the wide bag on the left hip */
export const kindOf = (w) => { const b = w.D && w.D.mb; if (w.kind !== 'mag' || !b) return w.kind === 'belt' ? 'big' : 'belt'; return w.s.pistol ? 'belt' : ['drum', 'twin'].includes(b.k) || b.belt || w.s.helix || b.rot || (b.n || 14) > 27 ? 'big' : 'chest'; };
/* how a magazine lies in its pouch: a matrix in the space of the pouch, metres → the magazine's own centimetres. up: cm above its place */
export function lay(w, up, out) { const n = (w.D.mb && w.D.mb.n) || 14; if (kindOf(w) === 'big') { /* a box or a drum stands upright in its bag */ a.copy(w.MB).multiplyScalar(-.01); a.y -= .1; return out.compose(a, Q0, s.set(.01, .01, .01)); } a.copy(w.MB).applyQuaternion(QV).multiplyScalar(-.01); a.y += (n * .36 + up) * .01; return out.compose(a, QV, s.set(.01, .01, .01)); }
/* where(kind, slot, M): the place of a pouch's mouth in the world, or false */
export function place(w, where, i, up, P, Q) { if (!where(kindOf(w), i, W)) return false; w.g.updateWorldMatrix(true, false); I.copy(w.g.matrixWorld).invert().multiply(W).multiply(lay(w, up, T)); I.decompose(P, Q, s); return true; }
/* the hand at a pouch: palm to the chest, fingers across and down, thumb side up. It does not turn over with the magazine; the magazine turns in it on the way to the weapon */
const QH = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -.75); export function handAt(w, where, i, Q, kind) { if (!where(kind || kindOf(w), i, W)) return false; w.g.updateWorldMatrix(true, false); I.copy(w.g.matrixWorld).invert().multiply(W).decompose(a, Q, s); Q.multiply(QH); return true; }
/* a point at the mouth of a pouch, for loose rounds */
export function mouth(w, where, kind, i, P) { if (!where(kind, i, W)) return false; w.g.updateWorldMatrix(true, false); P.setFromMatrixPosition(W).applyMatrix4(I.copy(w.g.matrixWorld).invert()); return true; }
export function vest(w, where, say) { return { G: new Group(), n: (w.D.mb && w.D.mb.n) || 14, spare: null, worn: true, dispose() { this.G.removeFromParent(); }, used() { say(0); }, take() { say(1); }, pose(i, up, wg, P, Q) { place(w, where, i, up, P, Q); }, follow() {} }; }
void one;
