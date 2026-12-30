# Free For All and Gun Game: people, places, steps (v2.21)
Universe: PCM_REALISM_ARENA.

## In each other's way
There has never been anything solid about a player: no body, no pushing, in no mode of ARENA FPS and none of REALISM LEGACY (`sim.js`, `climb.js`, `realism/native/PlayerSystem.js` never ask where others stand). Measured: 6.528 m in a second over empty ground, 6.528 m straight through somebody. `frontend/tests/arena_solo_test.py` holds that for FFA, Gun Game, TDM and Domination.

What did go wrong when two stood in one another: **no shot hit**. A bullet that began inside the other one (closer than about 0.3 m) was not counted. Now it is, once, head or body by the way it goes. This correction holds for every mode.

## Coming back (`src/arena/solo_spawn.js`, only these two modes)
On top of the rules of all modes (distance, line of sight, strikes, water): where an enemy looks; a fight near by in the last 2.5 s; places where people fell in the last 14 s; where somebody, and above all oneself, has just come back; at least two ways out. Up to 30 more places, one from each part of the map, all from the net of ways, all with room to stand.

| Four minutes of FFA | in front of somebody | seen at all | within 9 m | dead within 3 s |
|---|---|---|---|---|
| YARD, 12 players | 56 % → 9 to 33 % | 84 → 76 % | 22 → 25 % | 8 → 3 % |
| BLACKSITE, 12 | 1 → 0 % | 4 → 1 % | 0 | 1 → 2 % |
| BOCAGE, 10 | 4 → 0 % | 15 → 0 % | 0 | 5 → 0 to 2 % |

One choice takes about 1.5 to 3 ms here (before: 1), at most 10. YARD is too small for twelve: somebody nearly always sees everything.

## Gun Game
- The next weapon is built and drawn once before the match (`range.prep`, `range.prime`). The step in which it comes to the hand: 130 to 710 ms → 2 to 8 ms on the same machine, and no new shaders in the middle of a fight (they stopped the picture for seconds here).
- A blow with the gun, or a blade before the last step, does not count as a step. It throws the other one back by one. The knife of the last step ends the match as before.
