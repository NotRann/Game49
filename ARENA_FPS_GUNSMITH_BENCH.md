# Gunsmith bench of ARENA FPS (v3.80)

No limit on the number of parts. What stops a part is the gun, the room on it and the other parts.

## Structure
- `js/gunsmith.js`, `opx_data.js`, `gunsmith_data.js`: shared slots and who fits what (as before). REALISM LEGACY still counts five parts (`GSM.set`).
- `arsenal/src/arena/parts.js`: effects of every part, the slots only ARENA has, limits of the sum (`LIM`), diminishing help and full price (`tune`).
- `arsenal/src/rails.js`: places on the handguard. Pure: length of the handguard with the fitted barrel, sides R/L/B/T, one place per 4.8 cm, at most 4 a side, 8 accessories with a length in centimetres.
- `arsenal/bench_rules.js`: parts against parts (`clash`), what comes off with a handguard (`onRails`), the numbers of the match (`calc`), shared by the workshop and the loadout screen of a match.
- `arsenal/gunsmith.js`: the bench. `arsenal/src/viewer.js`: labels on the gun (`anchors`), pan, focus, previews. `arsenal/src/extras.js`: the models of the extra parts and accessories.

## Mounting and compatibility
1. Weapon: `GSM.why` / `whyX` (platform, feed, stock, threads).
2. Interface: factory rails right/left where the gun takes a laser, below where it takes a grip; the rail handguard (Quad Rail) adds all four sides; the slim tube has none.
3. Room: an accessory needs its length on the rail; the laser, the grip or launcher and the bipod take their part of it.
4. Dependency: top places need the rail handguard, a pressure pad needs a light or a laser, a butt pad needs a stock.
5. Every refusal has a reason in words. What loses its hold comes off and is named; undo brings it back.

## Saving
Up to five shared parts stay in the old place (`g49ops`), everything else per weapon in `pcmArena.opt.ax`. Named builds (`g49gs`) got an optional field `x`. Old builds and loadouts are read unchanged; combinations from before the rules keep working and are only pointed out.

## Limits that are known
- Weight in kilograms, bullet speed and overheating of real guns are not simulated, so no such numbers are shown; weight shows as slower aiming and walking.
- 86 guns have no handguard with rails (pistols apart): bullpups, compact submachine guns, belt-fed guns with bare barrels. They take all other parts.
- Upper and lower receivers are one piece in the models; other configurations are the slot "platform".
- Two lamps or two lasers of one colour share one beam between them.
