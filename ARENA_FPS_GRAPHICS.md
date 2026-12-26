# ARENA FPS: graphics

ARENA FPS and its firing range only. Brawl, Campaign, REALISM and the Arsenal are not touched: the additions are switched off there (`GX.key` is empty).

## What was there before v3.61 (audit)
* Three.js r188 on WebGL2, forward rendering, one directional light, one hemisphere light, a studio cube for reflections. No other engine is needed for anything below, so none was considered.
* Arenas: solid boxes in a few merged meshes, colour pictures of 256 px painted on a canvas, no relief, one roughness for each surface, a painted gradient instead of shade. No shadow of any building.
* The weapon in hand already had metal and roughness by part, wear, its own shadow map and ambient occlusion (`light.js`). That stays.
* Quality had three steps that changed only the number of pixels and the weapon's own shade.
* No picture buffer: tone curve in every material, no glow, no edge smoothing on phones.

## Stage 1 and 2 (v3.61): foundation, light, materials
| File | What it does |
|---|---|
| `arsenal/src/gfx/tiers.js` | six presets and 18 single settings; what each one switches |
| `gfx/surface.js` | 16 kinds of surface made by the graphics card from numbers: colour, relief, roughness, metal. No picture is loaded |
| `gfx/world.js` | the sun's shadow of the whole arena (drawn once, again when a wall falls); light that reaches a place from the sky, from sunlit walls and from ceiling lamps, on a grid, worked out with the rays of the match; the arena's own sky for reflections |
| `gfx/gx.js` | puts all that into the shaders, with low haze, glow round the sun, wet ground, puddles, snow on ledges |
| `gfx/post.js` | linear buffer, contact shade, glow, sharpness, tone curve, colours of the arena, FXAA or MSAA, motion blur and depth of field (both off by default) |
| `gfx/look.js` | what belongs to each arena: place of the sun, haze, wetness, snow, tuning |

| Preset | Pixels | Surfaces | Relief | Sun shadow | Indirect light | Edges | Contact shade | Glow |
|---|---|---|---|---|---|---|---|---|
| Very Low | 0.75 | 128 | – | – | – | – | – | – |
| Low | 1 | 256 | – | 1024 | – | – | – | – |
| Medium (phones) | up to 1.35 | 256 | yes | 2048 | yes | FXAA | – | – |
| High (PC) | up to 1.5 | 512 | yes | 2048 | yes | FXAA | yes | yes |
| Ultra | up to 2 | 1024 | yes | 4096 | yes | MSAA 4x | yes | yes |
| Extreme | up to 2.5 | 1024 | yes | 4096 | yes | MSAA 4x | fine | yes |

What these are and are not: the sun's shadow is one map for the whole arena, not cascades, and moving people do not cast into it yet. Indirect light is a grid of 1.5 to 2 m, so thin walls let a little through. It is not worked out again when a wall falls. There are no screen-space reflections: shiny things show the arena's sky, not their neighbours. V-Sync cannot be switched off by a page.

After a match the settings may suggest another preset from the time a frame took. Nothing is changed by itself except the number of pixels, as before.

Checks: `frontend/tests/arena_gfx_test.py` (every preset draws without shader errors, switching in any order gives the same picture, no textures are left behind). **Speed on real graphics cards and phones has not been measured**: tests run on a software renderer.

## Stage 3 and 8 (v3.62): buildings, sky, weather
* `gfx/detail.js`: frames round doors and panes, copings, plinths, corner posts, rails and door bars on containers, cleats on ramps, pipes and boxes high on walls, ducts under ceilings, lamps in every closed room (they also light it), stones and tufts along walls. Worked out from the solids of the arena. Nothing here stops a body or a bullet; below head height it stands out at most 8 cm.
* Sky: thin cloud, sun disc and glow (Medium and up).
* `gfx/weather.js`: rain (Neon Alley, Black Tideline, Breakwater), snow (Snowgate, Cold Front), blowing dust (Sand Temple, Canyon, Dustline), ash (Dead City). It does not fall through roofs. Fixed for each arena, never by chance, thin so that it hides nobody, and can be switched off. Weather has no sound and no effect on play.
* Not there: thunderstorms, sandstorms that block the view, footprints, heat haze.
* The pictures of the arenas in the menu were taken again from the game (Ultra).

## Stage 5 and 6 (v3.63): people, impacts, blasts
* `gfx/operator.js`: computer players are now shaped people in PCM's own outfits: fatigues with printed cloth, plate carrier, pouches, knee pads, boots, gloves, three helmets and a cap with headset, face always covered. Colours follow the arena, the side colour stays on arms, back, chest and helmet. The body that can be hit is the same as before.
* New in their movement: breath, push of each shot, jerk when hit, leaning into a strafe, gun lowered while running with nobody in sight, hand to the belt while loading. Dying is still the old fall. They do not lie down or dive.
* Their shadow falls on ground and walls, in the open, at Medium shadows (2048) or better on PC, within 17 m of what the player looks at. Phones keep the soft patch under the feet.
* `gfx/marks.js`: marks and particles by material: stone chips and dust, metal sparks and bright dents, wood splinters, sand, snow. Blasts throw a ring of dust, leave smoke that hangs for two to three seconds (it does not stop bots from seeing) and a scorch mark. 50 marks of each kind, the oldest goes first.
* The player's sleeves have the cloth of the arena.
* Not there: smoke does not take light from the sun, soft smoke edges are cut where they meet the ground.

## Stage 4 and 9 (v3.64): weapons, end of the match

* Weapons, one line each with measured triangles, moving parts, aim, kick: `ARENA_FPS_WEAPON_LEDGER.md` (`sh arsenal/tools/arena_parts_check.sh ledger --doc`).
* `blades.js`: 25 melee weapons rebuilt with ground edges, tangs, shaped handles. The place of the hands and the reach are the old ones.
* `forge.js`: what a hand or a shoulder holds (stock, grip, wooden fore-end) has rounded edges and curved outlines. The trigger is a part of its own.
* `range.js`: changing guns, heat and smoke of the barrel, coated glass, steps of magnification for scopes of four times and more, brightness of the reticle. Heat and weather change only what is seen.
* `replay.js`: positions, views and shots of the last eleven seconds are written down 30 times a second and played again: the last kill, the best run of two or more kills, then the three best. Not in the record: bullets in flight, devices, broken walls (they are shown as they are at the end), the hands seen from inside.
* Not done: real refraction in lenses, moving cloth, a separate low-detail model for each weapon.
