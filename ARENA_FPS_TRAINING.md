# Arena FPS: combat training facility (v3.95)

ARENA FPS → ศูนย์ฝึกรบ → หลักสูตรฝึก.

## Why it was in pieces before, and what changed
The movement facility of v3.91 had fourteen lanes side by side, all beginning at the same edge, and a separate examination. Finishing a lane ended nowhere, so every lesson had to **put** the pupil at its start. Now every second lane runs the other way and a room joins each lane to the next, so the way itself leads on. Weapon hall, range, equipment ground, exercises and qualification follow behind the last lane, joined by doors and roads. The old obstacles and lessons were kept, in the same order.

One map (`camp`, 168 × 102 m), one match, no loading in between:
briefing → 14 movement lanes → wall run and thruster lane → weapon hall (3 rooms) → firing range (77 m) → equipment ground → street and rooms → mobility and weapon exercise → open yard → qualification (4 legs) → debrief.

| File | |
|---|---|
| `arsenal/src/arena/camp.js` | the place, 33 lessons in 7 parts, qualification, 7 trials, what counts, grades, pilots |
| `arsenal/src/arena/camp_view.js` | boards, heights, distances, arrows |
| `arsenal/arena_train.js` | page and debrief, the panel, the way to the next lesson, saving |
| `arsenal/src/arena/play.js` (`hands9`) | tells the lesson what the hands do, hands out weapons and equipment, shows a reload or aim once |
| `facility.js` | targets, hits and accuracy: the ones of the firing range |

**No second set of rules.** Movement is `move()` in `sim.js`, shots, reloads, stoppages and throws are those of the match. No number was changed. Walls and thrusters (`aero.js`) are switched on only on their lane.

## Lessons
| Part | Lessons |
|---|---|
| Basic movement | walk and turn, tactical sprint, jump, crouch, slide |
| Advanced movement | slide jump, prone, dive, supine slide, vault, climb, weapon and speed, low chain, high chain, wall run, thruster jump |
| Weapon handling | pick up, swap, inspect, strike · hipfire and sights · fire modes and recoil · reload with the magazine kept, dropped, empty, broken off · stoppage, shells one by one, stop halfway · workbench |
| Marksmanship | plates and head · walking and running targets · firing while walking, after a run, after a slide · 50 and 70 m, crouched or prone |
| Equipment | grenade · flash and smoke · mine, set off by a shot |
| Combined | A street · B rooms · C mobility · D weapons |
| Qualification | 15 tasks on four legs |

Not taught, because the game has none: double jump without thrusters, leaning, swimming, controller input (there is no gamepad support). Only told in passing: belt-fed and other special reloads, launchers, streaks, night vision (works in night arenas only). Attachments are met at the workbench, not one by one.

## How it goes
* Watch, practise, test. Movement lessons: the instructor runs the lane (H again). Aiming, fire modes and reloading: the pupil's own hands show it once on request. Other weapon and equipment lessons have the description only. The last task of most lessons is the test: no keys are shown.
* Keys shown are the player's own bindings; on a phone the button lights up.
* A lesson done, an arrow and a distance lead on. The next begins when he gets there. In a lane a wrong movement still brings him back to just before that place.
* **Repeat**: one lesson, one part (it ends after its last lesson), or everything, from the page, the pause menu or the debrief. He is put at its physical start; the place is not loaded again, other results are not touched.
* **Grades** S, A+, A, B, C only from repeats: 100, less 12 for each mistake, a little for time over par, and for accuracy below 80 %. Trials with medals stay optional.
* Saved in the mode's data under `tr`: `l` lessons (score, best time, accuracy, best repeat), `b` trials and qualification, `at` where he was. Results from v3.91 stay and count as graded.
* Spoken instructor lines (English, synthetic, Piper/LibriTTS CC BY 4.0) can be switched off under Announcer.

## Checked
`node arsenal/tools/arena_camp_check.mjs` (28): every movement lesson, trial and the qualification by its own way; every lesson can be reached on foot from the end of the one before; targets are seen from where one stands.
`frontend/tests/arena_train_test.py` (22), in an emulated browser: 16 lessons in one walk without being moved; all weapon, range and equipment lessons with the real weapons through the game's own functions; exercises and qualification (dummies felled by the test, exercise B only in part); repeat, grades, saving, one part alone, page over the running match, an ordinary match afterwards, phone layout.

**Not checked:** played by a person, on a real phone, with sound. Par times and medals come from the pilot and may be too easy or too hard.
