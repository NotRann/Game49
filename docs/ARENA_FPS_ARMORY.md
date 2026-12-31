# PCM ARMORY (universe: PCM_REALISM_ARENA) — built 1 Jan 2027, v2.44
The Gunsmith of ARENA FPS, grown. One place, one loadout, one set of numbers: there is no second Gunsmith.

## Pages
| Page | What it does | In a match |
|---|---|---|
| ENGINEERING · fit parts | the Gunsmith (docs/ARENA_FPS_GUNSMITH.md), now sorted by a number, with starred and last used parts | yes |
| ENGINEERING · inside | how the gun works, cut open or taken apart, one round slowly; choices for its groups; condition and care | no |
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

## Inside (v2.45)
**What was there before:** outer models only. The one inner thing was the piece of bolt behind the ejection port. So everything inside is new, and an approximation.

* `arsenal/src/arena/inner.js`: which system a gun works by (14 of them), the groups each system has, the choices (`INNER`), how fast groups wear. Where the system of a gun was taken from its class and not known by name, the page says so.
* `arsenal/src/arena/inner_view.js`: one shape per group (`MAKE`), placed by bore, bolt face, trigger, magazine and receiver of the outer model. A better model of a group is loaded here under the same name; light, names, taking apart and care follow by themselves.
* `armory_view.js`: `look('whole' | 'cut' | 'in')`, `cycle`, `at9(u)`. Cut: a clipping plane through the middle, towards the eye. Built when somebody looks, freed with the weapon. A match never loads any of it into the picture.
* All 479 weapons that have works were built and measured once: every group is there and lies inside its gun.

### Choices
Slots `xispr xigas xiroll xilock xiext xifeed xisur`. They are ordinary parts of ARENA FPS (parts.js): same limits, same unlocks by weapon level, same saving, checked by the match server. Each costs something. Which ones exist depends on the system: no gas for a roller-delayed gun, no spring for a bolt action. `wear` is a new number: how fast the whole gun wears. On 1939 to 1945 maps: heavy spring, wide claw, polished rails.

### Condition (`arsenal/upkeep.js`)
Counted from rounds really fired, kept on the device (`wr9`). A group under 40 % costs a few percent, in matches against computer players only: a phone could claim anything about its own guns, so online every gun counts as being in order. It adds no jams. By itself every gun is seen to between matches and never gets that far; whoever does it by hand is a little steadier for 300 rounds.

## Saved
In the options of ARENA FPS: `ar9` (room, lamp, starred builds), `fp` starred parts, `rp` last used parts. Old builds and classes are read as before; nothing was converted.

## Limits
* A part of the outer model moves only when the model has it.
* The works inside are simplified shapes made by code, placed by the measures of the outer model. They are not drawings of the real parts, and the page says so.
* Weapon models are drawn by code, not scanned.
* A build code is copied and pasted; there is no list of builds of other players.
* Tried in emulated Chromium with a software renderer, not on a real phone.

## Tests
`frontend/tests/armory_test.py`, `gunsmith_ui_test.py`, `arena_combat2_test.py`, `arena_bolts_test.py`. `arsenal/tools/armory_balance.py` lists parts that are better than another in every number.
