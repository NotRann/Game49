/* NightScene — full-screen NVG / moonlight presentation for the Night Operations map (screen space, own camera).
 * Reads state only (G.night, player.nvg, player.nvW); never writes to the sim.
 *  - no NVG: faint cool moonlight tint.
 *  - NVG on: green or white phosphor (S.opt.wp; white first takes the colour out of the match picture;multiply tint + additive lift = brightness amplification), restrained vignette, animated grain,
 *    bloom sprites at visible lights, white-out proportional to the player's washout (a.nvW) which recovers in the sim (no permanent blinding).
 *  Cost: ~6 screen-size quads + up to 16 pooled glow sprites. Grain is a 96px tile (64px on touch). */
const S = window.RLM_SIM;
const mk = (scene, key, w, h, draw) => { if (scene.textures.exists(key)) return; const c = scene.textures.createCanvas(key, w, h), x = c.getContext(); draw(x, w, h); c.refresh(); };
export class NightScene extends Phaser.Scene {
  constructor() { super('Night'); }
  create() {
    const g = S.touch ? 64 : 96; this.r = 0x2545f1; this.on = 0; this.k = 0; this.pool = [];
    mk(this, 'nv-vig', 256, 256, (x, w, h) => { const q = x.createRadialGradient(w / 2, h / 2, w * .28, w / 2, h / 2, w * .72); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(.7, 'rgba(0,12,4,.35)'); q.addColorStop(1, 'rgba(0,6,2,.8)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    mk(this, 'nv-glow', 64, 64, (x, w, h) => { const q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.25, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = q; x.fillRect(0, 0, w, h); });
    let sd = 7; const rnd = () => { sd = (sd * 1664525 + 1013904223) >>> 0; return sd / 4294967296; };
    mk(this, 'nv-grain', g, g, (x, w, h) => { const im = x.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = 90 + rnd() * 165 | 0; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } x.putImageData(im, 0, 0); });
    const W = this.scale.width, H = this.scale.height;
    this.moon = this.add.rectangle(0, 0, W, H, 0x8fa8d8, 1).setOrigin(0).setBlendMode(Phaser.BlendModes.MULTIPLY).setVisible(false);
    this.grn = this.add.rectangle(0, 0, W, H, 0x6cff90, 1).setOrigin(0).setBlendMode(Phaser.BlendModes.MULTIPLY).setVisible(false);
    this.lift = this.add.rectangle(0, 0, W, H, 0x0c4a1c, 1).setOrigin(0).setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
    this.grain = this.add.tileSprite(0, 0, W, H, 'nv-grain').setOrigin(0).setAlpha(.1).setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
    this.vig = this.add.image(0, 0, 'nv-vig').setOrigin(0).setDisplaySize(W, H).setVisible(false);
    this.wash = this.add.rectangle(0, 0, W, H, 0xd8ffe0, 1).setOrigin(0).setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
    for (let i = 0; i < (S.touch ? 8 : 16); i++) this.pool.push(this.add.image(0, 0, 'nv-glow').setBlendMode(Phaser.BlendModes.ADD).setVisible(false));
    this.scale.on('resize', (sz) => { const w = sz.width, h = sz.height; [this.moon, this.grn, this.lift, this.wash].forEach((o) => o.setSize(w, h)); this.grain.setSize(w, h); this.vig.setDisplaySize(w, h); });
    window.__rlmNight = this;
  }
  update(t, dt) {
    const G = S.G, p = G && G.p, N = G && G.night;
    if (!N || !p) { if (this.gray) { this.scene.get('Match').cameras.main.postFX.remove(this.gray); this.gray = null; } this.moon.setVisible(false); this.grn.setVisible(false); this.lift.setVisible(false); this.grain.setVisible(false); this.vig.setVisible(false); this.wash.setVisible(false); this.pool.forEach((s) => s.setVisible(false)); return; }
    const nv = p.nvg > 0 && !p.dead; this.k += ((nv ? 1 : 0) - this.k) * Math.min(1, dt / 1000 * 7);       // fade in/out ~0.35 s (eye adaptation)
    const k = this.k, w = p.nvW || 0, wp = !!(S.opt && S.opt.wp); if (wp !== this.wp) { this.wp = wp; this.grn.setFillStyle(wp ? 0xc4e2ff : 0x6cff90); this.lift.setFillStyle(wp ? 0x28343e : 0x0c4a1c); this.wash.setFillStyle(wp ? 0xe8f4ff : 0xd8ffe0); }
    { const cam = this.scene.get('Match').cameras.main, want = wp && k > .5; if (want !== !!this.gray && cam.postFX) { if (want) { this.gray = cam.postFX.addColorMatrix(); this.gray.grayscale(1); } else { cam.postFX.remove(this.gray); this.gray = null; } } }
    this.moon.setVisible(k < .98).setAlpha(.28 * (1 - k));
    this.grn.setVisible(k > .01).setAlpha(k); this.lift.setVisible(k > .01).setAlpha(.5 * k * (1 - .5 * w));
    this.vig.setVisible(k > .01).setAlpha(k);
    const gr = k > .01 && !(S.touch && localStorage.getItem('rlm_fxq') !== 'high'); this.grain.setVisible(gr).setAlpha(.1 * k); if (gr) { this.r = (this.r * 1664525 + 1013904223) >>> 0; this.grain.tilePositionX = (this.r & 255); this.grain.tilePositionY = (this.r >>> 8) & 255; }
    this.wash.setVisible(w > .02).setAlpha(Math.min(.9, w * .85));
    // light sources as visible halos (distant lamps are readable even without NVG; bloom is stronger with NVG). Line of sight is checked ~8x/s, not per frame.
    const mc = this.scene.get('Match').cameras.main, wv = mc.worldView, sx = this.scale.width / wv.width, sy = this.scale.height / wv.height; let n = 0;
    this.vt = (this.vt || 0) - dt; if (this.vt <= 0) { this.vt = 120; for (const l of N.L) { const d = Math.hypot(l.x - p.x, l.y - p.y); l._v = d < 1500 && S.nOn(l) && (d < 40 || S.ray(p.x, p.y, l.x, l.y, false)); l._d = d; } }
    for (const l of N.L) {
      if (n >= this.pool.length) break; if (!l._v || l.x < wv.x - 80 || l.x > wv.right + 80 || l.y < wv.y - 80 || l.y > wv.bottom + 80) continue;
      const s = this.pool[n++], a = Math.min(1, 1.3 - l._d / 1100); if (a <= 0) { n--; continue; }
      const col = l.pulse ? 0xff6a5a : l.fire ? 0xffa050 : l.col ? parseInt(l.col.slice(1), 16) : 0xffffff;
      s.setVisible(true).setPosition((l.x - wv.x) * sx, (l.y - wv.y) * sy).setScale(Math.max(.35, l.r / 90 * (1 + w * .8 + k * .6) * sx)).setAlpha((.32 + .25 * k) * a).setTint(k > .5 ? wp ? 0xe8f4ff : 0xd8ffd8 : col);
    }
    for (let i = n; i < this.pool.length; i++) this.pool[i].setVisible(false);
  }
}
