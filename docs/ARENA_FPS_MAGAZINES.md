# Magazines that match their cartridge (v2.1)
Universe: PCM_REALISM_ARENA (ARENA FPS, Gunsmith, firing range, proving ground). **Pictures only**: calibre, damage, capacity, reload time, rate of fire, recoil, fitting and ammunition were not touched.

## How
- `arsenal/src/mag_true.js` holds each drawn magazine against its own cartridge (`cart.js`, mm): depth = length of the round + walls and ribs; width = its rows of rounds. What was right is left exactly as drawn. Known shapes that calibre does not give (bend, length) are in `OWN`.
- It runs where the model is built (`forge.js`), so hands, menus, the falling magazine, other soldiers and pick-ups all show the same shape. No extra files, no extra work while playing.
- Where a deeper magazine no longer fits the well, the well is closed around it (`collar`).
- The top rounds between the lips have the length and thickness of the cartridge. Pistol magazines are as deep as their cartridge asks (all were 4 cm before).
- Cartridge and capacity are written on the magazine, small, on both sides (guns at full detail).
- Computer players toss and drop the magazine of their own gun, no longer a plain box.

## Audited: all 500 guns
| Feed | Guns |
|---|---|
| mag | 367 |
| belt | 34 |
| tube | 24 |
| cyl | 18 |
| internal | 17 |
| single | 14 |
| drum | 12 |
| break | 8 |
| helical | 3 |
| twin | 2 |
| cell | 1 |

Box magazines by cartridge:

| Cartridge | Guns | Corrected |
|---|---|---|
| 5.56x45 | 72 | 3 |
| 9x19 | 53 | 4 |
| 7.62x51 | 32 | 4 |
| .45 ACP | 21 | 10 |
| 5.45x39 | 14 | 1 |
| 7.62x39 | 11 | 2 |
| .338 LM | 11 | 11 |
| .50 BMG | 10 | 10 |
| pulse | 10 | 0 |
| 5.7x28 | 9 | 1 |
| 9mm hot | 9 | 3 |
| 12 ga | 9 | 1 |
| 7.62x54R | 8 | 6 |
| .300 BLK | 7 | 0 |
| 6.5 CM | 7 | 3 |
| gauss | 7 | 0 |
| 9x39 | 6 | 2 |
| .300 WM | 6 | 4 |
| 7.62x25 | 5 | 0 |
| 7.92x57 | 4 | 2 |
| 5.8x42 | 3 | 0 |
| 4.6x30 | 3 | 3 |
| .40/10mm | 3 | 0 |
| 9x18 | 3 | 1 |
| .30-06 | 3 | 1 |
| 6mm caseless | 3 | 0 |
| 12.7x55 | 2 | 2 |
| 4.73 caseless | 2 | 0 |
| 7.92x33 | 2 | 2 |
| 6.8x51 | 2 | 0 |
| .50 AE | 2 | 0 |
| .22 LR | 2 | 0 |
| .30 Carbine | 2 | 1 |
| guided 7mm | 2 | 0 |
| 40mm | 2 | 2 |
| 8x22 | 2 | 0 |
| .303 | 2 | 0 |
| .450 BM | 1 | 0 |
| 8.6 BLK | 1 | 1 |
| .408 CT | 1 | 1 |
| 20mm | 1 | 1 |
| 25x59 | 1 | 0 |
| .410 | 1 | 1 |
| .32 ACP | 1 | 0 |
| 12.7x108 | 1 | 1 |
| coil | 1 | 0 |
| .45 WM | 1 | 0 |
| 13mm rocket | 1 | 0 |
| .45 ACP x2 | 1 | 0 |
| 20 ga | 1 | 0 |
| rocket | 1 | 0 |
| 6.5x50 | 1 | 0 |
| 7.7x58 | 1 | 0 |

