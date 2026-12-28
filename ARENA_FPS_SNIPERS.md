# Quick-scoping with bolt-action sniper rifles

26 rifles: every sniper rifle whose bolt is worked by hand, except the anti-materiel ones. Self-loading sniper rifles, anti-materiel rifles, marksman rifles and all other classes are unchanged (454 weapons, compared number by number in `arsenal/tools/arena_sniper_check.mjs`). One list decides who is who: `arsenal/src/arena/bolt.js`.

## What was wrong

- The sight took 0.37 to 0.43 s, and the shot was only exact at the very end of it. At 93 % of the way, with the scope already at the eye, a random cone of about 0.005 rad was left: 15 cm at 30 m.
- Changing weapons in the middle of the bolt threw the rest of the bolt away.
- A press just before the bolt was shut was lost.
- A hit in the legs counted like one in the belly.

## How a shot works now

- The trigger always works. There is no wait between aiming and being allowed to fire.
- From the hip the cone is as wide as before. It narrows with the sight as it is drawn, and at 94 % (`READY`) it is closed: from there on the bullet goes where the scope points. What is left of the movement is under 0.004 rad, so the picture and the shot agree.
- Crouched and still is steadier. Walking costs a little from the first step, more with a heavy rifle.
- The bolt takes as long as before (0.9 to 1.2 s). If the rifle is put away in the middle, the bolt is worked from the start when it is back. A press in the last quarter of a second of the bolt counts for the next shot.
- While the bolt is worked in the scope the picture tilts a third as much as before.
- One shot kills to the head at any distance and above the waist inside the reach of the rifle. Belly: 97 to 131. Legs: 80 % of that. "Above the waist" begins at 58 % of eye height. Arms have no hit area of their own.
- Computer players use the same handling, so theirs come up quicker too.

## Before

| Rifle | Role | Sight up, ms | Head 10/60/150 | Upper body 10/30/60/100/150/220 | Lower body 10/60/150 | Legs 10/60/150 | Bolt, s | Climb |
|---|---|---|---|---|---|---|---|---|
| KG-7 Vulcan | - | 370 | 210†/210†/165† | 163†/163†/163†/126/83/0 | 105/105/83 | 105/105/83 | 1.10 | 0.052 |
| VS Recon | - | 393 | 210†/210†/165† | 163†/163†/163†/126/83/0 | 105/105/83 | 105/105/83 | 1.10 | 0.043 |
| Hawker HX | - | 402 | 231†/231†/165† | 179†/179†/179†/139/83/0 | 116/116/83 | 116/116/83 | 0.99 | 0.049 |
| Strider 300 | - | 415 | 221†/221†/165† | 171†/171†/171†/132/83/0 | 110/110/83 | 110/110/83 | 1.10 | 0.052 |
| LW3A1 Frostline | - | 386 | 210†/210†/165† | 163†/163†/163†/126/83/0 | 105/105/83 | 105/105/83 | 1.10 | 0.044 |
| AI AX50 (MWIII) | - | 377 | 221†/221†/165† | 171†/171†/171†/132/83/0 | 110/110/83 | 110/110/83 | 0.90 | 0.048 |
| MORS | - | 373 | 242†/242†/165† | 187†/187†/187†/145/83/0 | 121/121/83 | 121/121/83 | 0.90 | 0.050 |
| Barrett MRAD | - | 405 | 242†/242†/165† | 187†/187†/187†/145/83/0 | 121/121/83 | 121/121/83 | 1.10 | 0.054 |
| AI AX50 (MWII) | - | 373 | 221†/221†/165† | 171†/171†/171†/132/83/0 | 110/110/83 | 110/110/83 | 1.10 | 0.044 |
| FJX Imperium | - | 387 | 221†/221†/165† | 171†/171†/171†/132/83/0 | 110/110/83 | 110/110/83 | 0.99 | 0.043 |
| Remington 700 | - | 381 | 242†/242†/165† | 187†/187†/187†/145/83/0 | 121/121/83 | 121/121/83 | 0.99 | 0.046 |
| LW3 - Tundra | - | 389 | 231†/231†/165† | 179†/179†/179†/139/83/0 | 116/116/83 | 116/116/83 | 1.10 | 0.048 |
| Karabiner 31 | - | 413 | 242†/242†/165† | 187†/187†/187†/145/83/0 | 121/121/83 | 121/121/83 | 0.99 | 0.053 |
| AI AX50 (MW19) | - | 384 | 263†/263†/165† | 204†/204†/204†/158†/83/0 | 131/131/83 | 131/131/83 | 1.17 | 0.047 |
| LR 7.62 | - | 385 | 221†/221†/165† | 171†/171†/171†/132/83/0 | 110/110/83 | 110/110/83 | 0.90 | 0.047 |
| Zastava M93 | - | 379 | 221†/221†/165† | 171†/171†/171†/132/83/0 | 110/110/83 | 110/110/83 | 0.99 | 0.044 |
| LA-B 330 | - | 396 | 221†/221†/165† | 171†/171†/171†/132/83/0 | 110/110/83 | 110/110/83 | 0.90 | 0.053 |
| Victus XMR | - | 397 | 231†/231†/165† | 179†/179†/179†/139/83/0 | 116/116/83 | 116/116/83 | 0.99 | 0.053 |
| JG-90 | - | 396 | 202†/202†/165† | 156†/156†/156†/121/83/0 | 101/101/83 | 101/101/83 | 1.03 | 0.047 |
| AI AWM | - | 403 | 227†/227†/165† | 176†/176†/176†/136/83/0 | 113/113/83 | 113/113/83 | 1.07 | 0.051 |
| Sako TRG-42 | - | 378 | 223†/223†/165† | 173†/173†/173†/134/83/0 | 111/111/83 | 111/111/83 | 1.05 | 0.056 |
| FN Ballista | - | 392 | 218†/218†/165† | 169†/169†/169†/131/83/0 | 109/109/83 | 109/109/83 | 0.99 | 0.054 |
| VKS Vykhlop | - | 377 | 214†/214†/165† | 166†/166†/166†/129/83/0 | 107/107/83 | 107/107/83 | 0.95 | 0.053 |
| AI AWS | - | 380 | 197†/197†/165† | 153†/153†/153†/118/83/0 | 99/99/83 | 99/99/83 | 0.95 | 0.042 |
| R700 Chassis | - | 433 | 235†/235†/165† | 182†/182†/182†/141/83/0 | 118/118/83 | 118/118/83 | 0.95 | 0.043 |
| Kestrel LR1 | - | 413 | 202†/202†/165† | 156†/156†/156†/121/83/0 | 101/101/83 | 101/101/83 | 1.03 | 0.046 |

