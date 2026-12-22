/* InputScene: keyboard and mouse of the Phaser runtime. It only translates: Phaser events in, InputSystem calls out (native/InputSystem.js decides what they mean).
 * Fingers belong to TouchScene. A finger also makes the browser invent mouse events, so everything that comes from a touch is ignored here.
 * The mouse wheel is read from the window, because it must also work while the cursor is over a page panel. */
import { RES, take, taken } from './UIKit.js';
const S = window.RLM_SIM;
export class InputScene extends Phaser.Scene {
  constructor() { super('Input'); }
  create() {
    const I = this.input, K = I.keyboard, real = (p) => !p.wasTouch && !(S.touch && !matchMedia('(any-pointer:fine)').matches), n = this.stat = { key: 0, move: 0, down: 0, up: 0 };
    K.on('keydown', (e) => { n.key++; S.keyDown(e.code, e.repeat); }); K.on('keyup', (e) => S.keyUp(e.code));
    I.on('pointermove', (p) => { if (!real(p) || S.WH.on) return; n.move++; this.aim(p); });
    I.on('pointerdown', (p) => { if (!real(p) || taken(p) || !S.play() || (window.__rlmHud && __rlmHud.over(p.x / RES.k, p.y / RES.k))) return; take(p); n.down++; this.aim(p); S.mouseButton(p.event.button, 1); });
    const up = (p) => { if (!p.wasTouch) { n.up++; S.mouseButton(p.event.button, 0); } }; I.on('pointerup', up); I.on('pointerupoutside', up);
    const wheel = (e) => { if (!S.ui.buying()) S.mouseWheel(e.deltaY); }; addEventListener('wheel', wheel, { passive: true }); this.events.once('shutdown', () => removeEventListener('wheel', wheel));
    window.__rlmInput = this;
  }
  aim(p) { S.mouseMove(p.x / this.scale.width * S.VW, p.y / this.scale.height * S.VH); }
}
