# Open arenas: outlines, falls, cellars, routes (v3.86)
Universe: `PCM_REALISM_ARENA`. Realism mode, weapons, balance and controls are untouched.

## How it was
`maps.js` `build()` laid solids into a frame `size: [W, D]` and put four walls of 5 m round it. `World.ground()` in `sim.js` returned 0 everywhere, so there was an endless floor under every arena, and nothing could lie below it. Computer players walk on a graph (`Nav`): places every 1.5 m on every level, joined by steps, jumps, drops, climbs and low ways. Weather and moving parts run through one event manager (`events.js`), which stays the only one.

## How it is
* `arsenal/src/arena/region.js`: the one place that knows where an arena ends. A map says `region: { area, not, land, pits, water, void, t, rim, walls }`. Outlines are any polygons, also concave, several may touch, pieces can be taken out. The frame `size` is only the frame.
* `edges.js`: the regions of the older arenas and what marks the line (rail, mesh fence, stones, snow, hedge, barrier tape). All of it is at most about a metre high, has gaps, and can be vaulted. There is no invisible wall.
* Height does not matter for the outline: roofs, bridges and stairs above it are inside, a room below ground is always inside.
* Ground exists only on `land` and not over `pits`. Earth is solid from the side. Beyond the land one falls.
* `pits`: rooms and tunnels below the ground. Floor, walls and cover are made from the list; pits that touch are one room.
* `mass`: blocks of buildings that bite into the outline (LAST BUS, STEELFRAME …).
* `rooms`: names of places for one side. They appear at the foot of the minimap and on the tactical map.

## Leaving
Outside the line for five seconds of match time: dead. Steps: 5–4 small, 3–2 red and larger, 1 strongest; a tone for each second; an arrow points to the nearest walkable place. Back inside by 0.4 m: gone, no harm. It counts as a death, gives nobody a kill or a point, and the reason is shown (OUT OF BOUNDS, drowned, fell). Rounds and respawn times are those of the mode. Falling below `void` kills at once, deep water after 1.6 s. Not in the firing range and the movement courses.

## Which arenas
* Walls removed (23): yard, roofs, temple, snow, neon, canyon, chaos, killhouse, site09, tideline, district, dustline, breakwater, deadcity, coldfront, yule, midnight, tempest, fracture, vernissage, steelframe, movingday, wingfall.
* Built open: lastbus (compact), kilnside (intermediate), grandcurve (complex).
* Built open in v3.87 (14): small pineline, nightfreight · medium aurelia, lanternline, coldcut, dustbore, ivyworks, flakridge, rotorfall, touchdown, burntborder · complex inkrain, emberhouse, highterrace. `builder.js` makes whole buildings, halls and trenches from one line each.
* Walls kept, because they are the walls of a building: bunker, lab, ward, parallax. orbit never had any.
* roofs and canyon now end in a real drop; yard, tideline, breakwater, tempest and kilnside end in the sea.

## Computer players
Places outside the line, in the air or under water are not on the graph. Half a second ahead of each step they check for the line and for a deadly drop. Every player gets his own small preference for stretches of ground at each spawn, so they do not all take the shortest way. A rounding fault that could make a search on large arenas give up was found and fixed on the way.

## For whoever builds arenas
* `node arsenal/tools/arena_edge_check.mjs [key]`: outlines, five seconds at 30/60/144 steps a second, return, falls, water, cellars, computer players for 75 s in every open arena.
* `node arsenal/tools/arena_routes.mjs [key] [-v] [-w]`: rooms and joints from the graph; no dead ends, two ways out of everything below ground, enough separate ways to every goal, no hole most ways go through. `-w` writes `ARENA_FPS_ROUTES.md`.
* `arena_maps_check.mjs`, `arena_low_check.mjs`, `arena_events_check.mjs`, `arena_night_check.mjs` as before.
* With the developer console on, the tactical map has a fifth layer: the graph coloured by height, joints between rooms, narrow places in per cent, dead ends in red.

## Limits
* What stands far outside the line is scenery without a body: who runs about 15 m or more out can walk into it before the five seconds are over.
* The outlines of the older arenas follow their old frame loosely. Their layouts were not redrawn, and they have no named rooms yet.
* Ladders are not in the movement of the game, so none are used. Hazards that hurt by touch (electricity, burning ground) are not built; steam, floods and moving parts come from the event system.
* v3.86 drew the lids of tunnels only from above: in KILNSIDE and GRAND CURVE one saw the sky from inside. Fixed in v3.87, as was sunlight reaching rooms below ground.
* No swimming: deep water kills.
* Checked by program and by looking at rendered pictures on a machine without a graphics card. Not checked: real phones, Safari, Firefox, frame rate on a real GPU, sound by ear, people playing.
