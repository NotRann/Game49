# ARENA FPS: every weapon, one line each

Written by `sh arsenal/tools/arena_parts_check.sh ledger --doc` from the models that are drawn and the rules that are used. 480 weapons: 437 firearms and launchers, 43 melee.

It is a measurement, not a verdict on looks. Triangles are without attachments. Moving parts are those that are separate meshes in the hands. Aim is hip to sight / ready after tactical sprint, in ms. Kick is up / side per shot in degrees. Reload, inspection and sound of each weapon have their own tables: GUNSMITH_RELOAD_COVERAGE.md, GUNSMITH_INSPECT_WEAPON_COVERAGE.md, GUNSMITH_WEAPON_AUDIO_COVERAGE.md.

| Class | Weapons | Triangles, median | Materials, median |
|---|---|---|---|
| Assault rifles | 91 | 4890 | 9 |
| Battle rifles | 15 | 5894 | 9 |
| Submachine guns | 75 | 4646 | 8 |
| Machine guns | 53 | 11000 | 10 |
| Marksman rifles | 51 | 4706 | 10 |
| Sniper rifles | 47 | 5408 | 11 |
| Shotguns | 41 | 3630 | 8 |
| Handguns | 48 | 2402 | 6 |
| Launchers | 16 | 2818 | 9 |
| Melee | 43 | 1380 | 5 |

## Simplest models of their class

Marked by the numbers: less than half the triangles of the class, few materials, or no separate moving action.

* TKB-022PM: few triangles 2178
* Hornbill KR6: no moving action
* Citori 725 (MWII): few triangles 1738
* Citori 725 (MW19): few triangles 1738
* Stevens DB: few triangles 1514
* M14: few triangles 2912
* Wz. 55 Striga: few triangles 2134
* Coilgun: no moving action
* RPK: few triangles 4096
* L86A2: few triangles 4226
* M1918A2 BAR: few triangles 3868
* KORD-R: few triangles 4918
* LSV M-04: few triangles 5158
* RPK-74: few triangles 4280
* Mekong H9: few triangles 3466
* Marlin Model 336: few triangles 1766, materials 4
* Mauser Kar98k: few triangles 2146
* Torque 35: no moving action
* SKS: few triangles 2176, materials 5
* Type 63: materials 5
* Crossbow: no moving action
* Ruger 10-22: few triangles 1982
* Obrez: few triangles 2026, materials 6
* SKS-M: materials 5
* Karabiner 31: few triangles 2010
* TP-82: few triangles 1126, no moving action
* Thunder 50: few triangles 1182, no moving action
* SASS 308: no moving action
* M79: few triangles 1370
* Axe: few triangles 464
* Pickaxe: few triangles 538
* Katana: few triangles 580
* Gutter Knife: few triangles 432
* Box Cutter: few triangles 492
* Wakizashi: few triangles 424
* Power Drill: few triangles 596

