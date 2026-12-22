# Realism — Phaser-native touch controls and mobile HUD

Status: **Implemented, partially tested (emulated touch only). Opt-in; production launcher unchanged (legacy `realism.html?v=26`).**

## What it is
`realism/match/TouchScene.js` — a Phaser scene that draws the controls and drives the *same* input state the legacy DOM buttons drive
(`RLM_SIM.TOUCH {mx,my,ax,ay,fire,on,drag,zoom}`) and calls the same sim actions (`startReload, swapTo, useLethal, useTac, useField, useStreak, wheelOpen/Close`, `wantPick`). No gameplay values were changed.
Enable on `realism/play.html` with `?tc=phaser` on a touch device (or `?touch=1`). Add `?hud=phaser` for the compact mobile HUD.
When enabled: legacy `#tc` is hidden, `#cv` is `pointer-events:none`, Phaser touch input is on (4 active pointers), `touch-action:none` on body/canvas.

## Controls
- Floating move stick: touch anywhere on the non-fire half of the screen (radius 52 u).
- Fire button doubles as aim stick (drag > 30 px from centre = aim direction, same as legacy).
- Buttons: reload, swap, pick-up (only when a drop is within 34 px), meds (opens the existing DOM wheel — not yet Phaser), lethal, tactical, field upgrade, zoom (snipers/marksman only), killstreak (when queued), sonar (dark-event only, forwards to legacy `#tN`).
- Live badges (ammo reserve, grenade counts, field charges, med total), dim state when unusable or on cooldown, pressed feedback, optional vibration (existing `opt.hap`).
- Each control claims its own pointer id; all are released on up / out-of-canvas / pause menu / match end.
- Honours existing `rlm_hud` scale and opacity (`HUDP.s/.o`), left-handed option (`opt.left`, mirrors layout), and safe-area insets (`env()`).
- Layout is computed from screen size; one function used by both drawing and hit-testing.

## Compact touch HUD (HudScene, when `RLM_SIM.touch`)
Minimap top-left (24% width), HP/equipment/perk card under it, weapon card top-right under the menu button, kill feed centred under the score panel (max 4 lines). Bottom area is left for controls. Desktop HUD layout is unchanged.

## Not implemented
- Free drag-to-reposition of controls (only mirror/scale/opacity).
- Phaser-native meds wheel (still DOM `#wheel`), pause/loadout screens (next task: menus).
- Changing the HUD scale from inside the Phaser scene (still the existing pause-menu buttons).

## Tests actually performed (Playwright Chromium, touch emulation, CDP `Input.dispatchTouchEvent`; NOT real devices)
| Check | Result |
|---|---|
| 844×390 landscape, 390×844 portrait, 844×390 left-handed: no button overlaps, none out of bounds | pass |
| Simultaneous move stick + fire/aim drag (2 pointers): mx 0.74, fire 1, drag 1, aim vector set | pass |
| Third pointer taps Reload while moving+firing: reload started (rl=2.0), move/fire kept | pass |
| Release: move and fire cleared, claims 0 | pass |
| Swap changed weapon slot 0→1; Lethal count 1→0 | pass |
| Meds button opens/closes wheel | pass |
| Field button on cooldown does nothing (dim) | pass (cooldown case only) |
| Opening the pause menu releases all pointers | pass |
| 0 page errors in all runs | pass |
| Legacy-vs-Phaser seeded parity tdm/yard 8 s after changes | PASS 8/8 |
Screenshots: `docs/realism/phaser_touch_landscape.png`, `phaser_touch_portrait.png`.

## Not tested
Real iOS/Android devices, Safari, notch/safe-area on hardware, palm rejection, system gesture conflicts, thumb ergonomics, haptics, performance on phone GPUs, field-upgrade use with charges, killstreak/sonar/pick-up buttons, zoom for snipers, long sessions, touch HUD with the perk picker. Treat touch layout sizes (button radii 29/50 u, spacing 66 u) as first-pass numbers to tune on a device.
