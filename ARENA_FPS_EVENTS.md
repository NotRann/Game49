# Battlefield events (Arena FPS) — built 26 Dec 2026
Universe: `PCM_REALISM_ARENA`. Nothing of PCM Original, Realism (legacy), Campaign or Brawl uses this.

**State of things: the system is finished and tested, but no map of the game has events yet.** A map without `events:` gets no manager, no extra object and no extra work; `arena_events_check.mjs <old copy>` plays all of them against the version before and finds every step identical. The first maps to use it are to come.

| file | what |
|---|---|
| `arsenal/src/arena/events.js` | the rules: catalogue, lifecycle, choice, limits, effects on play |
| `arsenal/src/arena/events_view.js` | the picture: rain, fog, sky, lightning, zones, water, moving parts, lamps |
| `arsenal/arena_events.js` | the notice on the screen, sounds, panel for developers |
| `arsenal/src/arena/evlab.js` | EVENT YARD, a bare yard where all are allowed; in no list of maps |

## Life of an event
inactive → preparing (is there room? nobody is told yet) → warning → activating → active → ending → recovery → completed.

## What there is
| id | effect on play |
|---|---|
| rain | shorter sight, footsteps harder to hear |
| fog | about 25 m of sight, for bots as well |
| storm | rain, darker, wind moves smoke, gas and small drones, radar out for 3.2 s after each flash for both sides |
| power | lamps out, red emergency lamps where the map has `lamps` |
| surge | water in the places in `flood`: slower walking (×0.7), no damage |
| slow | grenades and rockets fly slower in the marked zone. Bullets do not |
| hold | doors in the marked zone stand still |
| shift | moving parts of the map: turn, lift, wall |

## Giving a map events
`events: { weather, temporal, architecture: 1, head, grace, every: [a, b], max, wind, pool: [{ id, w, at: [s], when(M), set }], zones, flood, sets, lamps }`. Only what stands in `pool` and has its category allowed can come. `at` = fixed times, `w` = weight of the draw, `when` = condition. `arenaEventFits(map, id, mode)` says why something is not possible.

## Limits that always hold
Grace at the start; a gap between two; own cooldown; a maximum at once; partners only from `with`; nothing begins that would not end before the round does; a new round starts in calm air; nobody comes into the match in water or on a moving part; moving parts wait when somebody is in the way; bots get new routes for the new arrangement. The match rule "events" turns them off (shown only for maps that have them).

## For developers
With the developer console on: menu of the arena → "ลานทดสอบเหตุการณ์", then pause → events panel: list with reasons, start, only warn, duration, strength, end, stop at once, state. Ordinary players see neither button.

## Tested, and not
Automatic: `node arsenal/tools/arena_events_check.mjs` (rules), `frontend/tests/arena_events_test.py` (page, desktop and two phone sizes in emulated Chromium, screenshots looked at). **Not done:** real phones, Safari, Firefox, a real graphics card, listening to the sounds, a match between people. To try by hand: is fog fair at long range, is a flash comfortable with "calm" on and off, does the frame rate hold on a phone in a storm.

## Every arena has events (v3.84)
* `events_maps.js`: a list with names of its own for each of the 21 older arenas; `maps4.js`: TEMPEST, PARALLAX and FRACTURE say theirs in their own record. On top of that all arenas share `ANY`: a supply drop that belongs to nobody and a low flyover (both only under an open sky).
* New kinds: sandstorm, blizzard, ashfall, dark sky, steam from several places (hides, computer players cannot look through it), low flyover (covers footsteps for seven seconds), neutral supply drop (opening takes everybody the same 2.6 seconds; the reward follows the usual rules, kills made with it count for no further reward), crane (a container is set down across a lane and taken up again).
* An arena may give an event its own name, words and strength: `{ id: 'storm', n: 'พายุสุริยะ', env: { flash: 1, elec: 1 } }`.
* Places for cranes come from `arsenal/tools/arena_hook_find.mjs`: free ground, no start, goal, pad or low way near, and every start still has a way to every goal.
* Eight new announcer lines in three voices, synthetic like the others. Nobody has listened to them yet.
* Checked for all 24 arenas (`arena_events_check.mjs`, 71 checks): everything in a list can happen, water spares starts and goals, every arrangement keeps a way to every goal, and in seven minutes with events at more than twice the usual rate nobody ends inside anything.
* Off: rules of the match › events.
