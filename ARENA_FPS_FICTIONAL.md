# PCM's own (fictional) weapons — Arena FPS and firing range only

Thirty-six weapons designed for this game. None is a real firearm and none copies a weapon of another game. REALISM does not load them and refuses them in its loadout. The 443 real entries, their numbers and every saved build are unchanged.

| Weapon | Class | Maker | Family | How it fires | Rounds/min | Magazine | Reload |
|---|---|---|---|---|---|---|---|
| Hornbill KR6 | Assault rifle | Khiri Ordnance | Military | caseless block | 780 | 36 | 2.3 s |
| Monsoon A3 | Assault rifle | Khiri Ordnance | Military | cartridge | 700 | 30 | 2.2 s |
| Ionfall C11 | Assault rifle | Chalawan Dynamics | Experimental | energy cell, heat | 600 | 28 | 2.4 s |
| Whisperline S4 | Assault rifle | Krasue Neural Arms | Cybernetic future | guided round, lock by aiming | 740 | 30 | 2.3 s |
| Sleeper 47 | Assault rifle | Rot Fai Foundry | Military | cartridge | 590 | 30 | 2.5 s |
| Stormcell V | SMG | Chalawan Dynamics | Experimental | energy cell, heat | 900 | 36 | 2.1 s |
| Tuktuk 9R | SMG | Rot Fai Foundry | Military | cartridge | 950 | 32 | 1.9 s |
| Gecko PD5 | SMG | Khiri Ordnance | Military | caseless block | 880 | 42 | 2 s |
| Mantis S2 | SMG | Krasue Neural Arms | Cybernetic future | guided round, lock by aiming | 800 | 28 | 2 s |
| Banyan BR8 | Battle rifle | Khiri Ordnance | Military | cartridge | 520 | 20 | 2.6 s |
| Lodestone G7 | Battle rifle | Chalawan Dynamics | Experimental | magnetic slug, charge before the shot | 330 | 14 | 2.7 s |
| Buffalo 80 | LMG | Rot Fai Foundry | Military | cartridge | 620 | 80 | 5 s |
| Sunder L20 | LMG | Chalawan Dynamics | Experimental | energy cell, heat | 700 | 70 | 3.8 s |
| Mekong H9 | LMG | Khiri Ordnance | Military | caseless block | 780 | 60 | 3.4 s |
| Needlework S7 | Marksman rifle | Krasue Neural Arms | Cybernetic future | guided round, lock by aiming | 320 | 12 | 2.4 s |
| Heron DM4 | Marksman rifle | Khiri Ordnance | Military | cartridge | 340 | 12 | 2.3 s |
| Fathom G3 | Marksman rifle | Chalawan Dynamics | Experimental | magnetic slug, charge before the shot | 250 | 8 | 2.6 s |
| Longwave X9 | Sniper rifle | Chalawan Dynamics | Experimental | magnetic slug, charge before the shot | 60 | 5 | 3.2 s |
| Kestrel LR1 | Sniper rifle | Khiri Ordnance | Military | cartridge | 48 | 5 | 3.1 s |
| Signalman 12 | Sniper rifle | Rot Fai Foundry | Military | cartridge | 30 | 3 | 3.8 s |
| Coupler 12 | Shotgun | Rot Fai Foundry | Military | cartridge | 75 | 7 | 3.2 s |
| Arcspread E6 | Shotgun | Chalawan Dynamics | Experimental | energy cell, heat | 180 | 8 | 2.6 s |
| Flock S3 | Shotgun | Krasue Neural Arms | Cybernetic future | guided round, lock by aiming | 220 | 10 | 2.8 s |
| Sparrow P9 | Pistol | Khiri Ordnance | Military | caseless block | 420 | 18 | 1.6 s |
| Lantern E2 | Pistol | Chalawan Dynamics | Experimental | energy cell, heat | 240 | 9 | 1.8 s |
| Stubb 50 | Pistol | Rot Fai Foundry | Military | cartridge | 170 | 5 | 2.4 s |
| Tidewall W1 | Special | Chalawan Dynamics | Experimental | projectile | 60 | 3 | 3.4 s |
| Switchyard G3 | Special | Rot Fai Foundry | Military | projectile | 90 | 3 | 3.6 s |
| Swarm M6 | Special | Krasue Neural Arms | Cybernetic future | projectile | 300 | 12 | 3.4 s |
| Twinrail H2 | Special | Khiri Ordnance | Experimental | cartridge + charged rail (second fire mode, five rounds) | 680 | 30 | 2.5 s |
| Estuary R4 | Battle rifle | Khiri Ordnance | Military | slug, or nine pellets through the sleeve on the muzzle (two rounds) | 460 | 18 | 2.7 s |
| Shuttle K2 | Assault rifle | Rot Fai Foundry | Military | gear lever: 860 light or 480 heavy | 860 / 480 | 32 | 2.4 s |
| Taphan B7 | Assault rifle | Rot Fai Foundry | Military | cartridge; the blow is done with a hinged blade | 620 | 26 | 2.5 s |
| Static M3 | SMG | Chalawan Dynamics | Experimental | bursts of three pulses; three hits on one person switch off his equipment for 2.4 s | 780 | 33 | 2.2 s |
| Relay L5 | Sniper rifle | Khiri Ordnance | Experimental | one shot a pull, or automatic at 430 with a third of the force | 230 / 430 | 10 | 3.1 s |
| Undertow G1 | Special | Chalawan Dynamics | Experimental | a charge that pulls within 5.2 m for 1.6 s, then up to 53 damage within 2.8 m | 60 | 2 | 3.4 s |

