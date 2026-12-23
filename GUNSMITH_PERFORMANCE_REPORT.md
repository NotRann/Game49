# Gunsmith performance report

Measured in headless Chromium with a **software** renderer on 2 CPU cores. No real phone or GPU was available, so frame rates on devices are not known.

| Measure | Result |
|---|---|
| Loaded at game start | 2 small scripts: `gunsmith_data.js` (21 KB, about 5 KB gzip) and `js/gunsmith.js` (10 KB). No 3D code. |
| First open | 198 KB gzip for viewer, weapon builder and all layouts (170 KB before, plus one model file per weapon) |
| Download when changing weapon or part | none |
| Building one weapon with every slot filled | 7.6 ms average, 37 ms worst, over all 338 weapons |
| Triangles drawn | 3,000 to 7,000 typical, 13,300 worst on desktop detail; phones use a lighter version of round shapes and bevels |
| GPU memory after showing all 338 weapons | the same as at the start (32 geometries, 8 textures) |
| Drawing while nothing moves | none |

How it stays light:

* Parts of the same material are merged, so a complete weapon needs about 15 to 25 draw calls.
* About 25 materials are shared by all weapons; textures are made on the device at 256 px.
* The geometry of a removed part is released before the new one is shown. Closing the Arsenal releases everything.
* Attachment previews are drawn one per frame, kept in a cache of 160, and stop when another slot is opened.
* Phones: 30 fps cap and 1.5× resolution cap, as before.
