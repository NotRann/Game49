// Q6 / Part I+II main menu. The menu REMEMBERS the player: three persistent presentations derived from real completion data
// (see core/progress.js). Only missions with a scene can be started; Part II has no playable content yet and is never presented as playable.
import Phaser from 'phaser';
import { Save } from '../core/save.js';
import { Sound } from '../core/audio.js';
import { menuState, menuRank, part1Complete } from '../core/progress.js';
import { ACTS, MISSIONS, ENDINGS, PERSPECTIVES, PART2_AVAILABLE, publicTitle, isUnlocked, implemented } from '../data/campaign.js';
import { PAL, CSS } from '../data/palette.js';
import { el, clearUI, injectCSS } from '../ui/dom.js';
import { Board } from '../ui/board.js';
import { BOARD, FORM, FORM_LABEL, BRIEF, NOBRIEF, EVIDENCE, CONNECTIONS, KIND_LABEL } from '../data/board.js';
import { Flags } from '../core/flags.js';
import { loadMission } from '../missions/index.js';
const CSSTXT = `
.q6ms{position:absolute;left:50%;top:calc(var(--k) * 64 + env(safe-area-inset-top));transform:translateX(-50%);width:min(820px,94vw);bottom:calc(58px + env(safe-area-inset-bottom));overflow:auto;-webkit-overflow-scrolling:touch;font-family:system-ui,sans-serif}
.q6ms h3{margin:14px 0 6px;font:800 12px monospace;letter-spacing:.2em;color:#ffb43a}
.q6mc{display:flex;align-items:center;gap:12px;background:#0a1020dd;border:1px solid #4b3a6e;border-left:3px solid #37e6ff;border-radius:3px;padding:9px 12px;margin-bottom:5px;color:#f2fbff}
.q6mc.lock{opacity:.5;border-left-color:#4b3a6e}.q6mc.dev{border-left-color:#ffb43a}.q6mc b{font:800 13px monospace;width:26px;color:#ff2e9a}
.q6mc div{flex:1;font:700 14px monospace;letter-spacing:.06em}.q6mc div small{display:block;color:#8fa3b8;font:500 11px monospace;letter-spacing:.1em;margin-top:2px}
.q6mc button{background:#14161d;color:#37e6ff;border:1px solid #37e6ff88;border-radius:4px;padding:8px 14px;font:700 12px monospace;cursor:pointer;letter-spacing:.1em}
.q6top{position:absolute;top:calc(8px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);background:#ffb43a;color:#14161d;font:800 11px monospace;letter-spacing:.2em;padding:3px 10px;border-radius:2px}
.q6foot{position:absolute;left:calc(10px + env(safe-area-inset-left));right:calc(10px + env(safe-area-inset-right));bottom:calc(10px + env(safe-area-inset-bottom));display:flex;justify-content:space-between;gap:8px}
.q6foot button{background:#0a1020cc;color:#37e6ff;border:1px solid #4b3a6e;border-radius:4px;padding:9px 14px;font:600 13px system-ui;cursor:pointer}
/* Part II file card — an entry in the fictional archive terminal, not a store banner */
.q6p2{border:1px dashed #8a7a4a;background:#0c0f14ee;border-radius:2px;padding:12px 14px;margin:2px 0 8px;color:#d8cfa8;font-family:monospace;position:relative}
.q6p2 .k{font-size:10px;letter-spacing:.24em;color:#8a7a4a}.q6p2 .t{font:800 18px monospace;letter-spacing:.16em;margin:3px 0;color:#efe6c0}
.q6p2 .s{font:700 12px monospace;letter-spacing:.22em;color:#ffb43a}.q6p2 .x{font:500 12px monospace;color:#9a9378;margin-top:6px;letter-spacing:.06em}
.q6p2 button{position:absolute;right:12px;top:12px;background:transparent;color:#d8cfa8;border:1px solid #8a7a4a;padding:6px 10px;font:700 11px monospace;letter-spacing:.14em;cursor:pointer}
.q6p2.rx{border-style:solid;border-color:#cdbf86}.q6p2.rx .s{color:#e8dcae;animation:q6bl 2.4s steps(2) infinite}@keyframes q6bl{50%{opacity:.45}}
/* state 1: the morning after */
.s1 .q6ms h3{color:#c9bd8a}.s1 .q6mc{background:#14130fdd;border-color:#3c382a;border-left-color:#b9ad7c;color:#e8e2cc}.s1 .q6mc b{color:#9d9576}.s1 .q6mc button{color:#d8cfa8;border-color:#8a7a4a88;background:#1a1812}
.s1 .q6top{background:#cdbf86}.s1 .q6foot button{color:#d8cfa8;border-color:#3c382a;background:#14130fcc}
.q6miss{font:500 12px monospace;color:#6b6652;letter-spacing:.08em;margin:5px 2px;text-shadow:none}.q6miss i{display:inline-block;background:#050505;color:#050505;padding:0 4px;margin:0 3px;font-style:normal;border:1px solid #2a281f}
/* state 2: final menu — quiet, nearly empty */
.s1 .q6ms{top:calc(var(--k) * 84 + env(safe-area-inset-top))}.s2 .q6ms{top:calc(var(--k) * 70 + env(safe-area-inset-top))}.s2 .q6mc div small{color:#444}.s2 .q6mc{background:transparent;border:0;border-bottom:1px solid #1d1d1d;border-left:0;color:#5a5a5a;border-radius:0}.s2 .q6mc b{color:#3a3a3a}.s2 .q6mc button{color:#6a6a6a;border-color:#2a2a2a;background:transparent}
.s2 .q6foot button{color:#555;border-color:#222;background:transparent}.s2 h3{color:#3a3a3a!important}
.q6dead{color:#3a3a3a;font:500 13px monospace;letter-spacing:.3em;padding:10px 2px}.q6cur{display:inline-block;width:9px;height:15px;background:#5a5a5a;vertical-align:-2px;animation:q6bl 1.3s steps(2) infinite}
.q6trans{position:absolute;inset:0;background:#000;z-index:60;display:flex;align-items:center;justify-content:center;pointer-events:auto;transition:opacity 1.6s}.q6trans pre{font:600 14px/2 monospace;letter-spacing:.2em;color:#c9bd8a;margin:0}

.q6dos{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(var(--k) * 60 + 8px);bottom:calc(60px + env(safe-area-inset-bottom));width:min(360px,92vw);overflow:auto;background:#10100cf2;border:1px solid #8a7a4a;border-top:4px solid #a1241f;color:#e8e2cc;padding:14px 16px;z-index:50;pointer-events:auto;font:500 14px/1.5 system-ui,sans-serif;box-shadow:-8px 0 24px #000a}
.q6dos h2{margin:10px 0 4px;font:800 19px monospace;letter-spacing:.08em;color:#efe6c0}.q6dos .k{font:700 10px monospace;letter-spacing:.2em;color:#9d9576;margin-top:10px}.q6dos p{margin:2px 0}.q6dos .dim{color:#8a8571}.q6dos ul{margin:2px 0;padding-left:18px}.q6dos a{color:#37e6ff;cursor:pointer;text-decoration:underline}.q6dos em{color:#9d9576;font-size:11px}
.q6dos .bk{background:transparent;color:#cdbf86;border:1px solid #8a7a4a;padding:8px 12px;font:700 12px monospace;cursor:pointer;letter-spacing:.1em}.q6dos .go{display:block;width:100%;margin-top:14px;background:#a1241f;color:#fff;border:0;padding:13px;font:800 14px monospace;letter-spacing:.14em;cursor:pointer}
@media (max-height:520px) and (orientation:landscape){.q6dos{width:min(300px,42vw);padding:8px 12px;font-size:12px;top:6px;bottom:6px}.q6dos h2{font-size:15px;margin:6px 0 2px}.q6dos .go{padding:10px;margin-top:8px}}
.q6dos .go{position:sticky;bottom:-8px}
@media (max-width:700px){.q6dos{top:auto;right:6px;left:6px;width:auto;bottom:calc(52px + env(safe-area-inset-bottom));max-height:58vh}}
`;
export class Missions extends Phaser.Scene {
  constructor() { super('Missions'); }
  init(data) { this.view = data?.view || 'home'; }
  create() {
    const W = this.scale.width, H = this.scale.height, d = Save.d, rank = menuRank(d), state = menuState(d);
    clearUI(); injectCSS('q6ms', CSSTXT); this.snd = new Sound(this); this.rank = rank;
    this.cameras.main.setBackgroundColor(['#0a1020', '#15140f', '#030303'][rank]);
    this.backdrop(W, H, rank);
    this.snd.music(['menu_q6', 'menu_morning', 'menu_final'][rank], { volume: [.32, .3, .2][rank] });
    const root = el('div', 's' + rank); this.rank = rank; root.style.cssText = 'position:absolute;inset:0;pointer-events:none;--k:min(calc(100vw / 480),calc(100vh / 270))'; this.root = root;
    const P = (tag, cls, html, par) => { const e = el(tag, cls, html, par || root); return e; };
    if (rank === 0) P('div', 'q6top', 'BETA'); if (rank === 1) P('div', 'q6top', 'PART II');
    this.stage = P('div', ''); this.stage.style.cssText = 'position:absolute;inset:0;pointer-events:none';
    if (rank === 0 || this.view === 'archive') this.partOneBoard(d, rank); else this.homeBoard(d, rank);
    this._esc = (e) => { if (e.code === 'Escape') this.closePanel(); }; window.addEventListener('keydown', this._esc); this.events.once('shutdown', () => window.removeEventListener('keydown', this._esc));
    const foot = P('div', 'q6foot'); foot.style.pointerEvents = 'auto';
    const back = el('button', '', '← กลับเกมหลัก', foot); back.onclick = () => { location.href = '../index.html'; };
    if (rank > 0 && this.view === 'archive') { const b = el('button', '', '‹ BACK', foot); b.onclick = () => this.scene.restart({ view: 'home' }); }
    const rs = el('button', '', 'RESET Q6 PROGRESS', foot); rs.onclick = () => { if (confirm('Reset all Q6 progress?')) { Save.reset(); this.scene.restart({ view: 'home' }); } };
    // title block (drawn on canvas so it can degrade)
    this.titleBlock(W, rank);
    Save.commit();
    if (rank > d.menuSeen) this.transition(rank);
  }
  backdrop(W, H, rank) {
    if (rank === 0) {
      for (let i = 0; i < 46; i++) this.add.image(Math.random() * W, Math.random() * H, 'px').setTint(Math.random() < .5 ? PAL.cyan : PAL.magenta).setAlpha(.12 + Math.random() * .2);
      this.add.tileSprite(0, 0, W, H, 'scan').setOrigin(0).setDepth(100);
    } else if (rank === 1) {
      // pale dawn band behind a dim terminal wall, dust, one failing scan bar
      this.add.rectangle(0, 0, W, H * .42, 0x2a2820).setOrigin(0); this.add.rectangle(0, H * .42, W, H * .58, 0x14130f).setOrigin(0);
      for (let i = 0; i < 14; i++) this.add.rectangle(Math.random() * W, 60 + Math.random() * 180, 22 + Math.random() * 60, 1 + (Math.random() < .3), 0x050505, .6).setOrigin(0);   // missing record strips
      for (let i = 0; i < 26; i++) { const p = this.add.image(Math.random() * W, Math.random() * H, 'px').setTint(0xcdbf86).setAlpha(.1 + Math.random() * .15); this.tweens.add({ targets: p, y: p.y + 30, alpha: 0, duration: 5000 + Math.random() * 5000, repeat: -1, delay: Math.random() * 4000 }); }
      this.bar = this.add.rectangle(0, 0, W, 8, 0xcdbf86, .06).setOrigin(0); this.tweens.add({ targets: this.bar, y: H, duration: 7000, repeat: -1 });
      this.add.text(W - 8, H - 8, 'Q6', { fontFamily: 'monospace', fontSize: '60px', color: '#3a372a' }).setOrigin(1, 1).setAlpha(.5);   // trace of the original menu
      this.add.tileSprite(0, 0, W, H, 'scan').setOrigin(0).setDepth(100).setAlpha(.7);
      this.time.addEvent({ delay: 3500, loop: true, callback: () => { this.cameras.main.flash(70, 60, 58, 40); } });
    } else {
      // almost nothing: a very dim horizontal seam and rare flicker
      this.add.rectangle(0, H * .5, W, 1, 0x1a1a1a).setOrigin(0);
      this.flick = this.add.rectangle(0, 0, W, H, 0x111111, 0).setOrigin(0); this.time.addEvent({ delay: 6500, loop: true, callback: () => { this.flick.setAlpha(.12); this.time.delayedCall(90, () => this.flick.setAlpha(0)); } });
    }
  }
  titleBlock(W, rank) {
    if (rank === 0) { const t = this.add.text(W / 2, 26, 'Q6', { fontFamily: 'monospace', fontSize: '26px', color: CSS.magenta }).setOrigin(.5); this.tweens.add({ targets: t, alpha: .55, duration: 90, yoyo: true, repeat: -1, repeatDelay: 1500 }); this.add.text(W / 2, 48, 'THE DEAD FREQUENCY', { fontFamily: 'monospace', fontSize: '10px', color: CSS.cyan }).setOrigin(.5); }
    else if (rank === 1) { this.add.text(W / 2, 22, 'PART II', { fontFamily: 'monospace', fontSize: '9px', color: '#9d9576' }).setOrigin(.5); const t = this.add.text(W / 2, 44, 'THE MORNING AFTER', { fontFamily: 'monospace', fontSize: '18px', color: '#e8e2cc' }).setOrigin(.5); this.tweens.add({ targets: t, alpha: .8, duration: 70, yoyo: true, repeat: -1, repeatDelay: 2600 }); this.add.text(W / 2, 64, 'PART I · THE DEAD FREQUENCY · ARCHIVED', { fontFamily: 'monospace', fontSize: '7px', color: '#6b6652' }).setOrigin(.5); }
    else { /* final: no title. A cursor only (drawn in DOM). */ }
  }
  // ---------------------------------------------------------------- board helpers
  boxFor(rank) { const top = ['calc(var(--k) * 60 + 4px)', 'calc(var(--k) * 78 + 4px)', 'calc(var(--k) * 66 + 4px)'][rank]; return { left: 'calc(10px + env(safe-area-inset-left))', right: 'calc(10px + env(safe-area-inset-right))', top, bottom: 'calc(56px + env(safe-area-inset-bottom))' }; }
  startMission(m) { if (m.scene === 'M01') { this.scene.start('M01', { stage: 'apt1' }); return; } loadMission(m.id).then(mod => this.scene.start('Level', { mod })).catch(e => { console.error('[Q6] mission load failed', e); alert('Mission failed to load'); }); }
  statusOf(m, d) { const rec = d.progress.missions[m.id]; return rec?.done ? `COMPLETED · RANK ${rec.rank} · ${rec.score}` : !isUnlocked(m, d) ? 'LOCKED' : implemented(m) ? 'AVAILABLE' : 'NOT PLAYABLE YET'; }
  doc(title, body) { const ov = el('div', 'q6ov'); const c = el('div', 'q6card', `<h2>${title}</h2><div>${body}</div>`, ov); const x = el('button', '', 'CLOSE', c); x.onclick = () => ov.remove(); }
  // ---------------------------------------------------------------- Part I investigation board (primary in state 0, "archive" in states 1-2)
  partOneBoard(d, rank) {
    const B = BOARD, board = this.board = new Board(this.stage, { w: B.w, h: B.h, theme: rank, box: this.boxFor(rank) }); const done = (id) => !!d.progress.missions[id]?.done;
    ACTS.forEach((a, ci) => {
      board.plain('q6act', `ACT ${['I', 'II', 'III', 'IV'][a.n - 1]} — ${a.title}`, B.cols[ci], 48);
      MISSIONS.filter(x => x.n >= a.from && x.n <= a.to).forEach((m, i) => {
        const x = B.cols[ci], y = B.y0 + i * B.step, rot = (((m.n * 37) % 9) - 4) * .55, open = isUnlocked(m, d), rec = d.progress.missions[m.id], form = FORM[m.id], num = String(m.n).padStart(2, '0');
        let html, cls, label;
        if (!open) { cls = 'locked'; html = `<span class="no">${num}</span><div class="ti">CLASSIFIED</div><span class="red"></span><span class="red s"></span><div class="fm">FILE LOCKED</div>`; label = `Mission ${num}, locked`; }
        else { cls = form; const t = publicTitle(m, d); html = `<span class="no">${num}</span><div class="ti">${t}</div><div class="pe">${PERSPECTIVES[m.persp]}</div><div class="fm">${FORM_LABEL[form]}</div>` + (rec?.done ? `<span class="stamp">COMPLETED<br>RANK ${rec.rank}</span>` : implemented(m) ? '<span class="st2">AVAILABLE</span><span class="ring"></span>' : '<span class="st2 n">NOT PLAYABLE YET</span>'); label = `Mission ${num}, ${t}, ${this.statusOf(m, d)}`; }
        board.add({ id: m.id, x, y, w: B.card.w, h: B.card.h, rot, cls, html, label, on: () => this.missionPanel(m, d) });
      });
    });
    // evidence found in play (from save flags) pinned beside its mission
    const slot = {}; for (const ev of EVIDENCE) { if (!Flags.get(ev.flag)) continue; const m = board.pos[ev.mission]; if (!m) continue; const i = slot[ev.mission] = (slot[ev.mission] ?? -1) + 1; const x = m.x - B.card.w / 2 + 225 + (i % 2) * 100, y = (m.y - 8) + Math.floor(i / 2) * 82 + 4;
      board.add({ id: 'e_' + ev.id, x, y, w: 90, h: 66, rot: ((i * 53) % 7 - 3) * 1.4, cls: 'ev ' + ev.form, html: `<div class="ti">${ev.title}</div>`, label: `Evidence: ${ev.title}`, z: 7, on: () => this.doc(ev.title, ev.body) });
      board.string({ a: ev.mission, b: 'e_' + ev.id, kind: 'confirmed', tag: '', label: '' }, () => this.doc(ev.title, ev.body)); }
    // mission-to-mission strings: drawn only when BOTH missions are completed in the save
    this.visible = CONNECTIONS.filter(c => done(c.a) && done(c.b));
    for (const c of this.visible) board.string({ ...c, label: `${KIND_LABEL[c.kind]} connection: ${c.tag}` }, () => this.connPanel(c, d));
    if (rank === 0) this.part2Pin(board, d);
    else { const e = ENDINGS.find(x => x.id === d.ending); board.plain('q6act', `PART I — ARCHIVED${e ? ` · ENDING ON RECORD: ${e.name}` : ''}`, B.cols[2], 8); }
    if (rank === 0) { const first = MISSIONS.find(m => isUnlocked(m, d) && !d.progress.missions[m.id]?.done && implemented(m)) || MISSIONS[0]; setTimeout(() => board.focus(first.id), 60); }
  }
  part2Pin(board, d, big = false) {
    board.add({ id: 'part2', x: BOARD.cols[3], y: BOARD.y0 + 3 * BOARD.step, w: 210, h: 150, rot: -1.6, cls: 'pending', label: 'Part II, The Morning After, signal pending',
      html: '<div class="pe">PART II</div><div class="ti">THE MORNING AFTER</div><div class="fm" style="color:#ffb43a;opacity:1;font-size:11px">SIGNAL PENDING</div><div class="fm" style="margin-top:8px">“NO FURTHER TRANSMISSION HAS BEEN RECEIVED.”</div>', on: () => this.part2Panel(false) });
  }
  // ---------------------------------------------------------------- Part II board (state 1) and final board (state 2)
  homeBoard(d, rank) {
    const board = this.board = new Board(this.stage, { w: 1100, h: 640, theme: rank, box: this.boxFor(rank) });
    if (rank === 1) {
      board.add({ id: 'p2', x: 380, y: 120, w: 330, h: 230, rot: -1, cls: 'pending', label: 'Part II, The Morning After, transmission received', html: '<div class="pe">PART II</div><div class="ti" style="font-size:24px;margin-top:14px">THE MORNING AFTER</div><div class="fm" style="color:#ffb43a;opacity:1;font-size:13px;margin-top:14px">TRANSMISSION RECEIVED</div>', on: () => this.part2Panel(true) });
      board.add({ id: 'arch', x: 90, y: 230, w: 230, h: 170, rot: 4, cls: 'folder', label: 'Part I, The Dead Frequency, archived', html: '<span class="no">I</span><div class="ti">THE DEAD FREQUENCY</div><div class="pe">PART I · ARCHIVED</div><span class="stamp">ARCHIVED</span>', on: () => this.scene.restart({ view: 'archive' }) });
      for (const [x, y, w] of [[760, 160, 150], [800, 260, 110], [740, 400, 190], [180, 470, 140], [520, 440, 120]]) board.plain('q6miss', `RECORD <i>${'█'.repeat(4)}</i> NOT FOUND`, x, y).style.cssText += 'position:absolute;color:#cfc7a6;background:#00000055;padding:3px 7px;white-space:nowrap';
    } else {
      board.add({ id: 'arch', x: 470, y: 250, w: 230, h: 170, rot: 13, cls: 'folder', label: 'Archive: Part I, completed missions', html: '<span class="no">—</span><div class="ti">ARCHIVE</div><div class="pe">NO ACTIVE TRANSMISSION</div>', on: () => this.scene.restart({ view: 'archive' }) });
      for (const [x, y] of [[200, 120], [820, 140], [300, 420], [760, 430]]) { const h = board.plain('', '', x, y); h.style.cssText += 'position:absolute;width:14px;height:14px;border-radius:50%;background:#050505;box-shadow:inset 0 2px 3px #000'; }
    }
  }
  // ---------------------------------------------------------------- dossier / note panels
  panel(html, buttons = []) {
    this.closePanel(); const p = this.pn = el('div', 'q6dos', `<button class="bk">◀ BACK TO BOARD</button>${html}`, this.root); p.querySelector('.bk').onclick = () => this.closePanel();
    buttons.forEach(b => { const x = el('button', 'go', b.t, p); x.onclick = b.f; }); p.querySelector('.bk').focus?.();
  }
  closePanel() { this.pn?.remove(); this.pn = null; }
  missionPanel(m, d) {
    const open = isUnlocked(m, d), rec = d.progress.missions[m.id], num = String(m.n).padStart(2, '0');
    if (!open) { this.panel(`<h2>FILE ${num}</h2><div class="k">STATUS</div><p>LOCKED</p><p class="dim">This file is classified. Nothing on record can be read yet.</p>`); return; }
    const ev = EVIDENCE.filter(e => e.mission === m.id && Flags.get(e.flag)), cons = (this.visible || []).filter(c => c.a === m.id || c.b === m.id);
    const nm = (id) => { const o = MISSIONS.find(x => x.id === id); return `${String(o.n).padStart(2, '0')} ${publicTitle(o, d)}`; };
    const html = `<h2>${publicTitle(m, d)}</h2><div class="k">MISSION ${num} · ${PERSPECTIVES[m.persp]}</div><div class="k">STATUS</div><p>${this.statusOf(m, d)}</p><div class="k">BRIEFING</div><p>${BRIEF[m.id] || NOBRIEF}</p>`
      + `<div class="k">EVIDENCE ON FILE</div>${ev.length ? '<ul>' + ev.map(e => `<li><a data-e="${e.id}">${e.title}</a></li>`).join('') + '</ul>' : '<p class="dim">None recovered.</p>'}`
      + `<div class="k">KNOWN CONNECTIONS</div>${cons.length ? '<ul>' + cons.map(c => `<li><a data-c="${c.id}">${c.tag} · ${nm(c.a === m.id ? c.b : c.a)} <em>${c.kind}</em></a></li>`).join('') + '</ul>' : '<p class="dim">None established.</p>'}`;
    this.panel(html, implemented(m) ? [{ t: rec?.done ? 'REPLAY MISSION' : 'START MISSION', f: () => this.startMission(m) }] : []);
    this.pn.querySelectorAll('[data-e]').forEach(a => a.onclick = () => { const e = EVIDENCE.find(x => x.id === a.dataset.e); this.doc(e.title, e.body); });
    this.pn.querySelectorAll('[data-c]').forEach(a => a.onclick = () => this.connPanel(CONNECTIONS.find(x => x.id === a.dataset.c), d));
  }
  connPanel(c, d) {
    const nm = (id) => { const o = MISSIONS.find(x => x.id === id); return `${String(o.n).padStart(2, '0')} ${publicTitle(o, d)}`; };
    this.panel(`<h2>CONNECTION</h2><div class="k">${KIND_LABEL[c.kind]}</div><p><b>${c.tag}</b></p><p>${c.basis}</p><div class="k">LINKS</div><ul><li><a data-m="${c.a}">${nm(c.a)}</a></li><li><a data-m="${c.b}">${nm(c.b)}</a></li></ul>${c.kind === 'confirmed' ? '' : '<p class="dim">This link is not an established fact.</p>'}`);
    this.pn.querySelectorAll('[data-m]').forEach(a => a.onclick = () => this.missionPanel(MISSIONS.find(x => x.id === a.dataset.m), d));
  }
  part2Panel(received) {
    this.panel(`<h2>PART II · THE MORNING AFTER</h2><div class="k">STATUS</div><p>${received ? 'TRANSMISSION RECEIVED' : 'SIGNAL PENDING'}</p>` + (received ? `<p>${PART2_AVAILABLE ? 'Transmission received.' : 'PLAYBACK IS NOT AVAILABLE IN THIS BUILD.'}</p>` : '<p>FILE STATUS: AWAITING TRANSMISSION<br>AUTHORIZATION: NONE ON RECORD<br>CONTENT: UNAVAILABLE</p>'));
  }
  // ---------------------------------------------------------------- one-time transition when a new state is reached
  transition(rank) {
    const ov = el('div', 'q6trans'); const pre = el('pre', '', '', ov); const lines = rank === 1 ? ['PART I — ARCHIVED', '', '', 'TRANSMISSION RECEIVED'] : ['', '—']; let i = 0, acc = '';
    this.snd.music(null); this.sound.stopAll();
    const next = () => { if (i >= lines.length) { setTimeout(() => { ov.style.opacity = 0; this.snd.curName = null; this.snd.music(['menu_q6', 'menu_morning', 'menu_final'][rank], { volume: [.32, .3, .2][rank] }); setTimeout(() => ov.remove(), 1700); }, rank === 1 ? 1400 : 2600); const d = Save.d; d.menuSeen = rank; Save.commit(); return; } acc += lines[i++] + '\n'; pre.textContent = acc; setTimeout(next, 1100); };
    setTimeout(next, 600);
  }
}