## Corrected (86 + 4 drawn by hand)
| Gun | Cartridge | Width cm | Depth cm |
|---|---|---|---|
| AS Val (AR) | 9x39 | 2.5 | 7 → 6.15 |
| FG 42 (AR) | 7.92x57 | 2.4 | 7.4 → 9 |
| Han 86 (AR) | 7.62x39 | 2.6 | 7.8 → 6.15 |
| M1 Carbine (AR) | .30 Carbine | 1.7 | 4.4 → 4.87 |
| MK35 ISR (AR) | 7.62x51 | 2.4 | 6.2 → 7.9 |
| Peacekeeper Mk1 (AR) | 5.56x45 | 2.1 → 2.4 | 3.8 → 6.29 |
| STG44 (AR) | 7.92x33 | 2.5 | 6.6 → 5.4 |
| Sable-4 Wraith (AR) | 5.45x39 | 2.5 | 6.4 → 6.4 |
| ShAK-12 (AR) | 12.7x55 | 3 | 7.6 → 9.8 |
| Shuttle K2 (AR) | 5.56x45 | 2.6 | 5.8 → 6.29 |
| Twinrail H2 (AR) | 5.56x45 | 2.6 | 7 → 6.29 |
| AVS-36 (battle rifle) | 7.62x54R | 2.5 | 7.4 → 8.52 |
| FTAC Recon (battle rifle) | 7.62x51 | 2.6 | 6.2 → 7.9 |
| Gewehr 43 (battle rifle) | 7.92x57 | 2.4 | 7.2 → 9 |
| SVT-40 (battle rifle) | 7.62x54R | 2.4 | 7.4 → 8.52 |
| VG 1-5 (battle rifle) | 7.92x33 | 2.5 | 4.2 → 5.4 |
| KORD-R (LMG) | 12.7x108 | 3.8 | 13 → 15.8 |
| M1918A2 BAR (LMG) | .30-06 | 2.5 | 6.9 → 9.28 |
| Swarm M6 (launcher) | 40mm | 5 | 9 → 10.7 |
| Switchyard G3 (launcher) | 40mm | 5.2 | 8 → 10.7 |
| Astral-7 Nightfall (marksman) | 6.5 CM | 2.6 | 7 → 7.98 |
| DM56 (marksman) | 6.5 CM | 2.6 | 6.4 → 7.98 |
| Dragunov (marksman) | 7.62x54R | 2.6 | 7.8 → 8.52 |
| Heron DM4 (marksman) | 6.5 CM | 2.6 | 7.2 → 7.98 |
| KRS-7.62 (marksman) | 7.62x39 | 2.6 | 7.8 → 6.15 |
| Lee-Enfield Mk III (marksman) | .303 | 2.3 | 7.4 → 8.61 |
| Lee-Enfield No.4 (marksman) | .303 | 2.3 | 7.4 → 8.61 |
| MAR-9 (marksman) | 9mm hot | 2.6 | 7.8 → 3.57 |
| Oris 8.6 (marksman) | 8.6 BLK | 2.4 | 6.2 → 7.9 |
| SVU (marksman) | 7.62x54R | 2.6 | 7.8 → 8.52 |
| Swordfish A1 (marksman) | 7.62x51 | 2.6 | 6.4 → 7.9 |
| VSS Vintorez (marksman) | 9x39 | 2.5 | 7 → 6.15 |
| Walther WA2000 (marksman) | .300 WM | 2.8 | 8.6 → 9.28 |
| Akita (shotgun) | 12 ga | 3.4 | 6.2 → 7.8 |
| Riveter (shotgun) | .410 | 3.6 → 2.9 | 7.8 → 7.8 |
| B&T APC45 (SMG) | .45 ACP | 2.7 | 4.6 → 3.84 |
| CMMG Four Six (SMG) | 4.6x30 | 2.1 | 3.8 → 4.45 |
| CMMG MkG (SMG) | 9x19 | 2.5 | 4.2 → 3.57 |
| CZ EVO 3 (SMG) | 9x19 | 2.2 | 4.4 → 3.57 |
| CZ EVO 3 (MW19) (SMG) | 9x19 | 2.2 | 4.4 → 3.57 |
| CZ EVO 3 (MWIII) (SMG) | 9x19 | 2.2 | 4.4 → 3.57 |
| Dravec 45 (SMG) | .45 ACP | 2.7 | 4.8 → 3.84 |
| HK MP7 (MW19) (SMG) | 4.6x30 | 2.2 | 3.8 → 4.45 |
| HK MP7 (MWII) (SMG) | 4.6x30 | 2.2 | 3.8 → 4.45 |
| HK UMP45 (SMG) | .45 ACP | 2.7 | 4.8 → 3.84 |
| Horizon-40 Vector (SMG) | 9mm hot | 2.6 | 4.8 → 3.57 |
| Ingram MAC-10 (SMG) | .45 ACP | 2.6 | 4.4 → 3.84 |
| KSP 45 (SMG) | .45 ACP | 2.7 | 4.8 → 3.84 |
| LWRC SMG-45 (SMG) | .45 ACP | 2.7 | 4.8 → 3.84 |
| M3A1 (SMG) | .45 ACP | 2.8 | 4.6 → 3.84 |
| Mantis S2 (SMG) | 9mm hot | 2.1 | 4.2 → 3.57 |
| OTs-9 (SMG) | 9x18 | 2.2 | 3.9 → 3.1 |
| PDC-45 (SMG) | .45 ACP | 2.7 | 4.8 → 3.84 |
| Ryden 45K (SMG) | .45 ACP | 2.7 | 4.8 → 3.84 |
| Sturmwolf 45 (SMG) | .45 ACP | 2.7 | 4.8 → 3.84 |
| VXR-12 Manticore (SMG) | 5.7x28 | 3 | 6.4 → 4.65 |
| AI AWM (sniper) | .338 LM | 2.9 | 9 → 10.15 |
| AI AX50 (MW19) (sniper) | .50 BMG | 3.6 | 13 → 14.9 |
| AI AX50 (MWII) (sniper) | .50 BMG | 3.6 | 13 → 14.9 |
| AI AX50 (MWIII) (sniper) | .50 BMG | 3.6 | 13 → 14.9 |
| Barrett M82 (sniper) | .50 BMG | 3.8 | 13.4 → 14.9 |
| Barrett MRAD (sniper) | .338 LM | 2.9 | 9.4 → 10.15 |
| CheyTac M200 (sniper) | .408 CT | 3.2 | 11 → 11.9 |
| DSR-50 (sniper) | .50 BMG | 3.6 | 12 → 14.9 |
| Dragunov (BO6) (sniper) | 7.62x54R | 2.6 | 7.8 → 8.52 |
| Dragunov (MW19) (sniper) | 7.62x54R | 2.6 | 7.8 → 8.52 |
| FJX Imperium (sniper) | .338 LM | 3.2 | 11 → 10.15 |
| FN Ballista (sniper) | .338 LM | 2.8 | 9 → 10.15 |
| GM6 Lynx (sniper) | .50 BMG | 3.6 | 13.4 → 14.9 |
| HDR (sniper) | .50 BMG | 3.4 | 13 → 14.9 |
| Hawker HX (sniper) | .338 LM | 2.8 | 8.8 → 10.15 |
| KG-7 Vulcan (sniper) | .300 WM | 2.7 | 8 → 9.28 |
| Kestrel LR1 (sniper) | .300 WM | 2.8 | 8.6 → 9.28 |
| LA-B 330 (sniper) | .338 LM | 2.9 | 9 → 10.15 |
| LW3 - Tundra (sniper) | .338 LM | 3 | 9.6 → 10.15 |
| LW3A1 Frostline (sniper) | .300 WM | 2.7 | 8 → 9.28 |
| Mjolnir ASR (sniper) | .338 LM | 3 | 8.8 → 10.15 |
| PGM Hecate II (sniper) | .50 BMG | 3.6 | 12.6 → 14.9 |
| Relay L5 (sniper) | 7.62x51 | 2.9 | 8.6 → 7.9 |
| Sako TRG-42 (sniper) | .338 LM | 2.9 | 9 → 10.15 |
| Signal .50 (sniper) | .50 BMG | 3.6 | 13.4 → 14.9 |
| Signalman 12 (sniper) | .50 BMG | 3.8 | 13 → 14.9 |
| VKS Vykhlop (sniper) | 12.7x55 | 3 | 7 → 9.8 |
| Vantage-88 Longsight (sniper) | .338 LM | 3.2 | 8 → 10.15 |
| Victus XMR (sniper) | .338 LM | 3.6 | 13 → 10.15 |
| ZRG 20mm (sniper) | 20mm | 4.4 | 13 → 15.4 |