## Now

| Rifle | Role | Sight up, ms | Head 10/60/150 | Upper body 10/30/60/100/150/220 | Lower body 10/60/150 | Legs 10/60/150 | Bolt, s | Climb |
|---|---|---|---|---|---|---|---|---|
| KG-7 Vulcan | Standard | 267 | 210†/210†/165† | 163†/163†/163†/126/99/0 | 105/105/83 | 84/84/66 | 1.10 | 0.044 |
| VS Recon | Lightweight | 260 | 210†/210†/165† | 163†/163†/163†/126/99/0 | 105/105/83 | 84/84/66 | 1.10 | 0.033 |
| Hawker HX | Standard | 289 | 231†/231†/165† | 179†/179†/179†/139/99/0 | 116/116/83 | 92/92/66 | 0.99 | 0.041 |
| Strider 300 | Standard | 299 | 221†/221†/165† | 171†/171†/171†/132/99/0 | 110/110/83 | 88/88/66 | 1.10 | 0.044 |
| LW3A1 Frostline | Standard | 278 | 210†/210†/165† | 163†/163†/163†/126/99/0 | 105/105/83 | 84/84/66 | 1.10 | 0.037 |
| AI AX50 (MWIII) | Heavy | 321 | 221†/221†/165† | 171†/171†/171†/132/99/0 | 110/110/83 | 88/88/66 | 0.90 | 0.046 |
| MORS | Heavy | 317 | 242†/242†/165† | 187†/187†/187†/145/99/0 | 121/121/83 | 97/97/66 | 0.90 | 0.049 |
| Barrett MRAD | Heavy | 344 | 242†/242†/165† | 187†/187†/187†/145/99/0 | 121/121/83 | 97/97/66 | 1.10 | 0.052 |
| AI AX50 (MWII) | Heavy | 317 | 221†/221†/165† | 171†/171†/171†/132/99/0 | 110/110/83 | 88/88/66 | 1.10 | 0.043 |
| FJX Imperium | Heavy | 329 | 221†/221†/165† | 171†/171†/171†/132/99/0 | 110/110/83 | 88/88/66 | 0.99 | 0.042 |
| Remington 700 | Lightweight | 252 | 242†/242†/165† | 187†/187†/187†/145/99/0 | 121/121/83 | 97/97/66 | 0.99 | 0.035 |
| LW3 - Tundra | Standard | 280 | 231†/231†/165† | 179†/179†/179†/139/99/0 | 116/116/83 | 92/92/66 | 1.10 | 0.040 |
| Karabiner 31 | Lightweight | 272 | 242†/242†/165† | 187†/187†/187†/145/99/0 | 121/121/83 | 97/97/66 | 0.99 | 0.041 |
| AI AX50 (MW19) | Heavy | 327 | 263†/263†/263† | 204†/204†/204†/204†/158†/0 | 131/131/131 | 105/105/105 | 1.17 | 0.046 |
| LR 7.62 | Lightweight | 254 | 221†/221†/165† | 171†/171†/171†/132/99/0 | 110/110/83 | 88/88/66 | 0.90 | 0.035 |
| Zastava M93 | Heavy | 323 | 221†/221†/165† | 171†/171†/171†/132/99/0 | 110/110/83 | 88/88/66 | 0.99 | 0.043 |
| LA-B 330 | Lightweight | 261 | 221†/221†/165† | 171†/171†/171†/132/99/0 | 110/110/83 | 88/88/66 | 0.90 | 0.040 |
| Victus XMR | Heavy | 337 | 231†/231†/165† | 179†/179†/179†/139/99/0 | 116/116/83 | 92/92/66 | 0.99 | 0.051 |
| JG-90 | Lightweight | 262 | 202†/202†/165† | 156†/156†/156†/121/99/0 | 101/101/83 | 81/81/66 | 1.03 | 0.036 |
| AI AWM | Standard | 290 | 227†/227†/165† | 176†/176†/176†/136/99/0 | 113/113/83 | 91/91/66 | 1.07 | 0.043 |
| Sako TRG-42 | Standard | 272 | 223†/223†/165† | 173†/173†/173†/134/99/0 | 111/111/83 | 89/89/66 | 1.05 | 0.047 |
| FN Ballista | Standard | 283 | 218†/218†/165† | 169†/169†/169†/131/99/0 | 109/109/83 | 87/87/66 | 0.99 | 0.046 |
| VKS Vykhlop | Lightweight | 249 | 214†/214†/165† | 166†/166†/166†/99/99/0 | 107/107/83 | 86/86/66 | 0.95 | 0.040 |
| AI AWS | Lightweight | 251 | 197†/197†/165† | 153†/153†/153†/99/99/0 | 99/99/83 | 79/79/66 | 0.95 | 0.032 |
| R700 Chassis | Standard | 312 | 235†/235†/165† | 182†/182†/182†/141/99/0 | 118/118/83 | 94/94/66 | 0.95 | 0.036 |
| Kestrel LR1 | Lightweight | 273 | 202†/202†/165† | 156†/156†/156†/121/99/0 | 101/101/83 | 81/81/66 | 1.03 | 0.035 |

