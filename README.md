# เกม 49 — GitHub Pages + PeerJS online

## Upload
1. github.com → **New repository** → name it `game49` → Public → Create.
2. Unzip. There are **no folders**: every file sits at the top level (thumbnails = `t_*.jpg`, quiz crops = `c_*.jpg`).
   Add file → Upload files → drag files in (max **100 per drop**, so ~4 batches) → Commit.
3. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. Wait ~1 min. Game is at `https://<your-username>.github.io/game49/`.

## Playing online (🌐 ออนไลน์)
- Same as in the artifact: one player creates a room (gets a code), the friend types the code.
- Works for 🃏 card game, 🗳️ Brawl, ⚽ football.
- Connection is phone-to-phone (WebRTC via PeerJS). The public PeerJS server only introduces the two phones.

## If friends can't connect
Some networks (school/hospital Wi-Fi, some 4G) block direct connections. Fix: add a free TURN relay.
1. Sign up at metered.ca → TURN server → copy the credentials.
2. In `peer-room.js`, add them to `ICE`, e.g.
   `{urls:'turn:global.relay.metered.ca:80', username:'…', credential:'…'}`

## Not available outside the artifact
- Krathong wall (shared database) and "viewers online" counter.
- Saves/unlocks are per browser, so players start fresh on the new link (BETA49 still works).

## Updating later
1. Repo page → **Add file → Upload files**.
2. Drag in only the changed files (usually just `index.html`, plus any new `x__.jpg` / `t_x__.jpg`).
3. Same name = overwrite. Scroll down → **Commit changes**.
4. Wait ~1 min (Actions tab shows a green ✓ when live).
5. Open the game in a private/incognito tab or hard-refresh — browsers cache the old version for ~10 min.
Small text fix? Click the file → ✏️ pencil → edit → Commit.
