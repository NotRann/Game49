# Realism — Hybrid Combat Design (design only; nothing below is implemented yet)
Principle: realistic presentation, arcade responsiveness. Rule: **no change to weapon stats, TTK, movement speed or modes without explicit approval**; presentation-only changes ship first.

## Presentation (no gameplay change)
- Camera kick + small hit-stop on kills, hit direction flashes, muzzle light pulses (Phaser camera effects / ADD blend) — *visual*.
- Per-actor walk bob + weapon recoil sprite offset, reload/swap arm poses driven by existing timers `a.rl`, `a.sw` (no new locks) — *animation*.
- Audio: layered synth already exists (`snd`); add distance-based reverb/ducking and UI transition cues — *audio*.
## Systems (need numbers approved)
| System | Proposed design | Responsiveness guardrails |
|---|---|---|
| Suppression | meter 0–1 fed by bullets passing within 90 px at the player's team; effects: bloom +0..25%, edge vignette, light shake; recover 0.6/s out of fire | never blocks movement/fire/reload; cap on bloom so TTK impact is small; toggle in settings |
| Doors | open/close/peek instant interact (0.15 s), breach = 0.4 s shoulder + noise ping | no mandatory long animation; AI treats as dynamic cover |
| Malfunction (opt-in) | only after >N continuous shots without pause on weapons flagged "gas/belt"; 0.6 s clear-jam tap | off by default; never random-per-shot |
| Pings | tap/hold radial; 10 s expiry; visible to team only; AI allies respond with existing `objGoal` bias | no UI in screen centre |
| Killcam | 2.5 s ghost replay from logged killer positions/aim; skippable instantly | respawn timer unaffected |
## Responsiveness budget
Input-to-action latency unchanged (same sim); no new mandatory animation lock > the existing `sw/rl` timers; spectator/killcam never delay respawn.
