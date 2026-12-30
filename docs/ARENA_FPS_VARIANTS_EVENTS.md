# The same arena, another day (v2.3) — built 30 Dec 2026
Universe: `PCM_REALISM_ARENA`. Adds to `ARENA_FPS_EVENTS.md`; the arenas themselves are not rebuilt. With everything set to "as built" and "none", every arena is the same box for box (checked for all 88).

## Arrangements
Worked out beforehand by `arsenal/tools/arena_variants_make.mjs` with the game's own collision and paths, stored in `variants_at.js`, put in by `variants.js`. Always in pairs, one for each side.

| | arenas | what changes |
|---|---|---|
| ORIGINAL | 88 | nothing |
| FORTIFIED | 82 | cover in open ground, some doors boarded up. A door is boarded only where the room behind keeps two ways that share no narrow place |
| BREACHED | 66 | some breakable walls are down already, openings through plain walls where the way round is 12 m or longer |

In all: 1,342 pieces of cover, 180 boarded doors, 184 walls down, 102 new openings. None within 5 to 9 m of a start, none that lets one start look at the other.
As built only: BOXYARD-size `chaos`, the two stations without weight, `aftershock` (it changes by itself), the train. `orbit` has only BREACHED.

## Condition, light and weather of the day
* Condition: intact · battle damage · abandoned · burning. Only to look at; nothing of it is solid. Not under water, in space, in the simulation or on the sea platforms of NEXUS.
* Light and weather: as it is · sunset · overcast · rain · fog · dust · heavy snow, each only where it fits the place. Night is a setting of its own, as before.
* Settings: rules of the match. Each can be fixed or left to chance; left to chance, about a third of the matches keep each part as built.

## Events that are new
| event | where | what it does |
|---|---|---|
| ARTILLERY BOMBARDMENT | 66 open arenas | up to six shells, each with a ring of its own 3 s before. Never within 15 m of a start or on a goal, only where one can get away. Leaves everybody at least 16 health, breaks what can be broken, smoke for 9 s |
| EMP BLACKOUT | 77, not 1939–45 | lamps out, sparks, radar of both sides blind for 5 s |
| FIRE OUTBREAK | 78 | up to four fires at vehicles, chests or walls. Hurts everybody alike down to 20 health, thick smoke that computer players cannot see through either |
| GRAVITY MALFUNCTION | 11 futuristic arenas | falling takes longer: a jump goes 4.9 → 7.6 m, but hardly higher (1.42 → 1.58 m), so nobody leaves the arena. Thrown things float further |
| EMERGENCY EVACUATION | 50 with doors | doors with a green lamp stand open, those with a red one are barred until it is over. Every start keeps a way to every goal |
| LOW FLYOVER, better | under open sky | three bombers (1939–45), jet or helicopter (modern), carrier (NEXUS), a path of its own for each arena, a shadow on the ground |

A moving train is in RUNNING BULLET, the only arena with a line to run on. No other arena has tracks through it that are free, so none was given a train.

## How much of it
Rules of the match › events: none · low (rarely, only weather, aircraft and parcels) · standard · high (often, stronger, sometimes two at once, never two that hurt or move). About 4 · 6 · 9 in ten minutes. Old saves mean standard.

## Tested
* `arena_variants_check.mjs`: all 236 arrangements built, every start reaches every goal, a body fits through every opening, 25 s of play with nine computer players each: nobody outside, nobody inside anything. Eliminations in that time: 9.35 as built, 9.20 fortified, 8.89 breached.
* `arena_events2_check.mjs`: every new event in every arena that can have it (900 checks): 315 shells, 227 fires, 593 doors, nobody dies of any of it, nothing stays behind.
* `frontend/tests/arena_vary_test.py`: menu, match, small map, pictures, in emulated Chromium.

**Not done:** real phones, Safari, Firefox, a real graphics card, a match between people, listening to it. The announcer has no line for artillery and gravity; the other three use lines that were there.
**Limits:** arenas made of curved outlines get few openings, because only straight plain walls can be cut. No new roofs, stairs or tunnels were built for the arrangements. Shells do not change where one can walk.
