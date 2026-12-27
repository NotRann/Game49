# Arena FPS: taking a weapon up from the ground

Hold the use key (or the touch prompt) as before. The weapon belongs to the player at once, by the same rules as ever (`api.pick`: ammunition, attachments, configuration). Then:

1. **Bring up.** That very weapon comes up from the place and angle it had on the ground into the hands, the second hand joins it, heavier ones sink a little under their weight. No empty hand reaches out for it first (left out on request).
2. **Make ready.** One short movement of whatever really works this weapon.
3. **Ready.** It settles into the normal hold.

`play.js` (`take`, `PICK`), `range.js` (`lift`), `ready.js` (step 2), `drop_view.js` (`matrix`).

| way | which weapons | what is seen |
|---|---|---|
| `handle` | rifles, submachine guns, machine guns with a charging handle, wherever theirs is (left, right, top, rear) | pulled back, let go, the spring takes it home. Rifles that have a forward assist: the thumb gives it a push |
| `carrier` | Kalashnikov family, SKS, Dragunov and others whose handle is part of the bolt | the hand goes over the gun to the bolt |
| `slap` | roller-delayed HK family | back, up into the notch, knocked down with the palm |
| `bolt` / `pump` / `lever` | by hand, in one stroke | up, back, forward, down / fore-end / lever |
| `slide` | pistols | palm over the slide |
| `cyl` / `brk` / `cover` | revolvers and drum launchers / break-open guns / belt guns without a handle | cylinder out, a spin, in / opened a hand's breadth, shut / cover lifted, shut |
| `front` / `sel` / `melee` | rockets, crossbow / nothing visible to work: the thumb feels the selector / grip shifted | |

The way is decided from the weapon's own model, fictional ones too. With a round in the chamber besides a full magazine, or when the same weapon is taken again in a match, the action opens only far enough to look: nothing is thrown out. An action that is locked open is left open. **No count of rounds ever changes.**

**Time**, first pick-up: about .6 s (blade), .9 s (pistol), 1.1 s (rifle), 1.2 s (HK), 1.4 s (sniper, machine gun, launcher). Again: some 15 % less.

**Broken off.** Aiming, firing, reloading or running ends step 2 at once. During step 1 (.3 to .7 s) the weapon is not in the hands yet: a trigger or aim held then takes effect as soon as it is, and step 2 is left out. With reduced motion switched on, none of this is shown.

**Sound.** The mechanical sounds are the ones of that weapon's own mechanism (`audio/`), played when the part moves.

**Honest limits.** The movement is made per *mechanism*, not by hand for each weapon; hand positions, travel and handle come from each model. It is original work: nothing was taken from another game. Other players see only the change of weapon. There is no online play in this mode, so nothing had to be synchronised. Judged from still pictures on a software renderer and by program; nobody has yet played it on a real phone or PC, and nobody has listened to it.

Test: `python3 frontend/tests/arena_pickup_test.py http://localhost:8798` (add `all` for the whole catalogue)
