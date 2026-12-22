# PCM Engine Integration — Test Report

Environment: headless Chromium (Playwright), Linux, **software rendering, no GPU**; local `python3 -m http.server`. Scripts are committed: `frontend/tests/hq_integration.py` (desktop 1280×720) and `frontend/tests/hq_mobile.py` (touch emulation).

## Labels
- **A** = automated script, desktop Chromium · **E** = browser-emulated mobile (viewport + touch + DPR, still desktop Chromium) · **R** = real device · **M** = manual/human.
- **No R and no M test was performed.** Nothing here was run on iOS Safari, Android Chrome, Firefox, or with a human playing.

## Results
**Desktop integration — 43 / 43 passed (A)**

| Area | Checks |
|---|---|
| Intro | first visit → full; skippable; `pcmHqSeen` stamped; returning → quick and ends < 2 s; `g49intro=skip` → none; explicit `always` → full; reduced-motion → no long intro |
| Menu | 7 sections each with a destination; ↑/↓ move selection; Enter opens PLAY; PLAY lists the 3 registry engines; Esc closes PLAY |
| Realism | Operations Quick Match opens through the launcher; HQ hidden while active; Night Operations map button present; closing returns to HQ by itself |
| Brawl | hub opens (`skirm, team, surv, daily, tourn, rush, opx, local`); close → HQ |
| Campaign | story hub opens; close → HQ; Q6 action navigates to `q6/index.html`, page loads with no page errors |
| Arsenal | Operations loadout screen opens; close → HQ |
| Lifecycle | duplicate launch while active → `busy`; 9 round trips (brawl/campaign/arsenal ×3) with no leaked overlay, exactly one `#pcmHQ`; settings, season pass and TCG hand-offs open and return |
| Failure | entry global missing → `unavailable`, HQ stays, toast shown; `run()` throws → HQ restored + toast; engine that never opens → recovered in ≈ 5.6 s with toast |
| Hand-back | OPERATORS gives way to the character app; 🏠 (`G49HOME.show`) returns |
| Saves | seeded `g49me, g49ops, rlmNightVar, brVar:ward, brSpd, a49vol, g49_q6` byte-identical after all HQ flows; no pre-existing key removed; new keys limited to `pcmLast`, `pcmHqSeen` (+ `modeSeen`, written by existing code) |
| Errors | no page errors during the run |

**Mobile emulation — 28 / 28 passed (E)** at 390×844, 844×390, 360×640, 820×1180 (touch, DPR 2): 7 nav rows, no horizontal overflow, tap PLAY opens selector, action buttons ≥ 36 px, tap Brawl opens hub / HQ hidden, close returns, no page errors. Nav row height: 58 px portrait, **34 px on landscape phones** (below the usual 44 px guideline — a deliberate space trade-off; not validated with real thumbs).

**Realism contract smoke (A)**: a parent iframe on `realism.html?v=27` posts `ready`; parent `start{cfg:{map:'night',mode:'tdm',nv:'blackout'}}` accepted; `PCM.launcher.inEngine()` recognises `#rlm-fr`. Full match through the HQ (character pick → match → `end`/`exit`) was **not** driven end-to-end.

**Realism parity** `tdm/yard` 6 s seed 1: 6/6 match (confirms the engine is untouched; `realism.html` is not modified).

## Performance (relative, software GL — not representative of devices)
| Profile | rAF fps | avg frame |
|---|---|---|
| Classic home (tile grid, no canvas) 844×390 @2× | 60 | 17 ms |
| HQ phone profile (844×390 @2×, stage capped at DPR 1.25 / 30 fps) | 39 | 26 ms |
| HQ desktop (1280×720 @1×, stage uncapped) | 24 | 41 ms |
The HQ stage is `title.js`'s per-frame canvas (perspective warps, grain), the same renderer the previous intro used — now it runs continuously on the menu. On real GPUs this should be cheaper, but that is **unmeasured**. `title.js` already drops grain after 20 slow frames; Performance Mode / reduced motion removes the intro animation (the stage canvas itself still runs — **not** switched to a static image; listed as follow-up).

## Not tested
Real devices, Safari, Firefox; any audio listening (UI sfx reuse existing files, intro room-tone never heard); safe-area insets on a notched device; keyboard on the PLAY cards beyond Esc; screen reader; long soak; a full Realism/Brawl match started from HQ; online Brawl from HQ; tab-visibility/pause behaviour of the stage; low-memory iOS canvas limits.

## Observed pre-existing issues (not caused by this work, not fixed here)
- `index.html` loads `js/breach_live.js?v=1` — the file does not exist in the repo (404, never existed in git history).
- `audio.js` pools list files that 404 (`audio/menu14.mp3`, `battle12.mp3`, `story7.mp3`, `xmas1.mp3`, `arcade2.mp3`).
- The season-XP toast (`#bpXP`) is drawn above every screen and can cover bottom-left controls for a few seconds after load (it also did on the old home).
