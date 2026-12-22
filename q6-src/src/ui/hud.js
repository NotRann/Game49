import { el, injectCSS } from './dom.js';
// Gameplay HUD. Same public API as before (objective/health/suspicion/weapon/mom/promptText/toast/hurt/card) so Mission 01 keeps working,
// plus: mission(), vest(), weaponState(), reloadProgress(), context(), hurt(angle, cx, cy, r).
// Colour language: cyan = information / movement, magenta = combat, amber = objectives + warnings. Everything is sized from vmin so it follows the screen.
injectCSS('q6hud', `.q6hud{--u:clamp(10px,2.5vmin,13px);position:absolute;inset:0;pointer-events:none;font:600 var(--u) system-ui,"Noto Sans Thai",sans-serif;color:#eaf6ff;text-shadow:0 1px 1px #000c;overflow:hidden}
.q6pnl{background:#070b16d6 repeating-linear-gradient(0deg,#0000 0 2px,#37e6ff08 2px 3px);border:1px solid #37e6ff2e;position:relative}
.q6pnl::before,.q6pnl::after{content:"";position:absolute;width:6px;height:6px;border:1px solid #37e6ffaa;pointer-events:none}.q6pnl::before{left:-1px;top:-1px;border-right:0;border-bottom:0}.q6pnl::after{right:-1px;bottom:-1px;border-left:0;border-top:0}
.q6tl{position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));width:min(46vw,330px);display:flex;flex-direction:column;gap:6px}
.q6obj{border-left:2px solid #ffb43a;padding:4px 8px 5px}
.q6obj .id{display:flex;align-items:center;gap:6px;font:700 calc(var(--u)*.75) ui-monospace,monospace;letter-spacing:.2em;color:#ffb43a}.q6obj .id i{width:5px;height:5px;background:#ffb43a;display:inline-block}
.q6obj .done{margin-left:auto;color:#5dffb0;opacity:0;letter-spacing:.12em;transition:opacity .25s}.q6obj .done.on{opacity:1}
.q6obj .t{font:700 calc(var(--u)*1.1)/1.25 system-ui,"Noto Sans Thai",sans-serif;color:#f4fbff;overflow-wrap:anywhere;margin-top:2px}
.q6obj .s{font:500 calc(var(--u)*.9)/1.3 system-ui,"Noto Sans Thai",sans-serif;color:#7d90a6;overflow-wrap:anywhere;margin-top:1px}
.q6obj .t,.q6obj .s{transition:opacity .2s,transform .2s}.q6obj.sw .t,.q6obj.sw .s{opacity:0;transform:translateX(-6px)}.q6obj .s:empty{display:none}
.q6vit{padding:5px 8px 6px;display:flex;flex-direction:column;gap:4px;width:min(40vw,176px)}
.q6vr{display:grid;grid-template-columns:calc(var(--u)*2.3) 1fr calc(var(--u)*2.6);align-items:center;gap:6px;font:700 calc(var(--u)*.8) ui-monospace,monospace;letter-spacing:.1em}
.q6vr b{font-weight:700}.q6vr .lb{color:#37e6ff}.q6vr .v{text-align:right;color:#f4fbff}
.q6bar{height:calc(var(--u)*.6);background:#0b0d14;border:1px solid #ffffff1f;position:relative;overflow:hidden}
.q6bar u{position:absolute;left:0;top:0;bottom:0;width:0;background:#fff;opacity:.55;transition:width .5s .28s}
.q6bar i{position:absolute;left:0;top:0;bottom:0;width:0;transition:width .12s}
.q6vr.hp .lb{color:#ff2e9a}.q6vr.hp i{background:#ff2e9a}.q6vr.al .lb{color:#ffb43a}.q6vr.al i{background:#ffb43a}.q6vr.mm .lb{color:#37e6ff}.q6vr.mm i{background:#37e6ff}
.q6vr.hp.low .v,.q6vr.hp.low .lb{color:#ff5c5c;animation:q6blink 1s steps(2) infinite}.q6vr.hp.low i{background:#ff4040}
.q6vest{color:#37e6ff;letter-spacing:0}.q6vr .v.w{color:#ffb43a}
@keyframes q6blink{50%{opacity:.35}}
.q6tr{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.q6btns{display:flex;gap:6px}
.q6hb{height:calc(var(--u)*3.1);min-width:calc(var(--u)*3.1);min-height:34px;padding:0 10px;background:#070b16e6;border:1px solid #37e6ff55;color:#37e6ff;font:700 calc(var(--u)*.85) ui-monospace,monospace;letter-spacing:.1em;pointer-events:auto;cursor:pointer;touch-action:manipulation;border-radius:2px}
.q6hb.nb{color:#ffb43a;border-color:#ffb43a55}.q6hb:active,.q6hb.dn{background:#37e6ff33}
.q6pb2{position:relative;width:34px;padding:0}.q6pb2::before,.q6pb2::after{content:"";position:absolute;top:50%;width:3px;height:12px;margin-top:-6px;background:currentColor}.q6pb2::before{left:12px}.q6pb2::after{right:12px}
.q6wp2{min-width:calc(var(--u)*10);max-width:44vw;padding:5px 8px 6px;display:grid;grid-template-columns:auto 1fr;gap:2px 8px;align-items:center;border-right:2px solid #ff2e9a}
.q6wp2.sw{animation:q6sw .16s ease-out}@keyframes q6sw{from{transform:translateX(8px);border-right-color:#37e6ff;filter:brightness(1.6)}to{transform:none}}
.q6wp2 svg{width:calc(var(--u)*3.4);height:calc(var(--u)*1.7);color:#cfeeff;grid-row:1/3;shape-rendering:crispEdges}
.q6wp2 .nm{font:700 calc(var(--u)*.85) ui-monospace,monospace;letter-spacing:.14em;text-align:right;color:#cfeeff}
.q6wp2 .am{font:800 calc(var(--u)*1.35) ui-monospace,monospace;text-align:right;line-height:1;white-space:nowrap}.q6wp2 .am small{font-size:.62em;color:#7d90a6;font-weight:700}
.q6wp2 .am.lo{color:#ffb43a}.q6wp2 .am.em{color:#ff4a4a}.q6wp2 .am.ok{color:#f4fbff}
.q6wp2 .st{grid-column:1/3;font:700 calc(var(--u)*.7) ui-monospace,monospace;letter-spacing:.16em;text-align:right;color:#7d90a6;min-height:calc(var(--u)*.9)}.q6wp2 .st.rl{color:#37e6ff}.q6wp2 .st.ok{color:#5dffb0}.q6wp2 .st.lo{color:#ffb43a}.q6wp2 .st.em{color:#ff4a4a}
.q6wp2 .rb{grid-column:1/3;height:3px;background:#ffffff1a;display:none}.q6wp2 .rb i{display:block;height:100%;width:0;background:#37e6ff}.q6wp2.rl .rb{display:block}
.q6keys{grid-column:1/3;font:600 calc(var(--u)*.7) ui-monospace,monospace;color:#5c6e82;text-align:right;letter-spacing:.06em}
.q6ctx{position:absolute;left:50%;bottom:calc(var(--q6dock,22px) + env(safe-area-inset-bottom));transform:translate(-50%,6px);opacity:0;transition:opacity .12s,transform .12s;padding:4px 10px 4px 5px;display:flex;align-items:center;gap:8px;border-color:#ffb43a77;max-width:60vw}
.q6ctx.on{opacity:1;transform:translate(-50%,0)}.q6ctx kbd{font:800 calc(var(--u)*.85) ui-monospace,monospace;background:#ffb43a;color:#12100a;padding:2px 6px;text-shadow:none;min-width:1.2em;text-align:center}
.q6ctx span{font:700 calc(var(--u)*.9) ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.q6toasts{position:absolute;left:50%;top:calc(8px + env(safe-area-inset-top));transform:translateX(-50%);display:flex;flex-direction:column;gap:3px;align-items:center;max-width:36vw}
.q6toast{background:#070b16e6;border:1px solid #ffb43a77;color:#f4fbff;padding:3px 9px;font:700 calc(var(--u)*.9) ui-monospace,monospace;letter-spacing:.06em;animation:q6ti .18s ease-out;text-align:center}@keyframes q6ti{from{opacity:0;transform:translateY(-4px)}}
.q6dmg{position:absolute;border-radius:50%;pointer-events:none;-webkit-mask:radial-gradient(circle,#0000 64%,#000 66%);mask:radial-gradient(circle,#0000 64%,#000 66%);animation:q6dm .55s ease-out forwards}@keyframes q6dm{from{opacity:.95}to{opacity:0}}
.q6vg{position:absolute;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 calc(var(--u)*6) #ff2e9a66;transition:opacity .3s}.q6hud.q6low .q6vg{opacity:1;animation:q6vp 1.3s ease-in-out infinite}@keyframes q6vp{50%{opacity:.45}}
.q6flash{position:absolute;inset:0;background:#b3282d;opacity:0;pointer-events:none;transition:opacity .2s}
.q6ov{position:absolute;inset:0;background:#05060acc;display:flex;align-items:center;justify-content:center;z-index:30;pointer-events:auto}
.q6card{background:#0a1020;border:1px solid #4b3a6e;border-top:3px solid #ff2e9a;padding:20px 26px;min-width:260px;max-width:min(560px,92vw);max-height:92vh;overflow:auto;text-align:center;color:#f2fbff;font:500 15px/1.6 system-ui,"Noto Sans Thai",sans-serif}
.q6card h2{margin:0 0 8px;font:800 20px monospace;letter-spacing:.14em;color:#37e6ff}.q6card .row{font:600 13px monospace;text-align:left;color:#cfe3f5;margin:3px 0}
.q6card button{display:block;width:100%;margin-top:9px;background:#14161d;color:#f2fbff;border:1px solid #37e6ff88;border-radius:4px;padding:11px;font:700 14px system-ui;cursor:pointer}
@media (max-height:420px){.q6tl{width:min(40vw,300px)}.q6obj .s{display:none}}
@media (orientation:portrait){.q6tl{width:min(62vw,330px)}.q6vit{width:min(56vw,190px)}.q6toasts{max-width:80vw;top:calc(120px + env(safe-area-inset-top))}}`);
// ---- 16x8 pixel silhouettes (inline SVG, one rect per run)
const BMP = {
  fists: ['................', '...####.####....', '..##########....', '..##########....', '..##########....', '...########.....', '....######......', '................'],
  pistol: ['................', '..############..', '..############..', '..############..', '..####..##......', '..####..#.......', '..###...........', '................'],
  smg: ['................', '.##.###########.', '########.#####..', '.##.###########.', '....##..#.......', '....##..........', '....##..........', '................'],
  shotgun: ['................', '................', '##.#############', '###########.####', '##.#############', '.##.............', '................', '................'],
  knife: ['................', '.........##.....', '.......####.....', '.....######.....', '...######.......', '.###..#.........', '.##.............', '................'],
  pipe: ['................', '................', '.##############.', '################', '.##############.', '................', '................', '................'],
  bat: ['................', '................', '##.......#######', '################', '##.......#######', '................', '................', '................'],
  axe: ['................', '........####....', '.#.....######...', '.##############.', '.#.....######...', '........####....', '................', '................']
};
const ICON = {}; for (const k in BMP) { let r = ''; BMP[k].forEach((row, y) => { let x = 0; while (x < 16) { if (row[x] === '#') { let n = 1; while (row[x + n] === '#') n++; r += `<rect x="${x}" y="${y}" width="${n}" height="1"/>`; x += n; } else x++; } }); ICON[k] = `<svg viewBox="0 0 16 8" fill="currentColor">${r}</svg>`; }
const NAME2ID = { 'FISTS': 'fists', 'COMBAT KNIFE': 'knife', 'KNIFE': 'knife', 'LEAD PIPE': 'pipe', 'PIPE': 'pipe', 'BASEBALL BAT': 'bat', 'BAT': 'bat', 'FIRE AXE': 'axe', 'AXE': 'axe', 'PISTOL': 'pistol', 'SMG': 'smg', 'SHOTGUN': 'shotgun' };
export class HUD {
  constructor() {
    const touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0; this.touch = touch;
    this.root = el('div', 'q6hud'); const r = this.root; this.last = {}; this.objSet = false;
    this.vg = el('div', 'q6vg', '', r);
    const tl = el('div', 'q6tl', '', r);
    this.obj = el('div', 'q6pnl q6obj', '<div class="id"><i></i><span class="mid">Q6</span><span class="done">✓ UPDATED</span></div><div class="t"></div><div class="s"></div>', tl);
    this.oId = this.obj.querySelector('.mid'); this.oDone = this.obj.querySelector('.done'); this.oT = this.obj.querySelector('.t'); this.oS = this.obj.querySelector('.s');
    const vit = el('div', 'q6pnl q6vit', '', tl); this.vit = vit;
    this.hpRow = el('div', 'q6vr hp', '<b class="lb">HP<span class="q6vest"></span></b><div class="q6bar"><u></u><i></i></div><b class="v">100</b>', vit);
    this.sus = this.alRow = el('div', 'q6vr al', '<b class="lb">ALERT</b><div class="q6bar"><i></i></div><b class="v">CLEAR</b>', vit); this.alRow.style.gridTemplateColumns = 'calc(var(--u)*2.9) 1fr calc(var(--u)*3.6)';
    this.hpRow.style.gridTemplateColumns = 'calc(var(--u)*2.9) 1fr calc(var(--u)*3.6)';
    const tr = el('div', 'q6tr', '', r); const bt = el('div', 'q6btns', '', tr);
    this.notes = el('button', 'q6hb nb', 'NOTES', bt); this.notes.style.display = 'none'; this.pause = el('button', 'q6hb q6pb2', '', bt); this.pause.setAttribute('aria-label', 'Pause');
    this.wp = el('div', 'q6pnl q6wp2', '<div class="ic"></div><div class="nm"></div><div class="am"></div><div class="rb"><i></i></div><div class="st"></div>', tr); this.wIc = this.wp.querySelector('.ic'); this.wNm = this.wp.querySelector('.nm'); this.wAm = this.wp.querySelector('.am'); this.wSt = this.wp.querySelector('.st'); this.wRb = this.wp.querySelector('.rb i');
    if (!touch) el('div', 'q6keys', 'Q SWITCH · R RELOAD', this.wp);
    this.ctx = el('div', 'q6pnl q6ctx', '<kbd>E</kbd><span></span>', r); this.ctxK = this.ctx.querySelector('kbd'); this.ctxT = this.ctx.querySelector('span');
    this.toasts = el('div', 'q6toasts', '', r); this.flash = el('div', 'q6flash', '', r); this.hpMax = 100; this.curWpn = null; this.recT = 0;
    this.weaponState({ id: 'fists', name: 'FISTS' });
  }
  set(k, html, node) { if (this.last[k] === html) return false; this.last[k] = html; node.innerHTML = html; return true; }
  mission(tag) { this.oId.textContent = tag; }
  objective(t, sub = '') {
    const key = t + '|' + sub; if (this.last.o === key) return; const first = !this.objSet || !this.last.o; this.last.o = key; this.objSet = true;
    const apply = () => { this.oT.textContent = t; this.oS.textContent = sub; this.obj.classList.remove('sw'); };
    if (first) { apply(); return; }
    this.obj.classList.add('sw'); this.oDone.classList.add('on'); clearTimeout(this._d1); clearTimeout(this._d2); this._d1 = setTimeout(apply, 180); this._d2 = setTimeout(() => this.oDone.classList.remove('on'), 1700);
  }
  health(v, max = 100) {
    this.hpMax = max; const p = Math.max(0, v / max * 100); const b = this.hpRow.querySelector('.q6bar'); b.firstChild.style.width = p + '%'; b.lastChild.style.width = p + '%'; this.hpRow.querySelector('.v').textContent = Math.max(0, Math.ceil(v));
    const low = v > 0 && v <= max * .5; this.hpRow.classList.toggle('low', low); this.root.classList.toggle('q6low', low);
  }
  vest(n) { const t = n > 0 ? ' ' + '◆'.repeat(n) : ''; if (this.last.vest !== t) { this.last.vest = t; this.hpRow.querySelector('.q6vest').textContent = t; } }
  suspicion(v) { const b = this.alRow.querySelector('.q6bar'); b.firstChild.style.width = Math.round(v * 100) + '%'; const t = v < .05 ? 'CLEAR' : v < .98 ? 'SUSPECT' : 'SPOTTED'; const vv = this.alRow.querySelector('.v'); if (this.last.al !== t) { this.last.al = t; vv.textContent = t; vv.classList.toggle('w', v >= .05); } this.alRow.style.opacity = v > .02 ? 1 : .55; }
  mom(v, tier) {
    if (v === null) return; if (!this.mmRow) this.mmRow = el('div', 'q6vr mm', '<b class="lb">MOM</b><div class="q6bar"><i></i></div><b class="v">x1</b>', this.vit), this.mmRow.style.gridTemplateColumns = 'calc(var(--u)*2.9) 1fr calc(var(--u)*3.6)';
    this.mmRow.querySelector('i').style.width = Math.round(v) + '%'; const t = 'x' + (tier + 1); if (this.last.mt !== t) { this.last.mt = t; this.mmRow.querySelector('.v').textContent = t; }
  }
  // ---- weapon panel. o = { id, name, mag, reserve, melee, reloading }. mag/reserve undefined for melee.
  weaponState(o) {
    const id = ICON[o.id] ? o.id : 'fists'; if (this.curWpn !== id) { if (this.curWpn !== null) { this.wp.classList.remove('sw'); void this.wp.offsetWidth; this.wp.classList.add('sw'); } this.curWpn = id; this.wIc.innerHTML = ICON[id]; }
    this.wNm.textContent = o.name; const gun = o.mag != null; let st = '', cls = '', amCls = 'ok', am = '';
    if (!gun) { am = '<small>' + (id === 'fists' ? 'UNARMED' : 'MELEE') + '</small>'; amCls = ''; }
    else { const tot = o.mag + o.reserve; am = `${o.mag}<small> / ${o.reserve}</small>`; if (tot <= 0) { amCls = 'em'; st = 'EMPTY · THROW'; cls = 'em'; } else if (o.mag === 0) { amCls = 'em'; st = o.reloading ? 'RELOADING' : 'RELOAD'; cls = o.reloading ? 'rl' : 'em'; } else if (o.mag <= Math.ceil(o.maxMag / 3) || o.reserve === 0 && o.mag <= o.maxMag / 2) { amCls = 'lo'; st = 'LOW AMMO'; cls = 'lo'; } if (o.reloading) { st = 'RELOADING'; cls = 'rl'; } }
    if (this.recT > 0 && !o.reloading) { st = 'RELOADED'; cls = 'ok'; }
    this.wp.classList.toggle('rl', !!o.reloading); if (!o.reloading) this.wRb.style.width = '0';
    const k = am + '|' + amCls + '|' + st + '|' + cls; if (this.last.wam !== k) { this.last.wam = k; this.wAm.innerHTML = am; this.wAm.className = 'am ' + amCls; this.wSt.textContent = st; this.wSt.className = 'st ' + cls; }
  }
  reloadProgress(p) { this.wRb.style.width = Math.round(Math.max(0, Math.min(1, p)) * 100) + '%'; }
  reloaded() { this.recT = 1; clearTimeout(this._rt); this._rt = setTimeout(() => { this.recT = 0; this.last.wam = null; this.wSt.textContent = ''; this.wSt.className = 'st'; }, 700); }
  // old API (Mission 01): weapon(name, ammo number or "mag/reserve text")
  weapon(name, ammo) {
    const id = NAME2ID[String(name).split(' · ')[0].toUpperCase()] || 'fists'; const gun = ammo != null;
    if (!gun) return this.weaponState({ id, name: String(name).split(' · ')[0].toUpperCase() });
    const m = String(ammo).match(/(\d+)\s*\/\s*(\d+)/); const mag = m ? +m[1] : +ammo, res = m ? +m[2] : 0; this.weaponState({ id, name: String(name).split(' · ')[0].toUpperCase(), mag, reserve: res, maxMag: Math.max(6, mag), reloading: /RELOAD/.test(String(ammo)) });
  }
  context(verb, label, key) { if (!verb) { if (this.last.cx !== null) { this.last.cx = null; this.ctx.classList.remove('on'); } return; } const k = verb + '|' + label + '|' + key; if (this.last.cx === k) return; this.last.cx = k; this.ctxK.textContent = key; this.ctxT.textContent = `${verb}${label ? ' · ' + label : ''}`; this.ctx.classList.add('on'); }
  promptText(t) { if (!t) return this.context(null); const m = String(t).match(/^(ACT|E)\s*·\s*(.*)$/); this.context(m ? m[2] : t, '', m ? (this.touch ? 'ACT' : m[1]) : '!'); }
  toast(t, ms = 2400) { const d = el('div', 'q6toast', t, this.toasts); while (this.toasts.children.length > 3) this.toasts.firstChild.remove(); setTimeout(() => d.remove(), ms); }
  // angle = direction FROM the player TOWARD the attacker (radians, screen space). cx,cy,r = player's position on screen (CSS px) and ring radius.
  hurt(angle, cx, cy, r) {
    this.flash.style.opacity = .3; setTimeout(() => { this.flash.style.opacity = 0; }, 110);
    if (angle == null || cx == null) return; const d = el('div', 'q6dmg', '', this.root); const deg = angle * 180 / Math.PI + 90, R = Math.max(34, r || 60);
    Object.assign(d.style, { left: cx - R + 'px', top: cy - R + 'px', width: R * 2 + 'px', height: R * 2 + 'px', background: `conic-gradient(from ${deg - 28}deg,#ff2e9aee 0,#ff2e9a00 56deg,#0000 56deg)` }); d.style.background = `conic-gradient(from ${deg - 35}deg,#ff2e9a00 0,#ff2e9aff 35deg,#ff2e9a00 70deg,#0000 70deg)`; setTimeout(() => d.remove(), 600);
  }
  card(title, bodyHtml, buttons) {   // modal; buttons = [{t, f}] ; returns remover
    const ov = el('div', 'q6ov'); const c = el('div', 'q6card', `<h2>${title}</h2><div>${bodyHtml}</div>`, ov);
    buttons.forEach(b => { const x = el('button', '', b.t, c); x.onclick = () => { ov.remove(); b.f && b.f(); }; }); return () => ov.remove();
  }
  destroy() { this.root.remove(); clearTimeout(this._d1); clearTimeout(this._d2); clearTimeout(this._rt); }
}
