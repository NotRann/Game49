# ARENA FPS — Performance

Measured without a graphics card, so **no frame rate can be given**.

| | Value |
|---|---|
| Triangles per picture | about 110,000–120,000 (most of it the player's own weapon and hands) |
| Draw calls | 74–93 |
| Rules with 7 bots | 0.03–0.10 ms per step of 1/60 s in Node |
| Preparing a map (paths) | 11–61 ms |
| Download | nothing until the mode is opened; it uses the Arsenal file (1.3 MB, already cached if the Arsenal was open) |

Each map is one mesh per material. Tracers, sparks, bullet holes and flashes come from fixed pools. Computer players carry simplified copies of the real weapons, merged per material and shared.