## Assault rifles

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| FN F2000 Tactical | 3072 | 8 | bolt, charge, trigger, magazine | mag | cart | 207 / 169 | 0.26 / 0.11 | drawn for the real firearm |
| FAMAS Valorisé | 5006 | 7 | bolt, charge, trigger, magazine | mag | cart | 212 / 166 | 0.31 / 0.15 | drawn for the real firearm |
| TR-76 Geist | 4798 | 9 | bolt, charge, trigger, magazine | mag | cart | 207 / 176 | 0.33 / 0.10 | after a real design |
| SIG SG 550 | 11270 | 12 | bolt, trigger, magazine, stock | mag | cart | 205 / 172 | 0.23 / 0.08 | drawn for the real firearm |
| OTs-14 Groza | 3676 | 9 | bolt, charge, trigger, magazine | mag | cart | 210 / 177 | 0.33 / 0.09 | drawn for the real firearm |
| QBZ-95 | 4782 | 8 | bolt, charge, trigger, magazine | mag | cart | 209 / 170 | 0.31 / 0.12 | drawn for the real firearm |
| FAMAS F1 | 4478 | 7 | bolt, charge, trigger, magazine | mag | cart | 201 / 165 | 0.27 / 0.16 | drawn for the real firearm |
| ShAK-12 | 3818 | 8 | bolt, charge, trigger, magazine | mag | cart | 202 / 175 | 0.29 / 0.16 | drawn for the real firearm |
| IWI Tavor CTAR-21 | 4582 | 10 | bolt, charge, trigger, magazine | mag | cart | 214 / 165 | 0.27 / 0.14 | drawn for the real firearm |
| Hyeon Burst | 7752 | 12 | bolt, charge, trigger, magazine | mag | cart | 219 / 179 | 0.33 / 0.14 | original design |
| DS20 Mirage | 5426 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 210 / 170 | 0.31 / 0.12 | after a real design |
| ArmaLite AR-18 | 4630 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 207 / 164 | 0.31 / 0.11 | drawn for the real firearm |
| M16A3 | 5524 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 214 / 173 | 0.29 / 0.11 | drawn for the real firearm |
| FAMAS G2 FELIN | 4568 | 7 | bolt, charge, trigger, magazine | mag | cart | 220 / 173 | 0.26 / 0.15 | drawn for the real firearm |
| AN-94 (MW19) | 4470 | 8 | bolt, trigger, magazine, stock | mag | cart | 225 / 177 | 0.27 / 0.12 | drawn for the real firearm (= AN-94 (MWIII)) |
| Axion | 4832 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 204 / 177 | 0.35 / 0.12 | original design |
| Cronen Osprey | 5706 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 193 / 177 | 0.25 / 0.10 | original design |
| SIG MCX (BO7) | 5346 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 193 / 160 | 0.25 / 0.13 | drawn for the real firearm (= SIG MCX (MWII), SIG MCX (MW19)) |
| MXR-17 | 6794 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 184 / 166 | 0.32 / 0.10 | after a real design |
| Peacekeeper Mk1 | 5150 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 192 / 173 | 0.29 / 0.10 | after a real design |
| EGRT-17 | 4510 | 13 | bolt, charge, trigger, magazine, stock | mag | cart | 195 / 160 | 0.26 / 0.14 | original design |
| Maddox RFB | 4478 | 9 | bolt, charge, trigger, magazine | mag | cart | 198 / 164 | 0.32 / 0.12 | after a real design |
| X9 Maverick | 3114 | 9 | bolt, trigger, magazine | mag | block | 198 / 170 | 0.29 / 0.14 | after a real design |
| MK35 ISR | 6858 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 200 / 169 | 0.27 / 0.16 | after a real design |
| TKB-022PM | 2178 | 7 | bolt, trigger, magazine | mag | cart | 204 / 175 | 0.26 / 0.18 | drawn for the real firearm |
| AN-94 (MWIII) | 4470 | 8 | bolt, trigger, magazine, stock | mag | cart | 194 / 164 | 0.29 / 0.13 | shares the model of its twin (= AN-94 (MW19)) |
| HK G36 | 13778 | 13 | bolt, charge, trigger, magazine, stock | mag | cart | 199 / 178 | 0.24 / 0.10 | drawn for the real firearm |
| QBZ-97 | 4810 | 8 | bolt, charge, trigger, magazine | mag | cart | 200 / 161 | 0.28 / 0.14 | drawn for the real firearm |
| Remington ACR | 6080 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 200 / 176 | 0.27 / 0.12 | drawn for the real firearm |
| BAL-27 | 4418 | 11 | bolt, charge, trigger, magazine | mag | cart | 207 / 178 | 0.28 / 0.13 | original design |
| M4A1 Block III | 5854 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 193 / 176 | 0.23 / 0.11 | drawn for the real firearm |
| FN SCAR-L | 7614 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 193 / 180 | 0.30 / 0.13 | drawn for the real firearm |
| HK HK93A2 / HK33 | 4330 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 200 / 165 | 0.25 / 0.13 | drawn for the real firearm |
| Steyr AUG A3 | 10870 | 13 | bolt, charge, trigger, magazine | mag | cart | 204 / 167 | 0.24 / 0.09 | drawn for the real firearm |
| AAC Honey Badger | 4894 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 191 / 169 | 0.34 / 0.15 | drawn for the real firearm |
| B&T APC556 | 4410 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 208 / 162 | 0.29 / 0.12 | drawn for the real firearm |
| SIG MCX (MWII) | 5346 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 193 / 160 | 0.33 / 0.12 | shares the model of its twin (= SIG MCX (BO7), SIG MCX (MW19)) |
| Colt Model 723 | 4890 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 190 / 173 | 0.25 / 0.13 | drawn for the real firearm |
| HK HK433 | 5246 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 196 / 163 | 0.27 / 0.14 | drawn for the real firearm |
| Colt M4A1 | 5898 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 175 / 163 | 0.26 / 0.11 | drawn for the real firearm |
| SIG MCX (MW19) | 5346 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 203 / 164 | 0.23 / 0.10 | shares the model of its twin (= SIG MCX (BO7), SIG MCX (MWII)) |
| IWI Galil ACE | 5610 | 8 | bolt, trigger, magazine, stock | mag | cart | 188 / 177 | 0.34 / 0.13 | drawn for the real firearm |
| SIG SG 551 | 11458 | 12 | bolt, trigger, magazine, stock | mag | cart | 207 / 175 | 0.23 / 0.08 | drawn for the real firearm |
| VX Compact | 4842 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 179 / 176 | 0.27 / 0.14 | original design |
| AK-105 | 3722 | 7 | bolt, trigger, magazine, stock | mag | cart | 177 / 180 | 0.30 / 0.09 | drawn for the real firearm |
| AKS-74U | 4478 | 7 | bolt, trigger, magazine, stock | mag | cart | 176 / 161 | 0.25 / 0.14 | drawn for the real firearm |
| HS Produkt VHS-K2 | 3600 | 8 | bolt, charge, trigger, magazine | mag | cart | 177 / 166 | 0.31 / 0.11 | drawn for the real firearm |
| M13C | 4686 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 190 / 180 | 0.31 / 0.12 | after a real design |
| CETME Model L | 3946 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 188 / 170 | 0.33 / 0.10 | drawn for the real firearm |
| AS Val | 3918 | 7 | bolt, trigger, magazine, stock | mag | cart | 174 / 171 | 0.29 / 0.08 | drawn for the real firearm |
| Han 86 | 4310 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 244 / 173 | 0.28 / 0.10 | original design |
| AK-12K | 13118 | 12 | bolt, trigger, magazine, stock | mag | cart | 241 / 160 | 0.31 / 0.12 | drawn for the real firearm |
| AK-74N | 3834 | 7 | bolt, trigger, magazine, stock | mag | cart | 226 / 180 | 0.28 / 0.17 | drawn for the real firearm |
| FG 42 | 10832 | 11 | bolt, trigger, magazine, stock | mag | cart | 226 / 160 | 0.28 / 0.14 | drawn for the real firearm |
| CZ 805 BREN A2 | 13046 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 237 / 167 | 0.30 / 0.12 | drawn for the real firearm |
| STG44 | 3322 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 264 / 161 | 0.30 / 0.09 | drawn for the real firearm |
| AK-103 | 3906 | 7 | bolt, trigger, magazine, stock | mag | cart | 232 / 173 | 0.43 / 0.13 | drawn for the real firearm |
| Galil ACE | 5498 | 8 | bolt, trigger, magazine, stock | mag | cart | 239 / 175 | 0.29 / 0.09 | drawn for the real firearm |
| FN FAL | 5638 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 223 / 177 | 0.37 / 0.12 | drawn for the real firearm |
| FN SCAR-H | 7838 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 228 / 165 | 0.28 / 0.08 | drawn for the real firearm |
| AK-47 | 3606 | 7 | bolt, trigger, magazine, stock | mag | cart | 245 / 169 | 0.51 / 0.18 | drawn for the real firearm |
| MK18 CQBR | 6374 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 188 / 168 | 0.24 / 0.11 | drawn for the real firearm |
| M16A4 | 7060 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 246 / 180 | 0.29 / 0.10 | drawn for the real firearm |
| C7A2 | 6234 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 201 / 175 | 0.30 / 0.12 | drawn for the real firearm |
| SIG MCX Rattler | 4742 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 172 / 162 | 0.30 / 0.12 | drawn for the real firearm |
| HK G36K | 12894 | 13 | bolt, charge, trigger, magazine, stock | mag | cart | 185 / 165 | 0.26 / 0.12 | drawn for the real firearm |
| HK G36C | 12970 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 186 / 172 | 0.25 / 0.11 | drawn for the real firearm |
| AK-104 | 3722 | 7 | bolt, trigger, magazine, stock | mag | cart | 236 / 163 | 0.36 / 0.16 | drawn for the real firearm |
| HK HK416 | 6742 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 198 / 177 | 0.27 / 0.10 | drawn for the real firearm |
| Daewoo K2 | 5426 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 205 / 174 | 0.32 / 0.14 | drawn for the real firearm |
| Daewoo K1A | 5514 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 170 / 165 | 0.29 / 0.09 | drawn for the real firearm |
| Type 88 | 3882 | 8 | bolt, trigger, magazine, stock | mag | cart | 213 / 180 | 0.29 / 0.11 | drawn for the real firearm |
| C8A3 | 6166 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 200 / 177 | 0.26 / 0.11 | drawn for the real firearm |
| C25 | 5686 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 191 / 174 | 0.30 / 0.14 | drawn for the real firearm |
| M231 | 5070 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 171 / 172 | 0.21 / 0.10 | drawn for the real firearm |
| HK M38A7 | 6638 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 205 / 170 | 0.25 / 0.09 | drawn for the real firearm |
| L85A2 | 4718 | 11 | bolt, charge, trigger, magazine | mag | cart | 200 / 173 | 0.26 / 0.14 | drawn for the real firearm |
| L22A2 | 3522 | 9 | bolt, charge, trigger, magazine | mag | cart | 170 / 171 | 0.27 / 0.12 | drawn for the real firearm |
| EF88 | 10388 | 13 | bolt, charge, trigger, magazine | mag | cart | 195 / 179 | 0.23 / 0.08 | drawn for the real firearm |
| AK-15 | 13118 | 12 | bolt, trigger, magazine, stock | mag | cart | 228 / 172 | 0.38 / 0.12 | drawn for the real firearm |
| AK-19 | 12946 | 12 | bolt, trigger, magazine, stock | mag | cart | 196 / 177 | 0.27 / 0.10 | drawn for the real firearm |
| VHS-D2 | 3628 | 8 | bolt, charge, trigger, magazine | mag | cart | 217 / 180 | 0.30 / 0.15 | drawn for the real firearm |
| Stoner 63A | 3896 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 204 / 176 | 0.32 / 0.16 | drawn for the real firearm |
| Hornbill KR6 | 4086 | 12 | trigger, magazine | mag | block | 205 / 177 | 0.23 / 0.10 | original design |
| Monsoon A3 | 4430 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 194 / 175 | 0.28 / 0.11 | original design |
| Ionfall C11 | 5162 | 10 | charge, trigger, magazine, stock | mag | none | 225 / 179 | 0.25 / 0.17 | own: heat, col, tf |
| Whisperline S4 | 4526 | 11 | bolt, charge, trigger, magazine | mag | cart | 178 / 160 | 0.20 / 0.09 | own: smart, col, tf |
| Sleeper 47 | 4150 | 7 | bolt, trigger, magazine, stock | mag | cart | 239 / 173 | 0.46 / 0.15 | original design |
| Twinrail H2 | 5210 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 193 / 163 | 0.26 / 0.10 | own: hyb, col, tf |
| Shuttle K2 | 4154 | 9 | bolt, trigger, magazine, stock | mag | cart | 201 / 165 | 0.26 / 0.10 | own: hyb, tf |
| Taphan B7 | 3314 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 189 / 161 | 0.32 / 0.17 | own: blade, tf |

## Battle rifles

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| SIG MCX-SPEAR | 5894 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 236 / 199 | 0.63 / 0.15 | drawn for the real firearm |
| Patriot XMR | 6630 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 241 / 188 | 0.50 / 0.13 | after a real design |
| ACR .450 | 6152 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 233 / 179 | 0.48 / 0.23 | drawn for the real firearm |
| CZ BREN 2 BR | 6630 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 251 / 189 | 0.46 / 0.12 | drawn for the real firearm |
| Beretta ARX200 | 6242 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 235 / 187 | 0.46 / 0.20 | drawn for the real firearm |
| HCAR | 7454 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 243 / 181 | 0.48 / 0.23 | drawn for the real firearm |
| HK HK91A2 | 4330 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 250 / 190 | 0.59 / 0.14 | drawn for the real firearm |
| M14 | 2912 | 7 | bolt, trigger, magazine | mag | cart | 243 / 184 | 0.64 / 0.14 | drawn for the real firearm |
| FN SCAR-H | 7838 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 236 / 198 | 0.54 / 0.14 | shares the model of its twin |
| FTAC Recon | 5354 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 232 / 186 | 0.64 / 0.15 | after a real design |
| Cronen Squall | 5758 | 9 | bolt, charge, trigger, magazine | mag | cart | 241 / 190 | 0.57 / 0.17 | after a real design |
| SA58 SPR | 5776 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 252 / 192 | 0.60 / 0.20 | drawn for the real firearm |
| Banyan BR8 | 7040 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 239 / 191 | 0.66 / 0.17 | original design |
| Lodestone G7 | 4478 | 11 | charge, trigger, magazine, stock | mag | slug | 251 / 182 | 0.66 / 0.16 | own: chg, col, tf |
| Estuary R4 | 4870 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 245 / 182 | 0.65 / 0.16 | own: hyb, tf |

