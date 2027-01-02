/* apart.js — the same things, drawn from a second stage. three.js remembers the lamps of a scene by the scene. The depth and shadow pictures are drawn without lamps; drawn from the same scene they made it believe, twice in every picture, that the lamps had changed, and it worked out the shader of every lit surface anew (140 a picture, a millisecond and more). The second stage has the same children and lamps of its own */
import { Scene } from 'three';
const M = new WeakMap();
export const apart = (S, over) => { let P = M.get(S); if (!P) { P = new Scene(); M.set(S, P); } P.children = S.children; P.overrideMaterial = over; P.matrixWorldAutoUpdate = S.matrixWorldAutoUpdate; return P; };
