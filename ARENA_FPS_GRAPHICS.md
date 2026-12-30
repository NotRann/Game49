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

## Lighting overhaul (v3.81)

**Found.** Three.js r188, WebGL2, forward rendering, linear half-float buffer, ACES curve. The parts were there, their balance was not: the sky lit the shade almost as strongly as the sun lit the open, the sky itself burned out to white, haze was brighter than what it covered, and dark places had one flat tint. No other engine is needed.

**Changed**
* `gfx/look.js`: by day the sun is much stronger than the sky, less so behind cloud (`cloud`). Shade takes the colour of the sky, the underside of things the colour of the ground. Places that are dark by nature (Neon Alley, Midnight, Yule, Orbit) have their own balance (`dark`). Strong tints were taken back in Neon Alley, Midnight, Yule, Rooftops and Chaos.
* `gfx/world.js`, `gfx/gx.js`: two sun shadow maps. The whole arena once (again when a wall falls), and a fine one of 32 m round the player every frame with everything that stands and moves (1.6 cm per texel), faded into the first. PC only, from shadow size 2048.
* `gfx/post.js`: light shafts (the line of sight asks the sun's shadow at 12 or 20 steps), floor reflections (screen space, for puddles and smooth floors only).
* `arena/play.js`: eye adaptation. Read from the light grid, not from the picture, so a shot or a lamp cannot make it pump. At most 55% brighter in the dark. Off at night.
* `gfx/tiers.js`: three new settings (light shafts, floor reflections, eye adaptation). Profiles: Medium = mobile, High = balanced, Ultra = high-end.

**Cost**, median of 9 frames on a software renderer without a graphics card, before → after, Container Yard / Breakwater: phone preset 151 → 133 / 154 → 141 ms, High 282 → 370 / 300 → 412 ms, Ultra 603 → 610 / 571 → 659 ms. These numbers only compare the two versions. Draw calls hardly change (177 → 180). **Real graphics cards and phones have not been measured.**

**Limits.** Floor reflections show only what is in the picture. Light shafts come from the sun, not from lamps. Shadow edges have one width, they do not widen with distance. The light grid is not worked out again when a wall falls. Rooms under a roof have no shadow maps from their lamps, only the light grid and contact shade.

## Materials overhaul (v3.82)

**Audit.** All arenas share one library of 18 surfaces made by the graphics card, so faults were everywhere at once: bricks three times life size, concrete with craters, relief two to three times too deep, blurred surfaces at arm's length, the same tile visible again and again, nothing dirty and nothing written anywhere.

* `gfx/surface.js`: concrete (sheets, tie holes, fine pores, water marks), asphalt, brick (courses of 7.5 cm), cut blocks, tiles and corrugated steel (small rust with a dark edge, drips, scratches) made again. Relief of the others reduced. New: a grain picture for what stands within eight metres.
* `gfx/gx.js`: grain by kind of surface (glazed tile almost none, concrete most); asphalt, sand, snow, rock and plaster mix in a second turned copy, so the tile is not seen (High and up); dirt by place: foot of walls, water marks, worn patches on the ground. How much belongs to the arena (`wear`, `dirt` in `gfx/look.js`): laboratory 0.18, dead city 1.
* `gfx/decals.js`: 32 marks in one picture of 1024 px, one mesh for each arena: oil, drips, tyres, patches, drains, covers, leaks, rust, damp, bullet marks, vents, signs, posters, container numbers. Each lies whole on one flat face with free air before it. The names on them are our own and say nothing about the match.
* `gfx/detail.js`: finer and denser grass, same places and height.
* No solid, way, start or bullet path was changed: everything here is drawn only.

**Cost**, same measurement as above, v3.81 → v3.82, Container Yard / Breakwater: phone preset 126 → 152 / 155 → 145 ms, High 345 → 372 / 372 → 378 ms, Ultra 689 → 724 / 627 → 806 ms. Single runs differ by 10 to 20% on this machine.

**Limits.** No photographed textures: everything is made from numbers. No new props that stand in the way, because they would need collision. Marks on a wall stay when a breakable wall beside them falls (they are not placed on breakable parts). Trees and buildings behind the walls are still simple shapes. Not seen on a real graphics card or phone.

## Graphics and rendering overhaul (v3.94)

**Audit.** Renderer: Three.js r188 on WebGL2, forward, linear half-float buffer, ACES. Already there from the earlier stages: light grid, two sun shadow maps, contact shade, glow, light shafts, screen reflections, weather, 21 settings in one long list. Faults found by looking at the same twelve scenes on every preset:
* Medium to Low was a different game: the grey studio picture used for reflections on low presets washed colours out (a sunset roof was almost white), so Low was also brighter than High in dark arenas. It now has its own strength and exposure.
* Night on Medium and up lay under a grey veil: a lift of the black level meant for daylight. The weapon in hand could not be seen while empty walls were grey. Black is black now, the exposure at night is higher, and low and high presets show about the same.
* Rain on MSAA presets drew black dashes (edges of a drop read past its end).
* Changing the preset in a match kept the strength of the sky light of the old one.

**Settings.** 35 in 8 folding categories (`GROUPS`, `SET` in `gfx/tiers.js`), with a line of explanation where the name does not say it. "ปรับเอง" shows how many in a category differ from the preset. Presets Very Low to Extreme and Automatic as before; saved choices stay valid. FPS limit stays in the same panel.

| New | What it is | From preset |
|---|---|---|
| Clouds 1/2/3 | flat; or a layer with depth, walked through in 10 or 18 steps, lit by the sun | 2 Ultra, 3 Extreme |
| Bounce light | half-size pass: colour of lit surfaces nearby, from the picture | Ultra |
| Contact shadows | 9 or 16 short steps toward the sun in the picture, only on faces the sun can reach | High |
| Near shadow distance | half width of the fine shadow map, 10 to 28 m | High (PC only) |
| Planar reflections (`gfx/planar.js`) | the scene drawn once more from below one level: puddles, polished floors, water | Ultra |
| Water | waves, depth, foam at the shore from a distance map | waves Medium, all Ultra |
| Parallax mapping | joints of brick, block and rock with depth, up close | Ultra |
| Wind in leaves | leaves bend, trunks do not | Medium |
| TAA | shifted samples and history, clamped to its neighbours | by choice |
| Anisotropic filtering, detail distance, film grain, chromatic aberration, colour grading on or off, dynamic resolution on or off | as named | – |

**Comparison scenes.** Graphics settings → "ดูฉากทดสอบภาพ 12 ฉาก" (`arena_gfxlab.js`): daylight, sunset, night, rain, indoors looking out, wet tarmac, puddles, water, polished floor, metal, vegetation, fire and smoke. Alone, no clock; arrows change the scene, numbers the preset, a menu on phones. `python3 arsenal/tools/gfx_tour.py out.jpg URL low,high,extreme` puts the same scenes side by side in one picture.

**Checks.** `arena_gfxset_test.py`: each setting is switched between two values on a scene where it applies and must change the picture; the menu holds all of them; scenes open and change. `arena_gfx_test.py`: presets, switching in any order, nothing left behind. All in an emulated browser on a software renderer; pictures were looked at. **Not seen on a real graphics card, a real phone, Safari or Firefox, and speed there is not known.** Automatic starts phones on Medium and computers on High and lowers the number of pixels when pictures come late.

**What a page cannot do, or this one does not, and has no setting for**
* Hardware ray tracing, DLSS/FSR frame generation, exclusive full screen, V-Sync off, HDR output to the display: not open to WebGL2 pages.
* Cascades: two sun maps (whole arena and near), not four. Lamps cast no shadow maps of their own.
* Local reflection probes: rooms reflect the arena's sky dimmed by the light grid; mirrors work for one level per arena.
* Texture streaming: surfaces are made on the card from numbers, there are no files to stream.
* Occlusion culling: only what is outside the view is skipped.
* Clouds with depth are in the sky only: no flying through them, no moving cloud shadow on the ground.
* Bounce light and screen reflections know only what is in the picture.

## Surfaces, leaves and smoke (v2.0)
Universe: PCM_REALISM_ARENA. Three.js r188 stays. No picture filter was added.

**Found.** Light, shadows, reflections, fog and the last image step were in place (v3.81, v3.94, v4.54). What still looked like a toy: every edge equally clean and hard, hedges and trees of smooth balls, one roughness over a whole gun, smoke and blasts of flat discs. Some long walls were patchy because the shade at their foot was worked out per piece.

**Changed.**
| Part | File |
|---|---|
| Worn edges, chips to bare metal with rust, dirt in corners, rain streaks, an edge that catches light. Distances to the edges are kept with the mesh, no extra pictures | `gfx/edges_at.js`, `gfx/gx.js`, `arena/view.js` |
| Leaves: hedges, trees and bushes of sprigs round a dark heart, bent light on them. As thick as before, so nobody is seen through one who was hidden | `gfx/leaves.js`, `arena/props_view.js`, `arena/props_ww.js` |
| Grass ground, folds in cloth, small differences between things of one kind | `gfx/surface.js`, `gfx/gx.js` |
| Guns: roughness that varies, hair scratches, dust, a light edge | `forge.js` |
| Smoke lit by the sun with lumps, fading into the ground; blasts with a fire core, a dark column, ground dust and splinters | `arena/gear_view.js` |
| Haze: less glow against the sun, people stay readable | `gfx/gx.js` |

**Setting.** One new one, "Wear and grime": Off, Colour, Full. Very low, Low and Medium: off. High and above: full. The presets and the other settings are as they were.

**Cost**, milliseconds for one picture, 960 × 540, software renderer on 2 cores (before → now). It says which side costs more, not how many frames your computer makes.
| | Low | Medium | High | Ultra |
|---|---|---|---|---|
| BOXYARD | 248 → 216 | 286 → 301 | 650 → 554 | 1055 → 1153 |
| BOCAGE | 267 → 246 | 389 → 343 | 664 → 576 | · |
| BLACKSITE | · | · | 546 → 561 | · |

Single runs differ by about a fifth. Programs the graphics card has to build: 75 → 71, 78 → 72, 82 → 77 on High. More draw calls on maps with plants (BOCAGE 256 → 347 on High).

**Not done, and why.** Global light that follows moving things, and reflections of what is outside the picture: this renderer has no ray tracing. Not checked: a real graphics card, phones, Safari, Firefox.
