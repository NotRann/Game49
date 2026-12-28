# Five compact water arenas (v4.16)

| Map | Size | Place | In the middle | Under water | Upper floor |
|---|---|---|---|---|---|
| FLOODLINE | 60 × 36 m | underground station, roofed | sunken train in the tracks | through the train, service tunnels to the back of each platform | gallery and footbridge |
| PRESSURE | 54 × 42 m | waterworks | pump house and its roof | pipes from basin to basin | steel walks over the basins |
| UNDERTOW | 57 × 42 m | resort | island bar | below the bar, water cave to the pool behind the villa | villa floor and deck |
| DEEP SIGNAL | 51 × 42 m | station on the sea bed, roofed | moon pool with a hanging submarine | below the wall into the laboratory, one air pocket | ring around the pool |
| HIGH WATER | 60 × 39 m | flooded shophouse crossing | bus in the street | drains from the street into the shops | wooden bridges between upper floors |

## How it is made
- `arsenal/src/arena/maps12.js`: layouts, starts, points, rooms, signs, camera of the introduction, events. Both halves are the same, turned by 180°.
- No second movement system. Swimming is `swim.js` of LOWTIDE. Running along panels is `aero.js` with `run: 1` on the map: the same rules, no thrust pack, no tank in the HUD. New between the two: a jump out of the water beside a panel takes hold of it, and crouch on a panel lets go, into the water if there is water below.
- Every panel has a way round it on foot. Nothing is reached only by a panel or only under water.
- Looks: `view.js` and `look.js` (metro, waterworks, resort, subsea, floodtown), colour of the water per map (`water.tint`), surroundings in `outworld.js`, quiet sounds of the place in `arena_tide.js`.
- REALISM archive: operation OP-276 TIDE TABLE, five missions.

## What was tested
- `node arsenal/tools/arena_water_check.mjs`: 96 checks, 0 failed. Per map: points and starts on ground that hangs together, back from everywhere, no start sees the other, every place in the water within a third of a breath of air, every listed way swum from both sides and left again, every panel run to the end and dropped from, 150 s of TDM, Domination and Hardpoint without anyone drowning or falling out.
- `python3 frontend/tests/arena_water_test.py`: the real page, keys and phone (stick and buttons, English), per map: menu, pictures, panel to the far side, off the panel under water, out of the water, firing from the panel, a minute with computer players: 70 checks, 0 failed.
- `arena_climb_check`, `arena_night_check`, `arena_field_check`, `arena_lowtide_check` also run over these maps.

## Limits
- Emulated phone only. Nobody has held a real one with these maps; how it feels is not tested.
- In the water only pistol and close combat weapons work, as on LOWTIDE. The rifle comes back on land and on the panels.
- Computer players swim and climb but do not run along panels.
- The low ways (slide, crawl) of older arenas are not on these maps; their place is taken by the ways under water.

Speed (computer without a graphics card, "mid", 40 steps, same run): 133–145 draw calls and 211–229 thousand triangles per picture; LOWTIDE has 194 and 272 thousand. The step of the match takes 3.5–4.1 ms, LOWTIDE 3.8 ms. Not measured on a phone.
