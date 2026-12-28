# Arena FPS: the battlefield answers (v4.15)

| Part | File | What it does |
|---|---|---|
| Suppression | `arsenal/src/arena/suppress.js` (rules), `arsenal/arena_near.js` (page) | Counts enemy bullets passing within 1.9 m or striking within 1.6 m. One is noticed and gone; sustained fire adds up. Edges darken, sound dulls, the view rolls a little round its own middle, so the point of aim stays. No damage, no jams, no loss of aim or speed. Computer players aim a little wider when pinned. Setting: near. |
| Materials | `arsenal/src/arena/through.js`, `gfx/kinds.js` | The depth of a cartridge (`cartridge.js`) times a share for each material: plasterboard 1.7, wood 1.25, thin sheet 1, stone and thick steel .5, reinforced 0. One wall per bullet, as before. At a flat angle a bullet glances off steel, sheet and stone once, with a third of its damage. |
| Electricity | `arsenal/src/arena/grid.js` (rules), `night_view.js`, `arsenal/arena_power.js` | After dark every map has 2 to 5 circuits: a fuse box each and, where the middle has room and lamps, a generator. Breaking one darkens its part only. One lamp in five has a battery and turns red. Shot lamps stay out. Search and Destroy starts whole again each round. |
| Ordinary weather | `arsenal/src/arena/front.js`, `events_view.js` | Between the announced events: cloud, drizzle, shower, mist / thicker and thinner snow / breeze and dust. Always to a neighbour, over 22 seconds, fog at most .27. Wet ground, puddles and snow build up and go. From one seed. |
| Ground and wetness | `arsenal/src/arena/soak.js` | Dust, snow, mud, wet and grass each in their own way for steps, crawling, slides and falls. Prints in snow, sand, mud, and wet ones after water; at most 90 (40 on phones), one draw. Clothes, sleeves and gun get wet from swimming, wading and rain, drip and dry. Falling walls give off dust that drifts with the wind. |

| Wounds | `forge.js` (uCond.w), `arena_near.js`, `gfx/post.js` | Every hit leaves blood on the gun and the sleeves; water washes it off, a new life starts clean. Below 36 % health: colours fade, a faint red in time with the heart, dark from the edges, dull sound; close to the end the eyes nearly close for a moment every five seconds. The sights and the controls stay as they are. Settings: crit, blood. The blood is one value for all guns in the picture, so a gun somebody else holds shows it too. |

## What was there already
Doors, glass, crates, barrels and walls of five materials that break and open ways, also for computer players; marks for each surface; announced storms, fog, sandstorms, blizzards; smoke that drifts; lamps that can be shot; water, dust and snow on the gun from a map's own weather.

## Maps
Circuits: all 48, after dark. Weather: 24 temperate, 5 rainy, 3 snow, 10 dry. None in the six that are rooms, space or the simulation.

## Not done
- No new breakable fences or equipment were placed in maps, apart from the boxes and generators.
- Weather does not change what a wall lets through, and wetness never affects a weapon.
- There is no online play, so nothing is sent. The rules are kept apart from the pictures, and weather comes from one seed, so that it can be.
- Plants do not yet bend more in stronger wind.

## Checks
`node arsenal/tools/arena_field_check.mjs` · `python3 frontend/tests/arena_field_test.py`

Speed, `bench.html`, Boxyard, High, software renderer, two runs each: 10.2 and 10.3 pictures a second before, 10.7 and 10.9 after; calls 246 and 222. This shows that nothing got much slower on this machine. It says nothing about a real phone.
