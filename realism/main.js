import { config } from './config.js';
import { ParentBridge } from './integration/ParentBridge.js';
import { BootScene } from './scenes/BootScene.js';
import { PerkScene } from './scenes/PerkScene.js';
if (window.__rlmPhaser) throw new Error('Realism Phaser already running');          // never two Phaser instances
const bridge = new ParentBridge({ start: (cfg) => { window.__rlmCfg = cfg; }, kit: (k) => { window.__rlmKit = k; } });
const game = new Phaser.Game(Object.assign(config(), { scene: [BootScene, PerkScene] }));
game.bridge = bridge; window.__rlmPhaser = game; bridge.ready();
