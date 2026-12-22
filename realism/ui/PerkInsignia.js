/* PerkInsignia — reusable Phaser component. Textures are baked from the vector SVG in perk_insignia.js (global PIN), one per (perk,state),
 * rasterised at devicePixelRatio so they stay sharp on mobile/desktop. Hover/selected animation is done with tweens (no per-frame cost). */
const STATES = ['default', 'selected', 'locked', 'active'];
export class PerkInsignia extends Phaser.GameObjects.Image {
  static key(id, state) { return 'pin:' + id + ':' + state; }
  /** queue textures on a scene's loader (call from preload()) */
  static preload(scene, ids, px = 96) {
    const dpr = Math.min(3, window.devicePixelRatio || 1), W = Math.round(px * dpr);
    ids.forEach((id) => STATES.forEach((s) => {
      const k = PerkInsignia.key(id, s);
      if (!scene.textures.exists(k)) scene.load.svg(k, PIN.dataUriB64(id, px, { state: s }), { width: W, height: W });
    }));
  }
  constructor(scene, x, y, id, size = 48, state = 'default') {
    super(scene, x, y, PerkInsignia.key(id, state));
    this.pid = id; this.pstate = state; this.psize = size; this.setDisplaySize(size, size);
    scene.add.existing(this);
  }
  setPerkState(state, animate = true) {
    if (state === this.pstate) return this;
    this.pstate = state; this.setTexture(PerkInsignia.key(this.pid, state)); this.setDisplaySize(this.psize, this.psize);
    if (animate && state === 'selected') this.scene.tweens.add({ targets: this, scale: { from: this.scale * .93, to: this.scale }, duration: 220, ease: 'Back.Out' });
    if (animate && state === 'active') this.scene.tweens.add({ targets: this, alpha: { from: .3, to: 1 }, duration: 380 });
    return this;
  }
  hover(on) { this.setAlpha(on ? 1 : (this.pstate === 'locked' ? .85 : .94)); return this; }
}
