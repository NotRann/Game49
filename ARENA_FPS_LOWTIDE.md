# LOWTIDE and swimming (v4.04, v4.09)

An abandoned mall of five floors, 68 × 48 m, turned by half so both sides are alike, with a drowned street round it. The water stands half a metre over the third floor.

## Floors

| Floor | Height | What is there |
|---|---|---|
| 5 Roof | 10.4 m | broken skylight over the pool, plant, stair huts |
| 4 Galleries | 5.2 m | round the atrium, shops, half a bridge, windows to a ledge outside |
| 3 Atrium | 0 m, plaza −0.6 m | shallow and waist-deep water, the pool, shops, two dry entrance halls |
| 2 Drowned shops | −5.6 m | under water; one shop on each side keeps air under its ceiling |
| 1 Parking | −9.6 m | under water, dark; cars, service tunnel, pump room with air |

Up and down: escalators 3–4, stairs 4–5, ladders street–ledge–roof, two lift shafts through all floors, sunken escalators and the open pool 3–2, a car ramp 2–1. Only for divers: a hatch in a back room (3–2), a hole under the sunken escalator (2–1), low gaps between shops, the service tunnel, a drain from the parking to the street. Bubbles come up beside every hidden way.

## Swimming

One movement controller: `move()` asks `swim()` first (`arsenal/src/arena/swim.js`), and the body goes through the same solids. A map says where its water is; other maps never run any of it.

| | |
|---|---|
| Wading | slower with depth, down to 52% |
| Swims from | 1.22 m of water |
| Speed | 4 m/s on the surface, 3.9 below, sprint × 1.42 |
| Breath | 26 s, twice as fast at a sprint, full again in 3.2 s; warnings at 34% and 14% |
| Without air | 13 damage a second, so about 11 s more |
| Keys | crouch goes down, jump goes up; looking down and swimming dives too |
| Bullets | lose 30% a metre in water, stop after 3.2 m, from above and from below |

All of these are in `WATER` in one place. `air` on a map or a match makes the breath longer or shorter.

## Ways through the water, swum with a player's keys

| Way | Length | Time | Breath left |
|---|---|---|---|
| Pool to the lift shaft, along floor 2 | 32 m | 6.4 s | 76% |
| Pool to the shop with air | 35 m | 8.1 s | 71% |
| Hatch in the back room to the shop with air | 15 m | 2.8 s | 92% |
| Shop with air to the lift shaft | 35 m | 8.1 s | 69% |
| Under the sunken escalator to the parking and up the shaft | 48 m | 10.2 s | 62% |
| Under the sunken escalator to the pump room | 48 m | 11 s | 62% |
| Pump room through the drain to the street | 27 m | 6.4 s | 76% |
| Street through the broken window into the shop | 31 m | 7.4 s | 100% |
| Pool down the car ramp to the parking and up the other shaft | 70 m | 14.1 s | 47% |
| Along the parking from one shaft to the other | 67 m | 15.6 s | 41% |

## Added in v4.09

**Windows.** `climb.js` knows a window: a sill with the wall going on over it. For a window the wall may be 1.35 m thick, the ground behind it up to 13 m lower, and deep water counts as a place to land. A pane in the frame does not stop the way: it breaks as the body goes through. This holds on every arena. `node arsenal/tools/arena_windows_check.mjs` walks up to every window from both sides and presses the jump key: LOWTIDE 26 of 26, all arenas 1125 of 1157. The 32 others have stairs, a crate or a catwalk of the map standing in them (district, dustline, deadcity, yule, midnight, fracture, vernissage, movingday, wingfall, grandcurve, thrustyard).

**Out of the water.** A swimmer gets hold of every edge up to 2.3 m over his feet, low sills, wall tops and floating things included. Where nothing is within reach the jump key throws him up out of the water, and he may catch it from there. `node arsenal/tools/arena_ledge_check.mjs`: 206 edges, each with the key held, pressed once, and coming up from a dive.

**Weapons.** While he swims only a pistol or a melee weapon can be used. The primary goes on his back by itself (pistol first, else the melee weapon) and comes back a moment after he stands on dry or shallow ground. Wading is not swimming. Computer players do the same. Gun Game gives one weapon only, so there it stays in the hands.

**The city.** `tide_town.js`: shop houses, flats, an unfinished tower with its crane, a railway with a stranded train and one fallen span, a car park, a leaning office block, a temple, 74 more buildings into the mist, and the mall's own outer walls. It is only to look at and lies outside the line of buoys and nets where the arena ends. In the street inside the line there are now rafts, a lorry, sunken cars and lamps, all solid.

## Checked

- `node arsenal/tools/arena_lowtide_check.mjs`: the rules alone; every half metre of the water has a way to air of 35 m or less; nothing is cut off; the ten ways above; on foot and on the surface from everywhere to everywhere; starts dry; matches with computer players; bullets; drowning.
- `frontend/tests/arena_lowtide_test.py`: the same in the page with keys and phone buttons, breath display, warnings, ladders, all floors visible, English.
- `arena_maps_check`, `arena_big_check` with the new map.

## Limits

- Computer players swim on the surface. They do not dive, so floors 1 and 2 belong to the player.
- ARENA FPS has no online play, so there was no synchronisation to test.
- Emulated browser with a software renderer: no real phone, Safari, frame rate or feel was tested. One picture draws up to about 260 calls and 380,000 triangles on the automatic setting (200 and 290,000 before the city was there).
- The buildings of the city cannot be entered or reached.
