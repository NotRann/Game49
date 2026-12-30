# Movement blur (v4.54)
Universe: PCM_REALISM_ARENA. Picture only: speed, fuel, stamina, weapon handling, recoil and damage are not touched.

## What was there
- One last image step (`arsenal/src/gfx/post.js`, `FIN`) with a smear of a turning view (`mblur`, off in every preset). Nothing for speed.
- Running is the ordinary movement at 7.2 m/s; sprint is `me.tac`.
- Thrust exists in three places: the thruster pack in the air (`b.jet`) and in a slide (`b.sj`), both in `aero.js`, and the thrusters of the maps without gravity (`zerog.js`). Wall running is `b.wr`, running up a wall `b.wu`. Soldiers of the NEXUS era have no thrusters.

## What it does
- `arsenal/src/arena/rush.js` reads those states and works out one number (0 to 1) and a direction. Each kind has a steady share, thrust and walls also a push when they begin that falls to a third in 0.26 s. The stronger of the two counts; they are never added.

| | Steady | At its start |
|---|---|---|
| Walking slowly, aiming, crouching | 0 | |
| Running | 0.20 | |
| Sprint | up to 0.39 by speed | |
| Wall running | 0.40 | 0.84 |
| Pack in the air | 0.46 | 1 |
| Pack in a slide | 0.52 | 1 |
| No gravity: burst | 0.38 | 0.92 |
| No gravity: plain thrust | 0.14 | 0.50 |

The number shown follows these within a few frames, so a push is seen at 0.6 to 0.8 of them.
- The last image step draws streaks away from the point one moves toward: eight samples, none in the middle, less on what is far away, never on weapon and arms. Averaged by brightness, so lamps do not grow.
- Weaker while shooting, aiming and looking at one's own feet. None while dead, on a cable, climbing, in films or during the countdown.

## Settings
Graphics, Post-processing, "เบลอตามความเร็ว" (Movement blur): Off, Low, Medium, High. Very Low and Low: Off. Medium (phones): Low. High and above: Medium. Always off when the device asks for reduced motion.
On Very Low and Low there is no image step; choosing it by hand there brings one.

## Cost
No pass and no draw call more on Medium and above. Measured without a graphics card, 960 x 540, High: 434–438 ms a picture off, 437–443 standing, 458–496 in motion. A graphics card does this far faster, but none was measured. On Medium the depth of the picture is now kept as a texture.

## Limits
Not through night vision goggles, which draw their own picture. A wall closer than 0.8 m and within 0.42 m of the middle line counts as weapon and stays sharp.

## Checked
`frontend/tests/arena_rush_test.py`, 26 checks with real keys. No human playtest, no real phone, no real graphics card.
