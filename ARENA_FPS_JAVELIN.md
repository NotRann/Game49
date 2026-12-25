# ARENA FPS: Javelin flight and Stormender (v3.42)

## Javelin
**Before:** it left the tube along the line of sight. A small upward push was added only against targets farther than 20 m, and it could be fired without a lock.

**Now**, in `arsenal/src/arena/javelin.js`, one state after another:

| State | What happens |
|---|---|
| launch | thrown up out of the tube at 9 m/s, motor off, 0.3 s |
| ascent | motor on, climbs 11 to 26 m above the higher of the two places, more for far targets |
| turnover | slows down and turns over toward the target |
| descent | comes down fast, follows with a limited turning speed |
| impact | the blast, damage and hit test that were there before |

- **Lock:** aim at an enemy or a machine for about a second (the rule that machines already had). Without a lock nothing is fired and no missile is lost.
- **The way is checked first.** Heights and turning points are tried from the steepest down, and flown through once against the map before launch.
- **Roofs:** over the shooter or the target it flies low, or comes in from the side under the edge.
- **Aircraft:** it climbs straight at them. A dive from above makes no sense there.
- **Moving targets** are followed until the last moment, but somebody who changes place by nine metres right before the hit gets away.
- **Target gone:** it comes down on the last place and does not circle.
- Damage, blast radius and number of missiles are unchanged. The workshop range keeps its simple flight.

## Stormender
No ammunition, no reload, no cooldown. It fires as fast as the trigger is pulled, at most once in 0.42 s. Since it never runs out, a direct hit no longer kills: 80 damage, three hits for a person. It still knocks out machines and equipment. This applies to ARENA FPS and the ranges; REALISM is unchanged.

## Models
Stormender drawn anew after the player's picture. Javelin: metal lip, amber locking ring, foam ring, black sight unit with three lenses, battery and foam pads. Proportions are by eye.

## Files
`arsenal/src/arena/javelin.js` (new), `gear.js`, `gear_view.js`, `play.js`, `sim.js`, `arsenal/src/range.js`, `catalog.js`, `inspired.js`, `arena_hud.js`, `proving.js`, `range_ui.js`.

## Tests
- `node arsenal/tools/arena_javelin_check.mjs $PWD`: 11 checks. 8 to 65 m, nine metres higher and lower, walking, running, dodging, walls, roofs, target lost, and 300 shots across the ten maps (299 arrived within the blast).
- `frontend/tests/arena_javelin_test.py`: lock, flight and Stormender in a running match.
- Emulated browser only, sound not listened to.
