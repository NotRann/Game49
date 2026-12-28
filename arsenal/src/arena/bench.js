/* bench.js — pictures of weapons for the loadout screen of a running match. Uses the renderer of the match: a picture is drawn into a corner of its canvas just before the match itself is drawn over it, and copied from there. No second WebGL context, nothing is drawn while nothing changes. */
import { Scene, PerspectiveCamera, DirectionalLight, HemisphereLight, Group, Box3, Vector3, Color, Vector4 } from 'three';
import { gunMaker } from './view.js'; import { gearModel } from './gear_view.js'; import { createSightPic } from '../sightpic.js';
/* small pictures stay for the whole visit, whoever made them */ const done = new Map();
export function createBench(R, env) {
  const S = new Scene(), C = new PerspectiveCamera(22, 1, .02, 60), key = new DirectionalLight(0xfff4e4, 2.8), rim = new DirectionalLight(0xaecbf2, 2.4), H = new HemisphereLight(0xdfe8f2, 0x3a3632, .8); S.environment = env; S.environmentIntensity = 1.1; key.position.set(1.5, 3, 4); rim.position.set(-3, 2, -3); S.add(key, rim, H, C);
  let SP = null, sq = null; let main = gunMaker(), cur = null, k9 = '', want = null, cv = null, yaw = -.32, pitch = .14, zoom = 1, dirty = false, wait = 0; const Q = [], bg = new Color(), v4 = new Vector4(), col0 = new Color();
  const size = (o) => { const b = new Box3().setFromObject(o), c = b.getCenter(new Vector3()), s = b.getSize(new Vector3()); return { c, s }; };
  const wrap = (m) => { const G = new Group(), z = size(m); m.position.sub(z.c); G.add(m); G.userData.s = z.s; return G; };
  const make = (gm, id, att) => { if (id.startsWith('gear|')) { const g = gearModel(id.slice(5)); g.scale.setScalar(.01); return wrap(g); } const g = gm.make(id, att); return g ? wrap(g) : null; };
  function shoot(G, w, h, y, p, z, back, out) {
    const s = G.userData.s, a = w / h, half = Math.tan(C.fov * Math.PI / 360), D = Math.max((s.x * .5 + s.z * .3) / (half * a), (s.y * .5 + s.x * .06) / half) * 1.16 / z; C.aspect = a; C.position.set(0, 0, D + s.z); C.lookAt(0, 0, 0); C.near = Math.max(.01, D * .1); C.far = D * 4 + 4; C.updateProjectionMatrix(); G.rotation.set(p, y, 0, 'XYZ'); S.add(G);
    const e = R.domElement, pr = R.getPixelRatio(), k = Math.min(1, e.width / w, e.height / h), W = Math.floor(w * k), Hh = Math.floor(h * k), au = R.autoClear; R.getViewport(v4); R.getClearColor(col0); const ca = R.getClearAlpha(); R.setViewport(0, 0, W / pr, Hh / pr); R.setScissor(0, 0, W / pr, Hh / pr); R.setScissorTest(true); R.setClearColor(bg.set(back), 1); R.autoClear = true; R.render(S, C); R.setScissorTest(false); R.setViewport(v4); R.setClearColor(col0, ca); R.autoClear = au; S.remove(G);
    const x = out.getContext('2d'); if (out.width !== w || out.height !== h) { out.width = w; out.height = h; } x.drawImage(e, 0, e.height - Hh, W, Hh, 0, 0, w, h);
  }
  return {
    /* what is shown large, and where. The same weapon with the same parts is not built again */
    show(id, att, canvas) { cv = canvas; const k = id + '|' + JSON.stringify(att || {}); if (k !== k9) { k9 = k; want = [id, att]; } dirty = true; },
    /* what is seen through the sight: canvas, gun, parts, which step, what is behind; cb({ steps, at }) */ sight(c, id, att, n, bg, cb, near) { sq = c ? [c, id, att, n, bg, cb, near] : null; },
    turn(dx, dy) { yaw += dx; pitch = Math.max(-.9, Math.min(.9, pitch + dy)); dirty = true; }, zoom(f) { zoom = Math.max(.7, Math.min(3, zoom * f)); dirty = true; }, home() { yaw = -.32; pitch = .14; zoom = 1; dirty = true; }, get at() { return [yaw, pitch, zoom]; },
    /* small pictures, one every few frames, kept for the session. cb(url) */
    thumb(id, cb) { if (done.has(id)) return cb(done.get(id)); if (!Q.some((q) => q[0] === id && q[1] === cb)) Q.push([id, cb]); }, forget() { Q.length = 0; }, has: (id) => done.has(id), get waiting() { return Q.length; },
    /* is there anything to draw? */ get busy() { return !!(sq || Q.length || cv && (dirty || want)); },
    /* called once a frame before the match is drawn. every: frames between two small pictures */
    draw(every = 3) {
      if (sq) { const [c, id, att, n, b, cb, near] = sq; sq = null; try { SP = SP || createSightPic(R, env); const r = SP.draw(c, id, att, n, b, near); if (cb) cb(r); } catch (e) { console.warn('sight picture', e); } return; }
      if (cv && (dirty || want)) { if (want) { const [id, att] = want; want = null; cur = make(main, id, att); } dirty = false; const pr = Math.min(2, window.devicePixelRatio || 1), w = Math.round(cv.clientWidth * pr), h = Math.round(cv.clientHeight * pr); if (cur && w > 8 && h > 8) shoot(cur, w, h, yaw, pitch, zoom, '#27303a', cv); else dirty = !!cur; }
      else if (Q.length && (wait = (wait + 1) % every) === 0) { const [id] = Q[0], [gun, prt] = id.split('\n'); let u = ''; const gm = gunMaker(); try { const g = make(gm, gun, prt ? JSON.parse(prt) : {}), c = document.createElement('canvas'); if (g) { shoot(g, 224, 96, -.12, .06, 1, '#323c45', c); u = c.toDataURL('image/webp', .82); } } catch (e) { console.warn('arena thumb', id, e); } gm.free(); done.set(id, u); for (let i = Q.length - 1; i >= 0; i--) if (Q[i][0] === id) Q.splice(i, 1)[0][1](u); }
    },
    hide() { cv = null; }, free() { main.free(); if (SP) SP.free(); SP = null; sq = null; Q.length = 0; cur = null; } };
}
