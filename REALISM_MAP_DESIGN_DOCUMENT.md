# Realism maps — design
Single source: **`realism_maps.js`**, loaded by both builds. It holds map data, variants, hidden entrances, prop art, ground paint and the environment rules (`RLM_ENV`: hidden-entrance state, hazards, weather, reserved zones). `realism.html` only contains hooks into collision, damage, navigation, sight and spawning, so there is no second map or destruction engine.

| Map | ID | Geometry | Mean sight line | Rays > 500 px |
|---|---|---|---|---|
| Factory Yard | yard | scattered containers, open lanes (original) | 308 px | 20 % |
| Warehouse | ware | three halls behind two concrete walls (original) | 319 | 20 % |
| Rooftop | roof | open deck, two stairwells (original) | 370 | 27 % |
| Abandoned Village | vill | eight houses around a cross street (original) | 330 | 22 % |
| Radar Facility | night | mirrored base, command building in the middle (original) | 316 | 19 % |
| **Metro Terminal** | metro | two long platforms cut by trains; ticket hall north, service corridor south | 222 | 9 % |
| **Border Checkpoint** | checkpoint | one hard wall down the middle: 3 lanes, a building, an alley | 310 | 21 % |
| **Old Quarter** | oldquarter | 13 buildings, crooked 80–100 px streets, courtyard | 224 | 10 % |
| **Quarry** | quarry | open bowl, few solid rocks, tunnel ridge north | 362 | 26 % |
| **Power Station** | powerstation | turbine hall north, cable trench, transformer yard SW, control block SE | 270 | 16 % |

Measured by `realism/tools/map_check.py` on layout seed 1. The new maps are asymmetric and keep a fixed layout; variants provide the variety. The four original day maps keep their seeded mirroring and clutter.

**Changes to original maps (both small, required by the hidden-entrance spec):** each gained two hidden entrances. Yard and Rooftop also gained a short solid wall section that holds a breakable panel.

**Numbers I chose:** panels wood 140, concrete 230 (collapsed tunnel 260), metal 240 HP; damage stages at 66 % and 33 %; water slows movement to 72 %; environmental fire 14 damage/s; rain sight 84–86 % and footstep noise radius ×0.6; dust sight 42–82 % in gusts. Weapon damage, player speed, perks and mode rules were not changed.

**Not possible in this engine:** levels, stairs, elevated positions, floor breaches. "Quarry elevation", "metro levels" and "rooftop bridges" are therefore flat spaces, not simulated height.
