# The land round the arenas

Version 4.13. Before, an arena stood on an empty plain with plain blocks at the horizon. Now each open arena lies in a place that fits it. None of it can be touched and the rules do not know about it: map layouts, solids, walk paths, limits and spawns are unchanged.

## How it is built

- `arsenal/src/arena/outworld.js`. `PLACES` says for each arena what kind of land it lies in and which landmarks of `deco.js` stay. `ZONE` builds the kinds: city, works, desert, alpine, forest, jungle, suburb, country, sea, space.
- Layers, from near to far: ground marks and scrub, roads that carry on the roads of the arena, houses or woods, hills or towers, mountains or skyline, smoke, birds and now and then an airliner.
- Streets are laid first, then the lots between them are filled. Chimneys, masts and lighthouse get their ground before anything else.
- Fronts are painted once at the start of a match, one picture for each kind of house. At night a second picture says which windows are lit.
- Shade under and beside houses and trees is drawn as flat dark shapes, not worked out by the sun's shadow map.
- Few draws: one mesh for each surface. Everything is let go when the match ends.

## Setting

Graphics → Environment → *Surroundings* (`out`), from the next match on:

| Value | What | Presets |
|---|---|---|
| Plain | the old blocks | Very Low |
| Few | about half the trees and houses, only smoke moves | Low, Medium · Mobile |
| Normal | all of it, moving | High |
| Many | a third more of it, finer hills | Ultra, Extreme |

## Arena by arena

| Land | Arenas | What moves |
|---|---|---|
| Works and harbour | BOXYARD, BLACK TIDELINE, BREAKWATER, TEMPEST, CONTAINER CHAOS, FRACTURE, COLD CUT, KILNSIDE, NIGHT FREIGHT, THRUST YARD, GLITCH | smoke, radar, traffic, birds |
| City | ROOFTOPS, NEON ALLEY, COUNTDOWN PLAZA, LANTERN LINE, IRON DISTRICT, STEELFRAME, GRAND CURVE, INK RAIN, LAST BUS, DEAD CITY, BURNT BORDER, EMBER GRAND | traffic, lamps on towers, smoke; no traffic in the ruined ones |
| Desert | SAND TEMPLE, CANYON, DUSTLINE, DUST BORE, WINGFALL, ROTORFALL, TOUCHDOWN | radar, birds |
| Mountains | SNOWGATE, COLD FRONT, YULE MARKET | radar, chimneys, birds |
| Forest and jungle | KILLHOUSE, PINE LINE, IVY WORKS, TEST SITE 09, FLAK RIDGE | leaves in the wind, birds |
| Suburb and country | MOVING DAY, VERNISSAGE, HIGH TERRACE | leaves, traffic, wind turbines |
| Sea | M.V. AURELIA | birds, aircraft |
| Space | ORBITAL | lamps |

## Not done

- BUNKER, LAB 49, WARD 49 and PARALLAX: closed rooms, nothing outside can be seen. Unchanged.
- LOWTIDE keeps the drowned city it got in 4.05 (`tide_town.js`).
- Tracks (FIRST STEPS, SKYLINE), VERTICAL ASCENT, the training facility and CAMPAIGN keep what they had.
- Parked and passing cars are simple shapes. They are never nearer than 13 m.
- Seen in an emulated Chromium without a graphics card only, no real phone or PC.

Check: `python3 frontend/tests/arena_out_test.py` · pictures before and after: `docs/surroundings/`
