# COLLAPSE: OPERATION AFTERSHOCK (v4.22)

Map key `aftershock`. 69 × 57 m (LOWTIDE 92 × 68, DISTRICT smaller), made for the usual 7 to 11 people. São Paulo; the operation OP-277 is invented.

## Files
| File | What |
|---|---|
| `arsenal/src/arena/maps15.js` | the map, and for each part its solids before and after |
| `arsenal/src/arena/ruin.js` | rules: damage, clock, warning, fall, new solids and ways, water, state to send |
| `arsenal/src/arena/ruin_view.js` | the pictures, worked out from the state |
| `arsenal/arena_ruin.js` | warning on the screen, sirens and sounds |

Reused: breakable walls and glass (`pieces.js`), smoke for the dust, blackout (`events.js`), swimming (`swim.js`).

## Places
Central tower (three floors to fight from), construction zone (west hall), industrial plant (east hall), transit terminal (sunken hall in the south), flood channel (north), service tunnel (under everything), streets, two corner houses. Both sides are mirror images in shape; the look differs.

## What falls
| Part | By itself after | Warning | Before → after |
|---|---|---|---|
| Floodgate | 92 s | 5 s | dry channel → 2.5 m of water to swim in; north door of the tunnel shuts |
| Crane (west), chimney (east) | 128 / 131 s | 4.5 s | open street → a wall of cover; a breach and a ramp to the upper floor of the corner house |
| Footbridge | 165 s, or with the tower | 4 s | links the two halls → its ends hang down as ramps |
| Tower | 195 s | 10 s | firing positions → climbable rubble and a shaft into the tunnel |

Damage brings each down sooner, but not before a minimum time (tower 60 s). The tower takes about 13 rockets. In Search & Destroy the times are 40 % and everything stands again each round.

**Fairness:** nobody dies from a fall, whoever would end inside something is set beside it, nobody spawns where something is about to come down, computer players run away.

## Ways
Two nets are laid when the match is made (all standing, all down) and joined, so any of the 32 combinations can be switched on in two or three milliseconds.

## Network
There is **no online play in the game**, so nothing is synchronised and nothing was tested online. What is ready: `M.rnState()` gives the whole state in about 170 bytes, `M.rnSet()` brings another copy of the match to the same solids, ways and water (tested 143 times through one match). Still to do when online play exists: an authority that owns the clock and damage, sending the state on change and to late joiners, and correcting players whose ground went away.

## Tests
- `node arsenal/tools/arena_ruin_check.mjs`: 23 checks. All 32 combinations: every start and goal reachable, equally far for both sides, nobody shut in; 300 people under the falls; six modes.
- `frontend/tests/arena_ruin_test.py`: 18 checks, desktop and phone size, day and night.
- Frame cost in the software renderer, medium quality (13 pictures a second there, only good for comparing): COLLAPSE 72 ms, LOWTIDE 69 ms, DISTRICT 60 ms; 158 draw calls. Not measured on a phone or a real graphics card.
