# ARENA FPS arrival and calling of rewards (v3.68)

Universe: PCM_REALISM_ARENA. No online play exists in ARENA FPS, so nothing here has to be kept in step between devices.

## Arrival (`arsenal/src/arena/deploy.js`, shown by `arsenal/arena_show.js`)
Pictures only. The match has already put everybody in his place and stands still meanwhile; everybody in the film ends exactly there.

| Way | Maps that wish for it |
|---|---|
| helicopter, down two ropes | roofs, canyon, site09, tideline, breakwater, coldfront |
| truck | yard, snow, neon, district |
| parachute | temple, dustline, deadcity |
| on foot | bunker, lab, ward, chaos, killhouse |
| simply there | orbit, every mode without teams, courses have none |

`waysOf` looks into the map: open sky for the helicopter and parachutes, a straight level lane for the truck, room to walk. If the wish does not fit the starting place, the next one is taken, so a map can have another way in another match. Up to six of the squad are shown; one who starts too far away or behind a wall is there already. Names and guns are the real ones of the match. 4 to 6.2 seconds, whole only the first time a map is played in a session.
Then one move without a cut (`into`, 2.2 seconds) from outside into first person: round the player to his back, over the shoulder, into his head; then the gun comes up. The way is looked up against the walls beforehand and smoothed. The short version is this move alone.
Setting `intro`: 0 off, 2 always short, 1 whole the first time, 3 always whole. Any key or the button skips. Reduced motion: a still picture.

## Calling a reward (`ops.js`, `ops_models.js`, `ops_view.js`, hands in `range.js`)
| Device | Rewards | Key to effect |
|---|---|---|
| tablet, a place on the map | mortar scat carpet silent cruise | choose, then 0.24 s |
| laser designator | airstrike gunr care airdrop lifter | choose, then 0.48 s on the target |
| radio | uav cuav adv watch heli owl | 1.1 s |
| controller | gunship doorg hounds hammer | 0.65 s |
| from the hand | kite shep sting bombk starl | 0.65 s |
| switch | suit black last | 0.65 s |
| carried and set down | ammo cover trophy sentry post plates skyg humt bulw scout boomc mule | choose, then 0.34 s |

One moment counts: `M.skUse` is called while the device is worked. Before it: the same key, aiming, death or the end of the match put it away and the reward stays. At it: the place is checked again (laser line, distance, free space, rules); if it fails the lamp goes red, the reason is said, the reward stays. After it: firing goes straight back to the gun.
The devices with a screen are held with the glass turned to the eye (3 to 9 degrees off, before v3.70 28 to 43). The tablet asks the radar once for each reward (`SWEEP` in ops.js: 55 m/s, places kept 6 s): everybody the edge meets is drawn where he was then, on the tablet only. Putting it away and taking it out again gives no second look; a Counter-UAV of the enemy blocks it, and the look is kept for later.

Changed for players: a call now takes 0.6 to 1.2 seconds in which one cannot shoot, and rewards of the tablet can be put on any open place of the map instead of only where one looks. Costs, damage, times and limits of the rewards are the same.
Computer players call at once as before; from outside a hand goes to the radio for a second.

## Tests
`arena_ops_test.py` (13 checks: all 40 rewards from key to gun, putting away, death, refusal, laser cut, walking off, reload, tablet, the radar look, the angle of the glass, end), `arena_deploy_test.py` (7 checks: all ways of 19 maps, and the move into first person). Emulated Chromium with a software renderer. Not tested: real phones, Safari, Firefox, how sounds are to the ear.
