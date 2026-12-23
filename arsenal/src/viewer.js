/* 3D weapon viewer (Three.js). Bundled into arsenal/viewer.min.js by arsenal/tools/build.sh and imported only when the Arsenal opens.
   Weapons are assembled from parts by forge.js. One weapon in memory at a time; draws only while something moves; everything is released on destroy(). */
import { Raycaster, Vector2, WebGLRenderer, Scene, PerspectiveCamera, Group, Box3, Vector3, PMREMGenerator, DirectionalLight, Mesh, PlaneGeometry, MeshBasicMaterial, CanvasTexture, RingGeometry, ACESFilmicToneMapping, SRGBColorSpace } from 'three';
import { assemble, freeMaterials } from './forge.js';
import { CAT } from './catalog.js';
import { createRange } from './range.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const LIGHT = { studio: { key: 0xffffff, k: 2.6, rim: 0xa9c4e8, r: 2.2, env: .85 }, warm: { key: 0xffc98a, k: 3, rim: 0xff8a4a, r: 1.5, env: .5 }, night: { key: 0x8fb4ff, k: 1.5, rim: 0x5f8dff, r: 3.2, env: .28 } };
const HOME = { yaw: -.42, pitch: .13, dist: 1 };
const free = (o) => o.traverse((m) => m.isMesh && m.geometry.dispose());                 // materials are shared by every weapon and released with the viewer
/* slot → part name, direction it slides in from, camera for the close-up */
const PART = { opt: ['optic', 0, 1, 0, -.5, .3, .42], muz: ['muzzle', 1, 0, 0, .55, .12, .42], bar: ['barrel', 1, 0, 0, .3, .12, .62], ub: ['underbarrel', 0, -1, 0, -.35, -.12, .42], mag: ['magazine', 0, -1, 0, -.35, .02, .46], grip: ['grip', 0, -1, 0, -.6, .04, .4], stk: ['stock', -1, 0, 0, -.55, .14, .5], las: ['laser', 0, 0, 1, .4, .16, .4], ammo: ['ammo', 0, 0, 1, -.1, .16, .34], trg: ['trg', 0, -1, 0, -.35, .05, .34] };
const slotOf = (k) => PART[k[0] === 'p' && PART[k.slice(1)] ? k.slice(1) : { pamm: 'ammo' }[k] || k];
const sock = (k) => (k === 'pamm' ? 'ammo' : k[0] === 'p' ? k.slice(1) : k);
export function createViewer(host, opt = {}) {
  const touch = !!opt.touch, calm = !!opt.reduced; let R;
  R = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });       // throws when WebGL is unavailable: caller shows the fallback
  R.outputColorSpace = SRGBColorSpace; R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  const cv = R.domElement; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab;outline:0'; cv.tabIndex = 0; cv.setAttribute('role', 'img'); host.appendChild(cv);
  const S = new Scene(), C = new PerspectiveCamera(30, 1, .05, 60), rig = new Group(); S.add(rig);
  const pm = new PMREMGenerator(R), room = new RoomEnvironment(), env = pm.fromScene(room, .04); S.environment = env.texture; room.dispose && room.dispose(); pm.dispose();
  const key = new DirectionalLight(0xffffff, 2), rim = new DirectionalLight(0xffffff, 2); key.position.set(-2.5, 4, 5); rim.position.set(3, 2.5, -5); S.add(key, rim);
  // stand: soft contact shadow + thin ring
  const sc = document.createElement('canvas'); sc.width = sc.height = 128; { const d = sc.getContext('2d'), q = d.createRadialGradient(64, 64, 4, 64, 64, 62); q.addColorStop(0, 'rgba(0,0,0,.75)'); q.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = q; d.fillRect(0, 0, 128, 128); }
  const st = new CanvasTexture(sc), sh = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: st, transparent: true, depthWrite: false })); sh.rotation.x = -Math.PI / 2;
  const ring = new Mesh(new RingGeometry(1.32, 1.327, 96), new MeshBasicMaterial({ color: 0xf2a93b, transparent: true, opacity: .35 })); ring.rotation.x = -Math.PI / 2; S.add(sh, ring); sh.position.y = -.6; ring.position.y = -.602;
  const ray = new Raycaster(), hot = new Map(); let spec = null, K = 1, O = new Vector3(), foc = null, slide = null, glow = null, wid = '', hi = touch ? 1 : 2, fitD = 1;
  let model = null, req = 0, dead = false, raf = 0, last = 0, idle = 0, auto = !calm, enter = 1, lost = false, draws = 0;
  const v = { ...HOME, x: 0, y: 0, z: 0 }, t = { ...HOME, x: 0, y: 0, z: 0 }; let vy = 0, vp = 0;
  const minStep = touch ? 1000 / 31 : 0;                                                     // phones: 30 fps is plenty for a showroom
  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(touch ? 1.5 : 2, devicePixelRatio || 1)); R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix(); fp && fp.size(); wake(); }
  function base() { const half = 1.08; const f = C.fov * Math.PI / 360; return Math.max(half / Math.tan(f) / Math.max(.2, C.aspect), .78 / Math.tan(f)); }
  function draw() { const d = base() * v.dist * fitD, e = 1 - Math.pow(1 - enter, 3); C.position.set(v.x + Math.sin(v.yaw) * Math.cos(v.pitch) * d, v.y + Math.sin(v.pitch) * d, v.z + Math.cos(v.yaw) * Math.cos(v.pitch) * d); C.lookAt(v.x, v.y, v.z); if (model) { rig.position.y = (1 - e) * -.12; rig.scale.setScalar(.94 + .06 * e); } R.render(S, C); draws++; }
  function tick(now) {
    raf = 0; if (dead || lost || document.hidden) return; const dt = Math.min(.05, (now - last) / 1000 || .016); if (fp) { last = now; fp.step(dt); fp.draw(); draws++; raf = requestAnimationFrame(tick); return; } if (minStep && now - last < minStep) { raf = requestAnimationFrame(tick); return; } last = now;
    idle += dt; if (!down) { t.yaw += vy * dt; t.pitch += vp * dt; const f = Math.pow(.02, dt); vy *= f; vp *= f; if (auto && idle > 2.5 && model) t.yaw += dt * .32 * Math.min(1, idle - 2.5); }
    t.pitch = Math.max(-1.25, Math.min(1.25, t.pitch)); const k = 1 - Math.pow(.0008, dt); let mv = 0; for (const q of ['yaw', 'pitch', 'dist', 'x', 'y', 'z']) { const d = t[q] - v[q]; v[q] += d * k; mv += Math.abs(d); }
    if (enter < 1) enter = Math.min(1, enter + dt / .7);
    if (slide) { slide.t = Math.min(1, slide.t + dt / .32); const e = Math.pow(1 - slide.t, 3) * 9; slide.o.position.set(slide.d[1] * e, slide.d[2] * e, slide.d[3] * e); if (slide.t >= 1) slide = null; } if (glow && (glow.t -= dt) <= 0) unglow(); draw();
    if (down || slide || glow || mv > .0006 || enter < 1 || Math.abs(vy) + Math.abs(vp) > .01 || (auto && model)) raf = requestAnimationFrame(tick);          // otherwise: no loop at all
  }
  function wake() { if (!raf && !dead && !lost) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  const P = new Map(); let down = false, pd = 0, lx = 0, ly = 0, tap = 0;
  const pinch = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }, zoom = (f) => { t.dist = Math.max(.32, Math.min(1.6, t.dist * f)); idle = 0; wake(); };
  let fp = null; const on = (e, f, o) => cv.addEventListener(e, (ev) => (fp && /^(pointer|wheel|key)/.test(e) ? fpEv(e, ev) : f(ev)), o);
  /* first person: drag looks around; the buttons and keys belong to the workshop panel */
  function fpEv(e, ev) { if (e === 'wheel') { ev.preventDefault(); return; } if (e === 'pointerdown') { cv.setPointerCapture(ev.pointerId); P.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); if (ev.pointerType === 'mouse' && opt.onMouse) opt.onMouse(ev.button, true); } else if (e === 'pointermove') { const p = P.get(ev.pointerId); if (!p) return; fp.look(ev.clientX - p.x, ev.clientY - p.y); p.x = ev.clientX; p.y = ev.clientY; } else if (e === 'pointerup' || e === 'pointercancel') { P.delete(ev.pointerId); if (ev.pointerType === 'mouse' && opt.onMouse) opt.onMouse(ev.button, false); } wake(); }
  on('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); down = true; idle = 0; vy = vp = 0; lx = e.clientX; ly = e.clientY; if (P.size === 2) pd = pinch(); cv.style.cursor = 'grabbing'; const n = performance.now(); if (P.size === 1) { if (n - tap < 280) api.reset(); tap = n; } else tap = 0; wake(); });
  on('pointermove', (e) => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); idle = 0; if (P.size === 2) { const d = pinch(); if (pd) zoom(pd / d); pd = d; return; } const dx = e.clientX - lx, dy = e.clientY - ly, s = .0075 * Math.min(1, t.dist + .25); lx = e.clientX; ly = e.clientY; if (Math.abs(dx) + Math.abs(dy) > 3) tap = 0; t.yaw -= dx * s; t.pitch += dy * s; vy = -dx * s * 22; vp = dy * s * 22; wake(); });
  const up = (e) => { if (e.type === 'pointerup' && P.size === 1 && tap && performance.now() - tap < 260 && opt.onPart) { const k = api.pick(e.clientX, e.clientY); k && opt.onPart(k); } P.delete(e.pointerId); pd = 0; if (P.size) { const a = [...P.values()][0]; lx = a.x; ly = a.y; } else { down = false; cv.style.cursor = 'grab'; if (calm) vy = vp = 0; } wake(); }; on('pointerup', up); on('pointercancel', up);
  on('wheel', (e) => { e.preventDefault(); zoom(Math.exp(e.deltaY * .0011)); }, { passive: false });
  on('keydown', (e) => { const m = { ArrowLeft: ['yaw', .2], ArrowRight: ['yaw', -.2], ArrowUp: ['pitch', .15], ArrowDown: ['pitch', -.15] }[e.key]; if (m) { t[m[0]] += m[1]; } else if (e.key === '+' || e.key === '=') zoom(.85); else if (e.key === '-') zoom(1.18); else if (e.key === '0') api.reset(); else return; e.preventDefault(); e.stopPropagation(); idle = 0; wake(); });
  on('webglcontextlost', (e) => { e.preventDefault(); lost = true; opt.onLost && opt.onLost(); }); on('webglcontextrestored', () => { lost = false; opt.onRestored && opt.onRestored(); wake(); });
  const vis = () => { if (!document.hidden) wake(); }; document.addEventListener('visibilitychange', vis); const ro = new ResizeObserver(size); ro.observe(host);
  function unglow() { if (!glow) return; for (const [m, x] of glow.l) m.material = x; glow = null; }
  function clear() { unglow(); slide = null; if (model) { rig.remove(model); free(model); model = null; } }
  /* scale and centre come from the weapon in its factory form, so the gun does not jump around while parts are swapped */
  function build(id, att) {
    const e = CAT[id]; if (!e) throw new Error('no weapon ' + id); if (wid !== id) { spec = e.f(); const g = assemble(spec, {}, { hi: 1 }), b = new Box3().setFromObject(g), z = b.getSize(new Vector3()); free(g); K = 2 / Math.max(z.x, z.y * 1.6, z.z * 1.2); b.getCenter(O); O.multiplyScalar(-K); wid = id; const y = -z.y * K / 2 - .1; sh.position.y = Math.max(-.72, y); ring.position.y = sh.position.y - .002; sh.scale.set(z.x * K * 1.25, Math.max(.5, z.z * K * 3.2), 1); }
    const g = assemble(spec, att || {}, { hi }); g.scale.setScalar(K); g.position.copy(O); g.traverse((m) => { m.frustumCulled = false; }); clear(); model = g; rig.add(g); g.updateMatrixWorld(true); const b = new Box3().setFromObject(g); fitD = Math.max(1, Math.max(b.max.x, -b.min.x) * .97, Math.max(b.max.y, -b.min.y) / .74); return g;
  }
  function at(k) { const S0 = model && model.userData.sockets[sock(k)]; return S0 ? new Vector3(S0[0], S0[1], S0[2]).multiplyScalar(K).add(O) : null; }
  function aim(k) { const p = k && at(k), q = k && slotOf(k); foc = p ? k : null; if (p) { const R2 = 2 * Math.PI, y = v.yaw + ((q[4] - v.yaw + Math.PI) % R2 + R2) % R2 - Math.PI; Object.assign(t, { x: p.x, y: p.y, z: 0, yaw: y, pitch: q[5], dist: q[6] }); } else Object.assign(t, { x: 0, y: 0, z: 0, dist: 1 }); vy = vp = 0; idle = 0; wake(); }
  const flash = (k) => { unglow(); if (!model) return; const q = slotOf(k), g = model.children.find((c) => c.name === q[0]); if (!g) return; const l = []; g.traverse((m) => { if (!m.isMesh) return; let h = hot.get(m.material.name); if (!h) { h = m.material.clone(); if (h.emissive) { h.emissive.set(0xf2a93b); h.emissiveIntensity = .28; } hot.set(m.material.name, h); } l.push([m, m.material]); m.material = h; }); glow = { l, t: .55 }; };
  const api = {
    async load(id, att) { const n = ++req; await 0; if (n !== req || dead) return false; const same = wid === id && !!model; build(id, att); if (!same) { foc = null; Object.assign(t, HOME, { x: 0, y: 0, z: 0 }); v.x = v.y = v.z = 0; v.yaw = HOME.yaw - (calm ? 0 : .7); v.pitch = HOME.pitch; v.dist = HOME.dist; vy = vp = 0; enter = calm ? 1 : 0; idle = 0; } wake(); return true; },
    /* change of parts on the weapon that is already shown: old part out, new part slides onto its socket */
    refit(att, slot) { if (!model) return; build(wid, att); if (slot) { const q = slotOf(slot), o = model.children.find((c) => c.name === q[0]); if (o && !calm) { slide = { o, d: q, t: 0 }; o.position.set(q[1] * 9, q[2] * 9, q[3] * 9); } flash(slot); if (foc) aim(foc); } idle = 0; wake(); },
    focus(k) { aim(k); k && flash(k); return !!foc; }, get focused() { return foc; }, sockets: () => (model ? Object.fromEntries(Object.entries(model.userData.sockets).filter(([k, p]) => Array.isArray(p) && k !== 'end').map(([k, p]) => [k, { pos: p.slice(), rot: [0, 0, 0], scale: 1 }])) : {}), parts: () => (model ? model.children.map((c) => c.name) : []),
    pick(cx, cy) { if (!model) return null; const b = cv.getBoundingClientRect(); ray.setFromCamera(new Vector2((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2), C); const h = ray.intersectObject(model, true)[0]; if (!h) return null; const p = h.object.userData.part; return { optic: 'opt', sights: 'opt', muzzle: 'muz', barrel: 'bar', handguard: 'ub', pump: 'ub', bolt: 'ammo', underbarrel: 'ub', magazine: 'mag', grip: 'grip', stock: 'stk', laser: 'las', ammo: 'ammo', trg: 'trg', slide: 'bar', frame: 'mag' }[p] || null; },
    /* small picture of one part, drawn with the same renderer between two frames */
    thumb(id, slot, i, w = 132, h = 84) { const s0 = CAT[id].f(), g = assemble(s0, { [slot]: i }, { hi: 1 }), nm = slotOf(slot)[0]; [...g.children].forEach((c) => { if (c.name !== nm) g.remove(c), free(c); }); if (!g.children.length) return ''; const b = new Box3().setFromObject(g), c = b.getCenter(new Vector3()), z = b.getSize(new Vector3()); g.position.sub(c); const f = Math.max(z.x * .5 + z.z * .3, (z.y * .5 + z.z * .15) * w / h) * 1.14, H = new Group(); H.add(g); H.scale.setScalar(1 / f); const vis2 = [rig, sh, ring].map((o) => { const x = o.visible; o.visible = false; return x; }); S.add(H);
      const cam = new PerspectiveCamera(20, w / h, .05, 60), D = 1 / Math.tan(10 * Math.PI / 180) / (w / h) * 1; cam.position.set(D * -.42, D * .24, D * .87); cam.lookAt(0, 0, 0); const pr = R.getPixelRatio(), sz = R.getSize(new Vector2()), px = 2; R.setViewport(0, sz.y - h * px / pr, w * px / pr, h * px / pr); R.setScissor(0, sz.y - h * px / pr, w * px / pr, h * px / pr); R.setScissorTest(true); R.render(S, cam); const c2 = document.createElement('canvas'); c2.width = w * px; c2.height = h * px; c2.getContext('2d').drawImage(cv, 0, 0, w * px, h * px, 0, 0, w * px, h * px); R.setScissorTest(false); R.setViewport(0, 0, sz.x, sz.y); S.remove(H); free(g); [rig, sh, ring].forEach((o, k) => { o.visible = vis2[k]; }); draw(); return c2.toDataURL('image/webp', .8); },
    /* first-person range: replaces the turntable until it is left */
    range(o) { if (!fp) { down = false; P.clear(); fp = createRange({ R, env: env.texture, host, touch, calm, ...o }); wake(); } return fp; }, leaveRange() { if (fp) { const f = fp; fp = null; f.destroy(); P.clear(); wake(); } }, get fp() { return fp; },
    clear() { ++req; clear(); wid = ''; wake(); }, reset() { foc = null; Object.assign(t, HOME, { x: 0, y: 0, z: 0, yaw: v.yaw + ((HOME.yaw - v.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI }); vy = vp = 0; idle = 0; wake(); },
    closeUp() { if (foc) aim(null); t.dist = t.dist > .6 ? .45 : 1; idle = 0; wake(); return t.dist < .6; }, setAuto(x) { auto = !!x; idle = 9; wake(); }, get auto() { return auto; },
    light(n) { const L = LIGHT[n] || LIGHT.studio; key.color.set(L.key); key.intensity = L.k; rim.color.set(L.rim); rim.intensity = L.r; S.environmentIntensity = L.env; wake(); },
    stats: () => ({ geometries: R.info.memory.geometries, textures: R.info.memory.textures, tris: R.info.render.triangles, draws, weapon: wid, focus: foc, fp: !!fp, looping: !!raf, yaw: t.yaw, pitch: t.pitch, dist: t.dist, pr: R.getPixelRatio() }), draw,
    destroy() { dead = true; ++req; cancelAnimationFrame(raf); if (fp) { fp.destroy(); fp = null; } clear(); for (const h of hot.values()) h.dispose(); hot.clear(); freeMaterials(); for (const m of [sh, ring]) { m.geometry.dispose(); m.material.dispose(); } st.dispose(); env.dispose(); document.removeEventListener('visibilitychange', vis); ro.disconnect(); R.dispose(); R.forceContextLoss(); cv.remove(); } };
  api.light('studio'); size(); return api;
}
