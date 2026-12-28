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

## Limits
- There is no online play in this game, so nothing is synchronized over a network. Everybody else in a match is a computer player.
- Not held in the hand on a real phone. How it feels is not tested.
- The pouch and hand movements of a reload are those of the other maps. There is no separate retention movement for zero gravity.
- Loose equipment does not stop bullets. Computer players do not go round a breach; the pull moves them like everybody.
- Rewards that need ground or sky are not offered here. Computer players do not pick rolls on purpose.
