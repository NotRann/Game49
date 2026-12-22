# Brawl arenas: audit before the expansion

| Area | Before | Decision |
|---|---|---|
| Arena size | 360 units for most maps, 480–540 for seven | Bigger arenas need a camera, or fighters become too small on a phone |
| Cover | Library, ward and ruins only; only ruins and ward variants could break | One destruction engine (`js/brdestruct.js`) reused for every map |
| Movement | Fighters bounce and drift; no knowledge of walls or holes | Coarse grid (26 units per cell) and a shortest-path field, rebuilt only when the arena changes |
| Camera | Whole arena, or 360 units around one fighter | Follows all living fighters, 380 to 590 units wide |
| Hazards | Fixed per map in `js/core.js` | Left as they are. New hazards live in `js/brarenas.js` and stop when what feeds them breaks |
| Randomness | Seeded per fight | New rules use the seeded generator only inside a step; drawing never does |
| Team Brawl, Operations | Arena size × 3.5 or × 1.6–3 | Keep the size the older maps had (`tb`), so those modes do not grow |
| Objective modes | Zones at fixed spots | Cover that would stand on a zone is taken away when such a mode starts |

`js/core.js` is not edited. The engine wraps `brMapInit`, `brMapStep`, `brEvDraw`, `brDraw`, `brFight` and `brLaserStep`.
