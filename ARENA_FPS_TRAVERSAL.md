# ARENA FPS: vaulting and climbing (v3.36)
Universe: Realism / Arena FPS. Not used by Brawl, Realism matches, the campaign, the parkour course or the firing range.

1. **Movements** (`arsenal/src/arena/climb.js`, called by the one movement controller `move` in `sim.js`)

| kind | height of the edge | seconds standing / running / tactical sprint | hands |
|---|---|---|---|
| step | up to 0.84 m, onto it | 0.42 / 0.34 / 0.32 | 0 |
| low | up to 1.02 m, over it | 0.52 / 0.44 / 0.38 | 1 |
| mid | up to 1.4 m, over it | 0.8 / 0.68 / 0.6 | 1 |
| high | up to 1.9 m, over it | 1.2 / 1.1 / 1.05 | 2 |
| up | up to 1.4 m, onto it | 0.8 / 0.7 / 0.64 | 1 |
| ledge | up to 2.3 m, pulled up | 1.14 / 1.06 / 1.02 | 2 |
| slide | up to 1.4 m, out of a slide | 0.5 / 0.46 / 0.42 | 1 |

   The body really travels along the way: up in front of the edge first, then over it, colliding as usual at the end. No wall running.
2. **Maps and obstacles.** Ways are worked out from the collision boxes, not placed by hand. A landing counts only next to walkable ground the map already uses, or on a single low crate (1.8 m). Boundary walls never count. The check walks 2,046 ways on the ten maps.
3. **First person.** The free hand (both for a ledge) goes to the measured edge, at the height under that hand, before the body rises. The camera dips to the edge; "less camera movement" turns that off.
4. **Weapons.** Gun low or hanging, no shot, no aiming, no throw, no blow. A reload or inspection is broken off; rounds are kept. Holding aim aims again afterwards.
5. **Bots** use the same function, times and limits, through extra edges in their navigation, and do not shoot meanwhile. They climbed on 9 of 10 maps in the check, none got stuck.
6. **Controls.** Space: pressed at an edge, or held before it (setting "hold to vault", on by default). Only while moving toward the edge; otherwise it is a jump. On a phone, pushing the stick at an edge for a moment is enough (setting `vaultA`, on by default), but not while aiming, firing or reloading; the jump button also works and changes its word.
7. **Tests.** `node arsenal/tools/arena_climb_check.mjs` (12), `frontend/tests/arena_climb_test.py` (14, emulated Chromium, computer and phone size).
8. **Limits.** Not tried by a person, on a real phone, in Safari or Firefox. Other players' bodies have no climbing animation of their own. On steep slopes a hand can stop short of the edge at arm's length. Sliding over was checked in the engine, not looked at frame by frame.
