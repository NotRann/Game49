/* op_kit.js — small helpers for arenas whose two ends are not alike (maps27.js to maps30.js). Rules only. */
import { bags, drums } from './props.js'; import { hog, rubble } from './props_ww.js'; import { rect } from './region.js';
export const FL = { door: 1, pane: 3, breach: 2, dm: 'c', mat: 'brick' };
/* a row of starting places along z */ export const row = (x, Z, yaw = 0, y) => Z.map((z) => (y == null ? [x, z, yaw] : [x, z, yaw, y])), W0 = Math.PI;
/* a low wall with gaps, along x or z: pieces [from, to] */ export const low = (a, ax, at, L, h = 1.05, m = 'k', t = .45, y = 0) => { for (const [p, q] of L) ax === 'x' ? a((p + q) / 2, at, q - p, t, h, y, m) : a(at, (p + q) / 2, t, q - p, h, y, m); };
/* boxes one can hide behind: [x, z, kind] c crate, C two of them, b bags along x, B bags along z, d drums, r rubble, h hog */ export const cover = (a, L) => { for (const [x, z, k, o] of L) k === 'c' ? a(x, z, 1.4, 1.4, 1.15, 0, 'c') : k === 'C' ? (a(x, z, 2.6, 1.3, 1.25, 0, 'c'), a(x - .5, z, 1.2, 1.2, .9, 1.25, 'c')) : k === 'b' ? bags(a, x, z, 0, o || 3) : k === 'B' ? bags(a, x, z, 1, o || 3) : k === 'd' ? drums(a, x, z, o || 2) : k === 'r' ? rubble(a, x, z, o || 3.4, (o || 3.4) * .8, 1.15) : k === 'h' ? hog(a, x, z) : 0; };
export const sect = (x0, x1, z0, z1) => [rect(x0, x1, z0, z1)];
export const frame = (W, D, rim = 'stone', o = {}) => ({ rim, area: [rect(-W / 2, W / 2, -D / 2, D / 2)], ...o });