## Submachine guns

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| PPSh-41 | 4290 | 5 | bolt, trigger, magazine | drum | cart | 179 / 148 | 0.16 / 0.14 | drawn for the real firearm |
| Wz. 55 Striga | 2134 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 175 / 146 | 0.27 / 0.13 | after a real design |
| CMMG Four Six | 5274 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 178 / 146 | 0.23 / 0.09 | drawn for the real firearm |
| Bizon (MWII) | 4382 | 6 | bolt, trigger, magazine, stock | helical | cart | 194 / 151 | 0.18 / 0.11 | drawn for the real firearm (= Bizon (BOCW), Bizon (MW19)) |
| Bizon (BOCW) | 4382 | 6 | bolt, trigger, magazine, stock | helical | cart | 195 / 150 | 0.18 / 0.10 | shares the model of its twin (= Bizon (MWII), Bizon (MW19)) |
| Bizon (MW19) | 4382 | 6 | bolt, trigger, magazine, stock | helical | cart | 185 / 140 | 0.16 / 0.09 | shares the model of its twin (= Bizon (MWII), Bizon (BOCW)) |
| Dravec 45 | 5370 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 159 / 144 | 0.23 / 0.12 | after a real design |
| Ryden 45K | 3990 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 165 / 137 | 0.24 / 0.10 | after a real design |
| REV-46 | 10430 | 13 | bolt, charge, trigger, magazine, stock | mag | cart | 162 / 145 | 0.26 / 0.12 | after a real design |
| Sturmwolf 45 | 4502 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 157 / 140 | 0.24 / 0.10 | after a real design |
| HK UMP45 | 11452 | 14 | bolt, charge, trigger, magazine, stock | mag | cart | 149 / 140 | 0.25 / 0.09 | drawn for the real firearm |
| Beretta PMX | 3906 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 157 / 143 | 0.19 / 0.13 | drawn for the real firearm |
| B&T APC45 | 3722 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 160 / 143 | 0.28 / 0.13 | drawn for the real firearm |
| Lachmann Shroud | 4902 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 159 / 150 | 0.26 / 0.10 | after a real design |
| Milano 821 | 3574 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 163 / 141 | 0.25 / 0.11 | after a real design |
| KSP 45 | 5050 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 160 / 148 | 0.20 / 0.10 | original design |
| LWRC SMG-45 | 4882 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 157 / 146 | 0.24 / 0.09 | drawn for the real firearm |
| Gremlin | 2744 | 8 | bolt, charge, trigger, magazine | mag | cart | 127 / 144 | 0.26 / 0.10 | after a real design |
| Kogot-7 | 3762 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 128 / 142 | 0.28 / 0.11 | after a real design |
| Kel-Tec P50 | 12460 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 134 / 143 | 0.22 / 0.09 | drawn for the real firearm |
| Vector (MWII) | 6816 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 124 / 152 | 0.11 / 0.11 | drawn for the real firearm (= Vector (MW19)) |
| Ingram MAC-10 | 5426 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 105 / 138 | 0.30 / 0.15 | drawn for the real firearm |
| OTs-9 | 3266 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 138 / 136 | 0.25 / 0.11 | drawn for the real firearm |
| LAPA SM Modelo 3 | 2580 | 8 | bolt, charge, trigger, magazine | mag | cart | 129 / 150 | 0.24 / 0.09 | drawn for the real firearm |
| Intratec TEC-9 | 4452 | 7 | bolt, charge, trigger, magazine | mag | cart | 136 / 143 | 0.25 / 0.11 | drawn for the real firearm |
| IMI Uzi (MW19) | 5222 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 141 / 153 | 0.21 / 0.13 | drawn for the real firearm (= IMI Uzi (MWIII)) |
| Vector (MW19) | 6816 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 125 / 147 | 0.11 / 0.10 | shares the model of its twin (= Vector (MWII)) |
| ISO Nightshade | 4998 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 156 / 152 | 0.23 / 0.10 | after a real design |
| MPC-25 | 4054 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 163 / 152 | 0.24 / 0.14 | after a real design |
| Razor 9mm | 5170 | 8 | bolt, charge, trigger, magazine | mag | cart | 157 / 148 | 0.24 / 0.12 | after a real design |
| RK-9 | 4582 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 166 / 137 | 0.26 / 0.09 | after a real design |
| HK MP5 (BO6) | 4508 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 164 / 141 | 0.19 / 0.09 | drawn for the real firearm |
| IWI Uzi Pro | 3618 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 158 / 141 | 0.28 / 0.13 | drawn for the real firearm |
| CMMG MkG | 5314 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 161 / 140 | 0.25 / 0.15 | drawn for the real firearm |
| IMI Uzi (MWIII) | 5222 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 166 / 148 | 0.21 / 0.13 | shares the model of its twin (= IMI Uzi (MW19)) |
| CZ EVO 3 (MWIII) | 11164 | 14 | bolt, charge, trigger, magazine, stock | mag | cart | 159 / 142 | 0.23 / 0.13 | drawn for the real firearm (= CZ EVO 3 (MW19), CZ EVO 3) |
| HK UMP9 | 10972 | 14 | bolt, charge, trigger, magazine, stock | mag | cart | 152 / 148 | 0.24 / 0.08 | drawn for the real firearm |
| Tavor 9mm | 4666 | 9 | bolt, charge, trigger, magazine | mag | cart | 151 / 137 | 0.20 / 0.12 | drawn for the real firearm |
| MX9 | 4818 | 7 | bolt, charge, trigger, magazine | mag | cart | 157 / 144 | 0.24 / 0.11 | after a real design |
| HK MP7 (MWII) | 4536 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 162 / 150 | 0.16 / 0.09 | drawn for the real firearm (= HK MP7 (MW19)) |
| HK MP5 (MWII) | 4792 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 158 / 137 | 0.17 / 0.08 | shares the model of its twin (= HK MP5A3) |
| AR-57 | 15018 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 166 / 149 | 0.23 / 0.13 | drawn for the real firearm |
| SIG Sauer MPX | 10002 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 156 / 150 | 0.20 / 0.09 | drawn for the real firearm |
| ISO 9mm | 9718 | 13 | bolt, charge, trigger, magazine, stock | mag | cart | 156 / 146 | 0.22 / 0.12 | after a real design |
| AKS-74U | 4478 | 7 | bolt, trigger, magazine, stock | mag | cart | 166 / 141 | 0.20 / 0.13 | shares the model of its twin |
| LC10 | 5718 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 155 / 139 | 0.20 / 0.08 | original design |
| HK MP5A3 | 4792 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 158 / 148 | 0.19 / 0.09 | drawn for the real firearm (= HK MP5 (MWII)) |
| CZ EVO 3 (MW19) | 11164 | 14 | bolt, charge, trigger, magazine, stock | mag | cart | 163 / 138 | 0.23 / 0.12 | shares the model of its twin (= CZ EVO 3 (MWIII), CZ EVO 3) |
| B&T APC9 | 9118 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 154 / 138 | 0.25 / 0.13 | drawn for the real firearm |
| X-58 Nyx | 9246 | 13 | bolt, charge, trigger, magazine, stock | mag | cart | 165 / 150 | 0.25 / 0.09 | original design |
| Carbon 57 | 10024 | 10 | bolt, trigger, magazine | mag | cart | 163 / 149 | 0.21 / 0.15 | after a real design |
| CZ EVO 3 | 11164 | 14 | bolt, charge, trigger, magazine, stock | mag | cart | 162 / 150 | 0.26 / 0.14 | shares the model of its twin (= CZ EVO 3 (MWIII), CZ EVO 3 (MW19)) |
| B&T MP9-N | 8624 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 160 / 138 | 0.28 / 0.15 | drawn for the real firearm |
| PP-19 Vityaz | 4282 | 6 | bolt, trigger, magazine, stock | mag | cart | 158 / 151 | 0.23 / 0.15 | drawn for the real firearm |
| FN P90 (MWII) | 10560 | 12 | bolt, charge, trigger, magazine | mag | cart | 167 / 147 | 0.17 / 0.10 | drawn for the real firearm (= FN P90 (MW19)) |
| Steyr AUG A3 | 4174 | 8 | bolt, charge, trigger, magazine | mag | cart | 164 / 153 | 0.25 / 0.13 | drawn for the real firearm |
| FN P90 (MW19) | 10560 | 12 | bolt, charge, trigger, magazine | mag | cart | 170 / 137 | 0.19 / 0.12 | shares the model of its twin (= FN P90 (MWII)) |
| HK MP7 (MW19) | 4536 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 162 / 150 | 0.17 / 0.10 | shares the model of its twin (= HK MP7 (MWII)) |
| HK MP5K | 4558 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 148 / 140 | 0.17 / 0.09 | drawn for the real firearm |
| Mini Uzi | 4242 | 6 | bolt, charge, trigger, magazine, stock | mag | cart | 128 / 150 | 0.26 / 0.11 | drawn for the real firearm |
| M3A1 | 3046 | 6 | bolt, trigger, magazine, cover, stock | mag | cart | 155 / 138 | 0.31 / 0.15 | drawn for the real firearm |
| MGV-176 | 2358 | 7 | bolt, charge, trigger, magazine, stock | drum | cart | 192 / 153 | 0.16 / 0.10 | drawn for the real firearm |
| OTs-126 | 4184 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 157 / 147 | 0.29 / 0.15 | drawn for the real firearm |
| SMX-9 | 4122 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 160 / 149 | 0.21 / 0.09 | drawn for the real firearm |
| RAMA 1130 | 3386 | 5 | bolt, charge, trigger, magazine, stock | drum | cart | 131 / 148 | 0.20 / 0.07 | drawn for the real firearm |
| FIVE-0 | 4646 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 169 / 141 | 0.22 / 0.09 | drawn for the real firearm |
| Arm Pistol | 2390 | 7 | bolt, charge, trigger, magazine | mag | cart | 157 / 153 | 0.27 / 0.17 | drawn for the real firearm |
| Coilgun | 4048 | 8 | trigger, magazine | mag | slug | 145 / 144 | 0.19 / 0.08 | drawn for the real firearm |
| Colt 633 | 4334 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 149 / 153 | 0.21 / 0.12 | drawn for the real firearm |
| PDC-45 | 5062 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 160 / 154 | 0.52 / 0.20 | drawn for the real firearm |
| Stormcell V | 4114 | 10 | charge, trigger, magazine, stock | mag | none | 154 / 142 | 0.10 / 0.11 | own: heat, col, tf |
| Tuktuk 9R | 5366 | 7 | bolt, trigger, magazine, stock | mag | cart | 121 / 145 | 0.24 / 0.15 | original design |
| Gecko PD5 | 3172 | 10 | charge, trigger, magazine, stock | mag | cart | 155 / 141 | 0.15 / 0.10 | original design |
| Mantis S2 | 4628 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 158 / 149 | 0.18 / 0.09 | own: smart, col, tf |
| Static M3 | 4910 | 10 | charge, trigger, magazine, stock | mag | none | 129 / 151 | 0.19 / 0.13 | own: zap, heat, col, tf |

