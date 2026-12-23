# Audio engine

| File | Work |
|---|---|
| `arsenal/src/audio/profiles.js` | cartridge, barrel, action, build, magazine and suppressor of every weapon as numbers |
| `arsenal/src/audio/synth.js` | draws gunshots, 68 kinds of part sound and five places into buffers; plain arithmetic, also runs in Node |
| `arsenal/src/audio/engine.js` | Web Audio graph, caching, voices, mapping of events to parts, foley |
| `arsenal/sound_ui.js` | sound studio |
| `arsenal/tools/audio_audit.mjs`, `audio_docs.py` | measurements, these documents |

Graph: voice → distance filter → pan → bus (gunfire, mechanism, magazine, gear, movement) → master → limiter. Gunfire and mechanism also feed the room.
A gunshot = blast wave + bullet crack above the speed of sound + burning gas + gas port report + ring of bore and receiver + push. Six variants per weapon; level, pitch and texture change from shot to shot, and a part of the texture stays with the weapon.
Settings are kept in `pcmGsAudio`. The game's own mute and effects volume still rule over everything.
