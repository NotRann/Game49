import { el, injectCSS } from '../ui/dom.js';
// DOM dialogue box. say([{who,text}]) -> Promise; choose(options) -> Promise<index>. Advance: click/tap, E, Space, Enter.
injectCSS('q6dlg', `.q6dlg{position:absolute;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(760px,92vw);background:#0a1020ee;border:1px solid #4b3a6e;border-left:4px solid #ff2e9a;border-radius:4px;padding:12px 16px;box-sizing:border-box;z-index:20}
.q6dlg b{display:block;font:700 11px monospace;letter-spacing:.18em;color:#37e6ff;margin-bottom:5px}.q6dlg p{margin:0;font:500 16px/1.55 system-ui,"Noto Sans Thai",sans-serif;color:#f2fbff;min-height:24px}
.q6dlg small{position:absolute;right:12px;bottom:6px;color:#8fa3b8;font:11px monospace}
.q6ch{display:flex;flex-direction:column;gap:6px;margin-top:8px}.q6ch button{background:#14161d;color:#f2fbff;border:1px solid #37e6ff88;border-radius:4px;padding:10px 12px;font:500 15px system-ui,"Noto Sans Thai",sans-serif;text-align:left;cursor:pointer}.q6ch button:hover,.q6ch button:focus{background:#1d2940;outline:none}`);
export const Dlg = {
  open: false,
  say(lines) {
    return new Promise((done) => {
      let i = 0, timer = null; const box = el('div', 'q6dlg', '<b></b><p></p><small>▶ E / tap</small>'); const who = box.querySelector('b'), txt = box.querySelector('p');
      this.open = true; let full = '', pos = 0;
      const show = () => { const l = lines[i]; who.textContent = l.who || ''; who.style.display = l.who ? 'block' : 'none'; full = l.text; pos = 0; txt.textContent = ''; clearInterval(timer); timer = setInterval(() => { pos += 2; txt.textContent = full.slice(0, pos); if (pos >= full.length) clearInterval(timer); }, 22); };
      const next = () => { if (pos < full.length) { clearInterval(timer); pos = full.length; txt.textContent = full; return; } i++; if (i >= lines.length) { finish(); return; } show(); };
      const key = (e) => { if (['KeyE', 'Space', 'Enter'].includes(e.code)) { e.preventDefault(); e.stopPropagation(); next(); } };
      const finish = () => { clearInterval(timer); window.removeEventListener('keydown', key, true); box.remove(); this.open = false; done(); };
      window.addEventListener('keydown', key, true); box.addEventListener('pointerdown', (e) => { e.preventDefault(); next(); }); show();
    });
  },
  choose(options) {
    return new Promise((done) => {
      const box = el('div', 'q6dlg', '<div class="q6ch"></div>'); this.open = true; const c = box.querySelector('.q6ch');
      options.forEach((t, i) => { const b = el('button', '', t, c); b.onclick = () => { box.remove(); this.open = false; done(i); }; });
    });
  }
};
