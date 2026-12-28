# ARENA FPS — sound

Everything heard in a match now goes through one mixer. Nothing here is a recording except the music tracks in `audio/`. Guns, steps, engines, explosions, places, interface and the score that follows the match are drawn by code. Nobody has judged them by ear yet: the tests measure level, direction, silence, bad numbers and leaks, not beauty.

## What was wrong before
- Two audio contexts, and no volume groups.
- The guns of others were one filtered noise burst per weapon class, silent beyond 70 m.
- Nobody but the player had steps, and his own did not depend on the ground.
- No sound of the place, no occlusion, and a room that never followed the player.
- Engines were short tones repeated eight times a second.

## How it fits together
| file | does |
|---|---|
| `arsenal/src/audio/mixer.js` → `sound.min.js` | one context, nine groups + master, limiter, room with crossfade, spatial voices, loops, ducking, radio for the announcer |
| `arsenal/src/audio/world.js` | 131 sounds that are not a gun |
| `arsenal/src/audio/synth.js`, `profiles.js` | guns and their parts (existed) |
| `arsenal/src/audio/sound_worker.js` → `sound_worker.min.js` | draws sounds away from the picture |
| `arsenal/src/arena/ground.js` | which surface somebody stands on or a bullet struck; the voice of a weapon in somebody else's hands |
| `arsenal/arena_sound.js` | decides what is heard, when and from where; settings; captions |
| `arsenal/gear_sound.js` | the older short tones, now sorted into groups. The firing range still uses it alone |
| `arsenal/audio_manifest.json` | made by `tools/audio_manifest.mjs`: every sound, what calls it, era, playback, group, and what is missing |

## Rules
- A loop has to be asked for every frame. When nobody asks for a third of a second it ends, so none can be left sounding.
- Voices are capped: 44, or 26 on touch. The least important goes first.
- No caption or sound says that an enemy was found unless something really sounded there. Interface sounds follow what the hand did.
- The era comes from the map (`era: 'nexus'`). `ui.*` and `mus.old.*` turn into `nx.*` and `mus.nx.*` there and nowhere else.
- Reload sounds were already fired from the frames of the reload clip and cut when it is broken off. That was kept.
- A phone starts with plain left and right. HRTF can be switched on in the settings.

## Not finished
- Final recordings: gunfire of 401 weapons, machines, steps, explosions, places and the score are all synthesised.
- Announcer lines for GRID SCAN, TRIAD LANCE and the containment alarm do not exist, because the voice model was not available.
- Computer players fit no suppressors. Only weapons with one built in (VSS, AS Val, Honey Badger) sound suppressed in their hands.
- Not tested on a real phone, with headphones, or on a real sound card.

## Test
`frontend/tests/arena_sound_test.py`
