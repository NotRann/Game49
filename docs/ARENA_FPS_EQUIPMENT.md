# ARENA FPS — equipment of 1939–1945, today and NEXUS (v2.33)
Universe: PCM_REALISM_ARENA. Built 31 Dec 2026.

| File | What it holds |
|---|---|
| `arsenal/src/arena/gear.js`, `devices.js` | the 39 common items and all that flies, burns and smokes |
| `arsenal/src/arena/gear_eras.js` | the 20 new items, names and texts of the common ones in each time, what may be carried when, groups for the menu, what computer players carry |
| `arsenal/src/arena/gear_new.js` | rules of the new items, how computer players use them |
| `arsenal/src/arena/gear_looks.js` | models: 20 of the war, 31 of NEXUS (`key@era`) |
| `arsenal/src/throws.js` (`HOWE`) | how the hands take, ready and throw each of them |
| `arsenal/tools/arena_gear2_check.mjs`, `frontend/tests/arena_gear2_test.py` | rules; hands |

## Inventory before, and what became of it
39 items, one set for all times; the war borrowed 11 of them under other names but with modern models (lights, plastic), NEXUS had all 39 unchanged.

| Where now | Items |
|---|---|
| today only | M26, Impact, Proximity (as such), Breach, Thermobaric, Cluster, Incendiary Mine, Concussion, Gas, Noisemaker, Snapshot, Sensor, Shock, Door Jammer |
| today + war | M67→Mk 2, Semtex→No. 74 Sticky Bomb, Molotov→Molotov Cocktail, C4→TNT Charge, Throwing Knife→Throwing Dagger, Thermite→AN-M14, Bounding→S-Mine 35, M18, Stim→Morphine Syrette, Munitions Box→M1 Ammunition Box, Field Cover→Infantry Shield |
| today + NEXUS | Semtex→Gecko AD-2, Proximity→Sentinel PD-3, Thermite→Helios TC-5, C4→Relay RC-7, Drill→Auger BD-1, Tripwire→Lattice LT-2, Anti-Equipment→Null NP-4, Camo→Veil AC-3, Decoy→Phantom ED-1, EMP→Disruptor EM-6, Motion→Tremor MD-2, Jammer→Blackout SJ-4, Screen→Curtain TS-2, Stim→Adrenal MX, Box→Supply Node SN-1, Interceptor→Bulwark IS-5, Drone→Talon CD-4, Radar→Halo GS-9, Heartbeat→Pulse Reader PR-2, Flash→Nova FX-3 |

Nothing was deleted. A common item under another name keeps its rule and its numbers. NEXUS lost the ones that were plainly of today (M67, bottle, knife, gas and so on); a saved loadout that names one gets the first item of that time instead and is itself not changed.

## New
War, lethal: Model 24, Gammon Bomb, Satchel Charge, Tripwire Grenade. Tactical: Blendkörper, Signal Flare, EE-8 Field Telephone, Field Glasses, Firecracker Dummy (the last name is ours, and its text says so).
NEXUS, lethal: Argus SF-2, Wasp MS-3, Hound HK-4, Arcbreaker EX-1, Singularity GD-1. Tactical: Kestrel RD-1, Echo SP-2, Mirage HD-1, Anchor GA-2, Prism OS-4, Aegis ES-1.
Numbers, limits and texts are in `gear_eras.js`; what stops each is shown on the equipment page.

## Rules worth knowing
- `el: 0` an EMP does nothing to it, `el: 1` it does. Everything mechanical is `0`.
- Reports go through `blip()`: no exact place for things that could not know it. Ghost, Prism, jammers and EMP are asked.
- Hunter: marks and waits .75 s before it runs, 5.3 m/s against 6.5 of a runner, stopped by a step above 42 cm.
- Hologram: a computer player falls for each one once, for 1.5 s.
- The match checks the choice again (`era.js`, `guard`); the menu alone is not trusted.
- NEXUS keeps its two choices in `opt.nx`, the war in `opt.ww`. Guns are shared with today as before.

## Limits
- No online play in ARENA FPS, so nothing about synchronising has been tried.
- Computer players of 1944 may carry things of the other side; equipment is not divided by nation.
- Other soldiers do not show the item in their hand while throwing; only the player sees the movement.
- The glasses do not magnify the picture.
- Thermal sights see through Prism as through any smoke of the game.
- Pictures were looked at in an emulated browser. Nobody has listened to the sounds or played it on a phone.
