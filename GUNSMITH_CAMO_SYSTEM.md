# Gunsmith camouflage: how it works

One document for the audit, material system, compatibility, progression, saving, performance and tests. The finishes are listed in `GUNSMITH_CAMO_COLLECTION_CATALOG.md`.

## What was there

Weapons are built by `arsenal/src/forge.js` from parts; every part names a surface (polymer, anodised aluminium, wood …) and all weapons share those materials. There are no hand-made UV maps. OPERATIONS already had six camouflages for a fighter (`D.CAMO`), a coloured ring earned with K.O.s: untouched, it is another thing.

## Material

- `arsenal/src/camo.js` paints a tiling picture (512 px, 256 px on touch devices) for the chosen finish.
- The forge shader lays it on from three sides in weapon space. So the pattern has the same size in centimetres on a pistol and on a machine gun, runs on from receiver to handguard, does not stretch, and turns round tubes without a seam.
- The surface underneath keeps its own fine relief and roughness; painted patterns take 35 % of its metalness, metal finishes bring their own. Coated edges wear through to steel as before.
- Moving and reactive finishes (`camo.js`, `camo_move.js`) are worked out in the shader from time, view angle, how hard the gun has been fired (`uHot`), how many rounds and how long ago (`uShot`). One program per kind. A shot never makes the whole weapon flash: changes come on softly and fade over half a second or more. With reduced motion switched on the moving ones stand still.

## What takes it

| | |
|---|---|
| Always | receiver, feed cover, handguard, pump, stock, grip, frame, slide |
| Magazine | as the gun, a finish of its own, or factory look |
| Only metal and moving finishes | barrel, charging handle, sights, small controls |
| On request | muzzle device, underbarrel, optic body, laser body |
| Never | glass, lenses, emitters, rubber, checkering, bare bolt steel, brass, belt links, coloured marks, bores |

Every gun with a Gunsmith takes one (the test builds each of them and reads the materials back). Melee weapons and launchers have no Gunsmith and no camouflage. A gun made mostly of rubber-covered or bare steel parts shows less of it.

## Panel

Tab ลายปืน in the Gunsmith (`arsenal/camo_ui.js`): how much of the collection is unlocked, four tabs (solid colours, camouflage, effects, mastery), a card about the finish last touched with its condition and progress, then which part wears it: whole weapon, receiver, fore-end, stock and grip, magazine. A part can follow the rest, have its own finish, or keep the factory look; parts that a model does not have are not offered. A solid colour shows its seven surfaces. Search in Thai or English, group, rarity, favourites, unlocked, locked, recently unlocked. Pictures are painted only for cards that come into sight. A locked finish can be looked at on the weapon and is gone again when the panel is left.

## Unlocking

Conditions are data (`un` in `camo_data.js`, read by `js/gunsmith.js`). Two kinds:

- **Shared** (every group but mastery): earned once, then on every weapon. What an earlier version unlocked for one weapon now counts for all.
- **Mastery**: gold, platinum, Damascus steel and the others of that group belong to the weapon that earned them. Gold: 50 kills and two of the three jobs of its class, or 150 kills. Platinum: 100 and all three, or 250. Damascus: weapon level 10. Grand Mastery: those three and level 20.

Jobs suit the class: aiming and distance for rifles, sliding and close range for submachine guns, precision for marksman and sniper rifles, several at once for machine guns, close range and hip fire for shotguns, and so on (`SET9`).

`g49ops → ws[weapon] = { k, h, m, w, x: { lr, cl, hp, ad, sl, vt, su, mu, sp, ob, rl, nv } }`. `x` is counted by Arena FPS at the moment of the kill (`play.js`, `ways`); REALISM reports only kills and head hits, which is why every mastery also has a way by kills alone. The weapon level is worked out from these counters and is not stored. Not counted: kills on the firing range, by grenades or by streaks.

**Older saves.** Nothing is renamed or removed. Gold, platinum and Damascus steel that a weapon already had by the old rules are marked once (`ws[weapon].g`, `cmv`) and stay. Unknown finish names in a save are ignored. Everything is kept in the browser; there is no server that checks it.

After a match the report lists what has just been unlocked, with its picture and the reason (`camoNew`, log in `pcmCamoLog`). Nothing is shown during the fight.

## Saving

`g49ops → ld[fighter].wc[weapon] = { b, m, z: { r, h, s }, a }`: whole weapon, magazine, receiver / fore-end / stock, attachments. `-` is the factory look. A solid colour in another surface is written `coyote~gl`. Named builds keep a copy (`cam`). Old saves load unchanged.

## Cost

A finish is painted when it is first shown (about 0.05 to 0.3 s on the test machine at 512 px) and kept; at most four that nobody wears stay in memory. Materials are shared between parts. Still finishes let the picture rest: no drawing loop. Reduced motion stops all movement. Not measured: real phones and real graphics hardware.

## Test

`frontend/tests/camo_test.py`.

## Limits

Patterns repeat; there are no hand-painted textures per weapon. Other people's weapons in a match are shown without finishes. Checked by program and by looking at pictures on a software renderer; not on a real phone or graphics card, where the cost of the moving finishes still has to be measured.
