import { injectCSS } from '../ui/dom.js';
injectCSS('q6mech', `.q6mech{position:absolute;inset:0;z-index:40;background:#05060af2;display:flex;flex-direction:column;color:#e8f2fa;font:500 14px/1.45 system-ui,"Noto Sans Thai",sans-serif;pointer-events:auto;overflow:hidden}
.q6mh{display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) 14px 8px;border-bottom:1px solid #4b3a6e;background:#0a1020}
.q6mh h2{margin:0;font:800 15px monospace;letter-spacing:.16em;color:#37e6ff;flex:1}.q6mh small{color:#8fa3b8;font:600 11px monospace;letter-spacing:.1em}
.q6mb{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px 14px;display:grid;gap:14px;grid-template-columns:minmax(200px,1fr) minmax(280px,2fr);align-content:start}
@media(max-width:720px){.q6mb{grid-template-columns:1fr}}
.q6mech button{background:#14161d;color:#e8f2fa;border:1px solid #37e6ff88;border-radius:4px;padding:9px 12px;font:600 13px system-ui;cursor:pointer;min-height:38px}.q6mech button:disabled{opacity:.35;cursor:default}
.q6mech button.on{background:#37e6ff;color:#0a1020}.q6mech button.go{background:#ffb43a;color:#14161d;border-color:#ffb43a;font-weight:800}
.q6col{background:#0a1020;border:1px solid #2b2744;border-radius:4px;padding:10px 12px;min-width:0}.q6col h3{margin:0 0 6px;font:800 11px monospace;letter-spacing:.2em;color:#ffb43a}
.q6ev{border:1px solid #2b2744;border-left:3px solid #8a7a4a;padding:6px 8px;margin:5px 0;cursor:pointer;background:#0c0f14}.q6ev b{font:700 12px monospace;letter-spacing:.06em;color:#efe6c0}.q6ev p{margin:4px 0 0;color:#aab6c4;font-size:12px;display:none;white-space:pre-line}.q6ev.open p{display:block}
.q6slot{border-top:1px solid #2b2744;padding:8px 0}.q6slot q{display:block;font:700 14px system-ui;margin-bottom:5px;quotes:none}
.q6opt{display:block;border:1px solid #2b2744;border-radius:3px;padding:7px 9px;margin:4px 0;cursor:pointer;background:#0c0f14}.q6opt.sel{border-color:#37e6ff;background:#0e2230}.q6opt small{display:block;font:600 10px monospace;letter-spacing:.14em;margin-top:2px}
.q6opt .sup{color:#5fe08a}.q6opt .uns{color:#ffb43a}.q6opt .fact{color:#37e6ff}.q6opt .inf{color:#c9a0ff}
.q6row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.q6meter{height:7px;background:#14161d;border:1px solid #4b3a6e;margin:4px 0}.q6meter i{display:block;height:100%;background:#37e6ff;width:0}
.q6log{background:#05070c;border:1px solid #2b2744;padding:8px;min-height:120px;max-height:36vh;overflow:auto;font-size:14px}.q6log p{margin:0 0 6px}.q6log b{color:#37e6ff;font:700 11px monospace;letter-spacing:.14em}
.q6mech canvas{width:100%;background:#05070c;border:1px solid #2b2744;image-rendering:pixelated}
.q6lane{display:flex;align-items:center;gap:6px;margin:3px 0;font:700 10px monospace;letter-spacing:.1em;color:#8fa3b8}.q6lane span{width:88px;flex:none}
.q6nb{position:absolute;right:calc(64px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));width:54px;height:38px;background:#0a1020cc;color:#ffb43a;border:1px solid #4b3a6e;border-radius:4px;font:700 11px monospace;pointer-events:auto}`);
export const h = (tag, cls, html, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; };
export const esc = (s) => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export function shell(title, sub, closable = true) {
  const ov = h('div', 'q6mech', '', document.getElementById('q6ui')); const hd = h('div', 'q6mh', `<h2>${title}</h2><small>${sub || ''}</small>`, ov); const body = h('div', 'q6mb', '', ov);
  ov.dataset.panel = '1'; let close = null; if (closable) { close = h('button', '', 'CLOSE', hd); close.dataset.close = '1'; }
  return { ov, body, close, hd };
}
