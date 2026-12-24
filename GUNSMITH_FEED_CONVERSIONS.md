# Feed conversions

Written by `arsenal/tools/feed_docs.mjs` from the game data. 47 conversions, 7 of them change how the weapon is fed. A conversion is chosen in the PLATFORM slot, takes no attachment slot, and brings its own model, magazine, reload, inspection, mechanism, iron sights, sound and ammunition count.

## Conversions that change the feed

| Base | Fed by | Conversion | Fed by | Calibre | Other magazines | Spare rounds | Basis |
|---|---|---|---|---|---|---|---|
| FN Minimi / M249 | belt, 200 | M249 STANAG | magazine, 30 | 5.56x45 | 40 / 60 / 20 | 5 magazines | real: The Minimi / M249 has a second feed port under the tray, on the left, that takes M16-pattern magazines. The rate is a little higher than on the belt because the action has no belt to lift. Long drums are not offered. |
| FightLite MCR | belt, 100 | MCR STANAG | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 | 5 magazines | real: The MCR lower takes either the belt pouch or M16-pattern magazines; this is the magazine-fed upper of the same family. |
| Stoner 63 | belt, 150 | Stoner 63A | magazine, 30 | 5.56x45 | no other size | 4 magazines | real: The Stoner 63 is a system: the same receiver, turned over, is a belt-fed machine gun or a magazine-fed rifle. Its 30-round magazine is its own, so no STANAG sizes. |
| Remington 700 | internal magazine, 5 | R700 Chassis | magazine, 10 | 7.62x51 | 5 | 3 magazines | real: Aftermarket aluminium chassis for the short action with AICS-pattern magazines. Which chassis maker is not claimed. |
| Mosin–Nagant | internal magazine, 5 | Mosin AA9130 | magazine, 10 | 7.62x54R | no other size | 4 magazines | real: Aftermarket polymer stock that replaces the fixed magazine with a detachable 10-round one. Stripper clips are gone with it. |
| Remington 870 | tube, 6 | Remington 870 DM | magazine, 6 | 12 ga | 10 | 5 magazines | real: Factory version of the 870 with a 6-round detachable magazine in place of the tube. A 10-round magazine is offered as the long one (aftermarket size, not verified for this version). |
| SKS | internal magazine, 10 | SKS-M | magazine, 30 | 7.62x39 | 40 / 75 / 20 | 4 magazines | real: Factory version of the SKS that takes Kalashnikov 7.62x39 magazines instead of the fixed 10-round one. |

Basis "real" means the configuration exists as a product as far as is generally known. No manufacturer documents were consulted, and statistics are game balance.

## Same feed, other size or barrel

