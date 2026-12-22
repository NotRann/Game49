/* TouchScene — touch controls of the Phaser runtime. On automatically whenever the simulation is in touch mode (RLM_SIM.touch); asleep with keyboard + mouse.
 * It writes ONLY the state the simulation reads: RLM_SIM.TOUCH {mx,my,on, ax,ay,drag, fire, zoom} (consumed by update()/aimTouch in the sim) and calls the sim's own actions.
 *   move half : floating stick, any direction
 *   aim half  : drag anywhere outside a button = aim without firing; the fire button can also be dragged to aim while firing
 *   each finger owns one control (claim). compose() derives TOUCH from the live claims, so lifting one finger can never leave another control's value behind.
 * Stuck-input guard: every frame, claims whose Phaser pointer is no longer down are dropped, and everything is dropped on blur / app switch / rotation / pause / shutdown. */
const S = window.RLM_SIM, AMB = 0xf2a93b, DEAD = 10;
export class TouchScene extends Phaser.Scene {
  constructor() { super('Touch'); }
  create() {
    this.input.topOnly = false; this.g = this.add.graphics().setDepth(1); this.tx = new Map(); this.im = new Map(); this.want = new Set(); this.used = new Set();
    this.claims = new Map(); this.stat = { down: 0, move: 0, up: 0, last: '', at: 0, lost: 0 }; this.ins = this.readInsets(); this.wasLive = false;
    const I = this.input; I.on('pointerdown', this.down, this); I.on('pointermove', this.move, this); I.on('pointerup', this.up, this); I.on('pointerupoutside', this.up, this); I.on('gameout', this.reconcile, this);
    this.rel = () => this.releaseAll(false); addEventListener('rlm-inputreset', this.rel);
    // last line of defence: the browser says no finger is on the screen
    this.none = (e) => { if (e.touches && !e.touches.length && this.claims.size) setTimeout(() => this.reconcile(), 0); }; addEventListener('touchend', this.none, true); addEventListener('touchcancel', this.none, true);
    let sz = this.scale.width + 'x' + this.scale.height;                                                    // a refresh that changes nothing must not drop fingers that are already down
    this.scale.on('resize', this.rs = () => { this.ins = this.readInsets(); const n = this.scale.width + 'x' + this.scale.height; if (n !== sz) { sz = n; this.releaseAll(true); } });
    this.events.once('shutdown', () => { this.releaseAll(true); removeEventListener('rlm-inputreset', this.rel); removeEventListener('touchend', this.none, true); removeEventListener('touchcancel', this.none, true); this.scale.off('resize', this.rs); });
    window.__rlmTouch = this;
  }
  readInsets() {
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; document.body.appendChild(d);
    const c = getComputedStyle(d), r = { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 }; d.remove(); return r;
  }
  /* ---------- layout: one function for drawing, hit-testing and tests ----------
   * Buttons sit on arcs around the fire button, all inside the aim half. Diameter never below 48 CSS px at 100 % scale. */
  layout() {
    const W = this.scale.width, H = this.scale.height, HP = S.HUDP || { s: 1, o: 1 }, left = !!S.opt.left, I = this.ins, port = H > W;
    let u = Math.max(.86, Math.min(1.35, Math.min(W, H) / 390)) * (HP.s || 1); const m = 14;
    const room = (port ? W * .62 : W * .5) - m - (left ? I.l : I.r), tall = H - I.b - I.t - m - 60; u = Math.min(u, room / (port ? 236 : 276), tall / 287, left && !port ? (H - I.t - I.b - 155) / 219 : 9);       // keep the cluster inside its half whatever the saved scale
    const fr = 46 * u, sr = Math.max(24, 27 * u), sx = left ? 1 : -1, fx = left ? I.l + m + fr : W - I.r - m - fr, fy = H - I.b - m - fr - 4;
    const at = (id, R, deg, r) => { const a = deg * Math.PI / 180; return { id, x: fx + sx * Math.cos(a) * R, y: fy - Math.sin(a) * R, r: r || sr }; };
    const R1 = fr + sr + 11 * u, R2 = R1 + 2 * sr + 8 * u, R3 = R2 + 2 * sr + 8 * u;
    const btn = {
      fire: { id: 'fire', x: fx, y: fy, r: fr }, reload: at('reload', R1, -6), swap: at('swap', R1, 42), zoom: at('zoom', R1, 90),
      meds: at('meds', R2, 4), lethal: at('lethal', R2, 34), tac: at('tac', R2, 62), field: at('field', R2, 90), pick: at('pick', R3, 34), ks: at('ks', R3, 54), sonar: at('sonar', R3, port ? 90 : 14),
    };
    const sR = 54 * u, top = Math.max(I.t + 60, H * .24), hx = left ? W - I.r - 26 - sR : I.l + 26 + sR;
    return { W, H, u, left, topY: fy - R3 - sr, port, btn, stickR: sR, home: { x: hx, y: H - I.b - 26 - sR }, stickZone: { x0: left ? W * .5 : 0, x1: left ? W : W * .5, y0: top }, aimZone: { x0: left ? 0 : W * .5, x1: left ? W * .5 : W, y0: top } };
  }
  state() {
    const G = S.G, p = G && G.p; if (!p) return null; const g = S.gun(p), w = g.s, gr = p.gr, md = p.med ? Object.values(p.med).reduce((a, b) => a + (b | 0), 0) : 0, fu = gr.fu, fcd = fu.cd > 0 && fu.cd < 900, ks = (p.ksq || [])[0];
    return {
      fire: { vis: 1 }, reload: { vis: 1, ic: 'reload', lb: 'รีโหลด', bd: g.melee ? '' : g.res, dim: g.melee || p.rl > 0 }, swap: { vis: 1, ic: 'swap', lb: 'สลับปืน' },
      lethal: { vis: 1, ic: gr.le.k, lb: 'ระเบิด', bd: gr.le.n, dim: gr.le.n <= 0 }, tac: { vis: 1, ic: gr.ta.k, lb: 'ยุทธวิธี', bd: gr.ta.n, dim: gr.ta.n <= 0 },
      field: { vis: 1, ic: fu.k, lb: fcd ? Math.ceil(fu.cd) + ' วิ' : 'สนาม', bd: fu.ch, dim: fu.ch <= 0 || fcd }, meds: { vis: 1, ic: 'medkit', lb: 'ใช้ยา', bd: md, dim: md <= 0 },
      pick: { vis: G.drops.some((d) => S.hyp(d.x - p.x, d.y - p.y) < 34), ic: 'pick', lb: 'เก็บปืน' }, zoom: { vis: ['sn', 'mk'].includes(w.c), ic: 'zoom', lb: 'ซูม', on: !!S.TOUCH.zoom },
      ks: { vis: !!ks, ic: ks, lb: ks && S.KS[ks] ? S.KS[ks].n.slice(0, 9) : '' }, sonar: { vis: !!(p.sonar && G.ev && G.ev.k === 'dark' && !p.dead), ic: 'radar', lb: 'โซนาร์' },
    };
  }
  /* ---------- input ---------- */
  live() { return !!(S.touch && S.G && S.G.p && S.play()); }
  hit(L, st, x, y) { let best = null, bd = 1e9; for (const k in L.btn) { if (st[k] && !st[k].vis) continue; const b = L.btn[k], d = Math.hypot(x - b.x, y - b.y) - b.r; if (d <= 7 && d < bd) { bd = d; best = k; } } return best; }
  note(s) { this.stat.last = s; this.stat.at = performance.now(); }
  down(p) {
    this.stat.down++; if (!this.live()) return; if (this.claims.has(p.id)) this.drop(p.id);                                                     // Phaser reuses pointer objects
    const st = this.state(); if (!st) return; const L = this.layout(), k = this.hit(L, st, p.x, p.y), c = { k, ptr: p, ox: p.x, oy: p.y, dx: 0, dy: 0, on: 0 };
    if (k) { if (S.opt.hap && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) { } } this.claims.set(p.id, c); if (k !== 'fire' && !st[k].dim) this.act(k); this.note(k); }
    else {
      const In = (z) => p.x >= z.x0 && p.x <= z.x1 && p.y >= z.y0, has = (q) => [...this.claims.values()].some((v) => v.k === q);
      if (In(L.stickZone) && !has('stick')) c.k = 'stick'; else if (In(L.aimZone) && !has('aim')) c.k = 'aim'; else return; this.claims.set(p.id, c); this.note(c.k);
    }
    this.compose();
  }
  move(p) {
    const c = this.claims.get(p.id); if (!c) return; this.stat.move++; const L = this.layout();
    if (c.k === 'stick') { const R = L.stickR; let dx = (p.x - c.ox) / R, dy = (p.y - c.oy) / R; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; c.ox = p.x - dx * R; c.oy = p.y - dy * R; } c.dx = l < .12 ? 0 : dx; c.dy = l < .12 ? 0 : dy; }
    else if (c.k === 'aim') { const dx = p.x - c.ox, dy = p.y - c.oy, d = Math.hypot(dx, dy); if (d > DEAD) { c.on = 1; c.dx = dx / d; c.dy = dy / d; } if (d > 60) { c.ox = p.x - dx / d * 60; c.oy = p.y - dy / d * 60; } }   // the origin follows, so turning back is immediate
    else if (c.k === 'fire') { const f = L.btn.fire, dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy); c.on = d > 26 * L.u ? 1 : 0; if (c.on) { c.dx = dx / d; c.dy = dy / d; } } else return;
    this.compose();
  }
  up(p) { this.stat.up++; if (this.claims.has(p.id)) { this.drop(p.id); this.compose(); } }
  drop(id) { this.claims.delete(id); }
  compose() {
    const T = S.TOUCH; let st = null, ai = null, fi = null; for (const c of this.claims.values()) { if (c.k === 'stick') st = c; else if (c.k === 'aim') ai = c; else if (c.k === 'fire') fi = c; }
    T.on = 1; T.mx = st ? st.dx : 0; T.my = st ? st.dy : 0; T.fire = fi ? 1 : 0; const a = fi && fi.on ? fi : ai && ai.on ? ai : null; T.drag = a ? 1 : 0; if (a) { T.ax = a.dx; T.ay = a.dy; }
  }
  reconcile() { let n = 0; for (const [id, c] of this.claims) if (!c.ptr.isDown) { this.drop(id); n++; } if (n) { this.stat.lost += n; this.compose(); } }
  releaseAll(write = true) { this.claims.clear(); if (write) { const T = S.TOUCH; T.mx = T.my = 0; T.fire = 0; T.drag = 0; } }
  act(k) {
    const G = S.G, p = G && G.p, R = window.__rlm; if (!p || !R) return;
    switch (k) {
      case 'reload': R.startReload(p); break; case 'swap': R.swapTo(p, (p.cur + 1) % 3); break; case 'pick': p.wantPick = 1; break; case 'meds': S.WH.on ? R.wheelClose() : R.wheelOpen(); break;
      case 'ks': R.useStreak(p); break; case 'lethal': R.useLethal(p); break; case 'tac': R.useTac(p); break; case 'field': R.useField(p); break; case 'zoom': S.TOUCH.zoom = S.TOUCH.zoom ? 0 : 1; break; case 'sonar': S.useSonar(p); break;
    }
  }
  /* ---------- draw ---------- */
  text(key, x, y, str, size, color, a, bold) {
    let t = this.tx.get(key); if (!t) { t = this.add.text(0, 0, '', { fontFamily: 'Kanit,system-ui,sans-serif' }).setOrigin(.5).setDepth(3).setResolution(Math.min(3, devicePixelRatio || 1)); this.tx.set(key, t); } size = Math.round(size);
    if (t._s !== size || t._c !== color) { t.setStyle({ fontFamily: 'Kanit,system-ui,sans-serif', fontSize: size + 'px', color, fontStyle: bold ? 'bold' : '' }); t._s = size; t._c = color; } if (t._x !== str) { t.setText(str); t._x = str; } t.setPosition(x, y).setAlpha(a).setVisible(true); this.used.add(t);
  }
  icon(key, name, x, y, size, a) {                                                                      // the game's own line icons (svgi) as textures; three extra glyphs drawn here
    const own = { reload: '<path d="M29 14A11 11 0 1 0 31 22M30 8V15H23"/>', swap: '<path d="M10 15H30M25 10 30 15 25 20M30 26H10M15 21 10 26 15 31"/>', pick: '<path d="M20 8V24M13 18 20 25 27 18M10 31H30"/>', zoom: '<circle cx="18" cy="18" r="9"/><path d="M25 25 32 32M18 13V23M13 18H23"/>' }, tk = 'tc-' + name;
    if (!this.textures.exists(tk)) { if (this.want.has(tk)) return; this.want.add(tk); const svg = (own[name] ? '<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + own[name] + '</svg>' : S.svgi(name, 96)).replace(/ (width|height)="[^"]*"/g, '').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"').replace(/currentColor/g, '#ffffff'), i = new Image(); i.onload = () => { if (this.textures && !this.textures.exists(tk)) this.textures.addImage(tk, i); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return; }
    let o = this.im.get(key); if (!o) { o = this.add.image(0, 0, tk).setDepth(2); this.im.set(key, o); } if (o.texture.key !== tk) o.setTexture(tk); o.setPosition(x, y).setDisplaySize(size, size).setAlpha(a).setVisible(true); this.used.add(o);
  }
  update() {
    const g = this.g; g.clear(); this.used.clear(); const live = this.live(), st = live && this.state();
    if (!st) { if (this.claims.size || this.wasLive) this.releaseAll(true); this.wasLive = false; } else {
      this.wasLive = true; this.reconcile(); const L = this.layout(), o = (S.HUDP && S.HUDP.o != null) ? S.HUDP.o : 1, u = L.u, held = new Map([...this.claims.values()].map((c) => [c.k, c]));
      for (const k in L.btn) {
        const b = L.btn[k], s = st[k]; if (!s.vis) continue; const dn = held.has(k), a = (s.dim ? .4 : 1) * o;
        if (k === 'fire') { g.fillStyle(dn ? AMB : 0x0b0e11, (dn ? .5 : .45) * a).fillCircle(b.x, b.y, b.r); g.lineStyle(3, AMB, .95 * a).strokeCircle(b.x, b.y, b.r); g.lineStyle(2.5, 0xffffff, .95 * a).strokeCircle(b.x, b.y, 11 * u); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) g.lineBetween(b.x + x * 8 * u, b.y + y * 8 * u, b.x + x * 19 * u, b.y + y * 19 * u); continue; }
        g.fillStyle(dn || s.on ? AMB : 0x0b0e11, (dn || s.on ? .6 : .55) * a).fillCircle(b.x, b.y, b.r); g.lineStyle(1.5, 0xffffff, .42 * a).strokeCircle(b.x, b.y, b.r);
        this.icon(k, s.ic, b.x, b.y - 5, b.r * 1.05, a); this.text(k + 'l', b.x, b.y + b.r * .56, s.lb, Math.max(10, 10 * u), '#ffffff', a);
        if (s.bd !== '' && s.bd != null) { const bx = b.x + b.r * .72, by = b.y - b.r * .72; g.fillStyle(0x0b0e11, a).fillCircle(bx, by, 10); g.lineStyle(1, AMB, .8 * a).strokeCircle(bx, by, 10); this.text(k + 'b', bx, by, String(s.bd), 11, '#ffd88a', a, 1); }
      }
      const k2 = (L.left ? 1 : 0) + ':' + (L.port ? Math.round(L.H - L.topY + 10) : 0); if (k2 !== this.hudK) { this.hudK = k2; const b = document.body; b.classList.toggle('tcleft', L.left); b.classList.toggle('tcport', L.port); b.style.setProperty('--tcb', (L.H - L.topY + 10) + 'px'); }   // the DOM panels step aside for the buttons
      const c = held.get('stick'), sx = c ? c.ox : L.home.x, sy = c ? c.oy : L.home.y, f = c ? 1 : .55; g.fillStyle(0x0b0e11, .32 * o * f).fillCircle(sx, sy, L.stickR); g.lineStyle(2, 0xffffff, .5 * o * f).strokeCircle(sx, sy, L.stickR); g.fillStyle(c ? AMB : 0xffffff, (c ? .8 : .4) * o).fillCircle(sx + (c ? c.dx : 0) * L.stickR * .62, sy + (c ? c.dy : 0) * L.stickR * .62, 21 * u);
      const q = held.get('aim'); if (q) { g.lineStyle(1.5, 0xffffff, .35 * o).strokeCircle(q.ox, q.oy, 34); if (q.on) { g.lineStyle(3, AMB, .8 * o).lineBetween(q.ox, q.oy, q.ox + q.dx * 34, q.oy + q.dy * 34); } }
      const F = held.get('fire'); if (F && F.on) { const b = L.btn.fire; g.lineStyle(3, 0xffffff, .6 * o).lineBetween(b.x, b.y, b.x + F.dx * b.r * 1.35, b.y + F.dy * b.r * 1.35); }
    }
    this.tx.forEach((t) => { if (!this.used.has(t)) t.setVisible(false); }); this.im.forEach((t) => { if (!this.used.has(t)) t.setVisible(false); });
  }
}
