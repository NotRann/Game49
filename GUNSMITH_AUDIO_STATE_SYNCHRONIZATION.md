# State and timing

- The reload clips fire short words (`out`, `in`, `back`, `fwd`) from the same event list that moves ammunition. `part()` in `engine.js` turns the word into the real part of the weapon in hand.
- One event, one sound. No second timer exists, so sound cannot drift from the picture; slow motion delays both.
- Weapon switch, firing out of an inspection, or a broken-off reload: the clip is dropped with its remaining events, and what sounds is faded in 40 ms (`hush`).
- Tested: 295 weapons, reload broken off by a switch at 30 %: nothing of the reload is heard afterwards.
