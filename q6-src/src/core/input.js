import Phaser from 'phaser';
// Unified input state for gameplay scenes (filled in properly in Phase 4).
// Desktop: WASD/arrows + mouse aim + click fire. Touch: left stick moves, right stick aims & fires (twin-stick).
export const isTouch = () => ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
export class Controls {
  constructor(scene) {
    this.scene = scene;
    this.move = { x: 0, y: 0 }; this.aim = { x: 1, y: 0, active: false }; this.fire = false; this.act = false;
    const kb = scene.input.keyboard;
    this.keys = kb ? kb.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,E,R,SPACE,SHIFT,ESC') : {};
  }
  update() {
    const k = this.keys; let x = 0, y = 0;
    if (k.A?.isDown || k.LEFT?.isDown) x -= 1; if (k.D?.isDown || k.RIGHT?.isDown) x += 1;
    if (k.W?.isDown || k.UP?.isDown) y -= 1; if (k.S?.isDown || k.DOWN?.isDown) y += 1;
    const l = Math.hypot(x, y) || 1; this.move.x = x / l; this.move.y = y / l;   // 8-direction, normalised
    this.act = !!k.E && Phaser.Input.Keyboard.JustDown(k.E);
  }
}
