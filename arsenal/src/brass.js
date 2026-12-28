/* brass.js — empty cases that stay on the floor for a while. One instanced mesh per kind, so a hundred of them cost a few draw calls. Only what is seen. */
import { InstancedMesh, Matrix4, Quaternion, Vector3, Euler, DynamicDrawUsage } from 'three';
export const LIFE = 25, FADE = .9;
const M = new Matrix4(), Q = new Quaternion(), P = new Vector3(), Z = new Vector3(), E = new Euler();
export function litter(S, kinds) {
  /* kinds: { name: { n, r (radius before scaling), parts: [[geometry, material, local matrix or null]] } } */
  const K = {}; for (const k in kinds) { const d = kinds[k], ms = d.parts.map(([g, m, L]) => { const q = new InstancedMesh(g, m, d.n); q.instanceMatrix.setUsage(DynamicDrawUsage); q.count = 0; q.visible = false; q.frustumCulled = false; q.castShadow = false; S.add(q); return { q, L }; }); K[k] = { d, ms, L: [], dirty: 0 }; }
  const put = (c, i, e) => { const s = e.s * Math.min(1, e.t / FADE); Z.setScalar(Math.max(1e-5, s)); P.set(e.x, e.y + (e.f ? 0 : c.d.r * s), e.z); M.compose(P, e.q, Z); for (const m of c.ms) { if (m.L) m.q.setMatrixAt(i, new Matrix4().multiplyMatrices(M, m.L)); else m.q.setMatrixAt(i, M); } };
  return {
    /* a case lies down: place on the floor, size, turn */
    add(k, x, y, z, s, yaw) { const c = K[k]; if (!c) return; if (c.L.length >= c.d.n) c.L.shift(); c.L.push({ x, y, z, s, t: LIFE, q: new Quaternion().setFromEuler(E.set(Math.PI / 2, yaw, 0, 'YXZ')) }); c.dirty = 1; },
    /* without gravity: it floats on, turning. mv(e, dt, r) moves it and lets it bounce */ fly(k, x, y, z, s, v, w, q) { const c = K[k]; if (!c) return; if (c.L.length >= c.d.n) c.L.shift(); c.L.push({ x, y, z, s, t: LIFE * .6, vx: v[0], vy: v[1], vz: v[2], w: new Vector3(...w), f: 1, q: q ? q.clone() : new Quaternion() }); c.dirty = 1; },
    step(dt, mv) { for (const k in K) { const c = K[k]; if (!c.L.length && !c.dirty) continue; for (const e of c.L) { if (e.f && mv) { mv(e, dt, .02); const l = e.w.length(); if (l > .01) e.q.premultiply(Q.setFromAxisAngle(P.copy(e.w).divideScalar(l), l * dt)); c.dirty = 1; } e.t -= dt; if (e.t < FADE) c.dirty = 1; } if (!c.dirty) continue; c.L = c.L.filter((e) => e.t > 0); c.L.forEach((e, i) => put(c, i, e)); for (const m of c.ms) { m.q.count = c.L.length; m.q.visible = c.L.length > 0; m.q.instanceMatrix.needsUpdate = true; } c.dirty = 0; } },
    clear() { for (const k in K) { K[k].L = []; K[k].dirty = 1; } }, count: (k) => (k ? K[k].L.length : Object.values(K).reduce((a, c) => a + c.L.length, 0)), list: (k) => K[k].L, free() { for (const k in K) for (const m of K[k].ms) { m.q.removeFromParent(); m.q.dispose(); } } };
}
