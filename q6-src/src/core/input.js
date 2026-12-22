import Phaser from 'phaser';
import { el, injectCSS } from '../ui/dom.js';
// One input object for gameplay scenes. Desktop: WASD/arrows move, mouse aims, click or SPACE attacks, SHIFT sneaks, E interacts,
// Q switches weapon, ESC/P pauses. Touch: left stick moves, right stick aims and attacks, buttons ACT / WPN / SNEAK.
export const isTouch = () => { const m = (q) => window.matchMedia && window.matchMedia(q).matches; return m('(pointer: coarse)') || ((('ontouchstart' in window) || navigator.maxTouchPoints > 0) && !m('(any-pointer: fine)')); };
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
    injectCSS('q6touch', `.q6zl,.q6zr{position:absolute;bottom:calc(12px + env(safe-area-inset-bottom));display:flex;align-items:flex-end;gap:10px;--s:clamp(96px,27vmin,138px);touch-action:none;-webkit-tap-highlight-color:transparent}
.q6zl{left:calc(14px + env(safe-area-inset-left))}.q6zr{right:calc(14px + env(safe-area-inset-right))}
.q6clu{display:flex;flex-direction:column;align-items:flex-end;gap:8px}.q6clu .q6r2{display:flex;gap:8px}
.q6st{position:relative;width:var(--s);height:var(--s);border-radius:50%;background:#070b16b8;border:1px solid #37e6ff66;touch-action:none;flex:none;transition:border-color .1s,background .1s}
.q6st::before{content:"";position:absolute;inset:24%;border-radius:50%;border:1px dashed #37e6ff3a}
.q6st::after{content:"";position:absolute;inset:0;background:linear-gradient(#37e6ff2a,#37e6ff2a) 50% 0/1px 9% no-repeat,linear-gradient(#37e6ff2a,#37e6ff2a) 50% 100%/1px 9% no-repeat,linear-gradient(#37e6ff2a,#37e6ff2a) 0 50%/9% 1px no-repeat,linear-gradient(#37e6ff2a,#37e6ff2a) 100% 50%/9% 1px no-repeat;pointer-events:none}
.q6st i{position:absolute;left:50%;top:50%;width:38%;height:38%;margin:-19%;border-radius:50%;background:#37e6ff2e;border:1px solid #37e6ffcc;z-index:2;will-change:transform}.q6st i::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;background:#37e6ffcc}
.q6st.on{background:#0b1a2cd0;border-color:#37e6ffcc}.q6st.on i{background:#37e6ff66}
.q6sr2{border-color:#ff2e9a66}.q6sr2::before{border-color:#ff2e9a3a}.q6sr2::after{background:linear-gradient(#ff2e9a30,#ff2e9a30) 50% 0/1px 9% no-repeat,linear-gradient(#ff2e9a30,#ff2e9a30) 50% 100%/1px 9% no-repeat,linear-gradient(#ff2e9a30,#ff2e9a30) 0 50%/9% 1px no-repeat,linear-gradient(#ff2e9a30,#ff2e9a30) 100% 50%/9% 1px no-repeat}
.q6sr2 i{background:#ff2e9a2e;border-color:#ff2e9acc}.q6sr2 i::after{background:#ff2e9acc}.q6sr2.on{background:#1a0b1ed0;border-color:#ff2e9acc}.q6sr2.on i{background:#ff2e9a55}.q6sr2.fire{border-color:#ff5cb8;background:#2a0b22e0}.q6sr2.fire i{background:#ff2e9a;border-color:#fff}
.q6k{position:relative;min-width:48px;height:44px;padding:0 10px;display:flex;align-items:center;justify-content:center;background:#070b16d0;border:1px solid #ff2e9a88;color:#f2fbff;font:700 12px ui-monospace,monospace;letter-spacing:.1em;border-radius:3px;touch-action:none;-webkit-user-select:none;user-select:none;transition:opacity .12s,border-color .12s,background .08s}
.q6k.dn{background:#ff2e9a44;border-color:#ff2e9a}.q6k.off{opacity:.38;border-color:#ffffff33}
.q6k.act{min-width:84px;height:54px;font-size:13px;border-color:#ffffff44}.q6k.act.rdy{border-color:#ffb43a;color:#ffd58a;background:#2a1c06d8;box-shadow:0 0 8px #ffb43a44}.q6k.act.rdy.dn{background:#ffb43a55}
.q6k.snk{border-color:#37e6ff88;min-width:62px}.q6k.snk.dn{background:#37e6ff33}.q6k.snk.is{background:#37e6ff55;border-color:#37e6ff;color:#fff}.q6k.snk.is::after{content:"ON";position:absolute;top:-7px;right:-4px;font:800 9px ui-monospace,monospace;background:#37e6ff;color:#06121a;padding:1px 3px}
.q6k b{position:absolute;top:-6px;right:-4px;min-width:14px;height:14px;line-height:14px;border-radius:7px;background:#37e6ff;color:#06121a;font:800 10px ui-monospace,monospace;text-align:center;display:none}.q6k b.sh{display:block}
.q6rl{position:absolute;left:0;bottom:0;height:3px;width:0;background:#37e6ff}
@media (orientation:portrait){.q6zl{flex-direction:column;align-items:flex-start}.q6zr{flex-direction:column;align-items:flex-end}.q6clu{flex-direction:row-reverse;align-items:flex-end}}`);
    this.dom = []; this.gated = false; this.actOk = true; this.rldOk = true; this.cache = {};
    const mk = (cls, parent, html = '', tag = 'div') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; (parent || document.getElementById('q6ui')).appendChild(e); return e; };
    const ZL = mk('q6zl'), ZR = mk('q6zr'); this.dom.push(ZL, ZR); this.zl = ZL; this.zr = ZR;
    const L = mk('q6st', ZL, '<i></i>'), snk = mk('q6k snk', ZL, 'SNEAK');                       // left zone: movement + sneak
    const clu = mk('q6clu', ZR), act = mk('q6k act', clu, 'ACT'), r2 = mk('q6r2', clu), rld = mk('q6k rld', r2, 'RLD<span class="q6rl"></span>'), wpn = mk('q6k wpn', r2, 'WPN<b></b>'); // right zone: buttons + aim stick
    const R = mk('q6st q6sr2', ZR, '<i></i>'); this.btn = { act, rld, wpn, snk }; this.rlBar = rld.querySelector('.q6rl'); this.wpnBadge = wpn.querySelector('b');
    this.sneakToggle = false;
    const press = (e, f) => { const up = () => e.classList.remove('dn'); e.addEventListener('pointerdown', (ev) => { ev.preventDefault(); e.classList.add('dn'); f(); }); e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); e.addEventListener('pointerleave', up); e.addEventListener('contextmenu', (ev) => ev.preventDefault()); };
    press(act, () => { if (!this.gated || this.actOk) this.edges.act = true; }); press(wpn, () => { if (!this.gated || this.wpnN > 1) this.edges.wpn = true; }); press(rld, () => { if (!this.gated || this.rldOk) this.edges.rld = true; });
    press(snk, () => { this.sneakToggle = !this.sneakToggle; snk.classList.toggle('is', this.sneakToggle); });
    const bindStick = (zone, st, isAim) => {
      const knob = zone.querySelector('i'); let R = 1, K = 0; const measure = () => { const b = zone.getBoundingClientRect(); R = b.width / 2; K = knob.getBoundingClientRect().width / 2; return { x: b.left + R, y: b.top + R }; };
      const upd = (ev) => { const o = measure(); let dx = (ev.clientX - o.x) / R, dy = (ev.clientY - o.y) / R; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } st.x = dx; st.y = dy; const m = Math.max(0, R - K); knob.style.transform = `translate(${dx * m}px,${dy * m}px)`; if (isAim) zone.classList.toggle('fire', Math.hypot(dx, dy) > .75); };
      zone.addEventListener('pointerdown', (ev) => { ev.preventDefault(); zone.setPointerCapture(ev.pointerId); st.id = ev.pointerId; if (isAim) st.on = true; zone.classList.add('on'); knob.style.transition = 'none'; upd(ev); });
      zone.addEventListener('pointermove', (ev) => { if (st.id === ev.pointerId) upd(ev); });
      const end = (ev) => { if (st.id === ev.pointerId) { st.id = null; st.x = st.y = 0; st.on = false; knob.style.transition = 'transform .08s'; knob.style.transform = ''; zone.classList.remove('on', 'fire'); } };
      zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
    };
    bindStick(L, this.stick.l, false); bindStick(R, this.stick.r, true);
    this.wpnN = 1; this._dock = () => { const t = Math.min(...[ZL, ZR].map(z => z.getBoundingClientRect().top)); document.documentElement.style.setProperty('--q6dock', Math.max(22, Math.round(innerHeight - t + 8)) + 'px'); };
    this._dock(); window.addEventListener('resize', this._dock); window.addEventListener('orientationchange', this._dock);
  }
  // Level calls this every frame with what is currently possible; buttons dim when there is nothing to do (no misleading labels).
  setHud(o) {
    if (!this.touch || !this.btn) return; this.gated = true; const c = this.cache, b = this.btn;
    const av = !!o.act; if (c.av !== av || c.verb !== o.act) { c.av = av; c.verb = o.act; this.actOk = av; b.act.classList.toggle('rdy', av); b.act.classList.toggle('off', !av); b.act.firstChild.textContent = av ? o.act : 'ACT'; }
    if (c.rld !== !!o.rld) { c.rld = !!o.rld; this.rldOk = !!o.rld; b.rld.classList.toggle('off', !o.rld); }
    if (c.wpn !== o.wpn) { c.wpn = o.wpn; this.wpnN = o.wpn; b.wpn.classList.toggle('off', o.wpn < 2); this.wpnBadge.textContent = o.wpn; this.wpnBadge.classList.toggle('sh', o.wpn > 1); }
    if (o.rlp != null) this.rlBar.style.width = Math.round(o.rlp * 100) + '%';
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
  destroy() { window.removeEventListener('keydown', this._kd); if (this._dock) { window.removeEventListener('resize', this._dock); window.removeEventListener('orientationchange', this._dock); document.documentElement.style.removeProperty('--q6dock'); } (this.dom || []).forEach(e => e.remove()); this.dom = []; }
}
