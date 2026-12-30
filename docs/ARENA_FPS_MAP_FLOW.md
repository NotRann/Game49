# Arena maps: ways that were blocked by furniture (v2.0)
Universe: PCM_REALISM_ARENA. No map was replaced and no wall, building, spawn or objective moved. Furniture that stood in a way was put a little further on. The two exceptions to "only moved" are named below.

## How it was looked for
`arsenal/tools/arena_flow_audit.mjs` goes over all 88 arenas with the collision, the floor heights and the way net the game itself uses, and looks for:

| Column | Meaning |
|---|---|
| Closes | a chest, car or stall shuts a doorway or passage that the map has, so one has to walk 14 m or more round it, or cannot get there at all |
| Low | the same, but one can jump over it |
| Gaps | looks like a way between two things and is too narrow for a body (0.35 to 0.72 m) |
| Overlaps | two things stand in each other |
| Hangs | stands in the air or in the floor |

`arena_flow_fix.mjs` proposed the shortest move that opens the way, keeps the cover (never further than 1.9 m, still against what it leaned on, nothing in a doorway or spawn) and works for both halves of the map. Every proposal was then looked at in a plan; 15 were taken back because they broke a row or a drawn pattern. `arena_flow_escape.mjs` puts a body with the player's own movement into every place the net calls a trap: 40 tries of ten seconds.

## Result
| All 88 maps | Before | After |
|---|---|---|
| Closes | 17 | 0 |
| Low | 17 | 4 |
| Gaps | 209 | 52 |
| Overlaps | 37 | 10 |
| Hangs | 7 | 0 |
| Places one cannot leave | 1 (cab of the bullet train) | 0 |

Before and after, seen from above, of the eight maps with a closed way: `docs/flow/before_after.jpg`.

- BULLET: the pane and the beam behind the driver are gone. Whoever fell in through the open nose was shut in.
- HIGH TERRACE: four chests added in the alley behind the shops. Its open end lies outside the arena, so computer players who dropped in stayed there.

## What is left
- 4 low ones: two curved rows of sandbags on THRUST YARD and the monument steps of ETOILE. They are meant as lines to jump over.
- 52 narrow gaps: rows of seats, stalls, rafts and pillars whose spacing is part of the picture.
- LAST STATION and the ring map without gravity (GRAVESIDE) move in ways this audit does not know. They were not judged by it.
- Checked by calculation and by computer players. Nobody has walked all 88 maps by hand.

