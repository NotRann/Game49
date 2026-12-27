# Arena maps from lines and outlines (v3.99)

## Why the older maps look like stacked blocks
Every solid in the game was a box along the axes, or a straight ramp along an axis. The collision world knew no other shape, maps were lists of boxes typed as coordinates, and the picture was made from those same boxes. No map imported a mesh, no map used a curve. The look is therefore the result of the data format, not of missing textures.

## What was added
| File | Purpose |
|---|---|
| `arsenal/src/arena/prism.js` | solids with any convex outline, a sloping top or underside; nearest point, rays, push-out |
| `sim.js` | a body slides along walls at any angle; line of sight, ground and paths know the new solids |
| `aero.js` | wall running round a bend: one run over all pieces of a wall, the view turns along |
| `arsenal/src/arena/forms.js` | the drawing tools |
| `aero_debug.js` | the movement picture of the developer console |

### Tools in `forms.js`
`curve` (smooth line through points), `lines`, `arc`, `offset`, `round`, `shrink`, `convex` (any outline into convex parts), and on `Forms`: `wall`, `deck` (floors, ramps, bridges), `rail`, `slab`, `house` (openings, sunk fields, posts, foot and head), `column`, `stairs`, `sweep`, `pipe`, `beam`, `ribs`.
Each call writes the solid and the picture from the same points. Curves are drawn with the direction of the true line, so they shade smoothly.

A map gives `forms(F)` for one half (drawn twice, the second turned by half a turn) and `whole(F)` for what stands once.

## Checks
- `node arsenal/tools/arena_prism_check.mjs`: solids, rays, sliding along walls
- `node arsenal/tools/arena_forms_check.mjs`: nothing invisible stops a body, nothing visible lets one through, both halves alike
- `node arsenal/tools/arena_boost_check.mjs`: boost, fuel, bent walls, every wall of the long course both ways
- `node arsenal/tools/arena_links_find.mjs MAP`: finds ways through the air for the computer players with the real pilot; `MAP runs` tunes a chain of walls

## Developer picture
Settings, developer console on: "DEV · Movement picture". Walls that can be run (sea green), thrust ways (orange) with metres, height won and room above the head, starts, objectives, and in the second step the edge of every solid.

## Older maps that would gain most (not changed)
Grand Curve and The Aurelia (their names promise curves), Orbital, High Terrace, Vernissage, Thrust Yard, Fracture. Yards of containers, the bunker and the killhouse are boxes in reality and gain little.
