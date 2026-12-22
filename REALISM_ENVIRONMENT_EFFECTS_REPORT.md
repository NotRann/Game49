# Realism — Environment & Combat Effects (Class A, first slice)

Status: **Implemented, partially tested** (headless Chromium, software GL, desktop viewport only; no real device, no human playtest).

## What exists now (Phaser match runtime, `realism/match/EffectsSystem.js`)
| Feature | Class | Status |
|---|---|---|
| Surface-specific bullet impacts (concrete/metal/wood/brick/floor), ricochet streaks, bullet-hole decals | A cosmetic | Implemented, 1 explosion+impact scenario exercised |
| Explosion: shockwave ring, light flash, directional debris, dust, embers, lingering smoke, scorch decal | A | Implemented, screenshot `docs/realism/phaser_fx_explosion.png` |
| Cover-destruction debris burst (from the sim's real `dust` event) | A | Implemented, not separately exercised |
| Cover damage stages (damaged / critical / near-destroyed cracks) driven by the sim's real `hp` | A (visual) | Implemented, not screenshot-verified |
| Pooled particles, hard cap per quality, off-screen cull, scorch decal fade | perf | Implemented; cap 120/260/450 (low/med/high) |
| Quality setting `localStorage rlm_fxq` (new key; default low on touch, high on desktop) | settings | Implemented |

## Guarantees
- Effects only **read** sim state (`G.fx`, `coverAt`); they never write. Damage, radius, cover HP, collision and balance are unchanged. Effects use a private PRNG, so the sim's random stream is not consumed: seeded parity (40 s / 2400 frames, TDM) still matches after adding them.
- Destruction itself (cover removal, rubble decal, barrel explosion) is the pre-existing sim logic in `dmgCover`/`rubble`/`explode`.

## Not implemented (honest list)
- Class B props (lights, glass, vents), Class C tactical destruction beyond the existing cover-HP system, multi-stage collision changes, round reset of destruction state, wind/ambient atmosphere, fire spread, material audio.
- Mobile performance measurements; real GPU numbers; non-TDM modes.
- Multiplayer sync: Realism has no netcode, so destruction replication is **not applicable / blocked by infrastructure** — nothing is faked.
