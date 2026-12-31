# ARENA FPS loadouts of every time (universe: PCM_REALISM_ARENA)

## Two states that never touch each other
| state | where | meaning |
|---|---|---|
| time of the map | `now9()` in `arsenal/arena.js` | what is being played, or the map that is chosen |
| time in the editor | `edE` / `eN()` | whose loadout is open. Set by the tabs, `null` again when the editor closes. It never changes the map |

`mapE()` gives the editor a map of that time, only for its picture and nation. `real(f)` answers questions of the running match (frame, next start) for the real map while another time is open. `K.side()` / `K.main()` (`arena_kit.js`) keep the loadout of the match aside meanwhile.

## What is stored (`localStorage.pcmArena`, `opt`)
| | WWII | MODERN | NEXUS |
|---|---|---|---|
| weapons, parts, equipment, rewards, specialist equipment, class in use | `opt.ww` | `opt` itself, as always | `opt.nx` |
| parts of this mode per weapon (`opt.ax`) | `id@ww2` where a gun has two forms | `id` | `id@nx` |
| saved classes (`opt.kits`, 10 for each time) | `e:'ww2'` | `e:''` | `e:'nexus'` |
| favourites `opt.fav`, last used `opt.rec` | `ww2` | `now` | `nexus` |

`opt.loE`: section opened last. `opt.loSort`: order of the weapons. `opt.loQ`: short list in a match (0 = always the full screen). `opt.mbg`: how dense menus are in a match.

MODERN is a third section because most maps, and Quick Play, are of today.

### Older saves (`lift()`, once, marked with `opt.era9`)
Before, NEXUS shared weapons, rewards and saved classes with MODERN, and specialist equipment was one for all. NEXUS gets a copy of what it was using; specialist equipment is copied to all three. A saved class goes to WWII or NEXUS if a weapon or piece of equipment in it exists only there; the others stay in MODERN and are copied to NEXUS, where they could be used too. Nothing is deleted and no key is renamed.
Shared on purpose: weapon level and unlocks, camouflages, builds saved in the Gunsmith. A class that follows "the current Gunsmith build" keeps doing so.

## In a match
Since v2.42 there is nothing to confirm: `docs/ARENA_FPS_GUNSMITH.md`.
Key L (phone: the loadout button) opens a short list at one side. The match, the HUD and walking go on. One press on a class: it is used at the next start, as before. "แต่งละเอียด" or G opens the full screen, where the tabs of the other times work too; what is saved there does not touch the match.
Menus over a match are translucent without blur (`--mb`). A pause still stops the match, as before.

## Limits
- Weapon level is one number for all times.
- Search & Destroy, Gun Game and courses keep their own rules about changing.
- In the full screen he stands still; only the short list lets him walk.
