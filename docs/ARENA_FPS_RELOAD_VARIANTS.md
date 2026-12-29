# Reloading an empty weapon: two ways (v4.51)
Universe: PCM_REALISM_ARENA. The same hands work in the gunsmith range.

**A** the support hand presses the bolt catch (pistols: the slide stop) and the bolt runs forward. **B** the support hand pulls the charging handle (pistols: the slide) and lets go. Both only where the gun has both controls; every other gun keeps its own way.

- Which one comes is chance, never the player's choice: B with 0.3 after an A, never twice in a row, and certain after seven A. Over 600 reloads that was 19–31 % B in the test. Every gun has its own count (`pickVariant` in `arsenal/src/reload.js`). Half-full reloads have no second way.
- Every reload of an empty weapon lasts exactly 0.5 s longer than in v4.47, for all loading kinds (magazine, belt, shells, revolver, clip, rocket). A and B last the same. 22 % of the added time goes to the magazine work, 78 % to the bolt work and the return (`pace`). Half-full reloads, weapon changes and closing a bolt that was left open are as long as before. Bots wait the same half second.
- Ammunition is given once, when the magazine locks. Nothing fires before the end. Changing weapons breaks a reload off as before: before the magazine is in, the gun is still empty; after it, the gun is loaded and the first pull of the trigger closes the bolt.
- The head turns a little toward the part being worked (at most 7.5°), read from where that part is in the picture, so it is always the right side. It is the camera only: the direction of shots does not change. Off with reduced motion.
- Handles on the right are reached by the support hand over the top in way B. Bullpups: the catch is over the magazine, the gun stays pushed forward and muzzle up until it is pressed.

| Class | Guns | Both ways | Empty reload, seconds before → now |
|---|---|---|---|
| Assault rifles | 98 | 57 | 1.25–2.28 → 1.75–2.78 |
| Shotguns | 45 | 0 | 1.12–7.57 → 1.62–8.07 |
| Battle rifles | 21 | 12 | 1.60–2.33 → 2.10–2.83 |
| SMGs | 89 | 35 | 1.24–3.17 → 1.74–3.67 |
| LMGs | 62 | 0 | 1.72–5.15 → 2.22–5.65 |
| Marksman | 63 | 19 | 1.38–6.16 → 1.88–6.66 |
| Snipers | 49 | 5 | 2.11–4.84 → 2.61–5.34 |
| Pistols | 57 | 27 | 0.92–3.69 → 1.42–4.19 |
| Launchers | 16 | 0 | 2.13–6.89 → 2.63–7.39 |
| All | 500 | 155 | +0.500 each |

Factory parts, configured times, before a match mode scales them.

## Guns with one way, and why
- No catch that can be pressed from outside, or none at all: AK family, MP5 and G3 family (own slap), FAMAS, F2000, G36, QBZ, AUG A1, MP9 and others (`NOCATCH`).
- Open bolt: Thompson, MP 40, Sten, Suomi, PPS-43, M231 and others. The bolt waits at the back anyway.
- Pistols without a slide stop lever that is used this way: Luger, C96, Nambu and others (`NOSTOP`).
- Bolt actions, belts, shells, revolvers, launchers, magazines on top or at the side.
- OTs-126 and Stoner 63A: not certain that they have such a catch, so none is shown.

## Guns with both ways
- **Assault rifles**: TR-76 Geist, SIG SG 550, IWI Tavor CTAR-21, Hyeon Burst, DS20 Mirage, ArmaLite AR-18, M16A3, Axion, Cronen Osprey, SIG MCX (BO7), MXR-17, Peacekeeper Mk1, EGRT-17, Maddox RFB, MK35 ISR, Remington ACR, BAL-27, M4A1 Block III, FN SCAR-L, Steyr AUG A3, AAC Honey Badger, B&T APC556, SIG MCX (MWII), Colt Model 723, HK HK433, Colt M4A1, SIG MCX (MW19), SIG SG 551, VX Compact, HS Produkt VHS-K2, M13C, CZ 805 BREN A2, FN FAL, FN SCAR-H, MK18 CQBR, M16A4, C7A2, SIG MCX Rattler, HK HK416, Daewoo K2, Daewoo K1A, C8A3, C25, HK M38A7, L85A2, L22A2, EF88, VHS-D2, Monsoon A3, Whisperline S4, Shuttle K2, Taphan B7, ARX-9 Splinter, KX-40 Breacher, Raven Shift, Phantom-6 Echo, Sable-4 Wraith
- **Battle rifles**: SIG MCX-SPEAR, Patriot XMR, ACR .450, CZ BREN 2 BR, Beretta ARX200, HCAR, FN SCAR-H, FTAC Recon, Cronen Squall, SA58 SPR, Banyan BR8, Estuary R4
- **SMGs**: CMMG Four Six, Dravec 45, Ryden 45K, REV-46, Sturmwolf 45, HK UMP45, Beretta PMX, B&T APC45, KSP 45, LWRC SMG-45, Gremlin, Vector (MWII), Vector (MW19), ISO Nightshade, MPC-25, Razor 9mm, CMMG MkG, CZ EVO 3 (MWIII), Tavor 9mm, HK MP7 (MWII), SIG Sauer MPX, ISO 9mm, LC10, CZ EVO 3 (MW19), B&T APC9, X-58 Nyx, CZ EVO 3, HK MP7 (MW19), SMX-9, Colt 633, PDC-45, Tuktuk 9R, Mantis S2, VXR-12 Manticore, Horizon-40 Vector
- **Marksman**: MAR-9, Swordfish A1, SWAT 5.56, KAC SR-25 (BO6), ACR DMR, DM56, CZ BREN 2 DMR, SIG Sauer 716, TAQ-M, KAC SR-25 (MWII), M34 Novaline, M16A1, MK12 SPR, FN Mk 20 SSR, M110A1 CSASS, M28 GDMR, Needlework S7, Heron DM4, Astral-7 Nightfall
- **Snipers**: Signal .50, Carrack .300, Shadow SK, Mjolnir ASR, Relay L5
- **Pistols**: Velox 5.7, Glock 18, Beretta 93R (BOCW), Beretta 93R (MW19), Makarov PM (MW19), Jäger 45, Deagle (MWII), Deagle (MW19), Krait P68, PM-40 Anvil, CODA 9, Makarov PM (BO6), GS45, Glock 21 (MWIII), SIG Sauer P220, Glock 17, Glock 21 (MW19), Colt M1911A1, SIG Sauer P320, FN Five-seveN, AMT Automag III, LAR Grizzly, GSh-18, AF2011-A1, Walther P38, Tokarev TT-33, Browning Hi-Power

## Checked
- `frontend/tests/arena_empty_reload_test.py`: 24 guns against the v4.47 times; 11 guns played through both ways with the trigger held; breaking off at four moments; chance; parts fitted.
- All 500 guns measured against v4.47: tactical times unchanged, +0.500 s empty, A = B. The two crossbows were timed from start to end.
- Looked at frame by frame in first person: M4A1, SCAR-L, SCAR-H, K2, SG 550, Tavor, L85A2, Tavor 9mm, MP7, Carrack .300, Glock 17, Tuktuk 9R; and the single way of M60, MP5A3, AK-47, Remington 870.
- Not checked: a real phone, a real graphics card, a person playing.