## Machine guns

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| APOC-338 | 10950 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 378 / 234 | 0.25 / 0.15 | after a real design |
| MK.78 | 10850 | 12 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 385 / 246 | 0.22 / 0.10 | after a real design |
| Type 73 | 11032 | 13 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 405 / 237 | 0.24 / 0.10 | drawn for the real firearm |
| XM325 | 11892 | 12 | bolt, charge, trigger, magazine, cover | belt | cart | 365 / 236 | 0.25 / 0.12 | after a real design |
| Mammoth | 13096 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 382 / 227 | 0.27 / 0.12 | after a real design |
| PU-21 | 12954 | 12 | bolt, trigger, magazine, cover, stock | belt | cart | 368 / 250 | 0.21 / 0.10 | after a real design |
| GPMG-7 | 10308 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 390 / 231 | 0.25 / 0.10 | original design |
| Feng 82 | 11796 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 396 / 229 | 0.22 / 0.09 | after a real design |
| PKP Pecheneg | 13240 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 393 / 228 | 0.27 / 0.11 | drawn for the real firearm |
| TAQ Eradicator | 11058 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 402 / 251 | 0.24 / 0.12 | after a real design |
| TAQ Evolvere | 11206 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 377 / 234 | 0.25 / 0.11 | after a real design |
| IWI Negev NG7 | 12944 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 400 / 254 | 0.28 / 0.10 | drawn for the real firearm |
| RPD | 11594 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 397 / 252 | 0.31 / 0.16 | drawn for the real firearm |
| M60 | 14720 | 12 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 389 / 244 | 0.21 / 0.11 | drawn for the real firearm |
| CETME Ameli | 12840 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 375 / 234 | 0.23 / 0.10 | drawn for the real firearm |
| PKM | 12216 | 13 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 399 / 241 | 0.23 / 0.09 | drawn for the real firearm |
| Rheinmetall MG5 | 11000 | 12 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 384 / 229 | 0.21 / 0.12 | drawn for the real firearm |
| MG 34 | 16568 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 373 / 226 | 0.24 / 0.11 | drawn for the real firearm |
| FN Minimi / M249 | 14000 | 13 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 395 / 249 | 0.18 / 0.10 | drawn for the real firearm |
| FiNN LMG | 13760 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 398 / 243 | 0.21 / 0.09 | after a real design |
| RAAL MG | 11624 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 389 / 228 | 0.27 / 0.14 | after a real design |
| Sokol 545 | 6662 | 8 | bolt, trigger, magazine, stock | mag | cart | 284 / 244 | 0.27 / 0.10 | after a real design |
| XMG | 11778 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 283 / 253 | 0.23 / 0.11 | original design |
| QBZ-97 LSW | 6930 | 8 | bolt, charge, trigger, magazine | drum | cart | 276 / 254 | 0.23 / 0.09 | drawn for the real firearm |
| HK MG36 (MWIII) | 11278 | 10 | bolt, charge, trigger, magazine, stock | drum | cart | 269 / 239 | 0.21 / 0.11 | drawn for the real firearm (= HK MG36 (MW19)) |
| Kastov LSW | 7042 | 7 | bolt, trigger, magazine, stock | drum | cart | 278 / 246 | 0.24 / 0.14 | after a real design |
| Steyr AUG HBAR | 12306 | 13 | bolt, charge, trigger, magazine | mag | cart | 266 / 237 | 0.31 / 0.16 | drawn for the real firearm |
| FightLite MCR | 14146 | 12 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 290 / 233 | 0.27 / 0.11 | drawn for the real firearm |
| RPK | 4096 | 8 | bolt, trigger, magazine, stock | mag | cart | 213 / 230 | 0.27 / 0.12 | drawn for the real firearm |
| RAPP H | 9586 | 11 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 295 / 235 | 0.25 / 0.15 | after a real design |
| Stoner 63 | 11464 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 296 / 239 | 0.25 / 0.11 | drawn for the real firearm |
| L86A2 | 4226 | 9 | bolt, charge, trigger, magazine | mag | cart | 268 / 234 | 0.29 / 0.13 | drawn for the real firearm |
| HK MG36 (MW19) | 11278 | 10 | bolt, charge, trigger, magazine, stock | drum | cart | 270 / 250 | 0.26 / 0.09 | shares the model of its twin (= HK MG36 (MWIII)) |
| MG3 KWS | 13502 | 14 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 400 / 229 | 0.27 / 0.11 | drawn for the real firearm |
| M1918A2 BAR | 3868 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 240 / 235 | 0.39 / 0.11 | drawn for the real firearm |
| RPK-16 | 7542 | 8 | bolt, trigger, magazine, stock | drum | cart | 274 / 254 | 0.26 / 0.10 | drawn for the real firearm |
| RPK-12 | 6128 | 8 | bolt, trigger, magazine, stock | mag | cart | 272 / 236 | 0.22 / 0.11 | drawn for the real firearm |
| KORD-R | 4918 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 262 / 241 | 0.61 / 0.21 | drawn for the real firearm |
| HK MG4 | 10972 | 10 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 372 / 242 | 0.21 / 0.10 | drawn for the real firearm |
| KAC ChainSAW | 9444 | 8 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 385 / 238 | 0.29 / 0.10 | drawn for the real firearm |
| MG80 | 7758 | 12 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 400 / 242 | 0.20 / 0.11 | drawn for the real firearm |
| LSV M-04 | 5158 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 255 / 233 | 0.25 / 0.12 | drawn for the real firearm |
| M27 IAR | 7546 | 7 | bolt, charge, trigger, magazine, stock | mag | cart | 246 / 245 | 0.22 / 0.08 | drawn for the real firearm |
| M60E6 | 14456 | 12 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 388 / 250 | 0.24 / 0.11 | drawn for the real firearm |
| FN HAMR | 8546 | 9 | bolt, charge, trigger, magazine, stock | mag | cart | 251 / 238 | 0.31 / 0.10 | drawn for the real firearm |
| RPK-74 | 4280 | 8 | bolt, trigger, magazine, stock | mag | cart | 268 / 244 | 0.26 / 0.14 | drawn for the real firearm |
| FALO 50.41 | 6346 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 263 / 252 | 0.26 / 0.15 | drawn for the real firearm |
| MG 42 | 10782 | 12 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 405 / 234 | 0.22 / 0.09 | drawn for the real firearm |
| M249 STANAG | 7952 | 9 | bolt, charge, trigger, magazine, cover, stock | mag | cart | 351 / 243 | 0.20 / 0.09 | drawn for the real firearm |
| MCR STANAG | 7266 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 254 / 240 | 0.24 / 0.10 | drawn for the real firearm |
| Buffalo 80 | 11910 | 9 | bolt, charge, trigger, magazine, cover, stock | belt | cart | 385 / 242 | 0.23 / 0.13 | original design |
| Sunder L20 | 5994 | 10 | charge, trigger, magazine, stock | mag | none | 275 / 243 | 0.13 / 0.13 | own: heat, col, tf |
| Mekong H9 | 3466 | 10 | charge, trigger, magazine, stock | mag | block | 269 / 229 | 0.23 / 0.09 | original design |

