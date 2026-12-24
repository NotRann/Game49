# Platform conversions

Data: `opx_data.js` (`D.CV`, `D.PLAT`). Models: `arsenal/src/conv_models.js`. Rules: `js/gunsmith.js` (`GSM.platform`, `GSM.convert`). Test: `frontend/tests/gunsmith_conv_test.py`.

A conversion is a complete weapon row: statistics, ammunition, model, iron sights, reload and sound of its own. It is reached through the PLATFORM slot of its base weapon, is not listed separately and takes **no attachment slot**. Every configuration keeps its own parts and builds, so changing back restores exactly what was there. A part that cannot be fitted stays stored with the configuration it was fitted to, and the reason is shown.

## Conversions

| Base | Conversion | Swapped | Calibre | Damage / rate / magazine / range / reload |
|---|---|---|---|---|
| Colt M4A1 | MK18 CQBR | ลำกล้องสั้น 10.3 นิ้ว, การ์ดมือ RIS II, พานท้าย SOPMOD | 5.56x45 | 27 / 800 / 30 / 23 m / 2 s |
| Colt M4A1 | MK12 SPR | ลำกล้อง 18 นิ้ว, การ์ดมือลอยตัว, พานท้ายตายตัว, กล้องและขาทราย, ยิงทีละนัด | 5.56x45 | 48 / 380 / 30 / 46 m / 2.4 s |
| M16A3 | M16A4 | ชุดลำเลื่อนบนแบบราง, การ์ดมือ M5 RAS, ยิงชุด 3 นัด | 5.56x45 | 32 / 650 / 30 / 36 m / 2.3 s |
| M16A3 | C7A2 | ชุดลำเลื่อนบนแบบราง, การ์ดมือและด้ามสีเขียว, พานท้ายยืดหด, กล้อง 3.4 เท่า, ยิงอัตโนมัติ | 5.56x45 | 30 / 700 / 30 / 34 m / 2.2 s |
| SIG MCX (MW19) | SIG MCX Rattler | ลำกล้อง 5.5 นิ้ว, การ์ดมือสั้น, พานท้ายพับ, กระสุน .300 BLK | .300 BLK | 31 / 750 / 30 / 19 m / 2 s |
| HK G36 | HK G36K | ลำกล้อง 318 มม., การ์ดมือสั้น | 5.56x45 | 30 / 735 / 30 / 28 m / 2.2 s |
| HK G36 | HK G36C | ลำกล้อง 228 มม., การ์ดมือสั้นมาก, ศูนย์เหล็กบนรางแทนกล้อง | 5.56x45 | 29 / 735 / 30 / 24 m / 2.1 s |
| AK-103 | AK-104 | ลำกล้อง 314 มม., ปลอกปากลำกล้องแบบกรวย | 7.62x39 | 34 / 600 / 30 / 28 m / 2.4 s |
| HK MP5A3 | HK MP5K | ลำกล้องสั้น, ด้ามจับหน้าแนวตั้ง, ไม่มีพานท้าย | 9x19 | 30 / 900 / 30 / 12 m / 1.8 s |
| IMI Uzi (MW19) | Mini Uzi | โครงปืนสั้น, ลำกล้องสั้น, ลูกเลื่อนเบา ยิงเร็วขึ้น | 9x19 | 24 / 950 / 32 / 15 m / 1.8 s |
| FN SCAR-H | FN Mk 20 SSR | ลำกล้อง 20 นิ้ว, โครงบนยาว, พานท้ายปรับแก้ม, กล้องและขาทราย, ยิงทีละนัด | 7.62x51 | 55 / 360 / 20 / 48 m / 2.7 s |

Conversions that change how the weapon is fed (belt, tube or fixed magazine to detachable magazine), with every magazine size: `GUNSMITH_FEED_CONVERSIONS.md`.

Statistics are game balance derived from the base weapon, not measured values. Conversions unlock together with their base.

## Platform map

A: the same platform, already in the game as its own weapon (kept, so no save changes). B: related, some parts in common, stays its own weapon. C: looks alike or has a similar name, another weapon.

| Platform | Base | A | B | C |
|---|---|---|---|---|
| AR-15 / M4 | Colt M4A1 | M4A1 Block III, Colt Model 723 | M16A3, M16A1, LC10, SIG MCX (MW19) | HK HK433, ArmaLite AR-18, SIG MCX-SPEAR |
| M16 | M16A3 | M16A1 | Colt M4A1, Colt Model 723 | – |
| SIG MCX | SIG MCX (MW19) | SIG MCX (MWII), SIG MCX (BO7), M13C | SIG MCX-SPEAR | SIG Sauer MPX |
| HK G36 | HK G36 | HK MG36 (MW19), HK MG36 (MWIII) | – | HK HK433 |
| AK-100 | AK-103 | – | AK-105, AK-74N, AKS-74U, RPK | AK-47, AK-12K, AN-94 (MW19), AS Val |
| HK MP5 | HK MP5A3 | HK MP5 (BO6), HK MP5 (MWII), Lachmann Shroud | – | HK HK93A2 / HK33, HK HK91A2, HK UMP9 |
| Uzi | IMI Uzi (MW19) | IMI Uzi (MWIII) | – | IWI Uzi Pro |
| FN SCAR | FN SCAR-H | FN SCAR-H | FN SCAR-L | – |
| B&T APC | B&T APC9 | – | B&T APC45, B&T APC556 | B&T MP9-N |
| Beretta 92/93R | Beretta 93R (MW19) | Beretta 93R (BOCW) | – | – |
| FAMAS | FAMAS F1 | – | FAMAS G2 FELIN, FAMAS Valorisé | – |
| CZ BREN | CZ 805 BREN A2 | – | CZ BREN 2 BR, CZ BREN 2 DMR | – |
| Remington 700 | Remington 700 | Remington 700 | – | – |

## Not done

- Existing separate weapons of one platform are shown in the slot as information, they are not merged.
- Weapon experience belongs to the character, as before, not to a platform.
- Classification comes from general knowledge of these firearms, no manufacturer documents were consulted.
- Ruger 10/22, SIG P320 and AEK have no conversions yet. AEK-973S and 10/22 wait for the new-weapon batches.
- Realism and Operations are seen from above or the side: they use the statistics, ammunition and fire modes of a conversion, there is no separate third-person model.
