import { MatchScene } from './MatchScene.js';
if (window.__rlmPhaser) throw new Error('Realism Phaser already running');           // never two Phaser instances
const dpr = Math.min(2, window.devicePixelRatio || 1);
const game = new Phaser.Game({
  type: Phaser.AUTO, parent: 'phaser', backgroundColor: '#080a0d', resolution: dpr,
  scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
  render: { antialias: true, powerPreference: 'high-performance' }, input: { mouse: false, touch: false, keyboard: false },   // input still handled by the legacy DOM layer in this build
  physics: { default: 'arcade' }, fps: { target: 60, smoothStep: false }, scene: [MatchScene],
});
window.__rlmPhaser = game;
