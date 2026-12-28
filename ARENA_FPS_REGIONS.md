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

Layouts: `arsenal/src/arena/maps16.js`, `maps17.js`, mirrored left to right. Places are real; buildings, shops, advertisements and events are made up. They are inspired by the places, not copies to scale. Operation OP-278 LONG LEASE.

**Screens** (`signs_view.js`): every large one holds two pictures and changes in its own time; all go dark with the power event. From time to time one shows a fighter of PCM GAME as WANTED: portrait and callsign only, chosen from the fighters with numbers of their own. Women of class 49 and class 50 are left out, as everywhere outside the cards.

**ORBITAL**: gravity 7.2 instead of 19.5 m/s² (`LOWG` in sim.js), so a jump goes 2.6 m instead of 1.1; thrusters of `aero.js` with numbers of their own; suits of `suit.js`; the sun (`sun.js`) dazzles within 13° and burns 14 health a second after half a second to a second; solid things in between protect. The war on the world below (`orbit_view.js`) is only a picture and runs on the graphics card.

Checks: `arena_maps_check.mjs` (per map), `arena_orbit_check.mjs` 9/0, `frontend/tests/arena_regions_test.py`.

Limits: emulated browser only, never on a real phone. A picture has 205–300 draw calls in a running match, which is more than the older compact arenas; not measured on a phone. Computer players do not use the thrusters on ORBITAL on purpose.
