# ARENA FPS: moving in every direction (v3.54)

ARENA FPS and the firing range. REALISM, Brawl and the campaign are unchanged. Rules: `move()` in `arsenal/src/arena/sim.js`.

| | |
|---|---|
| C | crouch; at a run a slide in the direction of the run. A tap is a whole slide, holding and letting go ends it early |
| Ctrl | lie down or get up; at a run a dive in the direction of the run, landing lies down |
| Shift | tactical sprint, now in every direction |
| Phone | crouch button: tap crouches or slides, twice quickly dives or lies down, held while standing lies down |

* Speed: ahead 7.2 m/s, sideways 92 %, backwards 82 %. The same for computer players.
* Slides carry on downhill, die early uphill, go further on snow and less far on sand.
* Dive: about 5 m, 0.4 s in the air. Nothing can be fired or aimed until just after landing; about half a second before he can get up. A held aim comes back by itself.
* Lying: 1.6 m/s, eyes at 0.4 m, hit in head, trunk and legs where they lie, a third less climb, bipods work. He cannot get up where there is no room.
* All keys can be changed. Slide keeps a key of its own, empty by default. Keys somebody had changed stay as they were: if Ctrl was given to something else, lying down has no key until one is chosen.

Not done: computer players do not lie down or dive. The player's own body is not drawn lying. Tests: `node arsenal/tools/arena_move_check.mjs` (11), `frontend/tests/arena_omni_test.py` (7), emulated Chromium. How it feels has not been judged by a player.
