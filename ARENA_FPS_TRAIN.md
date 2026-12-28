# ARENA FPS: the moving train (RUNNING BULLET, v4.39)

- **Rules** `arsenal/src/arena/train.js`. The carriages stand still in the arena; the line (7200 m round, 13 to 31 m/s) runs past them. Position and speed follow from the match clock alone, so everybody who has the same clock sees the same bridge at the same time.
- **Hazards** Low gantries, signs and tunnel beams pass over the roof. A horn sounds 5 s before, the screen (`arsenal/arena_rail.js`) counts down. Standing: hurt and thrown back along the roof. Crouched, prone or on the free side: nothing. Computer players crouch too.
- **Falling off** is death; there is no ground beside the train.
- **Carriages** `maps22.js`: eight, each played inside and on its roof, sliding doors that open by themselves.
- **Picture** `train_view.js`: land in pieces of 100 m, tunnels (dark inside), stations, a bridge, the swaying of the cars.
- **Way in** `rail_in.js`: the squad sits in the crew seats, the leader looks at his watch, "It's time.", each takes his own weapon out of his bag, ready, up, to the places the match has given. Can be left out like every other. The side that starts in the locomotive has no such film (the player is always on the side with the seats).
- **Operation** OP-281 RUNNING BULLET, after OP-279/02, new in 4.39. Invented; the place is real, the train is not.

Checks: `arsenal/tools/arena_train_check.mjs`, `frontend/tests/arena_rail_test.py`.

Not done or not tested: online play does not exist; nobody has listened to the new sounds; no real phone; no slide or crawl shortcuts (low ways) on this map; the announcer has no recorded name for it.
