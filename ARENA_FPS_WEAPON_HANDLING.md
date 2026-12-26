# ARENA FPS: how guns are handled (v3.66)
Universe: PCM_REALISM_ARENA. Arena and its firing range. The workshop of the Gunsmith and every other mode are unchanged, except that the eight tube launchers now show their real loading there too.

## Audit: what was there
| Part | State before | Done now |
|---|---|---|
| Reloads | own mechanism for magazines, belts, shells, clips, cylinders, hinged barrels, crossbow, RPG, six-shot launcher, one gun in each hand | kept |
| | 8 tube launchers only dropped out of view | real loading (`tubes.js`) |
| | launcher under the barrel: two shots with nothing between | tube open, round in, shut: 1.55 s |
| Recoil | own path per gun, view and gun pushed the same way once (`recoil.js`) | kept; the push settles sooner in light guns and later in heavy ones, the size is unchanged |
| Aiming | own times per gun and part (`aim.js`) | kept |
| Tactical sprint | own carriage per kind (`sprint.js`) | kept |
| Run | one pose for every gun | nine |
| Walking | one rhythm for every gun, not tied to the steps | steps from the real speed; sway, nod and roll by weight and length |
| Crouched, lying, crawling, sliding, jumping, landing, sidestepping | only the view moved | the gun moves, eight sets (`handling.js`) |
| Long fire | nothing | the shoulder goes in behind the gun, by kind |
| Changing guns | own movement by class and weight (v3.64) | kept |
| Melee | one blow per kind | a second blow at once comes back from the other side: same length, same moment of the hit, same damage |
| Inspection | own order for every gun (`profiles.js`, `inspect.js`) | kept |

## Weight
`handOf()` works it out from class, length and the time the gun needs to come up **with its parts**. A part that makes a gun slower to raise also makes it swing slower; a part without influence on handling changes nothing. For the AK-47, 111 parts do, between 0.86 and 1.18 times the bare gun. Small differences between guns of a kind come from the name and are a design choice, not a measurement.

## What it does not touch
Spread, damage, rate, speeds, times to aim and to reload. Everything here fades out as the sight comes up, so a raised sight shows where the shot goes.

## Which state wins
Dead · over an edge · changing guns · throwing · reload, clearing a fault · blow with the gun · loading under the barrel · looking at the gun · aiming · tactical sprint · run · lying, sliding, crouching · walking · standing.
* A stronger one ends or blocks a weaker one. Looking at the gun gives way to everything. Loading under the barrel is broken off by firing or aiming and starts again by itself.
* A reload that is broken off leaves what was really in the gun. Launchers count as loaded only when they are shut (before: at 45 % of the time; the whole takes as long as before).
* While crawling the gun lies across the arms; firing or aiming brings it up at once, without delay for the shot.

## Checked
`frontend/tests/arena_anim_test.py`, 11 checks: every kind in every stance; 60 cases of a raised sight; all 437 guns; parts; eight launchers whole and broken off; under the barrel; 43 melee weapons; 4,620 random actions with 11 kinds (no stuck state, gun fires afterwards); cost of a step.

## Limits
* Pictures were looked at by the author. Nobody has judged the movement in play, and no phone or real graphics card was used.
* The tube of the shoulder launchers is changed below the view; only the battery is seen going in.
* Bows: there is only a crossbow in the catalogue.
* Computer players do not use these layers: they are seen from outside.