## Every map
| Map | Closes | Low | Gaps | Overlaps | Hangs | Change |
|---|---|---|---|---|---|---|
| BOXYARD | 2 → 0 | · | · | · | · | 1 moved |
| ROOFTOPS | · | · | · | · | · | as it was |
| BUNKER | · | · | · | · | · | as it was |
| SAND TEMPLE | · | · | 2 → 0 | · | · | 1 moved |
| LAB 49 | · | · | · | · | · | as it was |
| SNOWGATE | · | · | · | · | · | as it was |
| NEON ALLEY | · | · | · | · | · | as it was |
| CANYON | · | · | · | · | · | as it was |
| WARD 49 | · | · | · | · | · | as it was |
| ORBITAL | · | · | 2 | · | · | as it was |
| CONTAINER CHAOS | · | · | · | · | · | as it was |
| KILLHOUSE | · | · | · | · | · | as it was |
| TEST SITE 09 | · | · | · | · | · | as it was |
| BLACK TIDELINE | · | · | · | 2 → 0 | · | 1 moved |
| IRON DISTRICT | 2 → 0 | · | · | · | · | 1 moved |
| DUSTLINE | · | · | · | · | · | as it was |
| BREAKWATER | · | · | · | 2 → 0 | · | 1 moved |
| DEAD CITY | · | · | 2 → 0 | 2 → 0 | · | 1 moved; 1 box |
| COLD FRONT | · | · | 4 → 0 | 6 → 0 | · | 3 moved |
| YULE MARKET | · | · | 12 → 10 | 2 → 0 | · | 2 moved |
| COUNTDOWN PLAZA | · | · | 2 | · | · | as it was |
| TEMPEST | · | · | 4 → 0 | · | · | 2 moved |
| PARALLAX | · | · | · | · | · | as it was |
| FRACTURE | · | · | 2 → 0 | · | · | 1 moved |
| VERNISSAGE | · | · | · | · | · | as it was |
| STEELFRAME | · | · | · | 2 → 0 | · | 1 moved |
| MOVING DAY | · | · | 16 → 0 | · | · | 6 moved |
| WINGFALL | 4 → 0 | · | 2 → 0 | · | · | 3 moved |
| LAST BUS | · | · | 4 → 2 | · | · | 1 moved |
| KILNSIDE | · | · | · | · | · | as it was |
| GRAND CURVE | · | · | · | 2 → 0 | · | 1 moved |
| INK RAIN | · | · | 3 → 1 | 2 → 0 | · | 2 moved |
| M.V. AURELIA | · | 2 → 0 | · | · | · | 2 moved |
| LANTERN LINE | · | · | · | · | · | as it was |
| COLD CUT | · | · | 2 | · | · | as it was |
| DUST BORE | 2 → 0 | · | · | 2 → 0 | · | 2 moved |
| EMBER GRAND | · | · | 2 | · | · | as it was |
| IVY WORKS | 1 → 0 | 1 → 0 | · | · | · | 1 moved |
| FLAK RIDGE | · | 4 → 0 | 4 → 2 | · | · | 3 moved |
| PINE LINE | 2 → 0 | 2 → 0 | 2 → 0 | 2 | · | 3 moved |
| HIGH TERRACE | · | · | 2 → 0 | · | · | 1 moved; 4 chests added to climb out of the alley |
| ROTORFALL | · | · | 4 → 0 | · | · | 2 moved |
| NIGHT FREIGHT | · | · | 1 | · | 4 → 0 | 2 set down on the floor |
| TOUCHDOWN | · | · | 2 → 0 | · | · | 1 moved |
| BURNT BORDER | · | · | 2 → 0 | · | · | 1 moved |
| THRUST YARD | · | 2 | 5 | · | · | as it was |
| GLITCH | · | · | · | · | · | as it was |
| LOWTIDE | · | · | 6 → 0 | 3 | · | 3 moved |
| FLOODLINE | · | · | · | · | · | as it was |
| PRESSURE | · | · | 2 → 0 | · | · | 1 moved |
| UNDERTOW | · | · | · | · | · | as it was |
| DEEP SIGNAL | · | · | · | · | · | as it was |
| HIGH WATER | · | · | 2 → 0 | · | · | 1 moved |
| ORBITAL: LAST STATION | · | · | · | · | · | as it was |
| GRAVESIDE: DEAD ORBIT | · | · | · | · | · | as it was |
| COLLAPSE: AFTERSHOCK | 2 → 0 | · | 2 → 0 | · | · | 2 moved |
| DUNE HOUSE | · | · | 2 → 0 | · | · | 1 moved |
| EARTH COURT | · | · | · | 4 | · | as it was |
| ICEBOUND | · | · | 2 → 0 | · | · | 1 moved |
| ASHFALL | · | · | 2 → 0 | · | · | 1 moved |
| ZERO SOUTH | · | · | · | · | · | as it was |
| ROTUNDA | · | · | · | · | · | as it was |
| CROSSTOWN | · | · | 9 → 0 | · | · | 5 moved |
| TIMES SQUARE | · | · | 2 → 0 | · | · | 1 moved |
| PICCADILLY CIRCUS | · | 2 → 0 | 14 → 0 | · | · | 5 moved |
| ÉTOILE | · | 2 | 4 → 2 | · | · | 1 moved |
| CINDER LINE | · | · | · | · | · | as it was |
| 17 CALDER STREET | · | · | 4 → 0 | · | · | 1 moved |
| THE VESPER CLUB | · | · | 3 → 1 | · | · | 2 moved |
| VESPER, CLOSED | · | · | 3 → 1 | · | · | 2 moved |
| TOWER OF LAURELS | · | · | · | · | · | as it was |
| THE ARCHIVE | · | · | · | 2 → 0 | · | 1 moved |
| BLACKSITE 09 | · | · | · | · | · | as it was |
| SKYHOOK | · | · | · | · | · | as it was |
| TIDE CORE | · | · | 2 → 0 | 1 | · | 1 moved |
| LINE ZERO | · | · | 5 | · | · | as it was |
| SWARMWORKS | · | · | 2 → 0 | · | · | 1 moved |
| ATOLL 9 | · | · | 2 → 0 | · | · | 1 moved |
| TERRACE 61 | · | · | · | · | · | as it was |
| RUNNING BULLET | · | · | 8 → 4 | · | · | 4 moved; pane and beam behind the driver taken away |
| DEEP EARTH | · | · | 2 → 0 | · | · | 1 moved |
| BOCAGE | · | · | 12 → 0 | · | · | 4 moved |
| RED FOUNDRY | · | · | 2 → 0 | · | · | 1 moved |
| HALT 40 | · | · | 10 → 6 | · | · | 1 moved |
| CORAL STRIP | · | 2 → 0 | 4 → 0 | 1 → 0 | 1 → 0 | 2 moved; 1 raised out of the floor |
| FROST ROAD | · | · | 4 → 0 | · | · | 2 moved |
| LAST STREET | · | · | 6 → 4 | 2 → 0 | 2 → 0 | 2 moved; 1 raised out of the floor |
| BURIED LINE | 2 → 0 | · | 12 → 0 | · | · | 5 moved |
