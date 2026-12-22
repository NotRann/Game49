# Realism: Phaser migration matrix

First measured at commit ec28d2d (2026-12-22); updated the same day after step 4.

**Status: steps 1 to 5 done. Step 6 is done except real phones, so the old engine is still the default. Current state per area: `REALISM_PHASER_FEATURE_PARITY.md`. The table below is the history of what had to move.**

What step 1 changed: see `REALISM_PHASER_NATIVE_ARCHITECTURE.md`. In the table below, "Legacy" now means *the rules were moved unchanged into the named module of `realism/native/`, and still need the native work in the last column*.

## What the Phaser build was before step 1
Phaser draws the world, the night lighting and the touch controls. Everything that decides the match still runs in `realism/sim/legacy_sim.js`, a generated copy of the old simulation: 203 functions, 128 shared variables (51 reassignable), one closure. `MatchScene` calls `RLM_SIM.step()` once per frame and draws the result. Phaser Arcade physics is configured, but no body or collider is used.

Status words: **Native** = Phaser or a module of its own owns it. **Partial** = a native version exists but is off by default, or covers part. **Legacy** = still in the extracted simulation.

| Area | Today | Where | Main work |
|---|---|---|---|
| World drawing, effects | Native | MatchScene, EffectsSystem | pooling and memory check over restarts |
| Night drawing | Partial | NightScene; `nightPost` (canvas) remains | move the last canvas pass |
| Night rules (light, NVG, visibility) | Legacy | nightInit, lightAt, nvExposure, slHit | WorldSystem |
| Touch | Native | TouchScene, InputSystem commands | real phones |
| Keyboard, mouse | Native | InputScene, InputSystem | mouse wheel and Escape still use page listeners |
| Key bindings | Native rules, page screen | InputSystem, KeyBindingsMenu | screen moves in step 5 |
| Match lifecycle, rounds, rewards payload | Legacy | newGame, endMatch, sdNext | MatchScene + ObjectiveSystem + ProgressionSystem |
| Player movement and state | Legacy | inside `update` (9.4 KB, one function) | PlayerSystem |
| Weapons, reload, swap, recoil | Legacy | fire, startReload, swapTo, bloomOf | WeaponSystem |
| Bullets, grenades | Legacy | inside `update`, detonate, explode | ProjectileSystem |
| Damage, bleeding, fractures, medicine | Legacy | hurt, kill, startUse, autoTreat | CombatSystem |
| Lethal, tactical, field, killstreaks | Legacy | useTac, useField, useStreak | EquipmentSystem |
| AI and navigation | Legacy | ai, aiWeapon, navBuild, navField | AISystem |
| 8 modes | Legacy | modeInit, ptsTick, sdTick, zoneTick, buy* | ObjectiveSystem |
| Destruction, hidden entrances | Legacy rules, shared map data | dmgCover, `realism_maps.js` | DestructionSystem |
| 10 maps, 41 variants | Shared data, both builds | `realism_maps.js`, `opx_data.js` | already independent of scenes |
| HUD | Partial, opt-in `?hud=phaser` | HudScene; DOM/canvas by default | full set, then default |
| Minimap, medical wheel, perk panel, buy menu, key bindings, loadout | Legacy DOM/canvas | mini, wheelBuild, buyUI, kbUI | HUD/Menu scenes |
| Pause, match end | Partial, opt-in `?menu=phaser` | MenuScene | default after parity |
| Audio | Partial, opt-in `?audio=v2` | AudioSystem; `snd` by default | one system, no doubles |

Duplicated today: HUD, touch (old DOM buttons behind `?tc=dom`), pause/end menu, audio. In each case only one runs at a time.

## Facts that differ from the request
- It lists five maps. Ten are live, with 41 variants, so parity has to cover all of them.
- Movement and bullets use the game's own collision maths. Swapping in Arcade bodies would change speed, wall sliding and hit results, which the same request forbids. The native systems will own that maths; Phaser supplies scenes, input, objects, timing, sound and drawing.

## Order of work
Each step must keep seeded matches identical to the old build, frame by frame, before the next starts.

1. **State and modules. DONE.** One `MatchState` object holds the 44 changing values; constants are exported from their modules. The simulation generator is retired.
2. **World, Destruction, Objective. DONE.** These modules have no page, canvas or sound access; they announce through `events.js`. Drawing moved to `DecalPainter.js`, the objective display and buy menu to `ObjectiveHud.js`. Checked again: 80 / 80 and 41 / 41 identical.
3. **Weapon, Projectile, Combat, Equipment, Player. DONE.** No page, canvas or sound access; a match runs in plain Node. Checked again: 80 / 80, 41 / 41, and 10 / 10 with a scripted player.
4. **AI, Input, Progression. DONE.** Phaser owns keyboard, mouse and touch; all of them call one command layer. Checked again: 80 / 80, 41 / 41, and 10 / 10 with the scripted player's keys and mouse going through Phaser.
5. **HUD, menus, audio. DONE.** Phaser scenes and one sound system; `play.html` holds no HUD elements.
6. **Validation. DONE in emulation; blocked on a real phone.** See `REALISM_PHASER_CUTOVER_REPORT.md`.

## Tests available now
| Test | Covers | Last result |
|---|---|---|
| `map_sweep.py 30 11 3 all` | 10 maps x 8 modes, every frame, 30 s | 80 / 80 identical |
| `PLAY=1 map_sweep.py 60 11 3 ...` | scripted player, every gear item, one match per map | 10 / 10 identical |
| `sim_test.mjs` | rules in plain Node | 101 checks, 0 failed, 1 known weakness |
| `map_sweep.py 30 9 3 vars` | 41 variants, 30 s | 41 / 41 identical |
| `mobile_input_test.py` | touch and desktop input, emulated | 54 / 54 |
| `launch_roundtrip.py` | launch, forced end, reward, exit | pass |

Not tested: physical phones, Safari, Firefox, a real GPU, audio by ear, long human matches, low memory.

**Blocked:** acceptance items 11, 16 and 18 (mobile multitouch, performance, real-device proof) need a person with a phone.