## Marksman rifles

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| Mosin–Nagant | 3358 | 8 | bolt, trigger | internal | cart | 279 / 189 | 0.98 / 0.24 | drawn for the real firearm |
| Oris 8.6 | 6038 | 11 | bolt, trigger, magazine, stock | mag | cart | 267 / 193 | 0.87 / 0.31 | after a real design |
| Dragunov | 4238 | 9 | bolt, trigger, magazine, stock | mag | cart | 263 / 195 | 1.13 / 0.22 | drawn for the real firearm |
| Marlin Model 336 | 1766 | 4 | bolt, trigger, lever | tube | cart | 259 / 190 | 0.95 / 0.32 | drawn for the real firearm |
| Mauser Kar98k | 2146 | 7 | bolt, trigger | internal | cart | 241 / 195 | 1.54 / 0.35 | drawn for the real firearm |
| Remington 700 | 2830 | 9 | bolt, trigger | internal | cart | 255 / 197 | 0.88 / 0.32 | drawn for the real firearm |
| MAR-9 | 12054 | 15 | bolt, charge, trigger, magazine, stock | mag | cart | 274 / 205 | 0.97 / 0.28 | after a real design |
| Warden 308 | 5236 | 10 | bolt, trigger, magazine, stock | mag | cart | 255 / 211 | 1.19 / 0.33 | after a real design |
| KRS-7.62 | 4316 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 281 / 198 | 0.80 / 0.18 | after a real design |
| Swordfish A1 | 3028 | 11 | bolt, charge, trigger, magazine | mag | cart | 293 / 198 | 0.77 / 0.21 | after a real design |
| SWAT 5.56 | 11658 | 12 | bolt, trigger, magazine, stock | mag | cart | 291 / 195 | 1.01 / 0.29 | after a real design |
| KAC SR-25 (BO6) | 7260 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 282 / 209 | 0.78 / 0.28 | drawn for the real firearm (= KAC SR-25 (MWII)) |
| ACR DMR | 6504 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 261 / 211 | 0.92 / 0.24 | drawn for the real firearm |
| DM56 | 9664 | 14 | bolt, charge, trigger, magazine, stock | mag | cart | 280 / 190 | 0.88 / 0.21 | after a real design |
| CZ BREN 2 DMR | 6912 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 263 / 205 | 1.01 / 0.30 | drawn for the real firearm |
| Torque 35 | 5520 | 12 | trigger, stock | single | cart | 240 / 192 | 1.07 / 0.32 | original design |
| SIG Sauer 716 | 5722 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 286 / 211 | 0.98 / 0.21 | drawn for the real firearm |
| SA-B 50 | 3514 | 11 | bolt, trigger | internal | cart | 272 / 206 | 1.06 / 0.28 | after a real design |
| TAQ-M | 7584 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 286 / 189 | 0.96 / 0.24 | after a real design |
| KAC SR-25 (MWII) | 7260 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 276 / 202 | 0.84 / 0.18 | shares the model of its twin (= KAC SR-25 (BO6)) |
| Mk 14 EBR | 6002 | 10 | bolt, trigger, magazine, stock | mag | cart | 287 / 206 | 1.00 / 0.19 | drawn for the real firearm |
| MK2 Carbine | 3348 | 7 | bolt, trigger, lever | tube | cart | 256 / 200 | 0.94 / 0.24 | after a real design |
| SKS | 2176 | 5 | bolt, trigger | internal | cart | 251 / 200 | 0.76 / 0.26 | drawn for the real firearm |
| M34 Novaline | 6758 | 11 | bolt, trigger, magazine, stock | mag | cart | 285 / 201 | 0.84 / 0.27 | after a real design |
| M8A1 | 10770 | 14 | bolt, charge, trigger, magazine, stock | mag | cart | 300 / 202 | 0.91 / 0.25 | after a real design |
| AEK-971 | 4706 | 7 | bolt, trigger, magazine, stock | mag | cart | 295 / 209 | 0.86 / 0.22 | drawn for the real firearm |
| Type 63 | 2728 | 5 | bolt, trigger, magazine | mag | cart | 260 / 190 | 0.77 / 0.20 | drawn for the real firearm |
| M16A1 | 4032 | 8 | bolt, charge, trigger, magazine, stock | mag | cart | 276 / 202 | 0.70 / 0.19 | drawn for the real firearm |
| Steyr AUG A1 | 9686 | 14 | bolt, charge, trigger, magazine | mag | cart | 288 / 202 | 0.79 / 0.19 | drawn for the real firearm |
| M14 | 2912 | 7 | bolt, trigger, magazine | mag | cart | 265 / 199 | 1.02 / 0.17 | shares the model of its twin |
| HK G11 | 3684 | 12 | bolt, charge, trigger, magazine | mag | block | 276 / 201 | 0.80 / 0.26 | drawn for the real firearm |
| Crossbow | 4286 | 11 | trigger, stock | single | slug | 227 / 198 | 1.22 / 0.20 | drawn for the real firearm |
| MK12 SPR | 6372 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 289 / 194 | 0.99 / 0.26 | drawn for the real firearm |
| FN Mk 20 SSR | 8254 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 282 / 189 | 1.03 / 0.20 | drawn for the real firearm |
| Q Mini Fix | 4570 | 10 | bolt, trigger, magazine, stock | mag | cart | 249 / 193 | 1.01 / 0.31 | drawn for the real firearm |
| QBU-88 | 5044 | 10 | bolt, charge, trigger, magazine | mag | cart | 260 / 202 | 0.88 / 0.21 | drawn for the real firearm |
| SVU | 4316 | 10 | bolt, charge, trigger, magazine | mag | cart | 252 / 190 | 1.12 / 0.24 | drawn for the real firearm |
| Ruger 10-22 | 1982 | 8 | bolt, trigger, magazine | mag | cart | 258 / 202 | 0.79 / 0.25 | drawn for the real firearm |
| M110A1 CSASS | 8250 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 289 / 193 | 1.00 / 0.20 | drawn for the real firearm |
| Walther WA2000 | 5932 | 10 | bolt, charge, trigger, magazine | mag | cart | 271 / 189 | 1.17 / 0.22 | drawn for the real firearm |
| FT300 | 3654 | 9 | bolt, trigger, stock | single | slug | 223 / 194 | 0.73 / 0.27 | drawn for the real firearm |
| M28 GDMR | 7710 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 268 / 206 | 0.89 / 0.19 | drawn for the real firearm |
| PL8 | 5984 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 273 / 196 | 0.86 / 0.19 | drawn for the real firearm |
| VSS Vintorez | 3974 | 10 | bolt, trigger, magazine, stock | mag | cart | 245 / 202 | 0.60 / 0.20 | drawn for the real firearm |
| M21 | 4228 | 9 | bolt, trigger, magazine | mag | cart | 289 / 190 | 1.15 / 0.21 | drawn for the real firearm |
| Obrez | 2026 | 6 | bolt, trigger | internal | cart | 237 / 212 | 1.09 / 0.24 | drawn for the real firearm |
| Mosin AA9130 | 3846 | 9 | bolt, trigger, magazine | mag | cart | 265 / 212 | 1.06 / 0.20 | drawn for the real firearm |
| SKS-M | 2756 | 5 | bolt, trigger, magazine | mag | cart | 296 / 193 | 0.92 / 0.28 | drawn for the real firearm |
| Needlework S7 | 5660 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 272 / 194 | 0.75 / 0.21 | own: smart, col, tf |
| Heron DM4 | 3714 | 11 | bolt, charge, trigger, magazine | mag | cart | 268 / 208 | 0.86 / 0.17 | original design |
| Fathom G3 | 5196 | 11 | charge, trigger, magazine, stock | mag | slug | 281 / 199 | 0.73 / 0.12 | own: chg, col, tf |

