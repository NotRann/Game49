# The hundred new weapons

Made by `python3 arsenal/tools/arsenal_100_doc.py`. The plan and the state in one: every weapon below is in the game, with a model, sights, a reload of its own kind, recoil, sound and a table of damage. The id is the internal one and never changes.

Chosen from what the audit ([ARSENAL_AUDIT.md](ARSENAL_AUDIT.md)) found missing: weapons that are filled or worked in a way nothing else here is, before well-known names.

## How each one is built

- **Model**: real geometry from code (`ww2_new.js`, `modern_new.js`, `nexus_new.js` in `arsenal/src`), made when the weapon is first shown. No picture files and no downloads for a single weapon.
- **Third person**: the same model in a lighter version, as for all weapons.
- **Animation**: the movement belongs to the feed and the action (clip, block, hopper, strip, belt, cylinder, side or top magazine, pump, straight pull …), the numbers to the weapon.
- **NEXUS**: all names, shapes and mechanisms are designs of this game.

## 1939 to 1945: 30

### 1. Krag–Jørgensen M1894

`mk|Krag–Jørgensen M1894` · marksman rifle · 1894 · 6.5×55 mm

- **Looks**: flat loading gate lying across the right side, one-piece stock
- **Role and why**: the only side-gate magazine in the game; can be topped up at any time
- **Handling**: 52 rounds a minute, 5 in the gun, reach 58 m, reload 3.0 s, fires semi
- **Movement**: gate opens, single rounds are dropped in, smooth short bolt
- **Parts that fit** (number of choices): none, it stays as it was made

### 2. Berthier M1916

`mk|Berthier M1916` · marksman rifle · 1916 · 8×50 mm R Lebel

- **Looks**: short carbine with a sheet-steel box below the stock
- **Role and why**: a quick French bolt carbine for close maps
- **Handling**: 54 rounds a minute, 5 in the gun, reach 44 m, reload 2.3 s, fires semi
- **Movement**: whole clip goes in, the empty one falls out below
- **Parts that fit** (number of choices): none, it stays as it was made

### 3. Ross Mk III

`mk|Ross Mk III` · marksman rifle · 1910 · .303 British

- **Looks**: long straight barrel, stepped box ahead of the trigger
- **Role and why**: the fastest bolt cycle of its era
- **Handling**: 66 rounds a minute, 5 in the gun, reach 62 m, reload 2.7 s, fires semi
- **Movement**: bolt straight back and forward without a turn
- **Parts that fit** (number of choices): none, it stays as it was made

### 4. Gewehr 41(W)

`br|Gewehr 41(W)` · battle rifle · 1941 · 7.92×57 mm Mauser

- **Looks**: fat cone at the muzzle, fixed box
- **Role and why**: the German answer before the magazine-fed G43
- **Handling**: 280 rounds a minute, 10 in the gun, reach 48 m, reload 3.1 s, fires semi
- **Movement**: two five-round clips from above, nose-heavy swing
- **Parts that fit** (number of choices): none, it stays as it was made

### 5. Ag m/42 Ljungman

`br|Ag m/42 Ljungman` · battle rifle · 1942 · 6.5×55 mm

- **Looks**: ribbed top cover that is also the handle
- **Role and why**: lowest recoil of the self-loading rifles
- **Handling**: 340 rounds a minute, 10 in the gun, reach 50 m, reload 3.0 s, fires semi
- **Movement**: cover is pushed forward and pulled back
- **Parts that fit** (number of choices): none, it stays as it was made

### 6. M1941 Johnson Rifle

`br|M1941 Johnson Rifle` · battle rifle · 1941 · .30-06 Springfield

- **Looks**: round belly with the rotary drum, bare barrel
- **Role and why**: can be filled in the middle of a fight
- **Handling**: 330 rounds a minute, 10 in the gun, reach 47 m, reload 2.9 s, fires semi
- **Movement**: clips go in at the right port with the bolt closed, the barrel itself moves
- **Parts that fit** (number of choices): none, it stays as it was made

### 7. ZH-29

`br|ZH-29` · battle rifle · 1929 · 7.92×57 mm Mauser

- **Looks**: ribbed aluminium collar round a slightly offset barrel
- **Role and why**: detachable magazine among clip-fed rifles
- **Handling**: 300 rounds a minute, 10 in the gun, reach 48 m, reload 2.3 s, fires semi
- **Movement**: short magazine change, sideways bolt
- **Parts that fit** (number of choices): none, it stays as it was made

### 8. Fedorov Avtomat

`ar|Fedorov Avtomat` · assault rifle · 1916 · 6.5×50 mm SR Arisaka

- **Looks**: wooden rifle with a curved magazine and a front grip
- **Role and why**: an assault rifle from 1916: weak round, full automatic
- **Handling**: 520 rounds a minute, 25 in the gun, reach 33 m, reload 2.5 s, fires auto, semi
- **Movement**: short-recoil barrel, hand on the front grip
- **Parts that fit** (number of choices): none, it stays as it was made

### 9. StG 45(M)

`ar|StG 45(M)` · assault rifle · 1945 · 7.92×33 mm Kurz

- **Looks**: pressed body, straight stock, no gas tube
- **Role and why**: lighter and steadier than the STG44, smaller damage
- **Handling**: 470 rounds a minute, 30 in the gun, reach 34 m, reload 2.3 s, fires auto, semi
- **Movement**: straight push, handle high on the left
- **Parts that fit** (number of choices): none, it stays as it was made

### 10. MAS-38

`smg|MAS-38` · submachine gun · 1938 · 7.65×20 mm Longue

