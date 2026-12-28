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

## v4.26.1: the maps of the regions measured

Draw calls and thousands of triangles are the middle and the highest of 20 pictures, turning once round at the starting place, Team Deathmatch. Shadow passes and full-screen passes are counted. Rules: `sim.js` alone in Node, five on a side, three matches of 60 s, average and 95th percentile. No graphics card was used, so **no frame rate can be given**. The first four maps are older ones, for comparison.

| Map | Medium: draws, middle / most | Medium: triangles | High: draws, middle / most | High: triangles | Rules, ms per step (95 %) |
|---|---|---|---|---|---|
| yard | 231 / 250 | 312 k | 314 / 374 | 472 k | 0.087 (0.156) |
| steelframe | 217 / 233 | 362 k | 303 / 389 | 677 k | 0.088 (0.178) |
| snow | 214 / 222 | 278 k | 281 / 326 | 500 k | 0.067 (0.128) |
| canyon | 216 / 241 | 267 k | 285 / 334 | 436 k | 0.068 (0.143) |
| sandhouse | 199 / 223 | 280 k | 271 / 319 | 427 k | 0.055 (0.115) |
| tulou | 166 / 192 | 242 k | 293 / 361 | 514 k | 0.048 (0.087) |
| icebound | 195 / 207 | 296 k | 292 / 341 | 526 k | 0.053 (0.115) |
| ashfall | 203 / 214 | 283 k | 292 / 328 | 494 k | 0.043 (0.090) |
| whiteout | 195 / 211 | 276 k | 272 / 341 | 460 k | 0.062 (0.137) |
| rotunda | 226 / 246 | 340 k | 309 / 366 | 661 k | 0.054 (0.105) |
| crosstown | 212 / 226 | 346 k | 293 / 346 | 605 k | 0.062 (0.123) |
| timessquare | 267 / 301 | 311 k | 312 / 360 | 544 k | 0.064 (0.132) |
| piccadilly | 247 / 270 | 347 k | 335 / 380 | 636 k | 0.078 (0.194) |
| etoile | 159 / 187 | 304 k | 244 / 319 | 669 k | 0.068 (0.137) |
| cinder | 208 / 234 | 428 k | 272 / 352 | 753 k | 0.059 (0.127) |

What it says: the new maps draw about as much as the old ones and their rules cost no more. One was out of line: CINDER LINE had 1,236 k triangles at High. About 1,100 rounded sandbags along the trenches were the reason; they now have fewer faces (753 k). Medium did not change.