## What each has
| Part of the work | State |
|---|---|
| 3D model | all 36 drawn from scratch in `arsenal/src/fiction_models.js`, `fiction_models2.js`, `fiction_models3.js`; no placeholder |
| Recoil | own path for each, with the reason next to it (`arsenal/src/arena/recoil.js`) |
| Reload | existing reload clips, chosen by the kind of magazine: box, block in the grip, block from above (Hornbill, Mekong), belt, cylinder, cell. **No clip was made for a single weapon.** |
| Inspection | own order and pace for each, put together from the existing moves |
| Sound | mixed from the existing synthesised calibre sounds; three calibres were added for this category |
| Gunsmith | list of what fits stands with each model; energy cells, lenses, cooling and emitters for energy guns, targeting parts for guided ones |

## Rules that keep them level with real guns
- They go through the same damage-by-distance table as real guns; no automatic gun kills more than 1.5 times as fast as another of its class close up.
- Energy guns use up a cell and overheat before it is empty; then they are locked until cooled.
- Magnetic guns charge before each shot. Letting go early costs nothing and fires nothing.
- Guided rounds need a steady aim inside a narrow frame. No lock from the hip, through smoke or through walls; the round bends only a little and does less damage.
- Twinrail H2: the rail costs five rounds and will not fire with fewer.
- Tidewall W1: 11 m/s, 16 damage every quarter of a second within 2.4 m, 40 more on a direct hit plus the blast. It does not kill in one hit.
- Swarm M6: three missiles a pull, turning at most about 52 degrees a second towards a target locked before the shot. One missile does not kill.

## Checked
`frontend/tests/arena_fiction_test.py` (13 checks, running match in Chromium): all 36 taken from the loadout, fired, reloaded, aimed; heat, charge, guidance and the four special weapons; dropping and picking up; phone layout. `arena_damage_check`, `arena_recoil_check`, `arena_parts_check` and its `fit` run cover them together with the real guns. Sight lines and reload poses were looked at as still pictures.

## Not checked, not done
- Nobody has played with them: balance is calculated, not played. No real phone, Safari, Firefox or real graphics card. Nobody has listened to the sounds.
- Animation was judged from stills, not in motion.
- Bots do not use them.
- The Tidewall's wave and the Swarm's missiles use the shared projectile models.

## The third batch (v3.64) and the request behind it
The request was to bring in the complete arsenal of Call of Duty: Infinite Warfare. That was not done: those guns are that studio's designs, names included. What was taken from the request is the idea that a gun can change what it is. The six above do that with parts one can see: a sleeve, a gear lever, a hinge, a switch. The guns of that list which are real firearms were already in the game under their real names.

Not taken over: guns that come apart into two pistols, prototype variants with built-in perks, the six payload weapons. Charged rails, heat, guided rounds, missiles in threes and slow waves existed already.

Checked for these six by `frontend/tests/arena_weapons_test.py`: both modes, rate, rounds used, damage, the switched-off equipment, the reach of the blade, the pull. Nobody has played with them; balance is calculated.
