/* beam.js — laser units and weapon lights that really send out light.
   The beam leaves the lens of the fitted unit and ends on the first thing in its way, where the dot sits. The lamp is a real spot light. Both follow the barrel, so they swing with recoil, reloads and inspections.
   A laser is adjusted by its owner so that the dot sits where the shots go; `corr` is that adjustment, kept from the last steady moment. */
import { ShaderChunk, Mesh, CylinderGeometry, MeshBasicMaterial, PlaneGeometry, SpotLight, AdditiveBlending, Vector3, Raycaster, Object3D } from 'three';
/* a lamp that is off, or that does not reach a spot, costs nothing there: the light sum is skipped for it. So the lamp of a weapon can be part of the scene from the first picture on. Added later it changes the number of lights, and every shader of the map would be built again in the middle of a fight */
{ const k = 'lights_fragment_begin', t = ShaderChunk[k], a = t.indexOf('getSpotLightInfo('), b = t.indexOf('RE_Direct(', a); if (a > 0 && b > 0 && !t.includes('/*lamp*/')) ShaderChunk[k] = t.slice(0, b) + '/*lamp*/ if ( directLight.color.r + directLight.color.g + directLight.color.b > 0. ) ' + t.slice(b); }
const RED = 0xff2418, GRN = 0x2bff4a, F0 = new Vector3(1, 0, 0), a = new Vector3(), b = new Vector3(), c = new Vector3(), d = new Vector3(), UP = new Vector3(0, 1, 0);
/* lenses of the fitted unit, in weapon space */
export function emitters(w) {
  if (w.EM) return w.EM; const L = [], P = w.P.laser; if (P) P.traverse((m) => { const k = m.isMesh && m.material.name; if (!['lzr', 'lzg', 'lmp'].includes(k)) return; m.geometry.computeBoundingBox(); const q = m.geometry.boundingBox; L.push({ k, p: new Vector3(q.max.x + .1, (q.min.y + q.max.y) / 2, (q.min.z + q.max.z) / 2) }); }); return (w.EM = L);
}
export function createBeams(S, C, star, keep, touch, far9) {
  const geo = keep(new CylinderGeometry(1, 1, 1, 6, 1, true)); geo.rotateZ(-Math.PI / 2); geo.translate(.5, 0, 0); const pg = keep(new PlaneGeometry(1, 1)), ray = new Raycaster(), corr = new Vector3(), basic = (col, o, map) => keep(new MeshBasicMaterial({ color: col, transparent: true, opacity: o, map: map || null, blending: AdditiveBlending, depthWrite: false, toneMapped: false }));
  const rows = [RED, GRN].map((col) => { const line = new Mesh(geo, basic(col, .34)), dot = new Mesh(pg, basic(col, 1, star)), core = new Mesh(pg, basic(0xffffff, .9, star)), glow = new Mesh(pg, basic(col, .8, star)); [line, dot, core, glow].forEach((m) => { m.frustumCulled = false; m.visible = false; m.raycast = () => {}; S.add(m); }); return { line, dot, core, glow }; });
  let lamp = null; const tgt = new Object3D(); S.add(tgt); const lens = new Mesh(pg, basic(0xfff6dc, .9, star)); lens.visible = false; lens.raycast = () => {}; S.add(lens); const out = { on: true, dot: null, light: false, has: 0 };
  const light = () => { if (!lamp) { lamp = new SpotLight(0xfff1d6, 0, 60, .3, .6, 1.05); S.add(lamp); lamp.target = tgt; } }; if (far9) light();
  const hide = () => { rows.forEach((r) => Object.values(r).forEach((m) => { m.visible = false; })); lens.visible = false; if (lamp) lamp.intensity = 0; out.dot = null; out.light = false; };
  /* steady = the gun is held and pointed, not being worked on */
  out.step = (w, solid, steady, dark, dt, ir) => { /* ir: seen through goggles, both colours are the same white-hot line */ if (out.ir !== !!ir) { out.ir = !!ir; rows.forEach((r, i) => { const c2 = ir ? 0xffffff : [RED, GRN][i]; [r.line, r.dot, r.glow].forEach((m) => m.material.color.setHex(c2)); r.dot.material.opacity = ir ? .5 : 1; r.core.material.opacity = ir ? .6 : .9; r.glow.material.opacity = ir ? .3 : .8; }); }
    hide(); const E = w && w.P && w.kind !== 'melee' ? emitters(w) : []; out.has = E.length ? (E.some((e) => e.k !== 'lmp') ? 1 : 0) + (E.some((e) => e.k === 'lmp') ? 2 : 0) : 0; if (!E.length || !out.on || !w.root.visible) return;
    a.copy(F0).transformDirection(w.g.matrixWorld); C.getWorldDirection(b); if (steady && a.dot(b) > .93) corr.lerp(c.copy(b).sub(a), Math.min(1, dt * 14)); a.add(corr).normalize();
    for (const e of E) { d.copy(e.p).applyMatrix4(w.g.matrixWorld);
      if (e.k === 'lmp') { light(); lamp.position.copy(d); tgt.position.copy(d).addScaledVector(a, 10); lamp.intensity = dark ? 130 : 95; out.light = true; lens.visible = true; lens.position.copy(d); lens.quaternion.copy(C.quaternion); lens.scale.setScalar(.055); continue; }
      const r = rows[e.k === 'lzg' ? 1 : 0]; ray.set(d, a); ray.far = 60; /* in a match the walls the bullets hit are asked, not the hundreds of thousands of triangles of the picture */ const D9 = far9 ? far9(d, a, 60) : 0, h = far9 ? D9 && { distance: D9, point: new Vector3().copy(d).addScaledVector(a, D9) } : ray.intersectObjects(solid, true).find((q) => q.object.visible), n = h ? h.distance : 60; r.line.visible = true; r.line.position.copy(d); r.line.quaternion.setFromUnitVectors(F0, a); const t = .0017; r.line.scale.set(n, t, t); r.line.material.opacity = ir ? .34 : dark ? .75 : .5;
      r.glow.visible = true; r.glow.position.copy(d); r.glow.quaternion.copy(C.quaternion); r.glow.scale.setScalar(.03);
      if (h) { const z = .07 + n * .02; for (const [m, k] of [[r.dot, 1], [r.core, .42]]) { m.visible = true; m.position.copy(h.point).addScaledVector(a, -.02); m.quaternion.copy(C.quaternion); m.scale.setScalar(z * k * (1 + .06 * Math.sin(performance.now() * .03))); } out.dot = h.point.toArray(); out.far = n; } }
    void touch; void UP; };
  out.hide = hide; return out;
}
