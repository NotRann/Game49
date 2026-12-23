# Inspection performance

Headless Chromium, **software** renderer, 2 CPU cores. No real phone or graphics card was available.

| Measure | Result |
|---|---|
| Animation work per frame while inspecting (no drawing) | 0.14 ms |
| Animation work per frame while standing still | 0.05 ms |
| Drawing one frame, 1280×720, low / medium | 331 / 322 ms |
| Download | 239 KB gzip for the whole viewer (220 KB before) |

The two drawing times are the same within measuring noise. Close-up first-person views are the slowest thing a software renderer can draw, so they do not predict a real device.

* No animation files are loaded: an inspection is a line of text turned into a timeline when it starts.
* Each hand is two meshes. Finger vertices are only recalculated while the pose changes.
* All rounds in a magazine are drawn in two calls per material.
* A weapon's rounds, hands and copies are released with it. 30 weapon changes left no growth in the test.
* Phones use fewer sides on fingers and cartridges, and the lighting steps down by itself on slow frames.
