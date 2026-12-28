/* lifts.js — the lifts that five arenas have in their outer wall, one for each side, behind the place where the squad begins. The shaft is outside the arena: it takes no room from anybody. Its doors are part of the wall for everything that walks, shoots and looks for a way; only the pictures before the match (lift.js) open them.
   z, y: where along the wall and how high its sill is · w, d, h: the car inside, metres · dw, dh: the doors · edge: distance of the wall from the middle, where it is not half the size of the arena · tower: there is no wall yet, a shaft of its own is built
   Universe: PCM_REALISM_ARENA. */
export const LIFTS = {
  roofs: { z: 5, y: 0, w: 3.2, d: 3.6, h: 2.6, dw: 2.2, dh: 2.3, edge: 26, tower: 1, n: 'ลิฟต์บริการตึกสูง', en: 'HIGH-RISE SERVICE ELEVATOR', at: 'ROOF ACCESS', from: 31, to: 'R' },
  lab: { z: -4, y: 3.6, w: 3.2, d: 3.8, h: 2.55, dw: 2.2, dh: 2.3, n: 'ลิฟต์นิรภัยศูนย์วิจัย', en: 'SECURE RESEARCH ELEVATOR', at: 'LEVEL 2 · RESTRICTED', from: -4, to: '2' },
  ward: { z: 0, y: 0, w: 2.9, d: 4.2, h: 2.5, dw: 2, dh: 2.25, n: 'ลิฟต์ขนเตียงของหอผู้ป่วย', en: 'WARD SERVICE ELEVATOR', at: 'WARD 49', from: 4, to: 'G', down: 1 },
  /* NEXUS: down from the surface into the base */ blacksite: { z: 10, y: 0, w: 3.6, d: 4.4, h: 2.7, dw: 2.4, dh: 2.35, n: 'แท่นลำเลียงลงฐานใต้ดิน', en: 'TRANSIT PLATFORM', at: 'BLACKSITE 09 · ACCESS', from: 0, to: 'B9', down: 1 },
  bunker: { z: -6, y: 0, w: 3.8, d: 4.6, h: 2.8, dw: 2.8, dh: 2.45, n: 'ลิฟต์ขนของใต้ดิน', en: 'UNDERGROUND FREIGHT ELEVATOR', at: 'SUBLEVEL 7', from: 0, to: 'S7', down: 1 }
};
/* what is left of a box when a block of space is taken out of it */
function carve(B, X0, X1, Y0, Y1, Z0, Z1) {
  for (let i = B.length - 1; i >= 0; i--) { const b = B[i]; if (b.r >= 0 || b.hid) continue; const y = b.y || 0, x0 = b.x - b.w / 2, x1 = b.x + b.w / 2, z0 = b.z - b.d / 2, z1 = b.z + b.d / 2, y1 = y + b.h; if (x1 <= X0 + .001 || x0 >= X1 - .001 || z1 <= Z0 + .001 || z0 >= Z1 - .001 || y1 <= Y0 + .001 || y >= Y1 - .001) continue;
    B.splice(i, 1); const put = (a0, a1, c0, c1, e0, e1) => { if (a1 - a0 > .01 && c1 - c0 > .01 && e1 - e0 > .01) B.push({ ...b, x: (a0 + a1) / 2, w: a1 - a0, y: c0, h: c1 - c0, z: (e0 + e1) / 2, d: e1 - e0 }); }; const ax = Math.max(x0, X0), bx = Math.min(x1, X1), az = Math.max(z0, Z0), bz = Math.min(z1, Z1);
    put(x0, x1, y, y1, z0, az); put(x0, x1, y, y1, bz, z1); put(x0, ax, y, y1, az, bz); put(bx, x1, y, y1, az, bz); put(ax, bx, y, Math.max(y, Y0), az, bz); put(ax, bx, Math.min(y1, Y1), y1, az, bz); }
}
/* opens the outer wall for the two lifts of an arena and closes it again with their doors. → [{ s, x, y, z, yaw: into the arena, …of LIFTS }] */
export function shafts(def, B) {
  const L = LIFTS[def.k]; if (!L) return null; const X = L.edge || def.size[0] / 2, wm = def.wm || 'w';
  return [-1, 1].map((s) => { const x = s * X, zc = (s < 0 ? L.z : -L.z) || 0, at = (u0, u1) => (s < 0 ? [x + u0, x + u1] : [x - u1, x - u0]);
    if (L.tower) { const W = L.w / 2 + .45, H = L.y + L.h + .7, back = -.55 - L.d - .4, add = (u0, u1, v0, v1, y0, y1, m) => { const [a, b] = at(u0, u1); B.push({ x: (a + b) / 2, w: b - a, z: zc + (v0 + v1) / 2, d: v1 - v0, y: y0, h: y1 - y0, m, r: -1 }); }; carve(B, ...at(-1.2, .02), L.y + .02, H, zc - W, zc + W); add(-.3, 0, -W, W, L.y, H, wm); add(back, -.3, -W, -W + .3, L.y, H, wm); add(back, -.3, W - .3, W, L.y, H, wm); add(back - .3, back, -W, W, L.y, H, wm); add(back - .3, 0, -W - .1, W + .1, H, H + .22, 'e'); add(back - .3, -.02, -W, W, L.y - 7, L.y, wm); }
    else carve(B, ...at(-1.6, -.28), L.y - .3, L.y + L.h + .35, zc - L.w / 2 - .3, zc + L.w / 2 + .3);
    const O = [at(-1.6, .3), L.y, L.y + L.dh, zc - L.dw / 2, zc + L.dw / 2]; carve(B, ...O[0], O[1], O[2], O[3], O[4]); const [a, b] = at(-.2, -.04); B.push({ x: (a + b) / 2, w: b - a, z: zc, d: L.dw, y: L.y, h: L.dh, m: wm, r: -1, hid: 1, lift: 1 });
    return { ...L, k: def.k, s, x, z: zc, yaw: s < 0 ? 0 : Math.PI }; });
}
