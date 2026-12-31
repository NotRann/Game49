# Falls, killcam, best of the match (v2.31) — built 30 Dec 2026
Universe: `PCM_REALISM_ARENA`. No damage, no kill, no score changed. There is no network play: everything is on this device and against computer players, and what is said about "all players see the same" means only that nothing here is left to chance.

## Audit
Already there: the record of the last eleven seconds (`replay.js`: places, views, shots, thirty times a second), the last kill and the best run at the end, a podium. Missing: any difference between one fall and another (every body tipped over backwards like a board and disappeared), a killcam, a fall for the player himself (the picture jumped down 1.1 m), hands at the end.

## How they fall — `fall.js`
`M.kill` writes down how the blow came (`b.die`: direction, gun, blast or blade, how hard, how high). From that: sudden collapse, backward, forward, sideways, knees first, stagger then fall, turning out of balance, thrown by a blast, carried on by his own run, sliding down a wall, going limp when he was already lying.
Half animation, half physics: the trunk is a rod that tips under its own weight from the push it got and bounces once, the knees give as the hips come down, head and arms follow late, the weapon leaves the hands, falls and lies flat. Three looks at the ground and one at the wall a frame, no solver. It is worked out from the numbers of the match alone, so a replay shows the same fall.
**Not a full ragdoll:** arms and legs do not collide with things one by one.

## His own fall — `killcam.js`, `deathCam`
The view sinks with the body in half a second, rolls to one side, looks up or down depending on where he was hit, the weapon drops out of the picture, colours fade. It stops before walls. With less motion wanted it only sinks 35 cm.

## Killcam — `arena_last.js`
Starts .95 s after the fall and plays the record itself: the same places, the same shots, the same fall. Nothing is simulated again.
* Through the eyes of the one who did it (default), over his shoulder, or beside the one it hits. `V` changes, `B` slows down (1, ½, ¼), `Space`, `Enter`, `F` or a click ends it; buttons on a phone.
* Who, with what, from how many metres, whether it was the head. A line shows where in the clip the hit is.
* The match goes on behind it. He is not put back while he looks, and can go at any moment; a setting lets him go by itself when it is his turn.
* Nobody did it (a fall, water, himself): the place where it happened, without a name. Two who put out each other both see it. Nothing on record: no killcam. Whatever goes wrong, it lets him go after 14 s at the latest.
* Doors and broken things are shown as they are now, not as they were.

### Since v2.43
Through his eyes means his weapon in the hands: aimed or from the hip, reloading, changing weapon, throwing, striking, his sight and his attachments, until the one it hits is on the ground. A click ends it only after the hit. Online the server keeps the fallen one waiting while he looks, nine and a half seconds at most. Not used in zero gravity. Rockets and grenades in flight are not on record: the throw and the blast are.

## Best of the match
At the end, after the last kill and the best run: his place, his view, his weapon in the hands. Five ways: held firm, inspected, raised, lowered calmly, and now and then a hand that waves about. Which one follows from the result. Beside it score, eliminations, losses, assists, what he did for the goal, his longest run. Switched off, the old podium comes back.

## Settings
Best of the match through his eyes · killcam · its camera · its length · slower at the hit · go by itself · camera falls with me · falls by direction · less camera motion (from the next match). All on, except the last and "go by itself".

## Tested
`frontend/tests/arena_last_test.py` in emulated Chromium: ten kinds of blow three times each, a wall, his own fall, killcam place against the real place (within 10 cm), changing the camera, skipping, no killer, both at once, every switch, the end. Pictures were looked at one by one. **Not done:** a real phone, Safari, Firefox, somebody playing it.
