# PCM Frontend — Current State Audit (Phase 0)

Audited from source on `main` @ f3d912d (22 Dec 2026). Every claim below was read in code or observed in a headless Chromium run against the repo; "docs say" claims were not trusted. Nothing in this audit was checked on a real device.

## 1. Entry points

| Entry | What it is |
|---|---|
| `index.html` (266 KB) | The whole application. One page, ~60 `<script>` tags, no bundler. Brawl, Card Turn Base, TCG, minigames, Story hubs all live in this page. |
| `#intro` / `#start` ("▶ เปิดแฟ้ม") | Legacy brief/terminal gate. `home.js` calls `intro.click()` and hides it, so players normally never see it. |
| `home.js` | Current "title screen / focused-panel carousel" (`#g49home`, `window.G49HOME.show/redraw`). 4 tiles: TCG, Characters, Battle, Story + season strip. |
| `title.js` | `window.G49TITLE.mount(container,{photos,top,fallback})` – canvas still-life (plate/folder/main layers from `img/title/*.webp`), parallax, tablet cycling characters, dust, lamp flicker, grain, `prefers-reduced-motion` aware. Used by home.js inside `#hmIntro`. |
| `nh.js` | Battle/Story hubs. Public API `window.NH = {brawl, battle, mini, story, go}`; overrides `window.menu`. Tiles route to Brawl hub, Card turn base, Smash 49, Breach (`BXU.open`), Tactical Brawl (`TB.open`), minis, Story hub. |
| `brx.js` (107 KB) | Brawl-side Operations UI. `window.OPHUB(view)` = the "ปฏิบัติการ 49 / Operations" hub (the **Realism** front door). `rlmLaunch()` builds the iframe launch. |
| `opx.js`, `opx_data.js` | Gunsmith/loadout/tactical kit data (`window.OPS`: `kit`, `tactical`, `reward`). Not an engine; the loadout/reward service Realism calls through. |
| `realism.html?v=27` | Production Realism runtime (legacy single-file engine) loaded in an iframe `#rlm-fr`. |
| `realism/play.html` | Non-production Phaser runtime, flag-gated. Not reachable from the UI. |
| `q6/index.html` | Q6 campaign (Vite build of `q6-src`). Entered by **full navigation** (`location.href='q6/index.html'`, nh.js:184), returns via `../index.html`. |
| `dungeon.html`, `lanewar.html`, `lastink.html`, `xmas…` | Stand-alone pages for BETA/story items. |

## 2. Current main menu structure

`home.js` draws `#g49home`: top bar (logo, name · ✨dust · tier) + 4 image tiles (TCG, Characters, Battle, Story) + season-pass strip. A ☰ sheet moves old header buttons (profile, code, medal, settings…). On first open a full intro (`#hmIntro`) shows the title still-life with "tap to start". Skippable by tap/Enter. Intro frequency is the existing setting `g49intro` (`always` default / `daily` / `skip`).

Realism is **not** on the home screen. Path today: Home → Battle → Brawl hub → "Operations" tile → `OPHUB()`.

## 3. Shared services that already exist

| Service | Source | Notes |
|---|---|---|
| Music + SFX | `audio.js` → `window.A49` (`sfx`, `ok`, `st`, `set`) | Single controller; context-aware playlists (`menu`, `battle`, `story`, `xmas`); fades; autoplay unlock on first pointer ("started"); keys `a49vol a49sfxv a49mute a49pause a49sfx a49off a49lock a49bg`. Also an in-page mini player `#a49p`. |
| Settings | `settings.js` → `#g49set` | Categories incl. intro (`g49intro`), battle prefs, controls (`g49hap`), account (nickname `netNick`, export/import/reset save). Reads/writes the existing keys; no parallel store. |
| Profile | `localStorage.g49me` (name), `netNick`, `TCG.home()` → `{dust,tier,max,name,en,s0,free,dot,back,isNew…}` | There is no single "profile" module; identity = `g49me`/`netNick`, progression = season pass inside TCG save. |
| Rank / progression | Season pass in `g49tcg` (`TCG.passApi`), `G49BP.strip()` → `{tier,max,pct,en,th,marks…}`; Operations XP/level in `g49ops` (opx) | Two independent progressions (season pass vs Operations rank). |
| Challenges | Season pass daily/weekly quests (`pass.js`, "ภารกิจ" tab); Brawl daily challenge | No unified challenge API. |
| Notifications | Red dot `t.dot` on TCG tile; toast helpers inside modules | No shared notification bus. |
| Patch notes | `PN_LIST` (js/core.js + v27.js) | v3.0 added this session. |

## 4. Engine boundaries

| Engine | Runtime | Isolation | Return path |
|---|---|---|---|
| Brawl (+Smash, Tactical Brawl, Turn-based, Survival…) | Canvas2D inside the **same page** (`js/core.js`, `#arena` overlay) | None (shares globals) | Arena close (`#arX`/`closeArena`), `‹ กลับ` buttons |
| Realism (Operations) | `realism.html` in iframe `#rlm-fr` | iframe + postMessage | `rlm:'exit'` → iframe removed → `brPick(back)` |
| Campaign Q6 | separate Vite page | Full-page navigation | `../index.html` (cold reload) |
| Story Q1–Q5 / Kardia / Hexe | in-page modules | None | arena hub |
| TCG | in-page overlay (`TCG.open`) | None | `tcgclose` event |

