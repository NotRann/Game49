# The online service of PCM Game

One account for the whole game: login, player, copies of the saves. The game does not depend on it. Without a connection, without an account, or while the service is switched off, everything plays as before.

## What was there (audit, 31 December 2026)

| Question | Found |
|---|---|
| Frontend | Plain JavaScript, no build step for the main page (`index.html` loads files by hand with `?v=`). Bundles only for the Arena/Gunsmith engine (`arsenal/src` → `*.min.js`) and Q6 |
| Hosting | GitHub Pages, static files only. No server of our own |
| Backend | Firebase project `game49-b9e97`: anonymous login and Realtime Database (Singapore) for chat, Christmas gifts and the card market (`g49net.js`). Rooms over PeerJS (`peer-room.js`) |
| Identity | None that lasts. A guest login per browser, a freely picked name (`g49me`, `netNick`) |
| Saves | About 200 keys in `localStorage`, each written by its own module. Export and import by hand in the settings. No IndexedDB |
| Security | The rules of the database exist only in the Firebase console, never in this repository |

## What was chosen, and why

| | Firebase Auth + Realtime Database (Spark) | Supabase (Free) | Cloudflare Workers + D1 (Free) | Own server |
|---|---|---|---|---|
| Price now | 0, no card | 0 | 0 | from about 5 USD a month |
| Limit that hurts first | 100 held connections, 1 GB stored, 10 GB out a month | **paused after a week without use** | 100,000 requests a day | upkeep, updates, backups |
| Passwords, mails, recovery | ready | ready | have to be written | have to be written |
| Guests keep their identity | **yes, they already are Firebase guests** | no | no | no |
| Match server later | no | no | yes (Durable Objects) | yes |

Firebase: guests become accounts with the login they already have, passwords and mails are not our code, and nothing costs money. It cannot run a match. The match server is therefore a separate piece that accepts the same login token.

Against being tied to one provider: `online/auth.js` is the only file that knows Firebase Authentication, `online/db.js` the only one that knows the database. Players are known by an id of our own (`pid`), not by the id of the provider.

Sources, read on 31 December 2026: firebase.google.com/pricing, supabase.com/pricing, developers.cloudflare.com/workers/platform/pricing.

## Files

| File | Job |
|---|---|
| `online/config.js` | where the service is. Public values only |
| `online/auth.js` | login, registration, recovery, token |
| `online/db.js` | `get`, `patch` over HTTPS |
| `online/saves.js` | which key belongs to which shelf, copies, putting back. Knows no server |
| `online/account.js` | the state of the account; `window.PCM_ONLINE` |
| `online/ui.js` | the window, loaded when opened |
| `online/server/database.rules.pcm.json` | **the rules on the server. This is where the safety is** |
| `online/dev/` | local stand-ins and the attack tests of the rules |

Friends, presence and party: `docs/ONLINE_SOCIAL.md`. Matches against real players and the match server: `docs/ONLINE_MATCH.md`. **Switching it on in Firebase: the last section there.**

## Records (`/pcm`)

| Path | Holds | Read | Write |
|---|---|---|---|
| `meta/open` | the main switch | all | console only |
| `identity/{login}` | player id | owner | once, with the account |
| `players/{pid}` | login id, user name, date, status, schema | owner | once; status: console only |
| `names/{user name}` | player id. Makes names unique | signed in, one at a time | once, with the account |
| `public/{pid}` | display name, user name, since | signed in, one at a time | owner, every 30 s |
| `savemeta`, `savedata` `/{pid}/{shelf}` | revision, time, device, size, a few counts; the save | owner | owner, next revision only, every 10 s |
| `backups/{pid}/{shelf}` | the copy before | owner | owner, only a true copy of what is there |
| `stats`, `grants` `/{pid}` | results and unlocks decided by a server. Empty for now | signed in / owner | servers only |

Shelves: `fps`, `brawl`, `story`, `more`, `shared`. No list can be read, so nobody can collect players.

## Saves: who owns what

1. The save on a device belongs to the player until he registers.
2. A shelf goes up by itself only if the server still has what this device last sent or took.
3. Anything else is a question: shelf by shelf, with both sides described. Until it is answered nothing is overwritten on either side.
4. Before a save on the device is replaced, the whole device is copied (IndexedDB, the last five). Before a save on the server is replaced by another device, and once a day, the server keeps the old one.
5. If somebody else signs in on a device, the progress there is not taken into his account without asking.
6. Signing out and deleting the account leave the save on the device.

Never sent: sound, graphics, controls, language, own characters and card pictures (may be photographs), the real name picked for the chat.

**What the server cannot promise:** a save is the player's own word. The rules check whose it is, its order and its size, not whether he earned it. Nothing competitive may be read from `savedata`; that is what `stats` and `grants` are for.

## States

`loading`, `closed` (switched off), `guest`, `setup` (login without a player), `authed`, `expired`, `failed`, `offline`, `interrupted` (tries again after 4, 10, 30, 60, 180 seconds and when the network returns).
A login token lives one hour and renews itself. A changed password or a closed account ends the session at the next renewal, one hour at most.

## Local development

```
cd online/dev && npm install
npm run auth        # login emulator, port 9099
npm run db          # database stand-in with the real rules, port 9000
npm run rules       # attacks the rules, needs neither of the two
python3 -m http.server 8797      # in the main folder
```
In the browser console: `localStorage.pcmOnEnv='{"auth":"http://127.0.0.1:9099","db":"http://127.0.0.1:9000"}'`, then reload. On localhost without that line the real service is never asked. Tests: `frontend/tests/online_test.py`.
There are no environment variables and no secrets in this part. `online/dev/env.example` lists what the later server needs.

## Costs

Firebase Spark: 0. Rough size per active player and day: about 40 requests, 2 to 6 MB out if he changes devices, otherwise well under 1 MB; stored 0.2 to 1 MB. The free plan carries a few hundred players. After that Blaze (needs a card): 5 USD per GB stored, 1 USD per GB out.
