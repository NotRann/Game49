# Realism — Perk Insignia Overhaul

**Status: COMPLETED and shipped in the current (legacy) runtime; Phaser component also built and tested.**

## What changed
- `perk_insignia.js` (new): centralized registry + vector renderer. 76 insignias: all 30 Realism perks (`rlm:<key>`) and all 46 Brawl perks (`brx:<key>`). API: `PIN.svg / dataUri / dataUriB64 / ids / has / meta / validate`.
- Design: one frame silhouette per gameplay category (Enforcer = pointed hexagon, Recon = roundel, Strategist = octagon, Defender = heater shield, Support = chamfered square), plate + drop depth, perforated inner line, bevel highlight, one glyph scale and one stroke weight for the whole roster. Original category colours kept (`#e24b4a #378add #3fb950 #f2a93b #c084fc`). No emoji, Unicode symbols or icon fonts.
- States (baked into the vector so DOM and Phaser textures match): default · hover (CSS brightness + fine glow) · selected (stronger frame, amber corner brackets, short pop) · locked (desaturated + padlock) · unlocked reveal (short flash, 0.5 s, DOM) · active (small amber status dot, static). `prefers-reduced-motion` respected. Optional rank pips (`tier`).
- Redesigned glyphs: Brawl `scout` (binoculars) and `hawk` (brow + eye) were near-identical eyes; Realism `marks` was near-identical to `steady`. All other glyph geometry kept from the existing set.
- Wired in: `realism.html` perk picker (selected state), in-match perk bar (locked with countdown -> active with reveal on unlock), `brx.js` perk slot, perk options (locked vs selected), in-match Brawl perk nodes (active when triggered), results. `realism_perks_data.js` (new) now holds the 30-perk table shared by legacy + Phaser (data verbatim, unchanged).
- Phaser: `realism/ui/PerkInsignia.js` (Image subclass, DPR-aware textures, state switching, tween on select/active) + `realism/scenes/PerkScene.js` (full perk screen on real data/save).
- Not changed: perk names, descriptions, effects, categories, slots, unlock times, combinations, save keys.

## Verification
| Check | Result |
|---|---|
| `PIN.validate(realism table, brx table)` | 0 missing, 0 duplicate artwork, 0 category mismatches, 76 icons |
| Contact sheet of all 76 at 64 px + 22 px, plus selected/locked/active | viewed; distinct silhouettes; legible at 22 px (small size reads as frame+glyph, fine detail lost) |
| realism.html (desktop + 844x390 emulated): picker shows 30 insignias, click -> 1 selected per slot | pass, no console errors |
| In-match bar: t=0 slot1 active, slots 2/3 locked + countdown; t=50 s slot 2 active, 3 locked | pass |
| index.html: `BRX.ico` returns insignia for all 46 Brawl perks | pass (0 missing) |
| Phaser 4.3.0 PerkScene (desktop, landscape, portrait), selection persists to `rlmPerks` | pass |
## Not verified
Real devices; the Brawl perk screens were verified through `BRX.ico` output, not screenshotted in a live Brawl match; no side-by-side human design review; performance of mass insignia redraw in Brawl HUD not profiled.
