# Q6 — CHAPTER 10: DEAD AIR — REFINED DESIGN AND IMPLEMENTATION SPEC
Status: DOCUMENTATION ONLY. No game code written. Waiting for the command "เริ่ม".
Supplements `Q6_CH10_SPEC.md` (original, user-supplied). Where the two overlap, the original's lines, flags and flows are kept verbatim; this document adds structure, evidence, and the new framing (conflicting device versions, a district that lost communication, earlier presence of the Previous Operator and the Inspector).
Names: Nadia (formerly Mara), Elena Voss (formerly Maren Voss). Localization: English master text; ordinary dialogue is translated into Thai at implementation; UI, titles, documents, system text stay English (Bible s.27).

## 1. Mission identity
- Title DEAD AIR. Subtitle: "Nothing is transmitting. Something is still being heard."
- Act III — THE UNCOUNTED. Perspective A — THE RECORDER (silent protagonist, Okada TC-2 recorder, Observation).
- Timeline: working date 19 Nov 1988, 01:09, rain and distant thunder (dev-only; the player sees only the clock and "date withheld"). Placement is deliberately obscured but sits after Ch06 (17 Nov) and before Ch13 (21 Nov).
- Location: Calder District (broadcast blocks), main site Wavelength Broadcast Station (same building as Ch06, different night).
- Narrative purpose: (1) the first mission with NO assignment; (2) shows that one event can exist in incompatible versions; (3) proves that the Previous Operator and the Inspector have already been in this district; (4) introduces the "fourth channel" as a count that does not add up (never explained); (5) leaves the Recorder as the one who receives, not the one who sends.
- Duration 35–45 min. Central question: "If a message reaches you before it is sent, who is actually listening?"

## 2. Opening sequence
Arrival: the Recorder is already in the apartment. No music, no phone call. After a few seconds of room tone the devices switch on in this order, each with a distinct sound design: TV static clears, radio relay clicks, the empty cassette deck spins, then the telephone rings. Communication has stopped: the apartment shows no dial tone on a second line (a disconnected handset on the wall), the building intercom is dead, and the window shows the street's neon dark except Wavelength's mast light far off.
Device lines (master text, from the original spec): TV "Can you hear me?"; radio "Don't answer."; cassette "You're already here."; phone (if answered): an incomplete, distorted signal built from the original lines with dropouts, e.g. "Good. You're lis—" / "…the room…" / "…which one…" / "—let them turn it off." No orders are given (see Revision 2) If unanswered the TV shows YOU DID NOT ANSWER. / THAT WAS THE RIGHT DECISION.
First conflict (player notices on inspection): each device stamps a different time for the same sentence of the event "01:09 interruption": TV 00:58, phone 01:03, radio 01:09, cassette 01:21. The Observation view logs the four stamps without comment.
Frequency reveal: 87.4 MHz — WAVELENGTH. Objective: FIND THE SOURCE OF THE TRANSMISSION.

## 3. Apartment investigation
Rooms: living room (TV, radio, phone, cassette deck, CRT), kitchen (nothing working: stopped clock 23:47), bedroom (tape shelf, a closed window), hallway (door, mail slot). 1 hub, 5 interactables per device.
Devices (each yields an audio fragment saved in the cassette archive):
| Device | Fragment | What it reports | Stored flag |
|---|---|---|---|
| TV | "Can you hear me?" | Event stamped 00:58, outbound test | found_frequency path |
| Radio | "Don't answer." | Event stamped 01:09, inbound | |
| Cassette deck | "You're already here." | Event stamped 01:21, no tape inside | |
| Phone | broken fragments of the 4 original lines (dropouts) | Event stamped 01:03 | answered_apartment_phone |
Contradiction discovery: the player opens a "Compare" view (Observation). They place two fragments side by side; the game confirms ONLY mismatches that can be physically verified (time stamps), never "which is true". Optional secret: a gap in the cassette deck's counter that equals the length of the missing sentence "Which one?".
Missable detail: a faint handwritten digit pair "04" scratched under the phone.