## Sniper rifles

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| Signal .50 | 5334 | 11 | bolt, charge, trigger, magazine | mag | cart | 487 / 237 | 2.59 / 0.58 | after a real design |
| XR-3 Ion | 5308 | 14 | bolt, trigger, magazine, stock | mag | slug | 517 / 226 | 2.72 / 0.50 | original design |
| CheyTac M200 | 7468 | 10 | bolt, trigger, magazine, stock | mag | cart | 507 / 223 | 2.86 / 0.67 | drawn for the real firearm |
| GM6 Lynx | 4470 | 9 | bolt, charge, trigger, magazine | mag | cart | 490 / 220 | 2.86 / 0.67 | drawn for the real firearm |
| Barrett M82 | 10486 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 618 / 233 | 2.77 / 0.53 | drawn for the real firearm |
| ZRG 20mm | 7058 | 11 | bolt, trigger, magazine, stock | mag | cart | 479 / 235 | 2.60 / 0.45 | after a real design |
| HDR | 9400 | 11 | bolt, trigger, magazine, stock | mag | cart | 536 / 240 | 3.01 / 0.53 | after a real design |
| Barrett XM109 | 10486 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 493 / 225 | 2.89 / 0.45 | drawn for the real firearm |
| KG-7 Vulcan | 4938 | 10 | bolt, trigger, magazine, stock | mag | cart | 370 / 228 | 3.00 / 0.49 | after a real design |
| VS Recon | 5734 | 11 | bolt, trigger, magazine, stock | mag | cart | 393 / 238 | 2.48 / 0.50 | original design |
| Hawker HX | 6266 | 12 | bolt, trigger, magazine, stock | mag | cart | 402 / 227 | 2.82 / 0.43 | after a real design |
| Strider 300 | 6952 | 11 | bolt, trigger, magazine, stock | mag | cart | 415 / 220 | 3.00 / 0.46 | original design |
| LW3A1 Frostline | 4652 | 10 | bolt, trigger, magazine, stock | mag | cart | 386 / 234 | 2.51 / 0.68 | after a real design |
| Longbow | 6556 | 10 | bolt, trigger, magazine, stock | mag | cart | 420 / 241 | 2.79 / 0.55 | after a real design |
| AI AX50 (MWIII) | 6728 | 12 | bolt, trigger, magazine, stock | mag | cart | 377 / 221 | 2.74 / 0.45 | drawn for the real firearm (= AI AX50 (MWII), AI AX50 (MW19)) |
| MORS | 5480 | 14 | bolt, trigger, magazine, stock | mag | slug | 373 / 218 | 2.88 / 0.42 | original design |
| Barrett MRAD | 6076 | 12 | bolt, trigger, magazine, stock | mag | cart | 405 / 223 | 3.08 / 0.44 | drawn for the real firearm |
| AI AX50 (MWII) | 6728 | 12 | bolt, trigger, magazine, stock | mag | cart | 373 / 231 | 2.52 / 0.60 | shares the model of its twin (= AI AX50 (MWIII), AI AX50 (MW19)) |
| FJX Imperium | 7856 | 11 | bolt, trigger, magazine, stock | mag | cart | 387 / 232 | 2.47 / 0.57 | after a real design |
| Carrack .300 | 4338 | 11 | bolt, charge, trigger, magazine | mag | cart | 392 / 227 | 2.67 / 0.72 | after a real design |
| Remington 700 | 2888 | 9 | bolt, trigger | internal | cart | 381 / 219 | 2.64 / 0.72 | drawn for the real firearm |
| LW3 - Tundra | 4892 | 10 | bolt, trigger, magazine, stock | mag | cart | 389 / 238 | 2.73 / 0.72 | after a real design |
| Karabiner 31 | 2010 | 8 | bolt, trigger | internal | cart | 413 / 224 | 3.06 / 0.69 | drawn for the real firearm |
| AI AX50 (MW19) | 6728 | 12 | bolt, trigger, magazine, stock | mag | cart | 384 / 233 | 2.70 / 0.65 | shares the model of its twin (= AI AX50 (MWIII), AI AX50 (MWII)) |
| Shadow SK | 5408 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 412 / 240 | 2.44 / 0.72 | original design |
| LR 7.62 | 5374 | 12 | bolt, trigger, magazine, stock | mag | cart | 385 / 217 | 2.67 / 0.44 | after a real design |
| Dragunov (BO6) | 4322 | 9 | bolt, trigger, magazine, stock | mag | cart | 407 / 220 | 3.20 / 0.66 | shares the model of its twin (= Dragunov (MW19)) |
| Zastava M93 | 6124 | 11 | bolt, trigger, magazine, stock | mag | cart | 379 / 223 | 2.51 / 0.44 | drawn for the real firearm |
| LA-B 330 | 6800 | 10 | bolt, trigger, magazine, stock | mag | cart | 396 / 230 | 3.05 / 0.66 | after a real design |
| Victus XMR | 7740 | 11 | bolt, trigger, magazine, stock | mag | cart | 397 / 217 | 3.01 / 0.64 | after a real design |
| Dragunov (MW19) | 4322 | 9 | bolt, trigger, magazine, stock | mag | cart | 422 / 225 | 2.88 / 0.60 | drawn for the real firearm (= Dragunov (BO6)) |
| Mjolnir ASR | 6992 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 391 / 234 | 2.85 / 0.54 | drawn for the real firearm |
| JG-90 | 4496 | 10 | bolt, trigger, magazine, stock | mag | cart | 396 / 224 | 2.72 / 0.69 | drawn for the real firearm |
| AI AWM | 4684 | 10 | bolt, trigger, magazine, stock | mag | cart | 403 / 232 | 2.94 / 0.36 | drawn for the real firearm |
| Serbu BFG-50 | 5326 | 10 | bolt, trigger, stock | single | cart | 475 / 227 | 3.59 / 0.53 | drawn for the real firearm |
| Sako TRG-42 | 5232 | 10 | bolt, trigger, magazine, stock | mag | cart | 378 / 234 | 3.22 / 0.63 | drawn for the real firearm |
| PGM Hecate II | 4886 | 10 | bolt, trigger, magazine, stock | mag | cart | 522 / 230 | 2.63 / 0.45 | drawn for the real firearm |
| FN Ballista | 8352 | 12 | bolt, trigger, magazine, stock | mag | cart | 392 / 228 | 3.11 / 0.45 | drawn for the real firearm |
| DSR-50 | 4690 | 10 | bolt, trigger, magazine | mag | cart | 490 / 217 | 3.42 / 0.45 | drawn for the real firearm |
| VKS Vykhlop | 4270 | 10 | bolt, trigger, magazine | mag | cart | 377 / 227 | 3.03 / 0.49 | drawn for the real firearm |
| AI AWS | 4544 | 10 | bolt, trigger, magazine, stock | mag | cart | 380 / 226 | 2.39 / 0.59 | drawn for the real firearm |
| SFG 50 | 4074 | 9 | bolt, trigger, stock | single | cart | 437 / 229 | 3.37 / 0.72 | drawn for the real firearm |
| R700 Chassis | 5696 | 12 | bolt, trigger, magazine, stock | mag | cart | 433 / 223 | 2.45 / 0.48 | drawn for the real firearm |
| Longwave X9 | 5738 | 11 | charge, trigger, magazine, stock | mag | slug | 406 / 223 | 1.65 / 0.25 | own: chg, col, tf |
| Kestrel LR1 | 5386 | 12 | bolt, trigger, magazine, stock | mag | cart | 413 / 233 | 2.61 / 0.43 | original design |
| Signalman 12 | 7814 | 12 | bolt, trigger, magazine, stock | mag | cart | 497 / 228 | 3.62 / 0.41 | original design |
| Relay L5 | 5376 | 12 | bolt, charge, trigger, magazine, stock | mag | cart | 385 / 222 | 2.31 / 0.47 | own: hyb, tf |

