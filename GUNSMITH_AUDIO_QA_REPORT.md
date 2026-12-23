# Audio QA

| Check | Result |
|---|---|
| Weapons in the registry / answered | 338 / 338 |
| Firearms without cartridge | 0 |
| Broken or silent buffers | 0 |
| Blind test, one new shot picked out of 284 weapons | 91 % of 95 |
| Blind test, five shots | 100 % of 95 |
| Gap to the closest other weapon | smallest 1.16 dB, median 2.23 dB |
| The same weapon against itself | median 1.67 dB |

The blind test is a program comparing spectra. It says the sounds are different, not that a person would name the gun.
Closest pairs: ar · MK35 ISR and br · ACR .450 (1.16 dB); ar · FAMAS Valorisé and smg · Dravec 45 (1.66 dB); smg · Dravec 45 and ar · FAMAS Valorisé (1.66 dB); ar · AK-103 and ar · TKB-022PM (1.71 dB).

`frontend/tests/gunsmith_audio_test.py`: timing, order, mechanism, ammunition, interruption, idle silence, voices, studio on desktop, phone and landscape sizes (emulated).

Not checked: nobody has listened to these sounds in a room, on headphones or on a real phone. The checks prove shape, timing, coverage and state. Whether a gun sounds *good* needs ears.
