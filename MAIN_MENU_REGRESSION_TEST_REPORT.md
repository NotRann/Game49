# Main menu: tests

Emulated Chromium, 390 × 844 with touch unless noted. Not tested: real phones, Safari, Firefox.

| Test | Result |
|---|---|
| `hq_onestep.py`: every entry opened and left with the on-screen button and with the phone's back button, one level at a time, no page errors | 56 of 56 |
| `menu_trace.py`: every button lands on a screen of its own | no dead button |
| `hq_integration.py`: sections, keyboard, launches and returns, saves unchanged (desktop) | 43 of 43 |
| `hq_back.py`: nothing but the menu or the opened screen is ever visible on the way | 26 of 26 |
| `hq_routes.py`: addresses, old ones included | all lead where they should, no errors |
