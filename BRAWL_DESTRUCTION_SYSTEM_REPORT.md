# Brawl — Destruction System (prototype, opt-in map `ruins`)

**Status: Implemented, partially tested.** New file `js/brdestruct.js` (wraps `brMapInit`, `brMapStep`, `brEvDraw`; `js/core.js` untouched). Script tag added in `index.html`. New map `ruins` (🧱 ซากกำแพง, 480×480) appears in the map picker.

## Rules (as requested: material sets HP, wood lowest, metal highest, everything breaks)
| Material | HP | Notes |
|---|---|---|
| wood | 60 | lowest |
| brick | 140 | |
| concrete | 220 | |
| metal | 320 | highest |

All 15 obstacles on `ruins` (walls, pillars, crates; mirrored left/right) are destructible; there is no indestructible object on this map. All numbers are in one table at the top of `js/brdestruct.js` (`DST_MAT`, `DST_BOOM_DMG`, `DST_LAYOUT`).
- **Projectile hit** damages the obstacle by the projectile's own damage value `q.d` (same number it would do to a fighter).
- **Explosion** (`B.booms`) damages every obstacle within its radius: 80 at centre, falling off to 20 at the edge. *This 80 is my choice — tune it.*
- **Stages** by remaining HP: intact → cracked (≤66%) → heavily damaged (≤33%) → destroyed. Destroyed obstacles are removed from `B.obs`, so collision, line-of-sight and ray code update automatically; debris, dust puff and small screen shake play.
- **Round reset:** each fight builds a fresh layout (`brMapInit`), so destruction never carries over.

## Verified (headless Chromium, no human playtest)
- wood obstacle broke with 3 hits of 20 damage, metal needed 16 (HP ordering holds).
- an explosion covering the whole arena broke 8/15 (wood/brick/concrete) while metal survived, as the falloff formula implies.
- scripted hit/explosion sequence gives identical destruction state in two runs under the real seeded loop (`brWith(B.rng, …)`).
- 0/40 seeds start with a fighter inside an obstacle (deterministic nudge added after finding 33/40 overlapped without it).
- 32 maps (31 old + ruins) all run 1800 steps with 0 page errors; `library` still has its 3 non-destructible shelves and no `B.dst`.
- Screenshot: `docs/brawl_destructible_ruins.png` (cracks, smoke, material looks).

## Not done / limits
- Rays (`agRay`/beams) and ability effects that don't hit an enemy do **not** damage obstacles. (Melee and ability splash were added later, see below.)
- Because it is in `BR_MAPS`, the random-map pick (`rnd`, survival) can now choose `ruins`. Say if you want it excluded.
- Fight AI does not know obstacles can break (no tactical use of destruction).
- No sound beyond the existing `hz` cue; no multi-level/floor collapse (`BRAWL_MULTILEVEL_DESTRUCTION_REPORT.md` not written: not started).
- Online (room) play not tested: obstacle state is deterministic from seed + sim events, which is what lockstep needs, but nothing was run with two clients.
- Canvas only (no Phaser); no mobile device or performance measurement.

## Update: melee and abilities now damage obstacles (any map with `B.dst`: `ruins` and all `ward` variants)
Numbers (my defaults, top of `js/brdestruct.js`): `DST_MELEE_MUL .6`, `DST_MELEE_CD 1.0 s`, `DST_ABIL_MUL .5`, `DST_ABIL_R 55`, `DST_ABIL_GATE .3 s`.
- **Melee:** a fighter whose weapon is melee, touching an obstacle and not within touching range of an enemy, hits it once per second for weapon damage × 0.6 (e.g. 26 → 15.6; wood 60 HP ≈ 4 hits, metal 320 ≈ 21).
- **Abilities / ultimates:** when an `ult` or `ab` hit lands on an enemy, any destructible obstacle within 55 px of that enemy takes 50% of the hit's raw damage; each obstacle can take one such splash per 0.3 s (so multi-hit ults don't shred it instantly).
- Not affected: `self`/`dot`/`hit`/`wp` damage kinds, allies, ranged fighters touching obstacles, maps without destruction state (verified: classic unchanged).
- Tested (scripted, headless): melee broke a wood piece in ~4 s; no damage when engaged with an enemy or when ranged; ult 60 → 30 on wood, second ult inside gate window ignored; far enemy → no splash; bed 320 → 280 from an 80 ult. Not tested: every ability type individually (267 characters), AI behaviour changes, balance in real matches.
- Limitation: an ability that hits no enemy (empty area effect) still doesn't damage obstacles.
