# 3D Arsenal

> **Superseded.** The GLB models described here were replaced by built weapons. See GUNSMITH_3D_AUDIT.md and GUNSMITH_WEAPON_MODEL_COVERAGE.md.
**Audit:** the home screen is `frontend/pcm_hq.js`; weapons live in `opx_data.js` (`OPX_DATA.WP`, 338 rows with real and original names); loadouts are edited by `OPS.open()` in `opx.js`. No weapon 3D models or Three.js existed.
**Files:** `arsenal/arsenal.js` (UI), `arsenal/src/viewer.js` → `viewer.min.js` (Three.js r188), `arsenal/manifest.json`, `arsenal/models/*.glb`, `arsenal/tools/`. Changed: `pcm_hq.js` (ARSENAL opens this page), `pcm_launcher.js` (Realism card button renamed Loadout). `opx.js` and `opx_data.js` are unchanged.

## Models and licences
| Source | Author | Licence | Attribution |
|---|---|---|---|
| 50 LowPoly Guns | Quaternius | CC0 1.0 | not required, shown in the UI |
| CC0 Flat Guns East / West (OpenGameArt) | uploader of that set | CC0 1.0 | not required, shown |
| Weapon Pack (1 launcher) | Kenney | CC0 1.0 | not required, shown |

Fetched through the GitHub mirrors `Touhid-HZ/shooter-asset-library` and `petroulacl/fps-asset-kit`, whose licence notes state CC0; the original pages could not be opened from the build environment.

**RETROFLESHED Arsenal 128 was not used.** It is far more realistic, but its page forbids re-uploading the models as an asset pack or library, does not address public repositories, and itch.io is not reachable from here. **Sketchfab / 3DAssets.dev:** not searched model by model.

**Coverage:** 338 weapons · 63 same family · 162 labelled stand-ins · **113 without a model** (all LMGs except RPK, most melee, most launchers, distinctive shapes such as P90 or G11). Full list: `ARSENAL_MODEL_MATCHING.md`. The models are clean low-poly, not photo-realistic, and have flat colours rather than PBR texture maps. LODs and KTX2 were not needed at this size.

## Performance
Nothing loads at game start. First open: 170 KB (gzip) viewer + one model. Models total 1.1 MB after Meshopt (6.9 MB before). One model in memory at a time; rendering stops when nothing moves; phones are capped at 30 fps and 1.5× resolution. A texture leak with rigged models was found by the test and fixed.

## Tests: `frontend/tests/arsenal_test.py` — 43 / 43 (emulated)
Navigation, full database coverage, all 52 models, mouse / wheel / touch / pinch / keys, search, categories, fallbacks (no model, no WebGL, failed download), memory after 52 switches, 6 open/close cycles, saves untouched, 4 phone/tablet sizes. **Not tested:** real devices, real-GPU frame rate.