## Shotguns

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| Warlord | 5666 | 11 | trigger, pump, cover | twin | cart | 238 / 151 | 1.85 / 0.43 | after a real design |
| Akita | 5280 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 241 / 151 | 2.31 / 0.40 | original design |
| Rezi 12 | 3402 | 8 | bolt, charge, trigger, pump, stock | tube | cart | 235 / 153 | 2.15 / 0.54 | after a real design |
| M10 Breacher | 5562 | 12 | bolt, trigger, pump, stock | tube | cart | 222 / 167 | 2.42 / 0.45 | after a real design |
| USAS-12 | 5216 | 8 | bolt, charge, trigger, magazine, stock | drum | cart | 247 / 161 | 1.89 / 0.61 | drawn for the real firearm |
| Riveter | 9414 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 239 / 162 | 2.05 / 0.40 | after a real design |
| Expedite 12 | 3600 | 8 | bolt, charge, trigger, pump, stock | tube | cart | 223 / 165 | 2.35 / 0.53 | after a real design |
| Mossberg 590M | 3630 | 10 | bolt, trigger, magazine, pump, stock | mag | cart | 243 / 162 | 1.96 / 0.63 | drawn for the real firearm |
| MX Guardian | 3504 | 7 | bolt, charge, trigger, magazine | mag | cart | 243 / 164 | 2.58 / 0.64 | after a real design |
| SPAS-12 (BOCW) | 5446 | 8 | bolt, trigger, pump, stock | tube | cart | 230 / 157 | 2.14 / 0.61 | drawn for the real firearm (= SPAS-12 (MWIII)) |
| Striker-12 | 5270 | 6 | bolt, trigger, stock | cyl | cart | 246 / 161 | 1.90 / 0.42 | drawn for the real firearm |
| DP-12 | 2504 | 8 | bolt, trigger, pump | twin | cart | 239 / 167 | 2.16 / 0.57 | drawn for the real firearm |
| Fostech Origin-12 | 10514 | 12 | bolt, charge, trigger, magazine, stock | drum | cart | 260 / 150 | 1.93 / 0.45 | drawn for the real firearm |
| AA-12 | 5020 | 8 | bolt, charge, trigger, magazine | drum | cart | 256 / 153 | 0.94 / 0.46 | drawn for the real firearm |
| Echo 12 | 4150 | 8 | bolt, trigger, magazine, pump | mag | cart | 199 / 162 | 2.50 / 0.44 | after a real design |
| Citori 725 (MWII) | 1738 | 7 | bolt, trigger | break | cart | 192 / 156 | 2.68 / 0.44 | drawn for the real firearm (= Citori 725 (MW19)) |
| .410 Ironhide | 2074 | 5 | bolt, trigger, lever | tube | cart | 200 / 161 | 2.30 / 0.52 | after a real design |
| Citori 725 (MW19) | 1738 | 7 | bolt, trigger | break | cart | 184 / 166 | 2.41 / 0.70 | shares the model of its twin (= Citori 725 (MWII)) |
| SG-12 | 5406 | 10 | bolt, trigger, magazine | drum | cart | 230 / 166 | 2.49 / 0.57 | after a real design |
| Mossberg 500 | 2420 | 8 | bolt, trigger, pump, stock | tube | cart | 210 / 152 | 2.34 / 0.51 | drawn for the real firearm |
| Remington 870 | 2672 | 8 | bolt, trigger, pump, stock | tube | cart | 233 / 154 | 2.29 / 0.69 | drawn for the real firearm |
| Saiga-12 | 3426 | 7 | bolt, trigger, magazine, stock | mag | cart | 219 / 157 | 2.00 / 0.59 | drawn for the real firearm |
| SPAS-12 (MWIII) | 5446 | 8 | bolt, trigger, pump, stock | tube | cart | 258 / 169 | 2.02 / 0.48 | shares the model of its twin (= SPAS-12 (BOCW)) |
| Mossberg 590 | 2936 | 10 | bolt, trigger, pump, stock | tube | cart | 230 / 166 | 2.05 / 0.45 | drawn for the real firearm |
| Vepr-12 | 4794 | 7 | bolt, trigger, magazine, stock | mag | cart | 221 / 164 | 2.02 / 0.63 | drawn for the real firearm |
| Ithaca 37 | 2420 | 8 | bolt, trigger, pump, stock | tube | cart | 216 / 157 | 2.45 / 0.61 | drawn for the real firearm |
| Remington 870 MCS | 3130 | 9 | bolt, trigger, pump, stock | tube | cart | 231 / 167 | 2.74 / 0.56 | drawn for the real firearm |
| VLK Rogue | 4186 | 10 | bolt, trigger, pump, stock | tube | cart | 230 / 168 | 2.08 / 0.60 | after a real design |
| SSG-410 | 2022 | 5 | bolt, trigger, lever | tube | cart | 216 / 163 | 2.34 / 0.39 | drawn for the real firearm |
| Kel-Tec KSG | 3670 | 8 | bolt, trigger, pump | tube | cart | 232 / 158 | 2.09 / 0.50 | drawn for the real firearm |
| KS-23M | 3386 | 8 | bolt, trigger, pump, stock | tube | cart | 216 / 161 | 4.21 / 0.35 | drawn for the real firearm |
| Stevens DB | 1514 | 7 | bolt, trigger | break | cart | 198 / 163 | 3.02 / 0.56 | drawn for the real firearm |
| Beretta DT11 | 1850 | 9 | bolt, trigger | break | cart | 189 / 160 | 2.87 / 0.69 | drawn for the real firearm |
| SCX-12 | 6686 | 10 | bolt, charge, trigger, magazine, stock | mag | cart | 246 / 165 | 1.98 / 0.43 | drawn for the real firearm |
| Serbu Super-Shorty | 2286 | 7 | bolt, trigger, pump, stock | tube | cart | 196 / 161 | 3.06 / 0.62 | drawn for the real firearm |
| Ithaca Stakeout | 2258 | 7 | bolt, trigger, pump, stock | tube | cart | 207 / 157 | 2.28 / 0.54 | drawn for the real firearm |
| Remington 870 DM | 2860 | 8 | bolt, trigger, magazine, pump, stock | mag | cart | 227 / 160 | 2.70 / 0.66 | drawn for the real firearm |
| Akita Akimbo | 10904 | 10 | bolt, trigger, magazine | mag | cart | 245 / 169 | 1.88 / 0.57 | own: heat, endless, tf |
| Coupler 12 | 5140 | 8 | bolt, trigger, pump, stock | tube | cart | 234 / 156 | 2.68 / 0.36 | original design |
| Arcspread E6 | 3998 | 10 | charge, trigger, magazine, stock | mag | none | 250 / 164 | 1.16 / 0.50 | own: heat, col |
| Flock S3 | 7262 | 11 | bolt, charge, trigger, magazine, stock | mag | cart | 260 / 157 | 1.49 / 0.36 | own: smart, col |

## Handguns

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| Sang 9mm | 3928 | 8 | slide, trigger, magazine | mag | cart | 136 / 124 | 0.64 / 0.27 | after a real design |
| Velox 5.7 | 2402 | 5 | slide, trigger, magazine | mag | cart | 133 / 121 | 0.67 / 0.30 | after a real design |
| IWI Uzi Pro | 3180 | 6 | slide, trigger, magazine | mag | cart | 131 / 119 | 0.77 / 0.43 | drawn for the real firearm |
| Glock 18 | 2612 | 5 | slide, trigger, magazine | mag | cart | 132 / 129 | 0.84 / 0.44 | drawn for the real firearm |
| Beretta 93R (BOCW) | 3504 | 5 | slide, trigger, magazine | mag | cart | 134 / 127 | 0.61 / 0.31 | drawn for the real firearm (= Beretta 93R (MW19)) |
| Škorpion vz. 61 | 5050 | 9 | slide, trigger, magazine | mag | cart | 134 / 129 | 0.72 / 0.39 | drawn for the real firearm |
| Beretta 93R (MW19) | 3504 | 5 | slide, trigger, magazine | mag | cart | 137 / 132 | 0.47 / 0.34 | shares the model of its twin (= Beretta 93R (BOCW)) |
| Makarov PM (MW19) | 2168 | 7 | slide, trigger, magazine | mag | cart | 118 / 119 | 0.71 / 0.39 | drawn for the real firearm (= Makarov PM (BO6)) |
| Astaroth .57 | 2726 | 5 | trigger, magazine, cylinder | cyl | cart | 159 / 122 | 0.83 / 0.21 | after a real design |
| Mojave .357 | 2194 | 7 | trigger, magazine, cylinder | cyl | cart | 160 / 132 | 0.69 / 0.25 | after a real design |
| Jäger 45 | 3298 | 7 | slide, trigger, magazine | mag | cart | 159 / 124 | 0.74 / 0.29 | after a real design |
| S&W Model 500 | 2130 | 7 | trigger, magazine, cylinder | cyl | cart | 157 / 126 | 1.69 / 0.22 | drawn for the real firearm |
| Deagle (MWII) | 3520 | 8 | slide, trigger, magazine | mag | cart | 192 / 127 | 1.41 / 0.19 | drawn for the real firearm |
| Python (BOCW) | 2302 | 6 | trigger, magazine, cylinder | cyl | cart | 156 / 123 | 1.24 / 0.43 | drawn for the real firearm (= Python (MW19)) |
| Python (MW19) | 2302 | 6 | trigger, magazine, cylinder | cyl | cart | 160 / 129 | 1.10 / 0.35 | shares the model of its twin (= Python (BOCW)) |
| Deagle (MW19) | 2764 | 7 | slide, trigger, magazine | mag | cart | 209 / 129 | 2.11 / 0.22 | shares the model of its twin |
| Krait P68 | 3018 | 7 | slide, trigger, magazine | mag | cart | 143 / 118 | 0.80 / 0.19 | after a real design |
| PM-40 Anvil | 2686 | 6 | slide, trigger, magazine | mag | cart | 136 / 127 | 0.61 / 0.23 | after a real design |
| CODA 9 | 2374 | 7 | slide, trigger, magazine | mag | cart | 152 / 130 | 0.59 / 0.23 | original design |
| Makarov PM (BO6) | 2168 | 7 | slide, trigger, magazine | mag | cart | 135 / 127 | 0.66 / 0.24 | shares the model of its twin (= Makarov PM (MW19)) |
| GS45 | 2750 | 7 | slide, trigger, magazine | mag | cart | 133 / 129 | 0.81 / 0.18 | after a real design |
| Glock 21 (MWIII) | 2248 | 5 | slide, trigger, magazine | mag | cart | 144 / 119 | 0.79 / 0.23 | drawn for the real firearm (= Glock 21 (MW19)) |
| RSh-12 | 2054 | 5 | trigger, magazine, cylinder | cyl | cart | 136 / 129 | 1.25 / 0.27 | drawn for the real firearm |
| SIG Sauer P220 | 2202 | 5 | slide, trigger, magazine | mag | cart | 128 / 121 | 0.77 / 0.18 | drawn for the real firearm |
| Glock 17 | 2248 | 5 | slide, trigger, magazine | mag | cart | 147 / 127 | 0.55 / 0.19 | drawn for the real firearm |
| FTAC Siege | 4008 | 6 | slide, trigger, magazine | mag | cart | 146 / 130 | 0.70 / 0.21 | after a real design |
| TP-82 | 1126 | 4 | trigger | break | cart | 133 / 118 | 1.44 / 0.43 | drawn for the real firearm |
| Glock 21 (MW19) | 2248 | 5 | slide, trigger, magazine | mag | cart | 134 / 120 | 0.79 / 0.19 | shares the model of its twin (= Glock 21 (MWIII)) |
| Colt M1911A1 | 2904 | 7 | slide, trigger, magazine | mag | cart | 137 / 123 | 0.92 / 0.19 | drawn for the real firearm |
| SIG Sauer P320 | 2946 | 7 | slide, trigger, magazine | mag | cart | 141 / 125 | 0.72 / 0.18 | drawn for the real firearm |
| FN Five-seveN | 2806 | 6 | slide, trigger, magazine | mag | cart | 148 / 123 | 0.45 / 0.20 | drawn for the real firearm |
| USFA ZiP 22 | 1746 | 6 | slide, trigger, magazine | mag | cart | 129 / 129 | 0.55 / 0.16 | drawn for the real firearm |
| AMT Automag III | 1898 | 5 | slide, trigger, magazine | mag | cart | 175 / 126 | 0.86 / 0.30 | drawn for the real firearm |
| LAR Grizzly | 3024 | 8 | slide, trigger, magazine | mag | cart | 168 / 127 | 0.80 / 0.26 | drawn for the real firearm |
| GSh-18 | 2198 | 6 | slide, trigger, magazine | mag | cart | 139 / 132 | 0.64 / 0.22 | drawn for the real firearm |
| MBA Gyrojet | 1546 | 4 | slide, trigger, magazine | mag | cart | 142 / 119 | 1.26 / 0.33 | drawn for the real firearm |
| AF2011-A1 | 5652 | 7 | slide, trigger, magazine | mag | cart | 164 / 130 | 1.08 / 0.25 | drawn for the real firearm |
| MP-412 REX | 2290 | 6 | trigger, magazine, cylinder | cyl | cart | 164 / 132 | 0.79 / 0.28 | drawn for the real firearm |
| Mateba 6 Unica | 2126 | 5 | trigger, magazine, cylinder | cyl | cart | 158 / 118 | 0.88 / 0.24 | drawn for the real firearm |
| 1858 New Army | 2494 | 4 | trigger, magazine, cylinder | cyl | cart | 156 / 119 | 1.29 / 0.33 | drawn for the real firearm |
| Redhawk 44 | 2242 | 7 | trigger, magazine, cylinder | cyl | cart | 170 / 120 | 1.70 / 0.36 | drawn for the real firearm |
| Taurus Judge | 2158 | 7 | trigger, magazine, cylinder | cyl | cart | 144 / 126 | 1.66 / 0.32 | drawn for the real firearm |
| Thunder 50 | 1182 | 4 | trigger | break | cart | 167 / 122 | 2.14 / 0.48 | drawn for the real firearm |
| SASS 308 | 1680 | 6 | trigger | break | cart | 180 / 127 | 1.02 / 0.25 | drawn for the real firearm |
| MTs-569 | 3246 | 5 | trigger, magazine, cylinder | cyl | cart | 170 / 126 | 1.13 / 0.25 | drawn for the real firearm |
| Sparrow P9 | 2310 | 7 | slide, trigger, magazine | mag | cart | 146 / 127 | 0.47 / 0.22 | original design |
| Lantern E2 | 2634 | 8 | slide, trigger, magazine | mag | none | 174 / 126 | 0.66 / 0.33 | own: heat, col, tf |
| Stubb 50 | 3086 | 6 | trigger, magazine, cylinder | cyl | cart | 151 / 120 | 3.01 / 0.37 | original design |

