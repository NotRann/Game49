# The bodies of the soldiers (v4.53)
Universe: PCM_REALISM_ARENA. Only the look changed: joints, animation names, hit areas and rules are those of the match.

## What was found
- The figure was already one draw per surface on a skeleton of 11 joints, but its cloth was seven capped tubes: trunk, hips, two arms, two legs, neck. They only touched or ran into each other.
- The arms hung 4–5 cm beside the trunk with a visible gap, hips ended in a ledge over the legs, the neck was a stack of rings, the head a rounded block.
- The skeleton could carry one skin: up to four joints for each corner were already possible. It was kept.
- The armour of the NEXUS era was about 60 boxes hung in front of the joints.
- Weapons floated 5–8 cm above the hands of other soldiers.

## What is there now
- `arsenal/src/gfx/body.js`: trunk, shoulders, arms, pelvis and legs as one closed skin, made from cross sections and muscle shapes melted together, walked over once with surface nets, thinned out for each distance and kept. Head with neck, and boots, are made the same way. Folds sit at elbow, wrist, waist, hip, knee and over the boot.
- The arms are modelled lifted from the trunk and turned back by `rig.js`, so armpit and shoulder have cloth of their own. Which joint pulls a corner is smoothed over about 4 cm.
- The shoulder joints moved from 25 to 20.5 cm from the middle. A lifted arm takes its shoulder up with it.
- Belts, straps, cuffs, gaiters, scarf and pockets lie on that body instead of beside it.
- `arsenal/src/gfx/plates.js`: NEXUS armour as plates cut from the skin of the body, in the same three fits, pale grey with strips in the colour of the side.
- Both hands go to grip and fore end of the weapon wherever it points.

## Unchanged
Four modern outfits, five armies of 1939 to 1945, three NEXUS fits, colours of the sides, pouches with the real magazines, the player's own arms (`hands.js`).

## Cost
Triangles of one soldier with everything he wears (v4.52 → v4.53 at most a tenth more; checked for all twelve). Draw calls are the same. The shapes are made once while a match loads; here that took 0.3 to 1.1 s longer out of about 8 to 13 s, on two processor cores without a graphics card.

## Looking at them
`python3 arsenal/tools/figure_view.py out.png "0,stand,0;us,aim,45;nexus,crouch,90" 3` draws any outfit in any pose from any side. A last argument names another copy of the repository, for before and after.

## Checked
- `frontend/tests/arena_figure_test.py`: closed skin over all ten joints of trunk and limbs, no tears in twelve poses, both hands within reach of grip and fore end, triangles.
- Looked at: front, side, back and three quarters, standing, arms raised, aiming, crouching, running, sliding, prone, sitting, in all three eras, and in running matches on three maps.
- Not checked: a real phone, a real graphics card.

## Limits
Faces stay covered or without eyes; nobody in particular is shown. Joints bend the skin linearly, so a fully raised arm still narrows a little at the shoulder.
