# ORBITAL: LAST STATION and zero gravity (v4.17)

## Files
| File | What |
|---|---|
| `arsenal/src/arena/zerog.js` | the one set of rules for everything that floats: attitude, thrusters, push-off, braking, hits in any attitude, the 3D net of ways, `float()` for things |
| `arsenal/src/arena/hull.js` | walls made from the air inside: rooms, corridors, ducts, windows |
| `arsenal/src/arena/maps13.js` | the station (map key `laststation`) |
| `arsenal/src/arena/station.js` | breaches, valves, dark sections, loose things |
| `arsenal/src/arena/station_view.js`, `suit.js` | windows, Earth, racks, light, debris; space suits and thruster flames |
| `arsenal/arena_zero.js` | helmet, attitude ring, warnings, sounds, roll buttons |
| hooks in | `sim.js`, `gear.js`, `econ.js`, `goals.js`, `grid.js`, `night.js`, `streaks.js`, `play.js`, `range.js`, `brass.js`, `drop_view.js`, `view.js`. They ask `m.zg`; without it nothing changes |

## Rules
- Yaw, pitch and roll together are any attitude there is. Turning is about his own axes, so shots, sight and computer players need nothing new.
- A body is an upright box round the chest, the same in every attitude: he fits a hatch whichever way he comes. The legs are drawn up when there is a wall under them.
- Things: magazines, dropped weapons, cases, grenades, loose equipment and the dead all move by `float()`. A magazine leaves the hand with the place, attitude and speed it has at that moment plus the player's own speed. At most 28 things lie about; an empty magazine lasts ten seconds.
- Reloads: the existing animations for each weapon are kept, with their own times. A magazine that is kept goes to the pouch with its rounds; one that is thrown away floats off with what was left in it. Interrupting works as before.
- Bullets have no drop anywhere in the arena, so nothing had to change. A shot pushes the shooter back a little (0.05 to 0.7 m/s by class).
- A breach: 4 s alarm, 9 s pull, then a shutter for the rest of the match. Full thrust beats the pull from everywhere. Right at the hole it costs health slowly and never kills by itself.

## Tested
- `node arsenal/tools/arena_zero_check.mjs`: 37 checks, 0 failed (4000 random turns, flight, hits in 400 attitudes, closed skin with 40,000 lines, every room reached, no start sees the other side, 150 s each of TDM, Domination, Hardpoint, Kill Confirmed, Free For All, Search and Destroy).
- `python3 frontend/tests/arena_zero_test.py`: 40 checks, 0 failed, with keys and with stick and buttons of an emulated phone: flying, rolling, braking, cases, eleven reloads (rifle empty, half full and while rolling, AK, submachine gun, pistol, pump shotgun, machine gun, bolt rifle, bullpup, revolver), change of weapon in the middle, grenade, breach, dark section, English, and that the next map has gravity again.
- Speed on a computer without a graphics card, same run: low 49.9 ms a picture (LOWTIDE 51.2), mid 62.4 (68.3), high 73.8 (151.8).

## GRAVESIDE: DEAD ORBIT (v4.18)
- `arsenal/src/arena/maps14.js`, map key `graveside`. 99 × 63 × 38 m, ten areas on three layers: Dry Dock in the middle, Command Bridge above it, Wreckage Corridor below; Ship Assembly, Crew Modules and Cargo Processing in the west; Reactor Core, Cryo Storage and Emergency Section in the east; the Maintenance Spine and ducts round everything. No new rules: it uses all of the above.
- Size: 12,379 places on the computer players' net against 4,157 in ORBITAL, 2.98 times as many (counted in the first layout; a few pieces of cover were added after that).
- `arsenal/src/arena/sections.js`: which rooms can be seen from which, worked out with the same lines a shot uses, in the first seconds of a match. What cannot be seen is not drawn, people included. Of 6,408 random pairs of places that see each other none was called hidden here, 11 of 7,773 in ORBITAL.
- Starting to a point in the middle takes 47 m for one side and 49 m for the other.
- Tested: `arena_zero_check.mjs graveside` 42 checks, 0 failed; `arena_zero_test.py --map graveside` 40 checks, 0 failed.
- Speed, same run, milliseconds a picture on a computer without a graphics card: low 52.1 (LOWTIDE 49.7), mid 65.6 (71.5), high 81.0 (151.1). Typical view on mid: 224 draw calls, 268 thousand triangles.

## Limits
- There is no online play in this game, so nothing is synchronized over a network. Everybody else in a match is a computer player.
- Not held in the hand on a real phone. How it feels is not tested.
- The pouch and hand movements of a reload are those of the other maps. There is no separate retention movement for zero gravity.
- Loose equipment does not stop bullets. Computer players do not go round a breach; the pull moves them like everybody.
- Rewards that need ground or sky are not offered here. Computer players do not pick rolls on purpose.

## Docking (v4.19)

Before v4.19 the film before a match looked for a place on the ground to land, drive or walk to. A station has no ground, so it put people on places meant for floors and the starts looked scattered.

- **Starts** (`port.js`, numbers only): a station names its two ports (`m.ports`). A side begins as a loose bunch in front of its own port, every place free of walls and at least 1.1 m from the next. Later in a match people come back alone, as before.
- **Film** (`dock.js`): seated in the craft → the approach from outside → contact, clamps, hatch → through the tunnel, the player last. 17–21 s, can be skipped. On stations no other way is ever chosen.
- **Port** (`station_view.js`): flange, lamps and a door of two leaves. The door is a picture; its solid is part of the hull and stays closed for everybody in the match.
- Tests: `frontend/tests/arena_dock_test.py` (61 checks: both stations, both sides, 3 and 9 computer players, skip, phone size). Emulated browser only, not a real phone.
- `arena_zero_check.mjs`: the check of the longest view used to pass by luck of its sample. The view exists (59 m, also before this version), so it now measures how rare such a view is.
