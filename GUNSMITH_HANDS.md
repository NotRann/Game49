# First-person hands (v3.22)

Code: `arsenal/src/hands.js` (one skinned hand, 16 joints), `arsenal/src/range.js` (`ease`, `squeeze`, `regrip`, `pressing`). Tests: `frontend/tests/hands_test.py`, `reload_set_test.py`.

| What | How |
|---|---|
| No jumps | When a hand's goal changes suddenly, the difference is kept and dies away like a damped spring that starts with the hand's own speed. Free reaching is limited to 4 m/s |
| Soft fingers | Two filters in a row per joint. Closing runs from first finger to little finger, opening the other way |
| Loose wrist | A hand between two holds trails its movement by up to 15 degrees. On a hold it is exact |
| Trigger finger | Squeezes for each shot, stays back while the trigger is held, lets it reset. The other fingers press a little harder |
| Renewed hold | At rest, every 5 to 10 seconds, the fingers of one hand lift and settle one after another. Never while aiming, firing, reloading or with reduced motion |
| Magazine release | The finger (or left thumb) is solved onto the control of each weapon once, then follows it while it moves. The hand shifts only as far as it must |
| Cartridge | Thumb and first finger close to the thickness of the round |
| Right middle finger | Closes under the trigger guard instead of pointing along it |

**Limits.** Arms are two straight parts with a fixed length and are never stretched. Fingers are fitted to the weapon at the holds, not checked against it on the way, so a finger can pass through an edge for a few frames. Magazines on top or on the side (P90, FG 42 and others) have no separate release in the model. Whether it looks natural was judged from still frames only: nobody has watched it on a real phone yet.