| Base | Fed by | Conversion | Fed by | Calibre | Other magazines |
|---|---|---|---|---|---|
| Colt M4A1 | magazine, 30 | MK18 CQBR | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| Colt M4A1 | magazine, 30 | MK12 SPR | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| M16A3 | magazine, 30 | M16A4 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| M16A3 | magazine, 30 | C7A2 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| SIG MCX (MW19) | magazine, 30 | SIG MCX Rattler | magazine, 30 | .300 BLK | 40 / 60 / 100 / 20 |
| HK G36 | magazine, 30 | HK G36K | magazine, 30 | 5.56x45 | 100 |
| HK G36 | magazine, 30 | HK G36C | magazine, 30 | 5.56x45 | 100 |
| AK-103 | magazine, 30 | AK-104 | magazine, 30 | 7.62x39 | 40 / 75 / 20 |
| HK MP5A3 | magazine, 30 | HK MP5K | magazine, 30 | 9x19 | 40 / 100 / 15 |
| IMI Uzi (MW19) | magazine, 32 | Mini Uzi | magazine, 32 | 9x19 | 40 / 50 / 25 |
| FN SCAR-H | magazine, 20 | FN Mk 20 SSR | magazine, 20 | 7.62x51 | 50 / 10 |
| Colt M4A1 | magazine, 30 | C8A3 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| Colt M4A1 | magazine, 30 | C25 | magazine, 30 | 5.56x45 | 50 / 20 |
| M16A1 | magazine, 30 | M231 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| M16A3 | magazine, 30 | LSV M-04 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| Colt Model 723 | magazine, 30 | Colt 633 | magazine, 32 | 9x19 | 100 / 20 |
| HK HK416 | magazine, 30 | M27 IAR | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| HK HK416 | magazine, 30 | HK M38A7 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| M110A1 CSASS | magazine, 20 | M28 GDMR | magazine, 20 | 7.62x51 | 25 / 50 / 10 |
| HK G36 | magazine, 30 | PL8 | magazine, 10 | 5.56x45 | 30 / 100 |
| HK UMP45 | magazine, 25 | PDC-45 | magazine, 10 | .45 ACP | 25 |
| L86A2 | magazine, 30 | L85A2 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| L86A2 | magazine, 30 | L22A2 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| Steyr AUG A3 | magazine, 30 | EF88 | magazine, 30 | 5.56x45 | 42 / 100 |
| AK-12K | magazine, 30 | AK-15 | magazine, 30 | 7.62x39 | 40 / 75 / 20 |
| AK-12K | magazine, 30 | AK-19 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| HS Produkt VHS-K2 | magazine, 30 | VHS-D2 | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| M60 | belt, 100 | M60E6 | belt, 100 | 7.62x51 | 150 / 200 / 250 |
| FN SCAR-L | magazine, 30 | FN HAMR | magazine, 30 | 5.56x45 | 40 / 60 / 100 / 20 |
| RPK | magazine, 40 | RPK-74 | magazine, 45 | 5.45x39 | 60 / 95 / 30 |
| FN FAL | magazine, 20 | FALO 50.41 | magazine, 30 | 7.62x51 | 50 / 20 |
| FN FAL | magazine, 20 | SA58 SPR | magazine, 20 | 7.62x51 | 30 / 50 / 10 |
| MG3 KWS | belt, 100 | MG 42 | belt, 100 | 7.92x57 | 120 / 150 / 200 |
| AS Val | magazine, 20 | VSS Vintorez | magazine, 10 | 9x39 | 20 / 30 |
| M14 | magazine, 20 | M21 | magazine, 20 | 7.62x51 | 25 / 50 / 10 |
| Mossberg 500 | tube, 6 | Serbu Super-Shorty | tube, 2 | 12 ga | no other size |
| Ithaca 37 | tube, 7 | Ithaca Stakeout | tube, 4 | 12 ga | no other size |
| Mosin–Nagant | internal magazine, 5 | Obrez | internal magazine, 5 | 7.62x54R | no other size |
| AI AWM | magazine, 5 | AI AWS | magazine, 5 | 7.62x51 | 10 |
| Serbu BFG-50 | single shot, 1 | SFG 50 | single shot, 1 | .50 BMG | no other size |

## Magazine swaps without a conversion

Drum to box, box to drum, long and short magazines are chosen in the MAGAZINE slot. Weapons with a drum or another box magazine (187):

