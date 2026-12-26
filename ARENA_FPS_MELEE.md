# ARENA FPS: close combat (v3.71)

Universe: PCM_REALISM_ARENA. Only the player's own blows are changed; damage, reach, length of a swing and everything of the guns are as before.

## What was there
- Gun as a club (V): three thin rays at 42 % of the movement. Melee weapon: one ray 90 ms (heavy: 330 ms) after the key, counted by a clock of the page and not by the animation, so before the weapon was there.
- The ray of a melee weapon followed the camera of the hands, which dips about 20 degrees during a swing. Close up it went between head and trunk and hit nothing.

## What happens now (`arsenal/src/arena/lunge.js`)
1. **Who is meant.** Enemies inside distance, angle and height, in sight to chest or head, not dead, not protected after coming in, not invisible. The one nearest to the line of sight; distance counts a little.
2. **The step.** Speed toward him so that it ends 1.3 m away when the blow lands. Near: none. It goes through the ordinary movement, so walls, steps and falling hold. It stops at a corner, a wall, a hole, when he dies, or when he is out of the angle. Holding back means no step.
3. **The blow.** At the moment of the animation when the weapon is there (35 % of a stab, 43 % of a swing, 42 % of a gun). First the plain line of sight; if it misses, somebody within reach and 30 degrees is hit in the chest. If somebody was meant but is not there yet it stays good for 0.09 s. One blow hits one person once. Walls, doors and panes stop it.

| `LUNGE` | value | |
|---|---|---|
| more, max | 1.3 m, 4.2 m | beyond the reach of the weapon, and in all |
| cone | .62 to .30 rad | half angle, near to far |
| v, out | 9.4 m/s, .1 s | fastest, running out |
| stop, min | 1.3 m, .14 m | end of the step, smallest step |
| steer, chase | 2.4 rad/s, .45 m | correction of direction, more when he moves away |
| view | 1.7 rad/s, .13 rad in all | how far the view turns by itself |
| air, low, tired | .6 .7 .7 | shares in the air, crouching, out of breath |
| en | .12 | breath of the tactical sprint |
| cd, miss | .55 s, .95 s | until the next step |
| arc, win | .52 rad, .09 s | how far beside, how late |

The share of the swing at which it lands is `HITAT` in range.js. A swing takes as long as before, but the hit of a knife comes about 0.06 s later and that of a heavy weapon about 0.1 s later than before, because it now waits for the animation.

## Tests
`arena_melee_test.py`, 27 checks with the gun and with a knife: 0.6 to 3.2 m, too far, beside and behind, coming, leaving, running away, strafing both ways, three at once, wall between, protected, invisible, friend, dying on the way, holding back, pressing without end, in the air, crouching, running, sliding, hole in the floor, and the button on a phone. Emulated Chromium.

## Limits
- There is no online play, so there is nothing to synchronise; one set of rules decides both sides. Computer players do not make the step; their blows are as before.
- The step is seen in first person only. Not tried on real phones or by human players: how it feels is not judged.
