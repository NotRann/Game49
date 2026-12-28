# Nine arenas around the world, and ORBITAL again (v4.25)

| Arena | Place | Size | Levels |
|---|---|---|---|
| DUNE HOUSE `sandhouse` | Kolmanskop, Namibia | 69 × 57 m | street, upper floors reached over the dunes |
| EARTH COURT `tulou` | Fujian, China | 75 × 51 m | yard, gallery all round |
| ICEBOUND `icebound` | Dikson, Arctic coast of Russia | 78 × 57 m | hold, deck, bridge |
| ASHFALL `ashfall` | Lumajang, East Java | 69 × 57 m | mill floor, steel walk |
| ZERO SOUTH `whiteout` | Polar plateau, Antarctica | 72 × 51 m | ice tunnel, below the station, station |
| ROTUNDA `rotunda` | Washington, D.C. (invented hall of records) | 78 × 57 m | hall and garden, balcony |
| CROSSTOWN `crosstown` | Lower Manhattan, New York | 69 × 57 m | subway, street, upper floors, roofs |
| TIMES SQUARE `timessquare` | New York | 90 × 72 m | subway, plaza, canopies and red steps |
| PICCADILLY CIRCUS `piccadilly` | London | 114 × 90 m | station, circus, curved balconies |
| CINDER LINE `cinder` (v4.26) | near Verdun, France | 96 × 66 m | trenches, ground |
| ÉTOILE `etoile` (v4.26) | Paris | 120 × 105 m | shops and avenues, scaffold, roof of the arch at 14 m |

Layouts: `arsenal/src/arena/maps16.js`, `maps17.js`, `maps18.js`, mirrored left to right. Places are real; buildings, shops, advertisements and events are made up. They are inspired by the places, not copies to scale. Operation OP-278 LONG LEASE.

**Screens** (`signs_view.js`): every large one holds two pictures and changes in its own time; all go dark with the power event. From time to time one shows a fighter of PCM GAME as WANTED: portrait and callsign only, chosen from the fighters with numbers of their own. Women of class 49 and class 50 are left out, as everywhere outside the cards.

**ORBITAL**: gravity 7.2 instead of 19.5 m/s² (`LOWG` in sim.js), so a jump goes 2.6 m instead of 1.1; thrusters of `aero.js` with numbers of their own; suits of `suit.js`; the sun (`sun.js`) dazzles within 13° and burns 14 health a second after half a second to a second; solid things in between protect. The war on the world below (`orbit_view.js`) is only a picture and runs on the graphics card.

Checks: `arena_maps_check.mjs` (per map), `arena_orbit_check.mjs` 9/0, `frontend/tests/arena_regions_test.py`.

Limits: emulated browser only, never on a real phone. A picture has 205–300 draw calls in a running match, which is more than the older compact arenas; not measured on a phone. Computer players do not use the thrusters on ORBITAL on purpose.

CINDER LINE has a sight limit (`sight: 48` in the map): computer players do not see an enemy beyond it, because the smoke hides him from the player too. It can carry several kinds of air at once (`wx2` in look.js).

ÉTOILE: the walk from a spawn up the scaffold to the roof was run in the simulation (57 nodes, 16.9 s).

## Operation Recall (v4.27)

Five arenas take the place, never the story, of campaign locations. The owner chose them on 28 December 2026 from the candidate report. In the world of Arena FPS they are full-size copies built in the training camp (OP-280), so nothing of Q6 or Kardia is retold.

| Arena | From | Size | What was changed for play |
|---|---|---|---|
| 17 CALDER STREET `calder` | Q6 01, 02 | 75 × 48 m | a second stair, two fire escapes, the lobby opened to the upper floor |
| THE VESPER CLUB `vesper` | Q6 04, 07 | 69 × 48 m | a gallery all round, a stair in each corner, the plan made even on both sides |
| VESPER, CLOSED `vesperx` | Q6 05 | 69 × 48 m | the same plan; hole in the ceiling, rubble as a way up |
| TOWER OF LAURELS `laurels` | Kardia 3 | 81 × 66 m | halls stacked in three levels, stairs outside and inside; the spire above is only seen |
| THE ARCHIVE `archive` | Kardia 5 | 66 × 45 m | balconies, a bridge, exam hall and grader's office as starting rooms |

Not taken over: the basement of the club. All five are mirrored left to right.

## NEXUS (v4.28)

BLACKSITE 09 `blacksite`, 78 × 54 m: a laboratory round the old TEST SITE 09. See ARENA_FPS_NEXUS.md.