| Weapon | Standard | Drum | Other box | Long | Short |
|---|---|---|---|---|---|
| FN F2000 Tactical (MWIII) | 30 | 100 | – | 40 / 60 | 20 |
| TR-76 Geist (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| SIG SG 550 (BOCW) | 30 | 100 | – | – | 20 |
| QBZ-95 (BOCW) | 30 | 75 | – | – | – |
| IWI Tavor CTAR-21 (MW19) | 30 | 100 | – | 40 / 60 | 20 |
| Hyeon Burst (MW4) | 30 | 100 | – | 40 / 60 | 20 |
| DS20 Mirage (BO7) | 30 | 100 | – | 40 / 60 | 20 |
| ArmaLite AR-18 (BO6) | 30 | 100 | – | 40 / 60 | 20 |
| M16A3 (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| FAMAS G2 FELIN (BOCW) | 30 | 100 | – | 40 / 60 | 20 |
| AN-94 (MW19) (MW19) | 30 | 95 | – | 45 / 60 | 20 |
| Axion (MW4) | 30 | 100 | – | 40 / 60 | 20 |
| Cronen Osprey (MW4) | 30 | 100 | – | 40 / 60 | 20 |
| SIG MCX (BO7) (BO7) | 30 | 100 | – | 40 / 60 | 20 |
| MXR-17 (BO7) | 25 | 75 | – | 30 / 40 / 50 | – |
| Peacekeeper Mk1 (BO7) | 30 | 100 | – | 40 / 60 | 20 |
| EGRT-17 (BO7) | 34 | 100 | – | 40 / 50 / 60 | – |
| Maddox RFB (BO7) | 40 | 100 | – | 45 / 50 / 60 | – |
| X9 Maverick (BO7) | 30 | 100 | – | 40 / 60 | 20 |
| MK35 ISR (BO7) | 30 | 100 | – | 40 / 60 | 20 |
| TKB-022PM (BO6) | 30 | 75 | – | 40 | 20 |
| AN-94 (MWIII) (MWIII) | 30 | 95 | – | 45 / 60 | 20 |
| HK G36 (MWIII) | 30 | 100 | – | – | – |
| QBZ-97 (MWIII) | 30 | 100 | – | 40 / 60 | 20 |
| Remington ACR (MWIII) | 30 | 100 | – | 40 / 60 | 20 |
| BAL-27 (MWIII) | 30 | 100 | – | 40 / 60 | 20 |
| M4A1 Block III (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| FN SCAR-L (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| Steyr AUG A3 (MWII) | 30 | 100 | – | 42 | – |
| AAC Honey Badger (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| B&T APC556 (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| SIG MCX (MWII) (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| Colt Model 723 (BOCW) | 30 | 100 | – | 40 / 60 | 20 |
| HK HK433 (MW19) | 30 | 100 | – | 40 / 60 | 20 |
| Colt M4A1 (MW19) | 30 | 100 | – | 40 / 60 | 20 |
| SIG MCX (MW19) (MW19) | 30 | 100 | – | 40 / 60 | 20 |
| IWI Galil ACE (MW19) | 30 | 75 | – | 40 | 20 |
| SIG SG 551 (MW19) | 30 | 100 | – | – | 20 |
| VX Compact (BO7) | 30 | 100 | – | 40 / 60 | 20 |
| AK-105 (MWII) | 30 | 95 | – | 45 / 60 | 20 |
| AKS-74U (MWII) | 30 | 95 | – | 45 / 60 | 20 |
| HS Produkt VHS-K2 (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| M13C (MWII) | 30 | 100 | – | 40 / 60 | 20 |
| Han 86 (MW4) | 30 | 100 | – | 40 / 60 | 20 |
| AK-12K (BO7) | 30 | 95 | – | 45 / 60 | 20 |
| AK-74N (BO6) | 30 | 95 | – | 45 / 60 | 20 |
| CZ 805 BREN A2 (MWIII) | 30 | 100 | – | 40 / 60 | 20 |
| AK-103 (MWII) | 30 | 75 | – | 40 | 20 |
| Galil ACE (BOCW) | 30 | 75 | – | 40 | 20 |
| FN FAL (MW19) | 20 | 50 | – | 30 | 10 |
| FN SCAR-H (MW19) | 20 | 50 | – | – | 10 |
| AK-47 (MW19) | 30 | 75 | – | 40 | 20 |
| SIG MCX-SPEAR (MWIII) | 20 | 50 | – | 25 | 10 |
| Patriot XMR (MW4) | 20 | 50 | – | 25 | 10 |
| CZ BREN 2 BR (MWIII) | 20 | 50 | – | 25 | 10 |
| HK HK91A2 (MWII) | 20 | 50 | – | – | 5 |
| M14 (MWII) | 20 | 50 | – | 25 | 10 |
| FN SCAR-H (MWII) | 20 | 50 | – | – | 10 |
| FTAC Recon (MWII) | 10 | 35 | – | 15 / 20 / 25 | – |
| Cronen Squall (MWII) | 20 | 50 | – | 25 | 10 |
| PPSh-41 (MW4) | 71 | – | 35 | – | – |
| Dravec 45 (BO7) | 36 | 100 | – | 40 / 48 / 60 | – |
| REV-46 (BO7) | 35 | 100 | – | 40 / 50 / 60 | – |
| Sturmwolf 45 (BO7) | 32 | 75 | – | 40 / 45 / 50 | – |
| Vector (MWII) (MWII) | 25 | 50 | – | 30 / 40 | 13 |
| Vector (MW19) (MW19) | 25 | 50 | – | 30 / 40 | 13 |
| HK MP5 (BO6) (BO6) | 30 | 100 | – | 40 | 15 |
| CMMG MkG (MWIII) | 33 | 50 | – | 40 | 17 |
| CZ EVO 3 (MWIII) (MWIII) | 30 | 50 | – | – | 20 |
| MX9 (MWII) | 25 | 75 | – | 32 / 42 / 50 | – |
| HK MP5 (MWII) (MWII) | 30 | 100 | – | 40 | 15 |
| ISO 9mm (MWII) | 33 | 100 | – | 40 / 50 / 60 | – |
| AKS-74U (BOCW) | 30 | 95 | – | 45 / 60 | 20 |
| HK MP5A3 (MW19) | 30 | 100 | – | 40 | 15 |
| CZ EVO 3 (MW19) (MW19) | 30 | 50 | – | – | 20 |
| Carbon 57 (BO7) | 50 | 125 | – | 55 / 60 / 75 | – |
| CZ EVO 3 (BO6) | 30 | 50 | – | – | 20 |
| MK.78 (BO7) | 75 | 250 | – | 100 / 125 / 150 | – |
| XM325 (BO7) | 60 | 200 | – | 75 / 100 / 125 | – |
| PU-21 (BO6) | 75 | 250 | – | 100 / 125 / 150 | – |
| GPMG-7 (BO6) | 50 | 200 | – | 75 / 100 / 125 | – |
| MG 34 (MW19) | 50 | 200 | – | 75 / 100 / 125 | – |
| RAAL MG (MW19) | 75 | 250 | – | 100 / 125 / 150 | – |
| Sokol 545 (BO7) | 102 | 250 | – | 110 / 125 / 150 | – |
| QBZ-97 LSW (MWIII) | 75 | – | 30 | – | – |
| HK MG36 (MWIII) (MWIII) | 100 | – | 30 | – | – |
| Kastov LSW (MWIII) | 95 | – | 45 | – | 30 |
| Steyr AUG HBAR (MWII) | 42 | 100 | – | – | 30 |
| RPK (MWII) | 40 | 75 | – | – | 30 |
| L86A2 (MW19) | 30 | 100 | – | 40 / 60 | 20 |
| HK MG36 (MW19) (MW19) | 100 | – | 30 | – | – |
| Oris 8.6 (MW4) | 10 | 30 | – | 12 / 15 / 20 | – |
| MAR-9 (MW4) | 20 | 60 | – | 25 / 30 / 40 | – |
| Warden 308 (BO7) | 8 | 20 | – | 10 / 12 / 15 | – |
| KRS-7.62 (BO7) | 20 | 60 | – | 25 / 30 / 40 | – |
| Swordfish A1 (BO7) | 30 | 75 | – | 35 / 40 / 50 | – |
| SWAT 5.56 (BO6) | 30 | 75 | – | 35 / 40 / 50 | – |
| KAC SR-25 (BO6) (BO6) | 20 | 50 | – | 25 | 10 |
| ACR DMR (MWIII) | 10 | 45 | – | 15 / 20 / 30 | – |
| DM56 (MWIII) | 20 | 50 | – | 25 | 10 |
| CZ BREN 2 DMR (MWIII) | 10 | 35 | – | 15 / 20 / 25 | – |
| SIG Sauer 716 (MWII) | 20 | 50 | – | 25 | 10 |
| TAQ-M (MWII) | 20 | 50 | – | 25 | 10 |
| KAC SR-25 (MWII) (MWII) | 20 | 50 | – | 25 | 10 |
| Mk 14 EBR (MW19) | 20 | 50 | – | 25 | 10 |
| M34 Novaline (BO7) | 20 | 60 | – | 25 / 30 / 40 | – |
| M8A1 (BO7) | 32 | 75 | – | 36 / 40 / 48 | – |
| AEK-971 (BO6) | 30 | 95 | – | 45 / 60 | 20 |
| M16A1 (BOCW) | 30 | 100 | – | 40 / 60 | 20 |
| Steyr AUG A1 (BOCW) | 30 | 100 | – | 42 | – |
| M14 (BOCW) | 20 | 50 | – | 25 | 10 |
| XR-3 Ion (BO7) | 15 | 35 | – | 18 / 21 / 24 | – |
| ZRG 20mm (BOCW) | 3 | 7 | – | 4 / 5 / 6 | – |
| HDR (MW19) | 5 | 15 | – | 7 / 9 / 10 | – |
| VS Recon (BO7) | 6 | 15 | – | 8 / 9 / 10 | – |
| Hawker HX (BO7) | 7 | 15 | – | 8 / 9 / 10 | – |
| Strider 300 (BO7) | 8 | 18 | – | 9 / 10 / 12 | – |
| LW3A1 Frostline (BO6) | 5 | 15 | – | 7 / 9 / 10 | – |
| Longbow (MWIII) | 10 | 35 | – | 15 / 20 / 25 | – |
| MORS (MWIII) | 1 | 5 | – | 2 / 3 / 4 | – |
| FJX Imperium (MWII) | 5 | 15 | – | 7 / 8 / 10 | – |
| Carrack .300 (MWII) | 6 | 15 | – | 7 / 8 / 10 | – |
| LW3 - Tundra (BOCW) | 5 | 10 | – | 6 / 7 / 8 | – |
| Shadow SK (BO7) | 10 | 25 | – | 12 / 14 / 16 | – |
| LR 7.62 (BO6) | 5 | 15 | – | 7 / 9 / 10 | – |
| LA-B 330 (MWII) | 5 | 15 | – | 7 / 8 / 10 | – |
| Victus XMR (MWII) | 5 | 15 | – | 7 / 8 / 10 | – |
| USAS-12 (BO6) | 20 | – | 10 | – | – |
| MX Guardian (MWII) | 15 | 32 | – | 20 / 25 | – |
| Fostech Origin-12 (MW19) | 20 | 30 | 8 | – | – |
| AA-12 (MW19) | 20 | 32 | 8 | – | – |
| Echo 12 (BO7) | 12 | 25 | – | 14 / 16 / 20 | – |
| Saiga-12 (MWIII) | 8 | 20 | – | 12 | 5 |
| Vepr-12 (MWII) | 8 | 20 | – | 10 / 12 | 5 |
| Velox 5.7 (BO7) | 15 | 50 | – | 20 / 30 | – |
| Glock 18 (MWII) | 17 | 50 | – | 24 / 33 | 10 |
| Jäger 45 (BO7) | 12 | 30 | – | 15 / 18 | – |
| Krait P68 (MW4) | 10 | 25 | – | 12 / 15 | – |
| PM-40 Anvil (MW4) | 12 | 30 | – | 15 / 18 | – |
| CODA 9 (BO7) | 20 | 50 | – | 26 / 32 | – |
| GS45 (BO6) | 10 | 25 | – | 12 / 15 | – |
| Glock 17 (MWII) | 17 | 50 | – | 24 / 33 | 10 |
| FTAC Siege (MWII) | 32 | 50 | – | 36 / 40 | – |
| MK18 CQBR (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| MK12 SPR (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| M16A4 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| C7A2 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| SIG MCX Rattler (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| HK G36K (CONV) | 30 | 100 | – | – | – |
| HK G36C (CONV) | 30 | 100 | – | – | – |
| AK-104 (CONV) | 30 | 75 | – | 40 | 20 |
| HK MP5K (CONV) | 30 | 100 | – | 40 | 15 |
| FN Mk 20 SSR (CONV) | 20 | 50 | – | – | 10 |
| HK HK416 (PF) | 30 | 100 | – | 40 / 60 | 20 |
| Daewoo K2 (PF) | 30 | 100 | – | 40 / 60 | 20 |
| Daewoo K1A (PF) | 30 | 100 | – | 40 / 60 | 20 |
| Type 88 (PF) | 75 | 100 | – | – | – |
| Ruger 10-22 (PF) | 10 | 50 | – | 15 / 25 | – |
| M110A1 CSASS (PF) | 20 | 50 | – | 25 | 10 |
| RPK-16 (PF) | 95 | – | 45 | – | 30 |
| RPK-12 (PF) | 45 | 95 | – | 60 | 30 |
| SMX-9 (PF) | 30 | 75 | – | 33 / 40 / 50 | – |
| FIVE-0 (PF) | 35 | 71 | – | 50 | 20 |
| SCX-12 (PF) | 10 | 30 | – | 12 / 15 / 20 | – |
| USFA ZiP 22 (PF) | 10 | 50 | – | 15 / 25 | – |
| C8A3 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| C25 (CONV) | 30 | 50 | – | – | 20 |
| M231 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| LSV M-04 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| Colt 633 (CONV) | 32 | 100 | – | – | 20 |
| M27 IAR (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| HK M38A7 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| M28 GDMR (CONV) | 20 | 50 | – | 25 | 10 |
| PL8 (CONV) | 10 | 100 | – | 30 | – |
| L85A2 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| L22A2 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| EF88 (CONV) | 30 | 100 | – | 42 | – |
| AK-15 (CONV) | 30 | 75 | – | 40 | 20 |
| AK-19 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| VHS-D2 (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| FN HAMR (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| RPK-74 (CONV) | 45 | 95 | – | 60 | 30 |
| FALO 50.41 (CONV) | 30 | 50 | – | – | 20 |
| SA58 SPR (CONV) | 20 | 50 | – | 30 | 10 |
| M21 (CONV) | 20 | 50 | – | 25 | 10 |
| MCR STANAG (CONV) | 30 | 100 | – | 40 / 60 | 20 |
| SKS-M (CONV) | 30 | 75 | – | 40 | 20 |

## Looked at and not converted

- PKM, MG 34, MG 42, MG3, M60, Negev NG7, MG4, MG5, GPMG-7, Type 73 (its real top magazine is not modelled): belt only, no magazine port that is known to us.
- RPD: belt drum only.
- Tube-fed shotguns other than the 870: no factory magazine version in the game list, the Mossberg 590M already is one.
- Kar98k, Karabiner 31, Springfield-type rifles: detachable kits exist but are not common enough to claim for this game.
