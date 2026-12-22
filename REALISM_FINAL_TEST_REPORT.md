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

## Milestone 2 test summary
**Automated (headless Chromium, software GL):** seeded parity matrix (see parity matrix: 8 modes on yard, 4 modes on ware/roof, all PASS for 15–20 s); parent protocol test legacy vs Phaser (identical); 8-mode smoke in Phaser runtime with Phaser HUD (0 page errors).
**Desktop manual:** none by a human.
**Actual mobile:** none. Phaser HUD is disabled on touch; the touch controls are the unchanged legacy DOM ones.
**Blocked by infrastructure:** any online/multiplayer feature (no netcode), real-device audio, real GPU performance.
**Not performed:** extended-session / soak tests, memory-leak checks over many matches, key-binding migration test, weapon/attachment matrix, perk-effect matrix, save-compatibility round-trip in the Phaser page beyond the reward path, Safari/Firefox.
**Production launch switch: not done** (criteria 1, 5–7 of Phase 11 are unmet: full parity, real-device mobile, no-regression soak).
