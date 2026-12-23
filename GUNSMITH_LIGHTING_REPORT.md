# Gunsmith lighting, ambient occlusion and shadows

## What the renderer was before
three.js 0.188, WebGL2 forward renderer, one shared 256 px material set, no occlusion, no weapon shadows. Parts met without contact shading, so rails, optics and lasers looked as if they floated.

## What it does now
| Requirement | How |
|---|---|
| Ambient occlusion | A pre-pass stores depth and normals of the weapon only. Ground-truth AO (horizon search) runs on it, followed by a depth-aware blur. The weapon's own material shader reads the result, so it darkens **ambient light only**. Nothing is painted over the finished picture. |
| Contact shadows | Short depth march toward the key light. Darkens the key light only. |
| Shadow mapping | One directional shadow map fitted to the weapon, soft PCF edges. Solid parts and attachments cast and receive. Clear glass does not. |
| Materials | Metal, brushed steel, polymer, rubber, grip and wood each have their own generated normal and roughness map. Bevels carry edge wear. |
| Studio light | "ปรับแสง" in the Arsenal: key, fill, rim, key direction, light preset, quality. Saved in `pcmGsLight`. |
| First person | Same lighting for hip, sights, firing, reload, inspection and switching. |

Attachment positions, stats, saves and animation were not changed. No baked AO is used: weapons are assembled from parts, so a bake would be wrong as soon as a part changes.

## Quality steps
| Step | AO | Contact | Shadow map | Start on |
|---|---|---|---|---|
| High | full resolution, 3 slices × 6 steps | 14 steps | 2048 | computers |
| Medium | 60% resolution, 2 × 5 | 9 steps | 1024 | phones |
| Low | off | off | 1024 | the game's performance mode |

In automatic mode the quality steps down when frames stay slower than 34 ms. It never steps up by itself, so it cannot flicker between steps. A manual choice is never overridden.

## Time per frame
Headless Chromium with a **software** renderer on 2 CPU cores. Use these only to compare the steps with each other; they say nothing about a real phone or graphics card.

| | High | Medium | Low |
|---|---|---|---|
| Desktop 1280×720 | 103 ms | 83 ms | 69 ms |
| Phone 390×844, 1.5× | – | 46 ms | 45 ms |

Download: 220 KB gzip for the viewer (216 KB before). No new image files.

## Tested
`frontend/tests/gunsmith_light_test.py`, 27 of 27. It compares captures with each effect off and on for AK-47, M4A1 with four attachments, Glock 17, Barrett M82 and Remington 870: occlusion leaves the background unchanged and makes no black smears; mapped shadows fall on the weapon and floor. It also covers the sliders, reset, quality steps, automatic step-down, texture clean-up, phone layout and performance mode.

## Limits
* The pixel comparison covers five weapons, not all 338. All 338 use the same materials and the same light.
* Occlusion works from what the camera sees. Something hidden behind another part cannot darken it.
* Not tested on a real phone, a real graphics card, Safari or Firefox.
