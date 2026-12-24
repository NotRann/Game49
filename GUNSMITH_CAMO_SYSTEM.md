# Gunsmith camouflage: how it works

One document for the audit, material system, compatibility, progression, saving, performance and tests. The finishes are listed in `GUNSMITH_CAMO_COLLECTION_CATALOG.md`.

## What was there

Weapons are built by `arsenal/src/forge.js` from parts; every part names a surface (polymer, anodised aluminium, wood …) and all weapons share those materials. There are no hand-made UV maps. OPERATIONS already had six camouflages for a fighter (`D.CAMO`), a coloured ring earned with K.O.s: untouched, it is another thing.

## Material

- `arsenal/src/camo.js` paints a tiling picture (512 px, 256 px on touch devices) for the chosen finish.
- The forge shader lays it on from three sides in weapon space. So the pattern has the same size in centimetres on a pistol and on a machine gun, runs on from receiver to handguard, does not stretch, and turns round tubes without a seam.
- The surface underneath keeps its own fine relief and roughness; painted patterns take 35 % of its metalness, metal finishes bring their own. Coated edges wear through to steel as before.
- Eight kinds of movement (flow, nebula, pulse, reactive, iridescent, gem, ember, arc) are worked out in the shader from time, view angle and, for the reactive one, how hard the gun has been fired.

## What takes it

| | |
|---|---|
| Always | receiver, feed cover, handguard, pump, stock, grip, frame, slide |
| Magazine | as the gun, a finish of its own, or factory look |
| Only metal and moving finishes | barrel, charging handle, sights, small controls |
| On request | muzzle device, underbarrel, optic body, laser body |
| Never | glass, lenses, emitters, rubber, checkering, bare bolt steel, brass, belt links, coloured marks, bores |

All 388 guns that can enter the Gunsmith take one (test: each was built with a camouflage and its materials were read back). Launchers and melee weapons have no Gunsmith and no camouflage. A gun made mostly of rubber-covered or bare steel parts shows less of it.

## Panel

Tab ลายปืน in the Gunsmith: whole weapon or magazine only, attachments on or off, search, look, group, favourites, unlocked only, compare with the factory look, take off. Turning and zooming go on as usual. A locked finish is shown on the weapon with its condition and is gone again when the panel is left.

## Unlocking

Conditions are data (`un` in `camo_data.js`). REALISM now reports kills by the weapon that made them (`wk` in the result, both engines): bullets and blades only, not grenades, fire or streaks. `opx.js` adds them up in `g49ops → ws[weapon] = { k, h, m, w }`. Nothing was credited backwards: old matches did not record the weapon, so every counter starts at zero. Not built: hip-fire, aimed, long-range and objective challenges (the match does not record them) and a different last reward per weapon family. The developer switch that unlocks everything in REALISM opens the finishes too.

## Saving

`g49ops → ld[fighter].wc[weapon] = { b, m, a }`, new and optional. Named builds get an optional `cam`; builds without one leave the finish alone. Old saves load unchanged.

REALISM shows the main colour of the finish on the gun of the top-down figure. Brawl and OPERATIONS do not show it.

## Cost

A finish is painted when it is first shown (about 0.05 to 0.3 s on the test machine at 512 px) and kept; at most four that nobody wears stay in memory. Materials are shared between parts. Still finishes let the picture rest: no drawing loop. Reduced motion stops all movement. Not measured: real phones and real graphics hardware.

## Test

`frontend/tests/camo_test.py`.