- **Looks**: stock dropped below the line of the barrel
- **Role and why**: the light, controllable end of the SMG range
- **Handling**: 620 rounds a minute, 32 in the gun, reach 16 m, reload 2.0 s, fires auto, semi
- **Movement**: slides up with little jump
- **Parts that fit** (number of choices): none, it stays as it was made

### 11. MP 35

`smg|MP 35` · submachine gun · 1935 · 9×19 mm Parabellum

- **Looks**: magazine on the right, bolt handle at the very rear
- **Role and why**: mirror image of the MP 28, heavy and steady
- **Handling**: 550 rounds a minute, 32 in the gun, reach 20 m, reload 2.2 s, fires auto, semi
- **Movement**: left hand reaches across, handle worked like a rifle bolt
- **Parts that fit** (number of choices): none, it stays as it was made

### 12. ZK-383

`smg|ZK-383` · submachine gun · 1938 · 9×19 mm Parabellum

- **Looks**: folding bipod on a submachine gun
- **Role and why**: an SMG that holds a position
- **Handling**: 700 rounds a minute, 30 in the gun, reach 21 m, reload 2.4 s, fires auto, semi
- **Movement**: side magazine, weight that settles on its legs
- **Parts that fit** (number of choices): none, it stays as it was made

### 13. Reising M50

`smg|Reising M50` · submachine gun · 1941 · .45 ACP

- **Looks**: slim rifle stock, slot under the fore-end
- **Role and why**: closed bolt: accurate first shot, .45
- **Handling**: 550 rounds a minute, 20 in the gun, reach 19 m, reload 2.0 s, fires auto, semi
- **Movement**: cocked with a finger from below
- **Parts that fit** (number of choices): none, it stays as it was made

### 14. UD M42

`smg|UD M42` · submachine gun · 1942 · 9×19 mm Parabellum

- **Looks**: two magazines joined head to tail
- **Role and why**: fast first reload, very fast fire
- **Handling**: 850 rounds a minute, 20 in the gun, reach 18 m, reload 1.8 s, fires auto, semi
- **Movement**: the pair is turned over, then replaced
- **Parts that fit** (number of choices): none, it stays as it was made

### 15. FM 24/29

`lmg|FM 24/29` · machine gun · 1929 · 7.5×54 mm French

- **Looks**: top magazine, two triggers, bipod
- **Role and why**: a light, accurate French squad gun
- **Handling**: 480 rounds a minute, 25 in the gun, reach 42 m, reload 2.5 s, fires auto, semi
- **Movement**: magazine from above, hand over the gun
- **Parts that fit** (number of choices): none, it stays as it was made

### 16. Breda 30

`lmg|Breda 30` · machine gun · 1930 · 6.5×52 mm Carcano

- **Looks**: box that swings forward on the right
- **Role and why**: slow filling against high accuracy
- **Handling**: 480 rounds a minute, 20 in the gun, reach 40 m, reload 3.4 s, fires auto, semi
- **Movement**: box opens, a strip of twenty is pushed in, box closes
- **Parts that fit** (number of choices): none, it stays as it was made

### 17. Type 11

`lmg|Type 11` · machine gun · 1922 · 6.5×50 mm SR Arisaka

- **Looks**: open hopper on the left, bent stock
- **Role and why**: the only hopper-fed gun of the game
- **Handling**: 500 rounds a minute, 30 in the gun, reach 41 m, reload 4.6 s, fires auto, semi
- **Movement**: six rifle clips are laid in the hopper
- **Parts that fit** (number of choices): none, it stays as it was made

### 18. AN/M2 Stinger

`lmg|AN/M2 Stinger` · machine gun · 1945 · .30-06 Springfield

- **Looks**: aircraft gun with a rifle stock and a carrying handle
- **Role and why**: fastest automatic weapon of the era
- **Handling**: 1200 rounds a minute, 100 in the gun, reach 40 m, reload 5.0 s, fires auto, semi
- **Movement**: cover up, belt in, hard shaking
- **Parts that fit** (number of choices): none, it stays as it was made

### 19. Madsen

`lmg|Madsen` · machine gun · 1902 · 8×58 mm R / 7.92×57 mm

- **Looks**: curved magazine leaning to the left on top
- **Role and why**: slow, accurate, easy to hold
- **Handling**: 450 rounds a minute, 30 in the gun, reach 43 m, reload 2.6 s, fires auto, semi
- **Movement**: magazine from above, slow even beat
- **Parts that fit** (number of choices): none, it stays as it was made

### 20. Browning M1917A1

`lmg|Browning M1917A1` · machine gun · 1917 · .30-06 Springfield

- **Looks**: thick water jacket, wooden belt box
- **Role and why**: the heavy machine gun of the list: it holds a line
- **Handling**: 560 rounds a minute, 250 in the gun, reach 46 m, reload 6.4 s, fires auto, semi
- **Movement**: belt through the closed body, very slow to carry
- **Parts that fit** (number of choices): none, it stays as it was made

### 21. PTRD-41

`sn|PTRD-41` · sniper rifle · 1941 · 14.5×114 mm

- **Looks**: two metres of bare barrel, one-legged stance
- **Role and why**: anti-materiel rifle: one round, highest damage
- **Handling**: 30 rounds a minute, 1 in the gun, reach 110 m, reload 3.0 s, fires semi
- **Movement**: the barrel recoils and opens the bolt, round by hand
- **Parts that fit** (number of choices): none, it stays as it was made

### 22. Boys Mk I

`sn|Boys Mk I` · sniper rifle · 1937 · .55 Boys

