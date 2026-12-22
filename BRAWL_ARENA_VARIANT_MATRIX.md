# Brawl Arena Variant Matrix — arena `ward` (540×540)

| | Standard | Ruined | Structural Failure | Industrial Emergency | Night Operations | Active Disaster |
|---|---|---|---|---|---|---|
| Beds (metal) | 3, full HP | #1 removed, #2 40%, #3 70% | 3, #2 at 50% | 3 at 80% | 3, full HP | 3 at 70% |
| Other objects | — | 3 concrete rubble, 2 brick walls (60%) | 2 concrete pillars | 2 metal electrical panels, 1 wood crate | 5 ceiling lamps (HP 30) | falling rubble (concrete, max 4) |
| Pits (collapsed floor) | 0 | 0 | 1 (+1 per pillar broken, max 3) | 0 | 0 | 0 |
| Hazards | none | none | none | arcs: 18 dmg, r75, every 7 s, 1 s warning, panel kills arcs | none | debris 28 dmg r40 every 8 s (1.4 s warn); fire 12/s r36 ×2 |
| Light | normal | dust tint | normal | red pulsing | dark overlay α0.6; lamp r130, fighter r85 | dust tint |
| Destruction indicator / structure | 0% / 100% | 60% / 55% | 25% / 50% | 15% / 80% | 0% / 100% | 30% / 70% |
| Floors | 1 | 1 | 1 + exposed lower level | 1 | 1 | 1 |
| Initial objects | 3 | 7 | 5 | 6 | 3 | 3 |
| Modes | classic 1v1, team | same | same | same | same | same |
| Unsupported | Survival, Boss Rush, Daily, tournament (variants ignored; legacy ward runs) | | | | | |
| Dynamic destruction after start | beds break | all pieces break | pillars break → floor collapses further | panels/crate break; stops arcs | lamps break → local darkness | rubble breaks; beds break |
| Interactive objects | — | — | pillars | panels | lamps | — |

Numbers are my chosen defaults (hazard values in `TUNE` in `js/brvariants.js`; material HP in `DST_MAT` in `js/brdestruct.js`); change there.

## Arenas 02 to 06

The ward grew from 540 to 640 units; its six variants keep their layout, rules and damage numbers.

| Arena | Variant | Size | Objects | Playable area | Open floor | Compared with the old ward | Hazards | Structures that can fall |
|---|---|---|---|---|---|---|---|---|
| industrial_yard | STANDARD SHIFT | 700 | 12 | 453,100 | 92 % | 1.67× | – | 1 |
| industrial_yard | HEAVY RAIN | 700 | 12 | 453,100 | 92 % | 1.67× | arc, arc | 1 |
| industrial_yard | MACHINERY FAILURE | 700 | 14 | 450,700 | 92 % | 1.66× | crane, steam, steam | 1 |
| industrial_yard | STRUCTURAL COLLAPSE | 700 | 14 | 449,700 | 92 % | 1.65× | debris | 1 |
| subway | OPERATIONAL | 680 | 16 | 435,836 | 94 % | 1.60× | train | 0 |
| subway | BLACKOUT | 680 | 17 | 425,455 | 92 % | 1.56× | – | 0 |
| subway | FLOODED STATION | 680 | 14 | 437,251 | 95 % | 1.61× | shock | 0 |
| subway | EMERGENCY EVACUATION | 680 | 16 | 433,193 | 94 % | 1.59× | fire, debris | 2 |
| old_town | MARKET DAY | 690 | 17 | 438,303 | 92 % | 1.61× | food | 2 |
| old_town | ABANDONED | 690 | 12 | 447,340 | 94 % | 1.65× | – | 1 |
| old_town | FIRE EMERGENCY | 690 | 17 | 438,303 | 92 % | 1.61× | fire, fire, fire, fire, debris | 2 |
| old_town | NIGHT OPERATIONS | 690 | 16 | 450,838 | 95 % | 1.66× | – | 2 |
| quarry | ACTIVE EXTRACTION | 720 | 10 | 472,220 | 91 % | 1.74× | blast | 1 |
| quarry | DUST STORM | 720 | 8 | 475,182 | 92 % | 1.75× | wind | 1 |
| quarry | HEAVY RAIN | 720 | 8 | 475,182 | 92 % | 1.75× | debris | 1 |
| quarry | STRUCTURAL FAILURE | 720 | 9 | 469,469 | 91 % | 1.73× | debris | 1 |
| power_station | FULL POWER | 680 | 9 | 436,355 | 94 % | 1.60× | arc | 0 |
| power_station | GRID FAILURE | 680 | 10 | 435,222 | 94 % | 1.60× | – | 0 |
| power_station | EMERGENCY LIGHTING | 680 | 9 | 437,487 | 95 % | 1.61× | steam, steam, steam, steam | 0 |
| power_station | CRITICAL DAMAGE | 680 | 11 | 436,355 | 94 % | 1.60× | fire, fire, fire, fire, arc | 2 |
