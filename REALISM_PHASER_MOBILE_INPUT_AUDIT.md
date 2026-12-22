# Realism Phaser: mobile input audit

Date: 2026-12-22. **Status: fixed in emulated mobile Chromium. Not yet tested on any physical phone.**
Phaser stays opt-in (Settings > Graphics); the old engine is still the default and the rollback.

## Root causes
All were reproduced through the real menu > launcher > iframe path before the fix (movement 0 px, shots 0).

| # | Cause | Effect | Fix |
|---|---|---|---|
| 1 | `play.html` gave the transparent `#cv` canvas `z-index:1`, above the DOM controls | every touch button resolved to `cv`; nothing reached the simulation. Clickable HUD parts on desktop were covered too | `z-index:0`; the canvas takes no pointer events while the Phaser touch layer is on |
| 2 | `TouchScene` was created only with `?tc=phaser`, which the launcher never sent | normal players never had it | always created, awake only when `RLM_SIM.touch` is true |
| 3 | `touch` was read once, at load, from `(pointer:coarse)` | false for good on hybrids and on phones that report a mouse-type pointer | the launcher passes on what the last press was; a first finger turns touch on, real mouse movement turns it off |
| 4 | the parent page's season XP popup (`#bpXP`) sat above the match iframe | swallowed touches over the joystick for a few seconds, **in the old engine too** | hidden, with the chat and music buttons, during a match |
| 5 | nothing released held input on blur, app switch or rotation | stuck movement or fire, stuck keys on desktop | one `inputReset()` in the simulation source, used by both engines |
| 6 | the sonar button sent `pointerdown`; its listener was `click` | sonar never worked by touch | calls the simulation action directly |

## Pipeline
finger > browser touch event > Phaser pointer > `TouchScene` claim (one finger owns one control) > `compose()` > `RLM_SIM.TOUCH` > `update()` / `aimTouch()` in the simulation > player.
`TOUCH.sx/sy/sf` record what the simulation actually consumed, so tests check the last link and not just the button.
Boot order: simulation ready > scenes imported > game created. If it cannot start within 10 s, a screen offers the old engine.

## Release rules
`pointerup`, `pointerupoutside`, `touchcancel`, `gameout`, window blur, page hidden, `pagehide`, rotation, real size change, pause, scene shutdown. Each frame also drops any claim whose pointer is no longer down.

## Layout
Floating joystick on one half; fire, aim-drag area and equipment arcs on the other. Dragging empty space aims without firing; dragging the fire button aims while firing. Targets are at least 48 CSS px. Follows left-handed mode, HUD scale, opacity and safe areas. Ammo and health panels move aside for the buttons. Emoji were replaced with the game's own line icons.

## Files
`realism.html`, `realism/tools/build_runtime.mjs`, generated `realism/play.html` and `realism/sim/legacy_sim.js`, `realism/match/boot.js`, `realism/match/TouchScene.js`, `realism/match/InputDiag.js` (new), `brx.js`, `frontend/pcm_launcher.js`, `realism/tools/mobile_input_test.py` (new).

## Diagnostics (developers)
Open the game with `?rlmdiag=1`. The first line names the broken link: 1 touch not detected, 2 touch layer not running, 3 pointer events not received, 4 input state not updated, 5 simulation not consuming. Never loaded for normal players.

## Automated results (emulated Chromium, software rendering)
| Test | Result |
|---|---|
| `mobile_input_test.py`: 8 directions, aim, three fingers at once, each action, every release rule, 50 overlapping taps, rotation, match end, 8 screen sizes x left/right x 3 scales, hybrid detection, old engine, desktop | 54 / 54 |
| `map_sweep.py 30 11 3 all`: seeded bot matches, old build vs Phaser build, every frame | 80 / 80 identical (10 maps x 8 modes, 30 s each) |
| `launch_roundtrip.py`: launch, forced match end, XP reward, exit, both engines | pass |

These matches use fixed positions and immortal players where a check needs it. No full match was played by touch.

## Physical devices
| Device | Result |
|---|---|
| iPhone, Safari | **not tested** |
| Android, Chrome | **not tested** |

To check: turn on Phaser in Settings > Graphics, open with `?rlmdiag=1`, play one match, and move + aim + fire together; swap apps while holding fire; rotate; take a call.

## Limitations
- Real safe-area insets, iOS edge-swipe gestures, touch latency and frame rate can only be judged on a phone.
- The touch layer feeds the extracted legacy simulation. The native simulation is separate work.
- With left-handed mode in landscape, buttons shrink a little at large HUD scales to stay clear of the minimap.
- `?tc=dom` still brings back the older DOM buttons.
