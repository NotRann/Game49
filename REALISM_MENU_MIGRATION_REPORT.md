# Realism — Phaser-native pause menu and match-end screen (opt-in `?menu=phaser`)

Status: **Partially implemented (2 of 4 screens), tested in browser emulation only. Production launcher unchanged.**

## Design
`realism/match/MenuScene.js` renders the pause menu and match summary in Phaser. It does **not** re-implement logic: the legacy DOM screens (`#sPs`, `#sEnd`) stay in the page, invisible, as the single source of truth. The scene mirrors their text and open/closed state each frame and activates a control by calling `.click()` on the matching hidden DOM button. So resume, change-loadout, key-bindings, HUD size/opacity, exit, play-again, back-to-menu and the parent `postMessage` result (`end{res}`, `exit`) behave exactly as before. While a menu is open the DOM HUD is hidden and the aim canvas stops taking pointer input.

## Classification
| Screen | Status |
|---|---|
| Pause menu | Implemented, tested (emulated) |
| Match-end summary | Implemented, tested (emulated) |
| Perk picker / loadout (`#sPk`) | **Not migrated** — still DOM (large: attachments, buy flows) |
| Key-binding editor (`#sKb`) | **Not migrated** — still DOM (opened from the Phaser pause button) |
| Buy menu / meds wheel | **Not migrated** — still DOM |

## Tests (Playwright Chromium; mouse at 1280×720, touch emulation at 390×844; NOT real devices)
- Pause opens; Phaser exposes the 6 buttons; tapping HUD-scale changed `HUDP.s` 1→1.15 and the label updated (both viewports, exactly one DOM click each).
- "Resume" closes the screen; Phaser buttons disappear.
- Forcing the match to end shows the Phaser summary with the result title, six stat cells and the play-again / back buttons.
- 0 page errors. Seeded parity (tdm/yard 6 s) still PASS.
Screenshots: `docs/realism/phaser_menu_pause.png`, `phaser_menu_end_mobile.png`.

## Not tested / known issues
- Clicking play-again / exit / loadout through the Phaser buttons was not exercised (resume and HUD buttons were); parent end/exit messages were not re-verified under `?menu=phaser`.
- Aim crosshair remains visible over the pause panel (cosmetic).
- Keyboard/gamepad menu navigation not added; Esc still handled by the legacy code.
- No real-device or Safari testing.
