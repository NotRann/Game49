import { MatchScene } from './MatchScene.js';
import { HudScene } from './HudScene.js';
const PHUD = new URLSearchParams(location.search).get('hud') === 'phaser';   // opt-in (compact layout on touch)
if (PHUD) document.body.classList.add('phud');
import { TouchScene } from './TouchScene.js';
import { MenuScene } from './MenuScene.js';
import { NightScene } from './NightScene.js';
const PMENU = new URLSearchParams(location.search).get('menu') === 'phaser';   // opt-in
if (PMENU) document.body.classList.add('pmenu');
const PTOUCH = new URLSearchParams(location.search).get('tc') === 'phaser' && !!(window.RLM_SIM && window.RLM_SIM.touch);   // opt-in
if (PTOUCH) document.body.classList.add('ptouch');
const PAUD = new URLSearchParams(location.search).get('audio') === 'v2';   // opt-in
if (PAUD) import('../audio/AudioSystem.js').then(() => { window.RLM_AUDIO.on = true; });
if (window.__rlmPhaser) throw new Error('Realism Phaser already running');           // never two Phaser instances
const dpr = Math.min(2, window.devicePixelRatio || 1);
const game = new Phaser.Game({
  type: Phaser.AUTO, parent: 'phaser', backgroundColor: '#080a0d', resolution: dpr,
  scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
  render: { antialias: true, powerPreference: 'high-performance' }, input: { mouse: PMENU, touch: PTOUCH || PMENU, keyboard: false, activePointers: 4 },   // input still handled by the legacy DOM layer in this build
  physics: { default: 'arcade' }, fps: { target: 60, smoothStep: false }, scene: [MatchScene, NightScene].concat(PHUD ? [HudScene] : [], PTOUCH ? [TouchScene] : [], PMENU ? [MenuScene] : []),
});
window.__rlmPhaser = game;
