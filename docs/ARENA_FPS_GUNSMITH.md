# The Gunsmith of ARENA FPS (universe: PCM_REALISM_ARENA)

## Files
| file | what |
|---|---|
| `arsenal/gunsmith_ui.js` | what is seen: places on the weapon at the left, the weapon and its numbers in the middle, what fits at the right, the chosen part explained under it; styles |
| `arsenal/arena_loadout.js` | the loadout around it: which weapon, fitting by the rules, keeping, taking back |
| `arsenal/camo_ui.js` | the panel of finishes, the same as in the workshop |
| `arsenal/bench_rules.js`, `js/gunsmith.js`, `arsenal/src/arena/parts.js` | rules, numbers, unlocks, builds. Unchanged by the new look |
| `arsenal/src/arena/bench.js`, `camoKit` in `src/viewer.js` | pictures of the weapon with its finish, close-ups of single parts |

## Keeping
Nothing is confirmed. Every change is written at once (`settle()`), before a match to the options, in one for the next start. Up to 30 steps can be taken back (button, Ctrl+Z) until the screen is closed. A saved class that was open and unchanged follows the changes; one that could not be opened completely (something locked or gone) is only written over by its button.

## Builds of a weapon
`GSM.builds` as before (10 for each weapon). What the workshop cannot hold (parts of this mode, shared parts beyond its five) is kept in `x`. `opt.bE` remembers in which time a build was made; builds without a mark are older and are shown everywhere. Writing over and deleting ask once more. Deleting a build leaves the parts on the weapon.

## Numbers
All of them come from `calc()`; the strip shows up to ten, "all numbers" shows the rest. Good and bad sides of a part are worked out by fitting it (`effect()`), never taken from its catalogue text, which was written for Operations.

## Pistols and submachine guns (v2.42)
`PISTOL` in `gunplay.js`: which pistols fire on their own or in bursts here, at the rate of the real gun. Operations and Realism keep the catalogue. Hits for 150 health: submachine guns 6 at best (5 below 650 rounds a minute), pistols one at a time 3 then 4, automatic and burst pistols 4 then 5 (5 from 1,000 rounds a minute); one more beyond pistol distance.

## Limits
Parts have no artwork of their own: their pictures are close-ups of the weapon with the part on it, and parts without a shape look like the plain weapon. During a match signs are drawn instead, so that no picture is worked out while somebody plays. The conversion of the Makarov changes no shape.

Tests: `frontend/tests/gunsmith_ui_test.py`, `arena_pistol_test.py`.