## 4. District exploration
Streets (small): restaurant, newsstand, telephone booth, a passerby with a portable radio, the Wavelength forecourt. Feeling of a place that has lost communication: shop signs lit but doors locked, every public phone off hook, no radio traffic except one static band.
- Restaurant TV: repeating news subtitles ("…interruption reported… interruption reported…"), found_restaurant_broadcast.
- Newsstand: newspaper dated tomorrow (found_tomorrow_newspaper). Headline hints only at an interruption.
- Phone booth: empty line fragment (found_payphone_fragment).
- Passerby: listens to static; talks only after the player tunes 101.3 to match; non-hostile.
Earlier presence (evidence the player finds in the district, all optional):
- Previous Operator: a spent shell casing and a torn corner of a recovery order with the same typeface as Ch12's FIRST ISSUE order (no explanation); a parked car's tyre marks in the forecourt.
- Inspector: a numbered evidence tag (17-C) tied to the booth cord and a chalk mark on the Wavelength door; the faint voice in Studio A "Inspector, you're on the wrong floor."
Hazards: puddle shorts at the transformer (damages the recorder battery if ignored), loose cable at the loading dock.

## 5. Gameplay (Recorder hybrid)
- Core loop: Observe -> Tune -> Record -> Compare -> Decide. Combat is brief and late (only in lockdown), stealth and routing carry the rest.
- Avoid repetitive room-clearing: each wing introduces a different action (tune, play, patch, route, escape) and no room asks for the same verb twice in a row.
- FREQUENCY TUNING (functional, not decorative): a dial 87.0–108.0 MHz, fine tune, filter (LOW/MID/HIGH), gain, isolate voice. Each source has a frequency, a noise profile and 1–3 fragments. Signal quality threshold lets a fragment be "isolated". Compare tool overlays two recordings; shared sounds (the repeating tone) are marked as repeating. Source data is separate from audio assets and from transcripts (3 JSON files, see s.10).
- Power-routing puzzle (Power room): see s.6 and 10. Wrong circuit = short blackout and enemies alerted.
- Lockdown and three escape routes (main entrance, maintenance tunnel, antenna staircase), see original spec section 13.

## 6. Evidence and discoveries
- Previous Operator evidence (optional): shell casing, torn recovery order. Infer: they were here earlier; do NOT infer why.
- Inspector evidence (optional): evidence tag 17-C, chalk mark, "wrong floor" voice. Infer: they were here earlier; do NOT infer which date.
- Conflicting versions of the same event: four device time stamps plus the engineering log (SOURCE: 04-17-21 / DESTINATION: 87.4 MHz / STATUS: REPEATED / ORIGINAL: NOT LOCATED) and the newspaper dated tomorrow. Reasonable inference: the same message was handled in several ways. Not resolved: whether the message came before or after.
- Studio A: "This is the first version" tape and handwritten DO NOT ARCHIVE THE FIRST VERSION.
- Studio B: four channels PREVIOUS OPERATOR / INSPECTOR / RECORDER / UNASSIGNED with their recordings (original spec).
- Engineering: routing connections to Vesper Club, Meridian Motel, Municipal Records Annex, 17 Calder Street, Room 204; maintenance cassette "WAVELENGTH — OPERATOR TEST".
- Archive: THE DEAD FREQUENCY — MASTER; its line, as heard and read in-game: "When you reach the board, don't disconnect the fourth line." (Revision 2: the word "switchboard" never reaches the player before Ch13; the original wording stays only in the dev spec.)
- Rooftop: antenna box with four cables; the fourth runs to the apartment cassette deck.
- Secret: The Room Without Sound.
Must remain unresolved: who the unassigned channel is; where the message originates; whether the master precedes the event.

## 7. Narrative and dialogue (master English)
Opening, device lines, studio and archive recordings, antenna dialogue and closing apartment recording follow `Q6_CH10_SPEC.md` verbatim. Additions (new, optional):
- Passerby (non-hostile, only if static tuned): "It's been quiet since midnight. That's what they say. I've heard it all night." (the quiet is the thing she hears).
- Booth cord note, written on the evidence tag by an unknown hand: "Do not use this line."
- Closing: after the apartment recording and the telephone, fade to the CRT lines (original). Closing image: the unplugged fourth cable's connector still glowing red on the antenna box if the player left it connected; if disconnected, a single clean tone ends the chapter.

