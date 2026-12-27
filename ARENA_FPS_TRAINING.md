# Arena FPS: movement training

ARENA FPS → ฝึกการเคลื่อนที่: lessons, the facility to walk about in, timed trials.

| File | |
|---|---|
| `arsenal/src/arena/camp.js` | the map `camp`, 14 lessons, the examination, 7 trials, what counts, and each one's own way through (`pilot`) |
| `arsenal/src/arena/camp_view.js` | boards, heights on the openings, floor marks |
| `arsenal/arena_train.js` | menu pages, the panel, results, saving |
| `sim.js`, `play.js`, `arena.js` | mode `train`: a match without opponents, clock, streaks or events |

**No second set of movement rules.** Every step is made by `move()` in `sim.js`; nothing in the training changes a number. The Parkour mode is not touched.

## Movements found in the game, and their lessons

| Movement | Lesson |
|---|---|
| running, sideways, backwards, acceleration | 01 |
| tactical sprint with its stamina | 02 |
| jump, air control, landing, forgiveness at edges | 03 |
| crouching, staying down without room | 04 |
| slide, pause between slides, getting up | 05 |
| slide jump | 06 |
| prone, crawling | 07 |
| dive onto the ground and its recovery | 08 |
| supine slide | 09 |
| vault low, middle, high; across long things on the hip | 10 |
| climbing 1.5 m and 2.2 m, dropping down | 11 |
| slower while aiming, weight of the weapon | 12 (shows the speed that was reached) |
| several in a row | 13 low, 14 high, examination |

Not taught, because the game has no such movement: wall running, double jump, leaning, swimming. Mentioned in no lesson of its own: pulling up onto a freight container (2.6 m, two stand in the yard), sliding downhill (the yard has a ramp).

## How a lesson goes

What it does and when to use it → the instructor runs it in the same lane (H shows it again) → the pupil does it, step by step → each step is checked while it happens: posture through the whole opening, take-off and landing place, kind of vault, distance at the right speed. Reaching the end does not count; a wrong movement brings him back to just before that place. Score: 100, less 12 for each new try and a little for time over par. The keys shown are the player's own bindings; on a phone the button lights up.

Trials and examination: a wrong or missed movement adds 4 s. Best times stay in the saved data of the mode (`tr`), next to everything that was there.

## Openings

1.30 m crouch or slide · 0.85 m prone · 0.56 m only on the back. The walls between the lanes are real; nothing invisible stands in the way.

## Checked

`node arsenal/tools/arena_camp_check.mjs`: every lesson, trial and the examination run through on the rules by its own way (22 checks). `frontend/tests/arena_train_test.py`: menu, keys, instructor, wrong ways refused, all of them again in the real match in a browser, saving, free walking, an ordinary match afterwards, phone layout (15 checks).

Limits: times for medals come from the pilot, not from people; they may be too easy or too hard. No spoken instructions. Never played on a real phone.
