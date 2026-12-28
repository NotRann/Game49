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

## v4.12: hands bent by the graphics card, guns drawn in fewer pieces

`bench.html`, 240 pictures of the same scene, 9 computer players, 320 × 180, software renderer on two processor cores, machine otherwise idle, one run each. "Before" is v4.11.

| Arena, preset | Draw calls | Rules and movement, ms per picture | Giving the draw orders, ms | Whole picture, ms |
|---|---|---|---|---|
| Boxyard, High | 266 → 232 | 3.7 → 3.3 | 4.2 → 3.8 | 91 → 95 |
| Countdown Plaza, High | 262 → 234 | 3.9 → 3.4 | 4.6 → 4.7 | 90 → 97 |
| Dead City, High | 245 → 214 | 3.8 → 3.4 | 4.1 → 4.4 | 88 → 95 |
| Lowtide, High | 321 → 296 | 4.0 → 3.7 | 5.3 → 6.1 | 147 → 154 |
| Boxyard, Low | 152 → 129 | 1.5 → 1.1 | 2.7 → 2.6 | 38 → 41 |

What this says: about 10–15 % fewer draw calls and 8–27 % less processor time for rules and movement. The whole picture is 4–8 % **slower on this machine**, because without a graphics card the bending of the hands is only moved from one part of the processor to another. On a real graphics card that work is tiny, but it was **not measured on one**, so no gain in frames per second is claimed.

| Change | Why |
|---|---|
| `hands.js`: a hand is a skinned mesh of 33 bones. Before, every vertex was worked out in JavaScript and sent again for each picture | bending the hands was 31 % of a step |
| `gfx/fuse.js`: the parts of a long gun that never move against each other are one mesh per surface, and one for the pass that makes contact shade | about 38 meshes fewer to go through |
| ropes and hooks of hanging loads: one mesh per load | |
| `region.js`: distance to the edge of the arena in one walk round the outline | asked several times a picture for every computer player. 2 million calls: 788 → 158 ms, same result to 7 × 10⁻¹⁵ |

What is left: most draw calls are soldiers (about 5 surfaces each, in the picture and in the near shadow) and the arena itself; about 21 full-screen passes at High. Presets and picture were not lowered.

### Measuring on your own device

Open `https://notrann.github.io/Game49/bench.html`, choose a preset, press start and leave the window alone. It plays the same scene on four arenas (chance is replaced by a fixed row of numbers, every picture is exactly 1/60 s of the match) and shows frames per second, the slowest 1 %, processor time, draw calls and triangles. "Copy" gives the numbers as text. By address: `?q=high&maps=yard,lowtide&n=600&auto=1`.