## 8. Choices and consequences
| Choice | Immediate | Persistent (flags) | Later |
|---|---|---|---|
| Answer apartment phone / ignore | extra lines or the CRT text | answered_apartment_phone | Ch13 apartment opening variation |
| Destroy transmitter / leave it | station silent or active | destroyed_transmitter | Ch13 apartment devices silent or active |
| Escape route A/B/C | different encounters | escape_route | Ch14 evidence of how the exchange was reached? no: only a scuffed-floor detail |
| Preserve master / not | cassette in archive | preserved_master | Ch13/15 optional lines |
| Disconnect fourth cable / leave connected / photograph | apartment scene differs | disconnected / left_connected / photograph | Ch13 Station 04 inspection text, Ch15 optional line |
| Silent Room visited | silent sequence | found_silent_room, completed_silent_room | Ch13 unanswered line optional hint |
No choice blocks the main campaign; every flag set also has an unset default so a fresh chapter 13 never reads an uninitialized flag.

## 9. Ending
Final discovery: the fourth cable's end is at the Recorder's own apartment (not explained). Transition to Ch11 NO WITNESS: after the CRT lines the screen cuts to black with the sound of a telephone in another room; Ch11 begins in the Inspector's office (different perspective, same night structure, no date shown). Closing image or sound: the cassette deck's counter spinning with no tape; or, if the fourth cable is disconnected, one second of silence. The Switchboard voice and the Exchange are not named or shown in Ch10.

## 10. Implementation specification
Scene structure (each a Phaser scene or a module of one scene): `ApartmentOpening`, `DistrictStreet`, `StationInterior` (hub with wings: Hall, StudioA, StudioB, Engineering, Security, Archive, Power, Transmitter, Roof, ServiceExit), `SilentRoom`, `ApartmentClose`.
Data (all separate): `data/ch10/signals.json` (id, mhz, noise, fragments[]), `data/ch10/audio_manifest.json` (id -> ogg/mp3 + loop), `data/ch10/transcripts.json` (id, speaker, master_en, th). `data/ch10/evidence.json` (id, name, type, wing, flags). Evidence entry shape: `{id, name, wing, kind, discovered, listened, understood, connected}` kept as four booleans so "discover, listen, understand, connect" are distinct.
Map and room requirements: Tiled-format maps per scene; collision layer; door objects (locked: studio B needs engineering keycard); lighting layer; interactables as object layer with `id`, `prompt`, `once`.
Interactables list: 4 apartment devices, newsstand, restaurant TV, phone booth, passerby, Studio A deck, Studio B 4 channel strips + mic, engineering consoles + log + maintenance cassette, archive shelves + master cassette, power terminal + breakers, rooftop box + 4 cables + camera, transmitter, silent chair.
Trigger logic highlights: lockdown triggers after "restart transmitter" (power puzzle solved); transmitter destroy prompt appears only after lockdown start and before escape; Silent Room requires (all three studio recordings AND transmission log AND transmitter not destroyed); duplicate collectibles prevented by `once` plus evidence id set.
Power puzzle spec (evidence-based): generator restored -> choose circuit for the receiver array (not transmitter T-1, which overloads). Wiring sheet from Engineering maps pairs 01–03 to Studio B channels; pair 04 has no listed destination; Studio B's UNASSIGNED channel and the Engineering log tell the player pair 04 -> RX input 4. Terminal strings per spec. Wrong connection: 3-second blackout, enemy alert state raised one level.
Persistent flags: the full list in the original spec section 19, unchanged names, plus these new development flags: `q6_ch10_dead_district_visited`, `q6_ch10_found_po_evidence`, `q6_ch10_found_inspector_evidence`, `q6_ch10_compared_device_times`. Store through the existing `Save.flags` API; replay must not clear campaign flags except when the player explicitly re-chooses.
Audio/visual requirements: dark district, amber windows, rain, distant thunder, CRT glow; fluorescent flicker in the station; no conventional music, industrial/room tone; each tuned frequency gets its own noise bed and the master gets a long silence; the Silent Room mutes everything including UI sounds; OGG with MP3 fallback.
Accessibility/save: subtitles for every audio fragment (on by default for fragments); photosensitivity-safe flicker (no rapid alternation above 3 Hz); controls remappable; autosave at each wing and before lockdown; save/load restores tuner position, discovered/listened/understood/connected states, unlocked doors, power state and chosen escape route.

