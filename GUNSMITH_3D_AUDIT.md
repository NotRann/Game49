# Gunsmith 3D audit

State of `main` at e27d193, before this work. Figures were counted from the code and assets, not taken from older reports.

| Area | Found |
|---|---|
| Arsenal | `arsenal/arsenal.js` + Three.js viewer. Read-only: browse, rotate, stats. No link between a weapon and its attachments. |
| Models | 52 low-poly GLB files (CC0). 63 weapons showed a model of the same family, 162 a stand-in of the same type, 113 nothing. **No weapon had its own model**, and the models were single meshes, so no part could be exchanged. |
| Catalogue | `opx_data.js` → `WP`: 338 weapons. The id is `class\|name`. Real names and COD names were already separate fields. |
| Attachments | 140 in 16 slots, with effects and unlock levels. Limit 5 on a gun, 3 on a pistol. **No compatibility rule**: every part fitted every gun, for example a stock on a bullpup. |
| Statistics | `prof()` in `opx.js` (Operations) and `mkSpec()` in Realism apply the same percentages. |
| Saves | `localStorage.g49ops` → `ld[fighter]`: weapon ids plus `att`/`satt` (slot → index). **Changing the gun wiped its attachments.** No named builds. |
| Realism | Receives the loadout through `OPS.kit()`; works from the same ids and indexes. |
| Brawl | The normal Brawl does not use weapons. Its Tactical switch opens the Operations loadout, so it is covered by the same data. |
| Side games (Breach, Q6 and others) | Own equipment systems. Not connected to OPX, left alone. |
| Mobile | Viewer capped at 30 fps and 1.5× resolution, no draw loop at rest. |
| Licences | CC0 for the GLB files. A more realistic pack was rejected earlier because its terms do not allow hosting the models in a public repository. |

## Decision

The spec asks for separate, correctly mounted parts on every weapon, no single model per category and no unclear licences. No available library offers that for this catalogue. The weapons are therefore built from original parts in code: each weapon is a layout, and receiver, barrel, handguard, stock, grip, magazine, sights and attachments are separate components with mounting points. This replaces the 52 GLB files, which were removed (they remain in git history).

glTF files are not used: the whole catalogue is 34 KB (gzip) of builder and layout code, against several hundred files that would have to be downloaded one by one on a phone.
