# The weapon remaster: what was done, gun by gun

Version 4.05. All weapons in this game are drawn by code from measured outlines (`arsenal/src/forge.js` and the model files), so the remaster was made in the way pieces are drawn. It reaches every gun at once, and no gun was replaced by another one's shape.

## What changed in the models

| Before | Now |
|---|---|
| Corners of every outline were sharp | Each corner is run round with an arc. How large depends on the part: 15 mm on stocks and grips, about 5 mm on handguards and magazines, 3 mm on receivers, 1 mm on sights |
| Edges of thick parts were one or two flat facets | Two to five steps, shaded so that flat sides stay flat and only the edge turns |
| Tubes, pins and barrels ended in a sharp disc | Turned ends with a narrow broken edge that shows bare metal |
| Tubes had 18 to 40 sides, rings and wires 7 to 22 | 24 to 48 sides close up |
| Plastic had a coarse grain | About twice as fine |
| The bolt in its port was bright steel | Oiled steel in the shade |
| CETME Model L had a bright green handguard on an olive gun | Olive like the rest |

What stayed: every outline, proportion, mechanism, sight line, attachment point, internal id and saved build.

## What was **not** done

- No gun was drawn again from scratch. Proportions are those of the earlier models.
- No engraving or lettering of real makers was added.
- No separate animation set was made for this version. Reloading, jams, inspection and switching already follow each gun's own mechanism and the place of its real parts, and that work was kept.

## Cost

Average of all guns and launchers, factory form, measured by counting triangles:

| Distance | Before | Now |
|---|---|---|
| In your hands on a computer, and in the Gunsmith | 7,966 | 17,063 |
| In your hands on a phone | 5,154 | 9,219 |
| In other players' hands | 5,154 | 4,530 |

Separate draws per gun are the same as before (19). Real frame rates on a phone were not measured.

## How it was checked

- Pictures of all guns and launchers were made and looked at one by one for holes, floating pieces and wrong colours. One wrong colour was found and corrected (CETME Model L).
- Every entry below is built by the program that made this table.
- The tests of the Gunsmith, reloading, sights, camouflage, sounds and the match were run again (see the end of `ARENA_FPS_AFTERMARKET.md`).

## Audit

"Model": *its own* was drawn for this gun; *inspired* follows a real design under an invented name; *original* is invented; *shared* uses the model of the same gun from another entry. "Shared slots" are the ordinary attachment slots that have at least one fitting part. "Kits" are explained in `ARENA_FPS_AFTERMARKET.md`. Every entry got the refinement above; none is marked for a complete redraw.

<!-- table -->

