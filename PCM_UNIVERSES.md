# PCM INTERNAL: the two universes

Working document for the makers. Players see nothing of it.

There are exactly two: **PCM_ORIGINAL** (Brawl and the campaign) and **PCM_REALISM_ARENA** (REALISM and ARENA FPS). The register is `js/universe.js` (`PCM_UNIVERSE`), and `frontend/tests/universe_test.py --table` counts it against the running game.

## What was found (26 December 2026, v3.64)

| Kind | Records | Universe | Written in |
|---|---|---|---|
| Stories Q1 to Q6 | 6 | PCM_ORIGINAL | `js/core.js`, `v27.js`, `q6-src` |
| People of class 49 and their other selves | 293 | PCM_ORIGINAL | `BR_K` |
| Brawl arenas | 37 | PCM_ORIGINAL | `BR_MAPS` |
| Support skills | 86 | PCM_ORIGINAL | `SUP` |
| Kinds of Brawl weapons | 19 | PCM_ORIGINAL | `BR_WK` |
| Firearms, launchers, melee of the Gunsmith | 474 | PCM_REALISM_ARENA | `OPX_DATA.WP` |
| Groups of attachments | 16 | PCM_REALISM_ARENA | `OPX_DATA.A` |
| REALISM maps, legacy view | 10 | PCM_REALISM_ARENA | `realism_maps.js` |
| ARENA FPS maps and courses | 21 | PCM_REALISM_ARENA | `arsenal/src/arena/maps*.js` |
| ARENA FPS equipment | 38 | PCM_REALISM_ARENA | `gear.js` |
| ARENA FPS streak rewards | 40 | PCM_REALISM_ARENA | `streaks*.js` |

Smash 49 and Tactical Brawl are on the Brawl card and count with it. Operation 49, Legacy Mode and Quick Match are on the REALISM card and count with that. The ten event arenas in `BR_EVMAPS` are the same records as in `BR_MAPS`, not copies.

Nothing was moved, renamed, merged or written new. No story text was touched.

## Decided by the makers (26 December 2026)

1. **People of class 49** belong to PCM_ORIGINAL, not to REALISM.
2. **Realism: Breach** belongs to PCM_REALISM_ARENA.
2b. **Soldiers of REALISM** (answered 26 December 2026): REALISM has people of its own, `js/rlm_ident.js`. Every place of the roster keeps its key, so loadouts, wins and unlocks stay, but call sign, name, number and picture belong to REALISM. Class 49 does not appear in it, not even as guests. ARENA FPS shows plain soldiers with call signs and no choice of a person.
3. **Card battles, Tower, Roguelite, Commander 49, Attack on Thos** belong to PCM_ORIGINAL.
4. **Mini games** belong to PCM_ORIGINAL.
5. **Q6 THE DEAD FREQUENCY** is canon to the timeline of PCM_ORIGINAL. Its story text is unchanged.

6. **REALISM belongs to the timeline of PCM** (28 December 2026). It is another window into the same world, told through its own soldiers and units. It never follows class 49 or the player, retells nothing of Brawl or the campaign and quotes neither. Its operations stand in `js/rlm_ops.js`, see `REALISM_OPERATIONS.md`. The two registers stay, to keep content apart.

## Still open


The hub, the profile, the pass and the card collection are the frame round both and belong to neither.

## Rules from here on

* Every update says which universe it is for: `u:'O'`, `u:'R'` or `u:'both'` in its `PN_LIST` entry (`both` only for the hub, settings, language). The test fails for a note from v3.64 on without it.
* A new mode, map or kind of content is entered in `js/universe.js` in the same commit. The test fails for a launcher entry that is not there.
* A record exists once. Somebody who can be met in both is one record with a note, not two.
* What is not known is entered as open, with its question. Nothing is filled in by guessing.
* One universe does not quote people, places or events of the other in player-facing text.

**Exception, 28 December 2026, decided by the owner:** Arena FPS may show places of the campaign as places (OP-280 RECALL: Calder Street, Vesper Club, Tower of Laurels, The Archive). No characters, documents, events or endings go with them.
