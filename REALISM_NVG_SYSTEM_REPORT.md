# Realism NVG system report

Existing equipment reused: tactical id **`nvg`** (`TA.nvg`, 1 charge, loadout/save data untouched). No second item was created.

## Behaviour
- **Outside the night map:** unchanged (18 s, same range bonus in the random dark event).
- **On the night map:** first use turns NVG on with a **40 s battery**; using the tactical again **turns it off** (remaining battery kept, no charge spent); again turns it on. Battery drains only while on. Death/respawn resets (existing `equip`).
- **Gameplay:** in darkness NVG raises range 344 → 574 px and FOV ×0.72 → ×0.92. It does not change walls/smoke, does not mark enemies, does not extend vision of lit targets (those are already visible at day range) and cannot see through geometry. Measured: unlit target seen at 300 px without NVG but not 380; seen at 560 with NVG but not 640; not seen behind a wall.
- **Light exposure / washout (`a.nvW`, 0..1):** flashed state, flashbang flash, explosions (≤260 px), muzzle flashes (≤170 px), fire (≤150 px), searchlight beam (0.9), nearby lamps (small). Washout interpolates NVG range/FOV back toward the no-NVG values (never worse than no NVG) and decays at 0.5/s: measured range 574 → 390 at 0.8 washout, back to 499 after 2.5 s. Not permanent.
## Presentation
- **Phaser runtime** (`NightScene`): green multiply + additive lift (amplification), restrained vignette, animated grain (96 px tile, 64 on touch), halos/bloom at visible lights (pooled, 16/8 sprites; LOS checked 8×/s), white-out proportional to washout, 0.35 s fade in/out. Without NVG: faint cool moonlight tint and visible lamp halos.
- **Production legacy canvas:** same green/vignette/grain/washout, no bloom sprites, no fade.
## Not implemented
Edge distortion (vignette only, as allowed); NVG HUD battery meter (alert text only); AI use of NVG; separate NVG audio.