- **Looks**: magazine on top, monopod, cradle
- **Role and why**: the repeating anti-materiel rifle
- **Handling**: 38 rounds a minute, 5 in the gun, reach 90 m, reload 3.4 s, fires semi
- **Movement**: magazine from above, long heavy bolt
- **Parts that fit** (number of choices): none, it stays as it was made

### 23. M30 Drilling

`sg|M30 Drilling` · shotgun · 1941 · 12 gauge 2¾" / 9.3×74 mm R

- **Looks**: three barrels, hunting stock
- **Role and why**: a shotgun with a rifle barrel of its own
- **Handling**: 150 rounds a minute, 2 in the gun, reach 13 m, reload 2.6 s, fires semi, prec
- **Movement**: breaks open, two shells and a bullet
- **Parts that fit** (number of choices): none, it stays as it was made

### 24. Welrod Mk II

`hg|Welrod Mk II` · pistol · 1943 · .32 ACP

- **Looks**: a plain tube, the grip is the magazine
- **Role and why**: the silent pistol of the era
- **Handling**: 48 rounds a minute, 8 in the gun, reach 16 m, reload 1.9 s, fires semi
- **Movement**: knob at the rear turned and pulled for every shot
- **Parts that fit** (number of choices): none, it stays as it was made

### 25. FP-45 Liberator

`hg|FP-45 Liberator` · pistol · 1942 · .45 ACP

- **Looks**: crude pressed steel, no sights to speak of
- **Role and why**: last resort: one strong shot at arm's length
- **Handling**: 60 rounds a minute, 1 in the gun, reach 8 m, reload 2.4 s, fires semi
- **Movement**: cocked and loaded by hand, one round
- **Parts that fit** (number of choices): none, it stays as it was made

### 26. Vis wz. 35

`hg|Vis wz. 35` · pistol · 1935 · 9×19 mm Parabellum

- **Looks**: triangular lines, lever on the slide
- **Role and why**: the steady service pistol
- **Handling**: 400 rounds a minute, 8 in the gun, reach 16 m, reload 1.6 s, fires semi
- **Movement**: lever, slide and short magazine change
- **Parts that fit** (number of choices): none, it stays as it was made

### 27. Type 94

`hg|Type 94` · pistol · 1934 · 8×22 mm Nambu

- **Looks**: small slide, exposed strip on the left
- **Role and why**: light and quick, six rounds
- **Handling**: 400 rounds a minute, 6 in the gun, reach 13 m, reload 1.5 s, fires semi
- **Movement**: very quick, short movements
- **Parts that fit** (number of choices): none, it stays as it was made

### 28. S&W M1917

`hg|S&W M1917` · pistol · 1917 · .45 ACP

- **Looks**: large frame, lanyard ring, half-moon clips
- **Role and why**: a fast-loading heavy revolver
- **Handling**: 200 rounds a minute, 6 in the gun, reach 15 m, reload 2.5 s, fires semi
- **Movement**: cylinder out, all cases at once, two clips
- **Parts that fit** (number of choices): none, it stays as it was made

### 29. M1A1 Bazooka

`ln|M1A1 Bazooka` · launcher · 1943 · จรวด 60 มม. M6A3

- **Looks**: long tube with a wooden stock and wire
- **Role and why**: direct anti-tank weapon of the Allies
- **Handling**: 25 rounds a minute, 1 in the gun, reach 80 m, reload 3.6 s, fires semi
- **Movement**: rocket in at the rear, contact wire
- **Parts that fit** (number of choices): none, it stays as it was made

### 30. PIAT Mk I

`ln|PIAT Mk I` · launcher · 1943 · ลูกระเบิดเจาะเกราะ 83 มม.

- **Looks**: open trough in front, thick spring housing
- **Role and why**: no flash, a high arc: an indirect launcher
- **Handling**: 25 rounds a minute, 1 in the gun, reach 55 m, reload 4.2 s, fires semi
- **Movement**: bomb laid in the trough, heavy spring
- **Parts that fit** (number of choices): none, it stays as it was made

## Modern: 40

### 1. QBZ-191

`ar|QBZ-191` · assault rifle

- **Looks**: one long top rail, curved window magazine
- **Role and why**: a balanced newer standard rifle
- **Handling**: 750 rounds a minute, 30 in the gun, reach 34 m, reload 2.1 s, fires auto, semi
- **Movement**: left handle, short strokes
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, under the barrel 14, magazine 8, stock 13, laser 7, ammunition 9

### 2. Howa Type 20

`ar|Howa Type 20` · assault rifle

- **Looks**: drain holes, slim fore-end
- **Role and why**: the easy one to hold in long fire
- **Handling**: 690 rounds a minute, 30 in the gun, reach 33 m, reload 2.2 s, fires auto, semi
- **Movement**: both-sided handle, calm magazine change
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 12, under the barrel 14, magazine 7, stock 13, laser 7, ammunition 9

### 3. SAR 21

`ar|SAR 21` · assault rifle

- **Looks**: sight cast into the carrying handle
- **Role and why**: built-in magnification without a part
- **Handling**: 620 rounds a minute, 30 in the gun, reach 37 m, reload 2.4 s, fires auto, semi
- **Movement**: bullpup magazine behind the grip
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, magazine 7, laser 7, ammunition 9

### 4. Beretta ARX160

`ar|Beretta ARX160` · assault rifle

- **Looks**: folding stock, case ports on both sides
- **Role and why**: fast handling in the middle class
- **Handling**: 720 rounds a minute, 30 in the gun, reach 31 m, reload 1.9 s, fires auto, semi
- **Movement**: handle on either side, quick reload
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, under the barrel 14, magazine 7, stock 13, laser 7, ammunition 9

