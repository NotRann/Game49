# Brawl destruction system

One engine for every map: `js/brdestruct.js`, extended by `js/brarenas.js`.

| Material | HP | | Material | HP |
|---|---|---|---|---|
| Glass | 20 | | Concrete | 220 |
| Wood | 60 | | Metal | 320 |
| Brick | 140 | | Steel | 450 |

An object may start weaker or stronger (`hpf`). Three looks: whole, cracked (under 66 %), breaking (under 33 %).

What hurts objects: projectiles (their own damage), explosions (80 at the centre, less at the edge), melee fighters who touch an object with no enemy near (weapon damage × 0.6, once per second), skills and ultimates that hit an enemy close to it (× 0.5), and the old maps' hazards.

What breaking can do: explode (`boom`), leave water (`wet`), switch a hazard off (`src`, `srcs`, `alt`, `stop`), open a gate (`open`), or drop a structure (`parts`: enough supports gone → 1.3 s warning → rubble or a hole).

Rubble gives new cover, at most 4 pieces from falling debris and 6 while a structure falls. Particles and marks peaked at 73 in the test fights.

Two devices: the result depends only on the seed and the inputs, and the test repeats fights exactly in one browser. **Two real devices were not tested.** Both must have the same version loaded.
