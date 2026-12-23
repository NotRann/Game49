# Gunsmith implementation report

## What the player gets

* **แต่งปืน** in the Arsenal, and **แต่งแบบ 3D** in the Operations loadout, open the Gunsmith: weapon in the middle, slots on top, parts with pictures and stat changes, stats against the factory gun or a saved build, and up to 10 named builds per weapon.
* Every part is a separate 3D object that slides onto its mount. The camera moves to the slot being edited. Tapping a part of the gun opens its slot.
* Parts that do not fit are shown as unavailable with the reason.
* Each gun remembers its own parts when the fighter switches weapons.

## Files

| File | Role |
|---|---|
| `arsenal/src/forge.js` | materials, geometry, all attachments, mounting |
| `arsenal/src/weapons.js`, `catalog.js` | weapon families and the layout of each of the 338 weapons |
| `arsenal/src/rules.js` | what fits what |
| `arsenal/src/viewer.js` → `viewer.min.js` | camera, part swap, previews |
| `arsenal/gunsmith.js`, `arsenal/arsenal.js` | workshop and weapon list |
| `js/gunsmith.js`, `gunsmith_data.js` | rules table, stat sheets, builds; used by all screens |
| `opx.js` | keeps parts per weapon, refuses parts that do not fit, opens the workshop |
| `arsenal/tools/` | `build.sh` rebuilds everything, `--docs` the tables, `audit_mounts.mjs` checks the mounts |
| Removed | `arsenal/models/*.glb`, `arsenal/manifest.json`, `build_manifest.mjs` |

## Pipeline for a new or better weapon

1. Identify the weapon and its game id in `opx_data.js`.
2. Add or change its entry in `catalog.js`: status `o` (own layout), `s` (same real gun as another entry) ; weapons with a fictional name go to `inspired.js` as `i` (after a real design) or `x` (original design).
3. Scale, orientation and pivot are fixed by the shared coordinate frame; materials come from the shared set; mounts are fields of the entry.
4. `sh arsenal/tools/build.sh --docs`, then the mounting audit, then look at the weapon.

## Saves

* `g49ops` keeps its format. New optional field `ld[fighter].wa`: parts of guns that are not in hand.
* New key `g49gs`: `{v:1, w:{weaponId:[{id, w, name, att:{slot: part name}, tune:{}, at, mt}]}}`. Parts are stored by name, so a reordered part list does not break a build. The game has no tuning values, so `tune` is empty.
* A build with a part that no longer exists or fits is loaded without that part and the player is told.

## Statistics

The displayed values start from the catalogue number of the weapon and apply exactly the percentages that Operations and Realism use. Recoil is a class value in the game and no attachment changes it, so the sheet shows it without a change and says so. Handling is Realism's weight penalty per part.

## Limits

* Since patch 3.9 no weapon uses a stand-in. The 118 former placeholders are in `arsenal/src/inspired.js`: 91 follow a real design named in the owner's reference sheet (each with its confidence), 26 are original designs, and Type 73 is the real gun of that name. The low-confidence matches are design references, not identifications. `GUNSMITH_WEAPON_MODEL_COVERAGE.md` lists every one.
* PM-40 Anvil and Astaroth .57 are pistols in this game, although the sheet points to a grenade launcher and a rifle. They keep their class and borrow only details.
* The models are clean game models: no engravings, logos, wear or small internals. Proportions are from general knowledge, not measured.
* The Realism match is seen from above and does not show the 3D gun; it uses its numbers and effects.
* Opponents controlled by the computer ignore the fitting rules, to keep match balance unchanged.
* Naming: no name was changed. The Arsenal tells the player which real design a fictional weapon follows.

## Next milestone

First-person handling: hold, aim through the fitted optic, fire, reload and switch weapons in the workshop.