### 5. Sa vz. 58

`ar|Sa vz. 58` · assault rifle

- **Looks**: slim receiver, folding wire stock
- **Role and why**: an AK-calibre rifle that is quicker, not the same
- **Handling**: 800 rounds a minute, 30 in the gun, reach 30 m, reload 2.2 s, fires auto, semi
- **Movement**: bolt stays open, clips of the hand on top
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 14, magazine 7, stock 13, laser 7, ammunition 8

### 6. FN FNC

`ar|FN FNC` · assault rifle

- **Looks**: pressed steel, tube stock, Swedish-like magazine
- **Role and why**: three-round burst as its first mode
- **Handling**: 660 rounds a minute, 30 in the gun, reach 34 m, reload 2.2 s, fires burst, auto, semi
- **Movement**: handle slot with a cover
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 14, magazine 7, stock 13, laser 7, ammunition 9, fire control 2

### 7. Kel-Tec RDB

`ar|Kel-Tec RDB` · assault rifle

- **Looks**: bullpup with an empty space where cases drop
- **Role and why**: accurate single-shot bullpup
- **Handling**: 600 rounds a minute, 20 in the gun, reach 32 m, reload 2.0 s, fires semi
- **Movement**: magazine forward of the chamber, cases downward
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 12, under the barrel 14, magazine 8, laser 7, ammunition 9

### 8. APS Underwater

`ar|APS Underwater` · assault rifle

- **Looks**: huge sheet-steel magazine for darts
- **Role and why**: the only long gun for the water maps
- **Handling**: 560 rounds a minute, 26 in the gun, reach 17 m, reload 2.9 s, fires auto, semi
- **Movement**: deep, slow magazine change
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 12, magazine 2, stock 13, laser 7, ammunition 9

### 9. Stgw 57

`br|Stgw 57` · battle rifle

- **Looks**: steel tube with bipod and rubber stock
- **Role and why**: heavy and calm battle rifle
- **Handling**: 480 rounds a minute, 24 in the gun, reach 46 m, reload 2.9 s, fires auto, semi
- **Movement**: hand on the winter trigger line, rollers
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 12, magazine 4, stock 13, laser 7, ammunition 8

### 10. ArmaLite AR-10

`br|ArmaLite AR-10` · battle rifle

- **Looks**: brown furniture, trigger-like handle on top
- **Role and why**: lightest battle rifle: quick, jumps more
- **Handling**: 620 rounds a minute, 20 in the gun, reach 42 m, reload 2.2 s, fires auto, semi
- **Movement**: handle inside the carrying handle
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 14, magazine 4, stock 13, laser 7, ammunition 8

### 11. Beretta BM59

`br|Beretta BM59` · battle rifle

- **Looks**: Garand lines with a twenty-round box, tri-compensator
- **Role and why**: Garand handling with a magazine and automatic fire
- **Handling**: 540 rounds a minute, 20 in the gun, reach 43 m, reload 2.5 s, fires semi, auto
- **Movement**: operating rod, box in front of the trigger
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 14, magazine 3, laser 7, ammunition 8

### 12. MAS-49/56

`br|MAS-49/56` · battle rifle

- **Looks**: short fore-end, grenade rings
- **Role and why**: rough and quick semi-automatic rifle
- **Handling**: 360 rounds a minute, 10 in the gun, reach 45 m, reload 2.0 s, fires auto, semi
- **Movement**: knob on the right, clip-on magazine
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, magazine 3, laser 7, ammunition 8

### 13. Sterling L2A3

`smg|Sterling L2A3` · submachine gun

- **Looks**: perforated tube, curved side magazine
- **Role and why**: the reliable side-magazine SMG of the cold war
- **Handling**: 550 rounds a minute, 34 in the gun, reach 18 m, reload 2.2 s, fires auto, semi
- **Movement**: magazine from the left, grip under the tube
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 10, magazine 2, stock 13, laser 7, ammunition 8

### 14. MAT-49

`smg|MAT-49` · submachine gun

- **Looks**: housing that folds under the barrel
- **Role and why**: compact and slow-firing, strong per hit
- **Handling**: 600 rounds a minute, 32 in the gun, reach 17 m, reload 2.1 s, fires auto, semi
- **Movement**: housing swings down before the magazine seats
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 12, magazine 4, stock 13, laser 7, ammunition 8

### 15. Spectre M4

`smg|Spectre M4` · submachine gun

- **Looks**: four-row magazine, short body with a front grip
- **Role and why**: large magazine in a small gun
- **Handling**: 860 rounds a minute, 50 in the gun, reach 16 m, reload 2.4 s, fires auto, semi
- **Movement**: no safety, double-action pull
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 11, magazine 4, stock 13, laser 7, ammunition 8

### 16. Calico M960

`smg|Calico M960` · submachine gun

- **Looks**: spiral magazine lying on top
- **Role and why**: highest capacity of the SMGs
- **Handling**: 750 rounds a minute, 50 in the gun, reach 18 m, reload 3.0 s, fires auto, semi
- **Movement**: magazine from the rear on top
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, stock 13, laser 7, ammunition 8

### 17. Jatimatic

`smg|Jatimatic` · submachine gun

- **Looks**: receiver bent against the barrel
- **Role and why**: lowest muzzle climb by its shape
- **Handling**: 620 rounds a minute, 40 in the gun, reach 17 m, reload 1.9 s, fires auto, semi
- **Movement**: folding grip is also the handle
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, magazine 5, laser 7, ammunition 8

