# ARENA FPS: optics, reticles and the weapon list (v4.02, extended in v4.08)

## What was added

| Part | Number | Where |
|---|---|---|
| Optics | 37 in 17 kinds, from micro dots to 25x scopes, a thermal and a light-amplifying sight | `arsenal/src/optics.js` (`OX`) |
| Flip magnifiers | 3 (3x, 5x, 6x) | `MG` |
| Offset sights | 2, at 45 degrees | `CT` |
| Reticles | 27; colour, brightness, size, opacity and light | `RET`, `mark()` |
| Preview through the sight | day, snow, desert, forest, indoors and night, with people at 10, 25 and 60 m | `arsenal/src/sightpic.js`, `arsenal/optic_ui.js` |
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


# Version 4.08: holographic, reflex and ELO sights, and marks of your own

All sights below are true 1× sights. The world keeps its size when you aim (`ARENA_FPS_ADS.md`), and turning is as fast as from the hip. They fit rifles, submachine guns, machine guns, marksman rifles and shotguns with a rail.

## New sights

| Id | Name | Family | What it looks like | Mark from the factory |
|---|---|---|---|---|
| `e512` | EOTech 512 | holographic | long body, big battery across the front | ring with ticks and dot |
| `xps` | EOTech XPS2 | holographic | shortest body, slanted hood | circle and dot |
| `krs` | Krasue H-6 | holographic | six-sided window in an open cage | hexagon and dot |
| `naga` | Naga Wideview | holographic | extra wide window | brackets and dot |
| `rfx` | PCM Reflex | reflex | slim upright frame with round corners | dot |
| `rfw` | PCM Reflex Wide | reflex | wider frame with side shades | circle and dot |
| `rfc` | PCM Reflex Mini | reflex | small pane leaning back, fits short rails | triangle |
| `elo` | ELO Sight | ELO | low base, two short prongs, no frame at all | dot |
| `elot` | ELO Talon | ELO | low base between two swept wings | wings and dot |
| `elos` | ELO Slate | ELO | a flat plate, almost nothing in view | fine dot |

EXPS3 (`exps`) and UH-1 (`uh1`) are as they were and belong to the holographic family. The reflex and ELO shapes are our own; they follow the idea of the sights in the Black Ops games, not their models.

## Marks

27 in all. New: `ocirc` open circle, `vdot` dot over a chevron, `tdot` dot in a triangle, `hexa` hexagon, `xdot` open cross with dot, `mdot` dots in a column, `quad` five dots, `brk` brackets, `wing` wings.

| Family | Marks it takes | Only here | Not possible, for example |
|---|---|---|---|
| Holographic | 17 | hexagon | five dots, dot over a chevron |
| Reflex | 15 | | holographic ring, horseshoe |
| ELO | 14 | wings | crosses and rings with many lines |
| Other sights without magnification | 18 | | hexagon, wings |
| Scopes | 14 | mil-dot, BDC, duplex and others | |

A mark that does not go with the sight is still shown, greyed out, with the reason. If a save holds such a mark, the screen says so and shows the factory mark; the save itself is not changed.

## Settings

| Id | What | Choices |
|---|---|---|
| `xret` | pattern | see above |
| `xrc` | colour | red, green, blue, cyan, yellow, orange, white, magenta, amber, or any colour (`c` and six digits, such as `c3fa9ff`). Scopes keep the colours of the real one |
| `xrb` | brightness | 5 steps |
| `xrz` | size | 5 steps, 50% to 180%. Not in scopes, whose scale would be wrong |
| `xro` | opacity | 20% to 100% in 5 steps. Not in scopes |
| `xri` | light | with glow, strong glow, crisp, or dark. In scopes: on or off |
| `xrm` | new, not shown | the marks of the other sights of this build |

- **Each sight remembers its own mark, separately on every build.** Changing the sight puts its mark away and brings out the one the new sight had. Reset only touches the sight in use.
- **Old saves** open as they were. Their marks belong to the sight they were set on.
- **The preview** draws the real gun and sight with the same drawing code as the match. It looks closer by default on the page of the marks, can be switched back, and follows the colour picker while you drag.

## Checked

`arena_reticle_test` (new, 19 checks) and `arena_optics_test`, which now goes through all 37 optics: line of sight in the middle, nothing in front of it, magnification as written. The new test also compares colour and size of the mark in a match with the preview on six sights.

## Not done

- Pistols do not get the new sights; they keep the pistol sight slot.
- The factory red dot of the older shared sights is drawn a little smaller than a red dot you set yourself.
- Nobody has tried any of this on a real phone or in Safari, and no frame rate was measured.

## Version 4.10

The two sight slots are shown as one, in the workshop and in the match. New sights stand first, marked "New". Saved builds still hold `opt` or `xopt` as before; choosing one takes the other off.
