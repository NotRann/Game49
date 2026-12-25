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


* 200 health since v3.25; the table above is from v3.23, sniper rifles now 130–195, launchers 190, melee 110. Spread and aiming: ARENA_FPS_AIMING.md. Headshot ×1.6 (sniper ×2, shotgun ×1.25). Shotguns fire 8 pellets; the number is per pellet.
* Damage falls off with distance to a floor per class. Snipers do not lose damage.
* Reload is 72 % of the catalogue time. Gunsmith parts still change reload, recoil, sight and magazine.
* Launchers can be chosen as a secondary weapon since v3.26 (ARENA_FPS_EQUIPMENT.md). Platform conversions are reached through "แต่งปืน".
* Weapon malfunctions are always off in this mode.
* Shots of guns are immediate rays. Launcher rounds and equipment really fly.
