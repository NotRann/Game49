# Gunsmith test report

All tests are automated and ran in emulated Chromium with a software renderer. **Not tested:** real phones, Safari, Firefox, a real graphics card, players using it by hand.

| Test | Result |
|---|---|
| `arsenal/tools/audit_mounts.mjs`: every weapon with every part that fits, one at a time | 23,817 configurations, 0 problems |
| `frontend/tests/gunsmith_test.py` | 66 of 66 |
| `frontend/tests/arsenal_test.py` (updated for built weapons) | 39 of 39 |
| `charselect_test`, `hq_back`, `hq_onestep`, `hq_integration`, `hq_mobile` | 51, 24, 46, 43 and 28 checks, 0 failed |
| Realism (Phaser) match started with a customised gun | the player held an MP5A3 with 39 rounds, silenced, 3× zoom, 3 parts |

The mounting audit fails a configuration when a part is missing, has broken geometry, does not touch the weapon, leaves a gap at the muzzle, or when an underbarrel part runs into the magazine. It does not prove that every pair of parts looks right together. Contact sheets of all 338 weapons, all rifle and pistol attachments, and 35 weapons with nine parts were also checked by eye.

`gunsmith_test.py` covers: model status of all weapons, refusal reasons, stat numbers against Realism's own weapon builder (852 configurations), mounting, swapping and removing, camera, tap on a part, builds (save, rename, duplicate, delete, compare, switch, reset), equipping, parts kept per gun, reload of the page, an old save with a part that no longer fits, a damaged save, the Operations screen, an Operations fight, GPU memory, four phone and tablet sizes with pinch and drag, and a browser without WebGL.

## Problems found by the tests and fixed

* Launchers ran into curved rifle magazines; they now sit further forward.
* Vertical grips hit the drum of the Bizon and the belt box of the PKM; those guns no longer offer the slot.
* Grips floated under the barrel jackets of the MG 34 and Ameli.
* Ammunition had no visible part on guns without a detachable magazine.
* Pistol damage, accuracy and mobility had no valid number because the class table has no entry for them; they now use Realism's values.
* The workshop opened on a melee fighter by default.
