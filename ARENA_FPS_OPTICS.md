# ARENA FPS: optics, reticles and the weapon list (v4.02)

## What was added

| Part | Number | Where |
|---|---|---|
| Optics | 27 in 15 kinds, from micro dots to 25x scopes, a thermal and a light-amplifying sight | `arsenal/src/optics.js` (`OX`) |
| Flip magnifiers | 3 (3x, 5x, 6x) | `MG` |
| Offset sights | 2, at 45 degrees | `CT` |
| Reticles | 18; colour, brightness, size, opacity and daylight or battery light | `RET`, `mark()` |
| Preview through the sight | day, snow and night, with people at 10, 25 and 60 m | `arsenal/src/sightpic.js`, `arsenal/optic_ui.js` |
| Weapon list | all 480 entries sorted into real, fictional and everyday objects | `WEAPON_IDENTITY.md`, `arsenal/src/identity.js` |

Both screens where a gun is built (the Gunsmith and the loadout in a match) use the same part. The renderer is still WebGL.

## Rules

- Every optic gives something and costs something: small ones are quick, large ones slow. A reticle setting costs nothing and does not take one of the part places.
- Each optic fits only some classes. A refusal always says why.
- Variable scopes have fixed steps. In first focal plane scopes the marks grow with the picture; in the others they keep their size.
- Quick-scoping is unchanged (`arena_sniper_check` 8 of 8). An optic changes the time to the eye through its own numbers only.
- No weapon id was renamed. Builds saved before this version open as they were.

## Checked

`arena_optics_test` 24 of 24 (every optic drawn and compared in the page), `gunsmith_bench` 24, `gunsmith` and `gunsmith_fp`, `arena_fps` 26, `lang` 12, `arena_sniper_check` 8, `arena_parts_check` (the same two old failures as before). `arsenal_test` has one failure that is also there without this change.

Everything ran in an emulated browser with a software renderer. No real phone, no Safari, no frame rate was measured.

## Limits

- Real sights are named after what they are modelled on. The shapes are our own and not measured from drawings.
- Eleven weapon names could not be matched to one firearm. They are listed, not guessed.
- `Rheinmetall MG5` is really a Heckler & Koch weapon. The name is also the id of saved loadouts, so it stays.
- The picture through a scope is the game's own second view; on low quality it is coarser.
