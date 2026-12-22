# Realism: Phaser input audit (2026-12-22)

| Device | Path | Status |
|---|---|---|
| Keyboard | Phaser keyboard -> `InputScene` -> `InputSystem.keyDown/keyUp` | Implemented, tested |
| Mouse | Phaser pointer -> `InputScene` -> `mouseMove/mouseButton` | Implemented, tested |
| Mouse wheel | window listener in `InputScene` (weapons), Phaser wheel (menus, shop) | Implemented, tested |
| Touch | Phaser pointers -> `TouchScene` -> `TOUCH` state and commands | Implemented, tested with emulated fingers |
| Menus and HUD buttons | `UIKit` controls -> `UiState` functions and the same commands | Implemented, tested |
| Gamepad | none in either engine | Not planned |

One press belongs to one scene (`take` / `taken` in `UIKit.js`). A tap on the HUD never fires, aims or moves; checked.
Everything held is released on blur, app switch, rotation, pause, screen change and input-mode change; checked.

Results: `mobile_input_test.py` 54 / 54 (three fingers at once, eight directions, cancel, rotation, 48 layouts), `ui_test.py` 64 / 64, scripted player 10 / 10.

**Not tested:** any physical phone or tablet, Safari, Firefox, hardware keyboards on tablets. Earlier audit of the touch fault: `REALISM_PHASER_MOBILE_INPUT_AUDIT.md`.
