/* TouchScene — Phaser-native touch controls (opt-in: realism/play.html?tc=phaser on a touch device or with ?touch=1).
 * Drives the SAME input state the legacy DOM controls drive (RLM_SIM.TOUCH {mx,my,ax,ay,drag,fire,on,zoom}) and calls the same sim actions, so gameplay is unchanged.
 *  - floating move stick on the non-fire half of the screen, fire button that doubles as aim stick when dragged, action buttons (reload, swap, pick-up, meds, lethal, tactical, field upgrade,
 *    zoom, killstreak, sonar) with live badges / dim / cooldown state.
 *  - reliable multitouch: every control claims its own pointer id; pointers are released on up/cancel/screen-open; up to 4 simultaneous pointers.
 *  - left-handed mode (existing opt.left), HUD scale and opacity (existing rlm_hud HUDP.s / HUDP.o), safe-area insets, portrait + landscape layouts.
 * Not implemented: free drag-to-reposition of controls (only mirroring, scale and opacity). */
const S = window.RLM_SIM;
const AMB = 0xf2a93b;
export class TouchScene extends Phaser.Scene {
  constructor() { super('Touch'); }
  create() {
    this.input.addPointer(3);
    this.g = this.add.graphics().setDepth(1); this.tx = new Map(); this.claims = new Map(); this.stick = null; this.ins = this.readInsets();
    this.input.on('pointerdown', (p) => this.down(p)); this.input.on('pointermove', (p) => this.move(p));
    this.input.on('pointerup', (p) => this.up(p)); this.input.on('pointerupoutside', (p) => this.up(p)); this.input.on('gameout', () => this.releaseAll());
    this.scale.on('resize', () => { this.ins = this.readInsets(); });
    window.__rlmTouch = this;
  }
  readInsets() {
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; document.body.appendChild(d);
    const c = getComputedStyle(d), r = { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 }; d.remove(); return r;
  }
  /* ---------- layout (also used by tests) ---------- */
  layout() {
    const W = this.scale.width, H = this.scale.height, HP = S.HUDP || { s: 1, o: 1 }, left = !!S.opt.left, I = this.ins;
    const u = Math.max(.8, Math.min(1.5, Math.min(W, H) / 375)) * (HP.s || 1), m = 16 * u;
    const fr = 50 * u, sr = 29 * u, step = 66 * u;
    const side = left ? 1 : -1;                                     // direction from the fire button toward the other buttons
    const fx = left ? I.l + m + fr : W - I.r - m - fr, fy = H - I.b - m - fr;
    const B = (id, c, r, rad) => ({ id, x: fx + side * (fr + sr + 8 * u + c * step - (c === 0 ? 0 : 0)) , y: fy + 22 * u - r * step, r: rad || sr });
    const btn = {
      fire: { id: 'fire', x: fx, y: fy, r: fr },
      reload: B('reload', 0, 0), meds: B('meds', 1, 0), ks: B('ks', 2, 0),
      pick: B('pick', 0, 1), lethal: B('lethal', 1, 1), sonar: B('sonar', 2, 1),
      tac: B('tac', 0, 2), field: B('field', 1, 2),
      swap: { id: 'swap', x: fx, y: fy - fr - sr - 10 * u, r: sr }, zoom: { id: 'zoom', x: fx, y: fy - fr - sr * 3 - 18 * u, r: sr },
    };
    return { W, H, u, m, left, btn, stickR: 52 * u, stickZone: left ? { x0: W * .5, x1: W } : { x0: 0, x1: W * .5 } };
  }
  state() {
    const G = S.G, p = G && G.p; if (!p) return null; const g = S.gun(p), w = g.s, gr = p.gr, md = p.med ? Object.values(p.med).reduce((a, b) => a + (b | 0), 0) : 0, fu = gr.fu, fcd = fu.cd > 0 && fu.cd < 900;
    const near = G.drops.some((d) => S.hyp(d.x - p.x, d.y - p.y) < 34), sonar = !!(p.sonar && G.ev && G.ev.k === 'dark' && !p.dead), ks = (p.ksq || [])[0];
    return {
      reload: { vis: 1, ic: '↻', lb: 'รีโหลด', bd: g.melee ? '' : g.res, dim: g.melee || p.rl > 0 },
      swap: { vis: 1, ic: '⇄', lb: 'สลับ', bd: '', dim: 0 },
      lethal: { vis: 1, ic: (S.LE[gr.le.k] || {}).ic || '💣', lb: 'ระเบิด', bd: gr.le.n, dim: gr.le.n <= 0 },
      tac: { vis: 1, ic: (S.TA[gr.ta.k] || {}).ic || '⚡', lb: 'ยุทธวิธี', bd: gr.ta.n, dim: gr.ta.n <= 0 },
      field: { vis: 1, ic: (S.FU[fu.k] || {}).ic || '🧰', lb: fcd ? Math.ceil(fu.cd) + 's' : 'สนาม', bd: fu.ch, dim: fu.ch <= 0 || fcd },
      meds: { vis: 1, ic: '🩹', lb: 'ใช้ยา', bd: md, dim: md <= 0 },
      pick: { vis: near, ic: '✋', lb: 'เก็บ', bd: '', dim: 0 },
      zoom: { vis: ['sn', 'mk'].includes(w.c), ic: '🔍', lb: 'ซูม', bd: '', dim: 0, on: !!S.TOUCH.zoom },
      ks: { vis: !!ks, ic: ks && S.KS[ks] ? '★' : '★', lb: ks && S.KS[ks] ? S.KS[ks].n.slice(0, 8) : '', bd: '', dim: 0 },
      sonar: { vis: sonar, ic: '📡', lb: 'โซนาร์', bd: '', dim: 0 },
      fire: { vis: 1, ic: '', lb: 'ยิง', bd: '', dim: 0 },
    };
  }
  /* ---------- input ---------- */
  live() { return !!(S.G && S.G.p && !S.G.over && document.querySelector('.scr.on,.scr.show') == null); }
  hit(L, st, x, y) { for (const k of Object.keys(L.btn)) { const b = L.btn[k]; if (st[k] && !st[k].vis) continue; if (Math.hypot(x - b.x, y - b.y) <= b.r + 6) return k; } return null; }
  down(p) {
    if (!this.live()) return; const st = this.state(); if (!st) return; const L = this.layout(), k = this.hit(L, st, p.x, p.y), T = S.TOUCH;
    if (k) {
      this.claims.set(p.id, { k, t: performance.now() }); if (S.opt.hap && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) { } }
      if (k === 'fire') { T.fire = 1; T.on = 1; }
      else if (!st[k].dim || k === 'swap') this.act(k);
      return;
    }
    const z = L.stickZone; if (!this.stick && p.x >= z.x0 && p.x <= z.x1) { this.stick = { id: p.id, ox: p.x, oy: p.y, dx: 0, dy: 0 }; this.claims.set(p.id, { k: 'stick' }); T.on = 1; }
  }
  move(p) {
    const c = this.claims.get(p.id); if (!c) return; const L = this.layout(), T = S.TOUCH;
    if (c.k === 'stick' && this.stick) { let dx = (p.x - this.stick.ox) / L.stickR, dy = (p.y - this.stick.oy) / L.stickR; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; this.stick.ox = p.x - dx * L.stickR; this.stick.oy = p.y - dy * L.stickR; } this.stick.dx = dx; this.stick.dy = dy; T.mx = dx; T.my = dy; }
    else if (c.k === 'fire') { const f = L.btn.fire, dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy); if (d > 30) { T.drag = 1; T.ax = dx / d; T.ay = dy / d; } else T.drag = 0; }
  }
  up(p) {
    const c = this.claims.get(p.id); if (!c) return; this.claims.delete(p.id); const T = S.TOUCH;
    if (c.k === 'stick') { this.stick = null; T.mx = T.my = 0; } else if (c.k === 'fire') { T.fire = 0; T.drag = 0; }
  }
  releaseAll() { const T = S.TOUCH; this.claims.clear(); this.stick = null; T.mx = T.my = 0; T.fire = 0; T.drag = 0; }
  act(k) {
    const G = S.G, p = G && G.p, R = window.__rlm; if (!p || !R) return;
    switch (k) {
      case 'reload': R.startReload(p); break; case 'swap': R.swapTo(p, (p.cur + 1) % 3); break; case 'pick': p.wantPick = 1; break;
      case 'meds': S.WH.on ? R.wheelClose() : R.wheelOpen(); break; case 'ks': R.useStreak(p); break;
      case 'lethal': R.useLethal(p); break; case 'tac': R.useTac(p); break; case 'field': R.useField(p); break;
      case 'zoom': S.TOUCH.zoom = S.TOUCH.zoom ? 0 : 1; break;
      case 'sonar': try { document.getElementById('tN').dispatchEvent(new PointerEvent('pointerdown')); } catch (e) { } break;
    }
  }
  /* ---------- draw ---------- */
  label(key, x, y, str, size, color, o = {}) {
    let t = this.tx.get(key); if (!t) { t = this.add.text(0, 0, '', { fontFamily: 'system-ui,sans-serif' }).setDepth(2); this.tx.set(key, t); }
    if (t._s !== size || t._c !== color) { t.setStyle({ fontFamily: 'system-ui,sans-serif', fontSize: size + 'px', color, fontStyle: o.bold ? 'bold' : '' }); t._s = size; t._c = color; }
    if (t._str !== str) { t.setText(str); t._str = str; }
    t.setOrigin(.5).setPosition(x, y).setAlpha(o.a == null ? 1 : o.a).setVisible(true); this.used.add(key);
  }
  update() {
    this.g.clear(); this.used = new Set(); const G = S.G;
    if (!this.live() || !G || !G.p) { if (this.claims.size) this.releaseAll(); this.tx.forEach((t) => t.setVisible(false)); return; }
    const st = this.state(), L = this.layout(), o = (S.HUDP && S.HUDP.o != null) ? S.HUDP.o : 1, u = L.u, T = S.TOUCH;
    const pressed = new Set([...this.claims.values()].map((c) => c.k));
    for (const k of Object.keys(L.btn)) {
      const b = L.btn[k], s = st[k]; if (!s || !s.vis) continue; const down = pressed.has(k) || s.on, a = (s.dim ? .35 : 1) * o;
      this.g.fillStyle(AMB, (down ? .55 : .2) * a).fillCircle(b.x, b.y, b.r * (pressed.has(k) ? .94 : 1)); this.g.lineStyle(1.5 * u, AMB, .75 * a).strokeCircle(b.x, b.y, b.r);
      if (k === 'fire') { this.label('fl', b.x, b.y, 'ยิง', 17 * u, '#f5e9d0', { bold: 1, a }); continue; }
      this.label(k + 'i', b.x, b.y - 5 * u, s.ic, 17 * u, '#ffffff', { a }); this.label(k + 'l', b.x, b.y + 13 * u, s.lb, 8.5 * u, '#e5e7eb', { a });
      if (s.bd !== '' && s.bd != null) { this.g.fillStyle(0x0f1317, .9 * a).fillCircle(b.x + b.r * .62, b.y - b.r * .62, 9 * u); this.label(k + 'b', b.x + b.r * .62, b.y - b.r * .62, String(s.bd), 10 * u, '#fde68a', { bold: 1, a }); }
    }
    if (this.stick) { const s = this.stick; this.g.fillStyle(0xffffff, .08 * o).fillCircle(s.ox, s.oy, L.stickR); this.g.lineStyle(2 * u, AMB, .5 * o).strokeCircle(s.ox, s.oy, L.stickR); this.g.fillStyle(AMB, .6 * o).fillCircle(s.ox + s.dx * L.stickR * .7, s.oy + s.dy * L.stickR * .7, 20 * u); }
    if (T.drag && pressed.has('fire')) { const f = L.btn.fire; this.g.lineStyle(2 * u, 0xffffff, .5 * o).lineBetween(f.x, f.y, f.x + T.ax * f.r * 1.4, f.y + T.ay * f.r * 1.4); }
    this.tx.forEach((t, k) => { if (!this.used.has(k)) t.setVisible(false); });
  }
}
