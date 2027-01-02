# Which engine? Decision report

2 Jan 2027. **Decided for the PC by a run on a real graphics card (RTX 3070 Ti). Not measured on an iPhone yet.** Nothing has been migrated.

## Recommendation

1. **Keep three.js with WebGL 2.**
2. Second best: **PlayCanvas** (WebGPU, with its own fall back to WebGL 2). The only candidate that could pay for a move.
3. Babylon.js. 4. three.js with WebGPU, for now.

Why: no engine reaches the 25 % that would pay for a move. The best is 10 % ahead, and only in two of three scenes. For the same picture no engine asks less of the processor than what we have, except PlayCanvas by a hair. Ours has the smallest download. 102 source files and 23 files with shaders of our own hang on it. A move would cost months.

## What was measured

`lab/engines/` draws the same piece of the game in six ways: BOXYARD, soldiers with 11 bones (14,752 triangles each), a weapon in 68 parts, sun with a 2048 shadow map, three lamps, fog, smoke, 4x anti-aliasing. Geometry, textures, movement and camera come from one file. Draw calls agree within 4 %.

**Processor time of one picture, ms, median.** Drawing itself left out, 536 pictures each, large and extreme measured twice:

| | small, 154 calls | large, 417 calls | extreme, 530 calls | download, gzip |
|---|---|---|---|---|
| **three.js WebGL 2 (now)** | 0.7 | 1.0 | 1.45 | 194 KB |
| PlayCanvas WebGL 2 | 0.6 | 0.95 | 1.4 | 776 KB |
| PlayCanvas WebGPU | 0.8 | 1.2 | 1.8 | 776 KB |
| Babylon.js WebGL 2 | 1.1 | 1.45 | 2.05 | 1,987 KB |
| three.js WebGPU | 1.3 | 1.9 | 3.2 | 316 KB |
| Babylon.js WebGPU | 1.6 | 2.85 | 4.25 | 1,987 KB |

Downloads are whole libraries; Babylon.js and PlayCanvas get smaller when unused parts are left out at build time.

**Average frames a second on the player's PC**: RTX 3070 Ti, Chrome 159, Windows, 1920 x 1080, without waiting for the screen, mean of two rounds:

| | small | large | extreme |
|---|---|---|---|
| **three.js WebGL 2 (now)** | 900 | 608 | 503 |
| PlayCanvas WebGL 2 | 738 (-18 %) | 668 (+10 %) | 544 (+8 %) |
| PlayCanvas WebGPU | 977 (+8 %) | 628 (+3 %) | 487 (-3 %) |
| Babylon.js WebGL 2 | 989 (+10 %) | 570 (-6 %) | 493 (-2 %) |
| three.js WebGPU | 769 (-15 %) | 463 (-24 %) | 351 (-30 %) |
| Babylon.js WebGPU | 592 (-34 %) | 280 (-54 %) | 218 (-57 %) |

The scene is simpler than a match, so these are not frame rates of the game. On the card itself PlayCanvas WebGPU needs less in the large scene (0.83 instead of 1.39 ms), but the processor eats that up again.

What others report fits: three.js users see about twice the processor cost for each object with WebGPURenderer ([three.js forum, r183](https://discourse.threejs.org/t/webgpurenderer-2x-slower-cpu-and-5-10x-slower-first-frame-than-webglrenderer-on-many-mesh-scenes-r183-same-on-both-backends/91904)).

## Against the list

Measured = above. Read = from documentation, not tried here.

| | three.js WebGL 2 | three.js WebGPU | Babylon.js 9 | PlayCanvas 2 |
|---|---|---|---|---|
| picture in the comparison | reference | same | same, smoke a little darker | same after tuning the lights |
| many lamps at once | every lamp costs on every surface | as WebGL | clustered lights, both backends (read) | clustered lights, both backends (read) |
| compute shaders | no | yes | yes, WebGPU | yes, WebGPU; backend is called beta in its manual (read) |
| our own shaders | 23 files work | to be written anew (TSL) | to be written anew | to be written anew |
| physics, animation, loading | our own, independent of the engine | the same | has its own, we would not need it | has its own, we would not need it |
| multiplayer | our own, independent | the same | the same | the same |
| devices | every browser with WebGL 2 | Chrome, Edge, Safari 26, Firefox on Windows; the rest needs a fallback | WebGL 2 or WebGPU | WebGL 2 or WebGPU |
| effort | none | high | very high | very high |

Browser support: [web.dev](https://web.dev/blog/webgpu-supported-major-browsers). Others looked at and left out: Orillusion (WebGPU only, version 0.9), Unity and Unreal (large downloads, no longer a page that builds itself from files on GitHub).

## If we moved

**To be replaced:** everything that draws: 102 files with three.js, 2.1 MB of source. Map views, weapon forge and materials, soldiers, effects, light and post-processing, Gunsmith, lobby, menu stages. 23 of them with shaders.

**Stays:** rules, maps as data, bots, line of sight, weapons, attachments, balance, network code, accounts, saves, menus, sound, Brawl, Story. 199 of the 301 source files do not know three.js.

**Risks:** 543 weapons and 106 maps to compare one by one; a different look of light and shadow; two renderers to keep alive for months; iPhones, where memory is short.

**Phases, only after a yes:** (1) results from real machines; (2) one map, one weapon and bots in the new engine beside the old one, with the real rules, behind a switch; (3) measure with the Lab on PC and iPhone, stop if the gain is not there; (4) weapons and Gunsmith; (5) maps by size; (6) new engine as the default, the old one for one more month as the way back.

## What does more, without moving

These are the gains people expect from a new engine, and they can be had here: fewer draw calls for soldiers and weapons (fused parts, done in part), clustered or baked lamps for night maps, less resolution for the costly passes. The Lab shows which one is worth it.

## What is still open

`lab/engines/` on an iPhone with iOS 26. The recommendation for the PC stands either way.

**It changes if** another engine has at least 25 % more frames a second than three.js WebGL 2 in the large and the extreme scene, and is not slower on the iPhone. On the PC that is not the case.
