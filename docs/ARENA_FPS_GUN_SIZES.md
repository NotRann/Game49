# True sizes and shapes of the real firearms (v4.45)
Universe: PCM_REALISM_ARENA (and the gunsmith, which draws the same models).

## What was checked
`arsenal/tools/arena_dims.mjs` measures every gun in factory form as it is drawn. 154 real firearms were compared with a published overall length (`arsenal/tools/data/real_sizes.json`, each entry with its page). Before: 81 of 150 were more than 5 % off, the worst by a third. Now: none is.

`node` run, after bundling with esbuild: `arena_dims.mjs <repo> --check` ends with an error when a gun is more than 5 % off.

## How it is corrected
`arsenal/src/true_size.js` holds one entry per gun; `trueSize()` in `forge.js` applies it at the end of building. The stock is drawn out or shortened behind the grip, the front ahead of the receiver. Sights, muzzle devices, bolts and everything clamped on keep their shape and only move. Hands, trigger, aiming point and attachment places move with the part they belong to. A gun made out of another one keeps its correction unless it has its own. Barrel numbers used by the attachment rules were not changed, so whatever fitted before still fits.

## Shapes that were wrong
- Revolvers: trigger inside the grip, half a trigger guard, a bent club for a grip. Rebuilt: frame with top strap, recoil shield, spur hammer, whole guard, milled flutes and stop notches; swing-out, hinged (Webley, Enfield), gate-loaded (Nagant) and percussion (1858) kinds; two grip shapes.
- M1918A2 BAR had a separate pistol grip; it has a one-piece stock.
- M14 and M21 had a gas tube sticking out behind the receiver.
- Ithaca 37 and Stakeout: the opening below cut the trigger guard in half. DP-12 had no guard.
- Pressed steel and strongly curved magazines have ribs along their length, not steps across.
- M1911, TT-33, P38: dust cover as deep as the real one; P38 hammer attached; Luger, Nambu and C96 magazines sit in line with the grip or housing.
- RPG-7: open funnel at the back, rounded heat guard. MGL: fluted cylinder, ribbed barrel ends.

## Refined
Wooden stocks and grips that are drawn as part of the receiver get the same rounded edges as separate ones.

## Limits
- Overall length was compared, not every inner measure. Shapes were judged by eye against what is known of the originals.
- Real guns without a published row (many modern variants, conversions, prototypes) were only checked for a believable distance from trigger to butt.
- Models that are PCM's own designs have no original and were left alone. Those only inspired by a real gun were not resized.
- Stats, recoil, handling and unlocks are unchanged.

## v4.46: finer parts
Belt boxes: lid with rolled rim, latch, pressed frame and ribs. Pressed steel magazines end in a thin sliding plate. Butt pads are round all the way to the shoulder.

## v4.47: how they work
- Eleven WWII bolt rifles were not listed among the bolt actions in `ports.js` and were treated like a self-loader: the bolt moved 2 cm and did not turn, and the hand was 9 cm away from the handle. Whatever is worked by a bolt handle now opens like one.
- Webley Mk VI and Enfield No.2 have a hinged frame (`hng` in the definition): barrel, strap, sights and cylinder tip forward to load; the hand's path follows (`byhand.js`).
- Still simplified: Nagant M1895 (loaded one by one through a gate) and 1858 New Army (percussion) load like a swing-out revolver.
