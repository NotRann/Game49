import Phaser from 'phaser';
import { el, injectCSS } from '../ui/dom.js';
// One input object for gameplay scenes. Desktop: WASD/arrows move, mouse aims, click or SPACE attacks, SHIFT sneaks, E interacts,
// Q switches weapon, ESC/P pauses. Touch: left stick moves, right stick aims and attacks, buttons ACT / WPN / SNEAK.
export const isTouch = () => ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
export class Controls {
  constructor(scene) {
    this.scene = scene; this.move = { x: 0, y: 0 }; this.aimAngle = 0; this.aimFromPointer = false; this.fire = false; this.sneak = false;
    this.edges = { act: false, wpn: false, pause: false, atk: false, rld: false }; this.touch = isTouch(); this.moved = false; this.disabled = false;
    const kb = scene.input.keyboard; this.keys = kb ? kb.addKeys('W,A,S,D,UP,DOWN,LEFT,RIGHT,E,Q,P,SPACE,SHIFT,ESC,F,ENTER') : {};
    this._kd = (e) => { if (e.repeat) return; if (e.code === 'KeyE') this.edges.act = true; if (e.code === 'KeyQ') this.edges.wpn = true; if (e.code === 'KeyR') this.edges.rld = true; if (e.code === 'Escape' || e.code === 'KeyP') this.edges.pause = true; if (e.code === 'Space' || e.code === 'KeyF') this.edges.atk = true; };
    window.addEventListener('keydown', this._kd);
    scene.input.on('pointermove', (p) => { if (!p.wasTouch) this.aimFromPointer = true; });
    scene.input.on('pointerdown', (p) => { if (!p.wasTouch && p.button === 0) this.edges.atk = true; });
    this.stick = { l: { id: null, x: 0, y: 0 }, r: { id: null, x: 0, y: 0, on: false } };
    if (this.touch) this.buildTouch();
    scene.events.once('shutdown', () => this.destroy());
  }
  buildTouch() {
    injectCSS('q6touch', `.q6st{position:absolute;bottom:calc(14px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:#37e6ff14;border:2px solid #37e6ff55;touch-action:none}
.q6st i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:#37e6ff55;border:2px solid #37e6ffaa}
.q6tb{position:absolute;width:64px;height:64px;border-radius:50%;background:#0a1020cc;border:2px solid #ff2e9a99;color:#f2fbff;font:700 12px system-ui;display:flex;align-items:center;justify-content:center;touch-action:none}
.q6sl{left:calc(18px + env(safe-area-inset-left))}.q6sr{right:calc(18px + env(safe-area-inset-right))}
.q6b-act{right:172px;bottom:92px;width:72px;height:72px;font-size:14px}.q6b-wpn{right:172px;bottom:22px}.q6b-rld{right:246px;bottom:22px}.q6b-snk{left:172px;bottom:22px}
@media (orientation:portrait){
.q6st{width:128px;height:128px;bottom:calc(18px + env(safe-area-inset-bottom))}
.q6b-act{right:calc(18px + env(safe-area-inset-right));bottom:calc(166px + env(safe-area-inset-bottom));width:84px;height:84px;font-size:16px}
.q6b-wpn{right:116px;bottom:calc(166px + env(safe-area-inset-bottom))}.q6b-rld{right:116px;bottom:calc(238px + env(safe-area-inset-bottom))}
.q6b-snk{left:calc(18px + env(safe-area-inset-left));bottom:calc(166px + env(safe-area-inset-bottom));width:84px;height:84px}}`);
    this.dom = [];
    const mk = (cls, style, html) => { const e = el('div', cls, html); Object.assign(e.style, style); this.dom.push(e); return e; };
    const L = mk('q6st q6sl', {}, '<i></i>'), R = mk('q6st q6sr', {}, '<i></i>');
    const bt = (t, style) => mk('q6tb', style, t);
    const act = bt('ACT', {}); act.classList.add('q6b-act'); const wpn = bt('WPN', {}); wpn.classList.add('q6b-wpn'); const rld = bt('RLD', {}); rld.classList.add('q6b-rld'); const snk = bt('SNEAK', {}); snk.classList.add('q6b-snk');
    this.sneakToggle = false;
    const press = (e, f) => { e.addEventListener('pointerdown', (ev) => { ev.preventDefault(); f(); }); };
    press(act, () => { this.edges.act = true; }); press(wpn, () => { this.edges.wpn = true; }); press(rld, () => { this.edges.rld = true; });
    press(snk, () => { this.sneakToggle = !this.sneakToggle; snk.style.background = this.sneakToggle ? '#1aa6a0cc' : '#0a1020cc'; });
    const bindStick = (zone, st, isAim) => {
      const knob = zone.querySelector('i'); const c = () => { const b = zone.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: b.width / 2 }; };
      const upd = (ev) => { const o = c(); let dx = (ev.clientX - o.x) / o.r, dy = (ev.clientY - o.y) / o.r; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } st.x = dx; st.y = dy; knob.style.transform = `translate(${dx * 38}px,${dy * 38}px)`; };
      zone.addEventListener('pointerdown', (ev) => { ev.preventDefault(); zone.setPointerCapture(ev.pointerId); st.id = ev.pointerId; if (isAim) st.on = true; upd(ev); });
      zone.addEventListener('pointermove', (ev) => { if (st.id === ev.pointerId) upd(ev); });
      const end = (ev) => { if (st.id === ev.pointerId) { st.id = null; st.x = st.y = 0; st.on = false; knob.style.transform = ''; } };
      zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
    };
    bindStick(L, this.stick.l, false); bindStick(R, this.stick.r, true);
  }
  update(playerX, playerY) {
    const k = this.keys; let x = 0, y = 0;
    if (!this.disabled) {
      if (k.A?.isDown || k.LEFT?.isDown) x -= 1; if (k.D?.isDown || k.RIGHT?.isDown) x += 1; if (k.W?.isDown || k.UP?.isDown) y -= 1; if (k.S?.isDown || k.DOWN?.isDown) y += 1;
      if (this.touch) { x += this.stick.l.x; y += this.stick.l.y; }
    }
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } this.move.x = x; this.move.y = y;
    this.sneak = !!(k.SHIFT?.isDown) || this.sneakToggle;
    const cam = this.scene.cameras.main, p = this.scene.input.activePointer;
    if (this.touch && this.stick.r.on && Math.hypot(this.stick.r.x, this.stick.r.y) > .25) { this.aimAngle = Math.atan2(this.stick.r.y, this.stick.r.x); this.fire = Math.hypot(this.stick.r.x, this.stick.r.y) > .75; if (this.fire) this.edges.atk = true; }
    else { this.fire = false; if (this.aimFromPointer && !this.touch) { p.updateWorldPoint(cam); this.aimAngle = Math.atan2(p.worldY - playerY, p.worldX - playerX); } else if (l > .1) this.aimAngle = Math.atan2(y, x); }
  }
  take(n) { const v = this.edges[n]; this.edges[n] = false; return v; }
  flush() { for (const k in this.edges) this.edges[k] = false; }
  destroy() { window.removeEventListener('keydown', this._kd); (this.dom || []).forEach(e => e.remove()); this.dom = []; }
}
