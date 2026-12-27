# Arena FPS · own body and magazines from the vest (v3.97)

Universe: PCM_REALISM_ARENA.

## What was there
- The first person was a pair of arms and a weapon that hang on the camera (`arsenal/src/range.js`). Looking down showed the floor; only a slide showed two plain legs (`arena/legs.js`).
- Everybody else is a `Fighter` (`arena/view.js`): one skin over 11 joints, moved by the state of the match. The player already had one too, used only in the pictures before and after a match.
- Magazines are single objects with their own rounds (`mags.js`). A kept one went into a small pouch that floated up before the camera.

## What it is now
- That same `Fighter` stands under the camera, moved by the same state as everybody else. There is no second body and nothing that could drift. Its head and arms are left out of what the eye draws; a second skin over the same joints, whole and with the weapon, is what the sun and the puddles see.
- Weapon and hands are never swallowed by the chest: the body is drawn a little deeper than it is, less and less toward the ground (`behind` in view.js).
- Looking down, the shoulders of the arms stay with the body.
- `vest.js`: rifles, submachine guns and marksman rifles take the magazine from the three pouches on the chest, pistols from the belt, drums, boxes and belts from the bag on the left hip. The place is read from the joints in every frame, so the hand goes there when crouching, running or lying on the back.
- What sticks out of the pouches are the magazines he still has. The leftmost is for one already begun.
- Rounds are counted where they were before (`mags.js`); the pictures only read.
- Computer players reach for the chest when they reload.

## A fault this showed
A crouching figure was drawn with its head 33 cm above the head that could be hit, one on its back 31 cm. Both are within 6 cm now. Hit areas were not changed.

## Reloads
| Kind | From where |
|---|---|
| Rifles, submachine guns, marksman and sniper rifles with box magazines | chest |
| Pistols | belt, left |
| Drums, belt boxes, very long magazines | bag on the hip |
| Taped magazines | turned over in the hand, then chest |
| Shotguns, tube and single rounds | **not traced to a pouch**: the hand goes out of the picture between shells, as before |
| Energy weapons, launchers | as before |

Setting: Graphics · Own body. Off at Very Low.

Test: `frontend/tests/arena_body_test.py` (39 checks).

## Not done
- One outfit for the player for each side; there is no choice of vests, so nothing to adapt to.
- There are no other people to see him: the arena is played against computer players.
- Seen in pictures only, with a software renderer. Not tried on a phone or by a person playing.
