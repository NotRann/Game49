import { PerkInsignia } from '../ui/PerkInsignia.js';
import { SaveAdapter } from '../integration/SaveAdapter.js';
const AMBER = '#ffb43a', INK = '#0b0f13';
/* Perk loadout screen on the real Realism perk table (window.RLM_PERKS / RLM_UNL). 3 slots x 10, same persistence as the legacy screen. */
export class PerkScene extends Phaser.Scene {
  constructor() { super('Perk'); }
  init(data) { this.bridge = data.bridge; }
  preload() { PerkInsignia.preload(this, RLM_PERKS.flat().map((p) => 'rlm:' + p[0])); }
  create() {
    this.picks = SaveAdapter.perks(RLM_PERKS) || RLM_PERKS.map((L) => L[0][0]);
    this.cards = []; this.build(); this.scale.on('resize', () => this.build());
    this.input.keyboard.on('keydown-ESC', () => this.bridge.exit());
  }
  build() {
    this.children.removeAll(true); this.cards.length = 0;
    const W = this.scale.width, H = this.scale.height, port = H > W, pad = Math.max(10, Math.min(W, H) * .02);
    this.add.rectangle(0, 0, W, H, 0x0b0f13).setOrigin(0);
    this.add.text(pad, pad, 'REALISM · PERK CONFIGURATION', { fontFamily: 'ui-monospace,monospace', fontSize: Math.max(11, Math.min(W * .04, H * .028)) + 'px', color: AMBER });
    const top = pad * 2 + Math.max(11, Math.min(W * .04, H * .028)) + 6;
    // portrait: one slot at a time via tabs; landscape: three columns
    if (port) { this.tab = this.tab || 0; this.tabs(W, pad, top); }
    const slots = port ? [this.tab] : [0, 1, 2], cw = (W - pad * (slots.length + 1)) / slots.length;
    const ty = top + (port ? 56 : 14), avail = H - ty - pad, rows = 10, rh = Math.min(64, avail / rows), isz = Math.min(rh - 8, 44);
    slots.forEach((si, ci) => {
      const x0 = pad + ci * (cw + pad);
      const unl = RLM_UNL[si], lab = si ? `SLOT ${si + 1} · UNLOCKS ${Math.floor(unl / 60)}:${String(unl % 60).padStart(2, '0')}` : 'SLOT 1 · READY AT START';
      this.add.text(x0, ty - 2, lab, { fontFamily: 'ui-monospace,monospace', fontSize: Math.max(10, rh * .22) + 'px', color: '#8a96a3' }).setOrigin(0, 1);
      RLM_PERKS[si].forEach((p, i) => {
        const y = ty + 6 + i * rh, sel = this.picks[si] === p[0];
        const bg = this.add.rectangle(x0, y, cw, rh - 6, sel ? 0x2a1f0a : 0x10161c).setOrigin(0).setStrokeStyle(1, sel ? 0xffb43a : 0x28313a).setInteractive({ useHandCursor: true });
        const ic = new PerkInsignia(this, x0 + isz / 2 + 8, y + (rh - 6) / 2, 'rlm:' + p[0], isz, sel ? 'selected' : 'default');
        this.add.text(x0 + isz + 18, y + 4, p[1], { fontFamily: 'system-ui,sans-serif', fontSize: Math.max(11, rh * .27) + 'px', fontStyle: 'bold', color: sel ? AMBER : '#e8edf2' });
        this.add.text(x0 + isz + 18, y + 4 + rh * .3, p[2], { fontFamily: 'system-ui,sans-serif', fontSize: Math.max(9, rh * .2) + 'px', color: '#8a96a3', wordWrap: { width: cw - isz - 30 } });
        bg.on('pointerover', () => ic.hover(true)).on('pointerout', () => ic.hover(false));
        bg.on('pointerup', () => { this.picks[si] = p[0]; SaveAdapter.savePerks(this.picks, RLM_PERKS); this.build(); });
        this.cards.push({ si, key: p[0], bg, ic, sel });
      });
    });
  }
  tabs(W, pad, top) {
    for (let i = 0; i < 3; i++) {
      const w = (W - pad * 4) / 3, x = pad + i * (w + pad), on = this.tab === i;
      const r = this.add.rectangle(x, top, w, 32, on ? 0x2a1f0a : 0x10161c).setOrigin(0).setStrokeStyle(1, on ? 0xffb43a : 0x28313a).setInteractive();
      this.add.text(x + w / 2, top + 16, 'SLOT ' + (i + 1), { fontFamily: 'ui-monospace,monospace', fontSize: '12px', color: on ? AMBER : '#8a96a3' }).setOrigin(.5);
      r.on('pointerup', () => { this.tab = i; this.build(); });
    }
  }
}
