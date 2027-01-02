/* parade.js — surfaces that are not on anybody yet when a match is loaded, but will be: the glass of sights, wood, laminate, clear plastic, engravings. The graphics driver builds a shader the first time it meets a kind of surface, and on Windows that stops the game for half a second and more. So one tiny piece of each kind stands in front of the eye behind the loading screen, and then goes.
   One key for each kind of shader, not for each colour: keys with the same shader cost nothing more */
import { Group, InstancedMesh, Mesh, MeshStandardMaterial, Matrix4 } from 'three';
import { mat } from '../forge.js';
export const KINDS = ['blk', 'pol', 'stl', 'prt', 'hole', 'wal', 'gls', 'glr', 'lens', 'kcl', 'ttn', 'mrk', 'lzr'];
/* gun: any weapon of a soldier, whose shape and way of taking shadows is borrowed; far: its plain shape for far away */
export function parade(gun, far) {
  const G = new Group(), own = []; let d = null; G.name = 'parade'; gun.traverse((m) => { if (!d && m.isMesh && m.geometry.attributes.wear) d = m; }); if (!d) return null;
  const like = (m) => { m.receiveShadow = d.receiveShadow; m.castShadow = d.castShadow; m.layers.mask = d.layers.mask; m.frustumCulled = false; G.add(m); return m; };
  for (const k of KINDS) like(new Mesh(d.geometry, mat(k)));
  /* many of one thing, for the depth and the shadow picture */ const im = new MeshStandardMaterial(), I = new InstancedMesh(d.geometry, im, 1); I.setMatrixAt(0, new Matrix4()); like(I); I.castShadow = I.receiveShadow = true; I.layers.mask = 1 | 2 | 64; own.push(I, im);
  if (far) { far.frustumCulled = false; G.add(far); } G.scale.setScalar(1e-4);
  return { g: G, free() { G.removeFromParent(); own.forEach((x) => x.dispose()); } };
}