### 18. CBJ-MS

`smg|CBJ-MS` · submachine gun

- **Looks**: front grip that is a magazine
- **Role and why**: fastest reload, armour-piercing small round
- **Handling**: 700 rounds a minute, 30 in the gun, reach 19 m, reload 1.6 s, fires auto, semi
- **Movement**: spare magazine is pulled from the front grip
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 11, magazine 4, stock 13, laser 7, ammunition 8

### 19. Star Z-84

`smg|Star Z-84` · submachine gun

- **Looks**: stamped body, magazine in the grip, large drain slots
- **Role and why**: submachine gun that can be used wet
- **Handling**: 600 rounds a minute, 30 in the gun, reach 16 m, reload 2.0 s, fires auto, semi
- **Movement**: one-handed hold, short strokes
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 12, magazine 4, stock 13, laser 7, ammunition 8

### 20. Ultimax 100

`lmg|Ultimax 100` · machine gun

- **Looks**: drum under a slim body, front grip
- **Role and why**: the machine gun that can be fired standing
- **Handling**: 560 rounds a minute, 100 in the gun, reach 38 m, reload 3.3 s, fires auto, semi
- **Movement**: drum change, almost no push
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, stock 13, laser 7, ammunition 9

### 21. Vektor SS-77

`lmg|Vektor SS-77` · machine gun

- **Looks**: fluted barrel, side-folding stock
- **Role and why**: fastest belt gun below the miniguns
- **Handling**: 800 rounds a minute, 100 in the gun, reach 42 m, reload 4.8 s, fires auto, semi
- **Movement**: cover, belt, sideways bolt
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 11, magazine 2, stock 13, laser 7, ammunition 8

### 22. FN MAG

`lmg|FN MAG` · machine gun

- **Looks**: riveted body, gas regulator, wooden stock
- **Role and why**: the heavy, accurate belt gun
- **Handling**: 700 rounds a minute, 100 in the gun, reach 46 m, reload 5.4 s, fires auto, semi
- **Movement**: cover, belt, slow heavy handle
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 11, magazine 2, stock 13, laser 7, ammunition 8

### 23. XM214 Microgun

`lmg|XM214 Microgun` · machine gun

- **Looks**: six barrels, motor housing, top handle
- **Role and why**: the minigun: spin-up, no precise aiming
- **Handling**: 1500 rounds a minute, 300 in the gun, reach 36 m, reload 6.6 s, fires auto, semi
- **Movement**: motor turns before and after fire
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, magazine 2, laser 7, ammunition 8

### 24. HK PSG-1

`mk|HK PSG-1` · marksman rifle

- **Looks**: heavy free barrel, adjustable palm rest
- **Role and why**: steadiest marksman rifle, few rounds
- **Handling**: 290 rounds a minute, 10 in the gun, reach 62 m, reload 2.5 s, fires semi
- **Movement**: slap of the handle, quiet bolt assist
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 11, magazine 6, stock 13, laser 7, ammunition 9

### 25. SVCh Chukavin

`mk|SVCh Chukavin` · marksman rifle

- **Looks**: all parts hang from one long rail
- **Role and why**: quickest marksman rifle of the Russian line
- **Handling**: 380 rounds a minute, 10 in the gun, reach 58 m, reload 2.3 s, fires semi
- **Movement**: handle on the right, folding stock
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, under the barrel 11, magazine 5, stock 13, laser 7, ammunition 9

### 26. Zastava M76

`mk|Zastava M76` · marksman rifle

- **Looks**: long AK with wooden stock
- **Role and why**: strongest self-loading round
- **Handling**: 310 rounds a minute, 10 in the gun, reach 60 m, reload 2.6 s, fires semi
- **Movement**: AK lever and rock-in magazine
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, magazine 3, stock 13, laser 7, ammunition 9

### 27. FR F2

`sn|FR F2` · sniper rifle

- **Looks**: sleeve over the barrel, bipod in the middle
- **Role and why**: ten rounds against medium power
- **Handling**: 48 rounds a minute, 10 in the gun, reach 92 m, reload 2.9 s, fires semi
- **Movement**: short bolt, ten-round box
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 11, magazine 3, stock 13, laser 7, ammunition 6

### 28. OSV-96

`sn|OSV-96` · sniper rifle

- **Looks**: hinge in the middle of the gun, large brake
- **Role and why**: self-loading anti-materiel rifle
- **Handling**: 65 rounds a minute, 5 in the gun, reach 92 m, reload 3.6 s, fires semi
- **Movement**: hinged body, heavy handle
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, magazine 3, stock 13, laser 7, ammunition 8

### 29. Steyr SSG 69

`sn|Steyr SSG 69` · sniper rifle

- **Looks**: green plastic stock, magazine that disappears
- **Role and why**: lightest and quickest to the eye
- **Handling**: 52 rounds a minute, 5 in the gun, reach 90 m, reload 2.5 s, fires semi
- **Movement**: flush rotary magazine, short bolt
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 11, magazine 3, laser 7, ammunition 8

### 30. Blaser R93 Tactical

`sn|Blaser R93 Tactical` · sniper rifle

- **Looks**: straight-pull bolt, aluminium chassis
- **Role and why**: fastest follow-up of the bolt rifles
- **Handling**: 62 rounds a minute, 5 in the gun, reach 93 m, reload 2.6 s, fires semi
- **Movement**: bolt straight back and forward
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 16, under the barrel 11, magazine 3, stock 13, laser 7, ammunition 6

### 31. MAG-7

`sg|MAG-7` · shotgun

