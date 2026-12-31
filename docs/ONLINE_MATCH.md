# Matches against real players

ARENA FPS, Team Deathmatch, up to 4 v 4. The first mode over the line; everything in here is written so that others can follow (last section).

## How it is built

```
 browser                                   match server (online/match)
 ┌──────────────────────────────┐          ┌──────────────────────────────────────┐
 │ arena_online.js  page, line  │──/desk──▶│ desk.mjs   who looks, rooms, codes   │──▶ Firebase: who he is,
 │ play.js          hands, view │          │   │ makes                            │    his name, his party
 │ net_guest.js     prediction  │──/match─▶│ room.mjs   seats, clock, lost lines  │    (read with his own token)
 │ sim.js  THE SAME RULES       │◀─30/s────│ net_host.js + sim.js  THE SAME RULES │
 └──────────────────────────────┘          └──────────────────────────────────────┘
```

There is one set of rules, `arsenal/src/arena/sim.js` with everything it uses (weapons, damage, equipment, doors, perks). Offline it runs in the page, with computer players. Online it runs on the server, with a person's words behind every body; the page runs it too, but only for the player's own body and to draw.

| File | Job |
|---|---|
| `arsenal/src/arena/net_wire.js` | what both ends agree on: steps, bits, movement state, the shot |
| `arsenal/src/arena/net_host.js` | the match as it is: input, checks, looking back in time, what is sent |
| `arsenal/src/arena/net_guest.js` | the match on a device: prediction, correction, the others |
| `arsenal/src/arena/net_maps.js` | on which maps it can be played (69 of 88) |
| `arsenal/arena_online.js` | the page ONLINE, the connection, notices during a match |
| `online/match/desk.mjs` | matchmaking, parties, private rooms |
| `online/match/room.mjs` | one match: keys, seats, loading, reconnecting, the end |
| `online/match/kit.mjs` | is this loadout possible: era, parts, equipment |
| `online/match/fits.mjs` | made by `arsenal/tools/online_fits.sh`: which part fits which gun |
| `online/match/who.mjs` | checks the signature of the Firebase token, reads name and party |
| `online/match/worker.mjs`, `wrangler.toml`, `dist/worker.js` | on Cloudflare |
| `online/match/node.mjs` | as one program, for the tests or a server of one's own |

## Decisions

- **The server decides everything that counts**: position, hits, damage, ammunition, equipment, points, the end. A device sends keys, view, "trigger pulled", "reload finished".
- **Own movement at once.** Client and server play the same keys through the same function in steps of 1/120 s. The device says where it believes to be; only if that is off by more than 9 cm it gets the true state, walks the steps since then again, and the difference to the eye goes away softly. In the tests this happens less than twice a minute.
- **The others a moment late.** Shown 70 to 340 ms behind, as much as the line needs to move evenly.
- **Shots are judged as the shooter saw it**, up to 0.4 s back. On a line slower than about 200 ms one has to lead a little.
- **Spread** comes from the same row of chances at both ends, so the tracer one sees is the bullet that counts.
- **WebSocket.** Reliable and in order; a lost packet shows as a short delay. WebRTC would be quicker on bad lines and needs a relay that costs money.
- **30 packets a second each way**, only what has changed. About 6 to 12 KB/s for a player.
- **One object (process) for each match**, so that building one map does not disturb another match.
- **Friends' party is not kept twice.** The server reads it from Firebase with the token of each player.
- **No service key anywhere.** The server cannot write to the database, so results are kept on the device like those of any other match, and there are no online rankings yet.

## Without an account

A guest may look for a match and use rooms with a code. The match server sees from the signed guest login of Firebase that he has no account and gives him a number and a name of its own, `Anon` and five digits, always the same for the same guest login. No friends, no party. A suspended player could come back as a guest; to let only accounts in, set `GUESTS = "0"` in `online/match/wrangler.toml` and push.

The PRIVATE MATCH screen offers the rooms too (`friends` in `arena_online.js`). Test: `frontend/tests/online_guest_test.py`.

## What is checked

Steps against time (no running faster), position, rate of fire, rounds in the gun, reload time, swap, how far the sight can be up, place of the muzzle, weapon in the hands, alive or not, equipment left and its pause, loadout against era and fit, size and rate of messages, room codes (8 wrong ones a minute), keys for a seat. What cannot be is left out and written into the log with player, match and ping.

This is a first layer, **not an anti-cheat**. Not covered: programs that aim for the player, programs that show opponents behind walls (positions of all are sent to all), recoil that is held down by a program, and whether a weapon was really unlocked (progress lives on the device).

## Starting it (once, all in the browser)

You need: the three steps of `docs/ONLINE_SOCIAL.md` (Email/Password on, rules, `open`), and then:

1. Make a free account at **dash.cloudflare.com**. No card.
2. **Workers & Pages › Create › Import a repository** (or "Connect to Git"), sign in to GitHub, choose **Game49**.
3. Settings of the build: name `pcm-match`, **root directory** (Path) `online/match`, build command empty, deploy command `npx wrangler deploy`. Save and deploy.
4. It shows an address such as `https://pcm-match.YOURNAME.workers.dev`. Opened in the browser it says "PCM GAME match server".
5. Firebase › Realtime Database › Data: under `pcm › meta` add `match` with the value `wss://pcm-match.YOURNAME.workers.dev` (wss, no slash at the end).

From then on ONLINE in ARENA FPS finds the server. Every push to the repository that changes `online/match` deploys by itself. To switch it off: delete `pcm/meta/match`.

Log of results and suspicious things: Cloudflare › the worker › Settings › Variables and Secrets › add the **secret** `ADMIN` with a word of your own, then open `https://…workers.dev/log?key=THATWORD`. The last 1,000 rows.

After changing rules, weapons or parts of ARENA FPS: `sh online/match/build.sh`, or players and server disagree. `VER` in `net_wire.js` and `arena_online.js` goes up when the words change; old pages are then told to reload.

## Costs

Cloudflare, free plan (prices as read on 31 December 2026, no card needed): 100,000 requests a day, where 20 incoming WebSocket messages count as one; 13,000 GB-s a day. A full match of eight people for ten minutes uses about 7,200 requests and 77 GB-s, plus the desk while anybody is on the page.

| Free plan, a day | |
|---|---|
| 8 players at a time | about 14 matches of 10 minutes (requests run out first) |
| 2 players at a time | about 55 matches |

When it is used up, connections are refused until the next day (UTC): nothing is charged. The paid plan is 5 US$ a month and holds about 140 full matches, then roughly 0.001 US$ for each more. The Firebase side stays on its free plan: a match does not use it, only the friends list does.

## Testing

```
cd online/dev && npm i && npm run auth   (three terminals)
npm run db
npm run match
node net_test.mjs          rules, lines, cheating, reconnecting: the real two ends, time as a number
node net_test.mjs --all    all maps
node desk_test.mjs         matchmaking
python3 ../../frontend/tests/online_match_test.py    browsers with real test accounts
```
`slow_line.mjs` puts delay, unevenness and lost packets between a browser and the server.

## Other modes later

`Host` takes a mode; what Free For All, Hardpoint, Kill Confirmed and Domination need is the state of their points in `snap()` and in `Guest.wide()`. Maps with water, no gravity, the train, flying suits and cables need the movement fields of `swim.js`, `zerog.js`, `aero.js`, `cable.js` in `MOVE`, and their own clocks sent along. Streak rewards need the list `ents` sent like `pr` and `zones`. Brawl can use desk, room, keys and who as they are, with a host of its own.