## Launchers

| Weapon | Triangles | Materials | Moving parts | Feed | Casing | Aim | Kick | Model |
|---|---|---|---|---|---|---|---|---|
| RPG-7 family | 3902 | 10 | trigger, rocket | single | none | 315 / 245 | 2.85 / 0.49 | drawn for the real firearm |
| CIGMA 2B | 2538 | 7 | trigger | single | none | 317 / 255 | 2.24 / 0.40 | after a real design |
| Cigma 2 | 1678 | 9 | trigger | single | none | 331 / 262 | 2.75 / 0.55 | after a real design |
| RPG-7 | 3758 | 10 | trigger, rocket | single | none | 352 / 237 | 2.52 / 0.52 | drawn for the real firearm |
| A.R.C. M1 | 2266 | 11 | trigger | cell | cart | 278 / 245 | 2.08 / 0.60 | original design |
| Milkor MGL | 2714 | 7 | trigger, magazine | cyl | cart | 289 / 262 | 2.68 / 0.51 | drawn for the real firearm |
| AAROW 109 | 1846 | 10 | trigger | single | cart | 385 / 254 | 2.31 / 0.42 | original design |
| Stormender | 4084 | 8 | trigger | single | cart | 390 / 263 | 2.31 / 0.56 | original design |
| PILA | 2818 | 7 | trigger | single | none | 400 / 261 | 2.48 / 0.51 | after a real design |
| Strela-P | 1662 | 8 | trigger | single | none | 379 / 248 | 2.59 / 0.41 | after a real design |
| FGM-148 Javelin | 2760 | 11 | trigger | single | none | 436 / 243 | 3.62 / 0.64 | drawn for the real firearm |
| M79 | 1370 | 6 | bolt, trigger | break | cart | 259 / 240 | 2.17 / 0.43 | drawn for the real firearm |
| Tidewall W1 | 3462 | 10 | charge, trigger, magazine | mag | none | 300 / 259 | 1.76 / 0.41 | original design |
| Switchyard G3 | 4364 | 8 | charge, trigger, magazine | mag | cart | 260 / 265 | 2.31 / 0.46 | original design |
| Swarm M6 | 6022 | 10 | trigger, magazine | mag | cart | 364 / 262 | 1.66 / 0.33 | original design |
| Undertow G1 | 4086 | 9 | charge, trigger, magazine | mag | none | 246 / 260 | 1.76 / 0.38 | original design |

## Melee

| Weapon | Triangles | Materials | Model |
|---|---|---|---|
| Executioner's Duet | 1048 | 5 | after a real design |
| Prizefighters | 1504 | 2 | drawn for the real firearm |
| Tonfa | 2384 | 2 | drawn for the real firearm |
| Dual Kamas | 2688 | 5 | drawn for the real firearm |
| Sai | 3748 | 2 | drawn for the real firearm |
| Kali Sticks | 2304 | 3 | drawn for the real firearm |
| Dual Kodachis | 2680 | 5 | drawn for the real firearm |
| Axe | 464 | 4 | drawn for the real firearm |
| Mace | 1836 | 3 | drawn for the real firearm |
| Bo Staff | 1800 | 3 | drawn for the real firearm |
| Skateboard | 1024 | 5 | drawn for the real firearm |
| Pickaxe | 538 | 3 | drawn for the real firearm |
| Baseball Bat | 1476 | 2 | drawn for the real firearm |
| Battle Axe | 2440 | 7 | drawn for the real firearm |
| Hammer and Sickle | 936 | 4 | drawn for the real firearm |
| Sledgehammer | 1496 | 5 | drawn for the real firearm |
| Scythe | 1052 | 4 | drawn for the real firearm |
| Shovel | 870 | 4 | drawn for the real firearm |
| Ice Axe | 1682 | 5 | drawn for the real firearm |
| Skål Crusher | 2736 | 5 | original design |
| Carbon Edge 1095 | 980 | 5 | drawn for the real firearm |
| ZLR Talonhawk | 1328 | 5 | after a real design |
| Knife | 840 | 4 | drawn for the real firearm |
| Katana | 580 | 4 | drawn for the real firearm |
| Clawhammer | 1620 | 5 | drawn for the real firearm |
| Cleaver | 724 | 5 | drawn for the real firearm |
| Gutter Knife | 432 | 3 | drawn for the real firearm |
| Karambit | 784 | 4 | drawn for the real firearm |
| Box Cutter | 492 | 5 | drawn for the real firearm |
| Machete | 792 | 6 | drawn for the real firearm |
| Wakizashi | 424 | 4 | drawn for the real firearm |
| Combat Knife | 1356 | 5 | drawn for the real firearm |
| FS Fighting Knife | 748 | 3 | drawn for the real firearm |
| Push Dagger | 800 | 5 | drawn for the real firearm |
| Combat Shield | 2160 | 5 | drawn for the real firearm |
| Riot Shield | 3756 | 4 | drawn for the real firearm |
| Ballistic Knife | 1504 | 5 | drawn for the real firearm |
| Flatline MK.II | 2532 | 8 | original design |
| H311-SAW | 2046 | 5 | after a real design |
| Arcblade | 1592 | 6 | original design |
| Chainsaw | 2384 | 5 | drawn for the real firearm |
| Power Drill | 596 | 5 | drawn for the real firearm |
| Sawtooth | 1380 | 5 | drawn for the real firearm |

