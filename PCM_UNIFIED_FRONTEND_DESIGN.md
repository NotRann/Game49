# PCM Unified Frontend — Design

Status: milestone 1 shipped (HQ menu, intro, PLAY selector, launcher). Items marked **(not built)** are explicit remaining work.

## 1. Principles
- The frontend owns **presentation and navigation only**. It never touches a simulation, a save format, or an engine's message contract.
- It is a **host over existing entry points** (`NH`, `OPHUB`, `OPS`, `TCG`, `G49BP`, `G49S`, `q6/index.html`), reached through adapters.
- One shared renderer for the background (`title.js`), one audio controller (`A49`), one settings panel (`settings.js`). No second copy of any of them.
- Reversible: `?home=classic` or Settings → Graphics → "HQ MENU" off restores the previous home.

## 2. Information architecture
```
HQ (main menu)
├─ 01 PLAY ─────────► PLAY selector ─► REALISM · BRAWL · CAMPAIGN  (cards come from the engine registry)
├─ 02 CAMPAIGN ─────► PLAY selector, Campaign card focused
├─ 03 OPERATORS ────► character folder (existing app view)
├─ 04 ARSENAL ──────► Operations loadout screen (OPS.open) via Realism adapter
├─ 05 PROGRESSION ──► season pass (TCG.pass)
├─ 06 CHALLENGES ───► season pass, quests tab (G49BP.open(1))
├─ 07 SETTINGS ─────► existing settings panel (G49S.open)
└─ secondary (restrained): การ์ด 49 (TCG hub, with its red dot) · มินิเกม · แพตช์โน้ต
```
A section is shown only if its module is present (`ok()` check at draw time). Nothing is a placeholder.

## 3. Screens
**Intro** — black → hairline rule draws → "PCM" fades up → amber "GAME" block → "FOR PCM · BY PCM" → background fades up from black (`whoosh` sfx) → menu UI fades in. ≈ 5.5 s full, 0.4 s quick.
- Modes: `full` (first visit ever, or explicit setting "ทุกครั้ง"/"วันละครั้ง"), `quick` (returning users), `none` (setting "ข้าม"). Reduced motion / Performance Mode → no animated sequence, ≈ 60 ms swap.
- Skip: tap anywhere, Enter / Space / Esc, or the visible "ข้าม · SKIP" button (44 px). Nothing blocks input.
- Audio: nothing plays before a user gesture (browser policy). On the first gesture the existing music controller starts by itself; a quiet room-tone (brown noise through a 420 Hz low-pass, volume = the player's SFX volume, silent if muted) runs only during the intro and fades out. The intro hint says "แตะเพื่อเปิดเสียง" only while audio is still locked.

**HQ** — full-screen stage (title.js still-life: lamp-lit desk, tablet cycling operator files, dust, glint, grain, slow parallax; tilt/pointer driven) + left-weighted shade for legibility.
- Landscape/desktop: left nav (Oswald, 38 px max, amber bar + 8 px nudge on the selected row), context card bottom-right, profile chip top-right, key hints bottom.
- Portrait / narrow (`max-aspect-ratio 11/10` or ≤ 720 px): **not a shrink** — nav becomes a bottom sheet of 58 px rows with the caption under each title, context card folded away, profile chip stacked under the brand.
- Short landscape phones (≤ 460 px high): compact nav at top-left (34 px rows), no feature lists on cards.

**PLAY selector** — one card per registered engine. Landscape: three columns, the focused card grows (flex 1 → 1.5). Portrait: stacked cards, the focused one expands. Each card: art, tagline, name, description, featured list, live summary line, action buttons (first = primary), availability reason if disabled.

## 4. Visual system
| Token | Value |
|---|---|
| Ground | `#07080c`; stage photo; shade gradients |
| Ink / muted | `#eef1f4` / `#aab2ba` |
| Accent | `--ac` amber `#f2a93b` (the game's existing accent); per-engine accents: Realism sage `#9db39c`, Brawl ember `#e0944a`, Campaign parchment `#cdb98a` |
| Type | Oswald (condensed display, already loaded) for headings/nav; Kanit (Thai body, already loaded) |
| Borders | 1 px `#ffffff1f`; focus = 2 px accent outline (`:focus-visible` only) |
| Motion | 220–350 ms ease-out for UI, 0.9–1.2 s for stage/intro, curtain 280 ms; all disabled by reduced motion or `body.perf` |
| Icons | none; text only (no emoji in the HQ chrome) |
| Targets | nav ≥ 58 px (portrait) / ≥ 34 px (landscape phone), card buttons ≥ 36 px |

Restrained by design: no neon, no red/green HUD furniture, one accent colour on screen at a time.

## 5. Input
Mouse (hover selects), keyboard (↑/↓ or W/S, Enter, Esc; ←/→ between cards), touch (tap a row = activate). **Controller: not supported** — the Gamepad API is not used anywhere in the game, and adding it only to the frontend would make the menu the one place that works.

## 6. Data shown (all read-only)
Name (`g49me`/`netNick`), season level + progress (`G49BP.strip`), Operations rank (`OPS.rankOf`), dust (`TCG.home`), red dot (`TCG.home().dot`), Q6 mission count (`g49_q6`). No new economy, no new profile store.

## 7. Storage added by the frontend
| Key | Meaning | Written when |
|---|---|---|
| `pcmHqSeen` | date (UTC+7) of the last HQ intro | intro finishes/skipped |
| `pcmLast` | id of the last launched experience | launch |
| `pcmHome` | `classic` = opt out of HQ (blank/absent = HQ) | Settings toggle |

The existing `g49intro` setting is reused; its options became *Auto / Always / Daily / Skip* (default *Auto* = full first time, quick afterwards).

## 8. Not built (explicit)
- Operator/character figure scene and alternate backgrounds (the stage is the existing still-life).
- Engine-specific briefing screens (Realism map/mode briefing, Brawl variant/destruction previews, Campaign chapter cinematic). Those screens still open in the existing UI.
- Unlock/challenge notification bus (only the TCG dot is aggregated).
- Controller support. Passing `cfg` from HQ into engines (actions currently open the engine's own configuration screen).
