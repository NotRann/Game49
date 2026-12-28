# ARENA FPS: DEEP EARTH (v4.40)

Five floors, 6 m apart, the same after half a turn:

| Height | Floor |
|---|---|
| 24 | the yard on the surface: guard houses, trucks, road blocks, two large openings into the depth |
| 18 | the upper cavern: ledges round two shafts, a natural bridge between them |
| 12 | what was built into the cave: steel galleries, a platform over the lake, guard rooms |
| 6 | the lower cavern: the lake (ankle deep, one can walk through it), pillars, side tunnels. Both sides begin here |
| 0 | the closed complex: blast doors, a hall, laboratories, stores |

- **Rock** `arsenal/src/arena/cave.js`. A floor is said with two fields: where there is air and where its ground is missing. The solids of the match and the rough rock of the picture come from the same outline; the picture never stands in front of the solid.
- **Map** `maps23.js` · **picture** `cave_view.js` (cables, ladders, lake, daylight, dust, work lamps; at most four real lights at once, two on touch devices).
- **Cables and ladders** `cable.js`. Six powered cables (12 m, about 4 s) and two ladders. One state of the body: take hold, ride, step off. Jump takes hold and lets go, crouch lets go. No shooting, reloading, throwing or changing of weapons meanwhile, no protection either. Computer players use them. Prompt on the screen: `arsenal/arena_cave.js`.
- **Way in** `abseil_in.js`: platform on the surface, look down, hook in, over the edge one after the other (0.6 s apart), hand under hand for 18 m, land, let go, walk to the places of the match. Can be left out.
- **Lamps** go out with the power (events of the arena): flicker, dark, every third in red from a battery. Daylight stays. At night the ordinary night system of the game (circuits, boxes, night vision) works as everywhere.
- **What gives way**: a thin wall between the laboratories, steel plates along the galleries, low brick walls in the yard, crates, drums, and six loose rocks overhead that come down when hit hard and stay as cover. None of it lies across the only way anywhere.
- **Operation** OP-282 DEEP EARTH, after OP-281. The mountains are real, the installation is made up.

Checks: `arsenal/tools/arena_cave_check.mjs`, `frontend/tests/arena_cave_test.py`.

Not done: no lift that moves (cables and ladders take its place), bridges and floors do not break, no doors in the blast frame, no slide or crawl shortcuts. Not tested: online play does not exist; no real phone and no real graphics card; nobody has listened to the new sounds.
