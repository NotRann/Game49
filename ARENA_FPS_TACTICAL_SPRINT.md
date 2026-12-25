# ARENA FPS: tactical sprint by weapon class (v3.43)

**Before:** one pose for everything, muzzle up, both hands on the gun, the same bob for every weapon.
**Now:** `arsenal/src/sprint.js` holds one carriage per class and a stride layer on top of the existing pose. Guns, hands, arms and finger contact are drawn by the same system as before. There is no second animation controller.

| Class | Hands | Carriage |
|---|---|---|
| Assault rifles | one | high ready, muzzle up, other arm swings |
| Battle rifles | one | raised, a little lower, slower to follow |
| Submachine guns | one | low, close to the body, muzzle across. Over 66 cm: lower and heavier |
| Pistols | one | natural height, strong arm movement |
| Revolvers | one | lower, the muzzle nods more |
| Shotguns | both | diagonal in front of the chest, held back |
| Sniper rifles | both | lowered, heavy, late to follow |
| Marksman rifles | both | low across, between rifle and sniper |
| Machine guns | both | low, large slow bounce |
| Launchers | both | low, with the sight unit of the Javelin type farther out |
| Hand weapons | by weapon | one hand with a swinging arm (19), or both hands, a pair or a shield (24) |

- The stride follows the real speed. In the air the arms calm down. Up and down happens twice per stride, side to side once. The muzzle trails the hand by the weight of the gun.
- The free hand closes to a fist, swings against the gun arm and keeps at least 3 cm from gun and magazine.
- Aiming, firing, reloading, sliding, vaulting and a blow all end it. A change of weapon comes up from below in the carriage of the new weapon, as fast as before. The hand is back on the gun within a third of a second, and reloads are two-handed as before.
- Reduced motion: the same carriage with a third of the movement.
- Speeds, damage, recoil, ammunition, reload times and sprint rules are unchanged.

## Complete and not complete
All 400 firearms and 43 hand weapons run through these carriages. They are set by class and, for submachine guns, by length. Single weapons have no carriage of their own. Other players' figures still use their old running pose.

## Tests
`frontend/tests/arena_sprint_test.py`: 10 checks. Every weapon, hand contact, clearance, arm length, changes to standing, sprint, aiming, reload and firing frame by frame, and the whole thing with the keys. Poses were judged from still pictures (`docs/shots/tactical_sprint.jpg`), not in motion and not on a real phone.
