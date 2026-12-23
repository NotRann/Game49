/* forge.js — builds weapons from separate physical parts. Original geometry made for this game: no scans, no ripped or third-party models.
   Units are centimetres. +x = towards the muzzle, bore axis at y = 0, x = 0 at the front face of the receiver, z = sideways.
   A weapon is a specification (weapons.js); this file turns specification + fitted attachments into named parts and mounting sockets. */
import { Group, Mesh, Shape, Path, ExtrudeGeometry, CylinderGeometry, TubeGeometry, CatmullRomCurve3, SphereGeometry, TorusGeometry, LatheGeometry, Vector2, Vector3, MeshStandardMaterial, MeshPhysicalMaterial, CanvasTexture, RepeatWrapping, SRGBColorSpace, Color, Object3D, Matrix4 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
/* ================= materials (PBR, shared by every weapon) ================= */
const MAT = {}, TEX = {};
function noise(kind) {
  if (TEX[kind]) return TEX[kind]; const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  if (kind === 'wood') { x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); for (let i = 0; i < 150; i++) { const y = r() * n, a = 2 + r() * 7; x.strokeStyle = `rgba(${40 + r() * 40 | 0},${18 + r() * 18 | 0},4,${.08 + r() * .24})`; x.lineWidth = .6 + r() * 2.4; for (const o of [0, -n, n]) { x.beginPath(); x.moveTo(0, y + o); for (let k = 0; k <= 8; k++) x.lineTo(k * n / 8, y + o + Math.sin(k / 8 * 6.2832 + i) * a); x.stroke(); } } }
  else { for (let i = 0; i < n * n; i++) { let v = 128; if (kind === 'metal') v = 122 + r() * 26 + (r() < .015 ? 40 : 0); else if (kind === 'poly') v = 96 + r() * 70; else if (kind === 'brush') v = 118 + ((i / n | 0) * 7919 % 31) + r() * 10; else if (kind === 'grip') { const a = i % n, b = i / n | 0; v = ((a + b) % 16 < 3 || (a - b + 512) % 16 < 3) ? 50 : 190; } d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } x.putImageData(d, 0, 0); }
  const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 4; if (kind === 'wood') t.colorSpace = SRGBColorSpace; return TEX[kind] = t;
}
//            colour  metal rough texture bump
const DEF = { blk: [0x17191b, .72, .5, 'metal', .35], gun: [0x33383d, .85, .4, 'metal', .3], stl: [0x868d93, .96, .3, 'brush', .22], chr: [0xc6cbd0, 1, .16, 'brush', .08], blu: [0x1d2430, .93, .26, 'brush', .12], pol: [0x1a1b1d, .02, .74, 'poly', .5], gry: [0x4c5156, .05, .7, 'poly', .5], tan: [0x8a7350, .04, .7, 'poly', .5], od: [0x474d34, .02, .72, 'poly', .5], wht: [0xb9bcbc, .03, .62, 'poly', .4], wd: [0x744522, 0, .5, 'wood', .2], wdr: [0x8a3f1b, 0, .42, 'wood', .15], wdk: [0x472a18, 0, .5, 'wood', .2], bak: [0x7a3015, .02, .36, 'poly', .15], rub: [0x111213, 0, .95, 'poly', .8], chk: [0x141517, 0, .82, 'grip', 1.3], brs: [0xb08436, 1, .26, 'brush', .1], cop: [0xa4582e, 1, .32, 'brush', .1], red: [0xa8241c, .1, .5, 'poly', .3], org: [0xc9581a, .05, .5, 'poly', .3], ylw: [0xc79a1f, .1, .5, 'poly', .3], blue: [0x1f57a0, .1, .5, 'poly', .3], grn: [0x2f7a3d, .1, .5, 'poly', .3], hole: [0x050506, .2, .95, null, 0], tape: [0x26282a, 0, .9, 'poly', .9], skin: [0x7c1417, 0, .55, 'poly', .6] };
export function mat(k) {
  if (MAT[k]) return MAT[k]; let m;
  if (k === 'gls') m = new MeshPhysicalMaterial({ color: 0x16242c, metalness: .1, roughness: .04, clearcoat: 1, clearcoatRoughness: .02, transparent: true, opacity: .62, iridescence: .7, iridescenceIOR: 1.6 }); else if (k === 'glr') m = new MeshPhysicalMaterial({ color: 0x4a1c16, metalness: .1, roughness: .05, clearcoat: 1, transparent: true, opacity: .7, iridescence: 1 });
  else if (k === 'lens') { m = new MeshPhysicalMaterial({ color: 0x9fc6d8, metalness: 0, roughness: .03, transparent: true, opacity: .13, clearcoat: 1, depthWrite: false }); }
  else if (k === 'lzr') m = new MeshStandardMaterial({ color: 0x300505, emissive: 0xff2416, emissiveIntensity: 2.2 }); else if (k === 'lzg') m = new MeshStandardMaterial({ color: 0x053005, emissive: 0x2bff4a, emissiveIntensity: 1.8 }); else if (k === 'lmp') m = new MeshStandardMaterial({ color: 0x50503a, emissive: 0xfff3c8, emissiveIntensity: 1.5 });
  else { const [c, me, ro, t, b] = DEF[k] || DEF.gun; m = new MeshStandardMaterial({ color: c, metalness: me, roughness: ro }); if (t) { const x = noise(t); if (t === 'wood') { m.map = x; m.color.multiplyScalar(1.45); } else { m.bumpMap = x; m.bumpScale = b; } } }
  m.name = k; return MAT[k] = m;
}
export function freeMaterials() { for (const k in MAT) { MAT[k].dispose(); delete MAT[k]; } for (const k in TEX) { TEX[k].dispose(); delete TEX[k]; } }
/* ================= geometry pen ================= */
const box = (g) => { const p = g.attributes.position, n = g.attributes.normal, u = new Float32Array(p.count * 2), s = 1 / 7; for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)); u[i * 2] = (ax > ay && ax > az ? p.getZ(i) : p.getX(i)) * s; u[i * 2 + 1] = (ay > ax && ay > az ? p.getZ(i) : p.getY(i)) * s; } g.setAttribute('uv', new (g.attributes.uv ? g.attributes.uv.constructor : p.constructor)(u, 2)); return g; };
export class Pen {
  constructor(hi = 1) { this.hi = hi; this.B = {}; this.part = 'receiver'; this.M = new Matrix4(); this.st = []; }
  to(p) { this.part = p; return this; }
  push(x = 0, y = 0, z = 0, rz = 0, s = 1, ry = 0, rx = 0) { this.st.push(this.M.clone()); const o = new Object3D(); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s); o.updateMatrix(); this.M.multiply(o.matrix); return this; }
  pop() { this.M = this.st.pop(); return this; }
  add(g, m) { g = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); box(g); g.applyMatrix4(this.M); ((this.B[this.part] = this.B[this.part] || {})[m] = this.B[this.part][m] || []).push(g); return this; }
  /* side profile: flat [x,y,…]; w = width; o.b bevel, o.z offset, o.h holes, o.q smooth curve */
  ex(p, w, m, o = {}) { const b = Math.min(o.b == null ? .14 : o.b, w * .3), s = new Shape(); if (o.q) { const v = []; for (let i = 0; i < p.length; i += 2) v.push(new Vector2(p[i], p[i + 1])); s.moveTo(v[0].x, v[0].y); s.splineThru(v.slice(1).concat([v[0].clone()])); } else for (let i = 0; i < p.length; i += 2) s[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); for (const h of o.h || []) { const q = new Path(); for (let i = 0; i < h.length; i += 2) q[i ? 'lineTo' : 'moveTo'](h[i], h[i + 1]); q.closePath(); s.holes.push(q); } const g = new ExtrudeGeometry(s, { depth: Math.max(.02, w - 2 * b), bevelEnabled: b > .01, bevelSize: b * .8, bevelOffset: -b * .8, bevelThickness: b, bevelSegments: this.hi > 1 ? 2 : 1, curveSegments: o.q ? 10 : 6 }); g.translate(0, 0, -(w - 2 * b) / 2 + (o.z || 0)); return this.add(g, m); }
  bx(x0, x1, y0, y1, w, m, o) { return this.ex([x0, y0, x1, y0, x1, y1, x0, y1], w, m, o); }
  /* both sides: small plates, pins, slots standing .03 proud of a wall w wide */
  sd(x0, x1, y0, y1, w, m, t = .06) { for (const s of [1, -1]) this.ex([x0, y0, x1, y0, x1, y1, x0, y1], t * 2, m, { b: .02, z: s * w / 2 }); return this; }
  pin(x, y, r, w, m = 'gun') { return this.cz(x, y, r, w + .16, m); }
  cx(x0, x1, r, m, o = {}) { const g = new CylinderGeometry(o.r2 == null ? r : o.r2, r, Math.abs(x1 - x0), o.s || (this.hi > 1 ? 28 : 18), 1, !!o.open); g.rotateZ(-Math.PI / 2); g.translate((x0 + x1) / 2, o.y || 0, o.z || 0); return this.add(g, m); }
  cy(x, y0, y1, r, m, o = {}) { const g = new CylinderGeometry(o.r2 == null ? r : o.r2, r, Math.abs(y1 - y0), o.s || 18); g.translate(x, (y0 + y1) / 2, o.z || 0); return this.add(g, m); }
  cz(x, y, r, w, m, o = {}) { const g = new CylinderGeometry(r, r, w, o.s || (r > 2 ? 32 : 14)); g.rotateX(Math.PI / 2); g.translate(x, y, o.z || 0); return this.add(g, m); }
  ring(x, y, r, t, m, z = 0) { const g = new TorusGeometry(r, t, 8, 22); g.rotateY(Math.PI / 2); g.translate(x, y, z); return this.add(g, m); }
  ball(x, y, z, r, m) { const g = new SphereGeometry(r, 14, 10); g.translate(x, y, z); return this.add(g, m); }
  wire(p, r, m, closed) { const v = []; for (let i = 0; i < p.length; i += 3) v.push(new Vector3(p[i], p[i + 1], p[i + 2])); return this.add(new TubeGeometry(new CatmullRomCurve3(v, !!closed, 'catmullrom', .12), v.length * 7, r, 7, !!closed), m); }
  lathe(p, m, x = 0, y = 0) { const v = []; for (let i = 0; i < p.length; i += 2) v.push(new Vector2(Math.max(.001, p[i + 1]), p[i])); const g = new LatheGeometry(v, this.hi > 1 ? 28 : 18); g.rotateZ(-Math.PI / 2); g.translate(x, y, 0); return this.add(g, m); }
  /* Picatinny rail with real slots. side: 0 top, 1 bottom, 2 both sides */
  rail(x0, x1, y, m = 'blk', side = 0, hw = 0) { const L = x1 - x0; if (L < 1) return this; const d = side === 1 ? -1 : 1, st = this.hi > 1 ? 1 : 1.25, one = (f) => { f(x0, x1, 0, .34, 1.5); for (let x = x0 + .1; x < x1 - .4; x += st) f(x, x + st * .52, .3, .66, 2.1); }; if (side < 2) one((a, b, p, q, w) => this.bx(a, b, d > 0 ? y + p : y - q, d > 0 ? y + q : y - p, w, m, { b: .05 })); else for (const s of [1, -1]) one((a, b, p, q, w) => { this.push(0, y, 0, 0, 1, 0, s * Math.PI / 2); this.bx(a, b, hw + p, hw + q, w, m, { b: .05 }); this.pop(); }); return this; }
  finish(cast) { const G = new Group(); for (const p in this.B) { const g = new Group(); g.name = p; for (const m in this.B[p]) { const q = mergeGeometries(this.B[p][m], false); this.B[p][m].forEach((x) => x.dispose()); const e = new Mesh(q, mat(m)); e.userData.part = p; e.castShadow = !!cast; g.add(e); } G.add(g); } this.B = {}; return G; }
}
/* ================= standard parts ================= */
const mirror = (a) => a;
export const MUZ = {
  none(g, r) { g.cx(0, .3, r * .96, 'hole'); },
  crown(g, r) { g.cx(-.1, .5, r * 1.12, 'gun').cx(.45, .56, r * .5, 'hole'); },
  a2(g, r) { g.cx(-.6, 3.8, r * 1.22, 'blk'); for (let i = 0; i < 5; i++) { g.push(0, 0, 0, 0, 1, 0, i * 1.05 - 1.05); g.bx(1, 3.1, r * 1.12, r * 1.3, .28, 'hole', { b: .02 }); g.pop(); } g.cx(3.75, 3.86, r * .55, 'hole'); },
  prong(g, r) { g.cx(-.6, 1.6, r * 1.25, 'blk'); for (let i = 0; i < 3; i++) { g.push(0, 0, 0, 0, 1, 0, i * 2.094); g.bx(1.4, 4.4, r * .7, r * 1.25, .7, 'blk'); g.pop(); } },
  slant(g, r) { g.ex([-.6, -r * 1.25, 2.4, -r * 1.25, 1.1, r * 1.25, -.6, r * 1.25], r * 2.3, 'blk'); g.cx(1, 1.9, r * .6, 'hole'); },
  ak74(g, r) { g.cx(-.4, 1.2, r * 1.3, 'blk').cx(1.2, 6.4, r * 1.55, 'blk'); g.sd(2, 3.4, -r * .8, r * .8, r * 3.05, 'hole').sd(4.4, 5.4, -r * .8, r * .8, r * 3.05, 'hole'); g.cx(6.35, 6.5, r * .7, 'hole'); },
  brake(g, r) { g.cx(-.6, .8, r * 1.3, 'blk'); g.bx(.6, 5.4, -r * 1.35, r * 1.35, r * 3.1, 'blk'); for (let i = 0; i < 3; i++) g.sd(1.2 + i * 1.4, 1.9 + i * 1.4, -r, r, r * 3.1, 'hole'); g.cx(5.35, 5.5, r * .6, 'hole'); },
  big(g, r) { g.cx(-1, 1, r * 1.25, 'gun'); for (const s of [1, -1]) g.ex([.6, -r * 1.5, 7.4, -r * 1.5, 7.4, r * 1.5, .6, r * 1.5], 1.1, 'gun', { z: s * (r + 1.3) }); g.ex([.6, -r * 1.1, 1.8, -r * 1.1, 1.8, r * 1.1, .6, r * 1.1], r * 4, 'gun').bx(3.6, 4.6, -r * 1.1, r * 1.1, r * 4, 'gun').bx(6.4, 7.4, -r * 1.1, r * 1.1, r * 4, 'gun'); g.cx(1, 7, r * .9, 'gun').cx(7.3, 7.5, r * .6, 'hole'); },
  cone(g, r) { g.cx(-.4, 4.6, r * 1.1, 'blk', { r2: r * 2 }).cx(4.5, 4.62, r * 1.6, 'hole'); },
  comp(g, r) { g.cx(-.6, 5, r * 1.32, 'gun'); for (let i = 0; i < 4; i++) for (const a of [-.6, 0, .6]) { g.push(0, 0, 0, 0, 1, 0, a); g.bx(.9 + i, 1.4 + i, r * 1.2, r * 1.4, .4, 'hole', { b: .02 }); g.pop(); } g.cx(4.95, 5.1, r * .6, 'hole'); },
  ported(g, r) { g.bx(-.6, 5.6, -r * 1.25, r * 1.5, r * 2.7, 'blk'); g.sd(.8, 1.7, -r * .5, r * 1.1, r * 2.7, 'hole').sd(2.3, 3.2, -r * .5, r * 1.1, r * 2.7, 'hole').sd(3.8, 4.7, -r * .5, r * 1.1, r * 2.7, 'hole'); g.bx(1, 4.6, r * 1.42, r * 1.56, .7, 'hole', { b: .02 }); g.cx(5.55, 5.7, r * .6, 'hole'); },
  zehmn(g, r) { g.cx(-.6, 2.2, r * 1.35, 'stl'); for (let i = 0; i < 4; i++) { g.push(0, 0, 0, 0, 1, 0, i * 1.571 + .785); g.bx(2, 5.2, r * .75, r * 1.35, .62, 'stl'); g.pop(); } },
  bfb(g, r) { g.cx(-.8, 1, r * 1.4, 'gun'); g.ex([.8, -r * 1.7, 9.4, -r * 1.7, 10.2, -r * .8, 10.2, r * .8, 9.4, r * 1.7, .8, r * 1.7], r * 3.9, 'gun'); for (let i = 0; i < 4; i++) g.sd(1.6 + i * 2, 2.9 + i * 2, -r * 1.2, r * 1.2, r * 3.9, 'hole'); g.cx(10.1, 10.3, r * .65, 'hole'); },
  sup(g, r, o = {}) { const L = o.L || 17, R = o.R || 1.95, m = o.m || 'blk'; g.cx(-1.2, .6, r * 1.35, 'gun'); g.lathe([0, 0, 0, R * .8, .7, R, L - .7, R, L, R * .8, L, r * .65], m); g.cx(L - .05, L + .1, r * .62, 'hole'); if (o.k === 'ribs') for (let i = 0; i < 7; i++) g.cx(2 + i * 1.3, 2.6 + i * 1.3, R * 1.06, m); if (o.k === 'hex') g.push(0, 0, 0, 0, 1, 0, .3).cx(2, L - 2, R * 1.1, m, { s: 6 }).pop(); if (o.k === 'flats') g.sd(2, L - 2, -.9, .9, R * 1.9, 'gun'); if (o.k === 'wrap') g.cx(3, L - 3, R * 1.09, 'tape'); if (o.k === 'knurl') g.cx(1, 3.6, R * 1.05, 'chk').cx(L - 1.6, L - .8, R * 1.05, 'gun'); if (o.k === 'mono') { g.sd(1.6, L - 1.6, -.5, .5, R * 1.98, 'hole'); g.cx(.2, 1.2, R * 1.05, 'gun'); } if (o.k === 'band') g.cx(L * .3, L * .3 + .5, R * 1.04, 'gun').cx(L * .62, L * .62 + .5, R * 1.04, 'gun'); }
};
export const GRP = {
  ar(g, m = 'pol') { g.ex([2.4, .6, 2.6, -1.4, 1.6, -3.4, .3, -9.2, -3.3, -9.8, -2.6, -4.8, -2.9, -1.6, -4.2, .6], 2.9, m, { b: .5 }); g.ex([.6, -2.6, -.6, -8.6, -2.6, -8.9, -1.9, -4.8, -2.1, -2.6], 3.02, 'chk', { b: .06 }); },
  a2(g, m = 'pol') { g.ex([2.4, .6, 2.6, -1.4, 1.4, -3, 2, -4, 1, -5, .2, -9.4, -3.1, -9.9, -2.6, -4.8, -2.8, -1.6, -3.6, .6], 2.7, m, { b: .4 }); },
  ak(g, m = 'bak') { g.ex([1.7, .6, 1.8, -1.4, .7, -4, -.7, -9.4, -4.2, -9, -2.6, -4, -2.3, .6], 2.6, m, { b: .45 }); },
  thin(g, m = 'pol') { g.ex([1.6, .6, 1.7, -2, .3, -9, -2.6, -9.3, -2.2, -3, -2.8, .6], 2.5, m, { b: .4 }); },
  mg(g, m = 'pol') { g.ex([1.8, .6, 2, -2, 1.1, -10, -2.6, -10.4, -2.4, -3, -3, .6], 2.9, m, { b: .5 }); },
  curve(g, m = 'wd') { g.ex([1.8, .6, 2, -1.5, .9, -4, .7, -7, -.4, -9.8, -3.8, -9, -3.6, -6, -2.4, -3, -2.8, .6], 2.7, m, { b: .5 }); }
};
export const STK = {
  none() {},
  m4(g, o) { const x = o.x, y = o.y; g.cx(x - 18, x + .4, 1.5, 'blk', { y }); g.ex([x - 6, y + 2.1, x - 6, y - 2, x - 9, y - 3.2, x - 19, y - 8.8, x - 21.6, y - 8.8, x - 22, y + 2.3, x - 19, y + 2.6], 3.5, o.m || 'pol', { b: .4, h: [[x - 11.5, y - 3.2, x - 18, y - 6.8, x - 18, y - 3.2]] }); g.bx(x - 22.6, x - 21.8, y - 8.8, y + 2.2, 3.5, 'rub'); },
  a2(g, o) { const x = o.x, y = o.y; g.ex([x, y + 1.7, x, y - 1.7, x - 6, y - 2.6, x - 24, y - 9.4, x - 25.6, y - 9.4, x - 25.8, y + 1.6, x - 23, y + 2.1], 3.6, o.m || 'pol', { b: .7 }); g.bx(x - 26.4, x - 25.6, y - 9.4, y + 1.6, 3.7, 'rub'); },
  ctr(g, o) { const x = o.x, y = o.y; g.cx(x - 18, x + .4, 1.5, 'blk', { y }); g.ex([x - 5.4, y + 2.4, x - 5.4, y - 2.6, x - 15, y - 3.8, x - 19.4, y - 9.2, x - 22.2, y - 9.2, x - 22.4, y + 1.6, x - 20, y + 2.8], 4.2, o.m || 'pol', { b: .8 }); g.bx(x - 23.2, x - 22.2, y - 9.2, y + 1.6, 4.2, 'rub', { b: .3 }); },
  skel(g, o) { const x = o.x, y = o.y; g.ex([x + .4, y + 1.4, x + .4, y - 1.4, x - 17, y - 8.6, x - 21, y - 8.6, x - 21, y + 1.6, x - 2, y + 1.6], 1.9, o.m || 'blk', { b: .25, h: [[x - 4, y - .2, x - 18.6, y - 6.2, x - 18.6, y - .2]] }); g.bx(x - 22.2, x - 21, y - 8.8, y + 1.8, 3, 'rub'); },
  tri(g, o) { const x = o.x, y = o.y; for (const s of [1, -1]) g.wire([x + .4, y + .8, s * .9, x - 20, y + .6, s * .9, x - 22, y - 4, s * .6, x - 21, y - 7.4, s * .9, x - 2, y - 1.6, s * .9], .5, 'blk'); g.ex([x - 21, y + 1.4, x - 21, y - 8.4, x - 22.4, y - 8.4, x - 23, y - 3, x - 22.4, y + 1.4], 2.6, 'blk'); g.cz(x - 1.4, y - .4, 1.5, 2.6, 'blk'); },
  akw(g, o) { const x = o.x, y = o.y; g.ex([x + .4, y + 1.3, x + .4, y - 1.8, x - 6, y - 2.8, x - 23, y - 9.6, x - 25, y + .6, x - 21, y + 1], 3.2, o.m || 'wd', { b: .8 }); g.ex([x - 23, y - 9.6, x - 23.8, y - 9.6, x - 25.9, y + .7, x - 25, y + .7], 3.3, 'gun'); },
  akp(g, o) { const x = o.x, y = o.y; g.ex([x + .4, y + 1.4, x + .4, y - 1.8, x - 5, y - 2.6, x - 22, y - 9, x - 24, y + .8, x - 21, y + 1.2], 3, o.m || 'pol', { b: .6 }); g.sd(x - 19, x - 7, y - 2.8, y - 2, 3, 'hole'); g.ex([x - 22, y - 9, x - 22.8, y - 9, x - 24.9, y + .8, x - 24, y + .8], 3.1, 'rub'); g.cz(x - 1, y - .2, 1.1, 3.3, 'gun'); },
  ace(g, o) { const x = o.x, y = o.y; g.bx(x - 2, x + .4, y - 2, y + 1.6, 3, 'gun').cx(x - 16, x - 1, 1.5, 'pol', { y }); g.ex([x - 6, y + 2, x - 6, y - 1.8, x - 17, y - 7.6, x - 20, y - 7.6, x - 20.4, y + 2.2], 3.4, 'pol', { b: .5 }); g.bx(x - 21, x - 20.2, y - 7.6, y + 2, 3.4, 'rub'); },
  hk(g, o) { const x = o.x, y = o.y; g.ex([x + .3, y + 2, x + .3, y - 3, x - 4, y - 4, x - 22, y - 8.6, x - 24, y - 8.6, x - 24.2, y + 1.6, x - 6, y + 2.2], 3.2, o.m || 'pol', { b: .7 }); g.bx(x - 25, x - 24, y - 8.6, y + 1.6, 3.3, 'rub'); },
  hkr(g, o) { const x = o.x, y = o.y; g.bx(x - 1.6, x + .3, y - 3.4, y + 2.2, 4, 'blk'); for (const s of [1, -1]) g.bx(x - 15, x, y + .4, y + 1.5, .55, 'gun', { z: s * 1.9 }); g.ex([x - 15, y + 2, x - 15, y - 7, x - 16.6, y - 7, x - 17, y - 2, x - 16.6, y + 2], 4.4, 'rub', { b: .4 }); },
  pdw(g, o) { const x = o.x, y = o.y; g.bx(x - 1.4, x + .4, y - 2.2, y + 1.6, 3.4, 'blk'); for (const s of [1, -1]) g.cx(x - 12.5, x, .42, 'gun', { y: y + .5, z: s * 1.3 }); g.ex([x - 12, y + 2.2, x - 12, y - 6.4, x - 13.6, y - 6.4, x - 14.2, y - 2, x - 13.6, y + 2.2], 3.2, 'pol', { b: .4 }); },
  wire(g, o) { const x = o.x, y = o.y; for (const s of [1, -1]) g.wire([x + 2, y, s * 1.6, x - 14, y, s * 1.6, x - 17, y - .4, s * 1.4, x - 17.6, y - 5, s * 1.2, x - 17, y - 6.4, 0], .32, 'gun'); },
  prec(g, o) { const x = o.x, y = o.y; g.ex([x + .4, y + 1.6, x + .4, y - 2.4, x - 4, y - 3, x - 9, y - 3, x - 14, y - 7.6, x - 23.4, y - 7.6, x - 23.6, y + 1.2], 3.4, o.m || 'pol', { b: .5, h: [[x - 12.6, y - 2.2, x - 16, y - 5.4, x - 19, y - 5.4, x - 19, y - 2.2]] }); g.ex([x - 8.5, y + 1.2, x - 19, y + 1.2, x - 19, y + 3.2, x - 9.5, y + 3.2], 3, 'rub', { b: .5 }); g.cz(x - 10, y + .6, .7, 4, 'gun').cy(x - 21.4, y - 9.6, y - 7.4, .8, 'gun'); g.bx(x - 24.8, x - 23.5, y - 7.8, y + 1.2, 3.6, 'rub', { b: .35 }); },
  scar(g, o) { const x = o.x, y = o.y; g.bx(x - 2.4, x + .4, y - 2.6, y + 2.2, 3.4, 'gun'); g.ex([x - 2, y + 1.8, x - 2, y - 2.4, x - 9, y - 3.4, x - 17, y - 9, x - 22.4, y - 9, x - 23, y + 1.6, x - 19, y + 1.6, x - 18, y + 3.4, x - 7, y + 3.4, x - 6, y + 1.8], 3.6, o.m || 'tan', { b: .5 }); g.bx(x - 24, x - 22.8, y - 9, y + 1.4, 3.7, 'rub', { b: .3 }); g.sd(x - 16, x - 9, y - 2, y - .8, 3.6, 'hole'); },
  tube(g, o) { const x = o.x, y = o.y; g.cx(x - 15, x + .4, 1.45, 'blk', { y }).cx(x - 16.4, x - 15, 1.6, 'rub', { y }); },
  rifle(g, o) { const x = o.x, y = o.y, m = o.m || 'wd'; g.ex([x + 1, y + 1, x + 1, y - 1.9, x - 3, y - 3.4, x - 7, y - 3.8, x - 10, y - 5.4, x - 28, y - 11.6, x - 29.6, y - 11.6, x - 30.6, y - 1.6, x - 13, y + .3, x - 6, y - .6], 3.5, m, { b: .9 }); g.ex([x - 29.6, y - 11.7, x - 30.8, y - 11.7, x - 31.8, y - 1.6, x - 30.6, y - 1.6], 3.5, o.b || 'gun', { b: .3 }); },
  monte(g, o) { const x = o.x, y = o.y, m = o.m || 'pol'; g.ex([x + 1, y + 1, x + 1, y - 2, x - 3, y - 3.6, x - 8, y - 7.4, x - 11, y - 7.2, x - 13, y - 5.6, x - 28, y - 11, x - 29.4, y - 11, x - 30, y + .6, x - 14, y + 1.6, x - 8, y - .4], 3.7, m, { b: .9 }); g.ex([x - 29.3, y - 11.1, x - 31, y - 11.1, x - 31.6, y + .5, x - 30, y + .6], 3.6, 'rub', { b: .4 }); },
  club(g, o) { STK.rifle(g, { ...o, b: 'gun' }); }
};
/* attachments that replace a stock */
const STA = [['none'], ['tube'], ['ctr'], ['ace'], ['pdw'], ['prec'], ['a2'], ['wire'], ['tri'], ['m4', 'tan'], ['skel'], ['skel', 'stl'], ['scar', 'pol']];
/* magazine as a swept box. w = z width, d = front-to-back, n = length, c = curve forward, l = lean */
export function magazine(g, o) {
  const { w = 2.4, d = 6, n = 17, c = 0, l = 0, m = 'pol', k = 'box', rib = 1 } = o, N = 10, F = [], R = [];
  if (k === 'drum') { const r = (o.r || 6.4) * Math.min(1.35, o.sc || 1); g.ex([-d / 2, 1.4, d / 2, 1.4, d / 2 + .1, -4, -d / 2 - .1, -4], w, m); g.cz(.4, -r - 2.4, r, w * 2.2 + 1.2, m); for (const s of [1, -1]) { g.cz(.4, -r - 2.4, r * .82, .3, 'gun', { z: s * (w * 1.1 + .62) }); g.cz(.4, -r - 2.4, r * .22, .5, 'stl', { z: s * (w * 1.1 + .7) }); } return -r * 2 - 2.4; }
  if (k === 'twin') { const q = Math.min(1.3, o.sc || 1); for (const s of [1, -1]) { g.cz(s * (d * .62) * q, -7.6, 5.4 * q, w * 1.5, m); g.cz(s * (d * .62) * q, -7.6, 1.2, w * 1.5 + .4, 'gun'); } g.bx(-d / 2, d / 2, -8, 1.4, w, m); return -13; }
  const P = (t) => [l * t + c * t * t, -n * t]; for (let i = 0; i <= N; i++) { const t = i / N, [x, y] = P(t), a = Math.atan2(l + 2 * c * t, n), dx = Math.cos(a) * d / 2, dy = Math.sin(a) * d / 2; F.push(x + dx, y + dy); R.unshift(x - dx, y - dy); }
  const Rr = []; for (let i = 0; i < R.length; i += 2) Rr.push(R[i], R[i + 1]); g.ex([d / 2, 1.6, ...F, ...Rr, -d / 2, 1.6], w, m, { b: .22 });
  if (rib) for (let i = 2; i < N; i += rib) { const t = i / N, [x, y] = P(t), a = Math.atan2(l + 2 * c * t, n); g.push(x, y, 0, a); g.sd(-d * .4, d * .4, -.16, .16, w, m, .1); g.pop(); }
  { const [x, y] = P(1), a = Math.atan2(l + 2 * c, n); g.push(x, y, 0, a); g.ex([-d / 2 - .35, -.8, d / 2 + .45, -.8, d / 2 + .3, .5, -d / 2 - .2, .5], w + .5, o.base || m, { b: .2 }); if (o.loop) g.wire([-1.4, -.7, 0, -1.6, -3, 0, 0, -3.9, 0, 1.6, -3, 0, 1.4, -.7, 0], .42, 'rub'); g.pop(); }
  if (o.band) { const [x, y] = P(.62), a = Math.atan2(l + 1.24 * c, n); g.push(x, y, 0, a); g.bx(-d / 2 - .12, d / 2 + .12, -.55, .55, w + .26, o.band, { b: .05 }); g.pop(); }
  return -n;
}
/* ================= optics: drawn from the rail surface (y = 0) upwards, centred on x = 0 ================= */
const clamp2 = (g, x0, x1, h, m = 'blk') => { g.bx(x0, x1, -.35, .5, 2.5, m); g.bx(x0 + .3, x1 - .3, .4, h, 1.6, m); g.cz(x0 + .8, .1, .45, 3.1, 'gun').cz(x1 - .8, .1, .45, 3.1, 'gun'); };
const scope = (g, o) => { const { L, r, ob, ey, y, m = 'blk' } = o, h = L / 2; g.lathe([-h, 0, -h, ey, -h + L * .2, ey, -h + L * .27, r, h - L * .3, r, h - L * .17, ob, h, ob, h, 0], m, 0, y); g.cx(-h - .06, -h + .05, ey * .84, 'gls', { y }).cx(h - .05, h + .06, ob * .88, 'gls', { y }); g.cx(-h + L * .22, -h + L * .27, ey * 1.04, 'chk', { y }); g.cy(0, y + r - .2, y + r + 1.5, .95, m).cy(0, y + r + .5, y + r + 1.3, 1.02, 'chk'); g.cz(0, y, .95, r * 2 + 2.6, m); for (const x of [-L * .13, L * .13]) { g.bx(x - .7, x + .7, -.35, y, 1.5, 'gun'); g.cx(x - .7, x + .7, r * 1.22, 'gun', { y }); g.cz(x, .1, .4, 3, 'gun'); } };
/* a window you can really look through: two posts, a bridge, a sill and thin glass */
const win = (g, x0, x1, y0, y1, w, m, t = .22) => { for (const s of [1, -1]) g.bx(x0, x1, y0, y1, t, m, { z: s * (w / 2 - t / 2), b: .06 }); g.bx(x0, x1, y1 - t, y1 + .06, w, m, { b: .08 }).bx(x0, x1, y0 - .1, y0 + t, w, m, { b: .06 }); g.bx((x0 + x1) / 2 - .05, (x0 + x1) / 2 + .05, y0 + t, y1 - t, w - 2 * t, 'lens', { b: .01 }); };
const pipe = (g, x0, x1, y, R, m, t = .18) => { const o = new Shape(); o.absarc(0, 0, R, 0, Math.PI * 2); const h = new Path(); h.absarc(0, 0, R - t, 0, Math.PI * 2, true); o.holes.push(h); const e = new ExtrudeGeometry(o, { depth: x1 - x0, bevelEnabled: false, curveSegments: g.hi > 1 ? 18 : 12 }); e.rotateY(Math.PI / 2); e.translate(x0, y, 0); g.add(e, m); for (const x of [x0 + .12, x1 - .12]) g.cx(x - .03, x + .03, R - t, 'lens', { y }); };
/* what the eye needs from each optic: y = height of the sight line over the rail, x = eye side of the housing, r = half the free window, mag, reticle */
export const OPM = [[2.9, 1.1, 1, 1, 'dot'], [3.15, .7, 1, 1, 'dot'], [3.1, -4.5, 1.4, 3, 'chev'], [4.4, 1, 1.2, 1, 'circ'], [3, -6.3, 1.3, 3.4, 'mil'], [3.2, -4.9, 1.3, 2.5, 'cross'], [3.2, -6.9, 1.3, 1, 'dot', 'nv'], [4.3, .4, 1.6, 1, 'holo', 'th'], [2.5, 1, .95, 1, 'dot'], [3.2, -3, 1.6, 1, 'dot'], [3, -4.1, 1.35, 3, 'cross'], [3, -5.5, 1.2, 3, 'chev'], [3.4, .4, 1.3, 1, 'circ'], [3.5, 1.9, 1.2, 1, 'chevr'], [3.4, -7.1, 1.2, 2, 'mil', 'th']];
export const POPM = [[1.75, .8, .8, 1, 'dot'], [1.45, .9, .85, 1, 'dot'], [2.25, .1, 1, 1, 'holo'], null, [2, -2.6, 1.1, 1, 'dot']];
export const OPT = [
  (g) => { clamp2(g, -1.9, 1.9, 1); g.ex([-1.9, .8, 1.9, .8, 1.9, 1.5, -1.9, 1.5], 2.7, 'blk'); win(g, .9, 1.7, 1.6, 4.2, 3, 'blk'); },
  (g) => { clamp2(g, -2, 2, .9); g.ex([-2.1, .8, 2.1, .8, 2.1, 1.7, -.6, 1.7, -2.1, 1.3], 2.8, 'tan'); win(g, .8, 1.7, 1.7, 4.6, 3.1, 'tan', .26); },
  (g) => { clamp2(g, -3.4, 3.4, 1.4); g.lathe([-4.4, 0, -4.4, 1.7, -2.6, 1.7, -2, 1.5, 2, 1.5, 3, 2.1, 4.8, 2.1, 4.8, 0], 'blk', 0, 3.1); g.cx(-4.45, -4.3, 1.4, 'gls', { y: 3.1 }).cx(4.7, 4.86, 1.85, 'glr', { y: 3.1 }); g.cy(0, 4.4, 5.6, .8, 'chk').cz(0, 3.1, .8, 4.2, 'chk'); },
  (g) => { clamp2(g, -3.8, 2.4, 1); g.ex([-4, .8, 2.6, .8, 2.6, 2.2, -4, 2.2], 3, 'gun'); for (const s of [1, -1]) g.ex([-.4, 2, 1.4, 2, 2.8, 6, 2, 6], .35, 'gun', { z: s * 1.45 }); g.bx(1.9, 2.3, 5.6, 6.1, 3.1, 'gun'); g.ex([-3.4, 2.1, -1.2, 2.1, -1.2, 3, -3.4, 3], 1.2, 'lzr', { b: .1 }); },
  (g) => { clamp2(g, -4, 4, 1.3); g.ex([-5.2, 1.2, 4.4, 1.2, 5.4, 2, 5.4, 5.2, 4.4, 5.8, -2, 5.4, -5.2, 4.6], 3.7, 'od', { b: .5 }); g.cx(-6.2, -5, 1.6, 'rub', { y: 3 }).cx(-6.26, -6.1, 1.3, 'gls', { y: 3 }).cx(5.2, 5.9, 1.9, 'blk', { y: 3.5 }).cx(5.85, 5.95, 1.7, 'glr', { y: 3.5 }); g.cz(0, 5, .7, 4.4, 'gun'); g.wire([-3, 5.4, 0, 0, 6.3, 0, 3.4, 5.9, 0], .22, 'org'); },
  (g) => { clamp2(g, -3.2, 3.2, 1.2); g.lathe([-4.8, 0, -4.8, 1.6, -3, 1.6, -2.4, 1.45, 1.4, 1.45, 2.4, 2.3, 4.2, 2.3, 4.2, 0], 'tan', 0, 3.2); g.cx(-4.86, -4.7, 1.3, 'gls', { y: 3.2 }).cx(4.1, 4.26, 2, 'gls', { y: 3.2 }); g.cy(-.4, 4.5, 5.6, .85, 'blk').cz(-.4, 3.2, .85, 4.4, 'blk'); },
  (g) => { clamp2(g, -4, 3.6, 1.4); g.ex([-5, 1.2, 4.6, 1.2, 4.6, 5.8, -3.6, 5.8, -5, 4.8], 4.6, 'gun', { b: .5 }); g.cx(4.4, 6.2, 2, 'blk', { y: 3.4 }).cx(6.1, 6.26, 1.7, 'glr', { y: 3.4 }).cx(-6.8, -4.8, 1.8, 'rub', { y: 3.2 }).cx(-6.86, -6.7, 1.3, 'lzg', { y: 3.2 }); g.cy(1.6, 5.6, 6.6, .8, 'chk').cy(-1.4, 5.6, 6.3, .6, 'grn'); },
  (g) => { clamp2(g, -3.8, 3.8, 1); g.ex([-4.6, .9, 4.2, .9, 4.2, 2.6, -4.6, 2.6], 4, 'blk', { b: .3 }); for (const s of [1, -1]) g.ex([-1, 2.4, 3.6, 2.4, 3.2, 6.6, .4, 6.6, -1, 4.4], .5, 'blk', { z: s * 2 }); g.bx(.4, 3.2, 6.1, 6.7, 4.4, 'blk'); g.bx(1.95, 2.05, 2.6, 6.2, 3.6, 'lens', { b: .01 }); g.cz(-3.2, 1.9, .8, 4.8, 'org'); },
  (g) => { clamp2(g, -1.7, 1.7, .8); g.ex([-1.8, .7, 1.8, .7, 1.8, 1.3, -1.8, 1.3], 2.5, 'gun'); g.wire([1.2, 1.2, 1.25, 1.2, 3, 1.25, 1.2, 3.9, 0, 1.2, 3, -1.25, 1.2, 1.2, -1.25], .24, 'gun'); g.bx(1.15, 1.25, 1.3, 3.5, 2.2, 'lens', { b: .01 }); },
  (g) => { clamp2(g, -2.2, 2.2, 1.35); pipe(g, -3, 3, 3.2, 1.9, 'blk'); for (const s of [1, -1]) g.cz(.4, 3.2, .8, .6, 'chk', { z: s * 2.1 }); g.bx(-.1, .1, 0, .1, .1, 'blk'); g.cy(.4, 5, 5.8, .75, 'blk'); },
  (g) => { clamp2(g, -3.2, 3.2, 1.3); g.cx(-4, -1.6, 1.7, 'rub', { y: 3 }).cx(-1.8, 4, 1.95, 'gun', { y: 3 }).cx(-4.06, -3.9, 1.35, 'gls', { y: 3 }).cx(3.9, 4.06, 1.7, 'glr', { y: 3 }); g.bx(-1, 1.6, 4.6, 5.6, 1.8, 'gun'); g.sd(-.6, 2.8, 2.4, 3.6, 3.86, 'blk'); },
  (g) => { clamp2(g, -3.6, 3.6, 1.2); g.ex([-4.6, 1.2, 3.8, 1.2, 4.8, 2, 4.8, 4.8, 3.6, 5.2, -3.4, 5, -4.6, 4.2], 3.5, 'blk', { b: .7 }); g.cx(-5.4, -4.4, 1.5, 'rub', { y: 3 }).cx(-5.46, -5.3, 1.2, 'gls', { y: 3 }).cx(4.7, 5.2, 1.75, 'gun', { y: 3.2 }).cx(5.15, 5.26, 1.5, 'gls', { y: 3.2 }); g.ex([-2.4, 4.9, 1.6, 5.1, 1.6, 5.8, -2.4, 5.6], 1.4, 'gun'); g.cz(0, 3.6, .7, 4.4, 'gun'); },
  (g) => { clamp2(g, -2.4, 2.4, .9); g.ex([-2.6, .8, 2.6, .8, 2.6, 1.9, -2.6, 1.9], 3, 'blk'); win(g, .4, 2.4, 1.8, 5, 3.5, 'blk', .3); g.sd(-2, 0, 1.1, 1.6, 3, 'gun'); },
  (g) => { g.ex([-3.4, -2.6, 3.4, -2.6, 3.4, -.4, -3.4, -.4], .9, 'gun', { z: 1.9 }); clamp2(g, -2.4, 2.4, 1); g.ex([-3, .8, 3, .8, 3, 2, -3, 2], 2.8, 'gun'); g.wire([2, 1.8, 1.4, 2.3, 4, 1.4, 2.3, 5, 0, 2.3, 4, -1.4, 2, 1.8, -1.4], .3, 'gun'); g.bx(2.05, 2.15, 2, 4.6, 2.5, 'lens', { b: .01 }); g.cz(-1.8, 1.4, .6, 3.6, 'brs'); },
  (g) => { clamp2(g, -4.2, 4.2, 1.5); g.ex([-5.4, 1.4, 5, 1.4, 5, 5.4, 3.6, 6, -4, 6, -5.4, 5], 4.2, 'tan', { b: .6 }); g.cx(4.8, 6.6, 2.1, 'blk', { y: 3.6 }).cx(6.5, 6.66, 1.8, 'glr', { y: 3.6 }).cx(-7, -5.2, 1.6, 'rub', { y: 3.4 }).cx(-7.06, -6.9, 1.2, 'lzg', { y: 3.4 }); for (let i = 0; i < 4; i++) g.cy(-2.6 + i * 1.5, 5.9, 6.4, .45, 'rub'); }
];
/* the scope a sniper rifle carries by default, and pistol sights */
export const SCOPE = (g, big) => scope(g, big ? { L: 38, r: 1.7, ob: 3.4, ey: 2.3, y: 4.6 } : { L: 31, r: 1.35, ob: 2.6, ey: 2, y: 3.9 });
export const PSO = (g) => { g.ex([-4, -3, 4, -3, 4, -.6, -4, -.6], .9, 'gun', { z: 1.8 }); g.bx(-3.6, 3.6, -.6, 1.2, 2, 'gun'); g.lathe([-10, 0, -10, 2, -5.6, 1.9, -4.6, 1.4, 4, 1.4, 6, 1.9, 13, 1.9, 13, 0], 'gun', 0, 3); g.cx(-10.06, -9.9, 1.6, 'gls', { y: 3 }).cx(12.9, 13.06, 1.6, 'gls', { y: 3 }).cy(0, 4.2, 5.6, 1, 'gun').cz(0, 3, 1, 4.4, 'gun'); };
export const POPT = [
  (g) => { g.ex([-1.8, 0, 1.8, 0, 1.8, .7, -1.8, .7], 2.4, 'blk'); win(g, .8, 1.5, .7, 2.9, 2.7, 'blk', .2); },
  (g) => { g.ex([-1.5, 0, 1.5, 0, 1.5, .5, -1.5, .5], 2.2, 'gun'); g.wire([1, .4, 1.05, 1, 1.9, 1.05, 1, 2.5, 0, 1, 1.9, -1.05, 1, .4, -1.05], .2, 'gun'); g.bx(.95, 1.05, .5, 2.2, 1.9, 'lens', { b: .01 }); },
  (g) => { g.ex([-2.4, 0, 2.2, 0, 2.2, 1, -2.4, 1], 2.6, 'blk'); for (const s of [1, -1]) g.ex([-.6, .9, 1.8, .9, 1.5, 3.6, .1, 3.6], .3, 'blk', { z: s * 1.25 }); g.bx(.1, 1.5, 3.3, 3.7, 2.8, 'blk'); g.bx(.95, 1.05, 1, 3.4, 2.2, 'lens', { b: .01 }); },
  (g) => { g.bx(-1.2, .2, 0, .55, 2.1, 'stl', { b: .08 }); for (const s of [1, -1]) g.bx(-1.1, .1, .5, 1.15, .72, 'stl', { z: s * .68, b: .05 }); for (const s of [1, -1]) g.cx(-1.32, -1.2, .16, 'lzg', { y: .8, z: s * .6 }); },
  (g) => { g.ex([-2.8, 0, 2.6, 0, 2.6, .7, -2.8, .7], 2.4, 'gun'); pipe(g, -2.6, 2.6, 2, 1.35, 'blk'); for (const s of [1, -1]) g.cz(0, 2, .5, .5, 'chk', { z: s * 1.5 }); }
];
/* ================= underbarrel: y = 0 is the underside of the handguard, hanging down ================= */
const foot = (g, m = 'blk', L = 4) => { g.bx(-L / 2, L / 2, -.9, .25, 2.5, m); g.cz(-L / 2 + .8, -.3, .4, 2.9, 'gun').cz(L / 2 - .8, -.3, .4, 2.9, 'gun'); };
const vg = (g, h, r, m, o = {}) => { foot(g, m); g.cy(0, -h, -.6, r * (o.t || .92), m, { r2: r }); for (let i = 0; i < (o.n || 4); i++) g.cy(0, -h * .28 - i * h * .16, -h * .22 - i * h * .16, r * 1.08, 'chk'); g.cy(0, -h - .4, -h + .1, r * 1.1, 'gun'); };
const gl = (g, c) => { g.bx(-9, 5.4, -1.4, .3, 2.6, 'blk'); g.cx(-7, 11, 2.35, 'gun', { y: -3.6 }).cx(10.9, 11.1, 2, 'hole', { y: -3.6 }).cx(-4, 6, 2.6, 'pol', { y: -3.6 }).cx(9.6, 10.6, 2.5, c, { y: -3.6 }); g.ex([-7, -1.4, -7, -6, -10.4, -6, -10.4, -1.4], 3, 'blk'); g.wire([-7.4, -5.8, 0, -7, -8.4, 0, -10, -8.4, 0, -10.2, -5.8, 0], .26, 'blk'); g.ex([-8.4, -5.6, -8, -5.6, -8.3, -7.4, -8.8, -7.4], .5, 'gun'); g.bx(8.4, 9, -1.4, 1.2, .6, 'gun'); };
export const UND = [
  (g) => { foot(g, 'pol', 6); g.ex([3, -.6, -1.8, -.6, -4, -4.4, -2.4, -5, 1, -3.4, 3.4, -1.6], 2.5, 'pol', { b: .4 }); },
  (g) => { vg(g, 8, 1.45, 'pol'); }, (g) => { vg(g, 9.4, 1.6, 'tan', { t: .8, n: 5 }); },
  (g) => { foot(g, 'blk', 4); g.ex([1.8, -.6, -1.8, -.6, -1, -2.6, .8, -3.4, 1.8, -2.6], 2.2, 'blk', { b: .3 }); },
  (g) => { foot(g, 'gun', 5); g.ex([2.4, -.6, -2.4, -.6, -1.6, -1.9, 1, -2.2, 2.2, -1.7], 2.3, 'gun', { b: .3 }); g.sd(-1.2, 1, -1.5, -1, 2.3, 'org'); },
  (g) => { vg(g, 9.8, 1.9, 'pol', { t: 1, n: 5 }); g.cy(0, -11, -9.8, 2.2, 'gun'); }, (g) => { vg(g, 7, 1.3, 'gun', { n: 3 }); g.cy(0, -7.6, -7.2, 1.5, 'red'); },
  (g) => { foot(g, 'blk', 5); g.cy(0, -4, -.6, 1.4, 'blk'); for (const s of [1, -1]) { g.push(0, -3.6, s * .9, .16, 1, 0, s * -.42); g.cy(0, -13, 0, .5, 'gun').cy(0, -13.8, -13, .75, 'rub'); g.pop(); } },
  (g) => { foot(g, 'gun', 4); g.ex([1.4, -.6, -1.4, -.6, -2.4, -4, -2.2, -8.4, .8, -8.8, 1.6, -4.4], 2.7, 'bak', { b: .5 }); },
  (g) => { vg(g, 8.6, 1.5, 'blk', { n: 4 }); }, (g) => { foot(g, 'od', 7); g.ex([3.4, -.6, -3.4, -.6, -3, -2, -1.6, -6.4, .6, -6.8, 1.6, -3, 3.4, -1.8], 2.6, 'od', { b: .45 }); },
  (g) => gl(g, 'ylw'), (g) => gl(g, 'org'), (g) => gl(g, 'wht')
];
/* ================= lasers: z = 0 is the side of the handguard, outwards = +z ================= */
const peq = (g, o) => { g.bx(-o.L / 2 + .6, o.L / 2 - .6, -.7, .7, .6, 'blk', { z: .15 }); g.ex([-o.L / 2, -o.h / 2, o.L / 2, -o.h / 2, o.L / 2, o.h / 2, -o.L / 2, o.h / 2], o.w, o.m, { z: o.w / 2 + .35, b: .25 }); (o.e || []).forEach(([y, z, r, m]) => { g.cx(o.L / 2 - .1, o.L / 2 + .5, r * 1.3, 'blk', { y, z: z + o.w / 2 + .35 }).cx(o.L / 2 + .42, o.L / 2 + .56, r, m, { y, z: z + o.w / 2 + .35 }); }); };
export const LAS = [
  (g) => peq(g, { L: 8, h: 3.4, w: 2.6, m: 'tan', e: [[.8, 0, .4, 'lzr'], [-.8, 0, .6, 'lmp']] }), (g) => peq(g, { L: 5.4, h: 2, w: 1.7, m: 'blk', e: [[0, 0, .4, 'lzr']] }), (g) => { g.bx(-1.2, 1.2, -.7, .7, .8, 'blk', { z: .3 }); g.cx(-3, 3, .9, 'gun', { z: 1.4 }).cx(2.95, 3.08, .4, 'lzg', { z: 1.4 }); },
  (g) => { g.bx(-1.6, 1.6, -.8, .8, .8, 'gun', { z: .3 }); g.cx(-4.4, 3.6, 1.15, 'od', { z: 1.6 }).cx(3.5, 4.4, 1.3, 'gun', { z: 1.6 }).cx(4.35, 4.5, .5, 'lzr', { z: 1.6 }); }, (g) => peq(g, { L: 4.4, h: 2.6, w: 1.5, m: 'gun', e: [[0, 0, .45, 'lzr']] }),
  (g) => { g.bx(-1.8, 1.8, -.8, .8, .8, 'blk', { z: .3 }); g.cx(-6, 3, 1.25, 'blk', { z: 1.8 }).cx(3, 5.4, 1.3, 'blk', { r2: 1.9, z: 1.8 }).cx(5.3, 5.5, 1.6, 'lmp', { z: 1.8 }).cx(-2, 0, 1.32, 'chk', { z: 1.8 }); }, (g) => peq(g, { L: 9.4, h: 3, w: 3, m: 'pol', e: [[.6, .5, .4, 'lzr'], [-.6, -.5, .4, 'lzg']] })
];
export const PLAS = [(g) => { g.bx(-3, 2.4, -2.2, -.1, 2.3, 'blk'); g.cx(2.3, 2.6, .4, 'lzr', { y: -1.2 }); }, (g) => { g.bx(-3.2, 1, -2.4, -.1, 2.4, 'tan'); g.cx(.8, 3.4, 1.25, 'tan', { y: -1.5 }).cx(3.3, 3.5, 1, 'lmp', { y: -1.5 }); }, (g) => { g.ex([-2.8, -.1, 2, -.1, 2, -1.4, 1, -2, -2.8, -1.8], 2.1, 'gun'); g.cx(1.9, 2.2, .35, 'lzg', { y: -.9 }); }, (g) => { g.bx(-2, 2.2, -1.5, -.1, 1.8, 'gry'); g.cx(2.1, 2.4, .32, 'lzr', { y: -.8 }); }, (g) => { g.bx(-3.4, 2.6, -2.6, -.1, 2.6, 'blk'); for (const s of [1, -1]) g.cx(2.5, 2.8, .4, s > 0 ? 'lzr' : 'lzg', { y: -1.4, z: s * .6 }); }];
/* ================= assembly ================= */
const SUPS = [{ L: 19, R: 2.05, k: 'mono' }, { L: 16, R: 1.9, m: 'tan' }, null, { L: 18, R: 2.2, k: 'wrap', m: 'od' }, null, { L: 13, R: 1.8, k: 'flats' }, null, { L: 15.5, R: 1.95, k: 'knurl' }, { L: 17, R: 2.1, k: 'ribs' }, { L: 16.5, R: 1.95, k: 'band' }];
const MZA = { 2: 'comp', 4: 'zehmn', 6: 'bfb', 10: 'ported', 11: 'brake' };
/* barrel attachments: [length ×, radius ×, finish, extra] */
const BRA = [[1.14, 1, 'blk'], [1.2, 1.05, 'gun', 'flute'], [1.32, 1.05, 'stl'], [.84, 1, 'blk'], [.55, 1, 'blk'], [.76, 1.04, 'gun'], [1.18, 1.35, 'blk'], [.72, .86, 'blk'], [.94, .84, 'stl'], [1.1, 1.2, 'gun', 'ring'], [1.06, 1.38, 'gun', 'flute'], [1.04, 1.24, 'blk', 'ring'], [1.25, 1, 'gun'], [1.12, 1.08, 'stl', 'spiral'], [.78, 1, 'gun'], [1.02, 1.12, 'blu']];
const GRA = [null, ['ar', 'rub'], ['mg', 'pol'], null, null, ['ar', 'gry'], ['a2', 'pol'], ['thin', 'pol'], ['thin', 'gry']];
export function assemble(spec, att = {}, o = {}) {
  const g = new Pen(o.hi || 1), s = spec, S = {}, pist = !!s.pistol, a = pist ? { muz: att.pmuz, bar: att.pbar, las: att.plas, opt: att.popt, mag: att.pmag, ammo: att.pamm } : att, has = (k) => a[k] != null && a[k] >= 0;
  s.rc && s.rc(g.to('receiver'));
  /* trigger: the fire-control attachment is a visibly different, coloured trigger */
  if (s.tr) { const [x, y] = s.tr, c = has('trg'); g.to(c ? 'trg' : 'receiver'); if (c && a.trg === 1) g.ex([x - .3, y, x + .5, y, x + .4, y - 3, x - .1, y - 3], .75, 'red', { b: .1 }); else g.ex([x - .5, y, x + .4, y, x + .1, y - 1.4, x + .8, y - 2.6, x + .3, y - 2.8, x - .5, y - 1.5], .7, c ? 'ylw' : 'gun', { b: .1 }); if (s.tg !== 0) { const w = s.tg || 5.4; g.to('receiver').wire([x + w * .55, y + .2, 0, x + w * .5, y - 2.6, 0, x + .2, y - 3.6, 0, x - w * .34, y - 3.1, 0, x - w * .4, y - .4, 0], .27, s.tgm || 'blk'); } S.trg = [x, y - 1.4, 0]; }
  /* barrel */
  const B = s.bl; let bl = B ? B.n : 0, br = B ? B.r : 1, bm = B ? B.m || 'blk' : 'blk', bx = '';
  if (B && has('bar') && !pist) { const q = BRA[a.bar] || [1, 1, 'blk']; bl = Math.max((s.hg && s.hg.min) || 4, bl * q[0]); br *= q[1]; bm = q[2]; bx = q[3] || ''; }
  if (B && !pist && B.n) {
    g.to('barrel'); const y = B.y || 0, hid = s.hg ? Math.min(s.hg.n || 0, bl) : 0; g.cx(-1, bl, br, bm, { y }); if (B.step) g.cx(-.5, Math.max(1, bl * .42), br * 1.28, bm, { y });
    const e0 = hid + .6, e1 = bl - 1.2; if (bx === 'flute') for (let i = 0; i < 6; i++) { g.push(0, y, 0, 0, 1, 0, i * 1.047); g.bx(Math.min(e0, bl * .5), e1, br * .9, br * 1.04, .32, 'hole', { b: .02 }); g.pop(); } if (bx === 'ring') for (let i = 0; i < 4; i++) g.cx(e1 - 1 - i * 1.5, e1 - .4 - i * 1.5, br * 1.12, 'gun', { y }); if (bx === 'spiral') for (let i = 0; i < 9; i++) { g.push(Math.max(e0, 1) + i * (e1 - e0) / 9, y, 0, 0, 1, 0, i * .7); g.bx(0, (e1 - e0) / 8, br * .9, br * 1.04, .3, 'hole', { b: .02 }); g.pop(); }
    if (B.gas) { const gx = Math.min(B.gas, bl - 2); g.bx(gx - 1.4, gx + 1.4, y - br * 1.4, y + br * 1.9, br * 2.9, 'blk', { b: .2 }); } if (B.ex) B.ex(g, bl, br);
    S.bar = [Math.max(hid, 2) + (bl - Math.max(hid, 2)) * .5, y, 0];
  }
  /* handguard keeps its length but never runs past a shorter barrel */
  if (s.hg) { const n = Math.min(s.hg.n, Math.max(5, bl - (s.hg.gap == null ? 1.6 : s.hg.gap))); g.to('handguard'); s.hg.f(g, n, s.hg); S.hgN = n; }
  /* muzzle */
  if (B && s.mz !== null && !pist) { const y = B.y || 0; g.to('muzzle').push(bl, y); if (has('muz')) { if (SUPS[a.muz]) MUZ.sup(g, br, SUPS[a.muz]); else MUZ[MZA[a.muz]](g, br); } else (MUZ[s.mz || 'crown'])(g, br, s.mzo || {}); g.pop(); S.muz = [bl + 2, y, 0]; S.end = [bl, y, 0]; }
  /* pistols: slide / barrel / light frame are one mechanism, handled by the pistol builder */
  if (pist) s.pf(g, a, S, has);
  /* magazine */
  if (s.mg) { const M = { ...s.mg }, base = { ...M }; g.to('magazine').push(M.x, M.y, 0, M.a || 0); let bot = 0;
    if (has('mag') && !pist) { const i = a.mag, f = [1.18, 1.36, 1.55, 1, 1, .8, .92, 1.05, 1, 1, 1.4][i]; M.sc = i <= 2 ? .92 + f * .2 : 1; M.d = M.d || 6; M.w = M.w || 3; M.n *= f; M.c = (M.c || 0) * f * f; M.l = (M.l || 0) * f; if (i === 3 || i === 5 || i === 10) M.loop = 1; if (i === 5) M.base = 'red'; if (i === 6) { M.c = 1.4; M.l = .8; M.band = 'grn'; M.m = 'tan'; } if (i === 7) { M.c = 3.4; M.l = 1.6; M.m = 'bak'; } if (i === 8) { M.c = 0; M.d *= .68; M.m = 'gun'; } if (i === 9) { M.k = s.belt ? 'box' : 'drum'; if (s.belt) { M.n *= 1.5; M.w *= 1.3; } M.r = Math.max(5.4, base.d * .95, base.k === 'drum' ? (base.r || 6.4) * 1.12 : 0); } if (i <= 2) M.base = 'gun';
      bot = (M.f || magazine)(g, M); if (i === 4 || i === 10) { g.push(0, -1.6, -(M.w + .5)); (M.f || magazine)(g, { ...M, loop: 0 }); g.pop(); { const cx = (M.l || 0) * .5 + (M.c || 0) * .25; g.bx(cx - M.d / 2 - .4, cx + M.d / 2 + .4, -M.n * .56, -M.n * .42, M.w * 2 + 1.3, 'tape', { b: .1, z: -(M.w + .5) / 2 }); } } }
    else bot = (M.f || magazine)(g, M); g.pop(); S.mag = [M.x + (M.a || 0) * 6 + (M.l || 0) * .5, M.y + bot * .5, 0]; S.magBot = bot; }
  /* ammunition: a round of the chosen type rests in the ejection port; its colour band marks the magazine (or the receiver on tube- and clip-fed guns) */
  if (!pist) { const p = s.am || [-5, 0], w = s.rw || 3.4; S.ammo = [p[0], p[1], w / 2]; if (has('ammo')) { const [tip, band] = [['cop', 'blue'], ['cop', 'grn'], ['stl', 'ylw'], ['cop', 'wht'], ['blk', 'blk'], ['org', 'org'], ['cop', 'red'], ['stl', 'stl'], ['stl', 'org'], ['brs', 'brs']][a.ammo] || ['cop', 'wht'], z = w / 2 - .3; g.to('ammo');
    if (s.shot) g.cx(p[0] - 2.6, p[0] + 2.6, .95, a.ammo === 5 ? 'org' : 'red', { y: p[1], z }).cx(p[0] - 3, p[0] - 1.8, .98, 'brs', { y: p[1], z }); else g.push(p[0], p[1], z).lathe([-2.8, 0, -2.8, .55, 1, .55, 1.7, .4, 2.2, .4, 2.2, 0], 'brs').lathe([2.1, .38, 2.8, .33, 3.7, 0], tip).pop();
    if (s.mg) { const M = { d: 6, w: 3, ...s.mg }; g.push(M.x, M.y, 0, M.a || 0); if (M.y < 0) g.bx(-M.d / 2 - .1, M.d / 2 + .1, -1.9, -1.2, M.w + .24, band, { b: .05 }); g.pop(); } else g.sd(p[0] - 2.6, p[0] + 2.6, p[1] - 1.7, p[1] - 1.35, w, band, .1); } }
  if (!pist && s.am && !s.xbow && !s.launcher && s.noport !== 1) { const p = s.am, w = s.rw || 3.4; g.to('bolt').bx(p[0] - 2.3, p[0] + 2.6, p[1] - .5, p[1] + .55, .1, 'stl', { z: w / 2 + .07, b: .02 }); }
  /* rear grip */
  if (s.gp) { const G = s.gp; g.to('grip').push(G.x, G.y, 0, G.a || 0, G.s || 1); const i = has('grip') ? a.grip : -1, q = GRA[i]; if (q) GRP[q[0]](g, q[1]); else GRP[G.k || 'ar'](g, G.m); if (i === 0) g.ex([.9, -2.2, -.5, -8.7, -2.9, -9, -2.1, -4.6, -2.3, -2.2], 3.2, 'chk', { b: .05 }); if (i === 3) for (let k = 0; k < 6; k++) { g.push(-.7 - k * .22, -3 - k * .95, 0, .3); g.bx(-2, 1.7, -.36, .36, 3.3, 'od', { b: .2 }); g.pop(); } if (i === 4) for (let k = 0; k < 6; k++) { g.push(-.7 - k * .22, -3 - k * .95, 0, k % 2 ? .5 : -.25); g.bx(-2, 1.7, -.3, .3, 3.3, 'skin', { b: .2 }); g.pop(); } if (i === 8) g.ex([1.4, -2.8, 2.2, -3.4, 1.2, -4.4], 2.6, 'gry'); if (i === 5) g.ex([-2.4, -.2, -4.4, .6, -4.6, -.6, -2.6, -2], 2.6, 'gry', { b: .3 }); g.pop(); S.grip = [G.x - 1, G.y - 5, 0]; }
  /* stock */
  if (s.sk) { const K = s.sk; g.to('stock'); if (has('stk')) { const [k, m] = STA[a.stk]; if (k === 'none') g.bx(K.x - 1, K.x + .3, K.y - 1.5, K.y + 1.5, 2.9, 'blk', { b: .3 }); else { if (!K.tube) g.bx(K.x - 1.2, K.x + .4, K.y - 1.9, K.y + 1.9, 3, 'blk', { b: .2 }); STK[k](g, { x: K.x - (K.tube ? 0 : .8), y: K.y, m }); } } else (K.f || STK[K.k || 'm4'])(g, K); S.stk = [K.x - 12, K.y - 2, 0]; }
  /* sights and optic: folding irons go away under an optic, fixed ones stay */
  const O = s.op; if (O) { const on = has('opt'), y = O.y; if (!on && s.si) s.si(g.to('sights'), S); if (on && s.fix) s.si(g.to('sights'), S); if (on && !pist) { g.to('optic'); if (O.base) O.base(g); g.push(O.x, y); OPT[a.opt](g); g.pop(); } else if (!on && !pist && O.d) { g.to('optic').push(O.x, y); O.d(g); g.pop(); } S.opt = [O.x, y + 2.6, 0]; if (on && !pist) { const q = OPM[a.opt]; S.eye = { x: O.x + q[1], y: y + q[0], r: q[2], mag: q[3], ret: q[4], fx: q[5] || '', k: q[3] > 1 || q[5] ? 'scope' : 'window' }; } else if (!on && O.d && O.e) S.eye = { x: O.x + O.e[0], y: y + O.e[1], r: O.e[2], mag: O.e[3], ret: O.e[4], fx: '', k: 'scope' }; }
  if (s.un && !pist) { const U = s.un, x = a.ub >= 11 ? Math.min(Math.max(U.x, 13.4), bl - 14) : Math.min(U.x, (S.hgN || 99) - 2.6, bl - 3); if (has('ub')) { g.to('underbarrel'); if (U.clamp) { g.cx(x - 1.8, x + 1.8, U.clamp, 'blk', { y: U.y + U.clamp - .3 }); } g.push(x, U.y); UND[a.ub](g); g.pop(); } S.ub = [x, U.y - 1, 0]; }
  if (s.la && !pist) { const L = s.la, x = Math.min(L.x, (S.hgN || 99) - 3.6, bl - 4); if (has('las')) { g.to('laser').push(x, L.y || 0, L.z); LAS[a.las](g); g.pop(); } S.las = [x, L.y || 0, L.z + 1]; }
  s.xt && s.xt(g.to('receiver'), S, bl);
  const G = g.finish(o.shadow); G.userData = { sockets: S, bl, spec: s.name }; return G;
}
export { mirror, scope };