## 11. Testing
Main path: apartment -> city -> entry -> Studio A -> engineering keycard -> Studio B -> Engineering -> Archive -> Power -> lockdown -> escape -> rooftop (if route C) -> apartment close.
Optional paths: payphone, newspaper, restaurant, passerby, PO and Inspector evidence, maintenance cassette, transmission log, master, Silent Room.
Missable evidence: each optional item verified missable without blocking.
Alternative choices: phone answered vs ignored; transmitter destroyed vs not; 3 escape routes; master kept vs not; fourth cable disconnect / connected / photograph.
Save/load: before and after each wing, mid-tuning, mid-lockdown, after escape.
Continuity tests: Ch06 location reused consistently; Ch07 and Ch09 references (04-17-21) still read as unresolved; Ch08 address link; Ch11 transition receives no required Ch10 flag; Ch12 referenced only by an optional unmatched typeface; Ch13 apartment and Station 04 read the Ch10 flags with defaults; Ch14–15 never require Ch10 optional evidence.

## Continuity and safeguards check (performed against the Bible)
- Switchboard identity and the Exchange: not revealed. The lowercase word "switchboard" in the master line is a generic place word, kept from the original spec; flagged below.
- #59: not used. Q1–Q5: no simulation/dream/reset language, no 58 or 03, no "I HAVE COUNTED", no 03:13. The Maker is not referenced.
- Four-perspective structure and Q6 chronology preserved.
- The "fourth channel" is not identified with Ch13's Line 21 or Station 04.
## Unresolved conflicts / decisions needed
1. RESOLVED (Revision 2): in-game text says "the board".
2. RESOLVED (Revision 2): the phone may ring, answering is optional, no orders.
3. RESOLVED (Revision 2): one persistent apartment (Bible section 29).

## Revision 2 — confirmed by the user (22 Dec 2026)
1. **"the board".** Everything the player hears or reads before Ch13 uses "the board" (master tape, subtitles, transcripts, archive labels). The word "switchboard" stays only in development documents, file names and code comments, and must be filtered out of `transcripts.json` player strings (add a build/test check that fails if the string "switchboard" or "exchange" appears in any player-facing Ch01–Ch12 string; chapter 13 onward excluded). No line or evidence before Ch13 may reveal the true identity of the Switchboard or the Exchange. Transcript data keeps a separate dev field `dev_note` that is never shown.
2. **Apartment telephone.** It may ring without any assignment. The player chooses to answer or not.
   - Answered: only a distorted, incomplete voice/signal: the original lines with dropouts (no full sentence that tells the player what to do, no objective, no named destination). The objective is still given by the CRT (FIND THE SOURCE OF THE TRANSMISSION) and the 87.4 MHz discovery from the devices, not by the call.
   - Not answered: nothing is lost; the TV text YOU DID NOT ANSWER. / THAT WAS THE RIGHT DECISION. appears and play continues with no penalty and no missed required content.
   - The call must never become a conventional mission-giving system; it is a signal, not a briefing. Scope: this applies to the opening apartment call. The closing apartment call (answered_final_call, "You heard the fourth line. Don't follow it. It's not waiting for you.") is a warning, not an assignment, and stays as in the original spec.
3. **Recorder's apartment.** One persistent apartment for the whole of Q6 (see Bible section 29). It need not appear in every mission. Layout and key props are recognizable; contents change over time only for narrative reasons.
   - Ch10 changes (each with a reason): empty cassette deck spins (the fourth channel's receiver), kitchen clock stopped at 23:47 (recurring object), TV/radio/phone conflict (the event), and the changed shelf contents after Ch10 depending on choices (master tape preserved -> a labelled tape on the shelf; fourth cable connected -> the deck's counter is moving; transmitter destroyed -> devices silent).
   - No random unexplained mystery objects.

## Revision 3 (22 Dec 2026)
- Mission Select entry for Chapter 13 is "???" until unlocked; no player-facing Ch10 text may name THE SWITCHBOARD. Aftermath/Mira ages: 20 in 1988, 26 in 1994 (dev only).
