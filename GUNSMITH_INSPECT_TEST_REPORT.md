# Inspection test report

Automated, emulated Chromium with a software renderer: `frontend/tests/gunsmith_inspect_test.py`.

| Result | Check |
|---|---|
| pass | 338 weapons: inspection starts, moves the right parts, ends in ready, ammo unchanged, rounds match the counter |
| pass | every weapon has its own movement |
| pass | no two weapons of a class share an order of steps |
| pass | lengths are deliberate, not instant and not endless |
| pass | fitted optic, suppressor and foregrip are added to the inspection; big magazines show all their rounds |
| pass | firing, aiming, reloading and switching all interrupt cleanly; no shot before the weapon is back |
| pass | no inspection during a reload, and pressing inspect twice does not restart it |
| pass | reload: old magazine keeps its 7 rounds, the new one is full |
| pass | changing weapons leaves no geometry behind |
| pass | no page or shader errors |
| pass | desktop: the inspect button opens the studio and plays |
| pass | desktop: pause holds the frame |
| pass | desktop: the timeline can be scrubbed |
| pass | desktop: the ammunition slider sets the real count and the magazine follows |
| pass | desktop: controls fit the screen, 44 px targets |
| pass | desktop: builds can be compared at the same moment |
| pass | desktop: closing the studio returns to the range idle |
| pass | I starts an inspection |
| pass | the inspect key can be changed and is remembered |
| pass | the new key works |
| pass | desktop: no errors |
| pass | phone: the inspect button opens the studio and plays |
| pass | phone: pause holds the frame |
| pass | phone: the timeline can be scrubbed |
| pass | phone: the ammunition slider sets the real count and the magazine follows |
| pass | phone: controls fit the screen, 44 px targets |
| pass | phone: builds can be compared at the same moment |
| pass | phone: closing the studio returns to the range idle |
| pass | phone: no errors |
| pass | landscape: the inspect button opens the studio and plays |
| pass | landscape: pause holds the frame |
| pass | landscape: the timeline can be scrubbed |
| pass | landscape: the ammunition slider sets the real count and the magazine follows |
| pass | landscape: controls fit the screen, 44 px targets |
| pass | landscape: builds can be compared at the same moment |
| pass | landscape: closing the studio returns to the range idle |
| pass | landscape: no errors |

**Not tested:** real phones, a real controller, Safari, Firefox, how the sounds are heard, and whether a player finds each animation believable.