- **Looks**: boxy steel, magazine in the grip
- **Role and why**: shortest pump gun, magazine-fed
- **Handling**: 100 rounds a minute, 5 in the gun, reach 8 m, reload 2.2 s, fires semi
- **Movement**: pump under the barrel, magazine from below
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, magazine 3, stock 13, laser 7, ammunition 7

### 32. Pancor Jackhammer

`sg|Pancor Jackhammer` · shotgun

- **Looks**: bullpup with a ten-shell cassette
- **Role and why**: automatic shotgun with a turning cassette
- **Handling**: 210 rounds a minute, 10 in the gun, reach 9 m, reload 3.4 s, fires semi
- **Movement**: whole cassette is changed
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 12, magazine 2, laser 7, ammunition 7

### 33. RMB-93

`sg|RMB-93` · shotgun

- **Looks**: tube above the barrel
- **Role and why**: reversed pump movement, both-sided
- **Handling**: 118 rounds a minute, 6 in the gun, reach 9 m, reload 3.0 s, fires semi
- **Movement**: barrel pushed forward, cases downward
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 13, stock 13, laser 7, ammunition 5

### 34. SPAS-15

`sg|SPAS-15` · shotgun

- **Looks**: rifle-like body with box magazine
- **Role and why**: fast magazine reload against weight
- **Handling**: 165 rounds a minute, 6 in the gun, reach 10 m, reload 2.3 s, fires semi
- **Movement**: handle or pump, box magazine
- **Parts that fit** (number of choices): optic 15, muzzle 12, barrel 15, magazine 3, stock 13, laser 7, ammunition 7

### 35. HK P7M13

`hg|HK P7M13` · pistol

- **Looks**: squeeze lever along the grip
- **Role and why**: most accurate compact pistol
- **Handling**: 430 rounds a minute, 13 in the gun, reach 16 m, reload 1.5 s, fires semi
- **Movement**: lever squeezed before the slide
- **Parts that fit** (number of choices): muzzle 5, barrel 5, optic 5, magazine 2, ammunition 6

### 36. Stechkin APS

`hg|Stechkin APS` · pistol

- **Looks**: long slide, wooden holster lines
- **Role and why**: controllable automatic pistol
- **Handling**: 720 rounds a minute, 20 in the gun, reach 16 m, reload 1.8 s, fires auto, semi
- **Movement**: twenty-round magazine, slow reducer
- **Parts that fit** (number of choices): muzzle 5, barrel 5, optic 5, magazine 2, ammunition 6

### 37. Laugo Alien

`hg|Laugo Alien` · pistol

- **Looks**: barrel below, fixed sight bridge
- **Role and why**: quickest return to the target
- **Handling**: 460 rounds a minute, 17 in the gun, reach 17 m, reload 1.5 s, fires semi
- **Movement**: only the lower slide moves
- **Parts that fit** (number of choices): muzzle 5, barrel 5, laser 5, optic 5, magazine 2, ammunition 6

### 38. PSS Silent

`hg|PSS Silent` · pistol

- **Looks**: short, blunt, no silencer
- **Role and why**: silent without a silencer
- **Handling**: 300 rounds a minute, 6 in the gun, reach 14 m, reload 1.6 s, fires semi
- **Movement**: small magazine, sealed cases
- **Parts that fit** (number of choices): muzzle 5, barrel 5, optic 5, magazine 2, ammunition 6

### 39. GM-94

`ln|GM-94` · launcher

- **Looks**: pump launcher with the tube on top
- **Role and why**: four light grenades for narrow places
- **Handling**: 70 rounds a minute, 4 in the gun, reach 60 m, reload 4.0 s, fires semi
- **Movement**: pump stroke, grenades one by one
- **Parts that fit** (number of choices): none, it stays as it was made

### 40. Carl Gustaf M4

`ln|Carl Gustaf M4` · launcher

- **Looks**: thin carbon tube, cone at the rear
- **Role and why**: accurate long-range launcher, slow to load
- **Handling**: 20 rounds a minute, 1 in the gun, reach 125 m, reload 4.6 s, fires semi
- **Movement**: cone swings open, shell in, cone closes
- **Parts that fit** (number of choices): none, it stays as it was made

## NEXUS: 30

### 1. Meridian C7

`ar|Meridian C7` · assault rifle · NX-17

- **Looks**: magazine lying on the barrel, counterweight in a window
- **Role and why**: lowest climb of the rifles through its mechanism
- **Handling**: 690 rounds a minute, 34 in the gun, reach 33 m, reload 2.9 s, fires auto, semi
- **Movement**: magazine from above, weight runs against the bolt
- **Parts that fit** (number of choices): optic 15, muzzle 12

### 2. Halcyon T3

`ar|Halcyon T3` · assault rifle · NX-18

- **Looks**: three narrow bores in one block
- **Role and why**: a rifle whose shots write a line
- **Handling**: 300 rounds a minute, 24 in the gun, reach 30 m, reload 2.4 s, fires semi
- **Movement**: wide magazine, one strong push
- **Parts that fit** (number of choices): optic 15

### 3. Bastion R9

`br|Bastion R9` · battle rifle · NX-19

- **Looks**: steel plate in front of the hand, angular body
- **Role and why**: goes through people in a row
- **Handling**: 500 rounds a minute, 20 in the gun, reach 40 m, reload 3.0 s, fires auto, semi
- **Movement**: slow, heavy swing, deep magazine
- **Parts that fit** (number of choices): optic 15, muzzle 12

### 4. Tandem-3 Wasp

