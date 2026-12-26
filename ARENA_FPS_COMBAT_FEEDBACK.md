# ARENA FPS combat feedback (v3.67)

Universe: PCM_REALISM_ARENA. Files: `arsenal/arena_feedback.js` (all of the presentation), `arsenal/src/arena/sim.js` (facts added to events that already existed), `arsenal/arena.js`, `arena_hud.js`, `proving.js` (use it).

## What was there before
| Part | Where | Now |
|---|---|---|
| shots, pellets, explosions, damage | `sim.js` shot / blast / hurt | unchanged numbers |
| armour | `streaks2.js` wear: vest (60% of a hit, 75 points) and heavy suit; dummies of the range | reported: `arm`, `brk` |
| eliminations, assists | `sim.js` kill | reported: `tags`, `dist`, `multi`, `as` |
| marks | one cross, white / yellow / red, from the event `mark` | drawn from `dmg`, seven shapes |
| direction | up to 4 red arcs, one for every hit | one for every attacker |
| list, points | rebuilt as HTML | fixed rows that are used again |

There is no online play in ARENA FPS. The match simulation on the device is the only authority; the feedback only reads its events and never sends anything back.

## Events
| Event | Meaning | Fields used |
|---|---|---|
| `dmg` | harm that was really done | `a` who, `i` whom, `hp` lost, `arm` taken by armour, `brk` armour broke, `head`, `up` upper chest of guns that have a bonus there, `from` place it came from or null |
| `mark` with `ent` | a device of the enemy was struck | `killed` |
| `kill` | out | `tags`, `dist`, `multi`, `as` (assists), `pts` |
| `assist` | the player helped | `b` whom |
| `hit` | own explosion | `from` |

Tags: `head long close boom equip thru rev back end obj`. `long`: from 45 m sniper, 38 marksman, 30 others, 22 pistol, 14 shotgun. `rev`: the one who took you out last, once. `back`: three times out without an elimination before. `end`: he had five or more in a row. `obj`: one of the two stood on the objective. No points hang on tags; points are as before.

## Rules of the presentation
- The events of one frame are gathered and shown once: one mark, one sound, `×n` for several people, small bars for pellets.
- A shot at somebody who has just come in and cannot be harmed makes no mark (it did before).
- Shapes differ, not only colours: strokes (body), strokes and side bars (upper chest), strokes and a chevron (head), corners (armour), corners that come apart (armour broken), the same strokes in red, longer and moving outward (elimination), upright cross (device).
- Direction: ahead one line, at the side a line with an arrow, behind two lines; dashed and blue when armour took most; a dotted ring when there is no direction (gas, burning).
- Sounds are made on the device from oscillators and noise, no recordings. An elimination is the sound of a case falling on a hard floor, once for each in a row. At most one hit sound every 45 ms, softer while the trigger is held. They go through the game's volume and mute.
- Heartbeat: seven beats after health falls under 35%, then quiet until healed.

## Settings (kept with the others in `pcmArena.opt`)
`hmOn hmS hmO hmC dirOn dirI dirT kfOn ntOn sndF lowA scrI fbCalm`. Defaults are in `FB_DEF`. The firing range uses the same marks, size, colour and sound level.

## Tests
`frontend/tests/arena_feedback_test.py`: 29 checks in an emulated Chromium. Not tested: real phones, Safari, Firefox, how the sounds are to the ear.
