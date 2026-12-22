# Q6 — Enemy Behavior Reference

Code: `q6-src/src/game/actors.js` (Enemy), `engine/combat.js` (numbers), `engine/Level.js` (shooting, noise, shouts). New behaviours only run when the scene sets `v2` (the mission engine). Mission 01 keeps the original enemy logic.

## State machine
`patrol → suspect → investigate → alert → search → patrol`, plus the new `dying` state. Vision cones and `los` are unchanged (125 px, 190 px when alerted).

## Hearing (new)
- A **gunshot** (noise radius ≥ 200): an enemy within 140 px *and* in line of sight goes straight to ALERT at the source. Anyone else in earshot (radius reduced by each wall crossed — existing `World.hears`) goes to INVESTIGATE at a **rushed** pace (74 px/s) toward the sound with a position error of 12% of the distance, then searches that spot.
- Footsteps/melee noise (smaller radius): normal INVESTIGATE (52 px/s).
- An enemy never "hears" its own shot.
- **Shout**: the first time an enemy spots the player, allies within 110 px come to investigate the player's approximate position (they do not auto-alert).

## Alert behaviour — armed (pistol / smg / shotgun)
1. **Reaction time** .34 s after becoming alert: turns, does not shoot.
2. **Aim time** before the first shot (pistol .34 s, SMG .4 s, shotgun .45 s) and the aim must be within ~20°.
3. **Never stands still**: strafes sideways (direction flips every .5–1.2 s), advances if farther than 80% of its range, backs off if closer than 50 px. Wounded enemies are slower and less accurate.
4. **Cover**: after two shots there is a 45% chance to duck to a spot (8 candidate points, 36–50 px away) that the player cannot see, for 1.1–1.7 s, then peek. A non-fatal hit makes cover likely (35%, 70% when wounded). If the geometry has no cover point the enemy simply keeps strafing.
5. **Flank**: when the player is not in sight and another enemy is also hunting, every second enemy approaches a point 52 px to the side of the last known position instead of the position itself.
6. Loses track after 7 s without sight (→ search, existing).

## Alert behaviour — melee
Closes in (66 px/s), then **winds up** (.26 s fists, .34 s pipe) with the attack pose; the blow lands only if the player is still within reach when the wind-up ends. Stepping back dodges it.

## Wounded (non-fatal)
Below 40% HP: 20% slower, tinted red, +.07 aim error, more likely to take cover. Flinch .18 s on every non-fatal hit.

## delayed_fatality
- Triggers when a hit is fatal and the enemy is **aware** (ALERT or SEARCH). Takedowns, unaware kills and the stalker are never delayed. Per-enemy opt-out: `delayed: false` in the enemy definition.
- The enemy enters `dying` for **1.5 s** (fixed; measured 1.57–1.63 s because of hit-stop), tinted red, jittering, at 35% speed, dripping blood. It still counts as alive/hittable, but mission checks like `allDown` wait until it has collapsed.
- **One** final action, chosen once from context:
  - `fire` — armed, sees the player within range: turns slowly and fires **one** shot at +.5 s (wide error ±.28 rad).
  - `lunge` — unarmed/melee within 70 px: lurches toward the player and swings once at 80% damage.
  - `cover` — armed and cannot see the player: staggers away.
  - `stumble` — otherwise: staggers forward, losing balance.
  - `fall` — used after an extra hit.
- **Extra hit while dying**: cancels the final action and the enemy collapses within .22 s. No hit extends the state.
- At 1.5 s: collapses, `alive=false`. A collapsed enemy's `update()` returns immediately, so it cannot shoot or strike. Kill credit (score, kill count, weapon drop, `run.dead`, `onKill` hook) is given **exactly once, at collapse**.
- All timers are frame-delta driven (no Phaser timers), so a scene restart/stage change discards them with the scene.

## Perspective effects on enemies
None are different per perspective: enemies are the same everywhere; what changes is what the player brings (see the overhaul report).
