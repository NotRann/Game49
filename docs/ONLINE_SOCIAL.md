# Friends, presence, messages, party

One social identity for the whole of PCM Game, on top of the accounts (`docs/ONLINE_ARCHITECTURE.md`). No second login, no second profile. The rules are the server: `online/server/build_rules.mjs` writes `database.rules.pcm.json`, `online/dev/social_rules_test.mjs` attacks them.

| File | Job |
|---|---|
| `online/live.js` | the held line: news as they happen, "when I am gone". One line per page, shared with chat and gifts |
| `online/social.js` | the lists, the actions, presence, party upkeep; `window.PCM_SOCIAL` |
| `online/social_ui.js` | the panel at the edge and the notices |
| `online/page.js` | for pages that are documents of their own (dungeon, lane war, Last Thread, Last Ink, Q6, the tree) |

## Records (`/pcm/social`)

| Path | Holds | Read | Write |
|---|---|---|---|
| `requests/{to}/{from}`, `sent/{from}/{to}` | time | the one they belong to | both in one write. New: only the sender, not to himself, not twice, not to friends, not across a block, not if the other takes none, counted |
| `friends/{a}/{b}` | since | `a` | both sides in one write, only by the one who was asked. Either may end it |
| `blocks/{a}/{b}` | time | `a` only | `a`; friendship and requests have to go in the same write |
| `prefs/{pid}` | who may ask, invite, see; what was read | owner | owner |
| `presence/{pid}/{page}` | status, mode, time | friends, unless hidden | owner; the server removes it when the line breaks |
| `parties/{id}` | leader, count, room, mode, members, last change | members, the invited | one member at a time, everything together |
| `memberOf/{pid}` | the one party he is in | owner | owner |
| `invites/{to}/{party}` | from, time | the invited | members of that party; good for 15 minutes, once a minute per person |
| `notes/{to}/{kind_from}` | accepted, removed, made leader | owner | only together with the deed itself, so it cannot be invented |
| `recent/{pid}/{other}` | when, how | owner | only somebody of the same party |
| `reports/{who}/{by}` | kind, text, time | **nobody; read it in the Firebase console** | once a day per pair |
| `limits/{pid}/{kind}` | counter | owner | per hour: 20 requests, 40 invitations, 5 reports. Counted in the same write as the thing itself |

## Presence

Each open page has an entry: `on`, `game`, `match` or `busy`, and the mode. The server removes the entry when the line breaks, whatever happened to the browser; a lost network is noticed by the server after about a minute. Several pages count as one player, the most active one is shown. Entries nobody renewed for 12 minutes do not count. Hidden means that nothing is written at all.

## Party

- Room for 2 to 8, four at first (`PARTY` in `online/config.js`, the bounds also in the rules).
- Ready is ready *for a mode*: when the leader changes the mode, everybody is asked again.
- The leader leaves: the present member who joined first follows. His line breaks: after 60 seconds the same one takes over, by himself, and the rules check the 60 seconds.
- Who has been gone for ten minutes is cleared away by the leader's page.

## Limits

- Search is exact, by user name or player id. There is no list of players, on purpose.
- The free plan allows 100 held lines for the whole project, chat included: about 100 people at the same time.
- A request that is refused does not say why. Somebody who is blocked is not told.
- Reports are written down. Nothing happens by itself.

## Setting it up in Firebase (once)

1. Console, project `game49-b9e97`, **Authentication › Sign-in method**: turn on **Email/Password**. Leave Anonymous on. **Settings › Authorized domains**: `notrann.github.io` has to be there.
2. **Realtime Database › Rules**: the rules that are there stay. Inside `"rules": { … }` add the block `"pcm": { … }` from `online/server/database.rules.pcm.json`, with a comma between the blocks. Publish.
3. **Realtime Database › Data**: add `pcm` › `meta` › `open` with the value `true`. This is the main switch: only now the buttons appear in the game. Setting it to `false` hides them again; saves and accounts stay.
4. To suspend somebody: `pcm/players/{player id}/status` = `suspended`. Reports are under `pcm/social/reports`.
