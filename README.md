# เกม 49 — GitHub Pages + PeerJS online

## Upload
1. github.com → **New repository** → name it `game49` → Public → Create.
2. Unzip `game49-github.zip`. Upload **everything inside** (index.html, *.js, img/, .nojekyll).
   - The web uploader takes max **100 files per drop**, and img/ has ~330. Either:
     - use **GitHub Desktop** (drag the folder in → Commit → Push), or
     - upload in batches: root files first, then `img/` in chunks, then `img/t/`.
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
Replace `index.html` (and changed images) in the repo; Pages redeploys automatically.
