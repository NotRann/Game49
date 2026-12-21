// Generic investigation board: a pannable / zoomable world of absolutely-positioned DOM cards plus an SVG layer of strings.
// Every card, evidence item, string and string-tag is a real element (button / svg path) — nothing is a picture with hidden hit areas.
import { el, injectCSS } from './dom.js';
injectCSS('q6board', `
.q6bd{position:absolute;overflow:hidden;touch-action:none;pointer-events:auto;background:#6b4f33;background-image:radial-gradient(#00000022 1px,transparent 1.5px),radial-gradient(#ffffff10 1px,transparent 1.5px);background-size:7px 7px,11px 11px;box-shadow:inset 0 0 60px #000a;border:6px solid #2b1d12;border-radius:4px;cursor:grab}
.q6bd.drag{cursor:grabbing}.q6bw{position:absolute;left:0;top:0;transform-origin:0 0}.q6bs{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.q6bs path.vis{fill:none;stroke-linecap:round}.q6bs path.hit{fill:none;stroke:transparent;stroke-width:22;pointer-events:stroke;cursor:pointer}
.q6bs .confirmed{stroke:#c4262e;stroke-width:3.2}.q6bs .suspected{stroke:#d9a441;stroke-width:2;stroke-dasharray:9 7}.q6bs .unresolved{stroke:#9a9a9a;stroke-width:2.4;stroke-dasharray:2 7}
.q6act{position:absolute;background:#e9dfc3;color:#2b2518;font:800 15px monospace;letter-spacing:.18em;padding:6px 14px;transform:rotate(-1deg);box-shadow:0 2px 4px #0008}
.q6c{position:absolute;display:block;border:0;padding:0;margin:0;text-align:left;cursor:pointer;color:#1d1a14;font-family:monospace;box-shadow:0 5px 9px #000a;transition:transform .15s}
.q6c:hover,.q6c:focus-visible{transform:rotate(0deg) scale(1.04)!important;z-index:30;outline:2px solid #37e6ff}
.q6c::before{content:"";position:absolute;left:50%;top:-6px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a8a,#b3151b 60%,#5d0a0d);box-shadow:0 3px 3px #0008;z-index:3}
.q6c .in{position:absolute;inset:0;padding:12px 12px 10px;overflow:hidden}
.q6c .no{position:absolute;right:8px;top:6px;font:800 13px monospace;opacity:.55}.q6c .ti{font:800 17px/1.15 monospace;letter-spacing:.04em;margin-top:6px}.q6c .pe{font:600 10px monospace;letter-spacing:.14em;margin-top:6px;opacity:.7}.q6c .fm{font:700 9px monospace;letter-spacing:.14em;opacity:.55;margin-top:4px}
.q6c.report,.q6c.personnel,.q6c.registry,.q6c.ledger,.q6c.record{background:#ece3c9;background-image:repeating-linear-gradient(#0000 0 15px,#6b8fa633 15px 16px)}
.q6c.registry{background-color:#d9d6c4;border-top:12px solid #7a2a2a}.q6c.personnel{background-color:#e4dcc0}.q6c.ledger{background-color:#d8c9a3}.q6c.record{background-color:#efe6cc}
.q6c.photo,.q6c.clipping{background:#f4f1e8;padding:8px 8px 28px;box-shadow:0 5px 9px #000a}.q6c.photo .in{inset:8px 8px 28px;background:linear-gradient(135deg,#586a70,#2f3a40);color:#e8e8e0;padding:8px}
.q6c.cassette{background:#2a2c30;color:#e9e3cd;border-radius:6px}.q6c.cassette .in{background:#d9d0b2;color:#1d1a14;inset:10px 12px 34px;border-radius:3px}
.q6c.sheet{background:#cfd8cf;background-image:linear-gradient(#0000 94%,#2b5a3a33 94%),linear-gradient(90deg,#0000 94%,#2b5a3a33 94%);background-size:14px 14px}
.q6c.folder{background:#b79b62;border-radius:2px 14px 2px 2px}.q6c.damaged{background:#43403a;color:#d9d3c2;clip-path:polygon(0 0,100% 4%,97% 38%,100% 100%,3% 96%,0 60%,4% 30%)}
.q6c.note{background:#f3e68a;color:#3a3215;font-family:'Comic Sans MS','Segoe Print',cursive}.q6c.tape{background:#2a2c30;color:#e9e3cd;border-radius:5px}.q6c.note .in,.q6c.clipping .in,.q6c.tape .in{padding:7px}
.q6c.ev{font-size:10px}.q6c.ev .ti{font-size:11px}
.q6c.locked{background:#2a2a2e;color:#8b8b90;filter:saturate(.3)}.q6c.locked .in{background:repeating-linear-gradient(135deg,#0000 0 8px,#00000044 8px 16px)}.q6c.locked .red{display:block;height:13px;background:#0b0b0d;margin:9px 0;width:80%}.q6c.locked .red.s{width:55%}
.q6c.pending{background:#10141a;color:#d8cfa8;border:1px dashed #8a7a4a;box-shadow:0 0 0 1px #0008,0 5px 9px #000a}.q6c.pending .ti{color:#efe6c0}
.q6c .stamp{position:absolute;right:10px;bottom:8px;border:3px solid #a1241f;color:#a1241f;font:800 14px monospace;letter-spacing:.12em;padding:2px 7px;transform:rotate(-9deg);opacity:.85;background:#ffffff10}
.q6c .st2{position:absolute;left:10px;bottom:9px;font:800 10px monospace;letter-spacing:.14em;color:#2a6a2a}.q6c .st2.n{color:#7a5a1a}
.q6c .ring{position:absolute;inset:-6px;border:2px solid #b3151b;border-radius:48%;pointer-events:none;opacity:.7}
.q6tag{position:absolute;transform:translate(-50%,-50%);background:#f0e6c4;color:#2b2518;border:1px solid #2b2518;font:800 9px monospace;letter-spacing:.14em;padding:2px 6px;cursor:pointer;box-shadow:0 2px 3px #0008;z-index:6}
.q6tag.suspected{background:#f3dc9a;border-style:dashed}.q6tag.unresolved{background:#c9c9c4;border-style:dotted}.q6tag:hover,.q6tag:focus-visible{outline:2px solid #37e6ff}
.q6zm{position:absolute;right:12px;bottom:12px;display:flex;gap:6px;z-index:40}.q6zm button{width:38px;height:38px;background:#0a1020dd;color:#37e6ff;border:1px solid #4b3a6e;border-radius:4px;font:700 18px monospace;cursor:pointer}
.q6leg{position:absolute;left:12px;bottom:12px;background:#0a1020dd;border:1px solid #4b3a6e;padding:6px 9px;font:600 10px monospace;letter-spacing:.1em;color:#cfe3f5;z-index:40;pointer-events:none}.q6leg i{display:inline-block;width:22px;height:0;border-top:3px solid;vertical-align:middle;margin:0 5px 0 8px}
/* state 1: aged archive board */
.q6bd.t1{background-color:#4a4636;filter:sepia(.55) saturate(.7) brightness(.82);border-color:#2a271c}.t1 .q6c{box-shadow:0 5px 9px #000c}.t1 .q6bs .confirmed{stroke:#8a2a2a}
/* state 2: devastated: cold, dark, cards slipped, strings cut */
.q6bd.t2{background-color:#1a1a1a;filter:grayscale(1) brightness(.5) contrast(1.1);border-color:#111}.t2 .q6c{opacity:.8}.t2 .q6c::before{background:#222;box-shadow:none}.t2 .q6bs path.vis{stroke-dasharray:14 40!important;opacity:.55}
@media (max-width:700px){.q6c .ti{font-size:15px}}
`);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export class Board {
  constructor(parent, { w, h, theme = 0, box }) {
    this.W = w; this.H = h; this.s = 1; this.tx = 0; this.ty = 0; this.ptrs = new Map(); this.moved = 0;
    this.vp = el('div', 'q6bd t' + theme, '', parent); Object.assign(this.vp.style, box);
    this.world = el('div', 'q6bw', '', this.vp); this.world.style.width = w + 'px'; this.world.style.height = h + 'px';
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); this.svg.setAttribute('class', 'q6bs'); this.svg.setAttribute('width', w); this.svg.setAttribute('height', h); this.world.appendChild(this.svg);
    this.pos = {}; this.legend();
    const z = el('div', 'q6zm', '', this.vp); for (const [t, f, l] of [['+', () => this.zoomAt(1.25), 'Zoom in'], ['−', () => this.zoomAt(.8), 'Zoom out'], ['⤢', () => this.fit(), 'Fit board']]) { const b = el('button', '', t, z); b.setAttribute('aria-label', l); b.onclick = f; }
    this.bind(); this.ro = new ResizeObserver(() => { if (!this.touched) this.fit(); }); this.ro.observe(this.vp); this.fit();
  }
  legend() { const l = el('div', 'q6leg', '<i style="border-color:#c4262e"></i>CONFIRMED<i style="border-color:#d9a441;border-top-style:dashed"></i>SUSPECTED<i style="border-color:#9a9a9a;border-top-style:dotted"></i>UNRESOLVED', this.vp); l.setAttribute('aria-hidden', 'true'); }
  add(o) {      // o: {id,x,y,w,h,rot,cls,html,label,on}
    const b = el('button', 'q6c ' + (o.cls || ''), `<div class="in">${o.html}</div>`, this.world); b.id = 'c_' + o.id;
    Object.assign(b.style, { left: o.x + 'px', top: o.y + 'px', width: o.w + 'px', height: o.h + 'px', transform: `rotate(${o.rot || 0}deg)`, zIndex: o.z || 5 });
    b.setAttribute('aria-label', o.label); b.onclick = () => { if (this.moved > 6) return; o.on && o.on(); }; this.pos[o.id] = { x: o.x + o.w / 2, y: o.y + 8, el: b }; return b;
  }
  plain(cls, html, x, y) { const d = el('div', cls, html, this.world); d.style.left = x + 'px'; d.style.top = y + 'px'; return d; }
  string(c, on) {   // c: {a,b,kind,tag,id}; endpoints are pin positions of two cards
    const A = this.pos[c.a], B = this.pos[c.b]; if (!A || !B) return null; const d = Math.hypot(B.x - A.x, B.y - A.y), sag = Math.min(90, d * .16), cx = (A.x + B.x) / 2, cy = (A.y + B.y) / 2 + sag;
    const path = `M${A.x},${A.y} Q${cx},${cy} ${B.x},${B.y}`; const ns = 'http://www.w3.org/2000/svg';
    const vis = document.createElementNS(ns, 'path'); vis.setAttribute('d', path); vis.setAttribute('class', 'vis ' + c.kind);
    const hit = document.createElementNS(ns, 'path'); hit.setAttribute('d', path); hit.setAttribute('class', 'hit'); hit.addEventListener('click', () => { if (this.moved <= 6) on(); });
    this.svg.appendChild(vis); this.svg.appendChild(hit);
    const mx = .25 * A.x + .5 * cx + .25 * B.x, my = .25 * A.y + .5 * cy + .25 * B.y; if (!c.tag) return null; const t = el('button', 'q6tag ' + c.kind, c.tag, this.world); t.style.left = mx + 'px'; t.style.top = my + 'px'; t.setAttribute('aria-label', c.label); t.onclick = () => { if (this.moved <= 6) on(); }; return t;
  }
  apply() { this.world.style.transform = `translate(${this.tx}px,${this.ty}px) scale(${this.s})`; }
  limits() { const r = this.vp.getBoundingClientRect(), m = 120; this.tx = clamp(this.tx, m - this.W * this.s, r.width - m); this.ty = clamp(this.ty, m - this.H * this.s, r.height - m); }
  fit() { const r = this.vp.getBoundingClientRect(); if (!r.width) return; this.s = Math.min(r.width / this.W, r.height / this.H); this.tx = (r.width - this.W * this.s) / 2; this.ty = (r.height - this.H * this.s) / 2; this.minS = this.s * .8; this.apply(); this.touched = false; }
  zoomAt(f, cx, cy) { const r = this.vp.getBoundingClientRect(); cx = cx ?? r.width / 2; cy = cy ?? r.height / 2; const n = clamp(this.s * f, (this.minS || .2), 2.6), k = n / this.s; this.tx = cx - (cx - this.tx) * k; this.ty = cy - (cy - this.ty) * k; this.s = n; this.touched = true; this.limits(); this.apply(); }
  focus(id) { const p = this.pos[id]; if (!p) return; const r = this.vp.getBoundingClientRect(); this.s = Math.max(this.s, .8); this.tx = r.width / 2 - p.x * this.s; this.ty = r.height / 2 - p.y * this.s; const lo=(a,b)=>Math.min(0,Math.max(a,b)); this.tx = this.W*this.s>r.width ? lo(r.width-this.W*this.s,this.tx) : (r.width-this.W*this.s)/2; this.ty = this.H*this.s>r.height ? lo(r.height-this.H*this.s,this.ty) : (r.height-this.H*this.s)/2; this.touched = true; this.apply(); }
  bind() {
    const vp = this.vp, rect = () => vp.getBoundingClientRect();
    vp.addEventListener('wheel', (e) => { e.preventDefault(); const r = rect(); this.zoomAt(e.deltaY < 0 ? 1.12 : .89, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    vp.addEventListener('pointerdown', (e) => { this.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); this.moved = 0; this.last = null; if (this.ptrs.size === 2) this.pd = this.pinchDist(); });
    vp.addEventListener('pointermove', (e) => {
      const p = this.ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (this.ptrs.size === 1) { this.moved += Math.abs(dx) + Math.abs(dy); if (this.moved > 6) { vp.classList.add('drag'); this.tx += dx; this.ty += dy; this.touched = true; this.limits(); this.apply(); } }
      else if (this.ptrs.size === 2) { this.moved = 99; const d = this.pinchDist(), r = rect(), c = this.pinchCenter(); if (this.pd) this.zoomAt(d / this.pd, c.x - r.left, c.y - r.top); this.pd = d; }
    });
    const up = (e) => { this.ptrs.delete(e.pointerId); if (!this.ptrs.size) { vp.classList.remove('drag'); setTimeout(() => { this.moved = 0; }, 0); } this.pd = 0; };
    vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', up); vp.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') up(e); });
  }
  pinchDist() { const [a, b] = [...this.ptrs.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }
  pinchCenter() { const [a, b] = [...this.ptrs.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  destroy() { this.ro?.disconnect(); this.vp.remove(); }
}
