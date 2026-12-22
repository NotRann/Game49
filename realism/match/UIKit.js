/* UIKit: small immediate-mode toolkit for the Phaser HUD and menus. All sizes are CSS pixels; the camera is zoomed to the real pixel density, so text stays sharp.
 * Each frame a scene calls begin(), draws, then end(). Texts, icons and buttons are reused by key; nothing is created per frame once a screen has been shown.
 * Layers: 0 content (may scroll), 1 frame drawn over it (headers, footers), 2 overlays. */
const S = window.RLM_SIM, FONT = 'Kanit,Sarabun,system-ui,"Noto Sans Thai",sans-serif';
export const COL = { amb: 0xf2a93b, bg: 0x0b0e11, pnl: 0x0f1317, line: 0xffffff, txt: '#e8edf2', mut: '#a3adb7', ambT: '#f2a93b', yel: '#facc15', red: '#f87171', grn: '#86efac', ink: '#14100a' };
export const RES = { k: 1 };                                                                                   // canvas pixels per CSS pixel, set by boot.js
/* one press belongs to one scene: the first that handles it takes it */
let ev = null, pid = -1; export const take = (p) => { ev = p.event; pid = p.id; }; export const taken = (p) => ev === p.event && pid === p.id;
export function insets() { const d = document.createElement('div'); d.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; document.body.appendChild(d); const c = getComputedStyle(d), n = (v) => parseFloat(v) || 0, r = { t: n(c.paddingTop), r: n(c.paddingRight), b: n(c.paddingBottom), l: n(c.paddingLeft) }; d.remove(); return r; }
export function uiCam(scene) { const f = () => scene.cameras.main.setSize(scene.scale.width, scene.scale.height).setOrigin(0, 0).setZoom(RES.k); f(); scene.scale.on('resize', f); scene.events.once('shutdown', () => scene.scale.off('resize', f)); }
export class Kit {
  constructor(scene) {
    this.sc = scene; this.G = [0, 1, 2].map((i) => scene.add.graphics().setDepth(i * 10)); this.tx = new Map(); this.im = new Map(); this.want = new Set(); this.used = new Set(); this.btns = []; this.L = 0; this.clip = null; this.scroll = {}; this.press = null; this.foc = null; this.hov = null; this.ins = insets();
    this.g = this.G[0]; this.rs = () => { this.ins = insets(); }; scene.scale.on('resize', this.rs); scene.events.once('shutdown', () => scene.scale.off('resize', this.rs));
  }
  get W() { return this.sc.scale.width / RES.k; } get H() { return this.sc.scale.height / RES.k; }
  begin() { for (const g of this.G) g.clear(); this.used.clear(); this.btns.length = 0; this.layer(0); this.clip = null; }
  layer(i) { this.L = i; this.g = this.G[i]; return this; }
  endArea() { this.clip = null; this.layer(1); }
  end() { this.last = this.now; this.now = null; for (const m of [this.tx, this.im]) for (const o of m.values()) if (o.visible && !this.used.has(o)) o.setVisible(false); }
  hide() { this.begin(); this.end(); this.press = null; }
  panel(x, y, w, h, a = 1, r = 8, fill = COL.pnl, fa = .8) { this.g.fillStyle(fill, fa * a).fillRoundedRect(x, y, w, h, r); this.g.lineStyle(1, COL.line, .13 * a).strokeRoundedRect(x, y, w, h, r); return this; }
  bar(x, y, w, h, f, col, a = 1) { this.g.fillStyle(0xffffff, .13 * a).fillRect(x, y, w, h); if (f > 0) this.g.fillStyle(col, a).fillRect(x, y, w * Math.min(1, f), h); }
  /* o: bold, ox, oy (origin), a (alpha), w (wrap or shrink width), wrap, align */
  text(key, x, y, str, size, color = COL.txt, o = {}) {
    let t = this.tx.get(key); str = String(str); size = Math.round(size * 2) / 2;
    if (!t) { t = this.sc.add.text(0, 0, '', { fontFamily: FONT }).setPadding(0, 5, 0, 3); this.tx.set(key, t); }
    const st = size + color + (o.bold ? 'b' : '') + (o.wrap ? o.w | 0 : '') + (o.align || '') + RES.k;
    if (t._st !== st) { t._st = st; t._str = null; t.setResolution(RES.k > 1 ? RES.k : Math.min(2, devicePixelRatio || 1)); t.setStyle({ fontFamily: FONT, fontSize: size + 'px', color, fontStyle: o.bold ? 'bold' : '', wordWrap: o.wrap ? { width: o.w | 0, useAdvancedWrap: true } : null, align: o.align || 'left' }); }
    if (t._str !== str) { t._str = str; t.setText(str); }
    const f = o.w && !o.wrap && t.width > o.w ? o.w / t.width : 1; if (t.scaleX !== f) t.setScale(f);
    t.setOrigin(o.ox || 0, o.oy == null ? .5 : o.oy).setPosition(x, y).setAlpha(o.a == null ? 1 : o.a).setDepth(this.L * 10 + 2).setVisible(true); this.used.add(t); return t;
  }
  tex(tk, svg) {
    const T = this.sc.textures; if (T.exists(tk)) return true; if (this.want.has(tk)) return false; this.want.add(tk); const i = new Image(); i.onload = () => { if (this.sc.textures && !this.sc.textures.exists(tk)) this.sc.textures.addImage(tk, i); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return false;
  }
  image(key, tk, x, y, size, a = 1, tint = 0xffffff) { let o = this.im.get(key); if (!o) { o = this.sc.add.image(0, 0, tk); this.im.set(key, o); } if (o.texture.key !== tk) o.setTexture(tk); o.setPosition(x, y).setDisplaySize(size, size).setAlpha(a).setTint(tint).setDepth(this.L * 10 + 1).setVisible(true); this.used.add(o); }
  icon(key, name, x, y, size, a, tint) { const p = S.IC[name]; if (!p) return false; const tk = 'ic-' + name; if (this.tex(tk, '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="96" height="96" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + p.replace(/currentColor/g, '#fff') + '</svg>')) this.image(key, tk, x, y, size, a, tint); return true; }
  perk(key, k, x, y, size, state, a) { const id = 'rlm:' + k; if (!window.PIN || !PIN.has(id)) return; const tk = 'pin-' + k + '-' + state; if (this.sc.textures.exists(tk)) return this.image(key, tk, x, y, size, a); if (this.want.has(tk)) return; this.want.add(tk); const i = new Image(); i.onload = () => { if (this.sc.textures && !this.sc.textures.exists(tk)) this.sc.textures.addImage(tk, i); }; i.src = PIN.dataUriB64(id, 96, { state }); }
  /* control: o = {id, x, y, w, h, act, off, on, pri, label, size, draw, drag} */
  button(o) {
    const c = o.clip = this.clip; o.sc = !!c; if (c && (o.y + o.h < c.y || o.y > c.y + c.h)) { o.gone = 1; if (o.act && !o.off) this.btns.push(o); return o; }
    const pr = this.press && this.press.id === o.id, hv = this.hov === o.id && !S.touch, g = this.g, a = o.a == null ? 1 : o.a; if (o.act && !o.off) this.btns.push(o);
    if (!o.bare) { g.fillStyle(o.pri ? COL.amb : o.on ? COL.amb : 0xffffff, (o.pri ? (pr ? .8 : 1) : o.on ? .2 : pr ? .22 : hv ? .14 : .075) * a * (o.off ? .5 : 1)).fillRoundedRect(o.x, o.y, o.w, o.h, o.r || 8); g.lineStyle(o.on ? 1.5 : 1, o.pri || o.on ? COL.amb : 0xffffff, (o.pri || o.on ? .95 : .22) * a).strokeRoundedRect(o.x, o.y, o.w, o.h, o.r || 8); }
    if (this.foc === o.id) g.lineStyle(2.5, 0xffffff, .95).strokeRoundedRect(o.x - 3, o.y - 3, o.w + 6, o.h + 6, (o.r || 8) + 3);
    if (o.label != null) this.text('b:' + o.id, o.x + o.w / 2, o.y + o.h / 2, o.label, o.size || 14, o.pri ? COL.ink : o.off ? '#7d8791' : COL.txt, { bold: o.pri || o.on, ox: .5, w: o.w - 12, a }); return o;
  }
  /* scrolling area; the frame drawn on layer 1 must cover what sticks out above and below */
  area(id, x, y, w, h, content) { const s = this.scroll[id] || (this.scroll[id] = { v: 0 }), mx = Math.max(0, content - h); s.v = Math.max(0, Math.min(mx, s.v)); s.max = mx; this.now = this.clip = { id, x, y, w, h }; if (mx > 0) { const k = h / content; this.layer(1).g.fillStyle(0xffffff, .3).fillRoundedRect(x + w - 4, y + s.v * k, 3, Math.max(20, h * k), 1.5); this.layer(0); } return y - s.v; }
  at(x, y) { for (let i = this.btns.length - 1; i >= 0; i--) { const b = this.btns[i], c = b.clip; if (b.gone || c && (y < c.y || y > c.y + c.h)) continue; if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b; } return null; }
  /* pointer events in CSS pixels; a drag scrolls, a tap acts, a slider follows the finger */
  down(id, x, y) { const b = this.at(x, y), c = this.areaAt(x, y); if (this.press) return; this.foc = null; this.press = { ptr: id, id: b ? b.id : null, x, y, sv: c ? this.scroll[c].v : 0, area: c, moved: 0, drag: b && b.drag }; if (b && b.drag) b.drag((x - b.x) / b.w); }
  areaAt(x, y) { const c = this.last; return c && x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h ? c.id : null; }
  move(id, x, y) { const b = this.at(x, y); this.hov = b ? b.id : null; const p = this.press; if (!p || p.ptr !== id) return; if (p.drag) { const q = this.btns.find((v) => v.id === p.id); if (q) p.drag((x - q.x) / q.w); return; } if (Math.hypot(x - p.x, y - p.y) > 9) p.moved = 1; if (p.moved && p.area) this.scroll[p.area].v = p.sv + p.y - y; }
  up(id, x, y) { const p = this.press; if (!p || p.ptr !== id) return; this.press = null; const b = this.at(x, y); if (!p.drag && !p.moved && b && b.id === p.id) this.fire(b); }
  fire(b) { if (S.opt.hap && S.touch && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) { } } b.act(); }
  wheel(dy) { const c = this.last; if (c) this.scroll[c.id].v += dy; }
  /* keyboard: arrows or Tab move the frame, Enter or Space acts */
  key(e) {
    const L = this.btns.filter((b) => !b.nokey); if (!L.length) return; let i = L.findIndex((b) => b.id === this.foc); const c = e.code, d = c === 'Tab' ? (e.shiftKey ? -1 : 1) : 0;
    if (c === 'Enter' || c === 'NumpadEnter' || c === 'Space') { if (i < 0) i = L.findIndex((b) => b.pri); if (i >= 0) { if (L[i].drag) return; e.preventDefault(); this.fire(L[i]); } return; }
    if (d) { e.preventDefault(); this.foc = L[i < 0 ? (d > 0 ? 0 : L.length - 1) : (i + d + L.length) % L.length].id; }
    else if (/^Arrow/.test(c)) { e.preventDefault(); if (i < 0) { this.foc = (L.find((b) => b.pri) || L[0]).id; } else { const b = L[i], hz = c === 'ArrowLeft' ? -1 : c === 'ArrowRight' ? 1 : 0, vt = c === 'ArrowUp' ? -1 : c === 'ArrowDown' ? 1 : 0; if (b.drag && hz) { b.drag(b.val + hz * .07); return; } let best = null, bd = 1e9; const bx = b.x + b.w / 2, by = b.y + b.h / 2; for (const q of L) { if (q === b) continue; const dx = q.x + q.w / 2 - bx, dy = q.y + q.h / 2 - by, f = dx * hz + dy * vt; if (f <= 2) continue; const s = f + Math.abs(hz ? dy : dx) * 2.5; if (s < bd) { bd = s; best = q; } } if (best) this.foc = best.id; } }
    const b = this.btns.find((q) => q.id === this.foc), a = this.last; if (b && a && b.sc) { if (b.y < a.y) this.scroll[a.id].v -= a.y - b.y + 8; else if (b.y + b.h > a.y + a.h) this.scroll[a.id].v += b.y + b.h - a.y - a.h + 8; }
  }
}
