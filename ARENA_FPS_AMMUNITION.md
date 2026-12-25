# ARENA FPS: kinds of ammunition (v3.52)

ARENA FPS and the firing range only. REALISM, Brawl and the campaign are unchanged. What a bullet does: `arsenal/src/arena/cartridge.js`. What it costs in handling: `XS.xrd`, `XS.xmod`, `XS.xsh` in `arsenal/src/arena/parts.js`.

## New
* A slot "Ammunition type" with ten kinds, a slot "Ammunition module" with six for PCM's energy, magnetic and guided weapons, three more shells for shotguns (birdshot, dragon breath, frag).
* **Walls.** Bullets pass through thin walls, once, weaker behind them. An ordinary rifle round 16 cm, jacketed 34, hard core 62; pistols about half, sniper rifles 1.7 times. This also holds for FMJ and Armor Piercing of the older slot, which did nothing about walls in this mode before.
* Burning (does not add up), slowing, staggering, small blasts, two bullets a shot, damage against machines, bright or no trace.
* Pistol builds that already carried Hollow Point, FMJ, Subsonic or Match from the older slot now get what the name says.

## Rules
* One kind at a time. With a cartridge in the older slot the new slot refuses and says why.
* No kind changes how many hits an ordinary rifle needs by more than one.
* Computer players fire ordinary rounds.

## Not done
* No new magazine shapes in this version (the thirteen that exist stay). Bullets seen through clear magazines keep the look of the ordinary round.
* Breaching shells wait for doors and walls that can be broken.
* Tests: `sh arsenal/tools/arena_parts_check.sh ammo` (11), `frontend/tests/arena_ammo_test.py` (4), emulated Chromium. Nobody has judged the balance in play.

## Who may load what

