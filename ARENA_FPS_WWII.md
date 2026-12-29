# ARENA FPS: the years 1939 to 1945 (v4.41)

`era: 'ww2'` on a map is the only switch. One file answers what belongs there: `arsenal/src/arena/era.js`. It is asked by the menus, the loadout screen, the computer players **and by the match itself** (`guard` in the constructor of the match), so a modern weapon handed in from outside is replaced there and not only hidden in a list.

| What | Where |
|---|---|
| weapons, history, doubts | `legacy_data.js` (`D.WW` 47 new ones, `D.WWO` 10 that the catalogue had) |
| their shapes | `arsenal/src/legacy_models.js` |
| their sound | `arsenal/src/audio/profiles.js`: nine cartridges more |
| cartridge in the hand | `arsenal/src/cart.js` |
| what may be carried, armies, first kit | `era.js` |
| uniforms | `arsenal/src/gfx/uniform.js` |
| movement | `ww2` in `mobility.js` |
| things that stand about | `props_ww.js` |
| maps | `maps24.js`, `maps25.js`, `maps26.js` |
| arrival, by era | `insert_era.js` |
| screen, stamp at the end, look of the loading page | `arsenal/ww2_hud.js` |
| the front beyond the map | `ww.guns`, `ww.plane`, `ww.set` in `audio/world.js`; `front()` in `arena_sound.js` |
| story | `GAME49_LORE.md`, campaign THE DEEP SURVEY |

## Weapons

57 may be carried (v4.44: fourteen more): 13 bolt-action rifles, 5 self-loading rifles, 3 of the catalogue's rifles and carbines (M1 Carbine, FG 42, STG44), 13 submachine guns, 10 machine guns, 3 shotguns, 10 handguns. The only part of its own is a telescopic sight, and only on rifles that were issued with one. Aftermarket parts, red dots, lasers and night vision scopes do not fit.

Computer players carry what their own army had, and nothing that was adopted after the year of the map (`yr`): in 1942 nobody has a Gewehr 43 or an STG44. The player may choose from the whole war.

**Doubts** (marked `sure: 0`, and shown on the loadout screen): how widely Carcano M1938, Mannlicher M1895, Lebel and Suomi were used by German units; rate of fire of Type 100 and Type 96; service of the Webley Mk VI beside the .38 Mk IV. Sizes of the cartridges are rounded to a tenth of a millimetre; the shoulder of the French and Italian ones is less certain.

**For the game, not history:** damage, reach and reload times; everybody has two weapons; the FG 42 fires single shots by class.

## Uniforms

Helmet, belt, braces, pouches, pack, leggings, puttees or tall boots by army, wool instead of printed camouflage, bare hands. A scarf covers the face, so nobody in particular is shown. No badges, ranks or party symbols. The strips in the colour of the side stay, because one must tell friend from foe. What a bullet hits is the same for all.

## Maps

| Map | Size | Sides | What it is about |
|---|---|---|---|
| BOCAGE, Normandy, June 1944 | 90 × 63 m | US, Germany | fields between earth banks, a church, two farmhouses, sunken lanes |
| RED FOUNDRY, Stalingrad, December 1942 | 84 × 63 m | USSR, Germany | a casting hall with a gallery, half-ruined houses, snow |
| HALT 40, El Alamein, October 1942 | 108 × 78 m | UK, Germany | a railway halt, wagons, trenches, tents, long sight |
| CORAL STRIP, Solomon Islands, March 1943 | 102 × 72 m | US, Japan | beach with landing craft, open runway, jungle with dugouts and a trench |
| FROST ROAD, Ardennes, December 1944 | 90 × 66 m | US, Germany | a crossing in the woods, inn, saw mill, foxholes, fog |
| LAST STREET, Berlin, April 1945 | 84 × 66 m | USSR, Germany | tram street, courtyards, an old office, an underpass |
| BURIED LINE, Limburg, October 1944 | 96 × 63 m | UK, Germany | one long street. After 75 seconds of play comes a warning, eleven seconds later shells: two shop fronts fall and the street caves in over an old tramway tunnel |

BURIED LINE: everything below is there from the beginning, closed. Nobody can shoot his way in before (`arena_falls_check.mjs`); afterwards there are four ways down, the same for both sides: two slopes in the hole and two cellar stairs.

## Arrival

Transport aircraft with a door in its side, landing craft (only where there is deep water: CORAL STRIP), canvas lorry. NEXUS has a VTOL, a dropship and a high-altitude jump. Today's maps keep what they had. Where none of the ways of an era has room, the squad comes as before.

No stair stands beside a door (`arsenal/tools/arena_stairs_check.mjs`).

## Not there yet

Spoken lines for these maps (the announcer has general ones). No online play exists in the game, so nothing of it could be tested. Not tested: a real phone, a real graphics card; nobody has listened to the new sounds.

## v4.44: calling for help as it was then

| What | Where |
|---|---|
| paper map with a field telephone (`wmap`), handset alone (`phone`) | `ops.js` (`WWDEV`), `ops_models.js`, the sheet `paper()` in `ops_view.js` |
| dive bomber, fighter, four-engined bomber, spotter plane, wooden crate, cartridge box, sandbags | `ww_models.js`, used by `streak_view.js` |
| names and texts of the rewards | `skSet` in `era.js` |
| crank, line, paper, pencil, piston engines | `ww.*`, `eng.piston`, `eng.heavies` in `audio/world.js` |
| three lines for the spotter plane, in all voices | `voice/lines.js` |

Everything that needs a place is chosen on the map, also what is marked with a laser today. Rules, price, warning time and damage are those of today's rewards. `uav` and `scat` are allowed there now, as Spotter Plane and Rocket Barrage. The aircraft are drawn after a kind of machine, not after one type or squadron, and carry no marks. The rockets have no launcher to be seen: they come from behind the lines.

Doubts about the new weapons: how widely MP 28 was still used at the front; the C96 fires from a detachable magazine as the M712 did; the AVS-36 fires single shots here. The recorded words for the other rewards are the general ones.
