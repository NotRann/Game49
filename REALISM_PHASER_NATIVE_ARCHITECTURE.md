# Realism: native simulation architecture

Steps 1 and 2 of 6 (2026-12-22). **Implemented, tested in emulated Chromium. Not production default.**

`realism/play.html` loads `realism/native/index.js`. `realism/sim/legacy_sim.js` is deleted, and nothing generates gameplay code any more: the files in `realism/native/` are the source and are edited directly.

| Module | Owns |
|---|---|
| `state.js` | `MS`, the one shared object with all changing match state (`MS.G` is the running match) |
| `data.js` | static tables, canvases, starting values |
| `events.js` | announcements from rule systems to sound, HUD and painters, delivered at once and in order |
| `DecalPainter`, `ObjectiveHud` | what World, Destruction and Objective used to draw themselves |
| `match.js` | new match, start, the frame loop |
| `PlayerSystem` | actors, equipment, spawning, movement, vision |
| `WeaponSystem` | guns, firing, recoil, reload, casings |
| `ProjectileSystem` | bullets, grenades, mines, gas and fire |
| `CombatSystem` | damage, death, bleeding, medicine |
| `EquipmentSystem` | lethal, tactical, field upgrades, killstreaks, crates |
| `AISystem` | bot decisions, navigation |
| `ObjectiveSystem` | the eight modes, buying, rounds |
| `WorldSystem` | maps, variants, collision queries, night lighting, events |
| `DestructionSystem` | cover damage, rubble, temporary cover |
| `InputSystem` | keyboard, mouse, key bindings, touch state |
| `HudSystem` | HUD, minimap, medical wheel, menus (still DOM and canvas) |
| `SoundSystem` | sound effects |
| `ProgressionSystem` | match result sent to the parent page |

The old 9 KB `update()` is now 19 named steps called in a fixed order from `match.js`. The order is part of the rules.

## Honest limits
- The rules were moved with a scope-aware tool, not rewritten. That is why the two builds stay identical. It is a base for native work, not the finished native engine.
- HUD, menus, sound and keyboard still use the browser page and canvas instead of Phaser.
- `realism.html` keeps its own copy of the rules until cutover. **A gameplay change must be made in both places**; `map_sweep.py` shows any difference.

## Checks
| Check | Result |
|---|---|
| `check_native.mjs`: every name and import resolves | 21 modules, 0 problems |
| `map_sweep.py 30 11 3 all`: 10 maps x 8 modes, every frame against the old engine | 80 / 80 identical |
| `map_sweep.py 30 9 3 vars`: all variants | 41 / 41 identical |
| `mobile_input_test.py` | 54 / 54 |
| `launch_roundtrip.py`: launch, forced end, reward, exit | pass |

Bots play these matches; the human slot gets no input in the sweeps. Not tested: real phones, Safari, Firefox, a real GPU, audio by ear.
