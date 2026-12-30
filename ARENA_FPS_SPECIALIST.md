# ARENA FPS — Specialist Equipment (24 perks)

Three places, one passive perk in each: MOBILITY, COMBAT, RECON. No buttons and no keys. ARENA FPS only: Realism FPS, Brawl and Campaign share none of this code.

| File | What it holds |
|---|---|
| `arsenal/src/arena/perks.js` | The only table: names, words, presentation of 1944 and 2061, numbers, allowed modes, checking and packing a choice |
| `arsenal/src/arena/perk_rules.js` | Rules that need more than a factor: hidden from what, hacking, footprints, hazards, ammunition pouches |
| `arsenal/src/arena/perk_view.js` | Footprints, brighter enemies through night vision, the pouch model |
| `arsenal/arena_perks.js` | Three slots, choosing screen in three appearances, 72 signs, signs in a match |
| `arsenal/tools/arena_perks_check.mjs` | Rules without a browser |
| `frontend/tests/arena_perks_test.py` | Screens, saving, hands and pictures in a browser |

## How it works

`compile(choice)` turns a choice into one frozen list of factors (`b.pk`). It is made once for each choice, at a start. Neutral is 1, 0 or ''. Every system asks for its own factor (`b.pk.climb`, `b.pk.blast`). Nothing is worked out in the middle of a match, and with no perk every calculation is the one from before.

Two perks that touch the same factor are multiplied. Only `out` (weapon up after a run) is touched twice: Dexterity .7 × Fast Hands .8 = .56.

A choice counts from the next start. `M.setPerks(body, choice, now)` checks it again inside the match: unknown names, wrong kinds and modes without perks become nothing.

## The perks and where they act

| Perk | Numbers | System |
|---|---|---|
| Reinforced Boots | sprint +35 %, recovery +40 %, wait −40 %, usable again at 45 % instead of 70 % | stamina in `move()` and `drift()` |
| Agile | slide pause −40 %, up after slide 1.7×, after dive −40 %, turning 1.45×, after landing 1.35× | `move()` |
| Mountaineer | climbing time −25 %, breath +60 %, landing shock −55 % | `climb.js`, `swim.js`, landing |
| Dexterity | spread in the air (its own share) −45 %, in a slide −30 %, stances 1.45×, weapon up −30 % | `cone()`, `move()`, `play.js` |
| Covert Movement | steps, jumps, landings at 35 % volume; bots come to look 60 % less often | `arena_sound.js`, `goalOf()` |
| Slipstream | acceleration 1.6× up to the usual top speed | `move()` |
| Marathon Runner | no tactical sprint; ordinary forward run gets half its bonus, always | `move()`, `drift()` |
| Combat Strafe | sideways and back up to +12 %, never above forward speed; change of side 1.5× | `move()` |
| Fast Hands | reload −12 %, change −32 %, throw −25 %, weapon up −20 % | clip speed in `range.js` |
| Tactical Mag | one store; magazines are filled from it | `mags` in `range.js` |
| Gung-Ho | reloading and throwing no longer stop the sprint | `play.js` |
| Focus | map 1.3×, arrows on enemies that were detected | `arena_hud.js` |
| Quick Recovery | after an elimination: full sprint, healing without the 4.5 s wait, at the usual speed, until hit | `kill()`, `step()` |
| Scavenger | a pouch where an enemy fell: one magazine, or a third of the loose rounds, for guns of the same group (pistol, rifle, shell) | `econ.js`, `perk_rules.js` |
| Loaded & Prepared | no tiredness, slips −80 %, jams −75 % | `stress.js`, `conduct.js`, `jam.js` |
| Overkill | a main weapon in the second place | loadout, `guns()` |
| EOD | blasts and fire −40 %, sign for explosives within 10 m | `hurt()`, HUD |
| Tactical Resistance | blindness and stun fade twice as fast | `pkFade()` |
| Ghost | after .35 s of movement: hidden from UAV, portable radar, motion, wall and heartbeat sensors, listening post | radar, `devices.js`, `gear.js` |
| Engineer | sees equipment within 14 m; hold use within 3.2 m, 1.6 to 5 s | `perk_rules.js` |
| Cold-Blooded | hidden from machines beyond 5 m unless he fired within 1.6 s; not warm; no heat seeker | `spot()`, `near()`, `lockOf()`, thermal picture |
| Tracker | footprints for 7 s within 30 m; enemies in plain sight brighter through night vision | `perk_view.js` |
| Hardline | one elimination less, never below 2 | `need()` |
| Signal Interference | reports on him and teammates within 12 m: up to 4 m off on each axis, half as long; EMP −40 %, marks −50 % | radar, `blip()`, `pkFade()` |

## Rules worth knowing

- **Fast Hands and the hurried reload.** Pressing twice throws a begun magazine away and is quicker already. Fast Hands adds nothing to that.
- **Tactical Mag.** The rounds stay in the same list as before, only counted anew, so nothing can be paid back twice. The hurried reload loses nothing with it, and is no quicker. Loose rounds (shotguns, revolvers, launchers) keep their own way; live rounds emptied from a revolver come back.
- **Ghost and Signal Interference.** Ghost: not found, but only on the move and only by simple devices. Signal Interference: found, but wrongly and briefly, at any time.
- **Cold-Blooded and Tracker.** A cold enemy stays dark through night vision. His footprints are there all the same.
- **Hacking.** One person at a time. It ends when the key is let go, he dies, goes too far, or loses sight of it. Points once for each thing. Nothing that flies or is steered: UAV, helicopters, carts, drones, missiles.

## Presentation

Now: a rack of cards. 1944: a requisition form with numbered lines, typewriter letters, stamp, items of the time. 2061: a honeycomb with a read-out. Each has its own signs, item names, words and sounds. One choice serves all three.

The slots are a box of three at the foot of the left column. In the loadout this follows the reference picture: under tactical and lethal, rewards beside it, names and descriptions to the right. The references of the main screen show no perks, so its place there is our reading.

## Saving

`opt.pk` = `{ mob, com, rec }`. Saved loadouts carry `pk: 'boots.fast.eod'`. Older saves have none: the places are empty and the match plays as before. A saved loadout without `pk` leaves the present choice alone.

## CAREER

The page behind the level: player and weapon level, statistics, the last 20 matches (`st.hist`), unlocks. All of it is counted on this device. An online rank needs a server and is said to be missing.

## Limits

- **No online play in ARENA FPS.** Choices are checked inside the rules and fit into one short word (`pack`, `unpack`), and everything that changes hands happens there. No second player has ever been connected, so nothing is claimed about synchronising.
- **There is no fall damage in this mode.** Mountaineer softens the landing shock of the view instead.
- **Guns do not jam in ordinary matches**, only on the firing range. The jam part of Loaded & Prepared works there; the parts for tiredness and slips work everywhere.
- **Bots have no perks.** `botKit` may return `perks` for one; nobody does.
- **Bots do not hear footsteps.** Covert Movement makes them come to look less often. Quieter steps for human ears wait for online play.
- Cold-Blooded against thermal sights and Tracker against Cold-Blooded need an enemy with perks, so today only tests meet them.
- No perks in Gun Game, courses and training. Maps without gravity: sprint, weapon and recon perks work; sliding, climbing and stances do not exist there.
