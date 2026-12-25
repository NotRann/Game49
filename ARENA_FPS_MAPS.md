# Arenas of ARENA FPS (PCM_REALISM_ARENA)

Data: `arsenal/src/arena/maps.js`, `maps2.js`. World and match: `sim.js`. Doors, glass, light props: `pieces.js` (rules), `pieces_view.js` (picture). Markings, skyline, landmarks: `deco.js`. Loading screen and introduction: `arsenal/arena_show.js`.

| Size | Arenas | Largest teams |
|---|---|---|
| Small | Boxyard, Bunker, Lab 49, Neon Street, Ward 49, **Container Chaos**, **Killhouse**, **Test Site 09** | 6 v 6 |
| Medium | Rooftops, Sand Temple, Snowgate, Canyon, Orbit, **Black Tideline**, **Iron District**, **Dustline** | 10 v 10 |
| Large | **Breakwater**, **Dead City**, **Cold Front** | 10 v 10 |

Bold: new in v3.55. All are PCM's own layouts and are drawn by the game's code; no outside assets.

## Loading pictures
`img/map/arena/<key>.jpg`, 16:9 (1280×720 or larger). Today they are renders of the arena itself (`python3 arsenal/tools/arena_art.py`). To use other art: replace the file and raise `ART` in `arena_show.js` by one. A missing file falls back to the plan of the map.

## Pieces that change
A map calls `k.piece({ k: 'door' | 'glass' | 'prop', x, z, w, d, h, y, m, hp, hinge })`. Doors open and close with the use key, do not shut on anybody, can be shot or blown through; bots open them. A pane breaks on the first bullet, which flies on. Everything stands again in the next match, and in every round of Search & Destroy. So far only the three new small arenas have pieces.

## Night (v3.57)
Every arena can be played by day or by night (`night.js`, `night_view.js`). Same walls, places and routes. Out of doors moon and stars, in buildings the power is off. Bots make somebody out at 24 m in the dark (33 running, 16 crouched), and as by day under a lamp, with a lamp on the gun, or for a second after a shot. Lamps can be shot out and burn again in the next match or round. Pictures: `<key>_night.jpg`.

## Checks
`node arsenal/tools/arena_night_check.mjs` ·
`node arsenal/tools/arena_maps_check.mjs [key]` · `node arsenal/tools/arena_big_check.mjs` · `python3 frontend/tests/arena_show_test.py`. They cover data, rules and page behaviour. They do not say how a map feels, looks on a real screen, or runs on a real phone.


## Rework of every arena (v3.60)
Rules `arsenal/src/arena/rework.js` (what is laid over the first layouts), `pieces.js` (doors, panes, walls, barrels), drawing `pieces_view.js`. The first layouts in `maps.js` were not changed: leaving `rework.js` out brings them back.

What was found: the ten arenas from before v3.55 were made of solid blocks with no way in, no doors, nothing that breaks. In Boxyard the ramp was buried in the container it should lead onto.

| Arena | New |
|---|---|
| Boxyard | two containers to walk into, the ramp works again, a steel sheet a charge opens, crates up to the roofs |
| Rooftops | four enterable ground floors under the roofs, shop panes, back doors, plasterboard and brick to break through |
| Bunker | steel doors, concrete that only explosives open, brick between the rooms |
| Sand Temple | two tombs with a wooden door and an arch, old brick that falls, clay jars |
| Lab 49 | glass bays under the gallery, plasterboard partitions, trolleys |
| Snowgate | huts to enter, two boarded-up gates in the great wall |
| Neon Alley | eight shops with shop windows, front and back doors |
| Canyon | a cave under the rock with a stair to the top, lookout huts |
| Ward 49 | a door with side panes on every room, plasterboard between the rooms, curtains |
| Orbital | wind screens of glass, a steel shield |
| the six medium and large ones | doors in every second to fourth doorway, panes, weak stretches of wall |

Walls: plasterboard (a few shots), wood, brick (many shots, or a charge), steel sheet, concrete (practically only explosives). Every section shows three stages of cracks before it falls. The lower half falls first or takes the upper half with it. Everything else is indestructible on purpose: outer walls, floors, roofs, stairs, whatever carries something. Barrels explode when shot (105 damage at the middle, 4.4 m), and whoever shot gets the credit.

Computer players: a pane, a crate or a wall closes the ways through it; when it is gone the way opens for them. They do not break walls on purpose.

| Map | Weak walls | Material | Doors | Panes | Crates | Barrels |
|---|---|---|---|---|---|---|
| yard | 2 | metal | 2 | 0 | 10 | 4 |
| roofs | 4 | dry/brick | 6 | 6 | 8 | 4 |
| bunker | 8 | conc/brick | 4 | 0 | 8 | 4 |
| temple | 6 | brick | 2 | 0 | 16 | 0 |
| lab | 4 | dry | 0 | 8 | 8 | 4 |
| snow | 4 | wood | 2 | 2 | 8 | 4 |
| neon | 4 | dry/wood | 10 | 8 | 8 | 4 |
| canyon | 0 | – | 2 | 2 | 10 | 4 |
| ward | 6 | dry | 6 | 12 | 10 | 2 |
| orbit | 2 | metal | 0 | 6 | 4 | 4 |
| chaos | 0 | – | 4 | 0 | 9 | 0 |
| killhouse | 0 | – | 4 | 0 | 8 | 0 |
| site09 | 0 | – | 2 | 10 | 4 | 0 |
| tideline | 4 | metal | 6 | 12 | 0 | 0 |
| district | 6 | brick | 16 | 20 | 0 | 0 |
| dustline | 4 | wood | 6 | 0 | 0 | 0 |
| breakwater | 2 | conc | 12 | 8 | 0 | 0 |
| deadcity | 6 | brick | 8 | 12 | 0 | 0 |
| coldfront | 4 | dry | 18 | 26 | 0 | 0 |

Checks: `node arsenal/tools/arena_walls_check.mjs` (every wall stops a body, cracks, falls, lets the body through; spawns stay hidden even with every wall down; every place can be reached), `arena_maps_check.mjs`, `frontend/tests/arena_walls_test.py`. Not done: lifts, switches, movable barriers, electric hazards. Nobody has played these layouts yet, so balance between the sides is by symmetry, not by results.
