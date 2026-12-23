# Complete audio audit

Source of truth: `OPX_DATA.WP` (338 weapons), read at run time. No copied list.

## Before
- One generator of about 15 clicks and one gunshot recipe with three pitch settings by class. Every rifle fired the same sound. A suppressor used one fixed sound. A bolt release, a cover and a cylinder shared the same click.
- No room, no distance, no hands, no gear, no steps.

## Now
- 284 weapons with their own gunshot, 11 launchers, 1 crossbow (string), 43 melee weapons.
- 68 kinds of mechanical, magazine, hand and gear sound, each drawn for the weapon in hand (receiver material, size, magazine material and length).
- Everything is synthesised by code in `arsenal/src/audio/`. No recordings, no downloads, nothing taken from another game.

| Cartridge | Weapons |
|---|---|
| 5.56x45 | 52 |
| 9x19 | 38 |
| 7.62x51 | 29 |
| 12 ga | 26 |
| .45 ACP | 17 |
| 5.45x39 | 13 |
| 7.62x39 | 8 |
| 7.62x54R | 8 |
| .50 BMG | 8 |
| rocket | 7 |
| 9x39 | 6 |
| 9x18 | 6 |
| .338 LM | 6 |
| 7.92x57 | 5 |
| 5.7x28 | 5 |
| 9mm hot | 5 |
| 6.5 CM | 5 |
| .300 WM | 4 |
| 40mm | 4 |
| .300 BLK | 3 |
| 6.8x51 | 3 |
| 4.6x30 | 3 |
| .40/10mm | 3 |
| .50 AE | 3 |
| .357 Mag | 3 |
| 5.8x42 | 2 |
| 12.7x55 | 2 |
| 4.73 caseless | 2 |
| .338 NM | 2 |
| gauss | 2 |
| 7.92x33 | 1 |
| .450 BM | 1 |
| 7.62x25 | 1 |
| 8.6 BLK | 1 |
| .30-30 | 1 |
| .30 Carbine | 1 |
| bolt | 1 |
| .408 CT | 1 |
| 20mm | 1 |
| 25x59 | 1 |
| 7.5x55 | 1 |
| 20 ga | 1 |
| .410 | 1 |
| .32 ACP | 1 |
| .500 S&W | 1 |

## Missing or limited
- Range only: Realism and Brawl keep their own sound systems, unchanged.
- The range has no sliding, crouching, prone or jumping, so there are no sounds for them.
- Cartridges of fictional weapons are those of their closest real relative; that is a design choice.
- Not checked: nobody has listened to these sounds in a room, on headphones or on a real phone. The checks prove shape, timing, coverage and state. Whether a gun sounds *good* needs ears.
