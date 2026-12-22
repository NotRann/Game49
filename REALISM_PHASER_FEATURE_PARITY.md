# Realism: Phaser feature parity (2026-12-22)

Old = `realism.html`. New = `realism/play.html`. "Compared" = both engines gave the same state on every frame from the same seed. "Tested" = checked in the new build only. All in emulated Chromium.

| Feature | New build | Evidence |
|---|---|---|
| 8 modes | Implemented | Compared 80 / 80 (10 maps x 8 modes); each mode reaches one result (Node) |
| 10 maps, 41 variants | Implemented | Compared 41 / 41; 82 layouts geometry-checked |
| Weapons, recoil, reload, swap, fire modes | Implemented | Compared with a scripted player 10 / 10; Node tests |
| Lethal, tactical, field upgrades, 17 killstreaks | Implemented | Same |
| Damage, bleeding, fracture, pain, medicine | Implemented | Same |
| Bots, navigation | Implemented | Compared; same weakness at thin walls as the old engine |
| Destruction, 20 hidden entrances | Implemented | Bots use every entrance after it is opened, never before: 20 / 20 |
| Night, lamps, power, searchlights, NVG | Implemented | Compared (state); picture not judged by a person |
| HUD | Implemented as Phaser scene | Tested. Layout is new, not a copy of the old page |
| Perks, options, pause, key bindings, result, shop | Implemented as Phaser scene | Tested with real clicks, taps and keys |
| Minimap, medical wheel, crosshair, hit marker, red edge, white-out | Implemented | Tested |
| Sound | Implemented, one system | Tested that it starts and plays. **Not judged by ear** |
| Loadout change, rewards, exit, saves | Implemented | Launcher round trip; same save keys |

## Differences on purpose
- Opening the perk screen lets go of held keys. The old engine starts the next match with them still down.
- Escape does one step back everywhere.
- A random perk choice is saved, like a chosen one.
- Sound no longer uses the random numbers of the match. The comparison ignores the old engine's sound draws.
- Emoji in the old HUD are replaced by the game's line icons.

## Lost
- The old HUD was page text. The new one is drawn, so screen readers and browser text zoom cannot reach it. HUD size can be changed in the pause menu. **Deferred.**
