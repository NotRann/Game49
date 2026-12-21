// HTML/CSS UI layer over the canvas (Thai text, menus, journal). One place to build elements.
const root = () => document.getElementById('q6ui');
export function el(tag, cls, html, parent = root()) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; parent.appendChild(e); return e; }
export function clearUI() { const r = root(); while (r.firstChild) r.firstChild.remove(); }
export function injectCSS(id, css) { if (document.getElementById(id)) return; const s = document.createElement('style'); s.id = id; s.textContent = css; document.head.appendChild(s); }
