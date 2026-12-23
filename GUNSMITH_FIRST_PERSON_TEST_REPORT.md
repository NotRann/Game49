# First-person test report

Automated, in emulated Chromium with a software renderer. **Not tested:** real phones, a real graphics card, Safari, Firefox, sound by ear, and how it feels in the hands of a player.

`frontend/tests/gunsmith_fp_test.py`: 39 checks, all passed. It drives the real page.

| Area | Checked |
|---|---|
| All 295 guns and launchers | 7 poses, leaving the sight, one shot (ammunition, recoil, sound), every fire mode for one second against the weapon's own rate, tactical and empty reload (full magazine, action closed, magazine seated, both hands present, one weapon visible), inspection, magazine inspection, switching from hip, while aiming, after a shot, while walking and during a reload |
| 3,960 weapon and optic pairs | sight line centred and free |
| Settings | suppressor, burst, auto sear, hyperburst and built-in suppressor come from the real configuration |
| Desktop panel | hold to fire, release, right button to aim, keys, read-outs, mode, reset, replay, Esc, return to the Gunsmith with the fitted optic |
| Phones (390×844, 360×640, 844×390) and tablet (820×1180) | button size, no overlap with the fire button, fire with one finger while looking with another, aim |
| Memory | five visits leave nothing behind |

## Found and fixed

* The empty reload let go of the magazine because the charging step overwrote the hand position.
* Lever and bolt weapons kept firing while the trigger was held.
* Carry handles of the M82, XM109, M200 and M60 stood in the sight line; they are now folded to the side.
* Sights and optics of the AR-57 and Kel-Tec P50 were inside the magazine on top of the gun; they now sit above it.
* Rear sights and reflex windows were solid blocks; they are now real apertures, notches and open windows.
* The trigger of long pistols such as the Desert Eagle was too far from the grip.
* The laser of the Bizon had nothing to hold on to; that slot is no longer offered for it.

## Known limits

* The partial entries in GUNSMITH_FIRING_ANIMATION_MATRIX.md: feed covers, crossbow string, single-use tubes, very large tube magazines, thermal and night picture.
* Hands are simple gloves. Fingers do not move one by one, and the same grip is used for all weapons of a kind, so on unusual shapes they can overlap the gun slightly.
* Below 20 frames per second the preview runs in slow motion rather than skipping.
