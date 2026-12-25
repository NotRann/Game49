# ARENA FPS — Weapons

Every primary and secondary of the shared catalogue can be used with its own model, parts, camouflage, sight, reload and sound. Weapons are locked by weapon level exactly like elsewhere.

`arcade(weapon)` in `sim.js` derives the numbers of this mode from the shared catalogue. It only reads the catalogue; REALISM uses its own numbers and is not changed.

| Class | Guns | Damage | Rounds/min | Magazine | Reload s | Speed | Spread |
|---|---|---|---|---|---|---|---|
| ar | 83 | 26–36 | 560–1100 | 20–75 | 1.44–1.94 | 1–1 | 0.03–0.03 |
| sg | 37 | 14.3–17 | 60–180 | 2–14 | 1.3–2.52 | 1.02–1.02 | 0.05–0.05 |
| br | 12 | 34–45 | 480–650 | 20–25 | 1.73–2.02 | 0.96–0.96 | 0.03–0.03 |
| smg | 70 | 17.3–31.6 | 420–1130 | 10–161 | 1.22–2.3 | 1.05–1.05 | 0.03–0.03 |
| lmg | 50 | 29–55 | 380–1200 | 14–100 | 1.66–3.89 | 0.88–0.88 | 0.04–0.04 |
| mk | 48 | 38–80 | 45–570 | 1–30 | 0.86–2.23 | 0.97–0.97 | 0.05–0.05 |
| sn | 43 | 94–135 | 38–60 | 1–10 | 1.73–2.66 | 0.92–0.92 | 0.09–0.09 |
| hg | 45 | 17–55 | 60–480 | 1–20 | 1.01–1.87 | 1.08–1.08 | 0.02–0.02 |
| ln | 12 | 110–110 | 15–25 | 1–1 | 1.87–3.02 | 0.9–0.9 | 0.02–0.02 |
| me | 43 | 60–60 | 0–0 | 0–0 | 0–0 | 1.18–1.18 | 0–0 |


* 200 health since v3.25; the damage column above is from v3.23. Hits needed since v3.29.2, inside the full damage range (rifles and launchers checked by `arsenal/tools/arena_damage_check.mjs`):

| Group | Head | Above the waist | Below |
|---|---|---|---|
| Sniper rifles (31) | 1 | 1 | 2 |
| Anti-materiel rifles (12) | 1 | 1 | 1 |
| Marksman, semi-automatic (VSS 4 to the body) | 2 | 3 | 3 |
| Marksman, 440 rounds a minute and more | 3 (Ruger 10-22: 4) | 4 (Type 63, Ruger 10-22: 5) | same |
| Marksman, bolt and lever action | 1 | 2 | 2 |
| Kar98k, FT300 | 1 | 1 | 2 |
| Pump, lever and break action shotguns | one shot with 7 or 8 of the 8 pellets, close up only | | |
| Single shot pistols | 1 | 1 | 2 |
| Launchers and HE / Drill under the barrel, straight on | 1 | 1 | 1 |

* The blast of a launcher has two or three steps by distance, per launcher (`rings` in `gear.js`). Thrown equipment keeps its smooth curve. The smoke round does not kill.
* Assault, battle, sub-machine and light machine guns and ordinary pistols are unchanged. Melee 110. Spread and aiming: ARENA_FPS_AIMING.md. Headshot ×1.6 (sniper ×2, shotgun ×1.25). Shotguns fire 8 pellets; the number is per pellet.
* Damage falls off with distance to a floor per class. Snipers do not lose damage.
* Reload is 72 % of the catalogue time. Gunsmith parts still change reload, recoil, sight and magazine.
* Launchers can be chosen as a secondary weapon since v3.26 (ARENA_FPS_EQUIPMENT.md). Platform conversions are reached through "แต่งปืน".
* Weapon malfunctions are always off in this mode.
* Shots of guns are immediate rays. Launcher rounds and equipment really fly.
