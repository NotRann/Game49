# ARENA FPS — Movement

All numbers are in `TUNE` in `arsenal/src/arena/sim.js`.

| | Value |
|---|---|
| Running | 7.2 m/s, times the weapon class (0.88 machine gun, 1.08 pistol, 1.18 melee) |
| Crouching / aiming | 3.4 m/s / 62 % |
| Ground acceleration / friction | 11 / 9 |
| Air control | acceleration 2.6, at most 1.15 m/s of new speed per direction |
| Jump / gravity | 6.7 m/s / 19.5 m/s² (about 1.15 m high) |
| Slide | starts at 10.6 m/s, 0.72 s, pause 0.45 s before the next one |
| Top speed | 14.5 m/s, whatever is combined |
| Step height | 0.55 m |
| Forgiveness | jump still works 0.10 s after an edge, and 0.12 s before landing |

There is no separate sprint key: running is the normal speed. Sliding into a jump keeps the speed; holding jump repeats it. The top speed limit stops endless acceleration.

Settings the player has: turning speed, turning speed while aiming, field of view, inverted axis. The movement values themselves cannot be changed by the player, so that everyone moves alike.
