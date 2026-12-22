# Realism: native simulation architecture

Steps 1 to 4 of 6 (2026-12-22). **Implemented, tested in emulated Chromium. Not production default.**

`realism/play.html` loads `realism/native/index.js`. `realism/sim/legacy_sim.js` is deleted, and nothing generates gameplay code any more: the files in `realism/native/` are the source and are edited directly.

| Module | Owns |
|---|---|
| `state.js` | `MS`, the one shared object with all changing match state (`MS.G` is the running match) |
| `data.js` | static tables, starting values |
| `surface.js` | every canvas and drawing context |
| `loop.js` | the frame loop, start, resize |
| `ControlSystem` | input state to movement, aim and trigger |
| `MatchHud`, `NightMask` | result screen, hit marker, screen flash; night light holes |
| `events.js` | announcements from rule systems to sound, HUD and painters, delivered at once and in order |
| `DecalPainter`, `ObjectiveHud` | what World, Destruction and Objective used to draw themselves |
| `match.js` | new match and the ordered update of one frame |
| `PlayerSystem` | actors, equipment, spawning, movement, vision |
| `WeaponSystem` | guns, firing, recoil, reload, casings |
| `ProjectileSystem` | bullets, grenades, mines, gas and fire |
| `CombatSystem` | damage, death, bleeding, medicine |
| `EquipmentSystem` | lethal, tactical, field upgrades, killstreaks, crates |
| `AISystem` | bots, in ordered stages: upkeep, see, choose weapon, scavenge, fight or roam, trigger, steer |
| `NavSystem` | walkable grid, distance fields, next step |
| `ObjectiveSystem` | the eight modes, buying, rounds |
| `WorldSystem` | maps, variants, collision queries, night lighting, events |
| `DestructionSystem` | cover damage, rubble, temporary cover |
| `InputSystem` | commands, held state, key bindings, medical wheel state. No page access |
| `KeyBindingsMenu`, `DomTouch` | key binding screen and its save (`rlm_kb`); old page buttons (`?tc=dom`) |
| `ParentBridge` | the only place that talks to the parent page |
| `HudSystem` | HUD, minimap, medical wheel, menus (still DOM and canvas) |
| `SoundSystem` | sound effects |
| `ProgressionSystem` | who won, place, and the result report |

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
- The rules were moved with a scope-aware tool, not rewritten. That is why the two builds stay identical. It is a base for native work, not the finished native engine.
- HUD, menus and sound still use the browser page and canvas instead of Phaser. So do the key binding screen, the Escape key and the mouse wheel listener.
- `realism.html` keeps its own copy of the rules until cutover. **A gameplay change must be made in both places**; `map_sweep.py` shows any difference.

## Checks
| Check | Result |
|---|---|
| `check_native.mjs`: every name and import resolves | 30 modules, 0 problems |
| `sim_test.mjs`: rules in plain Node (weapons, damage, medicine, every gear item and killstreak, input, bindings, bots, result report, 80 matches, results of 8 modes, restarts) | 101 checks, 0 failed, 1 known weakness |
| `PLAY=1 map_sweep.py 60 11 3 ...`: a scripted player with real key and mouse events uses every gear item, one match per map | 10 / 10 identical |
| `map_sweep.py 30 11 3 all`: 10 maps x 8 modes, every frame against the old engine | 80 / 80 identical |
| `map_sweep.py 30 9 3 vars`: all variants | 41 / 41 identical |
| `mobile_input_test.py` | 54 / 54 |
| `launch_roundtrip.py`: launch, forced end, reward, exit | pass |

The human slot gets no input in the 80 and 41 sweeps; the `PLAY=1` run covers it with a script, not a person. Not tested: real phones, Safari, Firefox, a real GPU, audio by ear.
