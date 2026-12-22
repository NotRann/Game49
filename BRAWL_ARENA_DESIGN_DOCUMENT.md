# Brawl arenas: design

Files: `js/brarenas.js` (engine), `js/brarenas_data.js` (five new arenas), `js/brclassics.js` (older maps), `js/brvariants.js` (the ward's six variants).

## New arenas
| Arena | Size | Idea | What can change during the fight |
|---|---|---|---|
| Industrial Yard | 700 | Container lanes, oil barrels | Walkways and a floor section fall when their supports break |
| Subway | 680 | Two platforms, track in the middle | Glass screens break, train doors open a route, trains pass |
| Old Town | 690 | Square with a fountain | Balconies fall, the fountain floods the square and puts out fires |
| Quarry | 720 | Chasm with one bridge, sloping edges | Breaking the winch drops the bridge |
| Power Station | 680 | Generator hall | Breaking panels and valves stops arcs and steam, shutters open |

Each has four variants (see `BRAWL_ARENA_VARIANT_MATRIX.md`). Open floor is 1.56 to 1.75 times the ward as it was (540 units). No variant has more than 17 objects at the start, and at least 91 % of the floor is open.

## Older maps
All 32, plus the two seasonal ones, use the same engine: painted floor, themed cover that breaks, more room, following camera, steering. Each map keeps its own rule. Sizes: most 360 → 560–620, library/rail/clock/ward 540 → 640, tiles 480 → 576, ruins 480 → 620.

How the old rules meet the new cover:
- the laser is stopped by cover and wears it down (70 HP per second);
- ambulances, buffalo and rolling dumbbells smash the cover in their lane;
- basketballs and runaway stretchers bounce off it; turret bullets stop at it;
- lightning and falling lava rocks damage it as explosions;
- pickups never land inside it.

The ward keeps its six variants and their rules. The plain ward (no variant) now has breakable beds as well.

## Fairness
Layouts are mirrored left to right, or point-mirrored where the map's own hazard is (operating room, clock). Fighters react to a warning only in its last 55 %, so hazards still hit.

## Limits
- Falling through a collapsed floor costs 32 HP and puts the fighter back at the nearest free spot. **There is no lower level to play on.** Drawings of a lower floor are only pictures.
- The camera is off in Team Brawl on the big map, in Survival and in Operations; those have their own views.
- The map pictures for the five new arenas and ruins are drawn by the game itself until art exists.