### Realism parent ⇄ child contract (read from `brx.js:106-118`, unchanged by this work)
child→parent: `{rlm:'ready'}`, `{rlm:'end',res}`, `{rlm:'loadout'}`, `{rlm:'exit'}`
parent→child: `{rlm:'start',cfg}`, `{rlm:'kit',kit}`, `{rlm:'cfgmode'}`, `{rlm:'rlmDev'}`
Validation: parent checks `e.source===iframe.contentWindow` (same-origin iframe); it posts with target `'*'`. This is **source** validation, not origin validation. Not weakened by this task; a stricter `origin` check is listed as a follow-up.

## 5. Save ownership / localStorage identifiers (observed in source)

| Owner | Keys |
|---|---|
| Profile / meta | `g49me`, `netNick`, `patchSeen`, `g49homeDay`, `g49intro`, `g49Seen`, `modeSeen`, `dev` |
| Audio | `a49vol a49sfxv a49mute a49pause a49sfx a49off a49lock a49bg` |
| Settings | `g49set` (panel state), `g49hap`, `g49snow`, `g49vsOff`, `perf`, `opts` |
| TCG / pass | `g49tcg`, `g49tcgBest` |
| Brawl | `brWins brSpd brMap brStk brRules brRecent brPerkOn brLong brFair brCmd brTour brChamps brSnd brSideX brRush brN` + `brVar:ward` |
| Operations / Realism | `g49ops`, `rlmPerks`, `rlm_hud`, `rlm_kb`, `brTact`, `rlm_fxq`, `rlmNightVar` |
| Campaign | `g49_q6` (progress.missions…), `g49_q5`, `g49_lt`, `kd1…`, `hxProg`, `hxEx`, `kdEndings` |
| Theme | `opsOn`, `opsMig`, `card-theme`, `card-custom` |

**Rule for this task:** no key is renamed, deleted or reshaped. New keys introduced by the HQ frontend (documented in the design doc) are limited to `pcmHome` (opt-out) and `pcmHqSeen` (intro first-visit stamp).

## 6. Profile & progression

- Name: `g49me` (`{name,anon}`), online nickname `netNick`.
- Season level: `G49BP.strip().tier / max`, XP awarded through `TCG.passApi.add`.
- Operations rank/XP: `g49ops` (`S.xp`, weapon xp `wxp`, loadouts `ld`).
- Currency: TCG "dust" (✨). No other economy exists; none was invented.

## 7. Campaign integration

- Q1–Q5 / Kardia / Hexe / Last Thread / Last Ink: reached through `NH.story()` hub tiles; progress read from per-title keys (see §5).
- Q6: `location.href='q6/index.html'`; progress at `g49_q6.progress.missions.mNN`. The story hub already shows a Q6 tile with mission count (nh.js:169).
- Canon and chapter structure untouched by this task.

## 8. Mobile behaviour today

- `home.js` is a 4-row stack on phones, 4 columns ≥760 px; safe-area padding present; reduced-motion kills animations; `body.perf` kills animations.
- Landscape phone (844×390): home grid min-height 420 px forces vertical scroll inside `#g49home`.
- Title canvas disables heavy effects when frame time degrades (`slow` counter).
- Realism touch: legacy DOM touch controls; Phaser-native controls exist only behind `?tc=phaser`.

## 9. Reusable

- `G49TITLE` background renderer (cinematic still-life with parallax/dust/glow) — reused as the HQ stage.
- `A49` audio controller, `settings.js` panel, `NH`/`OPHUB` entry points, `TCG.home()`/`G49BP.strip()` profile data, `PN_LIST`.
- Existing menu art `img/menu/*.jpg` (+ `pc/` variants), `img/menu/map_*.png`.
- Fonts already loaded: Kanit, Oswald.

## 10. Architectural risks

1. **Monolith globals.** Brawl/TCG/Story share the page; "unloading" an engine is impossible. The launcher can only hide/show the HQ and track return, not destroy those engines.
2. **Two return mechanisms** for in-page engines (`#arX` close, `tcgclose`) plus cold reload for Q6; `home.js` hard-codes them in a private `fromHome` closure.
3. **Source-only message validation** on the Realism iframe (see §4).
4. **Patch-note interstitial**: first battle entry after an update shows the patch-notes screen (`mnNew`). HQ must not bypass it.
5. **Realism ≠ Operations naming**: players know the front door as "ปฏิบัติการ 49" (`OPHUB`), so the PLAY card must route there, not to `realism.html` directly (that would skip loadout/reward wiring).
6. **iOS canvas memory**: `title.js` frees its canvases on stop; HQ must dispose the stage before entering engines.
7. **Controller support** does not exist anywhere in the page (no Gamepad API usage found). The spec's "controller where supported" is therefore "not supported".
8. **Audio**: `A49` picks music by DOM context (`now()`); HQ must not fight it (no second music element).
9. **Unverified on real hardware**: everything here is desktop-Chromium/emulation.