| Weapon | Calibre | May load |
|---|---|---|
| ar · FN F2000 Tactical | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · FAMAS Valorisé | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · TR-76 Geist | 9x39 | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · SIG SG 550 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · OTs-14 Groza | 9x39 | Match Grade, Armor Piercing Core, Subsonic, Soft Point |
| ar · QBZ-95 | 5.8x42 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · FAMAS F1 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · ShAK-12 | 12.7x55 | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · IWI Tavor CTAR-21 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Hyeon Burst | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · DS20 Mirage | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · ArmaLite AR-18 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · M16A3 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · FAMAS G2 FELIN | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · AN-94 (MW19) | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · Axion | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Cronen Osprey | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · SIG MCX (BO7) | .300 BLK | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · MXR-17 | 9x39 | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · Peacekeeper Mk1 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · EGRT-17 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Maddox RFB | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · X9 Maverick | 4.73 caseless | Match Grade, Armor Piercing Core, Tracer |
| ar · MK35 ISR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| ar · TKB-022PM | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · AN-94 (MWIII) | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · HK G36 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · QBZ-97 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Remington ACR | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · BAL-27 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · M4A1 Block III | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · FN SCAR-L | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · HK HK93A2 / HK33 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Steyr AUG A3 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · AAC Honey Badger | 9x39 | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · B&T APC556 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · SIG MCX (MWII) | .300 BLK | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · Colt Model 723 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · HK HK433 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Colt M4A1 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · SIG MCX (MW19) | .300 BLK | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · IWI Galil ACE | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · SIG SG 551 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · VX Compact | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · AK-105 | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · AKS-74U | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · HS Produkt VHS-K2 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · M13C | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · CETME Model L | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · AS Val | 9x39 | Armor Piercing Core, Subsonic, Soft Point |
| ar · Han 86 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| sg · Warlord | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| ar · AK-12K | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · AK-74N | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · FG 42 | 7.92x57 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · CZ 805 BREN A2 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · STG44 | 7.92x33 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · AK-103 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · Galil ACE | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · FN FAL | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| ar · FN SCAR-H | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| ar · AK-47 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| br · SIG MCX-SPEAR | 6.8x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| br · Patriot XMR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · ACR .450 | .450 BM | Hollow Point, Match Grade, Subsonic, Soft Point |
| br · CZ BREN 2 BR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · Beretta ARX200 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · HCAR | 7.92x57 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| br · HK HK91A2 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · M14 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · FN SCAR-H | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · FTAC Recon | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · Cronen Squall | 6.8x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| smg · PPSh-41 | 7.62x25 | Hollow Point, Armor Piercing Core, Tracer, Soft Point |
| smg · Wz. 55 Striga | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · CMMG Four Six | 4.6x30 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| smg · Bizon (MWII) | 9x18 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Bizon (BOCW) | 9x18 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Bizon (MW19) | 9x18 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Dravec 45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · Ryden 45K | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · REV-46 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Sturmwolf 45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · HK UMP45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · Beretta PMX | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · B&T APC45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · Lachmann Shroud | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Milano 821 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · KSP 45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · LWRC SMG-45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · Gremlin | .40/10mm | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Kogot-7 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Kel-Tec P50 | 5.7x28 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| smg · Vector (MWII) | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · Ingram MAC-10 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · OTs-9 | 9x18 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · LAPA SM Modelo 3 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · Intratec TEC-9 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · IMI Uzi (MW19) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Vector (MW19) | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · ISO Nightshade | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · MPC-25 | 9mm hot | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Razor 9mm | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · RK-9 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · HK MP5 (BO6) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · IWI Uzi Pro | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · CMMG MkG | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · IMI Uzi (MWIII) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · CZ EVO 3 (MWIII) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · HK UMP9 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Tavor 9mm | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · MX9 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · HK MP7 (MWII) | 4.6x30 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| smg · HK MP5 (MWII) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · AR-57 | 5.7x28 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| smg · SIG Sauer MPX | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · ISO 9mm | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · AKS-74U | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| smg · LC10 | 9mm hot | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · HK MP5A3 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · CZ EVO 3 (MW19) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · B&T APC9 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · X-58 Nyx | .40/10mm | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Carbon 57 | 9mm hot | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · CZ EVO 3 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · B&T MP9-N | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · PP-19 Vityaz | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · FN P90 (MWII) | 5.7x28 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| smg · Steyr AUG A3 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · FN P90 (MW19) | 5.7x28 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| smg · HK MP7 (MW19) | 4.6x30 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| lmg · APOC-338 | .338 NM | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · MK.78 | 6.8x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · Type 73 | 7.62x54R | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · XM325 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · Mammoth | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · PU-21 | 5.45x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · GPMG-7 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · Feng 82 | 7.62x54R | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · PKP Pecheneg | 7.62x54R | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · TAQ Eradicator | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · TAQ Evolvere | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · IWI Negev NG7 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · RPD | 7.62x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · M60 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · CETME Ameli | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · PKM | 7.62x54R | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · Rheinmetall MG5 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · MG 34 | 7.92x57 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · FN Minimi / M249 | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · FiNN LMG | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · RAAL MG | .338 NM | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · Sokol 545 | 5.45x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · XMG | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · QBZ-97 LSW | 5.8x42 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · HK MG36 (MWIII) | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · Kastov LSW | 5.45x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · Steyr AUG HBAR | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · FightLite MCR | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · RPK | 7.62x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · RAPP H | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · Stoner 63 | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · L86A2 | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · HK MG36 (MW19) | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| mk · Mosin–Nagant | 7.62x54R | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Soft Point, Incendiary |
| mk · Oris 8.6 | 8.6 BLK | Hollow Point, Match Grade, Subsonic, Soft Point |
| mk · Dragunov | 7.62x54R | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · Marlin Model 336 | .30-30 | Hollow Point, Match Grade, Soft Point |
| mk · Mauser Kar98k | 7.92x57 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · Remington 700 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · MAR-9 | 9mm hot | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| mk · Warden 308 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · KRS-7.62 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · Swordfish A1 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · SWAT 5.56 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| mk · KAC SR-25 (BO6) | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · ACR DMR | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| mk · DM56 | 6.5 CM | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · CZ BREN 2 DMR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · Torque 35 | 7.62x51 | its own round only |
| mk · SIG Sauer 716 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · SA-B 50 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| mk · TAQ-M | 6.5 CM | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · KAC SR-25 (MWII) | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · Mk 14 EBR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · MK2 Carbine | .30 Carbine | Hollow Point, Match Grade, Tracer, Soft Point |
| mk · SKS | 7.62x39 | Hollow Point, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · M34 Novaline | 6.5 CM | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · M8A1 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| mk · AEK-971 | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · Type 63 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · M16A1 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| mk · Steyr AUG A1 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| mk · M14 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · HK G11 | 4.73 caseless | Match Grade, Armor Piercing Core, Tracer |
| mk · Crossbow | bolt | its own round only |
| sn · Signal .50 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · XR-3 Ion | gauss | its own round only |
| sn · CheyTac M200 | .408 CT | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · GM6 Lynx | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · Barrett M82 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · ZRG 20mm | 20mm | Incendiary, High Explosive |
| sn · HDR | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · Barrett XM109 | 25x59 | High Explosive |
| sn · KG-7 Vulcan | .300 WM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · VS Recon | 6.5 CM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Hawker HX | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Strider 300 | .300 WM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · LW3A1 Frostline | .300 WM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Longbow | 7.62x51 | Match Grade, Armor Piercing Core, Tracer, Incendiary, Duplex |
| sn · AI AX50 (MWIII) | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · MORS | gauss | its own round only |
| sn · Barrett MRAD | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · AI AX50 (MWII) | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · FJX Imperium | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Carrack .300 | .300 WM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Remington 700 | 7.62x51 | Match Grade, Armor Piercing Core, Tracer, Incendiary, Duplex |
| sn · LW3 - Tundra | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Karabiner 31 | 7.5x55 | Match Grade, Tracer |
| sn · AI AX50 (MW19) | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · Shadow SK | 6.5 CM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · LR 7.62 | 7.62x51 | Match Grade, Armor Piercing Core, Tracer, Incendiary, Duplex |
| sn · Dragunov (BO6) | 7.62x54R | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Zastava M93 | 7.92x57 | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · LA-B 330 | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Victus XMR | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Dragunov (MW19) | 7.62x54R | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sg · Akita | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Rezi 12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · M10 Breacher | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · USAS-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Riveter | .410 | Slug, Flechette, Magnum Buckshot, Birdshot |
| sg · Expedite 12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Mossberg 590M | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · MX Guardian | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · SPAS-12 (BOCW) | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Striker-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · DP-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Fostech Origin-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · AA-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Echo 12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Citori 725 (MWII) | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · .410 Ironhide | .410 | Slug, Flechette, Magnum Buckshot, Birdshot |
| sg · Citori 725 (MW19) | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · SG-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Mossberg 500 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Remington 870 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Saiga-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · SPAS-12 (MWIII) | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Mossberg 590 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Vepr-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Ithaca 37 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Remington 870 MCS | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · VLK Rogue | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| hg · Sang 9mm | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · Velox 5.7 | 5.7x28 | Hollow Point, Armor Piercing Core, Tracer, Frangible |
| hg · IWI Uzi Pro | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · Glock 18 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · Beretta 93R (BOCW) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · Škorpion vz. 61 | .32 ACP | Hollow Point, Match Grade, Tracer, Soft Point |
| hg · Beretta 93R (MW19) | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · Makarov PM (MW19) | 9x18 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · Astaroth .57 | .50 AE | Hollow Point, Match Grade, Soft Point |
| hg · Mojave .357 | .357 Mag | Hollow Point, Match Grade, Soft Point, Duplex |
| hg · Jäger 45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| hg · S&W Model 500 | .500 S&W | Hollow Point, Match Grade, Soft Point |
| hg · Deagle (MWII) | .50 AE | Hollow Point, Match Grade, Soft Point |
| hg · Python (BOCW) | .357 Mag | Hollow Point, Match Grade, Soft Point, Duplex |
| hg · Python (MW19) | .357 Mag | Hollow Point, Match Grade, Soft Point, Duplex |
| hg · Deagle (MW19) | .50 AE | Hollow Point, Match Grade, Soft Point |
| hg · Krait P68 | 9mm hot | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · PM-40 Anvil | .40/10mm | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · CODA 9 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · Makarov PM (BO6) | 9x18 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · GS45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| hg · Glock 21 (MWIII) | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| hg · RSh-12 | 12.7x55 | Hollow Point, Match Grade, Subsonic, Soft Point |
| hg · SIG Sauer P220 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| hg · Glock 17 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · FTAC Siege | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · TP-82 | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| hg · Glock 21 (MW19) | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| hg · Colt M1911A1 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| hg · SIG Sauer P320 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| ar · MK18 CQBR | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| mk · MK12 SPR | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · M16A4 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · C7A2 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · SIG MCX Rattler | .300 BLK | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · HK G36K | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · HK G36C | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · AK-104 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| smg · HK MP5K | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Mini Uzi | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| mk · FN Mk 20 SSR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| ar · HK HK416 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Daewoo K2 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Daewoo K1A | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Type 88 | 5.45x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · Q Mini Fix | .300 BLK | Hollow Point, Match Grade, Subsonic, Soft Point |
| mk · QBU-88 | 5.8x42 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · SVU | 7.62x54R | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · Ruger 10-22 | .22 LR | Hollow Point, Match Grade, Subsonic |
| mk · M110A1 CSASS | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · Walther WA2000 | .300 WM | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · FT300 | .177 air | its own round only |
| sn · Mjolnir ASR | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · JG-90 | 7.62x51 | Match Grade, Armor Piercing Core, Tracer, Incendiary, Duplex |
| sn · AI AWM | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Serbu BFG-50 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · Sako TRG-42 | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · PGM Hecate II | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · FN Ballista | .338 LM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · DSR-50 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sn · VKS Vykhlop | 12.7x55 | Match Grade, Subsonic |
| lmg · MG3 KWS | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · M1918A2 BAR | .30-06 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · RPK-16 | 5.45x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · RPK-12 | 5.45x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · KORD-R | 12.7x108 | Armor Piercing Core, Tracer, Incendiary, High Explosive |
| lmg · HK MG4 | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · KAC ChainSAW | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · MG80 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| smg · M3A1 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| smg · MGV-176 | .22 LR | Hollow Point, Match Grade, Subsonic |
| smg · OTs-126 | 9mm hot | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · SMX-9 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · RAMA 1130 | 9x18 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · FIVE-0 | 7.62x25 | Hollow Point, Match Grade, Tracer, Soft Point |
| smg · Arm Pistol | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| smg · Coilgun | coil | its own round only |
| sg · SSG-410 | .410 | Slug, Flechette, Magnum Buckshot, Birdshot |
| sg · Kel-Tec KSG | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · KS-23M | 23mm | Slug, Flechette, Birdshot, Frag Shell |
| sg · Stevens DB | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Beretta DT11 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · SCX-12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| hg · FN Five-seveN | 5.7x28 | Hollow Point, Armor Piercing Core, Tracer |
| hg · USFA ZiP 22 | .22 LR | Hollow Point, Match Grade, Subsonic |
| hg · AMT Automag III | .30 Carbine | Hollow Point, Match Grade, Tracer, Soft Point |
| hg · LAR Grizzly | .45 WM | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · GSh-18 | 9mm hot | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · MBA Gyrojet | 13mm rocket | its own round only |
| hg · AF2011-A1 | .45 ACP x2 | Hollow Point, Armor Piercing Core, Tracer, Subsonic, Frangible |
| hg · MP-412 REX | .357 Mag | Hollow Point, Match Grade, Soft Point, Duplex |
| hg · Mateba 6 Unica | .357 Mag | Hollow Point, Match Grade, Soft Point, Duplex |
| hg · 1858 New Army | .44 BP | its own round only |
| hg · Redhawk 44 | .44 Mag | Hollow Point, Match Grade, Soft Point |
| hg · Taurus Judge | .410 | its own round only |
| hg · Thunder 50 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| hg · SASS 308 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| hg · MTs-569 | 12.7x55 | Hollow Point, Match Grade, Subsonic, Soft Point |
| ar · C8A3 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · C25 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · M231 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| lmg · LSV M-04 | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| smg · Colt 633 | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| lmg · M27 IAR | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| ar · HK M38A7 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| mk · M28 GDMR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| mk · PL8 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| smg · PDC-45 | .45 ACP | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Duplex, Frangible |
| ar · L85A2 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · L22A2 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · EF88 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · AK-15 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · AK-19 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · VHS-D2 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| lmg · M60E6 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · FN HAMR | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · RPK-74 | 5.45x39 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| lmg · FALO 50.41 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| br · SA58 SPR | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| lmg · MG 42 | 7.92x57 | Armor Piercing Core, Tracer, Soft Point, Incendiary |
| mk · VSS Vintorez | 9x39 | Match Grade, Armor Piercing Core, Subsonic, Soft Point |
| mk · M21 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| sg · Serbu Super-Shorty | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Ithaca Stakeout | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| mk · Obrez | 7.62x54R | Hollow Point, Armor Piercing Core, Tracer, Soft Point, Incendiary |
| sn · AI AWS | 7.62x51 | Match Grade, Armor Piercing Core, Tracer, Incendiary, Duplex |
| sn · SFG 50 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| lmg · M249 STANAG | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| lmg · MCR STANAG | 5.56x45 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex, Frangible |
| ar · Stoner 63A | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| sn · R700 Chassis | 7.62x51 | Match Grade, Armor Piercing Core, Tracer, Incendiary, Duplex |
| mk · Mosin AA9130 | 7.62x54R | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| sg · Remington 870 DM | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| sg · Akita Akimbo | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| mk · SKS-M | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| ar · Hornbill KR6 | 6mm caseless | Match Grade, Armor Piercing Core, Tracer |
| smg · Stormcell V | pulse | Shock Charge, Cryo Charge, Plasma Charge |
| mk · Needlework S7 | guided 7mm | Shock Charge, Cold-Gas Dart |
| sn · Longwave X9 | gauss | Tungsten Sabot, Flux Slug |
| sg · Coupler 12 | 12 ga | Slug, Flechette, Magnum Buckshot, Birdshot, Dragon Breath, Frag Shell |
| ar · Monsoon A3 | 5.56x45 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex, Frangible |
| ar · Ionfall C11 | pulse | Shock Charge, Cryo Charge, Plasma Charge |
| ar · Whisperline S4 | .300 BLK | Shock Charge, Cold-Gas Dart |
| ar · Sleeper 47 | 7.62x39 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| smg · Tuktuk 9R | 9x19 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Frangible |
| smg · Gecko PD5 | 5.7x28 | Match Grade, Armor Piercing Core, Tracer |
| smg · Mantis S2 | 9mm hot | Shock Charge, Cold-Gas Dart |
| br · Banyan BR8 | 7.62x51 | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary, Duplex |
| br · Lodestone G7 | gauss | Tungsten Sabot, Flux Slug |
| lmg · Buffalo 80 | 7.62x51 | Armor Piercing Core, Tracer, Soft Point, Incendiary, Duplex |
| lmg · Sunder L20 | pulse | Shock Charge, Cryo Charge, Plasma Charge |
| lmg · Mekong H9 | 6mm caseless | Match Grade, Armor Piercing Core, Tracer |
| mk · Heron DM4 | 6.5 CM | Hollow Point, Match Grade, Armor Piercing Core, Tracer, Subsonic, Soft Point, Incendiary |
| mk · Fathom G3 | gauss | Tungsten Sabot, Flux Slug |
| sn · Kestrel LR1 | .300 WM | Match Grade, Armor Piercing Core, Tracer, Incendiary |
| sn · Signalman 12 | .50 BMG | Match Grade, Armor Piercing Core, Tracer, Incendiary, High Explosive |
| sg · Arcspread E6 | pulse | Slug, Flechette, Magnum Buckshot, Birdshot |
| sg · Flock S3 | 20 ga | Slug, Flechette, Magnum Buckshot, Birdshot |
| hg · Sparrow P9 | 5.7x28 | Match Grade, Armor Piercing Core, Tracer |
| hg · Lantern E2 | pulse | Shock Charge, Cryo Charge, Plasma Charge |
| hg · Stubb 50 | .500 S&W | Hollow Point, Match Grade, Soft Point |
| ar · Twinrail H2 | 5.56x45 | its own round only |
