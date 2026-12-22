# Realism: Phaser performance report (2026-12-22)

Measured in headless Chromium on a 2-core server **without a GPU**. Counts and memory are meaningful. Frame rate on real devices is **not tested**.

| Check (`soak_test.py`) | Result |
|---|---|
| 40 restarts over all maps and modes, memory | 48.1 -> 49.2 MB |
| Same, Phaser objects / textures / scenes | 250 -> 259 / 222 -> 231 / 6 -> 6 |
| One 900 s match, memory | 49.4 .. 49.8 MB |
| Largest list in that match | 659 casings (cap 700) |
| Script per frame, rules (4 v 4) | 0.29 ms |
| Script per frame, world + light masks / HUD | 5.3 ms / 0.9 ms |
| Graphics context lost and restored | match continues |
| Slow device (40 ms frames) | sharpness drops to 1x, layout and rules unchanged |

## How quality adapts
- Canvas has up to 2 pixels per point. It uses 1 with "performance mode" on, or after two seconds under 36 fps.
- The same event turns off muzzle-flash lighting (as before) and weather. Rules never change.

## Open
- The two light masks are drawn on a canvas and uploaded each frame at half resolution. This is the largest cost and the first thing to improve if a phone is slow. **Deferred until measured on a phone.**
