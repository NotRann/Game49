# Hands and equipment (v3.29)

`arsenal/src/throws.js` holds one entry per item: grip, how it is held up, how it is drawn back, let go and followed through, and what the right hand does. `range.js` plays it with the hands, joints and springs that reloads use. Fingers close on the real surface of each model.

## Lethal: both hands

The gun hangs low and comes back up by itself.

| Item | Right hand | Left hand |
|---|---|---|
| M67 | hooks the ring, pulls it aside | overhand |
| M26 | pinches the ring, turns and pulls down | from the side, rolled wrist |
| Semtex | tears the red cord up | pushed, open palm |
| Impact | twists off the red cap | short snap |
| Thermite | pulls the ring up and back | heavy, stiff arm |
| Molotov | brings a lighter to the rag | high lob |
| C4 | carries the other side, thumb over the switch | both hands push it away |
| Proximity mine | carries the other side, turns the plate | both hands set it down |
| Throwing knife | hands it over by the handle | takes the blade, flicks it across |

## Tactical: one hand

The gun stays in view in the right hand. The thumb of the left hand works the item. The C4 remote is held the same way.

| Item | Thumb | Throw |
|---|---|---|
| M84 | pushes the ring off | high and quick |
| Concussion | pushes the ring off | low, wide |
| M18 | pushes the ring off after a shake | high arc |
| Smoke Screen | pushes the yellow strip off | low, palm up |
| Gas | pushes the ring off | long arm |
| Decoy | presses the top | underhand |
| Noisemaker | presses the red button, the aerial comes out | flat push |
| Snapshot | presses the button | spun out of the wrist |
| Sensor | presses the dome | flat backhand, palm down |
| EMP | turns the top | lob |
| Jammer | presses the red button, the aerials rise | set down |

The gun cannot fire until the hand is back, in both cases.

Not changed: when an item is armed, when it leaves the hand (0.70, 0.82 or 0.95 s), speed, damage, number carried. The gun fires again no sooner than before.

Small differences each time: where it is held, how far it is drawn back, the follow-through. Never the time or the place of release. Reduced motion switches them off.

## Interruptions

| When | What happens |
|---|---|
| Change gun, fire or take another item before it is armed | put back, nothing used |
| Change gun after it is armed | thrown first, then the gun changes |
| Fire after it is armed | the gun waits |
| Death | nothing stays in the hand |

## Tests

`equip_hands_test.py`, 15 checks: finger under 1.2 cm from the part it works, gun in view and held in four postures, one release each at the old moment, hands under 9 cm per 1/120 s, interruptions, 25 quick changes leave nothing behind.

## Known limits

- No placeholders: every item has its own entry. Several share the same kind of thumb or right-hand action.
- Checked in still pictures by the author. Nobody has judged the movement on a real device.
- Pushing a pin off with the thumb is a game convention, as in the series named in the request. Real pins need more force.
- The thumb hides the button of the decoy, snapshot and EMP while it works.
- The spoon of a grenade is heard but not seen flying off.
- Computer players still use one simple throwing pose.
