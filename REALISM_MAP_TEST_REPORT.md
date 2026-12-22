# Realism maps — test report (2026-12-22)
Everything here ran in headless Chromium with software graphics. **Not tested:** real phones, Safari, Firefox, listening to audio, a human playing a match, real-GPU frame rate, multiplayer (Realism has none).

| Test | Tool | Result |
|---|---|---|
| Geometry, production: 41 map/variant pairs × 6 layout seeds. Spawns connected, objectives reachable, < 2 % unreachable cells, no actor in a wall, panels solid, room sealed, panel breaks at its HP and not before, opening is a real shortcut and wide enough, no secret door at a spawn | `map_check.py legacy 6` | **246 / 246** |
| Same, Phaser build, 3 seeds | `map_check.py phaser 3` | **123 / 123** |
| Bot matches, 10 maps × 8 modes, 60 s each: both builds compared every frame (exact state), bots out of bounds / in walls / in sealed rooms / stuck | `map_sweep.py 60 3 3` | **80 / 80** identical, no navigation faults |
| Bot matches, all 41 variants, TDM, 60 s | `map_sweep.py 60 9 3 vars` | **41 / 41** identical; 1 flag: on Power Station a bot stood 12.4 s in open ground near its idle teammate (limit 12 s), not against geometry |
| 20 hidden entrances × 2 builds: a bot never enters while sealed; panels go through 3 damage stages under real bullets; collision disappears; the bot then walks through | `route_check.py` | **40 / 40** |
| Full match to the end, night Blackout, TDM (226 s) | `parity_full.py` | identical, same result payload |
| Quick Match menu → map → variant → squad → match → end → XP reward → exit | `launch_roundtrip.py` | passes in both builds (match end was forced) |

**Limits:** 60 s runs do not reach every mode's win condition. Bots use opened routes but do not breach panels on purpose. The human slot was idle in the parity runs. "Identical" means the Phaser build runs the shared simulation faithfully; it is not a native Phaser simulation.
**Production status:** all ten maps are live in the production runtime. Phaser remains opt-in and is not the default.
