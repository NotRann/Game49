# Team Brawl 2.0: reading the fight

- **Camera.** Shows everyone when that keeps fighters readable. Otherwise it frames the busiest group with both teams in it and stays there for at least 2.2 s. The view is never wider than 1.9 units per pixel.
- **Fighters.** Team-coloured ring on a dark edge, so it reads on snow, sand and dark floors; health bar with the team shape; name, hidden when two names would collide.
- **Damage.** Numbers that hit the same spot within half a second add up into one. Text never goes under 11 px.
- **Control effects.** One word and a shrinking line above the fighter: frozen, asleep, confused, silenced, blinded, poisoned, slowed, untouchable.
- **Knock-out.** A team-coloured cross and ring mark the place for 2 s.
- **Ultimates.** Small portrait in the lower corner instead of a full-screen cut-in.

The attacks and ultimates themselves were not redrawn here. They were given separate mechanics and pictures in v3.2 (`BRAWL_SIGNATURE_MECHANIC_MATRIX.md`).
