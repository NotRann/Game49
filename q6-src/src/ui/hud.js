import { el, injectCSS } from './dom.js';
injectCSS('q6hud', `.q6hud{position:absolute;left:0;top:0;right:0;pointer-events:none;font:600 12px monospace;color:#f2fbff;text-shadow:0 1px 2px #000}
.q6obj{position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));max-width:46vw;background:#0a1020bb;border-left:3px solid #ffb43a;padding:5px 9px;letter-spacing:.06em}
.q6obj small{display:block;color:#8fa3b8;font-weight:500}
.q6bars{position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(64px + env(safe-area-inset-top));width:130px}
.q6bar{height:6px;background:#14161d;border:1px solid #4b3a6e;margin-bottom:4px}.q6bar i{display:block;height:100%;width:0;background:#37e6ff}.q6bar.hp i{background:#ff2e9a}.q6bar.sus i{background:#ffb43a}
.q6wp{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(48px + env(safe-area-inset-top));background:#0a1020bb;padding:5px 9px;text-align:right}
.q6pb{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));width:46px;height:38px;background:#0a1020cc;color:#37e6ff;border:1px solid #4b3a6e;border-radius:4px;font:700 14px system-ui;pointer-events:auto}
.q6toasts{position:absolute;left:50%;top:calc(52px + env(safe-area-inset-top));transform:translateX(-50%);display:flex;flex-direction:column;gap:4px;align-items:center}.q6toast{background:#0a1020dd;border:1px solid #ffb43a;color:#f2fbff;padding:6px 12px;border-radius:3px;font:600 13px system-ui}
.q6prompt{position:absolute;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#0a1020dd;border:1px solid #37e6ff;padding:5px 10px;border-radius:3px;font:700 12px monospace;letter-spacing:.08em;display:none}
.q6ov{position:absolute;inset:0;background:#05060acc;display:flex;align-items:center;justify-content:center;z-index:30;pointer-events:auto}
.q6card{background:#0a1020;border:1px solid #4b3a6e;border-top:3px solid #ff2e9a;padding:20px 26px;min-width:260px;max-width:min(560px,92vw);text-align:center;color:#f2fbff;font:500 15px/1.6 system-ui,"Noto Sans Thai",sans-serif}
.q6card h2{margin:0 0 8px;font:800 20px monospace;letter-spacing:.14em;color:#37e6ff}.q6card .row{font:600 13px monospace;text-align:left;color:#cfe3f5;margin:3px 0}
.q6card button{display:block;width:100%;margin-top:9px;background:#14161d;color:#f2fbff;border:1px solid #37e6ff88;border-radius:4px;padding:11px;font:700 14px system-ui;cursor:pointer}
.q6flash{position:absolute;inset:0;background:#b3282d;opacity:0;pointer-events:none;transition:opacity .25s}`);
export class HUD {
  constructor() {
    this.root = el('div', 'q6hud'); const r = this.root;
    this.obj = el('div', 'q6obj', '', r); this.hp = el('div', 'q6bar hp', '<i></i>', el('div', 'q6bars', '', r)); const bars = this.hp.parentNode;
    this.sus = el('div', 'q6bar sus', '<i></i>', bars); this.wp = el('div', 'q6wp', '', r); this.prompt = el('div', 'q6prompt', '', r); this.flash = el('div', 'q6flash', '', r);
    this.pause = el('button', 'q6pb', 'II', r); this.toasts = el('div', 'q6toasts', '', r); this.last = {};
  }
  set(k, html, node) { if (this.last[k] === html) return; this.last[k] = html; node.innerHTML = html; }
  objective(t, sub = '') { this.set('o', `${t}<small>${sub}</small>`, this.obj); }
  health(v, max = 100) { this.hp.firstChild.style.width = Math.max(0, v / max * 100) + '%'; }
  suspicion(v) { this.sus.firstChild.style.width = Math.round(v * 100) + '%'; this.sus.style.opacity = v > .02 ? 1 : .35; }
  weapon(name, ammo) { this.set('w', name + (ammo != null ? ` · ${ammo}` : ''), this.wp); }
  mom(v, tier) { if (v === null) return; if (!this._m) { this._m = el('div', 'q6bar mm', '<i></i>', this.hp.parentNode); this._m.style.borderColor = '#ffb43a'; this._m.firstChild.style.background = '#ffb43a'; } this._m.firstChild.style.width = Math.round(v) + '%'; const t = 'x' + (tier + 1); if (this._mt !== t) { this._mt = t; this._m.title = 'MOMENTUM ' + t; } }
  promptText(t) { if (!t) { this.prompt.style.display = 'none'; return; } this.set('p', t, this.prompt); this.prompt.style.display = 'block'; }
  toast(t, ms = 2400) { const d = el('div', 'q6toast', t, this.toasts); setTimeout(() => d.remove(), ms); }
  hurt() { this.flash.style.opacity = .45; setTimeout(() => { this.flash.style.opacity = 0; }, 140); }
  card(title, bodyHtml, buttons) {   // modal; buttons = [{t, f}] ; returns remover
    const ov = el('div', 'q6ov'); const c = el('div', 'q6card', `<h2>${title}</h2><div>${bodyHtml}</div>`, ov);
    buttons.forEach(b => { const x = el('button', '', b.t, c); x.onclick = () => { ov.remove(); b.f && b.f(); }; }); return () => ov.remove();
  }
  destroy() { this.root.remove(); }
}
