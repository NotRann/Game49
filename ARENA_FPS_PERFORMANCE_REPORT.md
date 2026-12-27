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

## v3.93: less work for the same picture

Same scene, 9 computer players, 640 × 360, software renderer on two processor cores, no graphics card. The milliseconds say how the versions compare on this machine, not what a player gets.

| Arena, preset | Draw calls before → after | ms per picture before → after |
|---|---|---|
| Boxyard, Low (computer) | 119 → 140 | 152 → 76 |
| Boxyard, High | 558 → 287 | 213 → 209 |
| Touchdown, Medium | 523 → 260 | 178 → 172 |
| Touchdown, High | 469 → 293 | 207 → 204 |

| Change | Why |
|---|---|
| `rig.js`: the skin of all joints of a person that has the same surface is one mesh that follows the joints | about 5 draws instead of about 30, in each pass |
| weapons of others are one plain mesh beyond 16 m as seen through the sight | about 12 draws and small parts nobody can see |
| Low and Very Low on a computer: no multisampling any more. The setting said "off" and it was on | most of the gain on Low |
| sky drawn last | clouds only where there is sky |
| positions of the scene worked out once for a picture, not once for each pass | |
| small map 36 times a second; marks and sight written only when they change | |
| light of the place at the start: at most a quarter of the time of a picture | it took 4 ms whatever the screen rate |
| shaders are not asked one by one whether they are in order | lets the driver build them side by side. No gain could be measured here |

High and above gain little here because a software renderer spends its time on pixels, and those were not cut: that would have changed the picture. Where the processor is the limit (many phones), draw calls count for more. Not measured on any real device.
