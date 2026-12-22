# Character selection — Realism and Brawl
**Scope:** only the two screens drawn by `brPick()` in `brx.js` (Realism when an Operation is set, otherwise Brawl). Views live in `js/charselect.js`. `brPick` keeps the roster, slots, rules, keyboard keys and every action; it passes a context and receives HTML. If a view fails, or `localStorage.csel='classic'`, the original screen is used.
- **Realism — personnel file:** large portrait with call sign, file panel (unit, funding group, role, weapon aptitude, wins, the five existing evaluation scores, saved loadout), roster beside it. On phones the roster is a two-row strip under the portrait.
- **Brawl — versus:** two large fighters split diagonally with VS, team colours, stats mirrored on each side, weapon / skill / ultimate, then the roster. Previewed fighters are muted; confirmed ones are in full colour.
- Only existing data is shown. The free-text notes about classmates are not displayed here.

**Tests:** `frontend/tests/charselect_test.py` 51 / 51 (emulated Chromium). Each mode separately: pick, switch, remove, random, search, role and platoon filters, keyboard, artwork loading, 4 phone/tablet sizes, and a real match started with exactly the chosen characters. Isolation: computed styles of Smash, Tactical Brawl, mini-games, cards, story, the Brawl hub and the character app are unchanged. That test caught and removed a class-name collision with the hub.
**Also fixed on these screens:** platoon tabs did not filter the roster, because an older style overrode them.
**Not tested:** real devices, Safari, Firefox, screen readers. The other modes' own pickers beyond those listed were not compared one by one.
