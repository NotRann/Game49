# The weapon remaster: what was done, gun by gun

Version 4.06. All weapons in this game are drawn by code from measured outlines (`arsenal/src/forge.js` and the model files), so the remaster was made in the way pieces are drawn. It reaches every gun at once, and no gun was replaced by another one's shape.

## What changed in the models

| Before | Now |
|---|---|
| Corners of every outline were sharp | Each corner is run round with an arc. How large depends on the part: 15 mm on stocks and grips, about 5 mm on handguards and magazines, 3 mm on receivers, 1 mm on sights |
| Edges of thick parts were one or two flat facets | Two to five steps, shaded so that flat sides stay flat and only the edge turns |
| Tubes, pins and barrels ended in a sharp disc | Turned ends with a narrow broken edge that shows bare metal |
| Tubes had 18 to 40 sides, rings and wires 7 to 22 | 24 to 48 sides close up |
| Plastic had a coarse grain | About twice as fine |
| The bolt in its port was bright steel | Oiled steel in the shade |
| Flat sides were bare | Screw heads, parting lines, pressed fields and a small engraving (calibre and a number; the kit and its invented maker when one is fitted), only where the side is free. Close up on a computer only |
| Trigger guards were round wire | A bent strap of metal |
| Magazines had plain bars | Ribs with bevelled ends, folded seams, a catch in the floorplate |
| CETME Model L had a bright green handguard on an olive gun | Olive like the rest |

What stayed: every outline, proportion, mechanism, sight line, attachment point, internal id and saved build.

## What was **not** done

- No gun was drawn again from scratch. Proportions are those of the earlier models.
- No lettering of real makers was added. The engraving shows the calibre and a made-up number.
- No separate animation set was made for this version. Reloading, jams, inspection and switching already follow each gun's own mechanism and the place of its real parts, and that work was kept.

## Cost

Average of all guns and launchers, factory form, measured by counting triangles:

| Distance | Before | Now |
|---|---|---|
| In your hands on a computer, and in the Gunsmith | 7,966 | 18,433 |
| In your hands on a phone | 5,154 | 9,142 |
| In other players' hands | 5,154 | 4,530 |

Separate draws per gun: 19 on phones and for other players, as before; 21.6 close up on a computer (the engraving and the recesses). Putting one gun together took 40 ms close up and 13 to 19 ms otherwise on the test machine without a graphics card. Real frame rates were not measured on any phone or computer.

## How it was checked

- Pictures of all guns and launchers were made and looked at one by one for holes, floating pieces and wrong colours. One wrong colour was found and corrected (CETME Model L).
- Every entry below is built by the program that made this table.
- The tests of the Gunsmith, reloading, sights, camouflage, sounds and the match were run again (see the end of `ARENA_FPS_AFTERMARKET.md`).

## Audit

"Model": *its own* was drawn for this gun; *inspired* follows a real design under an invented name; *original* is invented; *shared* uses the model of the same gun from another entry. "Shared slots" are the ordinary attachment slots that have at least one fitting part. "Kits" are explained in `ARENA_FPS_AFTERMARKET.md`. Every entry got the refinement above; none is marked for a complete redraw.

<!-- table -->

