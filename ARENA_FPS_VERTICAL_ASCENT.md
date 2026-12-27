# VERTICAL ASCENT (v4.03)

A race against the clock up one tower, 40 m square and 232 m high. The way winds round it nine times, one zone each time, so every lap passes 26 to 30 m above the one before. Whoever goes straight up in the right place leaves out part of a lap: that is what every shortcut is.

## Moves

They exist only here. An ordinary match does not run one line of them (`arsenal/src/arena/para.js`, checked).

| Move | How | Limits |
|---|---|---|
| Second jump | jump again in the air | one in each flight; holding the key is one jump |
| Wall run | jump at an orange panel, keep going forward | 1.75 s, 16 m at most; the next panel in the same flight is shorter; not twice on one panel |
| Kick off a wall | jump while running on a panel, or beside a blue one | never twice on the same panel in one flight, so one panel alone leads nowhere |
| Climb | walk into a yellow grating | grip lasts 6.5 s moving, 14 s hanging, and comes back on the ground |
| Line | aim at a blue hook, hold fire (or the aim button) | 27 m, nothing in between, 5 s |
| Sprint, slide, vault, pulling up | as everywhere | the jump key pulls him up at a ledge |

There is one movement controller. `move()` calls `para()` once a step; it changes the speed of the body and nothing else, so walls, steps and sliding stay the ordinary ones.

## Zones

| | Zone | From | Main way, s | Advanced, s | Hidden, s |
|---|---|---|---|---|---|
| 1 | LAUNCH PLATFORM | 0 m | 30 | 6.5 | 12.6 |
| 2 | WALL DISTRICT | 13 m | 32 | 13.6 | 16.4 |
| 3 | BROKEN SKYLINE | 39 m | 28 | 12.2 | 14.5 |
| 4 | GRAPPLE CROSSING | 66 m | 22 | 11.3 | 10.8 |
| 5 | INDUSTRIAL MAZE | 93 m | 35 | 11.9 | 17.4 |
| 6 | MOVING GAUNTLET | 120 m | 45 | 6.4 | 17.1 |
| 7 | VERTICAL COLLAPSE | 147 m | 31 | 9.9 | 12.0 |
| 8 | FINAL ASCENT | 176 m | 33 | 8.5 | 17.4 |
| 9 | THE SUMMIT | 206 m | 25 | 16.6 | 6.9 |

Seconds are the pilot's, who makes no mistakes. An advanced or hidden way replaces only part of its zone, so the columns do not compare directly. Against the same stretch of the main way every hidden one is 2 to 16 s quicker (66 s together) and no advanced one is slower. Eight of the hidden ways go through the tower: a dark opening with a small orange lamp beside it.

36 checkpoints, four in each zone; any later one counts, so a shortcut never misses one. The finish is only the last. A fall is 15 m below the last checkpoint: back to it, clock running. 18 hidden discs, 8 tasks, a list of the ten best times, splits, and a ghost of the best run. Zones that were reached can be practised without a time.

## Checked

- `node arsenal/tools/arena_ascent_check.mjs`: every move alone; every checkpoint, hook and disc; all 27 ways walked with a player's keys in the real movement; the whole tower in one go, 276 s without a fall, and the same keys again in the real match; shortcuts against the main way; no checkpoint that traps; ten minutes of random keys (never lost, never inside a wall, never at the end by chance); nothing of it in any other map or mode.
- `frontend/tests/arena_ascent_test.py`: the same run through the page itself up to the result; keys, mouse, phone buttons, falling, ghost, saved times, practice, an ordinary match beside it.

## Not known

- **How long a first run takes.** The aim was about 20 minutes. Only the pilot has climbed the tower. Bronze is 25, silver 15, gold 10 minutes; these are guesses.
- How it feels, and how smoothly it runs on a real phone. Everything ran in an emulated browser with a software renderer.
- There is no online play in ARENA FPS, so a race is against one's own ghost and times.
- No gamepad: ARENA FPS has none anywhere.
