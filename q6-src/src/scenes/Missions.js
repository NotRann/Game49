// Mission select (campaign menu). Reads campaign data + save. Only missions with a scene can be started; the rest are shown honestly as "IN DEVELOPMENT".
import Phaser from 'phaser';
import { Save } from '../core/save.js';
import { ACTS, MISSIONS, PERSPECTIVES, publicTitle, isUnlocked, implemented } from '../data/campaign.js';
import { PAL, CSS } from '../data/palette.js';
import { el, clearUI, injectCSS } from '../ui/dom.js';
export class Missions extends Phaser.Scene {
  constructor() { super('Missions'); }
  create() {
    const W = this.scale.width, H = this.scale.height, d = Save.d; clearUI(); this.cameras.main.setBackgroundColor('#0a1020');
    for (let i = 0; i < 46; i++) this.add.image(Math.random() * W, Math.random() * H, 'px').setTint(Math.random() < .5 ? PAL.cyan : PAL.magenta).setAlpha(.12 + Math.random() * .2);
    this.add.tileSprite(0, 0, W, H, 'scan').setOrigin(0).setDepth(100);
    this.add.text(W / 2, 22, 'Q6', { fontFamily: 'monospace', fontSize: '26px', color: CSS.magenta }).setOrigin(.5); this.add.text(W / 2, 44, 'THE DEAD FREQUENCY', { fontFamily: 'monospace', fontSize: '9px', color: CSS.cyan }).setOrigin(.5);
    injectCSS('q6ms', `.q6ms{position:absolute;left:50%;top:calc(96px + env(safe-area-inset-top));transform:translateX(-50%);width:min(820px,94vw);bottom:calc(58px + env(safe-area-inset-bottom));overflow:auto;-webkit-overflow-scrolling:touch;font-family:system-ui,sans-serif}
.q6ms h3{margin:14px 0 6px;font:800 12px monospace;letter-spacing:.2em;color:#ffb43a}.q6mc{display:flex;align-items:center;gap:12px;background:#0a1020dd;border:1px solid #4b3a6e;border-left:3px solid #37e6ff;border-radius:3px;padding:9px 12px;margin-bottom:5px;color:#f2fbff}
.q6mc.lock{opacity:.5;border-left-color:#4b3a6e}.q6mc.dev{border-left-color:#ffb43a}.q6mc b{font:800 13px monospace;width:26px;color:#ff2e9a}.q6mc div{flex:1;font:700 14px monospace;letter-spacing:.06em}.q6mc div small{display:block;color:#8fa3b8;font:500 11px monospace;letter-spacing:.1em;margin-top:2px}
.q6mc button{background:#14161d;color:#37e6ff;border:1px solid #37e6ff88;border-radius:4px;padding:8px 14px;font:700 12px monospace;cursor:pointer;letter-spacing:.1em}
.q6top{position:absolute;top:calc(8px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);background:#ffb43a;color:#14161d;font:800 11px monospace;letter-spacing:.2em;padding:3px 10px;border-radius:2px}
.q6foot{position:absolute;left:calc(10px + env(safe-area-inset-left));right:calc(10px + env(safe-area-inset-right));bottom:calc(10px + env(safe-area-inset-bottom));display:flex;justify-content:space-between;gap:8px}
.q6foot button{background:#0a1020cc;color:#37e6ff;border:1px solid #4b3a6e;border-radius:4px;padding:9px 14px;font:600 13px system-ui;cursor:pointer}`);
    el('div', 'q6top', 'BETA');
    const list = el('div', 'q6ms');
    for (const a of ACTS) {
      el('h3', '', `ACT ${a.n === 1 ? 'I' : a.n === 2 ? 'II' : a.n === 3 ? 'III' : 'IV'} — ${a.title}`, list);
      for (const m of MISSIONS.filter(x => x.n >= a.from && x.n <= a.to)) {
        const rec = d.progress.missions[m.id], open = isUnlocked(m, d), impl = implemented(m), cls = !open ? 'lock' : (!impl ? 'dev' : '');
        const status = rec?.done ? `COMPLETED · RANK ${rec.rank} · ${rec.score}` : !open ? 'LOCKED' : impl ? 'AVAILABLE' : 'IN DEVELOPMENT — NOT PLAYABLE YET';
        const row = el('div', 'q6mc ' + cls, `<b>${String(m.n).padStart(2, '0')}</b><div>${publicTitle(m, d)}<small>${open ? PERSPECTIVES[m.persp] : '—'} · ${status}</small></div>`, list);
        if (open && impl) { const b = el('button', '', rec?.done ? 'REPLAY' : 'PLAY', row); b.onclick = () => this.scene.start(m.scene, { stage: 'apt1' }); }
      }
    }
    const foot = el('div', 'q6foot'); const back = el('button', '', '← กลับเกมหลัก', foot); back.onclick = () => { location.href = '../index.html'; };
    const rs = el('button', '', 'RESET Q6 PROGRESS', foot); rs.onclick = () => { if (confirm('Reset all Q6 progress?')) { Save.reset(); this.scene.restart(); } };
    Save.commit();
  }
}