| Internal id (also the name shown) | Real counterpart | Model | Loading | Shared slots | Triangles close up | Kits |
|---|---|---|---|---|---|---|
| ar · FN F2000 Tactical | FN Herstal, Belgium | its own | magazine, bullpup | 8 | 4876 → 12288 | split, hyper |
| ar · FAMAS Valorisé | GIAT / Nexter, France | its own | magazine, bullpup | 9 | 7766 → 20556 | hyper |
| ar · TR-76 Geist | fictional or unsettled | inspired | magazine, bullpup | 9 | 7574 → 14836 | hyper |
| ar · SIG SG 550 | SIG, Switzerland | its own | magazine | 10 | 6398 → 18278 | over, hyper |
| ar · OTs-14 Groza | TsKIB SOO, Russia | its own | magazine, bullpup | 8 | 5676 → 17438 | hyper |
| ar · QBZ-95 | Norinco, China | its own | magazine, bullpup | 9 | 7234 → 18552 | hyper |
| ar · FAMAS F1 | MAS, France | its own | magazine, bullpup | 9 | 6670 → 19828 | hyper |
| ar · ShAK-12 | TsKIB SOO, Russia | its own | magazine, bullpup | 9 | 5914 → 16570 | hyper |
| ar · IWI Tavor CTAR-21 | IWI, Israel | its own | magazine, bullpup | 8 | 7038 → 15930 | hyper |
| ar · Hyeon Burst | fictional or unsettled | original | magazine | 7 | 12144 → 26990 | hyper |
| ar · DS20 Mirage | fictional or unsettled | inspired | magazine | 10 | 8730 → 21072 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · ArmaLite AR-18 | ArmaLite, United States | its own | magazine | 10 | 7246 → 18222 | dmr, over, split, hyper |
| ar · M16A3 | Colt and others, United States | its own | magazine | 10 | 9556 → 29342 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · FAMAS G2 FELIN | GIAT / Nexter, France | its own | magazine, bullpup | 8 | 7356 → 20562 | hyper |
| ar · AN-94 (MW19) | Izhmash, Russia | its own | magazine | 10 | 6566 → 18244 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · Axion | fictional or unsettled | original | magazine | 10 | 7884 → 16256 | over, hyper |
| ar · Cronen Osprey | fictional or unsettled | original | magazine | 10 | 9070 → 21900 | over, hyper |
| ar · SIG MCX (BO7) | SIG Sauer, United States | its own | magazine | 10 | 8574 → 17534 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · MXR-17 | fictional or unsettled | inspired | magazine | 10 | 11018 → 22828 | over, hyper |
| ar · Peacekeeper Mk1 | fictional or unsettled | inspired | magazine | 10 | 8190 → 17870 | over, hyper |
| ar · EGRT-17 | fictional or unsettled | original | magazine | 10 | 7306 → 18514 | hyper |
| ar · Maddox RFB | fictional or unsettled | inspired | magazine, bullpup | 9 | 7026 → 15408 | hyper |
| ar · X9 Maverick | fictional or unsettled | inspired | magazine | 8 | 4502 → 10372 | hyper |
| ar · MK35 ISR | fictional or unsettled | inspired | magazine | 10 | 11626 → 20410 | over, hyper |
| ar · TKB-022PM | TsKIB SOO, G. Korobov, Soviet Union | its own | magazine | 8 | 3030 → 8780 | hyper |
| ar · AN-94 (MWIII) | Izhmash, Russia | AN-94 (MW19) | magazine | 10 | 6566 → 17144 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · HK G36 | Heckler & Koch, Germany | its own | magazine | 10 | 11258 → 24066 | over, split, hyper |
| ar · QBZ-97 | Norinco, China | its own | magazine, bullpup | 9 | 7278 → 18588 | hyper |
| ar · Remington ACR | Remington / Bushmaster, United States | its own | magazine | 10 | 9560 → 19098 | dmr, over, split, hyper |
| ar · BAL-27 | fictional or unsettled | original | magazine, bullpup | 9 | 7142 → 14970 | hyper |
| ar · M4A1 Block III | Colt and others, United States | its own | magazine | 10 | 9482 → 19356 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · FN SCAR-L | FN Herstal, Belgium / United States | its own | magazine | 10 | 12402 → 24714 | dmr, over, split, hyper |
| ar · HK HK93A2 / HK33 | Heckler & Koch, Germany | its own | magazine | 10 | 6350 → 16028 | over, hyper |
| ar · Steyr AUG A3 | Steyr, Austria | its own | magazine | 7 | 6710 → 15878 | hyper |
| ar · AAC Honey Badger | Advanced Armament, United States | its own | magazine | 9 | 7750 → 16634 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · B&T APC556 | B&T, Switzerland | its own | magazine | 10 | 7054 → 15002 | over, split, hyper |
| ar · SIG MCX (MWII) | SIG Sauer, United States | SIG MCX (BO7) | magazine | 10 | 8574 → 17174 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · Colt Model 723 | Colt and others, United States | its own | magazine | 10 | 8138 → 24736 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · HK HK433 | Heckler & Koch, Germany | its own | magazine | 10 | 8570 → 18176 | dmr, over, split, hyper |
| ar · Colt M4A1 | Colt and others, United States | its own | magazine | 10 | 9770 → 18820 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · SIG MCX (MW19) | SIG Sauer, United States | SIG MCX (BO7) | magazine | 10 | 8574 → 17906 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · IWI Galil ACE | IWI, Israel | its own | magazine | 10 | 8938 → 18998 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · SIG SG 551 | SIG, Switzerland | its own | magazine | 10 | 7034 → 17242 | over, hyper |
| ar · VX Compact | fictional or unsettled | original | magazine | 9 | 6946 → 15730 | over, hyper |
| ar · AK-105 | Izhmash, Russia | its own | magazine | 10 | 5530 → 15820 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · AKS-74U | Izhmash / Tula, Soviet Union | its own | magazine | 10 | 6162 → 17166 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · HS Produkt VHS-K2 | HS Produkt, Croatia | its own | magazine, bullpup | 8 | 5820 → 12868 | split, hyper |
| ar · M13C | fictional or unsettled | inspired | magazine | 10 | 7370 → 16266 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · CETME Model L | CETME, Spain | its own | magazine | 10 | 5878 → 14436 | over, hyper |
| ar · AS Val | TsNIITochMash, Soviet Union | its own | magazine | 9 | 6018 → 16984 | over, hyper |
| ar · Han 86 | fictional or unsettled | original | magazine | 10 | 6658 → 15128 | over, hyper |
| sg · Warlord | fictional or unsettled | inspired | shell by shell, pump | 6 | 9626 → 21582 | gravity |
| ar · AK-12K | Kalashnikov Concern, Russia | its own | magazine | 10 | 10098 → 20294 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · AK-74N | Izhmash, Soviet Union | its own | magazine | 10 | 5770 → 17158 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · FG 42 | Rheinmetall, Germany | its own | magazine | 10 | 14864 → 24690 | over, hyper |
| ar · CZ 805 BREN A2 | Česká zbrojovka, Czechia | its own | magazine | 10 | 10354 → 20092 | dmr, over, split, hyper |
| ar · STG44 | Haenel, Germany | its own | magazine | 10 | 4946 → 13628 | over, hyper |
| ar · AK-103 | Izhmash, Russia | its own | magazine | 10 | 5866 → 17360 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · Galil ACE | IWI, Israel | its own | magazine | 10 | 8762 → 18882 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · FN FAL | FN Herstal, Belgium | its own | magazine | 10 | 7998 → 21144 | dmr, over, hyper |
| ar · FN SCAR-H | FN Herstal, Belgium / United States | its own | magazine | 10 | 12802 → 25106 | dmr, over, split, hyper |
| ar · AK-47 | Kalashnikov design, Soviet Union | its own | magazine | 10 | 5318 → 16676 | quiet, dmr, belt, breach, kodiak, over, twin |
| br · SIG MCX-SPEAR | SIG Sauer, United States | its own | magazine | 9 | 9478 → 18074 | pdw, quiet, dmr, belt, breach, monster, cyclone, over, split |
| br · Patriot XMR | fictional or unsettled | inspired | magazine | 10 | 10814 → 21502 | over, split |
| br · ACR .450 | Remington / Bushmaster, United States | its own | magazine | 10 | 9768 → 21466 | dmr, over, split |
| br · CZ BREN 2 BR | Česká zbrojovka, Czechia | its own | magazine | 10 | 11058 → 21004 | dmr, over, split |
| br · Beretta ARX200 | Beretta, Italy | its own | magazine | 10 | 10518 → 20148 | over, split |
| br · HCAR | Ohio Ordnance Works, United States | its own | magazine | 10 | 12658 → 21952 | over, split |
| br · HK HK91A2 | Heckler & Koch, Germany | its own | magazine | 10 | 6350 → 15612 | over, split |
| br · M14 | Springfield Armory, United States | its own | magazine | 8 | 4272 → 14188 | over, split |
| br · FN SCAR-H | FN Herstal, Belgium / United States | FN SCAR-H | magazine | 10 | 12802 → 25122 | dmr, over, split |
| br · FTAC Recon | fictional or unsettled | inspired | magazine | 10 | 8662 → 18364 | over, split |
| br · Cronen Squall | fictional or unsettled | inspired | magazine, bullpup | 9 | 9358 → 18858 | split |
| smg · PPSh-41 | Shpagin design, Soviet Union | its own | magazine | 8 | 5622 → 11572 | twin |
| smg · Wz. 55 Striga | fictional or unsettled | inspired | magazine | 8 | 3062 → 7924 | phantom, wild |
| smg · CMMG Four Six | CMMG, United States | its own | magazine | 10 | 8430 → 17874 | quiet, phantom |
| smg · Bizon (MWII) | Izhmash, Russia | its own | magazine | 7 | 5702 → 15582 | — |
| smg · Bizon (BOCW) | Izhmash, Russia | Bizon (MWII) | magazine | 7 | 5702 → 15578 | — |
| smg · Bizon (MW19) | Izhmash, Russia | Bizon (MWII) | magazine | 7 | 5702 → 15582 | — |
| smg · Dravec 45 | fictional or unsettled | inspired | magazine | 10 | 8002 → 17026 | quiet, phantom |
| smg · Ryden 45K | fictional or unsettled | inspired | magazine | 10 | 6238 → 13574 | quiet, phantom |
| smg · REV-46 | fictional or unsettled | inspired | magazine | 10 | 6758 → 15858 | phantom |
| smg · Sturmwolf 45 | fictional or unsettled | inspired | magazine | 10 | 7134 → 16758 | quiet, phantom |
| smg · HK UMP45 | Heckler & Koch, Germany | its own | magazine | 10 | 8956 → 21258 | quiet, phantom, twin |
| smg · Beretta PMX | Beretta, Italy | its own | magazine | 10 | 5978 → 14892 | phantom, rico |
| smg · B&T APC45 | B&T, Switzerland | its own | magazine | 10 | 5842 → 14226 | phantom, rico, hyper |
| smg · Lachmann Shroud | fictional or unsettled | inspired | magazine | 8 | 7902 → 21792 | phantom |
| smg · Milano 821 | fictional or unsettled | inspired | magazine | 8 | 5038 → 13878 | phantom |
| smg · KSP 45 | fictional or unsettled | original | magazine | 10 | 7290 → 17700 | quiet, phantom |
| smg · LWRC SMG-45 | LWRC, United States | its own | magazine | 10 | 7818 → 16766 | quiet, phantom |
| smg · Gremlin | fictional or unsettled | inspired | magazine | 8 | 4224 → 8356 | phantom, wild |
| smg · Kogot-7 | fictional or unsettled | inspired | magazine | 8 | 5398 → 10772 | phantom, wild |
| smg · Kel-Tec P50 | Kel-Tec, United States | its own | magazine | 8 | 7096 → 14642 | phantom, wild |
| smg · Vector (MWII) | KRISS, United States / Switzerland | its own | magazine | 10 | 10968 → 25102 | phantom, rico, hyper |
| smg · Ingram MAC-10 | Military Armament Corporation, United States | its own | magazine | 7 | 7258 → 20048 | phantom, twin |
| smg · OTs-9 | TsKIB SOO, Russia | its own | magazine | 7 | 4910 → 14324 | phantom, wild |
| smg · LAPA SM Modelo 3 | LAPA, Brazil | its own | magazine, bullpup | 9 | 3700 → 10722 | phantom, wild |
| smg · Intratec TEC-9 | Intratec, United States | its own | magazine | 7 | 5444 → 13936 | phantom, wild |
| smg · IMI Uzi (MW19) | IMI, Israel | its own | magazine | 9 | 7842 → 15806 | twin |
| smg · Vector (MW19) | KRISS, United States / Switzerland | Vector (MWII) | magazine | 10 | 10968 → 24146 | phantom, rico, hyper |
| smg · ISO Nightshade | fictional or unsettled | inspired | magazine | 9 | 8238 → 18908 | phantom, wild |
| smg · MPC-25 | fictional or unsettled | inspired | magazine | 9 | 6382 → 10332 | phantom, wild |
| smg · Razor 9mm | fictional or unsettled | inspired | magazine, bullpup | 9 | 8518 → 15068 | phantom, wild |
| smg · RK-9 | fictional or unsettled | inspired | magazine | 10 | 7198 → 16310 | quiet, phantom |
| smg · HK MP5 (BO6) | Heckler & Koch, Germany | its own | magazine | 10 | 6568 → 17846 | quiet, phantom, twin |
| smg · IWI Uzi Pro | IWI, Israel | its own | magazine | 8 | 5566 → 11402 | twin |
| smg · CMMG MkG | CMMG, United States | its own | magazine | 10 | 8542 → 18868 | quiet, phantom |
| smg · IMI Uzi (MWIII) | IMI, Israel | IMI Uzi (MW19) | magazine | 9 | 7842 → 15798 | twin |
| smg · CZ EVO 3 (MWIII) | Česká zbrojovka, Czechia | its own | magazine | 10 | 9504 → 18828 | quiet, phantom, rico, hyper |
| smg · HK UMP9 | Heckler & Koch, Germany | its own | magazine | 10 | 8908 → 20526 | quiet, phantom, twin, rico, hyper |
| smg · Tavor 9mm | IWI, Israel | its own | magazine, bullpup | 8 | 7170 → 16774 | phantom, wild |
| smg · MX9 | fictional or unsettled | inspired | magazine | 7 | 8030 → 17282 | phantom, wild |
| smg · HK MP7 (MWII) | Heckler & Koch, Germany | its own | magazine | 8 | 7120 → 14578 | phantom, rico, hyper |
| smg · HK MP5 (MWII) | Heckler & Koch, Germany | HK MP5A3 | magazine | 10 | 7028 → 18322 | quiet, phantom, twin |
| smg · AR-57 | AR57 LLC, United States | its own | magazine | 10 | 11414 → 20716 | quiet, phantom, hyper |
| smg · SIG Sauer MPX | SIG Sauer, United States | its own | magazine | 10 | 7410 → 16686 | quiet, phantom, rico, hyper |
| smg · ISO 9mm | fictional or unsettled | inspired | magazine | 10 | 6098 → 14670 | quiet, phantom |
| smg · AKS-74U | Izhmash / Tula, Soviet Union | AKS-74U | magazine | 10 | 6162 → 17182 | phantom |
| smg · LC10 | fictional or unsettled | original | magazine | 10 | 7882 → 19472 | phantom, wild |
| smg · HK MP5A3 | Heckler & Koch, Germany | its own | magazine | 10 | 7028 → 18618 | quiet, phantom, twin |
| smg · CZ EVO 3 (MW19) | Česká zbrojovka, Czechia | CZ EVO 3 (MWIII) | magazine | 10 | 9504 → 18680 | quiet, phantom, rico, hyper |
| smg · B&T APC9 | B&T, Switzerland | its own | magazine | 10 | 5882 → 13322 | quiet, phantom, rico, hyper |
| smg · X-58 Nyx | fictional or unsettled | original | magazine | 8 | 5914 → 12838 | phantom, hyper |
| smg · Carbon 57 | fictional or unsettled | inspired | magazine | 6 | 2856 → 9124 | phantom, hyper |
| smg · CZ EVO 3 | Česká zbrojovka, Czechia | CZ EVO 3 (MWIII) | magazine | 10 | 9504 → 19188 | quiet, phantom, rico, hyper |
| smg · B&T MP9-N | B&T, Switzerland | its own | magazine | 8 | 5348 → 13868 | phantom, rico, hyper |
| smg · PP-19 Vityaz | Izhmash, Russia | its own | magazine | 10 | 5850 → 16586 | quiet, phantom, twin |
| smg · FN P90 (MWII) | FN Herstal, Belgium | its own | magazine | 7 | 3708 → 12860 | phantom, rico, hyper |
| smg · Steyr AUG A3 | Steyr, Austria | its own | magazine | 7 | 6842 → 15970 | phantom, wild |
| smg · FN P90 (MW19) | FN Herstal, Belgium | FN P90 (MWII) | magazine | 7 | 3708 → 13276 | phantom, rico, hyper |
| smg · HK MP7 (MW19) | Heckler & Koch, Germany | HK MP7 (MWII) | magazine | 8 | 7120 → 14546 | phantom, rico, hyper |
| lmg · APOC-338 | fictional or unsettled | inspired | belt | 10 | 16978 → 37972 | assault, cyclone |
| lmg · MK.78 | fictional or unsettled | inspired | belt | 9 | 16970 → 35592 | assault, cyclone |
| lmg · Type 73 | North Korea | its own | belt | 8 | 17264 → 43486 | assault, cyclone |
| lmg · XM325 | fictional or unsettled | inspired | belt, bullpup | 9 | 18400 → 37594 | — |
| lmg · Mammoth | fictional or unsettled | inspired | belt | 10 | 20768 → 41492 | assault |
| lmg · PU-21 | fictional or unsettled | inspired | belt | 10 | 20346 → 41872 | assault, cyclone |
| lmg · GPMG-7 | fictional or unsettled | original | belt | 10 | 15564 → 35122 | assault, cyclone |
| lmg · Feng 82 | fictional or unsettled | inspired | belt | 8 | 17012 → 38332 | assault, cyclone |
| lmg · PKP Pecheneg | Degtyarev plant, Russia | its own | belt | 8 | 20460 → 44760 | assault, cyclone |
| lmg · TAQ Eradicator | fictional or unsettled | inspired | belt | 10 | 17210 → 37074 | assault, cyclone |
| lmg · TAQ Evolvere | fictional or unsettled | inspired | belt | 10 | 17454 → 37272 | assault, cyclone |
| lmg · IWI Negev NG7 | IWI, Israel | its own | belt | 10 | 19160 → 39980 | assault, cyclone |
| lmg · RPD | Degtyarev design, Soviet Union | its own | belt | 10 | 16866 → 38240 | assault, cyclone |
| lmg · M60 | Saco / US Ordnance, United States | its own | belt | 10 | 22916 → 44188 | assault, cyclone |
| lmg · CETME Ameli | CETME, Spain | its own | belt | 10 | 17592 → 37556 | assault, cyclone |
| lmg · PKM | Degtyarev plant, Russia | its own | belt | 8 | 18804 → 42068 | assault, cyclone |
| lmg · Rheinmetall MG5 | Heckler & Koch, Germany | its own | belt | 10 | 16912 → 38342 | assault, cyclone |
| lmg · MG 34 | Rheinmetall / Mauser, Germany | its own | belt | 10 | 22676 → 43926 | assault, cyclone |
| lmg · FN Minimi / M249 | FN Herstal, Belgium | its own | belt | 10 | 21480 → 45140 | assault, cyclone |
| lmg · FiNN LMG | fictional or unsettled | inspired | belt | 10 | 20292 → 39984 | assault, cyclone |
| lmg · RAAL MG | fictional or unsettled | inspired | belt | 10 | 17984 → 40034 | assault, cyclone |
| lmg · Sokol 545 | fictional or unsettled | inspired | magazine | 10 | 10798 → 25270 | assault, cyclone |
| lmg · XMG | fictional or unsettled | original | belt | 9 | 17578 → 37052 | assault, cyclone |
| lmg · QBZ-97 LSW | Norinco, China | its own | magazine, bullpup | 9 | 9750 → 22348 | — |
| lmg · HK MG36 (MWIII) | Heckler & Koch, Germany | its own | magazine | 10 | 16370 → 31418 | assault, cyclone |
| lmg · Kastov LSW | fictional or unsettled | inspired | magazine | 10 | 10330 → 21784 | assault, cyclone |
| lmg · Steyr AUG HBAR | Steyr, Austria | its own | magazine | 7 | 5014 → 16978 | — |
| lmg · FightLite MCR | FightLite, United States | its own | belt | 10 | 23086 → 42628 | assault, cyclone |
| lmg · RPK | Kalashnikov design, Soviet Union | its own | magazine | 10 | 5992 → 18376 | assault, cyclone |
| lmg · RAPP H | fictional or unsettled | inspired | belt | 10 | 13046 → 29410 | assault, cyclone |
| lmg · Stoner 63 | Cadillac Gage, United States | its own | belt | 10 | 16620 → 37740 | assault, cyclone |
| lmg · L86A2 | Royal Ordnance / HK, United Kingdom | its own | magazine, bullpup | 9 | 6654 → 14964 | — |
| lmg · HK MG36 (MW19) | Heckler & Koch, Germany | HK MG36 (MWIII) | magazine | 10 | 16370 → 30286 | assault, cyclone |
| mk · Mosin–Nagant | Tula / Izhevsk, Russia | its own | clip, bolt | 7 | 5078 → 15904 | echo |
| mk · Oris 8.6 | fictional or unsettled | inspired | magazine, bolt | 9 | 9722 → 19184 | echo |
| mk · Dragunov | Izhmash, Soviet Union | its own | magazine | 8 | 6330 → 18516 | over, split, echo |
| mk · Marlin Model 336 | Marlin, United States | its own | shell by shell, lever | 7 | 2322 → 8840 | echo |
| mk · Mauser Kar98k | Mauser, Germany | its own | clip, bolt | 7 | 3086 → 11272 | echo |
| mk · Remington 700 | Remington, United States | its own | clip, bolt | 7 | 4298 → 13142 | echo |
| mk · MAR-9 | fictional or unsettled | inspired | magazine | 10 | 12450 → 23674 | over, split, echo |
| mk · Warden 308 | fictional or unsettled | inspired | magazine | 9 | 8600 → 19230 | over, split, echo |
| mk · KRS-7.62 | fictional or unsettled | inspired | magazine | 8 | 6768 → 20032 | over, split, echo |
| mk · Swordfish A1 | fictional or unsettled | inspired | magazine | 7 | 5196 → 13534 | echo |
| mk · SWAT 5.56 | fictional or unsettled | inspired | magazine | 10 | 7346 → 17650 | over, split, echo |
| mk · KAC SR-25 (BO6) | Knight's Armament, United States | its own | magazine | 10 | 12640 → 22518 | over, split, echo |
| mk · ACR DMR | Remington / Bushmaster, United States | its own | magazine | 10 | 10480 → 23080 | over, split, echo |
| mk · DM56 | fictional or unsettled | inspired | magazine | 10 | 7440 → 22192 | over, split, echo |
| mk · CZ BREN 2 DMR | Česká zbrojovka, Czechia | its own | magazine | 10 | 11844 → 23496 | over, split, echo |
| mk · Torque 35 | fictional or unsettled | original | string | 5 | 7856 → 20404 | — |
| mk · SIG Sauer 716 | SIG Sauer, United States | its own | magazine | 10 | 9278 → 19318 | over, split, echo |
| mk · SA-B 50 | fictional or unsettled | inspired | clip, bolt | 7 | 5254 → 16334 | echo |
| mk · TAQ-M | fictional or unsettled | inspired | magazine | 10 | 12944 → 26764 | over, split, echo |
| mk · KAC SR-25 (MWII) | Knight's Armament, United States | KAC SR-25 (BO6) | magazine | 10 | 12640 → 22530 | over, split, echo |
| mk · Mk 14 EBR | Springfield Armory, United States | its own | magazine | 10 | 10314 → 19964 | over, split, echo |
| mk · MK2 Carbine | fictional or unsettled | inspired | shell by shell, lever | 7 | 4640 → 11308 | echo |
| mk · SKS | Simonov design, Soviet Union / China | its own | clip | 7 | 3120 → 11304 | echo |
| mk · M34 Novaline | fictional or unsettled | inspired | magazine | 10 | 11434 → 21408 | over, split, echo |
| mk · M8A1 | fictional or unsettled | inspired | magazine | 10 | 5606 → 14538 | echo |
| mk · AEK-971 | Degtyarev plant, Russia | its own | magazine | 10 | 6562 → 18122 | over, split, echo |
| mk · Type 63 | Simonov design, Soviet Union / China | its own | magazine | 8 | 3976 → 13156 | over, split, echo |
| mk · M16A1 | Colt and others, United States | its own | magazine | 10 | 6040 → 17554 | over, split, echo |
| mk · Steyr AUG A1 | Steyr, Austria | its own | magazine | 7 | 4634 → 15278 | echo |
| mk · M14 | Springfield Armory, United States | M14 | magazine | 8 | 4272 → 13844 | over, split, echo |
| mk · HK G11 | Heckler & Koch, Germany | its own | magazine | 7 | 5648 → 14512 | echo |
| mk · Crossbow | fictional or unsettled | its own | string | 5 | 5866 → 14576 | — |
| sn · Signal .50 | fictional or unsettled | inspired | magazine, bullpup | 8 | 8878 → 23242 | — |
| sn · XR-3 Ion | fictional or unsettled | original | magazine, bolt | 9 | 8740 → 24868 | scout, echo |
| sn · CheyTac M200 | CheyTac, United States | its own | magazine, bolt | 9 | 11720 → 30484 | scout, echo |
| sn · GM6 Lynx | Sero, Hungary | its own | magazine, bullpup | 9 | 7126 → 17752 | — |
| sn · Barrett M82 | Barrett, United States | its own | magazine | 9 | 16710 → 35350 | scout, echo |
| sn · ZRG 20mm | fictional or unsettled | inspired | magazine, bolt, bullpup | 10 | 11238 → 31944 | — |
| sn · HDR | fictional or unsettled | inspired | magazine, bolt | 9 | 15036 → 30860 | scout, echo |
| sn · Barrett XM109 | Barrett, United States | its own | magazine | 9 | 16758 → 35686 | scout, echo |
| sn · KG-7 Vulcan | fictional or unsettled | inspired | magazine, bolt | 7 | 7782 → 20836 | scout, echo |
| sn · VS Recon | fictional or unsettled | original | magazine, bolt | 10 | 9390 → 21110 | scout, echo |
| sn · Hawker HX | fictional or unsettled | inspired | magazine, bolt | 10 | 10350 → 22906 | scout, echo |
| sn · Strider 300 | fictional or unsettled | original | magazine, bolt | 8 | 11484 → 20878 | scout, echo |
| sn · LW3A1 Frostline | fictional or unsettled | inspired | magazine, bolt | 8 | 7272 → 20512 | scout, echo |
| sn · Longbow | fictional or unsettled | inspired | magazine | 9 | 10680 → 25528 | scout, echo |
| sn · AI AX50 (MWIII) | Accuracy International, United Kingdom | its own | magazine, bolt | 10 | 11004 → 25580 | scout, echo |
| sn · MORS | fictional or unsettled | original | magazine, bolt | 9 | 8676 → 20816 | scout, echo |
| sn · Barrett MRAD | Barrett, United States | its own | magazine, bolt | 10 | 10100 → 22826 | scout, echo |
| sn · AI AX50 (MWII) | Accuracy International, United Kingdom | AI AX50 (MWIII) | magazine, bolt | 10 | 11004 → 25152 | scout, echo |
| sn · FJX Imperium | fictional or unsettled | inspired | magazine, bolt | 9 | 12564 → 34520 | scout, echo |
| sn · Carrack .300 | fictional or unsettled | inspired | magazine | 7 | 6818 → 15872 | echo |
| sn · Remington 700 | Remington, United States | its own | clip, bolt | 7 | 4404 → 13910 | echo |
| sn · LW3 - Tundra | fictional or unsettled | inspired | magazine, bolt | 8 | 7740 → 21662 | scout, echo |
| sn · Karabiner 31 | Waffenfabrik Bern, Switzerland | its own | clip, bolt | 7 | 2878 → 10784 | echo |
| sn · AI AX50 (MW19) | Accuracy International, United Kingdom | AI AX50 (MWIII) | magazine, bolt | 10 | 11004 → 25152 | scout, echo |
| sn · Shadow SK | fictional or unsettled | original | magazine | 7 | 8792 → 21076 | scout, echo |
| sn · LR 7.62 | fictional or unsettled | inspired | magazine, bolt | 10 | 8598 → 21758 | scout, echo |
| sn · Dragunov (BO6) | Izhmash, Soviet Union | Dragunov (MW19) | magazine | 8 | 6486 → 19262 | scout, echo |
| sn · Zastava M93 | Zastava, Serbia | its own | magazine, bolt | 10 | 10060 → 23454 | scout, echo |
| sn · LA-B 330 | fictional or unsettled | inspired | magazine, bolt | 10 | 11104 → 24284 | scout, echo |
| sn · Victus XMR | fictional or unsettled | inspired | magazine, bolt | 10 | 12840 → 26000 | scout, echo |
| sn · Dragunov (MW19) | Izhmash, Soviet Union | its own | magazine | 8 | 6486 → 18746 | scout, echo |
| sg · Akita | fictional or unsettled | original | magazine | 9 | 7752 → 19018 | slug, gravity, rico |
| sg · Rezi 12 | fictional or unsettled | inspired | shell by shell | 8 | 5378 → 13170 | slug, gravity, rico |
| sg · M10 Breacher | fictional or unsettled | inspired | shell by shell, pump | 8 | 8386 → 17878 | slug, gravity, rico |
| sg · USAS-12 | Daewoo, South Korea | its own | magazine | 10 | 7204 → 20630 | slug, gravity, rico |
| sg · Riveter | fictional or unsettled | inspired | magazine | 10 | 11006 → 21658 | slug, gravity, rico |
| sg · Expedite 12 | fictional or unsettled | inspired | shell by shell | 8 | 5560 → 12704 | slug, gravity, rico |
| sg · Mossberg 590M | Mossberg, United States | its own | magazine, pump | 9 | 5478 → 13404 | slug, gravity, rico |
| sg · MX Guardian | fictional or unsettled | inspired | magazine | 7 | 5932 → 13632 | slug, gravity, rico |
| sg · SPAS-12 (BOCW) | Franchi, Italy | its own | shell by shell, pump | 8 | 7934 → 17616 | slug, gravity, rico |
| sg · Striker-12 | Armsel, South Africa | its own | shell by shell | 8 | 6742 → 14566 | gravity |
| sg · DP-12 | Standard Manufacturing, United States | its own | shell by shell, pump | 6 | 4268 → 9856 | gravity |
| sg · Fostech Origin-12 | Fostech, United States | its own | magazine | 10 | 11770 → 25612 | gravity, rico |
| sg · AA-12 | Maxwell Atchisson / MPS, United States | its own | magazine | 8 | 7164 → 16544 | slug, gravity, rico |
| sg · Echo 12 | fictional or unsettled | inspired | magazine, pump, bullpup | 7 | 6786 → 12306 | slug, gravity, rico |
| sg · Citori 725 (MWII) | Browning, United States / Japan | its own | break-open | 5 | 2306 → 7682 | gravity |
| sg · .410 Ironhide | fictional or unsettled | inspired | shell by shell, lever | 7 | 2590 → 8964 | slug, gravity, rico |
| sg · Citori 725 (MW19) | Browning, United States / Japan | Citori 725 (MWII) | break-open | 5 | 2306 → 7682 | gravity |
| sg · SG-12 | fictional or unsettled | inspired | magazine | 7 | 8038 → 16242 | slug, gravity, rico |
| sg · Mossberg 500 | Mossberg, United States | its own | shell by shell, pump | 7 | 3564 → 10224 | slug, gravity, rico |
| sg · Remington 870 | Remington, United States | its own | shell by shell, pump | 7 | 3960 → 11132 | slug, gravity, rico |
| sg · Saiga-12 | Izhmash, Russia | its own | magazine | 10 | 5114 → 16072 | slug, gravity, rico |
| sg · SPAS-12 (MWIII) | Franchi, Italy | SPAS-12 (BOCW) | shell by shell, pump | 8 | 7934 → 17616 | slug, gravity, rico |
| sg · Mossberg 590 | Mossberg, United States | its own | shell by shell, pump | 7 | 4376 → 10136 | slug, gravity, rico |
| sg · Vepr-12 | Molot, Russia | its own | magazine | 10 | 7702 → 17716 | slug, gravity, rico |
| sg · Ithaca 37 | Ithaca, United States | its own | shell by shell, pump | 7 | 3564 → 9144 | slug, gravity, rico |
| sg · Remington 870 MCS | Remington, United States | its own | shell by shell, pump | 8 | 5010 → 11800 | slug, gravity, rico |
| sg · VLK Rogue | fictional or unsettled | inspired | shell by shell, pump | 8 | 5778 → 15126 | slug, gravity, rico |
| hg · Sang 9mm | fictional or unsettled | inspired | magazine | 5 | 5156 → 11716 | carb, phantom, wild, rico |
| hg · Velox 5.7 | fictional or unsettled | inspired | magazine | 6 | 3434 → 6316 | carb, phantom, wild, rico |
| hg · IWI Uzi Pro | IWI, Israel | its own | magazine | 6 | 4968 → 10832 | wild |
| hg · Glock 18 | Glock, Austria | its own | magazine | 6 | 3904 → 8332 | carb, phantom, wild, rico |
| hg · Beretta 93R (BOCW) | Beretta, Italy | its own | magazine | 6 | 4816 → 12274 | carb, phantom, wild, rico |
| hg · Škorpion vz. 61 | Česká zbrojovka, Czechoslovakia | its own | magazine | 5 | 6426 → 16754 | wild |
| hg · Beretta 93R (MW19) | Beretta, Italy | Beretta 93R (BOCW) | magazine | 6 | 4816 → 12274 | carb, phantom, wild, rico |
| hg · Makarov PM (MW19) | Izhevsk, Soviet Union | its own | magazine | 5 | 3368 → 7234 | carb, phantom, wild, rico |
| hg · Astaroth .57 | fictional or unsettled | inspired | cylinder | 5 | 3814 → 7844 | rider, wild |
| hg · Mojave .357 | fictional or unsettled | inspired | cylinder | 5 | 3070 → 6252 | rider, wild |
| hg · Jäger 45 | fictional or unsettled | inspired | magazine | 6 | 4538 → 9008 | carb, phantom, wild, rico |
| hg · S&W Model 500 | Smith & Wesson, United States | its own | cylinder | 5 | 3018 → 6212 | rider, wild |
| hg · Deagle (MWII) | Magnum Research / IWI, United States / Israel | its own | magazine | 6 | 5236 → 11858 | carb, wild, rico |
| hg · Python (BOCW) | Colt, United States | its own | cylinder | 5 | 3206 → 6200 | rider, wild |
| hg · Python (MW19) | Colt, United States | Python (BOCW) | cylinder | 5 | 3206 → 6232 | rider, wild |
| hg · Deagle (MW19) | Magnum Research / IWI, United States / Israel | Deagle (MWII) | magazine | 6 | 4480 → 10066 | carb, wild, rico |
| hg · Krait P68 | fictional or unsettled | inspired | magazine | 6 | 4054 → 9212 | carb, phantom, wild, rico |
| hg · PM-40 Anvil | fictional or unsettled | inspired | magazine | 6 | 3918 → 8220 | carb, phantom, wild, rico |
| hg · CODA 9 | fictional or unsettled | original | magazine | 6 | 3430 → 6450 | wild |
| hg · Makarov PM (BO6) | Izhevsk, Soviet Union | Makarov PM (MW19) | magazine | 5 | 3368 → 7234 | carb, phantom, wild, rico |
| hg · GS45 | fictional or unsettled | inspired | magazine | 6 | 3590 → 8350 | carb, phantom, wild, rico |
| hg · Glock 21 (MWIII) | Glock, Austria | its own | magazine | 6 | 3332 → 7942 | carb, phantom, wild, rico |
| hg · RSh-12 | KBP, Russia | its own | cylinder | 5 | 2906 → 6224 | rider, wild |
| hg · SIG Sauer P220 | SIG Sauer, Switzerland / Germany | its own | magazine | 6 | 3010 → 6632 | carb, phantom, wild, rico |
| hg · Glock 17 | Glock, Austria | its own | magazine | 6 | 3332 → 7740 | carb, phantom, wild, rico |
| hg · FTAC Siege | fictional or unsettled | inspired | magazine | 5 | 5280 → 12142 | carb, phantom, wild, rico |
| hg · TP-82 | TOZ, Soviet Union | its own | break-open | 5 | 1482 → 4062 | wild |
| hg · Glock 21 (MW19) | Glock, Austria | Glock 21 (MWIII) | magazine | 6 | 3332 → 7798 | carb, phantom, wild, rico |
| hg · Colt M1911A1 | Colt, United States | its own | magazine | 5 | 4284 → 9600 | carb, phantom, wild, rico |
| hg · SIG Sauer P320 | SIG Sauer, United States / Germany | its own | magazine | 6 | 3898 → 7904 | carb, phantom, wild, rico |
| ln · RPG-7 family | Bazalt, Soviet Union | its own | rocket | 0 | 6486 → 14416 | — |
| ln · CIGMA 2B | fictional or unsettled | inspired | tube | 0 | 3446 → 10602 | — |
| ln · Cigma 2 | fictional or unsettled | inspired | tube | 0 | 2866 → 8344 | — |
| ln · RPG-7 | Bazalt, Soviet Union | its own | rocket | 0 | 6262 → 14064 | — |
| ln · A.R.C. M1 | fictional or unsettled | original | tube | 0 | 3978 → 11616 | — |
| ln · Milkor MGL | Milkor, South Africa | its own | drum launcher | 0 | 4822 → 10806 | — |
| ln · AAROW 109 | fictional or unsettled | original | tube | 0 | 3002 → 8160 | — |
| ln · Stormender | fictional or unsettled | original | tube | 0 | 5712 → 13870 | — |
| ln · PILA | fictional or unsettled | inspired | tube | 0 | 3842 → 10864 | — |
| ln · Strela-P | fictional or unsettled | inspired | tube | 0 | 2714 → 9216 | — |
| ln · FGM-148 Javelin | Raytheon / Lockheed Martin, United States | its own | tube | 0 | 4564 → 15296 | — |
| ar · MK18 CQBR | Colt and others, United States | its own | magazine | 10 | 10694 → 19168 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| mk · MK12 SPR | Crane / Navy, United States | its own | magazine | 10 | 10288 → 22006 | over, split, echo |
| ar · M16A4 | Colt and others, United States | its own | magazine | 10 | 11944 → 20162 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · C7A2 | Colt Canada, Canada | its own | magazine | 10 | 11190 → 30680 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · SIG MCX Rattler | SIG Sauer, United States | its own | magazine | 10 | 7470 → 16806 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · HK G36K | Heckler & Koch, Germany | its own | magazine | 10 | 10154 → 22178 | over, split, hyper |
| ar · HK G36C | Heckler & Koch, Germany | its own | magazine | 10 | 9990 → 22538 | over, split, hyper |
| ar · AK-104 | Izhmash, Russia | its own | magazine | 10 | 5530 → 16188 | quiet, dmr, belt, breach, kodiak, over, twin |
| smg · HK MP5K | Heckler & Koch, Germany | its own | magazine | 9 | 6630 → 16578 | quiet, phantom, twin |
| smg · Mini Uzi | IMI, Israel | its own | magazine | 9 | 6094 → 14268 | twin |
| mk · FN Mk 20 SSR | FN Herstal, Belgium / United States | its own | magazine | 10 | 13818 → 25356 | over, split, echo |
| ar · HK HK416 | Heckler & Koch, Germany | its own | magazine | 10 | 11314 → 19206 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · Daewoo K2 | Daewoo / SNT Motiv, South Korea | its own | magazine | 10 | 8290 → 18552 | dmr, over, split, hyper |
| ar · Daewoo K1A | Daewoo / SNT Motiv, South Korea | its own | magazine | 10 | 7922 → 17586 | over, hyper |
| ar · Type 88 | Norinco, China | its own | magazine | 10 | 5774 → 16898 | quiet, dmr, belt, breach, kodiak, over, twin |
| mk · Q Mini Fix | Q LLC, United States | its own | magazine, bolt | 10 | 7186 → 15170 | — |
| mk · QBU-88 | Norinco, China | its own | magazine, bullpup | 9 | 8136 → 19072 | split |
| mk · SVU | TsKIB SOO, Russia | its own | magazine, bullpup | 7 | 7008 → 14910 | split |
| mk · Ruger 10-22 | Ruger, United States | its own | magazine | 8 | 2642 → 11216 | over, split, echo |
| mk · M110A1 CSASS | Heckler & Koch, Germany / United States | its own | magazine | 10 | 14138 → 25412 | over, split, echo |
| mk · Walther WA2000 | Walther, Germany | its own | magazine, bullpup | 8 | 10080 → 23036 | split |
| mk · FT300 | fictional or unsettled | its own | clip, bolt | 5 | 5070 → 14356 | scout, echo |
| sn · Mjolnir ASR | fictional or unsettled | its own | magazine | 10 | 11420 → 26814 | scout, echo |
| sn · JG-90 | fictional or unsettled | its own | magazine, bolt | 8 | 7148 → 19494 | scout, echo |
| sn · AI AWM | Accuracy International, United Kingdom | its own | magazine, bolt | 8 | 7352 → 20596 | scout, echo |
| sn · Serbu BFG-50 | Serbu, United States | its own | clip, bolt | 8 | 7634 → 17236 | scout, echo |
| sn · Sako TRG-42 | Sako, Finland | its own | magazine, bolt | 10 | 8296 → 22852 | scout, echo |
| sn · PGM Hecate II | PGM Précision, France | its own | magazine, bolt | 10 | 7826 → 22160 | scout, echo |
| sn · FN Ballista | FN Herstal / Unique Alpine, Belgium | its own | magazine, bolt | 10 | 14480 → 27666 | scout, echo |
| sn · DSR-50 | DSR-Precision, Germany | its own | magazine, bolt | 6 | 7494 → 17956 | echo |
| sn · VKS Vykhlop | TsKIB SOO, Russia | its own | magazine, bolt | 6 | 6658 → 18438 | echo |
| lmg · MG3 KWS | Rheinmetall, Germany | its own | belt | 10 | 21942 → 39372 | assault, cyclone |
| lmg · M1918A2 BAR | Browning design, United States | its own | magazine | 8 | 5660 → 15816 | assault, cyclone |
| lmg · RPK-16 | Kalashnikov Concern, Russia | its own | magazine | 10 | 11218 → 23286 | assault, cyclone |
| lmg · RPK-12 | Kalashnikov Concern, Russia | its own | magazine | 10 | 9888 → 22684 | assault, cyclone |
| lmg · KORD-R | Degtyarev plant, Russia | its own | magazine | 9 | 7574 → 20752 | assault |
| lmg · HK MG4 | Heckler & Koch, Germany | its own | belt | 10 | 16472 → 37500 | assault, cyclone |
| lmg · KAC ChainSAW | Knight's Armament, United States | its own | belt | 9 | 15052 → 33060 | assault, cyclone |
| lmg · MG80 | fictional or unsettled | its own | belt | 10 | 11774 → 28030 | assault, cyclone |
| smg · M3A1 | General Motors, United States | its own | magazine | 8 | 3862 → 10292 | twin |
| smg · MGV-176 | Gorenje, Slovenia | its own | magazine | 8 | 3318 → 10224 | phantom, wild |
| smg · OTs-126 | TsKIB SOO, Russia | its own | magazine | 8 | 7092 → 14912 | phantom, wild |
| smg · SMX-9 | fictional or unsettled | its own | magazine | 9 | 6390 → 16210 | quiet, phantom |
| smg · RAMA 1130 | fictional or unsettled | its own | magazine | 7 | 4278 → 9670 | wild |
| smg · FIVE-0 | fictional or unsettled | its own | magazine | 10 | 7422 → 16694 | quiet, phantom |
| smg · Arm Pistol | Bushmaster, United States | its own | magazine | 7 | 3546 → 9810 | phantom, wild |
| smg · Coilgun | fictional or unsettled | its own | magazine | 7 | 7148 → 20446 | — |
| sg · SSG-410 | Henry, United States | its own | shell by shell, lever | 7 | 2586 → 9064 | slug, gravity, rico |
| sg · Kel-Tec KSG | Kel-Tec, United States | its own | shell by shell, pump | 6 | 6050 → 12790 | gravity |
| sg · KS-23M | TOZ, Soviet Union | its own | shell by shell, pump | 8 | 4522 → 11438 | slug, gravity, rico |
| sg · Stevens DB | Stevens, United States | its own | break-open | 5 | 2058 → 6946 | gravity |
| sg · Beretta DT11 | Beretta, Italy | its own | break-open | 5 | 2482 → 7782 | gravity |
| sg · SCX-12 | fictional or unsettled | its own | magazine | 10 | 11082 → 21708 | slug, gravity, rico |
| hg · FN Five-seveN | FN Herstal, Belgium | its own | magazine | 6 | 3678 → 7640 | carb, phantom, wild, rico |
| hg · USFA ZiP 22 | USFA, United States | its own | magazine | 5 | 2522 → 5822 | wild |
| hg · AMT Automag III | AMT, United States | its own | magazine | 5 | 2642 → 5924 | carb, phantom, wild, rico |
| hg · LAR Grizzly | L.A.R., United States | its own | magazine | 5 | 4432 → 9880 | carb, phantom, wild, rico |
| hg · GSh-18 | KBP, Russia | its own | magazine | 6 | 3002 → 6482 | carb, phantom, wild, rico |
| hg · MBA Gyrojet | MB Associates, United States | its own | magazine | 5 | 2130 → 4950 | wild |
| hg · AF2011-A1 | Arsenal Firearms, Italy | its own | magazine | 6 | 8328 → 18652 | wild |
| hg · MP-412 REX | Izhevsk, Russia | its own | cylinder | 5 | 3226 → 6580 | rider, wild |
| hg · Mateba 6 Unica | Mateba, Italy | its own | cylinder | 5 | 2970 → 6128 | rider, wild |
| hg · 1858 New Army | Remington, United States | its own | cylinder | 5 | 3306 → 6752 | rider, wild |
| hg · Redhawk 44 | Ruger, United States | its own | cylinder | 5 | 3146 → 6164 | rider, wild |
| hg · Taurus Judge | Taurus, Brazil | its own | cylinder | 5 | 3014 → 6224 | rider, wild |
| hg · Thunder 50 | Triple Action, United States | its own | break-open | 4 | 1714 → 4810 | — |
| hg · SASS 308 | fictional or unsettled | its own | break-open | 4 | 2396 → 7902 | — |
| hg · MTs-569 | TsKIB SOO, Russia | its own | cylinder | 5 | 4994 → 9334 | rider, wild |
| ln · M79 | Springfield Armory, United States | its own | break-open | 0 | 2066 → 7078 | — |
| ar · C8A3 | Colt Canada, Canada | its own | magazine | 10 | 10190 → 19452 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · C25 | Colt Canada, Canada | its own | magazine | 10 | 9182 → 18564 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| ar · M231 | Colt, United States | its own | magazine | 10 | 8070 → 17362 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| lmg · LSV M-04 | fictional or unsettled | its own | magazine | 9 | 7406 → 23458 | assault, cyclone |
| smg · Colt 633 | Colt, United States | its own | magazine | 10 | 6982 → 22544 | quiet, phantom |
| lmg · M27 IAR | Heckler & Koch, Germany / United States | its own | magazine | 10 | 12590 → 22010 | assault, cyclone |
| ar · HK M38A7 | Heckler & Koch, Germany | its own | magazine | 10 | 10810 → 20568 | pdw, quiet, dmr, belt, breach, monster, cyclone, over |
| mk · M28 GDMR | Heckler & Koch, Germany / United States | its own | magazine | 10 | 13202 → 20780 | over, split, echo |
| mk · PL8 | fictional or unsettled | its own | magazine | 8 | 9820 → 21052 | over, split, echo |
| smg · PDC-45 | fictional or unsettled | its own | magazine | 9 | 8154 → 20342 | quiet, phantom |
| ar · L85A2 | Royal Ordnance / HK, United Kingdom | its own | magazine, bullpup | 9 | 7742 → 16902 | hyper |
| ar · L22A2 | Royal Ordnance / HK, United Kingdom | its own | magazine, bullpup | 8 | 5542 → 13480 | hyper |
| ar · EF88 | Lithgow Arms / Thales, Australia | its own | magazine | 8 | 5984 → 12482 | hyper |
| ar · AK-15 | Kalashnikov Concern, Russia | its own | magazine | 10 | 10098 → 19846 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · AK-19 | Kalashnikov Concern, Russia | its own | magazine | 10 | 9734 → 19442 | quiet, dmr, belt, breach, kodiak, over, twin |
| ar · VHS-D2 | HS Produkt, Croatia | its own | magazine, bullpup | 8 | 5908 → 13458 | hyper |
| lmg · M60E6 | Saco / US Ordnance, United States | its own | belt | 9 | 23164 → 44684 | assault, cyclone |
| lmg · FN HAMR | FN Herstal, Belgium / United States | its own | magazine | 10 | 13834 → 27482 | assault, cyclone |
| lmg · RPK-74 | Kalashnikov design, Soviet Union | its own | magazine | 10 | 6328 → 19368 | assault, cyclone |
| lmg · FALO 50.41 | FN Herstal, Belgium | its own | magazine | 10 | 8770 → 23536 | assault, cyclone |
| br · SA58 SPR | DS Arms, United States | its own | magazine | 10 | 9444 → 22072 | over, split |
| lmg · MG 42 | Mauser and others, Germany | its own | belt | 10 | 15694 → 34590 | assault, cyclone |
| mk · VSS Vintorez | TsNIITochMash, Soviet Union | its own | magazine | 7 | 6258 → 17438 | over, split, echo |
| mk · M21 | Springfield Armory, United States | its own | magazine | 8 | 6576 → 18572 | over, split, echo |
| sg · Serbu Super-Shorty | Serbu, United States | its own | shell by shell, pump | 5 | 3334 → 9242 | slug, gravity, rico |
| sg · Ithaca Stakeout | Ithaca, United States | its own | shell by shell, pump | 6 | 3290 → 7854 | slug, gravity, rico |
| mk · Obrez | home-made, Russia | its own | clip, bolt | 7 | 2902 → 9566 | — |
| sn · AI AWS | Accuracy International, United Kingdom | its own | magazine, bolt | 7 | 7176 → 21028 | scout, echo |
| sn · SFG 50 | fictional or unsettled | its own | clip, bolt | 7 | 6018 → 13328 | echo |
| lmg · M249 STANAG | FN Herstal, Belgium | its own | magazine | 10 | 12072 → 26664 | assault, cyclone |
| lmg · MCR STANAG | FightLite, United States | its own | magazine | 10 | 12106 → 21984 | assault, cyclone |
| ar · Stoner 63A | Cadillac Gage, United States | its own | magazine | 10 | 5672 → 14244 | over, hyper |
| sn · R700 Chassis | Remington, United States | its own | magazine, bolt | 10 | 9364 → 19122 | scout, echo |
| mk · Mosin AA9130 | Tula / Izhevsk, Russia | its own | magazine, bolt | 8 | 5814 → 16454 | echo |
| sg · Remington 870 DM | Remington, United States | its own | magazine, pump | 8 | 4244 → 11576 | slug, gravity, rico |
| sg · Akita Akimbo | fictional or unsettled | its own | magazine | 1 | 11980 → 27000 | — |
| mk · SKS-M | Simonov design, Soviet Union / China | its own | magazine | 8 | 4020 → 12968 | over, split, echo |
| ar · Hornbill KR6 | fictional or unsettled | original | magazine | 6 | 6290 → 14268 | — |
| smg · Stormcell V | fictional or unsettled | original | magazine | 5 | 6486 → 17878 | — |
| mk · Needlework S7 | fictional or unsettled | original | magazine | 5 | 8164 → 20944 | — |
| sn · Longwave X9 | fictional or unsettled | original | magazine | 3 | 9382 → 28416 | — |
| sg · Coupler 12 | fictional or unsettled | original | shell by shell, pump | 5 | 7304 → 21078 | — |
| ar · Monsoon A3 | fictional or unsettled | original | magazine | 8 | 6934 → 18890 | — |
| ar · Ionfall C11 | fictional or unsettled | original | magazine | 3 | 8386 → 22758 | — |
| ar · Whisperline S4 | fictional or unsettled | original | magazine | 2 | 6622 → 15136 | — |
| ar · Sleeper 47 | fictional or unsettled | original | magazine | 8 | 6230 → 18404 | — |
| smg · Tuktuk 9R | fictional or unsettled | original | magazine | 6 | 6798 → 14624 | — |
| smg · Gecko PD5 | fictional or unsettled | original | magazine | 5 | 4924 → 11060 | — |
| smg · Mantis S2 | fictional or unsettled | original | magazine | 3 | 6388 → 14884 | — |
| br · Banyan BR8 | fictional or unsettled | original | magazine | 9 | 9720 → 25030 | — |
| br · Lodestone G7 | fictional or unsettled | original | magazine | 5 | 6982 → 21120 | — |
| lmg · Buffalo 80 | fictional or unsettled | original | belt | 7 | 17246 → 43032 | — |
| lmg · Sunder L20 | fictional or unsettled | original | magazine | 3 | 9602 → 29286 | — |
| lmg · Mekong H9 | fictional or unsettled | original | magazine | 7 | 4602 → 15474 | — |
| mk · Heron DM4 | fictional or unsettled | original | magazine | 6 | 5942 → 14828 | — |
| mk · Fathom G3 | fictional or unsettled | original | magazine | 3 | 8292 → 18700 | — |
| sn · Kestrel LR1 | fictional or unsettled | original | magazine, bolt | 6 | 8774 → 19924 | — |
| sn · Signalman 12 | fictional or unsettled | original | magazine, bolt | 4 | 13450 → 36134 | — |
| sg · Arcspread E6 | fictional or unsettled | original | magazine | 4 | 6362 → 18020 | — |
| sg · Flock S3 | fictional or unsettled | original | magazine | 3 | 10018 → 22790 | — |
| hg · Sparrow P9 | fictional or unsettled | original | magazine | 5 | 2894 → 7362 | — |
| hg · Lantern E2 | fictional or unsettled | original | magazine | 1 | 3638 → 10726 | — |
| hg · Stubb 50 | fictional or unsettled | original | cylinder | 3 | 4262 → 9080 | — |
| ln · Tidewall W1 | fictional or unsettled | original | magazine | 0 | 5462 → 16886 | — |
| ln · Switchyard G3 | fictional or unsettled | original | magazine | 0 | 6304 → 16586 | — |
| ln · Swarm M6 | fictional or unsettled | original | magazine | 0 | 8662 → 17948 | — |
| ar · Twinrail H2 | fictional or unsettled | original | magazine | 6 | 8158 → 22410 | — |
| br · Estuary R4 | fictional or unsettled | original | magazine | 5 | 7686 → 17586 | — |
| ar · Shuttle K2 | fictional or unsettled | original | magazine | 8 | 6174 → 16508 | — |
| ar · Taphan B7 | fictional or unsettled | original | magazine | 5 | 5094 → 15078 | — |
| smg · Static M3 | fictional or unsettled | original | magazine | 3 | 7726 → 20136 | — |
| sn · Relay L5 | fictional or unsettled | original | magazine | 7 | 8880 → 19982 | — |
| ln · Undertow G1 | fictional or unsettled | original | magazine | 0 | 6578 → 15444 | — |