`smg|Tandem-3 Wasp` · submachine gun · NX-20

- **Looks**: two barrels above each other, double magazine
- **Role and why**: two bullets per stroke, short range
- **Handling**: 620 rounds a minute, 30 in the gun, reach 15 m, reload 2.3 s, fires auto, semi
- **Movement**: both magazines at once, two bolts
- **Parts that fit** (number of choices): optic 15

### 5. Kite Fold

`smg|Kite Fold` · submachine gun · NX-21

- **Looks**: grey box; barrel, grip and stock slide out
- **Role and why**: one gun for two handling classes
- **Handling**: 780 rounds a minute, 26 in the gun, reach 15 m, reload 1.9 s, fires auto, short
- **Movement**: 0.7 s of unfolding, magazine in the grip
- **Parts that fit** (number of choices): optic 15

### 6. Harrow 120

`lmg|Harrow 120` · machine gun · NX-22

- **Looks**: three barrels on an axle, round drum
- **Role and why**: highest rate after spin-up
- **Handling**: 1180 rounds a minute, 120 in the gun, reach 34 m, reload 5.6 s, fires auto, semi
- **Movement**: runs up in 0.9 s, drum from below
- **Parts that fit** (number of choices): optic 15

### 7. Tern 9

`hg|Tern 9` · pistol · NX-23

- **Looks**: white frame with a fin below the muzzle
- **Role and why**: fastest automatic pistol, still controllable
- **Handling**: 1120 rounds a minute, 22 in the gun, reach 12 m, reload 1.6 s, fires auto, semi
- **Movement**: fin presses down, long magazine
- **Parts that fit** (number of choices): optic 5

### 8. Gatehouse 8

`sg|Gatehouse 8` · shotgun · NX-24

- **Looks**: large wheel of eight, sliding collar
- **Role and why**: pattern chosen by hand
- **Handling**: 150 rounds a minute, 8 in the gun, reach 11 m, reload 3.2 s, fires semi, choke
- **Movement**: whole wheel is changed, collar slides 0.5 s
- **Parts that fit** (number of choices): optic 15

### 9. Corona E9

`ar|Corona E9` · assault rifle · NX-25

- **Looks**: copper rings, three ribs round a copper rod
- **Role and why**: punishes groups, nothing extra in a duel
- **Handling**: 640 rounds a minute, 30 in the gun, reach 29 m, reload 2.6 s, fires auto, semi
- **Movement**: cell from below, no cases, heat
- **Parts that fit** (number of choices): optic 15

### 10. Ember K2

`smg|Ember K2` · submachine gun · NX-26

- **Looks**: brown shell, glowing bell mouth
- **Role and why**: delayed damage; hits beside the man still count
- **Handling**: 560 rounds a minute, 26 in the gun, reach 14 m, reload 2.3 s, fires auto, semi
- **Movement**: cell in front of the trigger, slow beat
- **Parts that fit** (number of choices): optic 15

### 11. Solstice E40

`lmg|Solstice E40` · machine gun · NX-27

- **Looks**: orange bottle on the back, turning ring of six bars
- **Role and why**: energy support with two limits: speed and heat
- **Handling**: 700 rounds a minute, 80 in the gun, reach 38 m, reload 4.6 s, fires auto, semi
- **Movement**: ring speeds up, cell box below, bipod
- **Parts that fit** (number of choices): optic 15

### 12. Lumen P5

`mk|Lumen P5` · marksman rifle · NX-28

- **Looks**: chain of lenses, lens as wide as a fist
- **Role and why**: a beam through a row, visible to everybody
- **Handling**: 300 rounds a minute, 12 in the gun, reach 62 m, reload 2.5 s, fires semi
- **Movement**: no kick at all, flat cell
- **Parts that fit** (number of choices): optic 15

### 13. Flashover E3

`sg|Flashover E3` · shotgun · NX-29

- **Looks**: flat horn mouth, copper fins
- **Role and why**: a level row of eight instead of a cloud
- **Handling**: 140 rounds a minute, 7 in the gun, reach 9 m, reload 2.6 s, fires semi
- **Movement**: cell, hot after five shots
- **Parts that fit** (number of choices): optic 15

### 14. Pilot Light E1

`hg|Pilot Light E1` · pistol · NX-30

- **Looks**: brown body with a window on a flame
- **Role and why**: heaviest pistol hit, by patience
- **Handling**: 130 rounds a minute, 6 in the gun, reach 22 m, reload 1.9 s, fires semi
- **Movement**: 0.34 s of charging before each shot
- **Parts that fit** (number of choices): optic 5

### 15. Parallax E12

`sn|Parallax E12` · sniper rifle · NX-31

- **Looks**: two parallel barrels with violet rings
- **Role and why**: repeats its own shot 0.38 s later
- **Handling**: 58 rounds a minute, 6 in the gun, reach 94 m, reload 3.3 s, fires semi
- **Movement**: two soft pushes, flat cell
- **Parts that fit** (number of choices): optic 15

### 16. Cadence R3

`mk|Cadence R3` · marksman rifle · NX-32

- **Looks**: wheel with three dots, marks in threes on the barrel jacket
- **Role and why**: rhythm: the third shot counts
- **Handling**: 340 rounds a minute, 15 in the gun, reach 56 m, reload 2.4 s, fires semi
- **Movement**: steady beat, ordinary magazine
- **Parts that fit** (number of choices): optic 15, muzzle 12, under the barrel 7, laser 7

### 17. Plumbline G6

`mk|Plumbline G6` · marksman rifle · NX-33