By hand in `legacy_models.js`: Bren, Type 96, Type 99 and Johnson (depth), Garand (clip).

## Left as they were on purpose
- MX Guardian: a drum across the gun
- Akita Akimbo: pistol magazines
- Warden 308: rotary
- Ruger 10-22: ten round rotary
- Zastava M93: the game lists 7.92x57, the real rifle fires 12.7 mm; the magazine follows the rifle, the entry in the data was left alone
- Barrett XM109: 25 mm, size of the round is our estimate

## Still approximate
- Drums, twin drums, pans, helical magazines and belt boxes: outer shape by eye, not measured against the cartridge.
- 12.7x55, 20 mm and 25 mm: the size of the round is our estimate.
- Invented energy weapons: there is no cartridge to measure by.
- Magazines are generic for their type. The ribs and floor plates are not those of a certain maker, and the magazines of one gun with different attachments keep the depth of its standard cartridge.
- Compared with published cartridge sizes, not with photos of all guns one by one.

## Checked
Reload times of all 500 guns, half full and empty, ordinary and fast, against v2.0: no difference. The choice of hand movement still goes by the size as first drawn, so a deeper magazine changes no time.

`arsenal/tools/gun_side.py OUT.jpg ALL` draws before and after side by side; the corrected ones were looked at in it. Reload tests: see ARENA_FPS_CONDUCT.md.

Picture: `docs/magazines_before_after.jpg` (left before, right after).
