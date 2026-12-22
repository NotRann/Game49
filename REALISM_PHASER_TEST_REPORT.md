# Realism: Phaser test report (2026-12-22)

| Tool | Covers | Result |
|---|---|---|
| `check_native.mjs` | names and imports | 26 modules, 0 problems |
| `sim_test.mjs` | rules in plain Node: movement, weapons, damage, medicine, gear, bots, input, 80 matches, all results | 101 checks, 0 failed, 1 known weakness |
| `map_sweep.py 30 11 3 all` | old vs new, 10 maps x 8 modes, every frame | 80 / 80 identical |
| `map_sweep.py 30 9 3 vars` | old vs new, every variant | 41 / 41 identical |
| `PLAY=1 map_sweep.py 60 11 3 ...` | old vs new with scripted keys and mouse through Phaser | 10 / 10 identical |
| `map_check.py phaser 2` | walls, spawns, reachability | 82 layouts, 0 problems |
| `route_check.py` | bots and hidden entrances | new 20 / 20, old 19 / 20 |
| `ui_test.py` | menus, HUD, shop, sound start, saves; mouse, keys, fingers; 1x to 3x screens | 64 / 64 |
| `mobile_input_test.py` | touch through the real launcher | 54 / 54 |
| `launch_roundtrip.py` | menu -> match -> reward -> exit, both engines | pass |
| `soak_test.py` | restarts, long match, slow device, graphics loss | 9 / 9 |

In the first full sweeps, the first match of a run differed, because the old engine fills its sound buffer from the match's random numbers. The test now prepares that buffer first; those matches were run again and are identical.
The missed old-engine entrance (`vl-cellar`): the bot reached its target by another way. That test is not seeded.

**Not tested:** iOS Safari, Android Chrome on a device, Firefox, desktop Safari, a real GPU, real low-memory devices, sound by ear, a person playing.
