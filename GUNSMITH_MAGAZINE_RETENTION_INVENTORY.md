# Magazine inventory

Code: `arsenal/src/mags.js`. The rules of Realism and Brawl are not changed.

- Every magazine has an id and its own number of rounds. The number is written when it leaves the weapon and read when it goes back in.
- The chambered round stays in the weapon. A reload with rounds left ends at capacity + 1. Belt weapons fire from an open bolt and get no extra round.
- Spares: 4 for long guns, 3 for pistols, 2 for drums and belt boxes. The fullest one is taken first. If nothing fuller is left there is no reload.
- An old magazine is in the inventory from the moment it leaves the well, the fresh one until it is latched. A reload broken off anywhere loses nothing; the next one starts with the fresh magazine.
- Automatic keeps magazines with rounds in them and drops empty ones. "All" keeps every one, "drop" none.
- Rounds are lost only by dropping a magazine. New magazines come only from the refill button, a reset, or when every spare is empty; the range then says so.
