# PCM ARMORY (universe: PCM_REALISM_ARENA) — built 1 Jan 2027, v2.44
The Gunsmith of ARENA FPS, grown. One place, one loadout, one set of numbers: there is no second Gunsmith.

## Pages
| Page | What it does | In a match |
|---|---|---|
| ENGINEERING · fit parts | the Gunsmith (docs/ARENA_FPS_GUNSMITH.md), now sorted by a number, with starred and last used parts | yes |
| ENGINEERING · build a gun | another receiver of the same family; parts that fit come along, the rest is listed with the reason; the whole gun is checked; named builds; a code for a friend | no |
| ENGINEERING · test lab | ranking of weapons, two builds side by side, suggested builds, optic lab | yes |
| INSPECT | six sides, turn, zoom, move, press a part; magazine, bolt, chamber, pump, cover; taken apart; line drawing; names; beside the factory form; full screen | no |
| SHOWCASE | rooms, lamps, starred guns, last used, saved builds, a picture to keep. Changes nothing in the loadout | no |

## Files
* `arsenal/armory_ui.js`: the pages. `arsenal/armory_lab.js`: the answers (rankings, checks, families, codes), no page in it.
* `arsenal/src/arena/armory_view.js`: the weapon looked at closely, drawn by the renderer of the menu bench. Nothing is drawn while nothing changes.
* `arsenal/src/sightpic.js`: what the eye sees through a sight; `hide` is the share of the view hidden 14 degrees around the aim, counted in that picture.
* `arsenal/src/arena/lights.js`, `hold.js`, `torch.js`: lasers and lamps of others, how others hold guns and blades.

## Numbers
Every number is a row of `calc()` (`bench_rules.js`), the one the match uses. A place in a ranking is shared when the numbers on the page are the same. "Built for this alone" tries part after part with the rules for fitting, unlocks included. "Balance" and "Handling" are the mean place among weapons of the same kind; what goes into them is written on the page.

## Families
`FAMILY` in `armory_lab.js`: AR-15 / M4, Kalashnikov, AR-10 / SR-25, HK roller-delayed, Steyr AUG, Remington 700, Remington 870, Glock, Mosin–Nagant, Lee-Enfield, Arisaka. Only receivers that are really built on one another. A new one is one line. Every other weapon stands alone and says so.

## Codes
`PCM1.<weapon and parts>.<check>`. Holds nothing about the player. Reading one goes through the same rules as fitting by hand; what is unknown, locked or in the way is left out and named.

## Saved
In the options of ARENA FPS: `ar9` (room, lamp, starred builds), `fp` starred parts, `rp` last used parts. Old builds and classes are read as before; nothing was converted.

## Limits
* A part moves only when the model has it. Works inside a receiver are not modelled here.
* Weapon models are drawn by code, not scanned.
* A build code is copied and pasted; there is no list of builds of other players.
* Tried in emulated Chromium with a software renderer, not on a real phone.

## Tests
`frontend/tests/armory_test.py`, `gunsmith_ui_test.py`, `arena_combat2_test.py`, `arena_bolts_test.py`. `arsenal/tools/armory_balance.py` lists parts that are better than another in every number.
