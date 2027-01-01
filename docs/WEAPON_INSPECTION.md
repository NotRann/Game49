# Weapon inspection (v2.54)

One state, `inspect`, in `arsenal/src/range.js`. `inspect(kind)` starts a look, `stop()` or any action breaks it off.

| kind | look | made by |
|---|---|---|
| 0 | standard, an order of steps per weapon | `profiles.js`, `inspect.js` |
| 1 | magazine, by what is in it | `inspect2.js` magSteps |
| 2 | working parts by hand | `inspect2.js` mechSteps |
| 3 | one cartridge | `inspect2.js` cartPlan |
| 4 | empty gun | `inspect2.js` emptySteps |
| 5 | cut open | `showcase_plan.js` planCut, `showcase.js` |
| 6 | in pieces | `showcase_plan.js` planPart and layout, `showcase.js` |

A tap picks 0, or 4 when the gun is empty. Further taps go on to 5, 6, 2, 3. Holding the key goes to 5, and from 5 to 6.

**Cut open.** A clipping plane takes the near half off the shell of the real model. The inner parts are simplified shapes, chosen by the kind of action (`mech.js`) and sized to the gun. They are decoration, not a description of a real mechanism. With a round in the chamber the action is only drawn part of the way.

**In pieces.** `layout()` pushes each piece in its direction until, seen from the side, it overlaps nothing. Ten styles; some weapons have a fixed one, the others get one that suits their class.

**Putting back.** `undo()` writes back the stored position of every piece before the next step of the animation, `apply()` moves them after it. So a look can end at any moment.

**Online.** The word `lk` tells the server which look began or ended; it passes `insp` on, at most one each .3 s. Others see the gun lifted and turned (`arena/look_hold.js`), not the inner parts. A player who joins meanwhile does not see a look that is already running.

## Which weapons have what (543 entries)

- Empty: every weapon with ammunition, 499.
- Cut open: every gun except launchers, the crossbow, Torque 35 and the paired Akita Akimbo.
- In pieces: 488. Not: blades, Akita Akimbo and launchers that are one piece (RPG-7, Javelin and nine more).

## Checks

`frontend/tests/gunsmith_showcase_test.py [every n-th]`, `frontend/tests/arena_inspect_test.py`, `online/dev/net_look_test.mjs`, `tools/perf/inspect_cost.py`.

Cost in a match, software renderer, 960 x 540, to compare only: 139 draw calls before, 149 cut open, 148 in pieces, 139 after; no growth after thirty looks.

Not tested on a real phone.
