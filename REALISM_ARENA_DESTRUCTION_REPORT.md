# Realism — Arena Destruction Audit & Implementation Matrix

## Existing (pre-overhaul) behaviour, from `realism.html`/`legacy_sim.js`
- Cover is an AABB array with optional `hp` and material (`MAT`). `dmgCover(c,d,o)` reduces hp; at 0 the cover is **removed from the collision array** (`cover.splice`, `CV++` invalidates the nav/collision grid), a dark rubble decal is baked, and material `b` (barrel) explodes. Material `x` is indestructible.
- So "tactical destruction with collision update" **already exists** for cover with hp. Walls/map boundaries are not destructible.

## Matrix
| Item | Status |
|---|---|
| Cover hp → destroyed → collision removed, rubble | Pre-existing, unchanged |
| Visual damage stages (3) driven by real hp | Implemented, **not screenshot-verified** |
| Surface impacts, explosion VFX, smoke, scorch decals, debris on cover break | Implemented, partially tested (see `REALISM_ENVIRONMENT_EFFECTS_REPORT.md`) |
| Class B props (lights, glass, vents, monitors) | Not implemented — needs per-map prop placement data |
| New Class C destructibles / walls / doors | Not implemented — changes balance/pathing; needs approval |
| Round reset of destruction state | Not implemented for new state; existing sim rebuilds `cover` per match start |
| Wind/ambient atmosphere, fire spread, material audio | Not implemented |
| Modular system split (DestructibleObject, DestructionStateManager, …) | Not done; only `EffectsSystem` exists |
| Mobile limits | Cap per quality level implemented; **no mobile measurements** |

No damage, radius, hp or balance value was changed.
