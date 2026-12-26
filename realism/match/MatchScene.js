/* MatchScene — Phaser renderer + loop driver for the Realism match.
 * The simulation (realism/native/) is stepped from Phaser's update(); this scene draws the whole world
 * with Phaser game objects: Graphics (cover, actors, bullets, fx, zones, lasers), pooled Text, a Phaser camera (zoom/scroll/shake) and two mask layers
 * (field-of-view fog + lighting) held in CanvasTextures because they are per-pixel alpha masks. Baked decals (blood/casings) are CanvasTextures too.
 * HUD, menus and input are scenes of their own (HudScene, MenuScene, InputScene, TouchScene). */
import { EffectsSystem } from './EffectsSystem.js';
const S = window.RLM_SIM;
const C = (s) => parseInt(s.slice(1), 16);
const TAU = Math.PI * 2;
export class MatchScene extends Phaser.Scene {
  constructor() { super('Match'); }
  create() {
    this.gFloor = this.add.graphics().setDepth(0);
    this.texDec = this.textures.addCanvas('rlm-dec', S.dec); this.imgDec = this.add.image(0, 0, 'rlm-dec').setOrigin(0).setDepth(.4);
    this.texCdec = this.textures.addCanvas('rlm-cdec', S.cdec); this.imgCdec = this.add.image(0, 0, 'rlm-cdec').setOrigin(0).setDepth(.45);
    this.gW = this.add.graphics().setDepth(1);
    this.gAdd = this.add.graphics().setDepth(2.5).setBlendMode(Phaser.BlendModes.ADD);
    this.mk = (k) => { const c = document.createElement('canvas'); c.width = 8; c.height = 8; return c; }; this.cvDark = this.mk(); this.cvFog = this.mk();
    this.texDark = this.textures.addCanvas('rlm-dark', this.cvDark); this.imgDark = this.add.image(0, 0, 'rlm-dark').setOrigin(0).setDepth(2);
    this.texFog = this.textures.addCanvas('rlm-fog', this.cvFog); this.imgFog = this.add.image(0, 0, 'rlm-fog').setOrigin(0).setDepth(3);
    this.gT = this.add.graphics().setDepth(4);
    this.gTAdd = this.add.graphics().setDepth(4.5).setBlendMode(Phaser.BlendModes.ADD);
    this.fx = new EffectsSystem(this, S);
    this.pool = new Map(); this.used = new Set(); this.frame = 0; this.gref = null; this.floorKey = '';
    this.cameras.main.setBackgroundColor('#080a0d');
    this.scale.on('resize', () => this.fitCam());
    this.fitCam();
    window.__rlmScene = this;
    if (this.scene.get('Night')) this.scene.launch('Night'); this.scene.launch('Input'); this.scene.launch('Hud'); this.scene.launch('Touch'); this.scene.launch('Menu');
  }
  fitCam() { this.cameras.main.setSize(this.scale.width, this.scale.height); }
  txt(key, x, y, str, size, color, bold) {
    let t = this.pool.get(key);
    if (!t) { t = this.add.text(0, 0, '', { fontFamily: 'Kanit,system-ui,sans-serif' }).setResolution(2).setOrigin(.5).setDepth(4.2); this.pool.set(key, t); }
    t.setStyle({ fontSize: size + 'px', color, fontStyle: bold ? 'bold' : '' }); t.setText(str).setPosition(x, y).setVisible(true); this.used.add(key); return t;
  }
  rot(g, x, y, ang, ox, oy, w, h, color, alpha = 1) {      // rectangle (ox,oy,w,h) in actor-local space, rotated by ang about (x,y)
    const c = Math.cos(ang), s = Math.sin(ang), P = [[ox, oy], [ox + w, oy], [ox + w, oy + h], [ox, oy + h]].map(([px, py]) => ({ x: x + px * c - py * s, y: y + px * s + py * c }));
    g.fillStyle(color, alpha).fillPoints(P, true);
  }
  dashRect(g, x, y, w, h, on, off) {
    const seg = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; for (let d = 0; d < L; d += on + off) { const e = Math.min(L, d + on); g.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * e, y1 + uy * e); } };
    seg(x, y, x + w, y); seg(x + w, y, x + w, y + h); seg(x + w, y + h, x, y + h); seg(x, y + h, x, y);
  }
  update(time, delta) {
    if (window.RLM_AUDIO) window.RLM_AUDIO.update(delta / 1000);
    const now = performance.now(); this._dt = this._t ? now - this._t : 16.7; S.step(this._dt); this._t = now;
    const G = S.G; if (!G) return;
    this.frame++; this.used.clear();
    const cam = S.cam, VW = S.VW, VH = S.VH, W = this.scale.width, H = this.scale.height, z = W / VW;
    const shx = G.shake ? (Math.random() * 2 - 1) * G.shake : 0, shy = G.shake ? (Math.random() * 2 - 1) * G.shake : 0;
    const c = this.cameras.main; c.setZoom(z); c.setScroll(cam.x + VW / 2 - W / 2 + shx, cam.y + VH / 2 - H / 2 + shy);
    // floor + grid redrawn only when the map/floor colour changes
    const fk = G === this.gref ? this.floorKey : '';
    if (G !== this.gref || S.FLOOR + '|' + S.cover.length === '') { }
    if (G !== this.gref) { this.gref = G; this.drawFloor(); this.texDec.refresh(); this.texCdec.refresh(); S.RLMD.dec = S.RLMD.cdec = 0; }
    if (this.frame % 6 === 0) { if (S.RLMD.dec) { S.RLMD.dec = 0; this.texDec.refresh(); } if (S.RLMD.cdec) { S.RLMD.cdec = 0; this.texCdec.refresh(); } }   // baked decals: upload only when drawn into (max 10 Hz)
    this.fx.update(G, Math.min(.05, (this._dt || 16) / 1000), cam, VW, VH);
    this.drawWorld(G, cam, VW, VH);
    this.fx.draw(cam, VW, VH);
    this.drawLight(G, cam, VW, VH);
    this.drawTop(G, cam, VW, VH);
    for (const [k, t] of this.pool) if (!this.used.has(k)) t.setVisible(false);
   
  }
  drawFloor() {
    const g = this.gFloor; g.clear(); g.fillStyle(C(S.FLOOR), 1).fillRect(0, 0, S.W, S.H);
    g.lineStyle(1, 0xffffff, .07); for (let x = 0; x <= S.W; x += 40) g.lineBetween(x, 0, x, S.H); for (let y = 0; y <= S.H; y += 40) g.lineBetween(0, y, S.W, y);
  }
  /* per-frame visibility flags (legacy computed these inside render(); the AI reads them on the next update) */
  visSync(G) { const p = G.p; for (const a of G.acts) a.vis = a.team === p.team || S.seen(p, a) || (S.DEVON && !!S.DF.rlReveal); }
  /* shared prop/weather primitives (realism_maps.js) drawn as Phaser Graphics */
  prims(g, P) {
    for (const q of P) {
      if (q[0] === 'r') g.fillStyle(C(q[5]), q[6]).fillRect(q[1], q[2], q[3], q[4]);
      else if (q[0] === 'c') g.fillStyle(C(q[4]), q[5]).fillCircle(q[1], q[2], q[3]);
      else g.lineStyle(q[7], C(q[5]), q[6]).lineBetween(q[1], q[2], q[3], q[4]);
    }
  }
  drawWorld(G, cam, VW, VH) {
    const g = this.gW; g.clear(); const p = G.p, trk = S.has(p, 'tracker');
    this.imgDec.setVisible(true);
    for (const f of S.CASF) this.rot(g, f.x, f.y, f.r, -f.l / 2, -f.w / 2, f.l, f.w, C(f.col.length === 7 ? f.col : '#caa24a'));
    for (const f of G.prints) {
      if (f.team === p.team && !f.b) continue; if (f.team !== p.team && !trk) continue;
      if (f.b) g.fillStyle(0xbe1419, Math.min(1, f.t / 3)).fillCircle(f.x, f.y, 2.4); else g.fillStyle(0xffffff, Math.min(.5, f.t / 6)).fillCircle(f.x, f.y, 2);
    }
    for (const f of G.fire) { g.fillStyle(0xff5014, .12).fillCircle(f.x, f.y, f.r); g.fillStyle(0xff8c28, .22).fillCircle(f.x, f.y, f.r * .66); g.fillStyle(0xffaa3c, .35).fillCircle(f.x, f.y, f.r * .33); }
    for (const k of G.crates) {
      const q = .5 + .5 * Math.sin(k.t * 4), cc = k.ks ? 0xef4444 : 0xf2a93b;
      g.lineStyle(2, cc, .25 + .4 * q).strokeCircle(k.x, k.y, 16 + q * 10);
      g.fillStyle(k.ks ? 0x5a2424 : 0x5a4a22, 1).fillRect(k.x - 11, k.y - 9, 22, 18); g.lineStyle(1, cc, 1).strokeRect(k.x - 11, k.y - 9, 22, 18);
      g.fillStyle(cc, 1).fillRect(k.x - 2, k.y - 9, 4, 18).fillRect(k.x - 11, k.y - 1.5, 22, 3);
    }
    G.drops.forEach((d, i) => { g.fillStyle(0x000000, .53).fillRect(d.x - 14, d.y - 4, 28, 8); g.fillStyle(0xcfd6dc, 1).fillRect(d.x - 12, d.y - 2, 24, 4); this.txt('drop' + i, d.x, d.y + 16, d.g.s.n, 9, '#f2a93b'); });
    for (const m of G.mines) {
      if (m.o.team !== p.team && !S.has(p, 'bomb')) continue;
      g.fillStyle(m.o.team === p.team ? 0x4ade80 : 0xef4444, 1).fillCircle(m.x, m.y, 4);
      if (m.d.cone) { g.lineStyle(1, 0x4ade80, .4); g.beginPath(); g.moveTo(m.x, m.y); g.arc(m.x, m.y, m.d.r, m.ang - .9, m.ang + .9); g.closePath(); g.strokePath(); }
    }
    for (const v of S.cover) {
      if (v.x > cam.x + VW || v.x + v.w < cam.x || v.y > cam.y + VH || v.y + v.h < cam.y) continue;
      const M = S.MAT[v.mat] || S.MAT.t;
      g.fillStyle(C(M.c), 1).fillRect(v.x, v.y, v.w, v.h); g.fillStyle(C(M.c2), 1).fillRect(v.x + 3, v.y + 3, Math.max(2, v.w - 6), Math.max(2, v.h - 6));
      g.lineStyle(1, 0xffffff, .08).strokeRect(v.x + .5, v.y + .5, v.w - 1, v.h - 1);
      { const q = S.ART.prims(v); if (q) this.prims(g, q); if (v.he && v.hp < v.mhp * .66) this.prims(g, S.ART.stage(v)); }
      if (v.mat === 'b') g.fillStyle(0xfbbf24, 1).fillRect(v.x + v.w / 2 - 2.5, v.y + 3, 5, v.h - 6);
      if (v.hp != null && v.mat !== 'x' && v.hp < v.mhp * .7) {       // damage stages (visual only, driven by the sim's real hp): 1 damaged · 2 critical · 3 near-destroyed
        const r = v.hp / v.mhp, st = r < .2 ? 3 : r < .4 ? 2 : 1, k = ((v.x * 7 + v.y * 3) | 0) % 5;
        if (st >= 2) g.fillStyle(0x000000, st === 3 ? .34 : .18).fillRect(v.x, v.y, v.w, v.h);
        g.lineStyle(1.3, 0x000000, .6); g.beginPath(); g.moveTo(v.x + v.w * .2, v.y + v.h * .12); g.lineTo(v.x + v.w * .5, v.y + v.h * (.4 + k / 25)); g.lineTo(v.x + v.w * .8, v.y + v.h * .88); g.strokePath();
        if (st >= 2) { g.beginPath(); g.moveTo(v.x + v.w * .75, v.y + v.h * .08); g.lineTo(v.x + v.w * .55, v.y + v.h * .5); g.lineTo(v.x + v.w * .3, v.y + v.h * .92); g.strokePath(); g.fillStyle(0x000000, .5).fillTriangle(v.x, v.y, v.x + Math.min(10, v.w / 3), v.y, v.x, v.y + Math.min(10, v.h / 3)); }
        if (st >= 3) { g.beginPath(); g.moveTo(v.x + v.w * .05, v.y + v.h * .55); g.lineTo(v.x + v.w * .5, v.y + v.h * .45); g.lineTo(v.x + v.w * .95, v.y + v.h * .6); g.strokePath(); }
      }
    }
    if (S.ENV.E) for (const h of S.ENV.E.hid) if (h.room && !h.open) this.prims(g, S.ART.roof(h));
    this.visSync(G);
    for (const b of G.bul) { const l = Math.hypot(b.vx, b.vy), k = Math.min(b.sn ? 44 : 26, l * .03); g.lineStyle(b.kn ? 3 : 2, 0xffd78c, .95).lineBetween(b.x, b.y, b.x - b.vx / l * k, b.y - b.vy / l * k); }
    for (const q of G.gren) { g.fillStyle(q.tm === 'nade' ? 0x9aa83b : 0xcfd6dc, 1).fillCircle(q.x, q.y, 5); g.lineStyle(1, 0xffffff, .53).strokeCircle(q.x, q.y, 8 + Math.sin(G.t * 20) * 2); }
    for (const s of G.smoke) { const rgb = s.gas ? 0x96c86e : 0xbec3c8, a = Math.min(.9, s.t / 3); g.fillStyle(rgb, a * .35).fillCircle(s.x, s.y, s.r); g.fillStyle(rgb, a * .55).fillCircle(s.x, s.y, s.r * .75); g.fillStyle(rgb, a * .8).fillCircle(s.x, s.y, s.r * .4); }
    for (const b of G.blood) g.fillStyle(0xb01016, 1).fillCircle(b.x, b.y, b.r);
    for (const f of G.fx) {
      if (f.k === 'spark') g.fillStyle(0xffdc96, Math.min(1, f.t * 3)).fillCircle(f.x, f.y, 2 + (.25 - f.t) * 10);
      else if (f.k === 'boom') { const q = 1 - f.t / .45; g.fillStyle(0xffbe5a, (1 - q) * .8).fillCircle(f.x, f.y, f.r * (.3 + .7 * q)); }
      else if (f.k === 'dust') { const q = 1 - f.t / .7; g.fillStyle(0x968c7d, .5 * (1 - q)).fillCircle(f.x, f.y, f.r * (.4 + .9 * q)); }
      else if (f.k === 'flash') g.fillStyle(0xffffff, Math.min(1, f.t * 3)).fillCircle(f.x, f.y, f.r * .5);
    }
  }
  /* lighting (night/EMP events) + field-of-view fog: per-pixel alpha masks computed into CanvasTextures */
  /* coloured light spill for night-map light sources (additive, cheap concentric discs; searchlights as a lit wedge) */
  nightGlow(G) {
    const N = G.night, g = this.gAdd, hex = (l) => l._c != null ? l._c : (l._c = parseInt((l.col || '#ffffff').slice(1), 16));
    for (const l of N.L) { if (!S.nOn(l)) continue; const c = hex(l), k = l.pulse ? .5 + .5 * Math.sin(G.t * 5 + (l.ph || 0)) : 1; g.fillStyle(c, .05 * k).fillCircle(l.x, l.y, l.r * .9); g.fillStyle(c, .07 * k).fillCircle(l.x, l.y, l.r * .55); g.fillStyle(c, .10 * k).fillCircle(l.x, l.y, l.r * .22); }
    for (const s of N.sl) { if (!S.slOn(s)) continue; const a = S.slAng(s), h = S.NT.slHalf; g.fillStyle(0xcfe8ff, .07); g.beginPath(); g.moveTo(s.x, s.y); g.arc(s.x, s.y, S.NT.slLen, a - h, a + h, false); g.closePath(); g.fillPath(); g.fillStyle(0xffffff, .12).fillCircle(s.x + Math.cos(a) * 14, s.y + Math.sin(a) * 14, 9); }
  }
  drawLight(G, cam, VW, VH) {
    const p = G.p, clamp = S.clamp, hyp = S.hyp, Q = .5, mw = Math.max(8, Math.round(VW * Q)), mh = Math.max(8, Math.round(VH * Q));   // masks are soft: render at half resolution
    if (this.cvFog.width !== mw || this.cvFog.height !== mh) {
      for (const [k, cv, key] of [['texDark', 'cvDark', 'rlm-dark'], ['texFog', 'cvFog', 'rlm-fog']]) { this[cv].width = mw; this[cv].height = mh; this.textures.remove(key); this[k] = this.textures.addCanvas(key, this[cv]); (k === 'texDark' ? this.imgDark : this.imgFog).setTexture(key); }
    }
    const fog = this.cvFog.getContext('2d'), kx = this.cvDark.getContext('2d');
    this.imgDark.setPosition(cam.x, cam.y).setDisplaySize(VW, VH); this.imgFog.setPosition(cam.x, cam.y).setDisplaySize(VW, VH);
    this.imgDark.setVisible(false); this.imgFog.setVisible(false); this.gAdd.clear();
    if (S.opt.light && !(S.DEVON && S.DF.rlNoFog)) {
      kx.setTransform(Q, 0, 0, Q, -cam.x * Q, -cam.y * Q); kx.globalCompositeOperation = 'source-over'; kx.clearRect(cam.x, cam.y, VW, VH);
      const DK = (G.ev && G.ev.k === 'dark') || !!G.night; kx.fillStyle = G.night ? 'rgba(1,2,5,' + S.NT.dim + ')' : DK ? 'rgba(1,2,5,.93)' : 'rgba(3,5,9,.5)'; kx.fillRect(cam.x, cam.y, VW, VH); kx.globalCompositeOperation = 'destination-out';
      const L = (x, y, r, a) => { const g = kx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(0,0,0,' + a + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); kx.fillStyle = g; kx.beginPath(); kx.arc(x, y, r, 0, 7); kx.fill(); };
      for (const a of G.acts) if (!a.dead && (a.isP || a.vis)) L(a.x, a.y, (a.isP ? (230 * (S.has(a, 'cat') ? 1.5 : 1) * (a.nvg > 0 ? 1.6 : 1)) : 130) * (DK ? (a.nvg > 0 ? .65 : .4) : 1), a.isP ? .9 : .55);
      const V = (x, y) => S.seen2(p, x, y);
      for (const c of G.crates) if (V(c.x, c.y) || S.has(p, 'hardline')) L(c.x, c.y, 70, .8);
      for (const f of G.flashes) if (f.own || V(f.x, f.y)) L(f.x, f.y, f.r, clamp(f.t / .09, 0, 1) * .98);
      for (const b of G.bul) if (b.o.team === p.team || V(b.x, b.y)) L(b.x, b.y, 22, .5);
      for (const f of G.fire) if (V(f.x, f.y)) L(f.x, f.y, f.r * 1.8, .7);
      if (G.night) S.nightHoles(kx, L); S.wlDraw(kx);
      kx.globalCompositeOperation = 'source-over'; this.texDark.refresh(); this.imgDark.setVisible(true);
      if (G.night) this.nightGlow(G);
      for (const f of G.flashes) { const k = clamp(f.t / .09, 0, 1); this.gAdd.fillStyle(0xffbe64, .32 * k * .5).fillCircle(f.x, f.y, f.r); this.gAdd.fillStyle(0xffbe64, .32 * k * .5).fillCircle(f.x, f.y, f.r * .5); }
    }
    if (!p.dead && !(S.DEVON && S.DF.rlNoFog)) {
      const f = S.fovOf(p); fog.setTransform(Q, 0, 0, Q, -cam.x * Q, -cam.y * Q); fog.globalCompositeOperation = 'source-over'; fog.clearRect(cam.x, cam.y, VW, VH);
      fog.fillStyle = 'rgba(2,4,7,.97)'; fog.fillRect(cam.x, cam.y, VW, VH); fog.globalCompositeOperation = 'destination-out';
      const g = fog.createRadialGradient(p.x, p.y, 40, p.x, p.y, f.range); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.75, 'rgba(0,0,0,.96)'); g.addColorStop(1, 'rgba(0,0,0,.55)');
      fog.fillStyle = g; S.visPath(fog, p, p.ang - f.fov / 2, f.fov, f.range, Math.round(f.fov * 34), 1); fog.fill();
      const g2 = fog.createRadialGradient(p.x, p.y, 10, p.x, p.y, S.NEAR + 25); g2.addColorStop(0, 'rgba(0,0,0,1)'); g2.addColorStop(.8, 'rgba(0,0,0,.9)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
      fog.fillStyle = g2; S.visPath(fog, p, 0, Math.PI * 2, S.NEAR + 25, 48, 0); fog.fill(); fog.globalCompositeOperation = 'source-over';
      this.texFog.refresh(); this.imgFog.setVisible(true);
    }
  }
  drawTop(G, cam, VW, VH) {
    const g = this.gT, ga = this.gTAdd, p = G.p, W = S.W, H = S.H; g.clear(); ga.clear();
    const Z = G.zone, E = G.ev, M = G.mode, N = S.ENV.E;
    if (N && N.wx && !S.lowFx) this.prims(g, S.ART.wx(N.wx, G.t, cam, VW, VH, Math.sin(G.t * .55) < 0 ? 1 : 0));
    // map-hazard zone (shrinking red border) + event helicopter light
    if (Z && (Z.m > 0 || Z.warn)) {
      const mx = Z.m, my = Z.m * .5, tm = Z.tgt + (Z.warn ? 75 : 0), q = .5 + .5 * Math.sin(G.t * 8);
      g.fillStyle(0x961414, .32).fillRect(0, 0, W, my).fillRect(0, H - my, W, my).fillRect(0, my, mx, H - 2 * my).fillRect(W - mx, my, mx, H - 2 * my);
      g.lineStyle(3, 0xef4444, .9); this.dashRect(g, mx, my, W - 2 * mx, H - 2 * my, 14, 10);
      if (Z.warn) { g.lineStyle(3, 0xfbbf24, .4 + .5 * q); this.dashRect(g, tm, tm * .5, W - 2 * tm, H - tm, 14, 10); }
    }
    if (E && E.k === 'heli') { g.fillStyle(0xfff5c8, .08).fillCircle(E.hx, E.hy, 130); g.fillStyle(0xfff5c8, .14).fillCircle(E.hx, E.hy, 70); }
    // UAV / sonar sweep lines
    for (const w of G.winks || []) {
      if (w.u) continue; const col = w.t ? 0xf43f5e : 0x22d3ee, L = 190;
      for (let i = 0; i < 6; i++) { const a = .35 * (i + 1) / 6 * .55; ga.fillStyle(col, a).fillRect(w.d > 0 ? w.x - L * (1 - i / 6) : w.x, 0, L * (1 - i / 6), H); }
      ga.fillStyle(w.t ? 0xffe4e6 : 0xecfeff, 1).fillRect(w.x - 2.5, 0, 5, H);
    }
    for (const o of G.acts) { if (o.dead || !(o.wk > G.t) || o.wkT !== p.team) continue; const a = Math.min(1, (o.wk - G.t) / 1); ga.lineStyle(3, 0x67e8f9, a).strokeCircle(o.x, o.y, 20 + (1 - a) * 10); }
    // objectives
    if (M === 'dom' || M === 'hp') {
      G.ob.pts.forEach((pt, i) => {
        if (M === 'hp' && i !== G.ob.cur) return;
        const col = pt.o === 0 ? 0xfacc15 : pt.o === 1 ? 0xef4444 : 0xc8d2dc;
        g.fillStyle(col, .1).fillCircle(pt.x, pt.y, 85); g.lineStyle(2, col, .8).strokeCircle(pt.x, pt.y, 85);
        this.txt('pt' + i, pt.x, pt.y, pt.n, 22, '#' + col.toString(16).padStart(6, '0'), true).setAlpha(.9);
        if (M === 'dom') {
          g.lineStyle(2, 0xfacc15, .9); g.beginPath(); g.arc(pt.x, pt.y, 92, -1.57, -1.57 + Math.max(0, pt.p) * TAU); g.strokePath();
          g.lineStyle(2, 0xef4444, .9); g.beginPath(); g.arc(pt.x, pt.y, 92, -1.57, -1.57 + Math.max(0, -pt.p) * TAU); g.strokePath();
        }
      });
    } else if (M === 'kc') {
      for (const t of G.tags) this.rot(g, t.x, t.y, .785, -5, -5, 10, 10, t.team === p.team ? 0x4ade80 : 0xf87171);
    } else if (M === 'sd' && G.sd) {
      const Sd = G.sd;
      Sd.sites.forEach((s, i) => { g.fillStyle(0xfbbf24, .08).fillCircle(s.x, s.y, 60); g.lineStyle(2, 0xfbbf24, .8).strokeCircle(s.x, s.y, 60); this.txt('site' + i, s.x, s.y, s.n, 22, '#fbbf24', true); });
      const b = Sd.bomb; if (b) { const q = .5 + .5 * Math.sin(G.t * (b.t < 10 ? 16 : 6)); g.fillStyle(0xef4444, .4 + .5 * q).fillCircle(b.x, b.y, 9); g.lineStyle(2, 0xef4444, 1).strokeCircle(b.x, b.y, 50); }
    }
    // weapon lights: a faint warm cone on the ground, cut off by walls
    for (const a of G.acts) { if (!S.lightOn(a) || !(a.team === p.team || a.vis)) continue; const P = S.wlCone(a); for (const k of [.4, .7, 1]) { g.fillStyle(0xfff1c8, .045).beginPath(); P.forEach((q, i) => { const m = i ? Math.min(1, k * S.WL.len / Math.max(1, Math.hypot(q[0] - a.x, q[1] - a.y))) : 0, x = a.x + (q[0] - a.x) * m, y = a.y + (q[1] - a.y) * m; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath().fillPath(); } g.fillStyle(0xffffff, .9).fillCircle(a.x + Math.cos(a.ang) * 17, a.y + Math.sin(a.ang) * 17, 2.4); }
    // laser sights
    for (const a of G.acts) {
      if (!S.laserOn(a) || S.irOn(a) && a !== p && !S.nvUse(p)) continue;
      const own = a.team === p.team, L = S.castRay(a.x, a.y, a.ang, 700, 1), ex = a.x + Math.cos(a.ang) * L, ey = a.y + Math.sin(a.ang) * L;
      if (!(own || a.vis || S.seen2(p, ex, ey) || S.seen2(p, (a.x + ex) / 2, (a.y + ey) / 2))) continue;
      const col = S.irOn(a) ? 0xd6ffe2 : own ? 0x78ffa0 : 0xff3c3c; g.lineStyle(1.4, col, own ? .55 : .75).lineBetween(a.x + Math.cos(a.ang) * 16, a.y + Math.sin(a.ang) * 16, ex, ey); g.fillStyle(col, .8).fillCircle(ex, ey, 2.6);
    }
    for (const a of G.acts) { if (a.dead || a === p || !a.vis) continue; this.actor(g, a, G); }
    if (!p.dead) this.actor(g, p, G);
    for (const t of G.turrets) {
      if (t.team !== p.team && !(S.seen2(p, t.x, t.y) || t.lit > 0 && S.ray(p.x, p.y, t.x, t.y, true) && S.hyp(t.x - p.x, t.y - p.y) < 900)) continue;
      const col = t.team ? 0xef4444 : 0xfacc15; g.fillStyle(0x1b2128, 1).fillCircle(t.x, t.y, 11); g.lineStyle(2, col, 1).strokeCircle(t.x, t.y, 11);
      this.rot(g, t.x, t.y, t.ang, 4, -2.5, 20, 5, 0xcfd6dc);
      g.fillStyle(0x000000, .53).fillRect(t.x - 14, t.y - 20, 28, 3); g.fillStyle(col, 1).fillRect(t.x - 14, t.y - 20, 28 * S.clamp(t.hp / 170, 0, 1), 3);
    }
    for (const m of G.marks) {
      const k = 1 - m.t / m.t0, q = .5 + .5 * Math.sin(G.t * 12), col = m.team === p.team ? 0xfacc15 : 0xef4444;
      g.lineStyle(2, col, .55 + .4 * q).strokeCircle(m.x, m.y, m.r * (1 - .25 * k)); g.fillStyle(col, .1).fillCircle(m.x, m.y, m.r * (1 - .25 * k));
      g.lineBetween(m.x - 8, m.y, m.x + 8, m.y); g.lineBetween(m.x, m.y - 8, m.x, m.y + 8);
    }
    if (!p.dead && !S.touch && !S.gun(p).melee) {                       // dotted aim guide (desktop)
      const w2 = S.gun(p).s, mx = S.mouse.x, my = S.mouse.y, L = Math.min(S.hyp(mx - p.x, my - p.y), w2.rng || 600), an = p.ang;
      g.lineStyle(1, 0xffffff, .12); for (let d = 18; d < L; d += 12) g.lineBetween(p.x + Math.cos(an) * d, p.y + Math.sin(an) * d, p.x + Math.cos(an) * Math.min(L, d + 5), p.y + Math.sin(an) * Math.min(L, d + 5));
    }
    for (const a of G.acts) if (a.flash > 0 && !a.dead && a.vis) {                      // muzzle flash
      const w = S.gun(a).s, l = w.sil ? 14 : w.c === 'sg' ? 42 : w.c === 'hg' ? 24 : 32, al = Math.min(1, a.flash * (w.sil ? 4 : 12)), c = Math.cos(a.ang), s = Math.sin(a.ang);
      const P = [[18, 0], [18 + l, -7], [18 + l + 10, 0], [18 + l, 7]].map(([x, y]) => ({ x: a.x + x * c - y * s, y: a.y + x * s + y * c })); ga.fillStyle(0xffe6a0, al).fillPoints(P, true);
    }
    if (S.has(p, 'hardline')) for (const k of G.crates) {                              // off-screen supply arrows
      const sx = k.x - cam.x, sy = k.y - cam.y; if (sx > 14 && sx < VW - 14 && sy > 14 && sy < VH - 14) continue;
      const cx = S.clamp(sx, 22, VW - 22), cy = S.clamp(sy, 22, VH - 22), an = Math.atan2(sy - VH / 2, sx - VW / 2), X = cam.x + cx, Y = cam.y + cy, c = Math.cos(an), s = Math.sin(an);
      g.fillStyle(0xf2a93b, 1).fillPoints([[10, 0], [-7, -8], [-7, 8]].map(([x, y]) => ({ x: X + x * c - y * s, y: Y + x * s + y * c })), true);
    }
  }
  /* the uniform from above: pack, shoulders, vest, head. Looks only; the ring says whose side he is on and his size never changes */
  soldier(g, a, u) {
    const h = (c) => parseInt(String(c || '#444444').slice(1), 16), x = a.x, y = a.y, A = a.ang, c = Math.cos(A), s = Math.sin(A), at = (f, r) => [x + c * f - s * r, y + s * f + c * r], dot = (f, r, q, k) => { const p = at(f, r); g.fillStyle(k, 1).fillCircle(p[0], p[1], q); };
    g.fillStyle(0x14191d, 1).fillCircle(x, y, 12);
    if (u.b) this.rot(g, x, y, A, -10.5 - (u.b > 1 ? .8 : 0), -5.5, 5 + u.b, 11, h(u.v));
    const w = 7.2 + (u.w || 0) * .5; dot(-.5, -w, 3.9, h(u.c)); dot(-.5, w, 3.9, h(u.c)); this.rot(g, x, y, A, -4.6, -w, 8.2, w * 2, h(u.c)); this.rot(g, x, y, A, -3.4, -w - 1.6, 2.4, 2.6, h(u.d)); this.rot(g, x, y, A, -1.2, w - 1.4, 2.6, 2.4, h(u.d));
    dot(5, -4.6, 2.5, h(u.c)); dot(7.4, 2.2, 2.4, h(u.c)); this.rot(g, x, y, A, -4.4, -4.6, 8.6, 9.2, h(u.v));
    dot(.6, 0, 5, 0x0c0f11); dot(.6, 0, 4.4, h(u.h)); dot(-.4, -1.2, 1.5, this.pale(h(u.h)));
  }
  pale(k) { const m = (q) => Math.min(255, q + 34); return m(k >> 16 & 255) << 16 | m(k >> 8 & 255) << 8 | m(k & 255); }
  actor(g, a, G) {
    if (a.dead) return;
    const col = a.team ? 0xef4444 : 0xfacc15, gn = S.gun(a);
    if (gn.melee) { const sw = a.mel > 0 ? Math.sin((1 - a.mel / .16) * Math.PI) * 1.6 - .8 : 0; this.rot(g, a.x, a.y, a.ang + sw, 8, -2, 22, 3, 0xcfd6dc); this.rot(g, a.x, a.y, a.ang + sw, 4, -2.5, 6, 5, 0x1b2128); }
    else { const L = ({ ar: 26, br: 28, smg: 20, lmg: 32, mk: 32, sn: 38, sg: 28, hg: 14 })[gn.s.c] || 22; this.rot(g, a.x, a.y, a.ang, 6, -2, L, 4, 0x10151a); this.rot(g, a.x, a.y, a.ang, 6, -1, L - 4, 2, a.kit && a.kit.cam && a.kit.cam[gn.s.k] ? parseInt(a.kit.cam[gn.s.k].slice(1), 16) : 0x2b343c); }
    const un = a.kit && a.kit.uni;
    if (un) this.soldier(g, a, un); else { g.fillStyle(0x1b2128, 1).fillCircle(a.x, a.y, 12);
    g.fillStyle(0xe9edf0, 1).fillCircle(a.x + 2 * Math.cos(a.ang) , a.y + 2 * Math.sin(a.ang), 5);   // head marker (legacy fallback when no portrait)
    }
    g.lineStyle(2.5, col, 1).strokeCircle(a.x, a.y, 12);
    if (a.inv > 0) g.lineStyle(1.5, 0xffffff, .53).strokeCircle(a.x, a.y, 16);
    if (!a.isP) {
      g.fillStyle(0x000000, .53).fillRect(a.x - 14, a.y - 22, 28, 4); g.fillStyle(col, 1).fillRect(a.x - 14, a.y - 22, 28 * S.clamp(a.hp / a.mhp, 0, 1), 4);
      const st = a.use ? 'ใช้ยา' : a.rl > 0 ? 'รีโหลด' : a.sw > 0 ? 'สลับ' : a.blind > 0 ? 'ตาบอด' : (!gn.melee && gn.mag + gn.res <= 0) ? 'หมดกระสุน' : a.st.hb ? 'เลือดไหลหนัก' : a.st.fx ? 'กระดูกหัก' : '';
      if (st) this.txt('st' + a.idx + '_' + a.team, a.x, a.y - 26, st, 9, '#ffffff');
    }
  }
}
