// PHASE 2 foundation screen. This is NOT the apartment menu (Phase 3) — it proves the pipeline end-to-end:
// Vite build → Phaser 4 → save → audio format detection → HTML UI layer → return to the main game.
import Phaser from 'phaser';
import { Save } from '../core/save.js';
import { PAL, CSS } from '../data/palette.js';
import { el, clearUI, injectCSS } from '../ui/dom.js';
export class Hub extends Phaser.Scene {
  constructor() { super('Hub'); }
  create() {
    const W = this.scale.width, H = this.scale.height, d = Save.d;
    this.add.rectangle(0, 0, W, H, PAL.navy).setOrigin(0);
    for (let i = 0; i < 40; i++) this.add.image(Math.random() * W, Math.random() * H, 'px').setTint(Math.random() < .5 ? PAL.cyan : PAL.magenta).setAlpha(.15 + Math.random() * .25).setScale(1 + (Math.random() < .2));
    this.add.tileSprite(0, 0, W, H, 'scan').setOrigin(0).setDepth(100);
    const t = this.add.text(W / 2, H / 2 - 18, 'Q6', { fontFamily: 'monospace', fontSize: '40px', color: CSS.magenta }).setOrigin(.5);
    this.tweens.add({ targets: t, alpha: .55, duration: 90, yoyo: true, repeat: -1, repeatDelay: 1400 });
    this.add.text(W / 2, H / 2 + 14, 'THE DEAD FREQUENCY', { fontFamily: 'monospace', fontSize: '12px', color: CSS.cyan }).setOrigin(.5);
    injectCSS('q6hub', `.q6b{position:absolute;top:calc(8px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);background:#ffb43a;color:#14161d;font:800 11px monospace;letter-spacing:.2em;padding:3px 10px;border-radius:2px}
.q6back{position:absolute;left:calc(10px + env(safe-area-inset-left));bottom:calc(10px + env(safe-area-inset-bottom));background:#0a1020cc;color:#37e6ff;border:1px solid #4b3a6e;border-radius:4px;padding:9px 14px;font:600 14px system-ui}
.q6info{position:absolute;right:calc(10px + env(safe-area-inset-right));bottom:calc(10px + env(safe-area-inset-bottom));font:11px/1.5 monospace;color:#8fa3b8;text-align:right;max-width:55%}`);
    clearUI();
    el('div', 'q6b', 'BETA');
    const back = el('button', 'q6back', '← กลับเกมหลัก'); back.onclick = () => { location.href = '../index.html'; };
    const fmt = (document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"') ? 'ogg' : 'mp3');
    el('div', 'q6info', `Phaser ${Phaser.VERSION} · ${this.sys.game.renderer.type === Phaser.WEBGL ? 'WebGL' : 'Canvas'}<br>audio: ${fmt}<br>save: ${Save.broken ? 'unreadable' : 'v' + d.v} · ${Object.keys(d.progress.missions).length} missions · ${d.tapes.length} tapes<br>Phase 2 · foundation`);
    Save.commit();
    this.scale.on('resize', () => {});
  }
}
