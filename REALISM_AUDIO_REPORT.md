# Realism — Audio v2 (opt-in `?audio=v2`)

Status: **Implemented, partially tested (automated + offline-render only; nobody has listened to it). Production/legacy audio unchanged.**

## Architecture (`realism/audio/AudioSystem.js`)
- Hook: `build_runtime.mjs` patches the generated `legacy_sim.js` so `snd()` forwards to `RLM_AUDIO.play()` only when `RLM_AUDIO.on`; otherwise the legacy synth runs exactly as before. `realism.html` (production) is untouched.
- One lazily-created `AudioContext`; suspended while the tab is hidden. Buses gun/world/ui read the existing settings `opt.vg/vw/vu` and `opt.snd` — no new save keys.
- Voice manager: 28 voices (14 on touch). Priority table per kind (player hurt/heartbeat/kill/hit/UI = 3; explosions, shots, flashbang = 2; reload/handling = 1; ricochet/impact/steps = 0, +0.5 when loud). When full, the lowest-priority quietest voice is faded out and replaced only if the newcomer outranks it; otherwise the newcomer is dropped.
- Per-kind rate limits (e.g. steps 55 ms, impacts 45 ms, ricochets 70 ms), distance culling, nodes disconnected after playback.
- Positional: distance attenuation, stereo pan, distance low-pass (same curve as legacy) **plus occlusion**: if the sim `ray()` is blocked between listener and source (60–1100 px) the sound is ×0.6 and low-passed to 1.4 kHz.
- Stun/blind muffles the master to ~700 Hz and recovers smoothly.
- Surface impacts: new kind `imp` with class = cover material (wood thunk, concrete crack, metal ping, barrel thud, solid tick). The existing 30 % ricochet call now passes the cover material; `ric` itself is unchanged. (Wiring `imp` to every bullet-cover hit is **not** done yet — only the recipes + the `play('imp',…,mat)` entry point exist.)
- Private PRNG: audio never calls `Math.random`, so the seeded sim stream is unaffected.
- Offline render API `RLM_AUDIO.render(kind, cls)` for level checks.

## Tests performed
| Test | Result |
|---|---|
| Offline render of 42 recipes (all kinds, 8 gun classes, 5 materials): none silent, none above full scale | pass |
| 45 simultaneous booms + a hurt sound: voices capped at 28, 11 stolen, 17 dropped, hurt kept | pass |
| Rate limiting: 200 same-frame shots/steps → 5 played | pass |
| Voices fully culled after 2.5 s | pass |
| Stun → master low-pass 716 Hz; recovery to ~20 kHz | pass |
| 50 `play()` calls consumed 0 `Math.random` | pass |
| 20 s live match with audio v2: 106 sounds, 13 occluded, 0 page errors | pass |
| Legacy-vs-Phaser seeded parity tdm/yard 8 s with the hook in place (audio off) | PASS 8/8 |

## Not verified / not done
- **No one has listened to it.** Offline checks only prove non-silence and no clipping, not that it sounds good or balanced.
- No real-device audio, iOS autoplay/unlock behaviour, Bluetooth latency, or CPU cost on phones.
- Footstep surfaces (the maps have a single floor), reverb/room tone, wind/ambience, `imp` on every cover hit, per-weapon distant/echo variants, and a settings screen for the new options are not implemented.
- Legacy synth recipes were copied, not redesigned; levels match the legacy mix.
