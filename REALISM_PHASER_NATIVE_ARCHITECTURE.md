# Realism: native simulation architecture

Steps 1 to 5 of 6 done, step 6 waits for a real phone (2026-12-22). **Implemented, tested in emulated Chromium. Not production default.**

`realism/play.html` loads `realism/native/index.js`. `realism/sim/legacy_sim.js` is deleted, and nothing generates gameplay code any more: the files in `realism/native/` are the source and are edited directly.

| Module | Owns |
|---|---|
| **Rules (`realism/native/`, no page, canvas, sound or Phaser)** | |
| `state.js`, `data.js`, `events.js` | match state, tables, announcements |
| `match.js`, `loop.js` | new match, the ordered update of one frame, view size |
| `Player`, `Weapon`, `Projectile`, `Combat`, `Equipment`, `AI`, `Nav`, `Objective`, `World`, `Destruction`, `Control`, `Progression` (`...System.js`) | one part of the rules each |
| `InputSystem` | commands, held input, key bindings |
| `UiState` | what the player should see: screens, texts, shop, result. HUD and menus only draw it |
| **Page side of `realism/native/`** | |
| `index.js`, `ParentBridge`, `Storage` | wiring, messages to the parent page, saved settings |
| `surface.js`, `DecalPainter`, `NightMask` | blood, rubble and casing textures; light holes |
| **Phaser (`realism/match/`, `realism/audio/`)** | |
| `boot.js` | the one Phaser game, sharpness, failure page |
| `MatchScene`, `EffectsSystem`, `NightScene` | world, effects, night vision |
| `HudScene`, `MenuScene`, `UIKit` | HUD, all screens, the small toolkit they share |
| `InputScene`, `TouchScene` | devices to `InputSystem` |
| `AudioSystem` | all sound |

The old 9 KB `update()` is now 19 named steps called in a fixed order from `match.js`. The order is part of the rules.

## Rules without a browser (step 3)
Weapon, Projectile, Combat, Equipment, Player, AI, Objective, World, Destruction, Control, Progression and `match.js` have no page, canvas or sound access. They only change state and call `emit`. `node realism/tools/sim_test.mjs` therefore plays whole matches in plain Node: all 80 map and mode pairs for 60 s each, about 18 s in total.

## Balance fix: damage over time (approved 2026-12-22, both builds)
Burn, gas and zone damage was rounded every frame, so at 60 frames per second gas (8), the collapsing-arena zone (14, an optional setting) and the molotov (26) did 0 and thermite (32) did 60. The fractions are now kept in `actor.dot` until they make a whole point. Written and real damage agree, at 20 to 120 frames per second.

## Input path (step 4)
Phaser keyboard and mouse (`match/InputScene.js`) and fingers (`match/TouchScene.js`) call the same `InputSystem`. One-time acts are named commands (`reload`, `lethal`, `swap` ...); held input is state. Touch buttons, keys and page buttons therefore cannot behave differently.

## Known weakness, kept for parity
`navStep`: a bot standing on a grid cell that touches a thin wall (under about 28 px) can choose the cell on the far side and push against the wall for many seconds. Both engines do it. Fixing it makes bots stronger, so it waits for approval.

## Honest limits
- The rules were moved with a scope-aware tool and then split, not redesigned. That is why the two builds stay identical.
- Movement and bullets use the game's own collision maths, not Phaser physics. Phaser physics would change speed and hits.
- Light masks are still drawn on a canvas and shown as a Phaser texture.
- `realism.html` keeps its own copy of the rules until cutover. **A gameplay change must be made in both places.**

## Checks
See `REALISM_PHASER_TEST_REPORT.md`. Not tested: real phones, Safari, Firefox, a real GPU, audio by ear.
