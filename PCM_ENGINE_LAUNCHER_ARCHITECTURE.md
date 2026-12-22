# PCM Engine Launcher — Architecture

Files: `frontend/pcm_services.js` (shared read-only services) · `frontend/pcm_launcher.js` (registry + lifecycle + adapters) · `frontend/pcm_hq.js` (presentation). Loaded at the end of `index.html`; no build step; GitHub Pages compatible.

## 1. Engine definition (adapted to this repo, not the suggested API verbatim)
```js
PCM.engines.register({
  id, displayName, tagline, description, art, accent,
  capabilities: [..], featured: [..], entryPoint: 'realism.html?v=27',
  available(): {ok, reason} | Promise,        // validation
  summary(): {line},                          // live data for the card
  actions: [{ id, label, sub, live?(), run(cfg) }]   // run() calls the engine's *existing* entry point
})
```
`settingsAdapter` / `saveAdapter` are intentionally absent: settings and saves stay owned by the engine's module and the existing settings panel. `onReady/onResult/onError` are replaced by what the repo can actually observe (see §3).

Registered today: **realism**, **brawl**, **campaign**. Adding another experience = one `register()` call; the PLAY selector renders it automatically. No empty engines are registered.

## 2. Adapters (old contract → launcher contract)
| Engine | Entry used | Why |
|---|---|---|
| Realism | `NH.brawl()` (opens the arena so the back-stack is correct) then `OPHUB('qm' \| 'cp')`; `OPS.open()` for Arsenal; `BXU.open()` for Breach | `OPHUB`/`rlmLaunch` own loadout, reward and the `realism.html?v=27` iframe. The launcher never creates that iframe. |
| Brawl | `NH.brawl()`, `SM.open()`, `TB.open()` | In-page canvas engine; online/lockstep code untouched. |
| Campaign | `NH.story()`; `location.href='q6/index.html'` (flagged `navigates`) | Q6 is a separate page with its own save. |
| Non-engine hand-offs | `PCM.launcher.handoff(key,label,fn)` for season pass, settings, TCG, minis, patch notes | Same lifecycle, never registered as an engine. |

The Phaser Realism runtime is **not** offered: it stays non-production until the parity / real-device criteria in `REALISM_PHASER_MIGRATION_REPORT.md` are met.

## 3. Lifecycle
```
idle ──launch()──► launching ──available()──► [fail → error hook, idle]
                      │ hooks.out (curtain 280 ms, HQ disposed)
                      ▼
                    run() ──throws──► error hook (HQ restored + toast), idle
                      │
                      ▼ (navigates? yes → page leaves; no → watch())
                    active ── watcher every 400 ms ──
                      │   engine UI seen then gone ×3 (1.2 s)  → back hook (HQ quick re-entry), idle
                      │   engine UI never appears for 4.5 s    → error hook ("เอนจินไม่ตอบสนอง"), idle
                      ▼
                    returnToHQ() manual → back hook, idle
```
- **Duplicate prevention:** `launch()` while state ≠ idle returns `{ok:false,reason:'busy'}`; HQ also ignores taps while a launch is in flight.
- **"Engine UI is up"** = visible `#arena`, `#oph`, `#rlm-fr`, `body.tcg-open`, `#g49bp`, `#g49set`, or any `[data-pcm-engine]` element (the hook for future engines that aren't covered by those).
- **Validation:** required globals present, and a cached `HEAD` request confirms `realism.html` is deployed (network error → treated as "unknown", not failure, so `file:`/offline still works).
- **Cleanup:** watcher interval cleared on every exit path; HQ DOM, stage canvases and key listener are disposed whenever HQ hides, so exactly one HQ exists and the title canvas stops drawing (frees canvas memory for engines on iOS).
- **Readiness:** in-page engines have no ready event; readiness is inferred from their overlay appearing. The only real ready signal in the repo (`{rlm:'ready'}`) belongs to `brx.js` and is untouched.

## 4. Contracts preserved (verified unchanged: `git diff` empty for `brx.js opx.js brx_modes.js brx_data.js opx_data.js home.js realism.html`)
- Realism parent⇄child: child→parent `ready, end{res}, loadout, exit`; parent→child `start{cfg}, kit, cfgmode, rlmDev` — unchanged. Message validation remains `e.source===iframe.contentWindow` (source check). It is **not** an origin check; tightening that is a separate follow-up and was deliberately not mixed into this task.
- Save keys: none renamed/removed/reshaped (see test report).
- `window.G49HOME.show/redraw` still exist (HQ implements them), so the 🏠 button and every return path written for the old home keep working. The old implementation is kept at `G49HOME.classic` when HQ is off.

## 5. Shared services (`PCM.svc`)
`profile()` (read-only aggregate) · `audio` (adapter over `A49`: state, sfx, intro room-tone) · `gfx` (`reduced()` = OS preference OR existing Performance Mode, `touch()`, `portrait()`) · `nav` (screen name + tiny event bus) · `notify()` (aggregates existing red dots) · `saves` (read-only inventory of which owner uses which key; used by tests).

## 6. Adding an experience
1. Make sure it has an entry function that opens its UI.
2. `PCM.engines.register({...})` with `available()` and at least one action.
3. If its UI isn't one of the recognised overlays, give its root `data-pcm-engine`.
4. Done — appears in PLAY; return-to-HQ and failure handling come for free.

## 7. Known limits
- In-page engines can't be unloaded (shared globals); the launcher hides/returns, it does not destroy them.
- Q6 is a full navigation: returning = a cold page load into the quick intro, not an in-page return.
- `cfg` passthrough is accepted by `launch()` but no adapter uses it yet.