† kills from full health (150). Distances in metres. A shot ends before 220 m.

## Checks

- `node arsenal/tools/arena_sniper_check.mjs $PWD`: roles, times, accuracy, damage by region and distance, nothing else changed.
- `python3 frontend/tests/arena_sniper_test.py`: the same in a real match in the browser, through the trigger: timing of every rifle, shots during the movement, bolt, weapon change, interruption.

Tested in an emulated browser with a stepped clock. Not tested: a real phone, Safari, frame rate, or how it feels to a person.

## More help with aiming (v4.21)

For all 47 sniper rifles and the marksman rifles worked by hand (Mosin–Nagant, Kar98k, Remington 700 …). `fineOf`, `FINE` in `arsenal/src/arena/bolt.js`.

- **Aim assist on touch screens** is 1.45 times what is set, reaches 85 m instead of 42, starts a little further from the target, and counts as "normal" when the setting is off. With mouse and keyboard there is no aim assist, as before.
- **Hits:** for the player's shots a body counts 10 cm wider on each side (68 → 88 cm) and a head 6 cm (38 → 50 cm across), also in zero gravity. Walls still stop the shot. Computer players do not get this.
- Test: `frontend/tests/arena_fine_test.py`.

## Marksman rifles worked by hand (v4.21)

Mosin–Nagant, Oris 8.6, Remington 700, Marlin 336, SA-B 50, MK2 Carbine, Q Mini Fix, Obrez, Mosin AA9130: one shot above the waist now kills inside 11 to 24 m, by the reach of the gun (two shots before). Then 84 damage, 76, and 53 at the far end, against 121–158 and 99 of a sniper rifle, whose one-shot distance is 61 to 100 m. The Kar98k (46 m) and FT300 (30 m) could do it before and keep their numbers.
