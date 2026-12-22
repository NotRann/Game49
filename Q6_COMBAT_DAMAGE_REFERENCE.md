# Q6 — Combat Damage Reference

All numbers live in `q6-src/src/engine/combat.js` (tuning) and `WPN` in `q6-src/src/engine/Level.js` (player weapons). Player HP = 100. Enemy HP is capped at 56.
Applies to the mission engine (Missions 02–08). Mission 01 (its own scene) is **not** changed — see the overhaul report.

## Player weapons (damage per hit / pellet)
| Weapon | Dmg | Cooldown | Notes |
|---|---|---|---|
| Fists | 14 | .36 s | quiet, weak (unchanged) |
| Knife | **28** (was 24) | .22 s | the only value changed in the weapon DB, so it kills in 2 hits like the pipe |
| Pipe | 28 | .52 s | unchanged |
| Bat | 30 (+stun .9 s) | .62 s | unchanged |
| Axe | 60 | .98 s | unchanged, one hit on any unarmoured enemy |
| Pistol | 30 | .34 s | mag 6, reload .85 s |
| SMG | 14 | .09 s | mag 24, reload 1.25 s, auto, spread .14 |
| Shotgun | 13 x 6 pellets | .85 s | mag 4, reload 1.5 s, spread .5, pellet life .3 s |
Operator MOMENTUM still multiplies player damage (+20% gun / +25% melee per tier, max x4 tier) — this is the Previous Operator's identity.

## Enemy hit model (player attacking enemies)
- Enemy HP = `min(def.hp, 56)`. Missions that gave an enemy more than 56 HP (m03 Night Manager 80, m04 75, m07 supervisor 60) now give that enemy **ARMOR** instead of a bigger pool.
- **Exposed** hit = shot/struck from behind (attacker within ~77° of the enemy's facing direction) **or** the enemy has not noticed you yet: damage x2.
- **Armor**: the first hit does 40% damage, then the plate is gone (floating text `ARMOR`). Costs about one extra hit. Armoured enemies are tinted pale blue until the plate breaks.
- Silent takedown (behind + unaware, melee) is unchanged: instant KO.
- Thrown empty gun: 12 dmg + stun (unchanged).

Measured hits to kill (test `t1`, unarmoured 50 HP enemy → cap 56):
| Weapon | front, aware | back, aware | unaware | armoured, front |
|---|---|---|---|---|
| Fists | 4 | 2 | 2 | 5 |
| Knife / Pipe / Bat | 2 | 1 | 1 | 3 |
| Axe | 1 | 1 | 1 | 2 |
| Pistol | 2 | 1 | 1 | 3 |
| SMG (bullets) | 4 | 2 | 2 | 5 |
| Shotgun (all 6 pellets) | 1 | 1 | 1 | 2 |

## Enemy weapons (damage to the player)
| Enemy weapon | Dmg | Rate | Range | Notes |
|---|---|---|---|---|
| Pistol | 50 per bullet | 1 shot / 1.05–1.5 s | 175 px | bullet speed 230 px/s (player bullets 330) |
| SMG | 24 per bullet | burst of 3, gap .09 s, 1.3–1.8 s between | 150 px | spread .17 |
| Shotgun | 20 x 5 pellets | 1.6–2.1 s | 95 px | spread .42, pellet life .32 s |
| Fists | 34 | wind-up .26 s, cd 1 s | reach 26 | |
| Pipe | 50 | wind-up .34 s, cd 1.15 s | reach 28 | |
| Knife / bat | 50 | .22 / .36 s wind-up | 24 / 30 | supported, not placed in any mission |
| Axe | 100 | .5 s wind-up | 30 | supported, not placed in any mission |
SMG and shotgun enemies are implemented but no mission currently places one (existing missions only use pistol, pipe, fists); they were tested through direct spawning only.

Measured player hits-to-die (test `t3`): pistol 2 · SMG bullets 5 · shotgun pellets 5 (a close shotgun blast = several pellets) · fists 3 · pipe 2. With the Inspector vest: pistol 3 · SMG 5 · shotgun pellets 6 · fists 4 · pipe 3.
Enemy aim error (half-range, radians) = weapon spread + distance/1100 + .05 if the player is moving + .07 if the enemy is wounded.

## Protection
- **Inspector vest** (Inspector perspective only: Missions 02 and 08): the next 2 hits do 60% (bullets) / 75% (melee), then the vest is gone. Pistol: 2 hits to die → 3 with the vest. HUD weapon line shows `VEST n`. Refilled on retry. No other perspective has armour.
- Dash invulnerability (Operator, .2 s) is unchanged.
- Medkits (existing) heal 40.

## Delayed fatality (see ENEMY_BEHAVIOR_REFERENCE)
Fatal hit on an *aware* enemy: stays up for 1.5 s (measured 1.57–1.63 s including hit-stop). Takedowns and unaware kills are instant.
