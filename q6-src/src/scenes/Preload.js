import Phaser from 'phaser';
import { MANIFEST } from '../data/manifest.js';
import { audioUrls } from '../core/audio.js';
import { PAL } from '../data/palette.js';
export class Preload extends Phaser.Scene {
  constructor() { super('Preload'); }
  preload() {
    const W = this.scale.width, H = this.scale.height;
    const bar = this.add.rectangle(W / 2 - 60, H / 2, 0, 4, PAL.cyan).setOrigin(0, .5);
    this.add.rectangle(W / 2, H / 2, 122, 6, PAL.navy).setStrokeStyle(1, PAL.purple);
    this.load.on('progress', v => { bar.width = 120 * v; });
    const M = MANIFEST;
    M.images.forEach(a => this.load.image(a.key, a.url));
    M.atlases.forEach(a => this.load.atlas(a.key, a.png, a.json));
    M.spritesheets.forEach(a => this.load.spritesheet(a.key, a.url, { frameWidth: a.frameWidth, frameHeight: a.frameHeight }));
    M.tilemaps.forEach(a => this.load.tilemapTiledJSON(a.key, a.url));
    M.audio.forEach(a => this.load.audio(a.key, audioUrls(a.key)));
  }
  create() {
    // tiny shared textures made in code (1px pixel, scanline overlay)
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0xffffff).fillRect(0, 0, 1, 1); g.generateTexture('px', 1, 1); g.clear();
    g.fillStyle(0x000000, .22).fillRect(0, 0, 2, 1); g.generateTexture('scan', 2, 2); g.destroy();
    this.scene.start('Missions');
  }
}
