# ARENA FPS: the touch controls (v3.65)
Universe: PCM_REALISM_ARENA. Desktop controls and other modes are not touched.

## What was wrong
| Found | Effect |
|---|---|
| The pickup button (right 108, bottom 252 px) lay in the area where the thumb aims, and acted the moment a finger landed | guns picked up in a fight |
| It could appear under a finger that was just landing | the same |
| Sixteen controls at fixed pixels, the same on every screen | crowded on small phones, tiny on tablets |
| Any second finger on the left took the stick over | sudden stops |
| Pause, a call or another app did not let go of held fingers | stuck fire or walking |
| Letting go of "change guns" counted even when the system took the finger away | guns changed by themselves |
| A tap shorter than one picture was lost (crouch, jump, fire) | missed taps at low frame rates |
| The menu page behind widened 568 px phones to 589 px | right edge cut off |
| No button for fire mode, inspect, light; the Bomb Kite could not climb | features missing on phones |

## Now
* `arsenal/touch_layout.js`: where things stand, as numbers in units of a 390 px high phone, held to screen edges. `arsenal/arena_touch.js`: fingers, drawing, editor. `arsenal/arena.js`: what a control does.
* **Left** stick (floats, or fixed). **Middle** free for looking. **Right** seven fighting controls in an arc round fire. **Lower middle** equipment, and pickup on its own above it. **Dots** fire mode, inspect, light, scoreboard, loadout, map.
* Only there when useful: pickup, magnification, night vision, underbarrel launcher, light. Nothing else moves when they come or go.
* One finger owns one thing from landing to lifting. A held control takes no second finger. A finger that fires, aims or jumps may turn the view as well.
* **Pickup** needs all of these: the finger lands on the button; the button has been there for 0.18 s; the view is not flying; the finger rests. If it slides more than 13 px it becomes an aiming finger. Then the hold time from the settings runs (0.2, 0.35 or 0.6 s). Optional: ask first.

## Editor
Menu or pause › settings › "จัดปุ่ม". Three layouts (standard, four fingers, large). Drag, size, opacity, hide (only what one can play without), spacing, left-handed, fixed stick, grid, "separate them", reset, try it. A layout with overlapping, too small, off-screen or missing important controls, or pickup nearer than 12 px to fire or aim, cannot be saved. Positions chosen in the old version become the third layout; `opt.btn` is left as it was.

Saved in `pcmArena` → `opt.tl`, `opt.pickC`.

## Checked
* `node arsenal/tools/arena_touch_check.mjs`: 1,028 checks, 16 screens × 3 layouts × both hands × 4 sizes.
* `frontend/tests/arena_touch_test.py`: 30 checks with the browser's own multi-touch, nine screens from 568×320 to 1366×1024.

## Not checked, limits
* No real phone, no Safari, no Firefox. Nobody has judged the comfort of the layout with real thumbs.
* The page has no `viewport-fit=cover`, so on phones with a notch the browser keeps the game inside the safe area by itself. Changing that would affect every other mode.
* The firing range keeps its own older buttons.
* No haptics on iPhone: Safari does not offer vibration.
