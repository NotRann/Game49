import Phaser from 'phaser';
import { Boot } from './scenes/Boot.js';
import { Preload } from './scenes/Preload.js';
import { Missions } from './scenes/Missions.js';
import { Level } from './engine/Level.js';
import { M01 } from './scenes/M01.js';
import { Save } from './core/save.js';

// Internal resolution 480×270, 16px tiles, nearest-neighbour scaling (crisp pixels).
export const RES = { w: 480, h: 270, tile: 16 };
Save.load();
const game = new Phaser.Game({
  type: Phaser.AUTO, parent: 'q6', width: RES.w, height: RES.h, backgroundColor: '#07080c',
  pixelArt: true, antialias: false, roundPixels: true, autoRound: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  physics: { default: 'arcade', arcade: { gravity: { x: 0, y: 0 }, debug: false } },
  input: { activePointers: 3 },        // two thumbs + one spare for twin-stick play
  fps: { target: 60, smoothStep: true },
  scene: [Boot, Preload, Missions, M01, Level]
});
window.Q6 = { game, Save, RES };       // for debugging / tests only
export default game;
