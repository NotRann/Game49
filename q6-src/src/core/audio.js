// Audio helper. Every sound ships as .ogg AND .mp3; Phaser picks the first format the browser can play
// (older iOS Safari can't play Ogg Vorbis). Names map to /audio/<name>.(ogg|mp3).
import { Save } from './save.js';
export const audioUrls = (name) => [`audio/${name}.ogg`, `audio/${name}.mp3`];
export class Sound {
  constructor(scene) { this.scene = scene; this.cur = null; this.curName = null; }
  vol(kind) { const s = Save.d.settings; return (kind === 'music' ? s.music : s.sfx); }
  play(name, cfg = {}) {
    const sc = this.scene; if (!sc.cache.audio.exists(name)) return null;
    return sc.sound.play(name, { volume: this.vol('sfx') * (cfg.volume ?? 1), rate: cfg.rate ?? 1, detune: cfg.detune ?? 0 });
  }
  // positional one-shot: quieter with distance from the player and panned left/right (distance + direction cues)
  at(name, x, y, cfg = {}) {
    const sc = this.scene, P = sc.player; if (!P) return this.play(name, cfg); if (!sc.cache.audio.exists(name)) return null;
    const dx = x - P.x, dy = y - P.y, d = Math.hypot(dx, dy), fall = Math.max(.18, 1 - d / 340);
    return sc.sound.play(name, { volume: this.vol('sfx') * (cfg.volume ?? 1) * fall, rate: cfg.rate ?? 1, detune: cfg.detune ?? 0, pan: Math.max(-.85, Math.min(.85, dx / 190)) });
  }
  music(name, cfg = {}) {
    const sc = this.scene; if (this.curName === name) return;
    if (this.cur) { const old = this.cur; sc.tweens.add({ targets: old, volume: 0, duration: cfg.fade ?? 600, onComplete: () => { old.stop(); old.destroy(); } }); }
    this.cur = null; this.curName = name;
    if (!name || !sc.cache.audio.exists(name)) return;
    this.cur = sc.sound.add(name, { loop: cfg.loop ?? true, volume: 0 }); this.cur.play();
    sc.tweens.add({ targets: this.cur, volume: this.vol('music') * (cfg.volume ?? 1), duration: cfg.fade ?? 600 });
  }
  // iOS requires a user gesture before audio; Phaser handles this, scenes just call unlock-safe play().
}
