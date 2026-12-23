# How an inspection is built

1. `arsenal/src/profiles.js` holds one hand-written order of steps and a tempo for each of the 338 entries, for example `ar|AK-47=L k b R/1.05`: left side, magazine rocked out, bolt handle half back, right side.
2. `arsenal/src/inspect.js` turns that order into one timeline: a pose for every step, hand work, moving parts and sounds. Poses overlap by 0.4 s or more and settle with a small swing, so nothing snaps. Heavier weapons get a slower tempo.
3. `arsenal/src/range.js` plays it with the same objects used for reloads.
4. `arsenal/src/hands.js` moves the hands: 5 fingers with 3 joints each, 10 grips (trigger, wrap, cup, pinch, hook, open palm and others). The hand that touches a part is placed by the point of the hand that touches it, not by its centre.

Magazine steps follow the real lock-up. AK, FAL, G36, HK33, SIG 550, Galil, Dragunov and Saiga magazines rock out at the front lug; STANAG and most SMG magazines drop straight.

**Interruption.** Firing, aiming, reloading or switching ends the inspection at once. Parts that are out of place ease back within 0.2 s, and no shot leaves before that. A second press while inspecting does nothing. An inspection cannot start during a reload.

**Controls.** `I` by default, can be changed in the studio (`pcmFpKeys`). Controller: D-pad up. Phone: the "ตรวจดูปืน" button in the range row, away from the fire button.

**Studio.** "ตรวจปืน" in the Arsenal, or `O` in the range: play, pause, timeline, jump to a step, camera orbit and zoom, ammunition slider, and comparison with a bare weapon or any saved build at the same moment.

The two reference videos could not be opened from this workspace, so the timing follows the written description, not a frame-by-frame copy. No Call of Duty animation or asset is used.
