# Realism — Final Test Report
All tests automated, headless Chromium (desktop 1100x640, emulated touch 844x390 and 390x844). **No real-device, no human, no audio, no multi-client testing.**
## Passed
- `PIN.validate`: 76/76 icons, no dupes/mismatches.
- realism.html picker + in-match perk bar (timed unlock states), no console errors, desktop + emulated phone.
- Brawl `BRX.ico` covers 46/46 perks.
- Phaser 4.3.0 PerkScene: renders, click select, saves `rlmPerks`, restores existing save, ignores corrupt save, portrait/landscape layouts (after fixing title overflow + label overlap found in the first portrait screenshot).
## Not run
30-step required list items 1,2,3,4,5,7,10–30 (they need the Phaser match/operator/gunsmith runtime or a full parent+iframe run); left-handed controls; refresh-in-state tests; repeated scene transitions; mobile aspect-ratio matrix for the match; real-device multi-touch.
## Failed
None known. Known cosmetic limit: at 22 px insignia fine detail (perforated line) is invisible; frame+glyph remain readable.
