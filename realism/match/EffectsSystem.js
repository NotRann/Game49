/* EffectsSystem — Class A (cosmetic) combat/arena effects for the Phaser match. Reads sim state only; it never writes to the simulation, so
 * collision, damage, explosion radius/damage and map layouts are untouched. Pooled particles with a hard cap, quality levels, distance/off-screen culling.
 *  - surface-specific bullet impacts (concrete / metal / wood / brick / floor) incl. ricochet streaks and bullet-hole decals
 *  - explosions: expanding shockwave ring, directional debris, dust, embers, lingering smoke that dissipates, scorch decal
 *  - cover destruction: material-coloured debris burst
 * Quality: localStorage 'rlm_fxq' = low|med|high (default: low on touch devices, high on desktop). Gameplay-critical destruction is in the sim and is
 * NOT affected by quality. */
const TAU = Math.PI * 2;
let SEED = 0x9e3779b9; const R = () => { SEED ^= SEED << 13; SEED ^= SEED >>> 17; SEED ^= SEED << 5; return ((SEED >>> 0) % 1e6) / 1e6; };   // private PRNG: effects never consume the simulation's Math.random stream
const MATC = { c: [0x8d97a1, 0x6b7580, 0xb7bec5], m: [0xffd27a, 0xffb347, 0xfff1c4], w: [0xb08a5a, 0x8a6a40, 0xd2b07a], b: [0xa4403a, 0x7f2f2a, 0xc96a5e], x: [0xffd27a, 0xffb347, 0xfff1c4], t: [0x9aa3ab, 0x76808a, 0xc0c6cc], f: [0x7d6f58, 0x5e523f, 0x9c8c70] };
const Q = { low: { cap: 120, mul: .4, scorch: 40, smoke: 1 }, med: { cap: 260, mul: .7, scorch: 90, smoke: 1 }, high: { cap: 450, mul: 1, scorch: 160, smoke: 1 } };
export class EffectsSystem {
  constructor(scene, S) {
    this.sc = scene; this.S = S; this.P = []; this.seen = new WeakSet(); this.gref = null; this.nScorch = 0; this.dirty = 0; this.frame = 0;
    let q = null; try { q = localStorage.getItem('rlm_fxq'); } catch (_) {}
    this.setQuality(Q[q] ? q : (S.touch ? 'low' : 'high'));
    this.gFx = scene.add.graphics().setDepth(1.8); this.gAdd = scene.add.graphics().setDepth(2.4).setBlendMode(Phaser.BlendModes.ADD);
    this.cv = document.createElement('canvas'); this.cv.width = S.W / 2; this.cv.height = S.H / 2; this.cx = this.cv.getContext('2d'); this.cx.scale(.5, .5);
    this.tex = scene.textures.addCanvas('rlm-scorch', this.cv); this.img = scene.add.image(0, 0, 'rlm-scorch').setOrigin(0).setDepth(.5).setDisplaySize(S.W, S.H);
    this.stats = { spawned: 0, dropped: 0, peak: 0 };
    window.RLM_FX = this;
  }
  setQuality(q) { this.q = Q[q] ? q : 'med'; this.cfg = Q[this.q]; try { localStorage.setItem('rlm_fxq', this.q); } catch (_) {} }
  reset() { this.P.length = 0; this.cx.clearRect(0, 0, this.S.W, this.S.H); this.nScorch = 0; this.tex.refresh(); }
  mat(x, y) { const c = this.S.coverAt(x, y, 8); return c ? (c.mat in MATC ? c.mat : 't') : 'f'; }
  add(p) { if (this.P.length >= this.cfg.cap) { this.stats.dropped++; return; } this.stats.spawned++; this.P.push(p); }
  n(k) { return Math.max(1, Math.round(k * this.cfg.mul)); }
  rnd(a, b) { return a + R() * (b - a); }   // cosmetic RNG only (private PRNG R)
  scorch(x, y, r, a) {
    if (this.nScorch > this.cfg.scorch) { this.cx.globalCompositeOperation = 'destination-out'; this.cx.fillStyle = 'rgba(0,0,0,.02)'; this.cx.fillRect(0, 0, this.S.W, this.S.H); this.cx.globalCompositeOperation = 'source-over'; this.nScorch = this.cfg.scorch * .7; }  // oldest marks fade
    const g = this.cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(8,6,5,' + a + ')'); g.addColorStop(.6, 'rgba(14,11,9,' + a * .6 + ')'); g.addColorStop(1, 'rgba(14,11,9,0)');
    this.cx.fillStyle = g; this.cx.beginPath(); this.cx.arc(x, y, r, 0, TAU); this.cx.fill(); this.nScorch++; this.dirty = 1;
  }
  hole(x, y) { this.cx.fillStyle = 'rgba(6,6,6,.75)'; this.cx.beginPath(); this.cx.arc(x, y, 1.3, 0, TAU); this.cx.fill(); this.nScorch += .25; this.dirty = 1; }
  near(x, y, cam, VW, VH) { return x > cam.x - VW * .3 && x < cam.x + VW * 1.3 && y > cam.y - VH * .3 && y < cam.y + VH * 1.3; }
  impact(f, cam, VW, VH) {
    if (!this.near(f.x, f.y, cam, VW, VH)) return;
    const m = this.mat(f.x, f.y), col = MATC[m], k = this.n(m === 'm' || m === 'x' ? 5 : 4);
    if (m === 'f') { for (let i = 0; i < this.n(2); i++) this.add({ k: 'puff', x: f.x, y: f.y, vx: this.rnd(-20, 20), vy: this.rnd(-20, 20), l: .5, L: .5, r: 3, c: col[0], a: .35 }); return; }
    for (let i = 0; i < k; i++) {
      const an = this.rnd(0, TAU), sp = m === 'm' || m === 'x' ? this.rnd(120, 260) : this.rnd(50, 150);
      this.add({ k: m === 'm' || m === 'x' ? 'spark' : 'chip', x: f.x, y: f.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, l: this.rnd(.18, .45), L: .45, s: this.rnd(1.5, 3), c: col[(R() * 3) | 0] });
    }
    if (m === 'm' || m === 'x') { const an = this.rnd(0, TAU); this.add({ k: 'streak', x: f.x, y: f.y, vx: Math.cos(an) * 420, vy: Math.sin(an) * 420, l: .12, L: .12, c: 0xfff1c4 }); }   // ricochet
    if (m === 'c' || m === 'b') this.add({ k: 'puff', x: f.x, y: f.y, vx: this.rnd(-12, 12), vy: this.rnd(-12, 12), l: .6, L: .6, r: 4, c: 0xb4b9be, a: .35 });
    if (f.t > .22) this.hole(f.x, f.y);
  }
  boom(f, cam, VW, VH) {
    if (!this.near(f.x, f.y, cam, VW, VH)) return;
    const r = f.r || 100;
    this.add({ k: 'ring', x: f.x, y: f.y, l: .38, L: .38, r: r * 1.15, c: 0xffd9a0 });                       // shockwave
    this.add({ k: 'glow', x: f.x, y: f.y, l: .22, L: .22, r: r * .9, c: 0xffb45a });                          // brief light
    for (let i = 0; i < this.n(16); i++) { const an = this.rnd(0, TAU), sp = this.rnd(90, 320); this.add({ k: 'chip', x: f.x, y: f.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, l: this.rnd(.4, .9), L: .9, s: this.rnd(2, 4.5), c: MATC.t[(R() * 3) | 0] }); }
    for (let i = 0; i < this.n(8); i++) { const an = this.rnd(0, TAU), sp = this.rnd(20, 90); this.add({ k: 'puff', x: f.x + Math.cos(an) * r * .3, y: f.y + Math.sin(an) * r * .3, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, l: this.rnd(.8, 1.4), L: 1.4, r: this.rnd(10, 18), c: 0x968c7d, a: .4 }); }  // dust
    for (let i = 0; i < this.n(10); i++) { const an = this.rnd(0, TAU), sp = this.rnd(40, 160); this.add({ k: 'ember', x: f.x, y: f.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 30, l: this.rnd(.4, 1), L: 1, s: this.rnd(1.5, 2.8), c: 0xff9a3c }); }
    for (let i = 0; i < this.n(4); i++) this.add({ k: 'puff', x: f.x + this.rnd(-r * .2, r * .2), y: f.y + this.rnd(-r * .2, r * .2), vx: this.rnd(-8, 8), vy: this.rnd(-22, -6), l: this.rnd(2, 3.2), L: 3.2, r: this.rnd(14, 22), c: 0x40444a, a: .38, grow: 1 });   // smoke: lingers, dissipates
    this.scorch(f.x, f.y, r * .6, .55);
  }
  rubble(f, cam, VW, VH) {
    if (!this.near(f.x, f.y, cam, VW, VH)) return;
    const col = MATC.t, rr = (f.r || 40) * .6;
    for (let i = 0; i < this.n(10); i++) { const an = this.rnd(0, TAU), sp = this.rnd(30, 120); this.add({ k: 'chip', x: f.x + this.rnd(-rr, rr), y: f.y + this.rnd(-rr, rr), vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, l: this.rnd(.5, 1), L: 1, s: this.rnd(2, 4), c: col[(R() * 3) | 0] }); }
  }
  update(G, dt, cam, VW, VH) {
    if (G !== this.gref) { this.gref = G; this.reset(); }
    for (const f of G.fx) {
      if (this.seen.has(f)) continue; this.seen.add(f);
      if (f.k === 'spark') this.impact(f, cam, VW, VH); else if (f.k === 'boom') this.boom(f, cam, VW, VH); else if (f.k === 'dust') this.rubble(f, cam, VW, VH);
    }
    const P = this.P; let w = 0;
    for (let i = 0; i < P.length; i++) {
      const p = P[i]; p.l -= dt; if (p.l <= 0) continue;
      if (p.k !== 'ring' && p.k !== 'glow') { const d = Math.pow(p.k === 'puff' ? .15 : .04, dt); p.vx *= d; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; }
      if (p.k === 'ember') p.vy -= 25 * dt;
      P[w++] = p;
    }
    P.length = w; if (w > this.stats.peak) this.stats.peak = w;
    if (this.dirty && ++this.frame % 6 === 0) { this.dirty = 0; this.tex.refresh(); }
  }
  draw(cam, VW, VH) {
    const g = this.gFx, ga = this.gAdd; g.clear(); ga.clear();
    for (const p of this.P) {
      if (p.x < cam.x - 40 || p.x > cam.x + VW + 40 || p.y < cam.y - 40 || p.y > cam.y + VH + 40) continue;   // off-screen cull
      const t = p.l / p.L;
      switch (p.k) {
        case 'chip': g.fillStyle(p.c, Math.min(1, t * 2)).fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); break;
        case 'spark': ga.fillStyle(p.c, Math.min(1, t * 2.5)).fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); break;
        case 'streak': ga.lineStyle(1.5, p.c, t).lineBetween(p.x, p.y, p.x - p.vx * .035, p.y - p.vy * .035); break;
        case 'ember': ga.fillStyle(p.c, Math.min(1, t * 1.6)).fillCircle(p.x, p.y, p.s * (.5 + t * .5)); break;
        case 'puff': { const r = p.r * (1 + (1 - t) * (p.grow ? 1.6 : .8)); g.fillStyle(p.c, p.a * Math.min(1, t * 1.5)).fillCircle(p.x, p.y, r); break; }
        case 'ring': { const q = 1 - t; g.lineStyle(3 * t + 1, p.c, t * .7).strokeCircle(p.x, p.y, p.r * (.2 + .8 * q)); break; }
        case 'glow': ga.fillStyle(p.c, t * .22).fillCircle(p.x, p.y, p.r); break;
      }
    }
  }
}