| Internal id (also the name shown) | Real counterpart | Model | Loading | Shared slots | Triangles close up | Kits |
|---|---|---|---|---|---|---|
| ar · FN F2000 Tactical | FN Herstal, Belgium | its own | magazine, bullpup | 8 | 4876 → 10940 | split, hyper |
| ar · FAMAS Valorisé | GIAT / Nexter, France | its own | magazine, bullpup | 9 | 7766 → 17764 | hyper |
| ar · TR-76 Geist | fictional or unsettled | inspired | magazine, bullpup | 9 | 7574 → 13316 | hyper |
| ar · SIG SG 550 | SIG, Switzerland | its own | magazine | 10 | 6398 → 14834 | over, hyper |
| ar · OTs-14 Groza | TsKIB SOO, Russia | its own | magazine, bullpup | 8 | 5676 → 14102 | hyper |
| ar · QBZ-95 | Norinco, China | its own | magazine, bullpup | 9 | 7234 → 15780 | hyper |
| ar · FAMAS F1 | MAS, France | its own | magazine, bullpup | 9 | 6670 → 17404 | hyper |
| ar · ShAK-12 | TsKIB SOO, Russia | its own | magazine, bullpup | 9 | 5914 → 14182 | hyper |
| ar · IWI Tavor CTAR-21 | IWI, Israel | its own | magazine, bullpup | 8 | 7038 → 13606 | hyper |
| ar · Hyeon Burst | fictional or unsettled | original | magazine | 7 | 12144 → 24714 | hyper |
| ar · DS20 Mirage | fictional or unsettled | inspired | magazine | 10 | 8730 → 18000 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · ArmaLite AR-18 | ArmaLite, United States | its own | magazine | 10 | 7246 → 16270 | dmr, over, split, hyper |
| ar · M16A3 | Colt and others, United States | its own | magazine | 10 | 9556 → 26934 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · FAMAS G2 FELIN | GIAT / Nexter, France | its own | magazine, bullpup | 8 | 7356 → 17230 | hyper |
| ar · AN-94 (MW19) | Izhmash, Russia | its own | magazine | 10 | 6566 → 15656 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · Axion | fictional or unsettled | original | magazine | 10 | 7884 → 15528 | over, hyper |
| ar · Cronen Osprey | fictional or unsettled | original | magazine | 10 | 9070 → 20308 | over, hyper |
| ar · SIG MCX (BO7) | SIG Sauer, United States | its own | magazine | 10 | 8574 → 15778 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · MXR-17 | fictional or unsettled | inspired | magazine | 10 | 11018 → 20724 | over, hyper |
| ar · Peacekeeper Mk1 | fictional or unsettled | inspired | magazine | 10 | 8190 → 16950 | over, hyper |
| ar · EGRT-17 | fictional or unsettled | original | magazine | 10 | 7306 → 16602 | hyper |
| ar · Maddox RFB | fictional or unsettled | inspired | magazine, bullpup | 9 | 7026 → 13360 | hyper |
| ar · X9 Maverick | fictional or unsettled | inspired | magazine | 8 | 4502 → 9228 | hyper |
| ar · MK35 ISR | fictional or unsettled | inspired | magazine | 10 | 11626 → 18846 | over, hyper |
| ar · TKB-022PM | TsKIB SOO, G. Korobov, Soviet Union | its own | magazine | 8 | 3030 → 7380 | hyper |
| ar · AN-94 (MWIII) | Izhmash, Russia | AN-94 (MW19) | magazine | 10 | 6566 → 15656 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · HK G36 | Heckler & Koch, Germany | its own | magazine | 10 | 11258 → 21506 | over, split, hyper |
| ar · QBZ-97 | Norinco, China | its own | magazine, bullpup | 9 | 7278 → 16184 | hyper |
| ar · Remington ACR | Remington / Bushmaster, United States | its own | magazine | 10 | 9560 → 17802 | dmr, over, split, hyper |
| ar · BAL-27 | fictional or unsettled | original | magazine, bullpup | 9 | 7142 → 13078 | hyper |
| ar · M4A1 Block III | Colt and others, United States | its own | magazine | 10 | 9482 → 17108 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · FN SCAR-L | FN Herstal, Belgium / United States | its own | magazine | 10 | 12402 → 23258 | dmr, over, split, hyper |
| ar · HK HK93A2 / HK33 | Heckler & Koch, Germany | its own | magazine | 10 | 6350 → 13552 | over, hyper |
| ar · Steyr AUG A3 | Steyr, Austria | its own | magazine | 7 | 6710 → 13602 | hyper |
| ar · AAC Honey Badger | Advanced Armament, United States | its own | magazine | 9 | 7750 → 15442 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · B&T APC556 | B&T, Switzerland | its own | magazine | 10 | 7054 → 13290 | over, split, hyper |
| ar · SIG MCX (MWII) | SIG Sauer, United States | SIG MCX (BO7) | magazine | 10 | 8574 → 15778 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · Colt Model 723 | Colt and others, United States | its own | magazine | 10 | 8138 → 22640 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · HK HK433 | Heckler & Koch, Germany | its own | magazine | 10 | 8570 → 15480 | dmr, over, split, hyper |
| ar · Colt M4A1 | Colt and others, United States | its own | magazine | 10 | 9770 → 17236 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · SIG MCX (MW19) | SIG Sauer, United States | SIG MCX (BO7) | magazine | 10 | 8574 → 15778 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · IWI Galil ACE | IWI, Israel | its own | magazine | 10 | 8938 → 16606 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · SIG SG 551 | SIG, Switzerland | its own | magazine | 10 | 7034 → 13710 | over, hyper |
| ar · VX Compact | fictional or unsettled | original | magazine | 9 | 6946 → 14858 | over, hyper |
| ar · AK-105 | Izhmash, Russia | its own | magazine | 10 | 5530 → 14420 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · AKS-74U | Izhmash / Tula, Soviet Union | its own | magazine | 10 | 6162 → 15758 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · HS Produkt VHS-K2 | HS Produkt, Croatia | its own | magazine, bullpup | 8 | 5820 → 11032 | split, hyper |
| ar · M13C | fictional or unsettled | inspired | magazine | 10 | 7370 → 15078 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · CETME Model L | CETME, Spain | its own | magazine | 10 | 5878 → 12712 | over, hyper |
| ar · AS Val | TsNIITochMash, Soviet Union | its own | magazine | 9 | 6018 → 15552 | over, hyper |
| ar · Han 86 | fictional or unsettled | original | magazine | 10 | 6658 → 12616 | over, hyper |
| sg · Warlord | fictional or unsettled | inspired | shell by shell, pump | 6 | 9626 → 21002 | — |
| ar · AK-12K | Kalashnikov Concern, Russia | its own | magazine | 10 | 10098 → 18562 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · AK-74N | Izhmash, Soviet Union | its own | magazine | 10 | 5770 → 15202 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · FG 42 | Rheinmetall, Germany | its own | magazine | 10 | 14864 → 24626 | over, hyper |
| ar · CZ 805 BREN A2 | Česká zbrojovka, Czechia | its own | magazine | 10 | 10354 → 17428 | dmr, over, split, hyper |
| ar · STG44 | Haenel, Germany | its own | magazine | 10 | 4946 → 11396 | over, hyper |
| ar · AK-103 | Izhmash, Russia | its own | magazine | 10 | 5866 → 15124 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · Galil ACE | IWI, Israel | its own | magazine | 10 | 8762 → 16494 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · FN FAL | FN Herstal, Belgium | its own | magazine | 10 | 7998 → 18616 | dmr, over, hyper |
| ar · FN SCAR-H | FN Herstal, Belgium / United States | its own | magazine | 10 | 12802 → 23674 | dmr, over, split, hyper |
| ar · AK-47 | Kalashnikov design, Soviet Union | its own | magazine | 10 | 5318 → 14556 | quiet, dmr, belt, breach, kodiak, over, twin |
| br · SIG MCX-SPEAR | SIG Sauer, United States | its own | magazine | 9 | 9478 → 16650 | pdw, quiet, dmr, belt, breach, monster, cyclone, over, split |
| br · Patriot XMR | fictional or unsettled | inspired | magazine | 10 | 10814 → 18902 | over, split |
| br · ACR .450 | Remington / Bushmaster, United States | its own | magazine | 10 | 9768 → 20138 | dmr, over, split |
| br · CZ BREN 2 BR | Česká zbrojovka, Czechia | its own | magazine | 10 | 11058 → 18292 | dmr, over, split |
| br · Beretta ARX200 | Beretta, Italy | its own | magazine | 10 | 10518 → 17124 | over, split |
| br · HCAR | Ohio Ordnance Works, United States | its own | magazine | 10 | 12658 → 20004 | over, split |
| br · HK HK91A2 | Heckler & Koch, Germany | its own | magazine | 10 | 6350 → 13552 | over, split |
| br · M14 | Springfield Armory, United States | its own | magazine | 8 | 4272 → 11068 | over, split |
| br · FN SCAR-H | FN Herstal, Belgium / United States | FN SCAR-H | magazine | 10 | 12802 → 23674 | dmr, over, split |
| br · FTAC Recon | fictional or unsettled | inspired | magazine | 10 | 8662 → 16892 | over, split |
| br · Cronen Squall | fictional or unsettled | inspired | magazine, bullpup | 9 | 9358 → 16486 | split |
| smg · PPSh-41 | Shpagin design, Soviet Union | its own | magazine | 8 | 5622 → 10364 | twin |
| smg · Wz. 55 Striga | fictional or unsettled | inspired | magazine | 8 | 3062 → 7152 | — |
| smg · CMMG Four Six | CMMG, United States | its own | magazine | 10 | 8430 → 16634 | quiet |
| smg · Bizon (MWII) | Izhmash, Russia | its own | magazine | 7 | 5702 → 15030 | twin |
| smg · Bizon (BOCW) | Izhmash, Russia | Bizon (MWII) | magazine | 7 | 5702 → 15030 | twin |
| smg · Bizon (MW19) | Izhmash, Russia | Bizon (MWII) | magazine | 7 | 5702 → 15030 | twin |
| smg · Dravec 45 | fictional or unsettled | inspired | magazine | 10 | 8002 → 14842 | quiet |
| smg · Ryden 45K | fictional or unsettled | inspired | magazine | 10 | 6238 → 12994 | quiet |
| smg · REV-46 | fictional or unsettled | inspired | magazine | 10 | 6758 → 13870 | — |
| smg · Sturmwolf 45 | fictional or unsettled | inspired | magazine | 10 | 7134 → 14310 | quiet |
| smg · HK UMP45 | Heckler & Koch, Germany | its own | magazine | 10 | 8956 → 19686 | quiet, twin |
| smg · Beretta PMX | Beretta, Italy | its own | magazine | 10 | 5978 → 12468 | rico |
| smg · B&T APC45 | B&T, Switzerland | its own | magazine | 10 | 5842 → 11834 | rico, hyper |
| smg · Lachmann Shroud | fictional or unsettled | inspired | magazine | 8 | 7902 → 19936 | — |
| smg · Milano 821 | fictional or unsettled | inspired | magazine | 8 | 5038 → 12806 | — |
| smg · KSP 45 | fictional or unsettled | original | magazine | 10 | 7290 → 16220 | quiet |
| smg · LWRC SMG-45 | LWRC, United States | its own | magazine | 10 | 7818 → 15698 | quiet |
| smg · Gremlin | fictional or unsettled | inspired | magazine | 8 | 4224 → 8024 | — |
| smg · Kogot-7 | fictional or unsettled | inspired | magazine | 8 | 5398 → 10100 | — |
| smg · Kel-Tec P50 | Kel-Tec, United States | its own | magazine | 8 | 7096 → 14182 | — |
| smg · Vector (MWII) | KRISS, United States / Switzerland | its own | magazine | 10 | 10968 → 21138 | rico, hyper |
| smg · Ingram MAC-10 | Military Armament Corporation, United States | its own | magazine | 7 | 7258 → 17912 | twin |
| smg · OTs-9 | TsKIB SOO, Russia | its own | magazine | 7 | 4910 → 13154 | — |
| smg · LAPA SM Modelo 3 | LAPA, Brazil | its own | magazine, bullpup | 9 | 3700 → 9566 | — |
| smg · Intratec TEC-9 | Intratec, United States | its own | magazine | 7 | 5444 → 13092 | — |
| smg · IMI Uzi (MW19) | IMI, Israel | its own | magazine | 9 | 7842 → 15798 | twin |
| smg · Vector (MW19) | KRISS, United States / Switzerland | Vector (MWII) | magazine | 10 | 10968 → 21138 | rico, hyper |
| smg · ISO Nightshade | fictional or unsettled | inspired | magazine | 9 | 8238 → 17364 | — |
| smg · MPC-25 | fictional or unsettled | inspired | magazine | 9 | 6382 → 9584 | — |
| smg · Razor 9mm | fictional or unsettled | inspired | magazine, bullpup | 9 | 8518 → 13524 | — |
| smg · RK-9 | fictional or unsettled | inspired | magazine | 10 | 7198 → 15526 | quiet |
| smg · HK MP5 (BO6) | Heckler & Koch, Germany | its own | magazine | 10 | 6568 → 16038 | quiet, twin |
| smg · IWI Uzi Pro | IWI, Israel | its own | magazine | 8 | 5566 → 11114 | twin |
| smg · CMMG MkG | CMMG, United States | its own | magazine | 10 | 8542 → 16736 | quiet |
| smg · IMI Uzi (MWIII) | IMI, Israel | IMI Uzi (MW19) | magazine | 9 | 7842 → 15798 | twin |
| smg · CZ EVO 3 (MWIII) | Česká zbrojovka, Czechia | its own | magazine | 10 | 9504 → 16660 | quiet, rico, hyper |
| smg · HK UMP9 | Heckler & Koch, Germany | its own | magazine | 10 | 8908 → 19494 | quiet, twin, rico, hyper |
| smg · Tavor 9mm | IWI, Israel | its own | magazine, bullpup | 8 | 7170 → 14018 | — |
| smg · MX9 | fictional or unsettled | inspired | magazine | 7 | 8030 → 15038 | — |
| smg · HK MP7 (MWII) | Heckler & Koch, Germany | its own | magazine | 8 | 7120 → 13550 | rico, hyper |
| smg · HK MP5 (MWII) | Heckler & Koch, Germany | HK MP5A3 | magazine | 10 | 7028 → 17026 | quiet, twin |
| smg · AR-57 | AR57 LLC, United States | its own | magazine | 10 | 11414 → 20180 | quiet, hyper |
| smg · SIG Sauer MPX | SIG Sauer, United States | its own | magazine | 10 | 7410 → 14710 | quiet, rico, hyper |
| smg · ISO 9mm | fictional or unsettled | inspired | magazine | 10 | 6098 → 13142 | quiet |
| smg · AKS-74U | Izhmash / Tula, Soviet Union | AKS-74U | magazine | 10 | 6162 → 15758 | — |
| smg · LC10 | fictional or unsettled | original | magazine | 10 | 7882 → 18792 | — |
| smg · HK MP5A3 | Heckler & Koch, Germany | its own | magazine | 10 | 7028 → 17026 | quiet, twin |
| smg · CZ EVO 3 (MW19) | Česká zbrojovka, Czechia | CZ EVO 3 (MWIII) | magazine | 10 | 9504 → 16660 | quiet, rico, hyper |
| smg · B&T APC9 | B&T, Switzerland | its own | magazine | 10 | 5882 → 11346 | quiet, rico, hyper |
| smg · X-58 Nyx | fictional or unsettled | original | magazine | 8 | 5914 → 11650 | hyper |
| smg · Carbon 57 | fictional or unsettled | inspired | magazine | 6 | 2856 → 7544 | hyper |
| smg · CZ EVO 3 | Česká zbrojovka, Czechia | CZ EVO 3 (MWIII) | magazine | 10 | 9504 → 16660 | quiet, rico, hyper |
| smg · B&T MP9-N | B&T, Switzerland | its own | magazine | 8 | 5348 → 12768 | rico, hyper |
| smg · PP-19 Vityaz | Izhmash, Russia | its own | magazine | 10 | 5850 → 15618 | quiet, twin |
| smg · FN P90 (MWII) | FN Herstal, Belgium | its own | magazine | 7 | 3708 → 10584 | rico, hyper |
| smg · Steyr AUG A3 | Steyr, Austria | its own | magazine | 7 | 6842 → 14030 | — |
| smg · FN P90 (MW19) | FN Herstal, Belgium | FN P90 (MWII) | magazine | 7 | 3708 → 10584 | rico, hyper |
| smg · HK MP7 (MW19) | Heckler & Koch, Germany | HK MP7 (MWII) | magazine | 8 | 7120 → 13550 | rico, hyper |
| lmg · APOC-338 | fictional or unsettled | inspired | belt | 10 | 16978 → 36544 | assault, cyclone |
| lmg · MK.78 | fictional or unsettled | inspired | belt | 9 | 16970 → 33992 | assault, cyclone |
| lmg · Type 73 | North Korea | its own | belt | 8 | 17264 → 41698 | assault, cyclone |
| lmg · XM325 | fictional or unsettled | inspired | belt, bullpup | 9 | 18400 → 36898 | — |
| lmg · Mammoth | fictional or unsettled | inspired | belt | 10 | 20768 → 40604 | assault |
| lmg · PU-21 | fictional or unsettled | inspired | belt | 10 | 20346 → 40060 | assault, cyclone |
| lmg · GPMG-7 | fictional or unsettled | original | belt | 10 | 15564 → 32566 | assault, cyclone |
| lmg · Feng 82 | fictional or unsettled | inspired | belt | 8 | 17012 → 37320 | assault, cyclone |
| lmg · PKP Pecheneg | Degtyarev plant, Russia | its own | belt | 8 | 20460 → 42704 | assault, cyclone |
| lmg · TAQ Eradicator | fictional or unsettled | inspired | belt | 10 | 17210 → 35474 | assault, cyclone |
| lmg · TAQ Evolvere | fictional or unsettled | inspired | belt | 10 | 17454 → 35592 | assault, cyclone |
| lmg · IWI Negev NG7 | IWI, Israel | its own | belt | 10 | 19160 → 38344 | assault, cyclone |
| lmg · RPD | Degtyarev design, Soviet Union | its own | belt | 10 | 16866 → 36820 | assault, cyclone |
| lmg · M60 | Saco / US Ordnance, United States | its own | belt | 10 | 22916 → 43660 | assault, cyclone |
| lmg · CETME Ameli | CETME, Spain | its own | belt | 10 | 17592 → 36152 | assault, cyclone |
| lmg · PKM | Degtyarev plant, Russia | its own | belt | 8 | 18804 → 41272 | assault, cyclone |
| lmg · Rheinmetall MG5 | Heckler & Koch, Germany | its own | belt | 10 | 16912 → 36130 | assault, cyclone |
| lmg · MG 34 | Rheinmetall / Mauser, Germany | its own | belt | 10 | 22676 → 43270 | assault, cyclone |
| lmg · FN Minimi / M249 | FN Herstal, Belgium | its own | belt | 10 | 21480 → 43508 | assault, cyclone |
| lmg · FiNN LMG | fictional or unsettled | inspired | belt | 10 | 20292 → 39316 | assault, cyclone |
| lmg · RAAL MG | fictional or unsettled | inspired | belt | 10 | 17984 → 38902 | assault, cyclone |
| lmg · Sokol 545 | fictional or unsettled | inspired | magazine | 10 | 10798 → 23746 | assault, cyclone |
| lmg · XMG | fictional or unsettled | original | belt | 9 | 17578 → 35880 | assault, cyclone |
| lmg · QBZ-97 LSW | Norinco, China | its own | magazine, bullpup | 9 | 9750 → 20352 | — |
| lmg · HK MG36 (MWIII) | Heckler & Koch, Germany | its own | magazine | 10 | 16370 → 29578 | assault, cyclone |
| lmg · Kastov LSW | fictional or unsettled | inspired | magazine | 10 | 10330 → 20412 | assault, cyclone |
| lmg · Steyr AUG HBAR | Steyr, Austria | its own | magazine | 7 | 5014 → 14758 | — |
| lmg · FightLite MCR | FightLite, United States | its own | belt | 10 | 23086 → 41520 | assault, cyclone |
| lmg · RPK | Kalashnikov design, Soviet Union | its own | magazine | 10 | 5992 → 16460 | assault, cyclone |
| lmg · RAPP H | fictional or unsettled | inspired | belt | 10 | 13046 → 27986 | assault, cyclone |
| lmg · Stoner 63 | Cadillac Gage, United States | its own | belt | 10 | 16620 → 35388 | assault, cyclone |
| lmg · L86A2 | Royal Ordnance / HK, United Kingdom | its own | magazine, bullpup | 9 | 6654 → 13048 | — |
| lmg · HK MG36 (MW19) | Heckler & Koch, Germany | HK MG36 (MWIII) | magazine | 10 | 16370 → 29578 | assault, cyclone |
| mk · Mosin–Nagant | Tula / Izhevsk, Russia | its own | clip, bolt | 7 | 5078 → 14984 | echo |
| mk · Oris 8.6 | fictional or unsettled | inspired | magazine, bolt | 9 | 9722 → 18332 | echo |
| mk · Dragunov | Izhmash, Soviet Union | its own | magazine | 8 | 6330 → 15932 | over, split, echo |
| mk · Marlin Model 336 | Marlin, United States | its own | shell by shell, lever | 7 | 2322 → 7380 | echo |
| mk · Mauser Kar98k | Mauser, Germany | its own | clip, bolt | 7 | 3086 → 10752 | echo |
| mk · Remington 700 | Remington, United States | its own | clip, bolt | 7 | 4298 → 12814 | echo |
| mk · MAR-9 | fictional or unsettled | inspired | magazine | 10 | 12450 → 21666 | over, split, echo |
| mk · Warden 308 | fictional or unsettled | inspired | magazine | 9 | 8600 → 18434 | over, split, echo |
| mk · KRS-7.62 | fictional or unsettled | inspired | magazine | 8 | 6768 → 16676 | over, split, echo |
| mk · Swordfish A1 | fictional or unsettled | inspired | magazine | 7 | 5196 → 11738 | echo |
| mk · SWAT 5.56 | fictional or unsettled | inspired | magazine | 10 | 7346 → 14942 | over, split, echo |
| mk · KAC SR-25 (BO6) | Knight's Armament, United States | its own | magazine | 10 | 12640 → 20534 | over, split, echo |
| mk · ACR DMR | Remington / Bushmaster, United States | its own | magazine | 10 | 10480 → 20912 | over, split, echo |
| mk · DM56 | fictional or unsettled | inspired | magazine | 10 | 7440 → 18740 | over, split, echo |
| mk · CZ BREN 2 DMR | Česká zbrojovka, Czechia | its own | magazine | 10 | 11844 → 20896 | over, split, echo |
| mk · Torque 35 | fictional or unsettled | original | string | 5 | 7856 → 19916 | — |
| mk · SIG Sauer 716 | SIG Sauer, United States | its own | magazine | 10 | 9278 → 17326 | over, split, echo |
| mk · SA-B 50 | fictional or unsettled | inspired | clip, bolt | 7 | 5254 → 16302 | echo |
| mk · TAQ-M | fictional or unsettled | inspired | magazine | 10 | 12944 → 22732 | over, split, echo |
| mk · KAC SR-25 (MWII) | Knight's Armament, United States | KAC SR-25 (BO6) | magazine | 10 | 12640 → 20534 | over, split, echo |
| mk · Mk 14 EBR | Springfield Armory, United States | its own | magazine | 10 | 10314 → 17292 | over, split, echo |
| mk · MK2 Carbine | fictional or unsettled | inspired | shell by shell, lever | 7 | 4640 → 10272 | echo |
| mk · SKS | Simonov design, Soviet Union / China | its own | clip | 7 | 3120 → 9408 | echo |
| mk · M34 Novaline | fictional or unsettled | inspired | magazine | 10 | 11434 → 20008 | over, split, echo |
| mk · M8A1 | fictional or unsettled | inspired | magazine | 10 | 5606 → 12018 | echo |
| mk · AEK-971 | Degtyarev plant, Russia | its own | magazine | 10 | 6562 → 16674 | over, split, echo |
| mk · Type 63 | Simonov design, Soviet Union / China | its own | magazine | 8 | 3976 → 10036 | over, split, echo |
| mk · M16A1 | Colt and others, United States | its own | magazine | 10 | 6040 → 15842 | over, split, echo |
| mk · Steyr AUG A1 | Steyr, Austria | its own | magazine | 7 | 4634 → 13002 | echo |
| mk · M14 | Springfield Armory, United States | M14 | magazine | 8 | 4272 → 11068 | over, split, echo |
| mk · HK G11 | Heckler & Koch, Germany | its own | magazine | 7 | 5648 → 11836 | echo |
| mk · Crossbow | fictional or unsettled | its own | string | 5 | 5866 → 14192 | — |
| sn · Signal .50 | fictional or unsettled | inspired | magazine, bullpup | 8 | 8878 → 21214 | — |
| sn · XR-3 Ion | fictional or unsettled | original | magazine, bolt | 9 | 8740 → 22340 | scout, echo |
| sn · CheyTac M200 | CheyTac, United States | its own | magazine, bolt | 9 | 11720 → 29340 | scout, echo |
| sn · GM6 Lynx | Sero, Hungary | its own | magazine, bullpup | 9 | 7126 → 15872 | — |
| sn · Barrett M82 | Barrett, United States | its own | magazine | 9 | 16710 → 32678 | scout, echo |
| sn · ZRG 20mm | fictional or unsettled | inspired | magazine, bolt, bullpup | 10 | 11238 → 29164 | — |
| sn · HDR | fictional or unsettled | inspired | magazine, bolt | 9 | 15036 → 29424 | scout, echo |
| sn · Barrett XM109 | Barrett, United States | its own | magazine | 9 | 16758 → 33222 | scout, echo |
| sn · KG-7 Vulcan | fictional or unsettled | inspired | magazine, bolt | 7 | 7782 → 18636 | scout, echo |
| sn · VS Recon | fictional or unsettled | original | magazine, bolt | 10 | 9390 → 19314 | scout, echo |
| sn · Hawker HX | fictional or unsettled | inspired | magazine, bolt | 10 | 10350 → 19866 | scout, echo |
| sn · Strider 300 | fictional or unsettled | original | magazine, bolt | 8 | 11484 → 19038 | scout, echo |
| sn · LW3A1 Frostline | fictional or unsettled | inspired | magazine, bolt | 8 | 7272 → 18324 | scout, echo |
| sn · Longbow | fictional or unsettled | inspired | magazine | 9 | 10680 → 22844 | scout, echo |
| sn · AI AX50 (MWIII) | Accuracy International, United Kingdom | its own | magazine, bolt | 10 | 11004 → 22956 | scout, echo |
| sn · MORS | fictional or unsettled | original | magazine, bolt | 9 | 8676 → 20248 | scout, echo |
| sn · Barrett MRAD | Barrett, United States | its own | magazine, bolt | 10 | 10100 → 20998 | scout, echo |
| sn · AI AX50 (MWII) | Accuracy International, United Kingdom | AI AX50 (MWIII) | magazine, bolt | 10 | 11004 → 22956 | scout, echo |
| sn · FJX Imperium | fictional or unsettled | inspired | magazine, bolt | 9 | 12564 → 32184 | scout, echo |
| sn · Carrack .300 | fictional or unsettled | inspired | magazine | 7 | 6818 → 16024 | echo |
| sn · Remington 700 | Remington, United States | its own | clip, bolt | 7 | 4404 → 13046 | echo |
| sn · LW3 - Tundra | fictional or unsettled | inspired | magazine, bolt | 8 | 7740 → 20278 | scout, echo |
| sn · Karabiner 31 | Waffenfabrik Bern, Switzerland | its own | clip, bolt | 7 | 2878 → 10184 | echo |
| sn · AI AX50 (MW19) | Accuracy International, United Kingdom | AI AX50 (MWIII) | magazine, bolt | 10 | 11004 → 22956 | scout, echo |
| sn · Shadow SK | fictional or unsettled | original | magazine | 7 | 8792 → 18356 | scout, echo |
| sn · LR 7.62 | fictional or unsettled | inspired | magazine, bolt | 10 | 8598 → 19374 | scout, echo |
| sn · Dragunov (BO6) | Izhmash, Soviet Union | Dragunov (MW19) | magazine | 8 | 6486 → 16978 | scout, echo |
| sn · Zastava M93 | Zastava, Serbia | its own | magazine, bolt | 10 | 10060 → 21114 | scout, echo |
| sn · LA-B 330 | fictional or unsettled | inspired | magazine, bolt | 10 | 11104 → 23172 | scout, echo |
| sn · Victus XMR | fictional or unsettled | inspired | magazine, bolt | 10 | 12840 → 24552 | scout, echo |
| sn · Dragunov (MW19) | Izhmash, Soviet Union | its own | magazine | 8 | 6486 → 16978 | scout, echo |
| sg · Akita | fictional or unsettled | original | magazine | 9 | 7752 → 18526 | slug, rico |
| sg · Rezi 12 | fictional or unsettled | inspired | shell by shell | 8 | 5378 → 11554 | slug, rico |
| sg · M10 Breacher | fictional or unsettled | inspired | shell by shell, pump | 8 | 8386 → 17510 | slug, rico |
| sg · USAS-12 | Daewoo, South Korea | its own | magazine | 10 | 7204 → 18138 | slug, rico |
| sg · Riveter | fictional or unsettled | inspired | magazine | 10 | 11006 → 21234 | slug, rico |
| sg · Expedite 12 | fictional or unsettled | inspired | shell by shell | 8 | 5560 → 12736 | slug, rico |
| sg · Mossberg 590M | Mossberg, United States | its own | magazine, pump | 9 | 5478 → 11692 | slug, rico |
| sg · MX Guardian | fictional or unsettled | inspired | magazine | 7 | 5932 → 12288 | slug, rico |
| sg · SPAS-12 (BOCW) | Franchi, Italy | its own | shell by shell, pump | 8 | 7934 → 16812 | slug, rico |
| sg · Striker-12 | Armsel, South Africa | its own | shell by shell | 8 | 6742 → 14990 | — |
| sg · DP-12 | Standard Manufacturing, United States | its own | shell by shell, pump | 6 | 4268 → 8300 | — |
| sg · Fostech Origin-12 | Fostech, United States | its own | magazine | 10 | 11770 → 24692 | rico |
| sg · AA-12 | Maxwell Atchisson / MPS, United States | its own | magazine | 8 | 7164 → 15740 | slug, rico |
| sg · Echo 12 | fictional or unsettled | inspired | magazine, pump, bullpup | 7 | 6786 → 10882 | slug, rico |
| sg · Citori 725 (MWII) | Browning, United States / Japan | its own | break-open | 5 | 2306 → 6806 | — |
| sg · .410 Ironhide | fictional or unsettled | inspired | shell by shell, lever | 7 | 2590 → 7584 | slug, rico |
| sg · Citori 725 (MW19) | Browning, United States / Japan | Citori 725 (MWII) | break-open | 5 | 2306 → 6806 | — |
| sg · SG-12 | fictional or unsettled | inspired | magazine | 7 | 8038 → 15834 | slug, rico |
| sg · Mossberg 500 | Mossberg, United States | its own | shell by shell, pump | 7 | 3564 → 8496 | slug, rico |
| sg · Remington 870 | Remington, United States | its own | shell by shell, pump | 7 | 3960 → 9772 | slug, rico |
| sg · Saiga-12 | Izhmash, Russia | its own | magazine | 10 | 5114 → 14340 | slug, rico |
| sg · SPAS-12 (MWIII) | Franchi, Italy | SPAS-12 (BOCW) | shell by shell, pump | 8 | 7934 → 16812 | slug, rico |
| sg · Mossberg 590 | Mossberg, United States | its own | shell by shell, pump | 7 | 4376 → 9080 | slug, rico |
| sg · Vepr-12 | Molot, Russia | its own | magazine | 10 | 7702 → 15856 | slug, rico |
| sg · Ithaca 37 | Ithaca, United States | its own | shell by shell, pump | 7 | 3564 → 8496 | slug, rico |
| sg · Remington 870 MCS | Remington, United States | its own | shell by shell, pump | 8 | 5010 → 10496 | slug, rico |
| sg · VLK Rogue | fictional or unsettled | inspired | shell by shell, pump | 8 | 5778 → 15170 | slug, rico |
| hg · Sang 9mm | fictional or unsettled | inspired | magazine | 5 | 5156 → 12156 | carb, rico |
| hg · Velox 5.7 | fictional or unsettled | inspired | magazine | 6 | 3434 → 6772 | carb, rico |
| hg · IWI Uzi Pro | IWI, Israel | its own | magazine | 6 | 4968 → 10204 | — |
| hg · Glock 18 | Glock, Austria | its own | magazine | 6 | 3904 → 7552 | carb, rico |
| hg · Beretta 93R (BOCW) | Beretta, Italy | its own | magazine | 6 | 4816 → 12270 | carb, rico |
| hg · Škorpion vz. 61 | Česká zbrojovka, Czechoslovakia | its own | magazine | 5 | 6426 → 16002 | — |
| hg · Beretta 93R (MW19) | Beretta, Italy | Beretta 93R (BOCW) | magazine | 6 | 4816 → 12270 | carb, rico |
| hg · Makarov PM (MW19) | Izhevsk, Soviet Union | its own | magazine | 5 | 3368 → 7232 | carb, rico |
| hg · Astaroth .57 | fictional or unsettled | inspired | cylinder | 5 | 3814 → 8268 | — |
| hg · Mojave .357 | fictional or unsettled | inspired | cylinder | 5 | 3070 → 6708 | — |
| hg · Jäger 45 | fictional or unsettled | inspired | magazine | 6 | 4538 → 9520 | carb, rico |
| hg · S&W Model 500 | Smith & Wesson, United States | its own | cylinder | 5 | 3018 → 6668 | — |
| hg · Deagle (MWII) | Magnum Research / IWI, United States / Israel | its own | magazine | 6 | 5236 → 11842 | carb, rico |
| hg · Python (BOCW) | Colt, United States | its own | cylinder | 5 | 3206 → 6656 | — |
| hg · Python (MW19) | Colt, United States | Python (BOCW) | cylinder | 5 | 3206 → 6656 | — |
| hg · Deagle (MW19) | Magnum Research / IWI, United States / Israel | Deagle (MWII) | magazine | 6 | 4480 → 9682 | carb, rico |
| hg · Krait P68 | fictional or unsettled | inspired | magazine | 6 | 4054 → 9620 | carb, rico |
| hg · PM-40 Anvil | fictional or unsettled | inspired | magazine | 6 | 3918 → 8684 | carb, rico |
| hg · CODA 9 | fictional or unsettled | original | magazine | 6 | 3430 → 6570 | — |
| hg · Makarov PM (BO6) | Izhevsk, Soviet Union | Makarov PM (MW19) | magazine | 5 | 3368 → 7232 | carb, rico |
| hg · GS45 | fictional or unsettled | inspired | magazine | 6 | 3590 → 8398 | carb, rico |
| hg · Glock 21 (MWIII) | Glock, Austria | its own | magazine | 6 | 3332 → 7190 | carb, rico |
| hg · RSh-12 | KBP, Russia | its own | cylinder | 5 | 2906 → 6680 | — |
| hg · SIG Sauer P220 | SIG Sauer, Switzerland / Germany | its own | magazine | 6 | 3010 → 6752 | carb, rico |
| hg · Glock 17 | Glock, Austria | its own | magazine | 6 | 3332 → 6964 | carb, rico |
| hg · FTAC Siege | fictional or unsettled | inspired | magazine | 5 | 5280 → 11130 | carb, rico |
| hg · TP-82 | TOZ, Soviet Union | its own | break-open | 5 | 1482 → 4518 | — |
| hg · Glock 21 (MW19) | Glock, Austria | Glock 21 (MWIII) | magazine | 6 | 3332 → 7190 | carb, rico |
| hg · Colt M1911A1 | Colt, United States | its own | magazine | 5 | 4284 → 9596 | carb, rico |
| hg · SIG Sauer P320 | SIG Sauer, United States / Germany | its own | magazine | 6 | 3898 → 8304 | carb, rico |
| ln · RPG-7 family | Bazalt, Soviet Union | its own | rocket | 0 | 6486 → 14932 | — |
| ln · CIGMA 2B | fictional or unsettled | inspired | tube | 0 | 3446 → 11118 | — |
| ln · Cigma 2 | fictional or unsettled | inspired | tube | 0 | 2866 → 8860 | — |
| ln · RPG-7 | Bazalt, Soviet Union | its own | rocket | 0 | 6262 → 14580 | — |
| ln · A.R.C. M1 | fictional or unsettled | original | tube | 0 | 3978 → 12132 | — |
| ln · Milkor MGL | Milkor, South Africa | its own | drum launcher | 0 | 4822 → 11322 | — |
| ln · AAROW 109 | fictional or unsettled | original | tube | 0 | 3002 → 8676 | — |
| ln · Stormender | fictional or unsettled | original | tube | 0 | 5712 → 14386 | — |
| ln · PILA | fictional or unsettled | inspired | tube | 0 | 3842 → 11380 | — |
| ln · Strela-P | fictional or unsettled | inspired | tube | 0 | 2714 → 9732 | — |
| ln · FGM-148 Javelin | Raytheon / Lockheed Martin, United States | its own | tube | 0 | 4564 → 15812 | — |
| ar · MK18 CQBR | Colt and others, United States | its own | magazine | 10 | 10694 → 17560 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| mk · MK12 SPR | Crane / Navy, United States | its own | magazine | 10 | 10288 → 20014 | over, split, echo |
| ar · M16A4 | Colt and others, United States | its own | magazine | 10 | 11944 → 18170 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · C7A2 | Colt Canada, Canada | its own | magazine | 10 | 11190 → 29056 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · SIG MCX Rattler | SIG Sauer, United States | its own | magazine | 10 | 7470 → 15526 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · HK G36K | Heckler & Koch, Germany | its own | magazine | 10 | 10154 → 20290 | over, split, hyper |
| ar · HK G36C | Heckler & Koch, Germany | its own | magazine | 10 | 9990 → 20814 | over, split, hyper |
| ar · AK-104 | Izhmash, Russia | its own | magazine | 10 | 5530 → 14436 | quiet, dmr, belt, breach, kodiak, over, twin |
| smg · HK MP5K | Heckler & Koch, Germany | its own | magazine | 9 | 6630 → 15314 | quiet, twin |
| smg · Mini Uzi | IMI, Israel | its own | magazine | 9 | 6094 → 13460 | twin |
| mk · FN Mk 20 SSR | FN Herstal, Belgium / United States | its own | magazine | 10 | 13818 → 24352 | over, split, echo |
| ar · HK HK416 | Heckler & Koch, Germany | its own | magazine | 10 | 11314 → 17934 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · Daewoo K2 | Daewoo / SNT Motiv, South Korea | its own | magazine | 10 | 8290 → 16636 | dmr, over, split, hyper |
| ar · Daewoo K1A | Daewoo / SNT Motiv, South Korea | its own | magazine | 10 | 7922 → 16822 | over, hyper |
| ar · Type 88 | Norinco, China | its own | magazine | 10 | 5774 → 15966 | quiet, dmr, belt, breach, kodiak, over, twin |
| mk · Q Mini Fix | Q LLC, United States | its own | magazine, bolt | 10 | 7186 → 14654 | — |
| mk · QBU-88 | Norinco, China | its own | magazine, bullpup | 9 | 8136 → 16920 | split |
| mk · SVU | TsKIB SOO, Russia | its own | magazine, bullpup | 7 | 7008 → 13018 | split |
| mk · Ruger 10-22 | Ruger, United States | its own | magazine | 8 | 2642 → 8976 | over, split, echo |
| mk · M110A1 CSASS | Heckler & Koch, Germany / United States | its own | magazine | 10 | 14138 → 24104 | over, split, echo |
| mk · Walther WA2000 | Walther, Germany | its own | magazine, bullpup | 8 | 10080 → 21436 | split |
| mk · FT300 | fictional or unsettled | its own | clip, bolt | 5 | 5070 → 13012 | scout, echo |
| sn · Mjolnir ASR | fictional or unsettled | its own | magazine | 10 | 11420 → 24898 | scout, echo |
| sn · JG-90 | fictional or unsettled | its own | magazine, bolt | 8 | 7148 → 17474 | scout, echo |
| sn · AI AWM | Accuracy International, United Kingdom | its own | magazine, bolt | 8 | 7352 → 17908 | scout, echo |
| sn · Serbu BFG-50 | Serbu, United States | its own | clip, bolt | 8 | 7634 → 17624 | scout, echo |
| sn · Sako TRG-42 | Sako, Finland | its own | magazine, bolt | 10 | 8296 → 21032 | scout, echo |
| sn · PGM Hecate II | PGM Précision, France | its own | magazine, bolt | 10 | 7826 → 20052 | scout, echo |
| sn · FN Ballista | FN Herstal / Unique Alpine, Belgium | its own | magazine, bolt | 10 | 14480 → 25178 | scout, echo |
| sn · DSR-50 | DSR-Precision, Germany | its own | magazine, bolt | 6 | 7494 → 17004 | echo |
| sn · VKS Vykhlop | TsKIB SOO, Russia | its own | magazine, bolt | 6 | 6658 → 16558 | echo |
| lmg · MG3 KWS | Rheinmetall, Germany | its own | belt | 10 | 21942 → 37572 | assault, cyclone |
| lmg · M1918A2 BAR | Browning design, United States | its own | magazine | 8 | 5660 → 13900 | assault, cyclone |
| lmg · RPK-16 | Kalashnikov Concern, Russia | its own | magazine | 10 | 11218 → 21458 | assault, cyclone |
| lmg · RPK-12 | Kalashnikov Concern, Russia | its own | magazine | 10 | 9888 → 20260 | assault, cyclone |
| lmg · KORD-R | Degtyarev plant, Russia | its own | magazine | 9 | 7574 → 17636 | assault |
| lmg · HK MG4 | Heckler & Koch, Germany | its own | belt | 10 | 16472 → 35612 | assault, cyclone |
| lmg · KAC ChainSAW | Knight's Armament, United States | its own | belt | 9 | 15052 → 31220 | assault, cyclone |
| lmg · MG80 | fictional or unsettled | its own | belt | 10 | 11774 → 26606 | assault, cyclone |
| smg · M3A1 | General Motors, United States | its own | magazine | 8 | 3862 → 9964 | twin |
| smg · MGV-176 | Gorenje, Slovenia | its own | magazine | 8 | 3318 → 9720 | — |
| smg · OTs-126 | TsKIB SOO, Russia | its own | magazine | 8 | 7092 → 11880 | — |
| smg · SMX-9 | fictional or unsettled | its own | magazine | 9 | 6390 → 14138 | quiet |
| smg · RAMA 1130 | fictional or unsettled | its own | magazine | 7 | 4278 → 9270 | — |
| smg · FIVE-0 | fictional or unsettled | its own | magazine | 10 | 7422 → 15902 | quiet |
| smg · Arm Pistol | Bushmaster, United States | its own | magazine | 7 | 3546 → 8566 | — |
| smg · Coilgun | fictional or unsettled | its own | magazine | 7 | 7148 → 18490 | — |
| sg · SSG-410 | Henry, United States | its own | shell by shell, lever | 7 | 2586 → 7684 | slug, rico |
| sg · Kel-Tec KSG | Kel-Tec, United States | its own | shell by shell, pump | 6 | 6050 → 11734 | — |
| sg · KS-23M | TOZ, Soviet Union | its own | shell by shell, pump | 8 | 4522 → 11126 | slug, rico |
| sg · Stevens DB | Stevens, United States | its own | break-open | 5 | 2058 → 6082 | — |
| sg · Beretta DT11 | Beretta, Italy | its own | break-open | 5 | 2482 → 6918 | — |
| sg · SCX-12 | fictional or unsettled | its own | magazine | 10 | 11082 → 20176 | slug, rico |
| hg · FN Five-seveN | FN Herstal, Belgium | its own | magazine | 6 | 3678 → 8128 | carb, rico |
| hg · USFA ZiP 22 | USFA, United States | its own | magazine | 5 | 2522 → 5926 | — |
| hg · AMT Automag III | AMT, United States | its own | magazine | 5 | 2642 → 6012 | carb, rico |
| hg · LAR Grizzly | L.A.R., United States | its own | magazine | 5 | 4432 → 9876 | carb, rico |
| hg · GSh-18 | KBP, Russia | its own | magazine | 6 | 3002 → 6906 | carb, rico |
| hg · MBA Gyrojet | MB Associates, United States | its own | magazine | 5 | 2130 → 5438 | — |
| hg · AF2011-A1 | Arsenal Firearms, Italy | its own | magazine | 6 | 8328 → 18652 | — |
| hg · MP-412 REX | Izhevsk, Russia | its own | cylinder | 5 | 3226 → 7036 | — |
| hg · Mateba 6 Unica | Mateba, Italy | its own | cylinder | 5 | 2970 → 6584 | — |
| hg · 1858 New Army | Remington, United States | its own | cylinder | 5 | 3306 → 7208 | — |
| hg · Redhawk 44 | Ruger, United States | its own | cylinder | 5 | 3146 → 6620 | — |
| hg · Taurus Judge | Taurus, Brazil | its own | cylinder | 5 | 3014 → 6648 | — |
| hg · Thunder 50 | Triple Action, United States | its own | break-open | 4 | 1714 → 4906 | — |
| hg · SASS 308 | fictional or unsettled | its own | break-open | 4 | 2396 → 7898 | — |
| hg · MTs-569 | TsKIB SOO, Russia | its own | cylinder | 5 | 4994 → 9054 | — |
| ln · M79 | Springfield Armory, United States | its own | break-open | 0 | 2066 → 6126 | — |
| ar · C8A3 | Colt Canada, Canada | its own | magazine | 10 | 10190 → 17444 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · C25 | Colt Canada, Canada | its own | magazine | 10 | 9182 → 16572 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · M231 | Colt, United States | its own | magazine | 10 | 8070 → 16834 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| lmg · LSV M-04 | fictional or unsettled | its own | magazine | 9 | 7406 → 21054 | assault, cyclone |
| smg · Colt 633 | Colt, United States | its own | magazine | 10 | 6982 → 20268 | quiet |
| lmg · M27 IAR | Heckler & Koch, Germany / United States | its own | magazine | 10 | 12590 → 19994 | assault, cyclone |
| ar · HK M38A7 | Heckler & Koch, Germany | its own | magazine | 10 | 10810 → 18216 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| mk · M28 GDMR | Heckler & Koch, Germany / United States | its own | magazine | 10 | 13202 → 18772 | over, split, echo |
| mk · PL8 | fictional or unsettled | its own | magazine | 8 | 9820 → 19200 | over, split, echo |
| smg · PDC-45 | fictional or unsettled | its own | magazine | 9 | 8154 → 18114 | quiet |
| ar · L85A2 | Royal Ordnance / HK, United Kingdom | its own | magazine, bullpup | 9 | 7742 → 14642 | hyper |
| ar · L22A2 | Royal Ordnance / HK, United Kingdom | its own | magazine, bullpup | 8 | 5542 → 10908 | hyper |
| ar · EF88 | Lithgow Arms / Thales, Australia | its own | magazine | 8 | 5984 → 9778 | hyper |
| ar · AK-15 | Kalashnikov Concern, Russia | its own | magazine | 10 | 10098 → 18578 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · AK-19 | Kalashnikov Concern, Russia | its own | magazine | 10 | 9734 → 17750 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · VHS-D2 | HS Produkt, Croatia | its own | magazine, bullpup | 8 | 5908 → 11070 | hyper |
| lmg · M60E6 | Saco / US Ordnance, United States | its own | belt | 9 | 23164 → 43668 | assault, cyclone |
| lmg · FN HAMR | FN Herstal, Belgium / United States | its own | magazine | 10 | 13834 → 25426 | assault, cyclone |
| lmg · RPK-74 | Kalashnikov design, Soviet Union | its own | magazine | 10 | 6328 → 17068 | assault, cyclone |
| lmg · FALO 50.41 | FN Herstal, Belgium | its own | magazine | 10 | 8770 → 21332 | assault, cyclone |
| br · SA58 SPR | DS Arms, United States | its own | magazine | 10 | 9444 → 19300 | over, split |
| lmg · MG 42 | Mauser and others, Germany | its own | belt | 10 | 15694 → 32838 | assault, cyclone |
| mk · VSS Vintorez | TsNIITochMash, Soviet Union | its own | magazine | 7 | 6258 → 15922 | over, split, echo |
| mk · M21 | Springfield Armory, United States | its own | magazine | 8 | 6576 → 16140 | over, split, echo |
| sg · Serbu Super-Shorty | Serbu, United States | its own | shell by shell, pump | 5 | 3334 → 7978 | slug, rico |
| sg · Ithaca Stakeout | Ithaca, United States | its own | shell by shell, pump | 6 | 3290 → 7550 | slug, rico |
| mk · Obrez | home-made, Russia | its own | clip, bolt | 7 | 2902 → 9654 | — |
| sn · AI AWS | Accuracy International, United Kingdom | its own | magazine, bolt | 7 | 7176 → 18020 | scout, echo |
| sn · SFG 50 | fictional or unsettled | its own | clip, bolt | 7 | 6018 → 13748 | echo |
| lmg · M249 STANAG | FN Herstal, Belgium | its own | magazine | 10 | 12072 → 25204 | assault, cyclone |
| lmg · MCR STANAG | FightLite, United States | its own | magazine | 10 | 12106 → 20048 | assault, cyclone |
| ar · Stoner 63A | Cadillac Gage, United States | its own | magazine | 10 | 5672 → 12052 | over, hyper |
| sn · R700 Chassis | Remington, United States | its own | magazine, bolt | 10 | 9364 → 18326 | scout, echo |
| mk · Mosin AA9130 | Tula / Izhevsk, Russia | its own | magazine, bolt | 8 | 5814 → 16334 | echo |
| sg · Remington 870 DM | Remington, United States | its own | magazine, pump | 8 | 4244 → 9768 | slug, rico |
| sg · Akita Akimbo | fictional or unsettled | its own | magazine | 1 | 11980 → 26952 | — |
| mk · SKS-M | Simonov design, Soviet Union / China | its own | magazine | 8 | 4020 → 10192 | over, split, echo |
| ar · Hornbill KR6 | fictional or unsettled | original | magazine | 6 | 6290 → 13416 | — |
| smg · Stormcell V | fictional or unsettled | original | magazine | 5 | 6486 → 17918 | — |
| mk · Needlework S7 | fictional or unsettled | original | magazine | 5 | 8164 → 20254 | — |
| sn · Longwave X9 | fictional or unsettled | original | magazine | 3 | 9382 → 27896 | — |
| sg · Coupler 12 | fictional or unsettled | original | shell by shell, pump | 5 | 7304 → 20806 | — |
| ar · Monsoon A3 | fictional or unsettled | original | magazine | 8 | 6934 → 16358 | — |
| ar · Ionfall C11 | fictional or unsettled | original | magazine | 3 | 8386 → 22610 | — |
| ar · Whisperline S4 | fictional or unsettled | original | magazine | 2 | 6622 → 13452 | — |
| ar · Sleeper 47 | fictional or unsettled | original | magazine | 8 | 6230 → 16860 | — |
| smg · Tuktuk 9R | fictional or unsettled | original | magazine | 6 | 6798 → 13852 | — |
| smg · Gecko PD5 | fictional or unsettled | original | magazine | 5 | 4924 → 10244 | — |
| smg · Mantis S2 | fictional or unsettled | original | magazine | 3 | 6388 → 14428 | — |
| br · Banyan BR8 | fictional or unsettled | original | magazine | 9 | 9720 → 22410 | — |
| br · Lodestone G7 | fictional or unsettled | original | magazine | 5 | 6982 → 20096 | — |
| lmg · Buffalo 80 | fictional or unsettled | original | belt | 7 | 17246 → 42112 | — |
| lmg · Sunder L20 | fictional or unsettled | original | magazine | 3 | 9602 → 28390 | — |
| lmg · Mekong H9 | fictional or unsettled | original | magazine | 7 | 4602 → 14066 | — |
| mk · Heron DM4 | fictional or unsettled | original | magazine | 6 | 5942 → 13572 | — |
| mk · Fathom G3 | fictional or unsettled | original | magazine | 3 | 8292 → 17428 | — |
| sn · Kestrel LR1 | fictional or unsettled | original | magazine, bolt | 6 | 8774 → 17888 | — |
| sn · Signalman 12 | fictional or unsettled | original | magazine, bolt | 4 | 13450 → 35298 | — |
| sg · Arcspread E6 | fictional or unsettled | original | magazine | 4 | 6362 → 17316 | — |
| sg · Flock S3 | fictional or unsettled | original | magazine | 3 | 10018 → 21648 | — |
| hg · Sparrow P9 | fictional or unsettled | original | magazine | 5 | 2894 → 7794 | — |
| hg · Lantern E2 | fictional or unsettled | original | magazine | 1 | 3638 → 11126 | — |
| hg · Stubb 50 | fictional or unsettled | original | cylinder | 3 | 4262 → 9592 | — |
| ln · Tidewall W1 | fictional or unsettled | original | magazine | 0 | 5462 → 15854 | — |
| ln · Switchyard G3 | fictional or unsettled | original | magazine | 0 | 6304 → 15474 | — |
| ln · Swarm M6 | fictional or unsettled | original | magazine | 0 | 8662 → 17428 | — |
| ar · Twinrail H2 | fictional or unsettled | original | magazine | 6 | 8158 → 19578 | — |
| br · Estuary R4 | fictional or unsettled | original | magazine | 5 | 7686 → 15174 | — |
| ar · Shuttle K2 | fictional or unsettled | original | magazine | 8 | 6174 → 15032 | — |
| ar · Taphan B7 | fictional or unsettled | original | magazine | 5 | 5094 → 13066 | — |
| smg · Static M3 | fictional or unsettled | original | magazine | 3 | 7726 → 20140 | — |
| sn · Relay L5 | fictional or unsettled | original | magazine | 7 | 8880 → 17854 | — |
| ln · Undertow G1 | fictional or unsettled | original | magazine | 0 | 6578 → 14124 | — |
