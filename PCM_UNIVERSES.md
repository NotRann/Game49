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

## Open: only the makers can decide

1. **People of class 49 as operators of REALISM.** Same names in both. The same persons, or counterparts? Until then: one record each, in PCM_ORIGINAL, that also appears in the other.
2. **Realism: Breach.** By its name it would be PCM_REALISM_ARENA. Nothing in it says so.
3. **Card battles, Tower, Roguelite, Commander 49, Attack on Thos.** They use the people of class 49. Do their events count?
4. **Mini games.** Same question.
5. **Q6 THE DEAD FREQUENCY.** Counted with the campaign. How it is linked to Q1 to Q5 stays unsaid, as the Q6 bible asks for.

The hub, the profile, the pass and the card collection are the frame round both and belong to neither.

## Rules from here on

* Every update says which universe it is for: `u:'O'`, `u:'R'` or `u:'both'` in its `PN_LIST` entry (`both` only for the hub, settings, language). The test fails for a note from v3.64 on without it.
* A new mode, map or kind of content is entered in `js/universe.js` in the same commit. The test fails for a launcher entry that is not there.
* A record exists once. Somebody who can be met in both is one record with a note, not two.
* What is not known is entered as open, with its question. Nothing is filled in by guessing.
* One universe does not quote people, places or events of the other in player-facing text until question 1 is answered.
