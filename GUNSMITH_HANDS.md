# First-person hands (v3.24)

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

## v3.24: why the hands still looked stiff, and what was changed

**Findings before the work**

| Possible cause | Finding |
|---|---|
| Fixed poses | Yes. Between two actions the pose was one fixed vector per weapon; only the renewed hold every 5–10 s changed it |
| Blending | Solved in 3.22 (two filters per joint, springs for position) |
| Finger articulation | Present, but all pressure changes were tied to the trigger |
| Wrist | Glued to the gun, forearm always at the same angle to it. **Main cause** |
| Arm IK | Correct, but without weight: the elbow only followed a filtered direction. **Main cause** |
| Contact targets | Sound; not changed |
| Timing | Sound; not changed |
| Secondary motion | Almost none. **Main cause** |

**Implemented** (`alive`, `swing`, table `CAR` in `arsenal/src/range.js`)

| What | Reason for the movement |
|---|---|
| Grip pressure as a spring, fingers with different shares | shot, aiming, sprint, the other hand being away, breath |
| A hand that comes back closes too hard, then settles | arrival after a reload or a look |
| Front hand takes a slightly different place (up to 0.9 cm along the handguard, turned with it) | renewed hold. It returns to the exact place before aiming or firing. Not on pistols or on a separate foregrip |
| Elbows trail, swing past, and are pushed by a shot (up to 8 degrees) | movement of the gun, recoil |
| Elbows rest at a new angle after each renewed hold and rise with the breath | posture |
| Nine sets of values: pistol, SMG, assault, battle, marksman and sniper rifle, shotgun, machine gun, launcher | weight and way of holding |

Revolvers use the pistol values. Limits: the wrist is never bent further by this than about 65 degrees, the swing fades when the forearms come close, limbs keep their length, reduced motion switches all of it off.

**Performance.** The skin is only bent again when a joint moved by more than 0.002 rad or the forearm by 0.003: about 115 of 600 pictures at rest instead of all that were marked before. Not measured on a real phone.

**State of the work**

| | |
|---|---|
| Implemented | everything in the table above |
| Tested by program | `hands_life_test.py`, `hands_test.py`, `reload_hands_test.py`, `gunsmith_arms_test.py` in emulated Chromium |
| Looked at | still frames and a before/after film of M4A1, AWM and Glock 17, by the author only |
| Not verified | whether it feels natural to people; real phones; every one of the 400 guns by eye |

**Remaining.** Shoulders do not move on their own. Fingers are not checked against the gun while they travel. The magazine, mechanism and cartridge looks use the same new layer only through the firing hand's pressure and the elbows; their own finger movement is as in 3.21–3.22.
