# Arena FPS · 3D models (v3.96)

Universe: PCM_REALISM_ARENA. PCM Original, Brawl and Legacy Realism are untouched.

## What the pipeline is
Nothing is imported: there is no glTF, OBJ or FBX file and no model by anyone else. Every shape is made by code when it is first needed (`arsenal/src/forge.js` weapons, `gfx/soldier.js` people, `arena/props_view.js` + `gfx/shapes.js` things on the maps), then kept.

What was wrong before v3.96:

| Finding | Done about it |
|---|---|
| People were about thirty separate parts, with gaps and hard steps at the joints | One skin over 11 joints; elbows, knees, hips and shoulders follow two joints at once |
| Cars, vans, lorries and sandbags were boxes with tilted sides | Subdivision surfaces with windows cut into the body |
| In mirrored props faces could turn the other way than their light direction | The order of the corners now follows the light direction |
| Close-up round weapon parts showed their corners | More segments for barrels, tubes and rings in the close view |
| Large blocks had edges of no width, which never catch light | Edges broken by up to 35 mm at Fine and above |

## Subdivision surfaces
`gfx/subdiv.js` is Catmull–Clark with creases: a cage of few points says what the shape is, each step rounds it and quarters its faces. An edge can stay sharp for good or for some steps. Corners get one light direction where the surface is smooth, weighted by angle, and separate ones along a crease. A vehicle's body is rounded once before its windows are cut out; the other way round the body draws back from its own window frames.

Not subdivided on purpose: walls, containers, crates, rails, machined weapon parts. They are flat with sharp edges in reality.

## Steps
Setting *Model detail* (`mdl`): Very Low 0 · Low 1 · Medium 1 · High 2 · Ultra 2 · Extreme 3. At 0 props are the older simple ones.

| Soldier | Triangles |
|---|---|
| far | 6.7 k |
| usual | 18.9 k |
| near | 47 k |

A figure changes step by its distance; one set of shapes for each of the four outfits is shared by everybody who wears it.

## Cost
Median time for a frame, same scene with 9 bots, 640×360, software renderer on 2 cores (no graphics card, so only the comparison means something):

| Scene | v3.95 | v3.96 |
|---|---|---|
| Boxyard, Low | 72.6 ms | 66.2 ms |
| Boxyard, High | 209.6 ms | 203.6 ms |
| Touchdown, Medium | 126.2 ms | 129.0 ms |
| Touchdown, High | 195.7 ms | 211.1 ms |

## Checks
`node arsenal/tools/arena_shapes_check.mjs`: whole surfaces, right side out, light directions on the side the face shows, no unknown surface, no growth beyond the outline. `frontend/tests/arena_gfxset_test.py`: the setting changes the picture.

## Limits
- Buses, trams, helicopters, the tank and the forklift are still built from bevelled blocks and cylinders.
- Bushes are still flat leaves. Palms have single leaflets but no thickness.
- Faces are covered by a mask or scarf; there is no modelled face.
- Not looked at on a real phone or graphics card.
