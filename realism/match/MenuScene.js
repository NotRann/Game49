/* MenuScene — Phaser-native pause menu and match-end summary (opt-in: realism/play.html?menu=phaser).
 * Logic is NOT duplicated: the legacy DOM screens (#sPs, #sEnd) stay in the page, hidden, and remain the single source of truth for state and behaviour.
 * This scene (a) mirrors their text/state every frame, (b) renders a Phaser panel while a screen is open, and (c) activates a control by calling .click()
 * on the matching hidden DOM button, so resume / change loadout / key bindings / HUD size & opacity / exit / play again / back-to-menu behave exactly as before
 * (including the parent postMessage contract).  NOT migrated: perk picker / loadout (#sPk) and key-binding editor (#sKb) — still DOM. */
const AMB = 0xf2a93b;
const $ = (id) => document.getElementById(id);
export class MenuScene extends Phaser.Scene {
  constructor() { super('Menu'); }
  create() {
    this.g = this.add.graphics().setDepth(1); this.tx = new Map(); this.btns = []; this.open = null; this.press = null;
    this.input.on('pointerdown', (p) => this.down(p)); this.input.on('pointerup', (p) => this.up(p));
    this.input.on('pointermove', (p) => { this.hov = this.at(p.x, p.y); });
  }
  which() { return $('sEnd') && $('sEnd').classList.contains('on') ? 'end' : $('sPs') && $('sPs').classList.contains('on') ? 'pause' : null; }
  T(key, x, y, str, size, color, o = {}) {
    let t = this.tx.get(key); if (!t) { t = this.add.text(0, 0, '', { fontFamily: 'system-ui,sans-serif' }).setDepth(2); this.tx.set(key, t); }
    if (t._s !== size || t._c !== color || t._b !== !!o.bold || t._w !== o.w) { t.setStyle({ fontFamily: 'system-ui,sans-serif', fontSize: size + 'px', color, fontStyle: o.bold ? 'bold' : '', wordWrap: o.w ? { width: o.w } : undefined, align: o.align || 'left' }); t._s = size; t._c = color; t._b = !!o.bold; t._w = o.w; }
    if (t._str !== str) { t.setText(str); t._str = str; } t.setOrigin(o.ox == null ? .5 : o.ox, o.oy == null ? 0 : o.oy).setPosition(x, y).setAlpha(o.a == null ? 1 : o.a).setVisible(true); this.used.add(key); return t;
  }
  at(x, y) { for (const b of this.btns) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b; return null; }
  down(p) { if (!this.open) return; this.press = this.at(p.x, p.y); }
  up(p) { if (!this.open) return; const b = this.at(p.x, p.y); if (b && b === this.press) this.fire(b); this.press = null; }
  fire(b) { const el = $(b.id); if (el) { try { if (navigator.vibrate && window.RLM_SIM && window.RLM_SIM.opt.hap) navigator.vibrate(8); } catch (e) { } el.click(); } }
  update() {
    this.g.clear(); this.used = new Set(); const w = this.which(); this.btns = [];
    if (w !== this.open) { this.open = w; this.press = null; document.body.classList.toggle('pm-open', !!w); }
    if (!w) { this.tx.forEach((t) => t.setVisible(false)); return; }
    const W = this.scale.width, H = this.scale.height, u = Math.max(.85, Math.min(1.5, Math.min(W, H) / 420)), pw = Math.min(W - 24, 440 * u), cx = W / 2;
    this.g.fillStyle(0x05070a, .78).fillRect(0, 0, W, H);
    const items = w === 'pause' ? ['pRs', 'pLd', 'pKb', 'pHs', 'pHo', 'pEx'] : ['eAg', 'eEx'], bh = Math.max(44, 46 * u * .9), gap = 8 * u;
    const head = w === 'pause' ? 96 * u : 150 * u + (Math.ceil(($('eR') ? $('eR').children.length : 6) / 3)) * 58 * u;
    const ph = head + items.length * (bh + gap) + 22 * u, py = Math.max(10, (H - ph) / 2), px = cx - pw / 2;
    this.g.fillStyle(0x0f1317, .97).fillRoundedRect(px, py, pw, ph, 12).lineStyle(1.5, AMB, .5).strokeRoundedRect(px, py, pw, ph, 12);
    let y = py + 16 * u;
    if (w === 'pause') {
      this.T('k', cx, y, 'OPERATION · หยุดเกม', 11 * u, '#f2a93b', { bold: 1 }); this.T('h', cx, y + 18 * u, 'หยุดชั่วคราว', 26 * u, '#f5e9d0', { bold: 1 });
      const p = document.querySelector('#sPs p'); this.T('n', cx, y + 54 * u, p ? p.textContent : '', 11 * u, '#9ca3af', { w: pw - 30 * u, align: 'center' });
    } else {
      this.T('k', cx, y, 'REALISM · สรุปแมตช์', 11 * u, '#f2a93b', { bold: 1 }); this.T('h', cx, y + 18 * u, $('eT').textContent, 24 * u, '#f5e9d0', { bold: 1, w: pw - 30 * u, align: 'center' });
      const cells = [...($('eR') ? $('eR').children : [])], cw = (pw - 32 * u) / 3, sy = y + 70 * u;
      cells.forEach((c, i) => { const col = i % 3, row = Math.floor(i / 3), x = px + 16 * u + col * cw, yy = sy + row * 58 * u; this.g.fillStyle(0xffffff, .06).fillRoundedRect(x + 3, yy, cw - 6, 52 * u, 8);
        const b = c.querySelector('b'), s = c.querySelector('small'); this.T('sv' + i, x + cw / 2, yy + 6 * u, b ? b.textContent : '', 22 * u, '#f5e9d0', { bold: 1 }); this.T('sl' + i, x + cw / 2, yy + 33 * u, s ? s.textContent : '', 11 * u, '#9ca3af'); });
      this.T('n', cx, sy + Math.ceil(cells.length / 3) * 58 * u + 2, $('eP').textContent, 11 * u, '#9ca3af', { w: pw - 30 * u, align: 'center' });
    }
    let by = py + head;
    items.forEach((id, i) => {
      const el = $(id); if (!el) return; const b = { id, x: px + 16 * u, y: by, w: pw - 32 * u, h: bh }, pri = el.classList.contains('pri'), on = this.press === b.id || (this.press && this.press.id === id), hv = this.hov && this.hov.id === id;
      this.btns.push(b); this.g.fillStyle(pri ? AMB : 0xffffff, pri ? (on ? .85 : .95) : (on ? .22 : hv ? .14 : .08)).fillRoundedRect(b.x, b.y, b.w, b.h, 9); this.g.lineStyle(1.5, pri ? AMB : 0xffffff, pri ? 1 : .25).strokeRoundedRect(b.x, b.y, b.w, b.h, 9);
      this.T('b' + i, cx, b.y + b.h / 2 - 8 * u, el.textContent.trim(), 14 * u, pri ? '#1a1206' : '#f5e9d0', { bold: pri ? 1 : 0, w: b.w - 16 * u, align: 'center' }); by += bh + gap;
    });
    this.tx.forEach((t, k) => { if (!this.used.has(k)) t.setVisible(false); });
  }
}
