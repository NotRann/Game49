# Q6 — Mission 01 FIRST RING: Implementation Report (22 Dec 2026)

## Phase 0 — repository inspection
Static GitHub Pages site (global scripts, no build step for the main game). Q6 already lives in its own folder `q6-src/` (Phaser 4.3.0 + Vite, base './', outDir `../q6`) with its own save key `g49_q6`. It can be integrated without touching any other mode. Only one existing main-game file was modified: `nh.js` (Q6 menu card tagline → English, per approved decision). Electron not used. The main game's engine and build were not replaced.

## Phase 1 — canon applied
Narrative Bible Cleanup Pass 2 done first (see Q6_NARRATIVE_BIBLE_CLEANUP_REPORT_2.md). Implementation follows it: unidentified Caller; no Recorder name; no unsupported v1 characters in any mission text; "17 Calder Street"; no on-screen "switchboard"/"exchange" (guarded by `tools/check_strings.mjs`, run by `npm run build`); Act labels I–IV; Ch13 title shown as "???" until unlocked (`publicTitle`); no year shown in game.

## Architecture
`src/data/campaign.js` (15 missions, perspectives, acts, endings, unlock rules, completion) · `src/core/flags.js` (validated `q6_mNN_*` / `q6_chNN_*`; Host fate, archive choice and collectibles are separate keys) · `src/core/save.js` (existing) · `src/game/world.js` (grid collision, line of sight, wall-muffled sound, BFS) · `src/game/actors.js` (enemy AI) · `src/core/input.js` (keyboard, mouse, touch) · `src/core/dialogue.js`, `src/ui/hud.js` (DOM UI) · `src/data/m01.js` (maps, entities, text) · `src/scenes/M01.js`, `Missions.js` · `tools/gen_audio.py` (synthesised audio, ogg+mp3).

## Implemented AND tested (Playwright, headless Chromium; see "Testing")
Mission select with acts, locks, ranks · apartment opening with ringing phone and branching call dialogue · front door → location card → playable street + building (58×41 tiles, two floors, 6 enemies + 2 reinforcements, 3 entrances: front lobby, east alley door, stairwell routes) · 8-direction movement, sneak, collision, camera follow · vision cones with wall occlusion, suspicion meter, suspect/investigate/alert/search states, body discovery · sound propagation (footsteps, melee, gunshots, doors) muffled by walls · melee (fists, pipe), silent takedown from behind, pistol with ammo, pickups (weapons, ammo, medkits, keycard), locked doors + keycard, supervisor drops keycard · stairs between floors · 4 optional evidence items with persistent flags (newspaper clipping, group photograph, note in Room 204, hidden recording) · cassette 0041 pickup → alarm + reinforcements → escape to west alley · return apartment, cassette playback, final ringing phone with Answer/Ignore decision saved (`q6_m01_answered_final_call`) · results screen (time, alerts, kills, finds, score, rank) · completion unlocks Mission 02 in the save · pause, restart, death ("SIGNAL LOST") with checkpoint retry · touch controls (twin-stick, ACT/WPN/SNEAK) · progress persists in localStorage.

## NOT done / partial (honest)
- Mission 02–15: **not implemented** (listed as "IN DEVELOPMENT" in the menu; Mission 02 shows as unlocked only in the save data).
- The "city transition" is a title card followed by a playable street; there is no driving/walking cinematic.
- No voice acting; the cassette playback is subtitles over synthesised tape noise.
- Score/rank thresholds, enemy damage, detection speed and level length are **not balance-tuned**; no human playtest has been done.
- Not tested on a real iPhone/Android device, real speakers, Safari, or Firefox. Touch tested only with Chromium touch emulation (stick movement verified; shooting by right stick not exercised).
- Ending selection, apartment hub changes between missions, collectible archive screen, and the evidence board are not built.
- Dialogue text is first-pass Thai written for this slice; it has not been reviewed by a native editor.
- Mission 01's original spec text is no longer on disk (only my condensed notes), so a line-by-line comparison against the original was not possible.

## Testing performed
Automated browser runs (Chromium/SwiftShader, desktop 960×540 and touch 844×390): full scripted playthrough with teleports (flags, save, unlock verified); full playthrough walking real key presses along BFS routes (street → keycard → stairs → Room 204 → tape → stairs → west alley → apartment); combat (enemy shoots, player melee kills, takedown), death → retry, pause/resume; sound-propagation numbers; ~60 fps in software rendering. No console errors. Build guard for forbidden words passes.

## Conflicts / OPEN items found
Caller identity, Recorder identity/name reveal, whether per-chapter secrets satisfy "3–5 secret missions", and the Ch03/Ch06 on-screen labels (RELAY PANEL / UNIDENTIFIED VOICE) remain as recorded in the Bible; none were resolved in code. Mission 01 optional-find texts (note, memo, clipping, photograph) are minimal original wording, not taken from a spec.

## Next recommended task
Human playtest of Mission 01 for balance and feel, then Mission 02 (Inspector: flashlight, photography, evidence board) — it needs the investigation systems that Mission 01 does not provide.