- **Looks**: open keel with a brass bob, rails with coils
- **Role and why**: rewards standing still
- **Handling**: 260 rounds a minute, 12 in the gun, reach 60 m, reload 2.7 s, fires semi
- **Movement**: hand on the keel, slow rise
- **Parts that fit** (number of choices): optic 15

### 18. Stillwater K1

`sn|Stillwater K1` · sniper rifle · NX-34

- **Looks**: long white body, thick silencer-like weight
- **Role and why**: rewards waiting between shots
- **Handling**: 48 rounds a minute, 6 in the gun, reach 96 m, reload 2.9 s, fires semi
- **Movement**: hand-worked bolt, long settling
- **Parts that fit** (number of choices): optic 15, muzzle 12, laser 7

### 19. Drydock 30

`sn|Drydock 30` · sniper rifle · NX-35

- **Looks**: thick barrel with rings and a square brake
- **Role and why**: one shot, the hardest one
- **Handling**: 30 rounds a minute, 1 in the gun, reach 98 m, reload 2.6 s, fires semi
- **Movement**: breaks open, one large shell
- **Parts that fit** (number of choices): optic 15

### 20. Triptych B3

`br|Triptych B3` · battle rifle · NX-36

- **Looks**: three slanted windows, three rings at the muzzle
- **Role and why**: burst battle rifle
- **Handling**: 860 rounds a minute, 24 in the gun, reach 40 m, reload 2.6 s, fires burst, semi
- **Movement**: three shots felt as one, pause
- **Parts that fit** (number of choices): optic 15, muzzle 12, laser 7

### 21. Whisker N4

`mk|Whisker N4` · marksman rifle · NX-37

- **Looks**: white silencer over the whole barrel, wires
- **Role and why**: silent guided needles, needs a lock
- **Handling**: 320 rounds a minute, 14 in the gun, reach 46 m, reload 2.3 s, fires semi
- **Movement**: quiet, little push
- **Parts that fit** (number of choices): optic 15

### 22. Breakwater S6

`lmg|Breakwater S6` · machine gun · NX-38

- **Looks**: two plates and folding legs at the front
- **Role and why**: a gun that turns into a fixed position
- **Handling**: 620 rounds a minute, 100 in the gun, reach 42 m, reload 5.4 s, fires auto, planted
- **Movement**: 0.9 s to plant, belt with cover
- **Parts that fit** (number of choices): optic 15

### 23. Lamplighter G2

`ln|Lamplighter G2` · launcher · NX-39

- **Looks**: brown lantern body, fire pots in the magazine
- **Role and why**: closes an area instead of killing
- **Handling**: 70 rounds a minute, 3 in the gun, reach 40 m, reload 4.2 s, fires semi
- **Movement**: three-pot magazine from below
- **Parts that fit** (number of choices): none, it stays as it was made

### 24. Stepstone M4

`ln|Stepstone M4` · launcher · NX-40

- **Looks**: four tubes in a square
- **Role and why**: hopping charges for corners
- **Handling**: 110 rounds a minute, 12 in the gun, reach 45 m, reload 3.8 s, fires burst, semi
- **Movement**: box with charges, three at a time
- **Parts that fit** (number of choices): none, it stays as it was made

### 25. Switchboard Z8

`smg|Switchboard Z8` · submachine gun · NX-41

- **Looks**: plug board with coloured wires, two copper horns
- **Role and why**: switches equipment off; weak in damage
- **Handling**: 720 rounds a minute, 32 in the gun, reach 15 m, reload 2.2 s, fires auto, semi
- **Movement**: cell, light trembling
- **Parts that fit** (number of choices): optic 15

### 26. Hairpin D2

`hg|Hairpin D2` · pistol · NX-42

- **Looks**: bent steel tube below the barrel
- **Role and why**: bullets that come off walls
- **Handling**: 360 rounds a minute, 12 in the gun, reach 16 m, reload 1.6 s, fires semi
- **Movement**: ordinary slide, hot gas tube
- **Parts that fit** (number of choices): optic 5

### 27. Nautilus 10

`sg|Nautilus 10` · shotgun · NX-43

- **Looks**: spiral wound round the barrel, shell on the side
- **Role and why**: a ring pattern: strong close, hollow far out
- **Handling**: 230 rounds a minute, 10 in the gun, reach 10 m, reload 2.7 s, fires auto, semi
- **Movement**: box magazine, twisting push
- **Parts that fit** (number of choices): optic 15

### 28. Hourglass Q5

`ar|Hourglass Q5` · assault rifle · NX-44

- **Looks**: sand glass in the body
- **Role and why**: refills by success
- **Handling**: 700 rounds a minute, 22 in the gun, reach 31 m, reload 2.7 s, fires auto, semi
- **Movement**: small magazine
- **Parts that fit** (number of choices): optic 15, muzzle 12, laser 7

### 29. Anchor R1

`hg|Anchor R1` · pistol · NX-45

- **Looks**: steel ball in front of the hand, violet coil
- **Role and why**: moves enemies out of cover
- **Handling**: 240 rounds a minute, 8 in the gun, reach 15 m, reload 1.9 s, fires semi
- **Movement**: slow single shots, pulls forward
- **Parts that fit** (number of choices): optic 5

### 30. Pendulum X2

`sn|Pendulum X2` · sniper rifle · NX-46

- **Looks**: three rails with copper collars, pendulum
- **Role and why**: one slug near, three pieces far
- **Handling**: 54 rounds a minute, 5 in the gun, reach 92 m, reload 3.4 s, fires semi
- **Movement**: flat cell, straight push
- **Parts that fit** (number of choices): optic 15
