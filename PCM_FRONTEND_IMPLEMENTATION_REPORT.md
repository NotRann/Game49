# PCM Frontend — Implementation Report (Milestone 1)

Scope delivered: cinematic intro, HQ main menu, PLAY selector, multi-engine launcher with lifecycle + adapters, shared read-only services, opt-out, tests, docs. This is a **working first milestone**, not the full spec; the gap list is in §4.

## 1. Files
| File | Change |
|---|---|
| `frontend/pcm_services.js` (new) | `PCM.svc`: profile, audio adapter (+ intro room-tone), gfx, nav bus, notify, saves inventory |
| `frontend/pcm_launcher.js` (new) | engine registry, lifecycle state machine, hand-offs, adapters for Realism / Brawl / Campaign |
| `frontend/pcm_hq.js` (new) | intro, HQ menu, PLAY selector, curtain transitions, takeover of `G49HOME` |
| `frontend/tests/hq_integration.py`, `hq_mobile.py` (new) | repeatable checks |
| `index.html` | 3 script tags (end of body), cache versions: `v27.js` 19, `settings.js` 5, `title.js` 19 |
| `settings.js` | new "HQ MENU" toggle; Intro options *Auto/Always/Daily/Skip* |
| `title.js` | optional `o.dpr`, `o.fps` (defaults unchanged) |
| `v27.js` | v3.0 patch note (separate commit before this task) |
| `PCM_*.md` (6) | audit, design, launcher architecture, this report, integration + regression test reports |

## 2. Existing systems reused
`title.js` stage renderer · `A49` audio (music untouched, ui sfx `tap/back/whoosh`) · `settings.js` panel · `NH` / `OPHUB` / `OPS` / `BXU` / `SM` / `TB` entry points · `TCG.home`, `TCG.pass`, `TCG.open` · `G49BP.strip/open` · `G49S.open` · `g49me`, `netNick`, `g49intro`, `perf` · art in `img/menu/*` (no new image assets, no invented paths).

## 3. Phase status
Classification: **Implemented+tested(E/A)** = automated or browser-emulated only; nothing is real-device tested.

| Phase | Status |
|---|---|
| 0 Audit | Implemented — `PCM_FRONTEND_CURRENT_STATE_AUDIT.md` |
| 1 Intro: black → identity → background reveal → menu; skip; reduced motion; fast re-entry; no trap | Implemented+tested (A). Ambient room-tone **implemented, never listened to**. Operator-in-environment visual = the existing still-life (tablet/radio/rounds/dossiers), not a new character render |
| 2 Menu: 7 sections with real destinations; profile; hierarchy; mouse/keyboard/touch | Implemented+tested (A/E). Controller **not supported** (game has no Gamepad support). Unlock notifications and alternate backgrounds **not implemented** |
| 3 Shared frontend / services | Partially implemented: profile, audio, graphics, navigation, notifications (TCG dot only), save inventory, lifecycle exist as thin read-only adapters. No duplicate stores. Control-preference adapters: **not built** (settings stay in the existing panel) |
| 4 Launcher: Realism / Brawl / Campaign cards, registry for future engines, return to HQ | Implemented+tested (A/E). Cards link to each engine's existing entry; per-engine config (e.g. night variant) is still chosen inside the engine's own screen |
| 5 Lifecycle contract | Implemented+tested (A): validate, enter, duplicate lock, restore, cleanup, failure recovery. Not built: engine `cfg` passthrough, explicit ready/result events for in-page engines (inferred from overlays) |
| 6 Engine-specific presentation | **Partially implemented**: distinct art + accent + feature list per card. Realism briefing, Night Ops/NVG presentation screen, Brawl variant/destruction previews, Campaign chapter presentation: **not implemented** (existing screens open) |
| 7 Audio & transitions | Implemented (A), **unheard**: nav sfx, launch whoosh, curtain transitions, return transition, music not restarted by HQ (A49 untouched). Volume/mute follow `A49`. Not tested: autoplay behaviour in a real Safari/Chrome mobile |
| 8 Mobile | Implemented+tested (E): 4 viewports, portrait bottom-sheet layout, compact landscape, safe-area via `env()`. Not tested on real iOS/Android |
| 9 Design system | Partially: tokens + typography + states documented and applied to the HQ; not extracted into shared CSS for the rest of the app |
| 10 Testing | Done as labelled in the test report; real-device testing **not performed** |
| 11 Docs | Done |

## 4. Remaining work (explicit)
1. Engine briefing screens (Realism map/mode/NVG showcase; Brawl variant + destruction previews; Campaign chapter view).
2. Engine `cfg` passthrough + a ready/result event for in-page engines.
3. Static-image stage for Performance Mode / very low-end devices; measure the stage on real phones.
4. Real-device pass (iOS Safari incl. audio unlock + safe areas, Android Chrome, Firefox).
5. Listening pass for intro room-tone and transition sounds; tune levels.
6. Unlock/challenge notification bus; alternate backgrounds; operator figure scene.
7. Stricter `origin` check on the Realism iframe messages (separate task, was out of scope).
8. Switching the Realism launcher to the Phaser runtime — still blocked by the migration criteria; nothing here changes that.

## 5. Known limitations
- 34 px nav rows on landscape phones.
- The HQ stage keeps animating on the menu (same renderer the previous intro used, now continuous).
- Returning from Q6 is a cold page load.
- Pre-existing 404s listed in the test report remain.

## 6. Balance / canon / saves
No gameplay, balance, progression, weapon, map or campaign content was touched. No existing storage key was renamed, removed or reshaped; the frontend adds `pcmHome`, `pcmHqSeen`, `pcmLast` only.

## Milestone 3 (HQ intel layer, briefings, routes)
- `frontend/pcm_intel.js`: surveillance-style monitor (existing menu art, grayscale + scanlines, 1 Hz clock, 9 s cross-fade; stopped when hidden/reduced-motion/Performance Mode; desktop landscape ≥1000×680 only) and CASE FILE panel (season, Ops rank, last deployment, build, Q6 15-cell strip: finished missions amber, unfinished blacked out). Data is read-only from existing saves; no story text is shown or redacted.
- Per-engine BRIEFING dossier on PLAY cards (`briefing` field in the launcher registry): Realism (8 modes, 6 maps, 5 night variants, runtime status "Legacy canvas (production) · Phaser = test only"), Brawl, Campaign (live Q6 progress). Values un-redact on activation (CSS; off for reduced-motion/perf). Hidden on short landscape phones.
- Routes: each section has an address `?hq=play|campaign|operators|arsenal|progress|challenges|settings` (query param — the game's core.js owns `location.hash`). Deep link selects the section / opens PLAY; Back closes PLAY; unknown routes are ignored; a URL never launches an engine or overlay by itself. Test: `frontend/tests/hq_routes.py`.
- Fix: season-XP toast `#bpXP` no longer swallows taps while HQ is open.
- Tests (Chromium, emulated): hq_integration 43/43, hq_mobile 28/28, route script manual-pass. Not tested: real devices/Safari/Firefox, audio, real-GPU perf. Documented unchanged: the legacy document behind HQ is 422px wide at 390px viewport (pre-existing, covered by the fixed HQ layer).
