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
