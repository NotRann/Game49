# THRUST YARD: wall running and the thruster pack (experiment)

A place of its own for two new movements. Nowhere else do they exist. Entry: the arena list (`สนามทดสอบแรงขับ`), or ARENA FPS → ฝึกการเคลื่อนที่ → ลานแรงขับ, alone and without a clock.

| File | |
|---|---|
| `arsenal/src/arena/aero.js` | the rules, all numbers (`AERO`), ways of the computer players |
| `arsenal/src/arena/maps10.js` | the arena |
| `arsenal/src/arena/aero_view.js` | panels, packs on the back, flame, dust |
| `arsenal/arena_aero.js` | fuel bar, sounds, switches, test panel |

**One movement controller.** `move()` in `sim.js` calls `aero()` once per step in the air; it changes the speed of the body and nothing else. Only an arena with `aero: 1` has it, and only solids marked `wr: 1` can be run along.

## How it plays

**Wall:** jump at a sea-green panel at a run, keep forward pressed. Left and right alike. At most 1.7 s on one wall, 9.2 m/s, slowly sinking towards the end. Jump pushes away; crouch or letting go of forward drops. The same wall does not take you twice before you touch the ground or another wall; each further wall without ground lasts 18 % shorter. Touching panels count as one wall.

**Pack:** jump, then jump again in the air. A push up and where the keys point; hold for longer. 34 % fuel to light it, 50 % per second while it burns. Once in the air, a wall gives it back once. Fuel returns on the ground after 0.6 s, 50 % per second. A press just above the ground after it has been used counts for the next jump.

## The arena (132 × 96 m, two turned halves)

A wall course on the fence, five panels left and right with a rest in the middle · B tower yard, decks from 3 to 7.5 m and a lift shaft to 9.9 m · C two houses with roofs and a board across the lane · D works with walkways, beams, containers · E open floor with free-standing panels and the test stand. All hardpoints can be reached on foot.

## Settings

Switch for both movements (next match), lean of the view: none, half, full. With the developer console on: a panel with state, wall and why a wall is refused, fuel, speed, height, chains; sliders for ten numbers. Those are not saved.

## Computer players

28 ways through the air, each proved three times by the check. In a fight they also light the pack now and then. When one goes wrong it becomes longer for all of them.

## Checked

`node arsenal/tools/arena_aero_check.mjs` (37) and `frontend/tests/arena_aero_test.py` (18, real keys and a phone layout in an emulated browser).

Limits: there is no online play in ARENA FPS, so nothing is synchronised or checked by a server. Nobody has listened to the sounds or played it on a phone. Numbers are a first proposal.
