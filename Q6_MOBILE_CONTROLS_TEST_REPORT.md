# Q6 Mobile Controls & HUD — Test Report

**All testing is automated/emulated in headless Chromium (touch emulation, CDP touch events). No real phone, tablet, Safari or Firefox was used. No human playtest. Audio not assessed. The reference screenshot mentioned in the spec was not received (only the text spec), so design followed the text.**

## Performed (passed)
| Test | Method | Result |
|---|---|---|
| Move + aim simultaneously | CDP 2-finger touch (left+right stick) | both sticks `.on`, aim stick `.fire` at >.75; |
| Release | touchEnd | both states cleared |
| Sneak toggle on/off | tap | ON badge toggles correctly |
| Unarmed gating | state check | RLD/WPN dimmed; panel shows FISTS · UNARMED |
| Armed gating | give pistol + shotgun | WPN active with badge 3, RLD enabled |
| Weapon switch | tap WPN | panel switches PISTOL -> SHOTGUN |
| Reload | tap RLD / forced startReload | RELOADING bar shown (screenshot) |
| Objective change | `hud.objective` | swap animation class applied, UPDATED chip |
| Low health | hp 20 | `q6low` class, vignette opacity ~.9 |
| Damage direction | `hud.hurt(angle)` | wedge rendered (screenshot) |
| Layout | screenshots at 844x390, 667x375, 390x844, 360x640, 768x1024 | no page errors; inspected landscape and portrait visually |
| Desktop 1100x640 | no touch | 0 virtual joysticks |
| Regression | scripted bots Missions 02–08 | all complete, 0 page errors |
| Mission 01 | load | HUD renders, 2 sticks, 0 errors |

## Not tested / limits
- Real-device touch latency, multi-touch palm rejection, notch/safe-area on real hardware (CSS env() only).
- Telephone/door ACT verbs were verified through code path (bots use them in M02/M03 successfully) but not screenshot-verified per verb.
- Pause/resume was not re-tested separately beyond bot runs (the pause button is unchanged functionally).
- 768x1024 and 360x640 screenshots were generated but only landscape/portrait phone views were inspected closely.
- Contrast/accessibility audit not done.
