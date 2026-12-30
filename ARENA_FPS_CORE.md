# ARENA FPS — match rules, magazines, weapons on the ground (v3.30)

Offline against computer players. There is no online play and nothing here prepares or claims it.

## Audit before the change

| System | State before | Now |
|---|---|---|
| Magazines with their own round count, chamber, belts, shells | existed in `range.js` / `mags.js` (Gunsmith range), but the Arena filled them up for ever | the same system, not filled up any more; share set by the match |
| Reload that keeps or throws the magazine | existed (R twice) in the Gunsmith range, not wired in the Arena | wired; the thrown one is a real thing on the ground |
| Weapon and magazine drops, pick-up | missing | new, `econ.js`, `drop_view.js` |
| Loadout during a match | missing | new, `arena_kit.js` |
| Match set-up | mode, map, skill and number of bots only | score, time, respawn, protection, friendly fire, ammunition, drops, forbidden classes |
| TDM, FFA, Hardpoint, Kill Confirmed, Gun Game, Parkour | existed | limits and clock from the rules; ties at the limit are decided by the next point |
| Domination, Search & Destroy | missing | new, `goals.js` |
| Scoreboard, results | kills, deaths, assists, score | plus objective work, damage, weapons, equipment |
| Spectating | missing | a team mate, over the shoulder, in rounds without respawn or with a respawn of 4 s and more |
| Spawn protection, safe spawn choice | existed; protection already ended with the first shot | length is a rule now |
| Perks | one of each of three kinds, no buttons | docs/ARENA_FPS_SPECIALIST.md |

## Rules worth knowing

* **Reload.** One press keeps the old magazine with what is left in it. A second press inside the window (setting: off, 0.22, 0.33, 0.48 s) throws it away instead: faster, and it lies on the ground with its rounds. It does not come back while the player stands on it; he has to walk away and return. Weapons without a detachable magazine use their own quick reload and drop nothing.
* **Nothing left** for a weapon: no reload starts.
* **Numbers carried** come from `ammo_data.js` per weapon and part, times the share of the match (half, normal, double, endless).
* **Death.** The primary falls (the one in the hands first), with its parts, loaded rounds and magazines. Second weapon and equipment only if the rules say so. Once per death.
* **Taking a weapon** needs a held button (0.2 / 0.35 / 0.6 s); a tap never swaps. The old weapon goes on the ground. Magazines and rounds of the same weapon, or a conversion of it, are taken by walking over them, up to the number that can be carried and only if they are not bigger than the ones in use.
* At most 28 things lie on the ground; the least valuable goes first. Empty magazines vanish after 5 s.
* **Loadout of a match** is a copy. It is used at the next start, can be undone or set back, and is thrown away with the match. Gunsmith builds and the Operations loadout are only read.
* **Domination:** 5 s to take a point (faster with two or three people), a point of the enemy has to be cleared first, one score for each point held every 5 s. Contested: nothing moves.
* **Search & Destroy:** plant 4 s, defuse 5.5 s, charge 38 s, round 100 s, first to 4 rounds, sides change every second round.
* **Computer players** have magazines, reload, change to their second gun, pick up rounds and weapons, plant, defuse, take points. They do not get rounds from nowhere.

## Files

`arsenal/arena_kit.js` (set-up, loadout, prompts, results, settings), `arsenal/arena.js`, `arsenal/proving.js`, `arsenal/src/arena/{econ,goals,drop_view,sim,play,view,gear}.js`, `arsenal/src/range.js`, `arsenal/src/viewer.js`. Saved with the other Arena options in `pcmArena` (new fields `ru`, `pc`, `sc`, `fta`, `adsM`, `dblW`, `pickH`, `hud`, `btn`; nothing renamed).

## Found and fixed on the way

* Throwing a magazine away announced it twice, which made rounds out of nothing (never released).
* "Play again" paused the new match at once: the closed picture of the old match reported itself as lost. This was live before.

## Tests

`frontend/tests/arena_core_test.py`: real page, emulated Chromium, desktop and two phone sizes. Reload full / half / empty, throw and take back, no spare rounds, killed while reloading, killed with a taken weapon, other ammunition, loadout and next start, score limit, clock, contested point, plant, round win, spectating, computer players, forbidden classes, fire button that aims, phone buttons, firing range.

## Limits

* Not tried on a real phone, in Safari or in Firefox. No match has been played by a person.
* Computer players keep the weapon they were given for the match unless they pick one up; they do not choose new loadouts.
* The keys themselves cannot be reassigned.
* A picked up weapon has the camouflage of the player's own.
* Things on the ground are not pooled: at most 28, with shared geometry.
