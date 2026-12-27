# Insertion: how a squad gets into an arena (v3.88)
Universe: `PCM_REALISM_ARENA`. Realism (legacy), Brawl and the campaigns are untouched.

## What was there
* `arena_show.js`: loading screen with a picture, then one to three camera moves over the map, then the camera into the player's eyes. `deploy.js`: five short arrivals (rope, truck, on foot, parachute, just there), 2–6 s, seen from outside only.
* Starts: each player took a starting place of his side by himself, so a squad could stand 30 m apart.
* No ring or round frame was found in the present introduction or loading screen of ARENA FPS. The round things near it are the minimap of the old HUD style and touch buttons; they were left alone. The old presentation was replaced as a whole.

## What is there now
| Part | Where |
|---|---|
| both sides start as a group, five formations, places checked for walls, ground, outline, sight of the enemy | `src/arena/squad.js` (`M.starts`, `M.form`, `M.formUp`) |
| which way is possible from which start, choice, the film itself, handover | `src/arena/insert.js` (`planInsert`, `createInsert`) |
| helicopter, truck, armoured carrier, tank, boat, cargo aircraft; all hollow, with seats | `src/arena/insert_models.js` |
| words, sound, skipping, looking round, memory of the last ways | `arena_show.js` (`sequence`) |
| operation, day, place, sector, local time by day and night, grid | `arena_ops.js` |
| radio lines, in step with the pictures | `announcer.js` (`insert`), `voice/lines.js` |

Ways: fast rope, air landing, truck, armoured carrier, tank riders, boat, on foot from behind cover, parachute from a cargo aircraft (green and red jump lights, ramp opens, signal, green light). Whether there is room is worked out from the solids of the arena each time: a clear sky, a clear disc for the rotor, a road 3 m wide over level ground for at least 15 m, open water up to a quay. Nothing had to be rebuilt in the arenas for that. Arenas under a roof have only the way on foot, from five starts; wheels are ruled out on ROOFTOPS and AURELIA, everything but walking on ORBITAL.

One sequence: the squad waits (player's eyes, he can look round) → the transport from outside with the name of the place → last look from inside → off and to the places → into the player's eyes. 17–24 s. In the settings: off, short, full for the first three matches on a map and short afterwards (default), always full, always long (with views of the map). Space, Enter, Esc, E, F or the button skip. Less motion wanted: still pictures as before.

The match does not run meanwhile. It stands at 0:00 with its three seconds of countdown untouched, so watching or skipping changes nothing. The transport then leaves on the way it came; it has no body in the match.

For tests: `window.ARENA_INSERT = { way, a, seed }`. A way is added with one line in `WAYS`, one `fit` function and one block in `createInsert`.

## Multiplayer
ARENA FPS is played against computer players on one device. There is no network match, so there is no waiting for others, no late joining and no synchronisation to test, and the screens do not pretend that there is: "squad ready n/n" counts the people who are really in the transport. What a network version would need is kept apart already: the way is chosen from a seed, the places come from the match, the film changes nothing in it.

## Limits
* More than six on a side: helicopter, vehicles and boat carry six, the others already hold the place. The cargo aircraft carries twelve.
* Transports are plain models with flat surfaces, not photoreal ones. Doors, ramp, rotor, wheels, tracks and turret move; hands do not grip the rope.
* The tank needs more room than the truck and is therefore rarer. Boats exist only where an outline ends in the sea near a start.
* The countries, towns and operations are invented, and the screens say so.
* Checked by program on every arena and by looking at pictures made without a graphics card. Not checked: real phones, Safari, Firefox, sound by ear, people playing.
