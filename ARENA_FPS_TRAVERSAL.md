# ARENA FPS: vaulting and climbing (v3.38)
Universe: Realism / Arena FPS. Not used by Brawl, Realism matches, the campaign, the parkour course or the firing range.

1. **Movements** (`arsenal/src/arena/climb.js`, called by the one movement controller `move` in `sim.js`). Reworked in v3.38. The obstacle is measured, and height, depth, speed and room decide:

| kind | when | hands | seconds standing / running / tactical sprint (before v3.38) |
|---|---|---|---|
| low vault | thin, up to 1.02 m | left hand, gun stays up | 0.55 / 0.37 / 0.31 (0.52 / 0.44 / 0.38) |
| medium vault | thin, up to 1.4 m | left hand | 0.64 / 0.45 / 0.38 (0.80 / 0.68 / 0.60) |
| step | broad, up to 0.84 m | none | about 0.4 / 0.29 / 0.26 (0.42 / 0.34 / 0.32) |
| up onto | broad, up to 1.4 m | left hand | about 0.6 / 0.42 / 0.38 (0.80 / 0.70 / 0.64) |
| slide across | up to 1.12 m high, 0.9 to 5.8 m across, at 80 % of running speed or out of a slide | left hand touches the edge | 3 m: – / 0.72 / 0.60 (was a climb) |
| slide under | room for a low body only, up to 4.2 m | none | a slide (new) |
| high vault | thin, up to 1.9 m | both, gun down | 1.08 / 0.98 / 0.94 (1.20 / 1.10 / 1.05) |
| ledge | up to 2.3 m | both, gun down | 1.08 / 1.00 / 0.96 (1.14 / 1.06 / 1.02) |

   One-handed ways take their time from distance and speed, never stop in front of the edge, keep 92 to 97 % of the speed and end in an ordinary fall. Sliding into something low goes across without the key. Two hands are only used from close by. Further presses while on the way do nothing. No wall running.
2. **Maps and obstacles.** Ways are worked out from the collision boxes, not placed by hand. A landing counts only next to walkable ground the map already uses, or on a single low crate (1.8 m). Boundary walls never count. The check walks about 1,900 ways on the ten maps. Only one spot on the present maps (Container Yard) is low enough to slide under.
3. **First person.** The left hand (both for a high wall) goes to the measured edge, at the height under that hand; the chest leans over it so that the arm reaches, and it lets go when the body has passed. The player's own legs are drawn in every slide (`legs.js`). Other fighters have a pose for each way (`view.js`). The camera dips to the edge; "less camera movement" turns that off.
4. **Weapons.** Gun low or hanging, no shot, no aiming, no throw, no blow. A reload or inspection is broken off; rounds are kept. Holding aim aims again afterwards.
5. **Bots** use the same function, times and limits, through extra edges in their navigation, and do not shoot meanwhile. They climbed on 9 of 10 maps in the check, none got stuck.
6. **Controls.** Space: pressed at an edge, or held before it (setting "hold to vault", on by default). Only while moving toward the edge; otherwise it is a jump. On a phone, pushing the stick at an edge for a moment is enough (setting `vaultA`, on by default), but not while aiming, firing or reloading; the jump button also works and changes its word.
7. **Tests.** `node arsenal/tools/arena_climb_check.mjs` (16), `frontend/tests/arena_climb_test.py` (15, emulated Chromium, computer and phone size).
8. **Limits.** Not tried by a person, on a real phone, in Safari or Firefox. The player's own legs are not shown in a vault or climb. On steep slopes a hand can stop short of the edge at arm's length. Movements were looked at as still pictures, not as a running film.
