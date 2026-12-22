# Q6 — First Ring: Mobile Combat HUD & UI Overhaul

## Files changed
- `q6-src/src/ui/hud.js` (rewritten), `q6-src/src/core/input.js` (touch UI rewritten, desktop detection), `q6-src/src/engine/Level.js` (HUD wiring), `q6-src/src/scenes/M01.js` (mission tag)
- Rebuilt output in `q6/` (hashed assets, `q6/index.html`). Q1–Q5 untouched. No movement, damage, AI, hit detection or mission logic changed.

## Design (before -> after)
Before: loose text lines top-left, a single text weapon string, small text buttons, no context feedback.
After: a dark translucent panel system (scanline texture, corner ticks, thin borders, restrained glow). Cyan = movement/info, magenta = combat, amber = objectives/warnings. Pixel-art world is untouched.
- **Objective panel** (top-left): amber mission tag (`Q6 / M03`), primary objective, quieter secondary line, wraps on narrow screens, fade-swap animation plus a "✓ UPDATED" chip on change.
- **Vitals panel**: labeled HP bar with a trailing "ghost damage" segment, vest pips (only the existing Inspector vest mechanic), ALERT row (CLEAR/SUSPECT/SPOTTED), MOM row (Operator only). Low-HP (<=50%) blink + edge vignette.
- **Weapon panel** (top-right): pixel silhouettes (fists, pistol, SMG, shotgun, knife, pipe, bat, axe), name, `mag / reserve`, states EMPTY·THROW, RELOAD, LOW AMMO, RELOADING (progress bar), RELOADED, switch animation. FISTS shows UNARMED. NOTES and PAUSE are separate buttons above it.
- **Context chip** (bottom-center, above the controls): verb + object (TAKE, USE, INSPECT, ANSWER, HIDE, TALK, GO, OPEN, TRY DOOR, LEAVE) with key cap (E on desktop). The target also gets pulsing amber corner brackets in the world.
- **Damage feedback**: directional red wedge pointing at the hit source, ghost-damage bar, vignette. Nothing in screen centre; no enemy health bars.

## Control mapping (touch)
| Zone | Control | Behaviour |
|---|---|---|
| Left | Move stick | cyan; `.on` when held |
| Left | SNEAK | toggle, "ON" badge |
| Right | Aim stick (primary) | magenta; fires beyond 75% deflection (`.fire` state) |
| Right | ACT | shows context verb in amber when something is in range, otherwise dim "ACT" |
| Right | RLD | dimmed unless weapon uses a magazine and is not full |
| Right | WPN | badge = weapon count, dimmed when < 2 weapons |
Desktop (WASD/mouse/E/R/Q/Shift/Space) is unchanged; no virtual joysticks appear (detection now requires coarse pointer, or touch with no fine pointer). Buttons are >= 44 px; stick size `clamp(96px, 27vmin, 138px)`; safe-area insets respected; layout switches to a stacked arrangement in portrait.

## Responsive behaviour
vmin-based scale for panels, `max-height:420` and portrait media queries, `--q6dock` CSS variable lets the context chip sit above the controls at any size.

## Known issues / not done
- Portrait leaves a large empty area under the shrunken canvas (pre-existing layout; not changed).
- Mission 01's separate scene keeps legacy combat; its ACT/RLD/WPN buttons are not context-gated (it never calls `setHud`).
- No visual proof for the SMG/shotgun/axe silhouettes in a live mission (no such weapons placed in missions yet).
