# Q6 — THE DEAD FREQUENCY · NARRATIVE BIBLE (v1)

Working document. Everything the campaign shows must be consistent with this file. If a mission needs a fact that is not here, add it here first.
Presentation language: see the Canon Summary and section 27 (English master text and UI/titles/documents; ordinary character dialogue translated into natural Thai). Canon names below are written in English for development.
Document hierarchy: (1) the Canon Summary; (2) the approved decision sections 24-30; (3) chapter canon sections 11-22; (4) older v1 text, which is retained only where it does not contradict (1)-(3) and is labelled LEGACY v1 where it is unconfirmed.

---------------------------------------------------------------------


---
## CANON SUMMARY — CURRENT REQUIREMENTS (single source of truth, updated 22 Dec 2026)
If anything below disagrees with an older section, THIS SUMMARY WINS. Older text marked SUPERSEDED — DO NOT IMPLEMENT is kept only for history.
**Structure:** 15 missions in player order; four perspectives A Recorder, B Previous Operator, C Inspector, D Aftermath; nonlinear chronology; endings preserved_record, final_edit, dead_frequency, next_line (hidden). Ending A = the archive choice "preserve" per the Ch14-15 spec.
**Names:** Nadia (formerly Mara), Elena Voss (formerly Maren Voss), Mira Marrow (dev-only name for Aftermath), Ilan Marrow (**"Ilan = Recorder" is an UNCONFIRMED Bible assumption; the Recorder's identity and name-reveal timing are OPEN**; confirmed: Mira is Ilan's younger sister and the Aftermath perspective). The names Tamsin Rook, Inspector Quist, Registrar Hale, Joss Arden, Lenny Vale, Dorian Pike and Pru Okafor are **LEGACY v1 — NOT APPROVED CANON** (no approved chapter spec uses them); where they appear below they are historical development text only. Q3 Mara and Q4 Old Maren are untouched. The initial "R." is never used for the Previous Operator.
**Chronology:** Ch12 3 Mar 1979, Ch03 31 Oct 1981, Ch07 1984, Ch09 6 Mar 1985, Ch02 11 Nov 1988, Ch08 13 Nov 1988, Ch01 14 Nov 1988, Ch04 16 Nov 1988, Ch05 16 Nov 1988 04:26, Ch06 17 Nov 1988, Ch11 18 Nov 1988 21:18, Ch10 19 Nov 1988 01:09, Ch13 21 Nov 1988 01:13, **Ch14 21 Nov 1988 04:26 (same night; Era B)**, Ch15 anchor 22 Nov 1988 00:41. 1994 is an optional layer only. Ch07 stays 1984.
**Ages (dev only):** Ilan 34 in 1988; Mira 20 in 1988, 26 in 1994; Rook 23 in 1979 and Quist 41 in 1988 are LEGACY v1 — NOT APPROVED CANON.
**Language:** English master text. Menus, UI, mission titles, classified documents, technical terms, system messages and dossier records English. Ordinary character dialogue translated into natural Thai. English kept in selected recordings/radio/intercepts only where meaningful. Consistent handling of proper nouns and recurring phrases.
**Switchboard and the Exchange:** "Switchboard voice" is a development label only. Nothing player-facing before Ch13 shows "SWITCHBOARD", or "EXCHANGE" as the identity of the Central Telecommunications Exchange (strict rule, Cleanup Pass 2: it also governs Ch03 and Ch06 on-screen labels, which use RELAY PANEL, UNIDENTIFIED VOICE and RELAY RECORDING; internal flag/identifier names such as `_switchboard` stay internal and are never shown) (Ch10's tape says "the board"). The title THE SWITCHBOARD is shown as "???" until Ch13 is unlocked.
**Ch10:** phone optional and incomplete if answered, no orders; one persistent Recorder apartment; changes only for narrative reasons; master tape says "the board".
**Ch14:** same night 1988 (21 Nov, 04:26), damaged Central Telecommunications Exchange after Ch13, Host unresolved; Ch14 does not use the apartment.
**Acts (Cleanup Pass 2):** ACT I — THE CALLS = Ch01–04; ACT II — THE PATTERN = Ch05–08; ACT III — THE UNCOUNTED = Ch09–12; ACT IV — THE LAST TRANSMISSION = Ch13–15. (Ch01–03 belonging to Act I is a STRUCTURAL CLASSIFICATION, not explicit text of their unavailable originals; Ch04 states "Act I — THE CALLS".) Ch15's four segments (Previous Operator / Inspector / Aftermath / Recorder) are called Part I-IV in this Bible so they are never confused with campaign Acts.
**Endings:** preserved_record (A, archive choice preserve), final_edit (B, destroy), dead_frequency (C, control), next_line (D, hidden). Archive choice (preserve/destroy/control), Host fate (survived/died/missing) and optional collectibles (including the tape collection) are three SEPARATE systems; Host fate is never overwritten by the archive choice. No tape-count or tape-release requirement exists for any ending.
**1994:** no required mission or ending depends on 1994. A 1994 layer is OPTIONAL / NOT APPROVED FOR IMPLEMENTATION (Mira would be 26).
**Approved Maker refinements R1–R9** (section 24). No Maker cameo; no Pen link; no cycle-ended / continues statement; no 58 or 03 inside Q6.
**Reserved and forbidden in Q6:** #59, Tally, the Grader, the Pen, COUNTED stamp, 03:13, Hollow, Kardia, he.exe, "I HAVE COUNTED", "เจอกันที่แถวพรุ่งนี้นะ". UNCOUNTED allowed only as registry vocabulary.
**Open items:** Ch06-referenced Switchboard voice must stay unexplained until Ch13; Q1–Q5 replay clues not approved; Q1–Q5 untouched.
---

## 0. PREMISE IN ONE PARAGRAPH

> **LEGACY v1 — NOT APPROVED CANON (premise paragraph below).** No chapter spec states Project Meridian or the Appraisal Register; the approved origin is the Ch14–15 administrative-agreement / Recovery Office material and the Ch09/Ch12 records. Kept for history only.
 In 1979 a telephone company, **Meridian Line Telecommunications**, secretly began **Project Meridian**: it listened to subscribers' calls, graded the *reliability of each voice*, and entered the result in a numbered book, the **Appraisal Register**. Subscribers who fell below the threshold were "struck": their line was disconnected, their recordings were wiped, and their number was re-assigned, so that anyone calling them heard only "this number is not in service" — a **dead frequency**. The campaign never plays in order. Four people, in three periods, each hold one piece of the same night. **[LEGACY v1 — NOT APPROVED CANON]**

---------------------------------------------------------------------

## 1. FOUR CHARACTER PROFILES

### A. THE RECORDER (primary protagonist) — "ผู้บันทึก"
- **Real name (hidden until Mission 13):** Ilan Marrow. Age 34 in 1988.
- **Background (LEGACY v1 — UNCONFIRMED, Ilan = Recorder is an assumption; Recorder identity OPEN):** Line tester at Meridian 1983–86 (his job: record test calls and rate line quality). Left after a "reorganisation" he never understood. Now works nights duplicating tapes for a small studio. Carries a portable cassette recorder (Okada TC-2) and records everything — it is how he keeps hold of his own days.
- **What he wants:** to know why he cannot remember a gap of roughly three weeks in autumn 1986, and why strangers know his voice.
- **Presented as:** a faceless courier taking jobs from an unseen telephone caller.
- **Gameplay identity:** hybrid stealth/action, one-hit-deadly on both sides, fast restarts. Unique tool introduced from Mission 04: the **recorder** — capture 6 seconds of sound, play it back later as a lure. Carries one firearm and one melee weapon.
- **Hard limits (canon safety):** he is not #59, not the Grader, not Tally, and nothing in his story is a retelling of Q1–Q5.

### B. THE PREVIOUS OPERATOR — "พนักงานสลับสายคนก่อน"
- **LEGACY v1 — NOT APPROVED CANON (whole entry B: the name "Tamsin Rook", age, background, public record; confirmed only: a Previous Operator exists, is active in 1988, and appears in Ch03, Ch07, Ch09, Ch12, Ch14, Ch15). Do not assign the warning's authorship.**
 - **Name:** Tamsin Rook. Age 23 in 1979, 25 in 1981. **[LEGACY v1 — NOT APPROVED CANON]**
- **Background:** Switchboard operator, then Register clerk at Meridian. She is the first person to understand what the numbers mean, and she keeps a private copy of what she sees.
- **Public record:** "missing, presumed dead" after the Meridian Motel fire, 30 Oct 1981.
- **LEGACY v1 — UNCONFIRMED, DO NOT IMPLEMENT AS FACT:** "she survived and spent seven years outside the system / she is the woman whose voice ends tape 0041 / she arranged the spliced warning of Mission 06". No user chapter spec confirms these; the Ch06 and Ch10 specs require the maker of the warnings to stay unrevealed. OPEN (see the cleanup report). What IS shown by the specs: the Previous Operator is active in 1984 (Ch07), 1985 (Ch09) and 1988 (Ch10 channel, Ch13 Line A, Ch14 tape, Ch15).
- **Gameplay identity:** *ambush and lure.* She cannot sneak well. She patches phones together so that ringing extensions pull enemies into rooms where she waits. Heavy short-range weapon (sawn shotgun, 2 shells, loud), door-kick stun, finishing moves. Ammunition is scarce; the lure is the real weapon.

### C. THE INSPECTOR — "ผู้ตรวจการ"
- **LEGACY v1 — NOT APPROVED CANON (name "Anwen Quist", background, brother, Hale editing the report). Confirmed only: an unnamed Inspector perspective in Ch02, Ch08, Ch11, Ch15.**
 - **Name:** Inspector Anwen Quist, Municipal Records Inspectorate. Age 41 in 1988. **[LEGACY v1 — NOT APPROVED CANON]**
- **Background:** Investigates "irregularities in the telephone registry". Methodical, proud of never closing a case wrongly. Her widower brother worked at Meridian (never named on screen before Mission 11).
- **Weakness:** her report is being edited by her superior, Registrar Edmund Hale, without her knowing. She is therefore an **unreliable witness about her own conclusions**. **[LEGACY v1 — NOT APPROVED CANON]**
- **Gameplay identity:** *investigation and deduction.* Walks crime scenes, tags clues, then connects them on the **Case Board** (choose which two clues support a statement). Interviews have pressure and contradiction mechanics. She carries a revolver with 3 rounds; firing it costs score and trust — most rooms are meant to be solved, not shot.

### D. THE AFTERMATH — "ผลที่ตามมา"
- **Name:** Mira Marrow (development-only name). **Age 20 in 1988** (26 in 1994 only if the optional layer is approved). Archive conservator. **Ilan Marrow's younger sister.**
- **Background (CURRENT CANON):** In November 1988 she reconstructs events as they unfold, using damaged recordings, physical evidence, sealed locations and environmental traces. Her identity stays undisclosed to the player until the appropriate reveal. She is 20 in November 1988. No required Q6 mission takes place in 1994.
- **Optional 1994 layer — OPTIONAL / NOT APPROVED FOR IMPLEMENTATION:** if a 1994 layer is ever approved she is 26 there. Nothing in the campaign depends on it.
- **Gameplay identity:** *environmental storytelling and reconstruction.* No firearm, no melee. Each site has **echoes**: hold the playback key to see a ghost of an earlier moment, then rearrange objects (a chair, a phone, a tape) so that two echoes agree. Hazards are environmental (collapsing floor, live wiring, feedback noise that disorients). Wrong reconstructions are shown honestly as *her guess*, not as truth.

---------------------------------------------------------------------

## 2. SUPPORTING CAST (fixed names)

| Name | Role | Period | Notes |
|---|---|---|---|
| **Edmund Hale** | Registrar, keeper of the Appraisal Register; later Hale heads the Inspectorate liaison | 1979–1988 | Antagonist. Public face of tidy procedure. | **[LEGACY v1 — NOT APPROVED CANON]**
| **Elena Voss** | Founding Director of Project Meridian | 1979–1982 (dies 1982, natural causes, officially) | Her voice is on the Foundation tape. | **[LEGACY v1 — role unapproved; the rename Maren Voss→Elena Voss stands]**
| **Lenny Vale** | Late-night radio host, Radio Meridian 88.3 | appears young in 03 (1981), older in 07 (1984), 10 (1988) | Reads "numbers not in service" on air without understanding them. Unreliable. | **[LEGACY v1 — NOT APPROVED CANON]**
| **Dorian Pike** | Night Manager, Meridian Motel | 1981 | Keeps a second, hidden ledger. Enemy type 'Night Manager' in 03. | **[LEGACY v1 — NOT APPROVED CANON]**
| **Pru Okafor** | Night guard, Meridian Building | 1988 | Lies to the Inspector in Mission 02 to hide that she left her post. | **[LEGACY v1 — NOT APPROVED CANON]**
| **Joss Arden** | Subscriber #41 | 1979 | The voice on tape 0041 (the call before his line was struck). Never seen alive in-game. | **[LEGACY v1 — NOT APPROVED CANON]**
| **"The Caller"** | Voice that gives the Recorder jobs | 1988 | ~~Is Registrar Hale's office~~ **LEGACY v1 — UNSUPPORTED: the Caller / assignment voice stays UNIDENTIFIED (OPEN).** The Recorder believes he is working for a private collector. |

Numbers that carry meaning: **41** (the first entries of the Register), **0** (the Recorder's "line number": none was ever assigned), **204** (the room where the Register's duplicate tapes are kept).

---------------------------------------------------------------------

## 3. PLAYER MISSION ORDER (menu order) vs. TRUE CHRONOLOGY  — **v2: reconciled with the Chapter 02 and Chapter 03 specs**

The menu order is the order the player is *given* the missions (unchanged). The **Date** column is the true order.

| # | Mission | Perspective | Location | True date / time | Era | Chron. rank |
|---|---|---|---|---|---|---|
| 01 | FIRST RING | Recorder | Marrow's apartment -> Meridian Communications Building, **17 Calder Street** | 14 Nov 1988, 23:40 | B | 6 |
| 02 | THE INSPECTOR | Inspector | **The same building**, 17 Calder Street, Calder District (rain, light fog); Inspector's office | **11 Nov 1988, 23:42 — three nights BEFORE 01** | B | 5 |
| 03 | NO VACANCY | Operator | **Meridian Motel**, Calder District outskirts (heavy rain) | **31 Oct 1981, 01:36** | A | 3 |
| 04 | AFTER HOURS | Recorder | The Vesper Club (nightclub, Calder District) | 16 Nov 1988, 01:50 (follows 01) | B | 7 |
| 05 | MISSING FRAMES | Aftermath (identity unresolved in-game) | **The Vesper Club, after the incident** (04:26, rain just stopped) | **after the Vesper incident of 04 — exact date withheld from the player**; working date 16 Nov 1988, 04:26 (the same night as 04, ~2.5 h later) | B | 8 |
| 06 | PLAYBACK | Recorder | **Wavelength Broadcasting Station**, Calder District (east side; heavy rain, electrical storm) | **17 Nov 1988, 02:17** (the night after 04) | B | 9 |
| 07 | THE HOST | Operator | **The Vesper Club (earlier era, open and crowded)**, Calder District | **1984**, 00:48, warm night, light rain (Host older than in 03; several years before 01) | A | 4 |
| 08 | FALSE ADDRESS | Inspector | **Municipal Records Annex** + residential blocks (Apartment 4B), Calder District; heavy rain, low visibility | **13 Nov 1988, 22:26 — after 02, the night before 01** | B | 5b |
| 09 | THE REGISTRY | Operator | **Central Records Registry**, Calder Industrial District (heavy rain) | **1985**, 03:41 (working date 6 Mar 1985; after 07, since the Host has already tried to save Nadia's record) | A | 4b |
| 10 | DEAD AIR | Recorder | Wavelength Broadcast Station, Calder District (same facility as 06; different night, wings: Studio A/B, Engineering, Archive, Power, Transmitter, Rooftop) | working date 19 Nov 1988, 01:09 (dev-only; placement shown to player as obscured) | B | 11 |
| 11 | NO WITNESS | Inspector | Inspector office + Bellweather Apartments, Calder Residential District (replaces Central Police Station) | working date 18 Nov 1988, 21:18 (dev-only) | B | 10 |
| 12 | THE FIRST LEDGER | Operator | Calder Municipal Annex — Original Records Building, Old Calder Administrative Quarter | 3 Mar 1979, 02:52 (earlier than 09; several years before 01) | A | 1 |
| 13 | THE SWITCHBOARD | Recorder | Central Telecommunications Exchange, Calder Industrial District (replaces Meridian Building) | working date 21 Nov 1988, 01:13 (after 10; Act IV opener) | B | 12 |
| 14 | DEAD FREQUENCY | Aftermath | Central Telecommunications Exchange after Ch13 (damaged, flooded) | 21 Nov 1988, 04:26 (APPROVED: same night, no 1994 jump) | B | 14 |
**[Ch15 anchor "22 Nov 1988, 00:41" = RECOMMENDED — DEV WORKING DATE, not confirmed canon. All dates in this table except Ch07 = 1984 and Ch14 = 21 Nov 1988 04:26 are development working dates unless a chapter spec states them.]**
 | 15 | THE LAST RECORDING | All four | Old Calder quarter (PO) · Inspector office · Central Exchange (Aftermath, Recorder) | anchor 22 Nov 1988, 00:41, multi-timeline | A+B | 15 |

Eras: A "THE LEDGER YEARS" 1979–85 · B "THE WEEK OF CALLS" 11–22 Nov 1988 (includes Ch05, Ch14 and Ch15). Former Era C "AFTERMATH 1994" is RETIRED (decision history in section 24.1 #2 and section 30). An optional 1994 layer is OPTIONAL / NOT APPROVED FOR IMPLEMENTATION and nothing depends on it.
**Changes from v1 (because of the specs): 02 moves before 01 and to 17 Calder Street; the hotel becomes the Meridian Motel and moves to 31 Oct 1981; 07 moves from 1979 to 1984 so the Host is *younger in 03 than in 07*; 08 uses 17 Calder Street too, with the Communications Office and Apartment 4B as distinct records (corrected in Pass 2; the v1 "Calder Lane" is stale). Mission order in the menu does not change.**
Span rule: no span between two named dates equals twelve years (see section 10). Checked: 1979->81 = 2; 1981->84 = 3; 1984->88 = 4; 1981->88 = 7; 1975->88 = 13 (1988->94 = 6 only if the optional 1994 layer exists).

### Chapter-02 / Chapter-03 specific canon (user-mandated)
- **Ch02** (11 Nov 1988): Inspector is shown only as "Inspector Q." / surname *Quist*; no full name, no backstory. Evidence: maintenance record with time **02:17**, security footage of an *unidentified* visitor, crossed-out personnel register, cassette **17-C** (its label carries a date *later* than the chapter's date — **never explained**, never called supernatural), photograph of the Previous Operator (face + headset, unnamed), maintenance report. The relation between tape **17-C** and tape **0041** stays **unresolved** through at least Mission 06. **[LEGACY v1 — NOT APPROVED CANON]**
- **Ch03** (31 Oct 1981): Operator is addressed only as "operator" / "ผู้ควบคุมสาย"; the caller in Room 12 is unnamed; Room 21 is never explained; the young **Host** appears and introduces himself by a radio name only; the system is never described as supernatural.
- Newspaper clipping in 01 therefore reads: motel fire, **Meridian Motel, Calder District, 31 Oct 1981**; an operator "missing since that night". (She is alive and active in 1984 — Mission 07 — under another name.)

---------------------------------------------------------------------

## 4. MISSION-TO-MISSION CONNECTIONS (what each mission depends on / feeds)

Arrows read "supplies something to".

- **02 → 01:** (02 is earlier) things the Inspector disturbs or leaves in Room 204 and the security office are what the Recorder meets in 01; the lockdown in 02 is why the service door needs a keycard in 01. 01 → 04: the number on the back of tape 0041 leads to The Vesper Club. 01 → 06: the player's answer to the final call (flag `q6_m01_answered_final_call`) changes the caller's first line in 06.
- **02 → 08:** the Case 17-C file opened in 02 (maintenance report, receipts) is what 08 tries to verify; "17 Calder Street" is the communications office, but the 08 report lists it as residential Apartment 4B. 02 → 11: Quist's statement is the one contradicted in 11.
- **03 ↔ 13:** (v1 note kept) a motel relay board and the Exchange boards may be visually similar. Player-facing, the word "switchboard" is not used before Ch13 (section 29).
- **04 → 06:** (v1) cross-references between The Vesper Club tapes and the Wavelength master; the Orchid Table plan is dropped (section 14).
- **05 ↔ 02/04:** the Aftermath reconstructs frames that *disagree* with earlier accounts (Ch02 report, Ch04 incident); nothing is confirmed.
- **06 → 07, 10:** Wavelength is shown again in Ch10 (same building, different night); cross-location records in Ch07 connect Vesper, Meridian Motel and Wavelength (Ch07 refined spec).
- **07 → 09:** the Host's attempt to save Nadia's record is already in motion when Ch09 starts (Registry, 1985).
- **02 → 08, 08 → 11:** Case 17-C and 17 Calder Street/Apartment 4B links; Ch11 shares the label 4B at Bellweather without confirming it is the same unit.
- **09 → 12:** Entry 0000 / Unclaimed File 0000 and the Register's earlier form (Ch12 is earlier in time but later for the player).
- **10 → 13:** Ch10's final call, audio discoveries and fourth-channel evidence are read by Ch13's apartment opening (with defaults; nothing required).
- **11 → 10 (evidence):** the "WAVELENGTH — RECEIVER TEST" cassette on CAM 06 links Ch11 to Ch10.
- **12 → 15:** the original ledger/Entry 0000 and the preservation choice (original_ledger / blue_book / duplicate_records); never overwrites Ch09's record choice.
- **13 → 14:** one continuous event on the same night (21 Nov 1988). The Recorder's routing choice (preserve_all / isolate_recorder / redirect_line_21) shapes what the Aftermath finds at the damaged Exchange (CHANNELS REMAINING: 3 / CONNECTION COUNT: 4).
- **14 → 15:** Host's belongings, security footage, recovery report and the locked lower exchange lead into Ch15.
- **15** consumes the persistent flags listed in the Ch14-15 spec (see section 9). *LEGACY v1:* "06 ↔ 15 spliced voice explained in 15", "07 → 10 same building / broadcast desk" and "08 → 11 the warehouse yields the witness list" are OBSOLETE and removed (they contradict the Ch07, Ch08, Ch10 and Ch11 specs).

---------------------------------------------------------------------

## 5. CHARACTER RELATIONSHIP CHART

**LEGACY v1 — NOT APPROVED CANON except the Mira–Ilan sister link and Mira as Aftermath. The Hale/Caller, Quist, Rook, Joss Arden, Lenny Vale edges are unsupported; the Ilan = Recorder role is OPEN. Confirmed relationships (Host, Nadia, Previous Operator, Mira) are listed after the chart.**
 ```
 Edmund Hale ──────controls────────► The Caller (jobs to the Recorder) **[LEGACY v1 — NOT APPROVED CANON]**
      │ edits reports ───────────────► Inspector Quist (unaware) **[LEGACY v1 — NOT APPROVED CANON]**
      │ wiped lines ◄── opposed by ── Tamsin Rook (Operator) **[LEGACY v1 — NOT APPROVED CANON]**
      │                                   │ leaves warnings for
      │                                   ▼
      │                             Ilan Marrow (Recorder) ◄── sister ── Mira Marrow (Aftermath)
 Quist ── investigates ─► Ilan (suspect, then ally)       Mira ── reconstructs ─► all of them **[LEGACY v1 — NOT APPROVED CANON]**
 Rook ── recorded Joss Arden's last call (tape 0041) **[LEGACY v1 — NOT APPROVED CANON]**
 Lenny Vale ── reads Rook's coded numbers on air without knowing (07, 10) **[LEGACY v1 — NOT APPROVED CANON]**
```
Key facts:
- LEGACY v1 — UNCONFIRMED: Ilan and Tamsin never meet before Mission 15. They know each other only through tapes.
- **LEGACY v1 — UNCONFIRMED, OPEN (do not implement as fact; the Ch06/Ch10 specs keep the warning's maker unrevealed):** **The "spliced" warning:** in 1988 Rook cuts Ilan's own voice from his 1986 line-test recordings to build the sentence "Do not answer the next call" in a voice he will trust. He first hears it in Mission 06. The woman's voice that says the same line at the end of tape 0041 (Mission 01) is Rook's own. Both are real. The player is meant to think one of them is lying.
- LEGACY v1 — UNCONFIRMED and contradicted by the Ch11/Ch13 specs (no such meeting is specified): Quist and Ilan meet once (in 11 ...); mirror in 13.

---------------------------------------------------------------------

## 6. SHARED LOCATIONS AND RECURRING OBJECTS

### Shared locations (visited from several perspectives)
| Location | Missions | Variation |
|---|---|---|
| Meridian Communications Building (17 Calder Street) | 01 (Recorder, night), 02 (Inspector, three nights earlier) | Same corridor, Room 204, stairwell; props move (a clock, a desk, the phone note). (Ch12 and Ch13 are NOT set here.) |
| Central Telecommunications Exchange, Calder Industrial District | 13 (Recorder), 14 (Aftermath, damaged and flooded, same night), 15 (Aftermath and Recorder segments) | Operational in 13, destroyed in 14; layout reused. Not named to the player before Ch13. |
| Wavelength Broadcast Station | 06 (17 Nov 1988), 10 (different night) | Same exterior; Ch10 adds Studio A/B, Engineering, Archive, Power, Transmitter, Rooftop. |
| Old Calder Administrative Quarter / Original Records Building | 12 (1979), 15 (Previous Operator segment) | Older, more personal than the Registry. |
| Vesper Club | 07 (1984, Operator, open and busy), 04 (1988, Recorder, night of the incident), 05 (Aftermath, abandoned, after the incident) | Same layout in three conditions; the Host's office, basement archive and "Table 0041" recur. |
| Recorder's apartment (persistent, section 29) | 01, 04/06 (return scenes), 10, 13, 15 (Recorder segment opening) | One apartment; fixed layout (TV, radio, telephone, cassette deck, CRT, stopped clock, bedroom tape shelf); changes only for narrative reasons. **Not used in Ch14. No 1994 scene.** |
| Meridian Motel | 03 (1981), referenced on the newspaper in 01 | — |
| Municipal Film Archive | 05 | Contains the surveillance film of 02. |

### Recurring objects
1. **Tape 0041** — white cassette, red label, "41" in pencil. Passes through four hands.
2. **The red desk telephone** (Halden R-7), cracked dial, rings two long + one short. Same ring pattern in every era.
3. **Clock stopped at 23:47** — in 01 (lobby), 03 (motel lobby) and the apartment kitchen (section 29).
4. **Group photograph** with thirteen people and twelve names in the caption.
5. **Matchbook "Meridian Motel"** — appears in a drawer in 01, in Rook's pocket in 03. **[LEGACY v1 — NOT APPROVED CANON]**
6. **Brass key tag "204"** — a physical object that exists in 1979 and 1988.
7. **Okada TC-2 recorder** — the Recorder's. (LEGACY v1 "Mira inherits it" removed with the 1994 premise; no current spec supports it.)
8. **Recurring audio:** the *two-long-one-short* ring; a 1 kHz test tone; "this number is not in service" (voice of Voss, recorded 1979); low static that pulses at the speed of a heartbeat when the Register is near.

---------------------------------------------------------------------

## 7. INFORMATION REVEALED IN EACH MISSION

LEGACY v1 rows for missions 01-09 are summaries and may be superseded by each chapter's own spec (sections 11-17). Rows 10-15 are rewritten from the current specs.

| # | Revealed (player learns) |
|---|---|
| 01 | A taker of odd jobs steals a cassette from a telecom building; a woman's voice warns "do not answer the next call"; the building keeps a numbered register; a motel fire in 1981; a stopped clock. |
| 02 | The scene as the police see it; a witness who lies; the Inspector's tidy conclusion; tape 17-C with a later date (unexplained). |
| 03 | A woman (not yet named) hides something in the motel; the clipping from 01 makes sense. |
| 04 | The Recorder has a history with this place (someone knows him); cassette 0041 copy B. |
| 05 | Surveillance frames disagree with earlier accounts; a four-voice exchange; end card PERSONNEL COUNT: DISPUTED. |
| 06 | MASTER tape 0041 at Wavelength; a recurring unexplained voice; Recorder-like voice lines never attributed. |
| 07 | The Host's private archive; Nadia's disappearance; the Operator's own file; a future-dated call (unexplained). |
| 08 | The address does not exist as described; 04-17-21 is an internal reference; the Tenant is provisional. |
| 09 | What the Registry is, its process and statuses; record choices; file 0000 (unexplained). |
| 10 | Four device versions of one event; four channels; a station that still receives; the fourth cable ends at the Recorder's apartment (unexplained). |
| 11 | A supplementary statement signed by the Inspector that she did not write; Bellweather's hidden 4B; witness classification; the Empty Interview (secret). |
| 12 | The first ledger and the missing Entry 0001; Entry 0000; three versions of one record; the Host's blue book; a preservation choice. |
| 13 | The Exchange; four lines; Line 21; Station 04 with no handset; the routing choice. |
| 14 | The Exchange after the disaster; the Host's belongings and last conversation; Host status UNRESOLVED; the Recovery Office exists. |
| 15 | The original administrative agreement and how suspension became deletion; the Inspector's public/restricted decision; the Host's fate; the final archive choice and ending. |

---------------------------------------------------------------------

## 8. INFORMATION DELIBERATELY WITHHELD

- LEGACY v1 — UNCONFIRMED (no chapter spec fixes the timing): **The Recorder's name** hidden until a reveal chapter (v1 plan: 13). His face is never shown before then. OPEN.
- OBSOLETE: "Rook is alive in 1988 until 15". The Previous Operator is shown active in 1988 from Ch10 onward (channel, Line A, Ch14 tape). Any "presumed dead" public record (the 1981 motel fire) can remain an in-world record without being a hidden twist.
- LEGACY v1 — UNSUPPORTED (Hale = Caller removed; Caller unidentified, OPEN): who the Caller is (v1: Hale's office, revealed 13). OPEN; no Ch13 spec reveals it.
- **What happens after Ch15** — the four endings differ (§9). Nothing is shown about 1994.
- **Whether Quist's altered report was deliberate** is left ambiguous even in 11. **[LEGACY v1 — NOT APPROVED CANON]**
- **Anything that would claim Q6 caused or explains a Q1–Q5 event.** Parallels only.

---------------------------------------------------------------------

## 9. ENDING CONDITIONS

Flags use `q6_m01_*` for Mission 01 and `q6_chNN_*` for later chapters. Endings are determined in Chapter 15 from three SEPARATE systems:
1. Archive choice: preserve / destroy / control.
2. Host fate: survived / died / missing (decided by earlier choices and evidence, never overwritten by the archive choice; a confirmed death is never reversed in another ending).
3. Optional discoveries and collectibles (including the cassette/tape collection): enrichment only; they may change supporting dialogue, archive details or presentation, never unlock or block a main ending, except the hidden ending's discovery requirements below.

| Ending | Name | Condition |
|---|---|---|
| **A** | preserved_record — THE PRESERVED RECORD | Archive choice **preserve**: the original archive and recordings are released per the Ch14-15 spec. No tape-count requirement and no mandatory release of tapes to Mira. |
| **B** | final_edit — THE FINAL EDIT | Archive choice **destroy**. |
| **C** | dead_frequency — DEAD FREQUENCY | Archive choice **control**: redirect all remaining connections; the Recorder becomes the authority. |
| **D** | next_line — THE NEXT LINE (hidden) | Unlocked by campaign discoveries (Page Before Zero, blue book kept, original archive found, hidden recordings and other relevant optional evidence) AND refusing both destruction and control at the archive terminal. Final scene: classroom with one empty desk, note "If someone asks, tell them I was here.", voice "I know.", THE LINE CONTINUES. |

Ending D echoes Q5 without undoing it; it uses its own lines (see Q6_CH14_15_SPEC), no Q5 line repeated.

**SUPERSEDED — LEGACY v1:** the v1 secret missions S1 *Room 41*, S2 *The Ninth Floor*, S3 *The Quiet Line*, S4 *Subscriber Zero* are not in any chapter spec and are NOT approved. The approved secrets are the per-chapter secrets in the chapter specs (e.g. The Room Without Sound, The Empty Interview, Page Before Zero, The Unanswered Line). OPEN. **OPEN:** whether the per-chapter secrets satisfy the master brief's "3–5 secret missions" requirement has NOT been decided; they are retained, no separate secret missions are created, and the requirement is not claimed as satisfied.

---------------------------------------------------------------------

## 10. CONTINUITY SAFEGUARDS

**Q1–Q5 canon**
- S1. Q6 never names a year for Q1–Q5 or connects its calendar to them.
- S2. No spans of twelve years between named dates in Q6 (Q4's gap is its own). Checked spans: 1975→1979 = 4; 1979→1981 = 2; 1981→1988 = 7; 1975→1988 = 13 (1988→1994 = 6 only if the optional 1994 layer exists).
- S3. Words reserved to Q1–Q5: **#59, Tally, the Grader, the Pen, the COUNTED stamp, 03:13, Hollow, Kardia, he.exe**. Q6 does not use them. **Exception granted by the Chapter 09 spec:** the Registry status **UNCOUNTED** (and the Act III title "THE UNCOUNTED") are allowed as *Q6 vocabulary only*; it must never be tied to #59, to Q4's COUNTED stamp, or explained fully.
- S4. Q6 characters never say they caused any Q1–Q5 event. Parallels (names erased, records, evaluation) are shown as *history that rhymes*.
- S5. No protagonist reveal that makes Ilan #59, Grader or Tally.
- S6. Q5 final classroom exchange and the line "เจอกันที่แถวพรุ่งนี้นะ" never reproduced in Q6. Ending D uses "I know." and THE LINE CONTINUES.

**Internal consistency**
- S7. Every mission has a data record `{id, perspective, date, era, location, depends[], reveals[], withholds[], flags[]}` in `src/data/campaign.js`. A build-time check refuses a mission that reads a flag from a mission with a *later* true date unless the data marks the channel (`via: "tape"|"reconstruction"|"testimony"`).
- S8. A character cannot know anything without a **channel** (tape, document, testimony or reconstruction). 01–15 are authored with the channel listed in §7.
- S9. Appearance table: Ilan (1988): dark coat, teal scarf, cassette recorder; Rook (1979–81): navy operator's blouse, headset; (1988) not shown until 15; Quist: grey coat, notebook; Mira (dev name; 1988, age 20): outfit not yet fixed (the v1 olive parka/white gloves were for the retired 1994 premise); Hale: always in a dark three-piece suit, heard before seen. **[LEGACY v1 — NOT APPROVED CANON]**
- S10. Recurring props keep the same model/number; changes between eras are listed in §6.
- S11. Mission 01's telephone choices (flag `q6_m01_answered_final_call`) must change at least one line in 04 and 06 — recorded in `campaign.js` as `consumes`.

---------------------------------------------------------------------

## 11. MISSION 01 — FIRST RING (what this file requires of the first build)

- Date: 14 Nov 1988, 23:40. Perspective: Recorder. Era B.
- Apartment: wall calendar "14 NOV 1988"; clock stopped at 23:47 in the lobby (a prop, not the real time).
- Caller does not give a name. Job: "recover a white cassette numbered 0041 from Room 204 of the Meridian building and leave by the service door."
- Optional finds: newspaper (framed clipping of the 1981 Meridian Motel fire, naming a missing operator), group photo (13 people, 12 names), phone note in Room 204 (address "17 Calder Street" (corrected in Pass 2 from the stale "Lane") — leads to 08), hidden recording (1979 intake memo behind a records cabinet).
- Tape 0041 playback: a young man's last call, then a woman's voice: "ถ้าคุณได้ยินเทปนี้ อย่ารับสายถัดไป".
- The final call rings the *same* two-long-one-short pattern. Answer or ignore → flag.
- Withheld in 01: caller identity, Recorder's name, the meaning of 41.


---------------------------------------------------------------------

## 12. CHAPTER 04 — AFTER HOURS (user-mandated canon, added v2)
- **The Vesper Club**, Calder District. The **Host** (Lenny Vale) is the same man as the young Host in 03 (1981) and the radio host in 07 (1984); in 1988 he runs the club's floor and keeps an office above the dance floor. He senses something "familiar" in the Recorder, says **"That's what the other one did."** and **"You move differently."** — never explained. He never learns or says the Recorder's name. **[LEGACY v1 — NOT APPROVED CANON]**
- The Previous Operator visited the Vesper **before** the Recorder (her trace: a guest-book line, a stage photograph, the Meridian Motel photograph).
- **Cassette 0041 found in the Vesper basement is a *copy*.** The tape taken from 17 Calder Street in 01 is a *different* copy (labelled the same). **The original recording stays missing.** In code: `q6_m01_collected_tape_0041` and `q6_ch04_collected_cassette_0041` are separate flags; both set the global tape list entry `tape_0041` (copy A / copy B).
- **RECORDER — TEST 01** is a short, ambiguous recording of *a* voice reading a line-test script. It is **not** confirmed to be the Recorder or the Operator.
- The Recorder never speaks. Callers remain unidentified. Nothing is supernatural.
- Flag naming used by the user: Mission 01 `q6_m01_*`; Chapters 02+ `q6_chNN_*`. The engine accepts both (see `src/core/flags.js`).


## 13. CHAPTER 05 — MISSING FRAMES (user-mandated canon, added v2)
- Perspective D is playable in 05 without a name, a face or a stated relationship to anyone. (The working note "Mira Marrow" in section 1 is **development-only** and must not appear in Chapters 01–05.)
- The player arrives at the Vesper **after** the incident of 04. The in-game clock reads 04:26; the *year* is never stated, so the player cannot tell whether this is hours or years later (secret mission "THE UNSEEN MINUTE" replays the missing interval).
- Fixed text: cassette label **MISSING FRAMES — MASTER COPY**; the four-voice exchange ("You said there were four." …); photograph back-text "The first version had four." / "You are looking at the wrong side."; the end card (RECORDING STATUS: INCOMPLETE / PERSONNEL COUNT: DISPUTED).
- Unresolved on purpose: who the four are; whether the recording was altered from the start; whether the corridor figure was a person; how Operator and Recorder are related.


## 14. CHAPTER 06 — PLAYBACK (user-mandated canon, added v2)
- Location is the **Wavelength Broadcasting Station** (not a restaurant); the Orchid Table is dropped. Radio Meridian 88.3 (07/10) remains a different station.
- Tape bookkeeping (from this chapter on, the archive UI must keep these separate): **Copy A** = from the communications office (Ch01, has a missing section); **Copy B** = Vesper Club (Ch04, extra background noise); **MASTER** = Wavelength (Ch06, longer conversation); **Copy D** = secret silent entry. Other tapes: PREVIOUS SESSION (unmarked, Ch03), RECORDER — TEST 01 (Ch04), 17-C (Ch02), CHANNEL 04.
- "Switchboard voice" is a DEVELOPMENT LABEL for a recurring unidentified voice; it is never shown to the player before Ch13 (section 26/29). Identity, gender and relationships stay unresolved; do not link it to Rook or Hale, and any Ch13 connection to the Exchange must not make it a mastermind. (An earlier line saying it is "unrelated in-fiction to the Mission 13 title" is superseded.)
- The Recorder-like voice's lines are never attributed; the question "who made the call" stays open. (This supersedes any bible text that suggests the warning's maker is revealed before Mission 15.)
- The unbroadcast news script contradicts the Ch05 newspaper (incident described differently); neither is confirmed.
- Transmitter choice (shut down / interrupt / leave running) affects only minor later dialogue/archive text; never an ending condition.


## 15. CHAPTER 07 — THE HOST (user-mandated canon, added v2)
- 07 happens at the **Vesper Club in 1984**, open and busy. The old Radio-Meridian plan for 07 is dropped. The Host's radio past (Lenny Vale) may be mentioned but is not required.
- **Nadia**: missing Vesper employee, fate unresolved; her receipt carries **04-17-21**, designed to echo the motel numbering from 03. Her cassette ("Did you give it to them?") is a voice the Host recognises and will not name.
- The Host's **private archive** is the origin of the "file on everyone" idea; it connects Meridian Motel and Wavelength. The Operator file contains a **telephone record dated in the future** — never explained.
- The Operator has been **monitored**. "I DON'T KNOW WHO SENT YOU. I KNOW WHO RECEIVED YOU." is the central note; it must not be answered before Mission 15.
- Ending of the chapter: "ROOM / TABLE: 0041" crossed out — NO RESERVATION. In 04 (1988) the Host's guest book also carries "0041".
- Host trust (`q6_ch07_host_trust`) is a relationship variable; the file choice (give / keep / ask about Nadia) changes later dialogue only.


## 16. CHAPTER 08 — FALSE ADDRESS (user-mandated canon, added v2)
- 08 plays on **13 Nov 1988, 22:26** (working date): after 02 (11 Nov), before 01 (14 Nov). "17 Calder Street" is the communications office of 01/02; the 08 paperwork wrongly calls it a residential "Apartment 4B". (Older bible text about "17 Calder Lane" is dropped.)
- **04-17-21** is an *internal reference number*, not an address; it appears on records for the Meridian Motel (guest), the Vesper Club (delivery), Wavelength (equipment) and 17 Calder Street (property). It is the same figure Nadia's receipt carries in 07 — a deliberate echo, **never explained**.
- **The Tenant** (Apartment 4B) is provisional: three names, one handwritten phone number. Not confirmed to be one person; not confirmed to be connected to the Recorder.
- The "tomorrow" photograph and the *"YOU HAVE ALREADY BEEN THERE"* note, the blank photo of Level 4, and the changing personnel record (ACTIVE → NOT FOUND) are **unexplained and not supernatural**: the game supports a paperwork/forgery reading and a stranger one equally.
- Inspector's caller ("Stop writing them down.") is unidentified; do not link to Hale in-game before Mission 11 supplies the evidence. **[LEGACY v1 — Hale link unsupported; Caller unidentified]**
- Chronology note: the ranking column in section 3 is superseded by the dates. Final order is generated from `campaign.js` later.


## 17. CHAPTER 09 — THE REGISTRY (user-mandated canon, added v2)
- The **Central Records Registry** (Calder Industrial District) processes records through INTAKE → VERIFICATION → CROSS-REFERENCE → CLASSIFICATION → DISTRIBUTION → RETENTION, with statuses ACTIVE, PENDING, DUPLICATED, DISPUTED, INCOMPLETE, SUPERSEDED, UNRESOLVED, CLOSED, **UNCOUNTED**. Who founded the Registry is withheld.
- **09 is after 07** (working date 6 Mar 1985): Nadia's record is CLOSED with the Host's handwritten "DO NOT CLOSE"; the Host has somehow seen an original (never explained).
- The assignment voice is unidentified; "You said that last time" implies earlier assignments (Ch03 / 07). The Operator "has begun interfering with assignments."
- Decision flags are **independent** (`record_a_preserved`, `record_b_preserved`, `left_records_disputed`); no morality score.
- File **0000** (DUPLICATES: 4, ORIGINAL: MISSING, OWNER: UNASSIGNED) and the photograph "THE HOST WAS NEVER AN EMPLOYEE" are **unexplained**. Do not link 0000 to Q1–Q5 numbering.
- Spans: 1984→1985 = 1; 1981→1985 = 4; 1985→1988 = 3. No 12.

## 18. Chapter 10 canon (DEAD AIR) — from spec Q6_CH10_SPEC.md
- Recorder, Act III. Apartment opening: TV "Can you hear me?", radio "Don't answer.", empty cassette deck "You're already here.", phone. Frequency 87.4 MHz = WAVELENGTH. Flags `q6_ch10_*`.
- Station layout reuses Ch06 Wavelength; Ch10 adds Studio A/B, Engineering, Archive (+ hidden Silent Room), Power, Transmitter, Rooftop. Player must not see any contradiction with Ch06 (same exterior, different night).
- Four channels: PREVIOUS OPERATOR, INSPECTOR, RECORDER, UNASSIGNED (fourth) — identity of the fourth is NEVER explained; fourth cable ends at the Recorder's apartment cassette player (receiver, not source).
- Log "SOURCE: 04-17-21 / DESTINATION 87.4 MHz / STATUS REPEATED / ORIGINAL NOT LOCATED" ties to Registry (Ch09) without explanation.
- Master cassette line, as the player hears and reads it: "When you reach the board, don't disconnect the fourth line." The word "switchboard" does not reach the player before Ch13 (section 29); no Switchboard character, voice name or Exchange is shown in Ch10.
- Connections shown: Vesper Club, Meridian Motel, Municipal Records Annex, 17 Calder Street, Room 204.
- Silent Room: audio fully muted; text "YOU WERE HERE BEFORE THE RECORDING."; no explanation, no supernatural or time-travel confirmation. Closing footage "dated tomorrow" is shown, not explained.

## 19. Chapter 11 canon (NO WITNESS) — from Q6_CH11_SPEC.md
- Inspector, Act III. Location changed from Central Police Station to Inspector office + Bellweather Apartments (Calder Residential District). Working date 18 Nov 1988 21:18 (between Ch06 on 17th and Ch10 on 19th); dev-only.
- Case 17-C: supplementary witness statement signed INSPECTOR (not written by her). Ties to Ch02 tape 17-C label; relation still unexplained.
- Hidden Apartment 4B at Bellweather (behind maintenance panel, tenancy VACANT) shares the label "4B" with Ch08's Municipal Records Annex Apt 4B. Never confirm same unit or explain; receipt 04-17-21 recurs.
- CAM 06 shows "WAVELENGTH — RECEIVER TEST" cassette (links Ch10); holder's identity NOT revealed.
- Registry classification words: OBSERVED / REPORTED / RECORDED / VERIFIED / UNCONFIRMED / NOT RECOGNIZED. "A WITNESS MAY EXIST WITHOUT BEING COUNTED" is allowed Q6 vocabulary; must never refer to #59 or the Q4 COUNTED stamp (S3 stands).
- Player conclusion (witness_present / record_altered / unverified) is stored as the player's belief only, never as objective truth. "Date: TOMORROW" original statement left unexplained. Secret: Empty Interview photo, Inspector's role (witness/subject/investigator) stays open.
- Not allowed: naming Recorder, explaining fourth channel, time travel, making Inspector responsible for network.

## 20. Chapter 12 canon (THE FIRST LEDGER) — from Q6_CH12_SPEC.md
- Previous Operator, Act III, played 12th but earliest dated event. Location changed from Meridian Building to Calder Municipal Annex (Original Records Building, Old Calder Administrative Quarter). Date kept 3 Mar 1979, 02:52, heavy rain. Kept earlier than Ch09 (1985); about 9 years before Ch01.
- "Calder Municipal Annex" (old, 1979) vs "Municipal Records Annex" (Ch08, 1988): deliberately similar names; never confirm they are the same building.
- Entry 0000 = Ch09 Unclaimed File 0000; owner/origin unexplained. Entry 0001 missing; index starts at 0002. Page Before Zero (secret) must not be tied to the origin of Q1–Q5 events.
- Blue book = Host's personal archive (Nadia: DO NOT CLOSE). Three independent states: photographed / taken / left. Host's full identity and employment stay hidden.
- Preservation choice (original_ledger / blue_book / duplicate_records) is its own flag and must NOT overwrite Ch09's record choice.
- Network founder never identified; Previous Operator not responsible for network. Staff photograph person unidentified; "THE FIRST NAME WAS NEVER WRITTEN" allowed (does not name Q-canon).
- Vocabulary check S3: "Retained / Not located / Entry" fine; no #59, Tally, COUNTED, etc.

## 21. Chapter 13 canon (THE SWITCHBOARD) — from Q6_CH13_SPEC.md
- Recorder, first chapter of Act IV (THE LAST TRANSMISSION). Location changed from Meridian Building to Central Telecommunications Exchange, Calder Industrial District (same district as Ch09's Registry; no link stated). Working date 21 Nov 1988 01:13, after Ch10 (19 Nov) and before Ch15 anchor (22 Nov 00:41).
- Switchboard word/voice is now allowed from this chapter on. Ch06's provisional recurring voice may be revealed as the exchange's operator voice ONLY if it does not make the Switchboard the mastermind. Exchange operator is non-hostile; "You did" (connected the lines) stays ambiguous.
- Four lines: A Previous Operator, B Inspector, C Aftermath (identity never given), D Recorder (replay of Ch01 "Don't answer it." — copy, not time travel). Station 04 has no handset; "You don't need one."
- Line 21: unexplained, "disconnected three times, kept appearing". Recordings 04-17-21, 0000, 13 shown; cable labels MERIDIAN, VESPER, BELLWEATHER, MUNICIPAL ANNEX, OLD RECORDS, WAVELENGTH.
- Routing choice persisted: preserve_all / isolate_recorder / redirect_line_21; affects Ch14/15 text and optionals only, never required.
- Secret The Unanswered Line: "You." reply left unexplained.
- Ch10 Unassigned/fourth channel and Ch13 Line 21 / Station 04 must not be explicitly identified as the same thing.

## 22. Chapters 14–15 canon (FINAL ACT) — from Q6_CH14_15_SPEC.md
- ALL 15 CHAPTER SPECS RECEIVED. Act IV THE LAST TRANSMISSION: tone darker, less neon, less music, permanent consequences, deaths with setup.
- Ch14 (Aftermath, 04:26) is set in the damaged Central Exchange (Ch13's building), not the Meridian tower. Host belongings: ring, Vesper photo, Vesper storage key, note, tape NADIA — ORIGINAL. Host status after Ch14: UNRESOLVED, not confirmed dead. Introduces the Recovery Office (people protecting an institution and themselves; not omnipotent). Date (APPROVED, section 24/30): 21 Nov 1988, 04:26, hours after Ch13, Era B. Ch14 belongs to Act IV — THE LAST TRANSMISSION and does not use the Recorder's apartment.
- Ch15 (campaign Act IV — THE LAST TRANSMISSION), four segments, called Part I-IV here (the spec calls them Acts I-IV): Part I Previous Operator (The Original Agreement; steals the original ledger; the Host helps), Part II Inspector (public vs restricted submission), Part III Aftermath (UNREGISTERED PERSON — LOWER EXCHANGE), Part IV Recorder (signal routing, the archive; the Host's original file "Do not close this record"). All four segments belong to the 1988 timeline; the Previous Operator segment is set several years earlier at the old records building.
- Host fate: survived / died / missing, depends on earlier decisions but never on an obscure collectible; no reversal across endings. Endings: preserved_record, final_edit, dead_frequency, next_line (hidden). Archive choice: preserve/destroy/control.
- Hard rules: Switchboard did not create Q1–Q5; PO, Recorder not #59; Inspector not network creator; no simulation/dream; Q4 40 names, Q5 58 names, three Pen transfers, final classroom line preserved.
- Q6 theme: alive vs remembered vs recognized vs record surviving.

## 23. Language — SUPERSEDED — DO NOT IMPLEMENT (see section 27 and the Canon Summary)
- DECISION HISTORY (superseded). An earlier decision said "all Q6 text is English". It was replaced by section 27. CURRENT POLICY: English is the master language of dialogue in specifications; menus, UI, mission titles, classified documents, technical terms, system messages and dossier records stay primarily English; ordinary character dialogue is translated into natural Thai at implementation; English may remain in selected recordings, radio, intercepts and archival material where meaningful. The Q6 menu card in the main game is English.

## 24. APPROVED DECISIONS (22 Dec 2026) — supersede earlier open questions
Status key: APPROVED = user-approved canon. OPTIONAL = suggestion not yet approved. CONFLICT = existing detail contradicts a proposal; report, do not silently change.

### 24.1 Approved
1. **Maker continuity refinements 1–9 — APPROVED ALL** (source: "Q6 Maker continuity audit"). Subtle and thematic; no mission, character, perspective or ending is rewritten.
   - R1 Ch12 supervisor cabinet: duty roster / handover sheet ("Responsibility moves. The book stays."), own photograph flag.
   - R2 Ch09 or Ch12: record with correct name, empty "seen" fields ("filed correctly; nobody has seen them").
   - R3 Ch14: line under Host's note "A copy kept in the right drawer is still a copy."
   - R4 Ch15 Host survives: hands the blue book to the Recorder (take / refuse, unscored).
   - R5 Ch15 Ending A: the clerk is a new unnamed person; the box note is unsigned.
   - R6 Ch15 Ending C: console line "AUTHORITY: ASSUMED".
   - R7 Ch15 Ending D: plain key ring on the empty desk, silent.
   - R8 Ch11 Inspector report: "A record that agrees with me is not the same as a person who remembers me."
   - R9 Safeguards S12 (no Maker cameo or explanatory character), S13 (transfer objects are ordinary, never the Pen), S14 (Q6 never states the cycle ended, continues, or that a reset occurred).
2. **Ch14 date: SAME NIGHT, 21 Nov 1988, 04:26.** No 1994 jump. Era C "AFTERMATH 1994" is retired; the Aftermath perspective belongs to Era B (the Week of Calls, final night). Ch14's 1994 mentions in earlier sections (chronology tables, era labels) are superseded.
3. **Presentation language:** see section 27 (this item's "everything English" reading is superseded). Game title, mission titles, UI terms, classified documents and the Q6 menu card are English; atmosphere: late-1980s analog intelligence-archive.
4. **Q1–Q5 replay-clue audit: approved as READ-ONLY.** No Q1–Q5 file was modified. Findings in `Q6_Q1-Q5_AUDIT.md`; any additions need separate approval.
5. Unbroken Cycle proposal: user did not answer items 1–3 of that document individually. Treated as follows (flag if wrong): Option B (no literal 58 / 03 in Q6), ISSUE / REISSUE wording instead of INSTANCE / RESET, and section 5 additions covered by "approve all".

### 24.2 Still OPTIONAL (not approved)
- Any new clue placed inside Q1–Q5.
- Any Q6 text that names Q5 numbers.

### 24.3 CONFLICTS to resolve (reported, not changed)
- C1 (RESOLVED by section 27): English master text and UI; ordinary dialogue translated into natural Thai.
- C2 (resolved by user): Q3 has dock-worker Mara; Q4 has "OLD MAREN, the last witness". Q6 originally used Mara (Host record) and Maren Voss (director). Resolution: Q6 Mara -> Nadia; Q6 Maren Voss -> Elena Voss (see sections 26-27).
- C3: Q3 dossier memos are signed "R." for the Grader. Q6's Tamsin Rook must never be signed or initialled "R." in Q6 text. **[LEGACY v1 — NOT APPROVED CANON]**
- C4: The line "เจอกันที่แถวพรุ่งนี้นะ" exists in Q3 (unsent message, sent in one path) as well as Q5. Q6 must not use it (S6 stands).
- C5: Q4 uses the word "witness" heavily (META.witness, "I HAVE COUNTED"). Ch11 NO WITNESS shares vocabulary; allowed as a thematic echo, but never "I HAVE COUNTED".
- C6: Q5 shows a clock "03:13 outside · year N". Q6 must keep 03:13 out of its text (S3 stands); Q6's stopped clock stays 23:47.

## 25. Chapter 07 REFINED spec (THE HOST) — 22 Dec 2026, supersedes details of Q6_CH07_SPEC.md; refines, does not replace
Source: Q6_CH07_REFINED_SPEC.md. Status: APPROVED (user-supplied).
- Same place/time as before: Vesper Club, 00:48, light rain, several years before Ch01 (1984 working date unchanged). Menu language English.
- Five purposes: relationship with the Host; Nadia's disappearance as personal investigation; Host's independent archive of people records fail to acknowledge; Previous Operator already has a file in it; information can arrive before the events it describes (File C — THE FUTURE CALL, never explained).
- Opening is a short operational phone call ("the motel call"), Vesper worker Nadia missing.
- Required evidence: Nadia's coat, appointment note, shift vs security discrepancy, delivery receipt "04-17-21" (never read as a date), Nadia's cassette, cross-location records (Meridian Motel, Wavelength). Provisional timeline separates confirmed evidence from inference.
- Hidden basement archive label PEOPLE WHO WERE NEVER HERE; Files A NADIA / B THE PREVIOUS OPERATOR / C THE FUTURE CALL; Host note exact: "I DON'T KNOW WHO SENT YOU. I KNOW WHO RECEIVED YOU."; line "Because people disappear. Someone should remember they were here."
- Final: ledger entry 0041 crossed out, replaced by NO RESERVATION; Host personal recording (does not resolve Nadia or the file).
- Two choice layers: (A) priority during assault PROTECT HOST / SECURE ARCHIVE / ESCAPE WITH OPERATOR FILE (exclusive priorities); (B) final conversation GIVE FILE / KEEP FILE / ASK ABOUT NADIA. Flags: q6_ch07_host_file_choice, _protected_host, _preserved_archive, _recovered_operator_file + others tracked independently (clues, discrepancies, cassette, archive found, 0041 entry, host recording, empty-table secret, asked about Nadia). Never required for later chapters.
- Test matrix: 10 paths listed in spec section 16 (incl. loading Ch06 progress and Ch08 receiving data).
- Maker refinement applied: Host and Maker are distinct; no Pen claim; no reset; thematic link only.
- RESOLVED by section 26 and 29 (kept for history): spec calls Ch06's recurring voice "the Switchboard voice". Ch10 spec says do not reveal the Switchboard before Ch13. Resolved by sections 26 and 29.
- Name-collision item C2 resolved: Q6 Mara is now Nadia; Q6 Maren Voss is now Elena Voss.

## 26. DECISIONS 22 Dec 2026 (second batch) — APPROVED
1. **Switchboard (restriction accepted).** Keep four things distinct: (a) the mysterious voice the player hears in Ch06; (b) the nickname "Switchboard voice" (development label ONLY; never shown to the player before Ch13, not in early descriptions, recaps, lists or UI; tightened 22 Dec 2026); (c) the true identity and meaning of the Switchboard; (d) the Exchange itself. Before Ch13, in-story text must NOT reveal or confirm (c) or (d). Ambiguity is maintained until Ch13.
2. **Rename: the Q6 character "Mara" is now NADIA** everywhere in Q6 documents (profiles, Ch07, dialogue, evidence, flags, Ch12/14/15 mentions). Flags renamed: q6_ch07_asked_about_nadia (was ..._mara), q6_ch12_found_nadia_note, q6_ch14_found_nadia_original, and equivalents (_found_nadia_coat, _found_nadia_cassette, _found_nadia_personnel_file, _nadia_record_preserved, _nadia_evidence_complete). Q3's Mara and Q4's Old Maren are NOT changed. Original text kept in /home/claude/g49/orig_specs. In the Bible's earlier sections this supersedes the C2 conflict for "Mara". The Elena Voss rename is resolved in section 27.
3. **Language (decision history; final policy in section 27):** mixed.
   - English: main menu, UI, mission titles, classified documents, technical terminology.
   - Thai: character dialogue, mainly.
   - Names and proper terms follow canon. Do not force one language.
   - (Decision history; superseded by section 27, which is final.)
4. **Chronology:** Ch07 stays 1984 (not 1988). Ch14 stays the same night of 21 Nov 1988. Both stand as different periods.

## 27. DECISIONS 22 Dec 2026 (third batch) — APPROVED
1. **Q6 director renamed: Maren Voss -> ELENA VOSS** (Q6 only). Q4's OLD MAREN, Q3's Mara and all other Q1–Q5 names are unchanged. Nadia remains the Q6 character formerly named Mara. The name-collision question C2 is closed.
2. **Localization policy (final; replaces section 26 item 3):**
   - English is the master/source language for dialogue in mission specifications.
   - Implementation: translate ordinary character dialogue into natural Thai.
   - Menus, UI, mission titles, classified documents, technical terms, system messages and dossier records stay primarily English.
   - English dialogue may remain in selected recordings, radio transmissions, intercepted communications and archival material where the original language is narratively meaningful. Not kept merely for mystery.
   - Proper nouns, technical terms and recurring canon phrases are translated consistently or not at all (never inconsistently). Preserve meaning, tone, subtext, character voice.
   - Intent: a Thai character-driven story inside an English-language institutional and intelligence setting.
3. "Switchboard voice" is a development label only; see section 26 item 1.
4. Chapter 10 now has a REFINED SPEC: `Q6_CH10_DEAD_AIR_REFINED_SPEC.md` (index below). It supplements, and does not replace, the original Ch10 spec (section 18).

## 28. Document index
| Document | Purpose |
|---|---|
| NARRATIVE_BIBLE.md | master canon, decisions, safeguards |
| Q6_M01_SPEC, Q6_CH02..CH13 SPEC, Q6_CH14_15_SPEC | user specs (names updated: Nadia, Elena Voss) |
| Q6_CH07_REFINED_SPEC | refined Ch07 |
| Q6_CH10_DEAD_AIR_REFINED_SPEC | refined Ch10 (design + implementation spec) |
| Q6_UNBROKEN_CYCLE_PROPOSAL, Q6_MAKER_CONTINUITY_PROPOSAL | proposals (Maker proposals approved, see 24) |
| Q6_Q1-Q5_AUDIT | read-only audit |
| Q6_NARRATIVE_BIBLE_CLEANUP_REPORT | cleanup pass report (22 Dec 2026) |
| orig_specs/ | pre-rename backups |

## 29. Chapter 10 confirmations and the Recorder's apartment (22 Dec 2026) — APPROVED
1. **"the board"** replaces "switchboard" in everything the player hears or reads before Ch13. "Switchboard" remains in development documents only; a build/test check must fail if a player-facing Ch01–Ch12 string contains "switchboard" or "exchange". (Applies to Ch10's master tape; other chapters' specs already restrict the term; Ch06 uses only "Switchboard voice" as a dev label.)
2. **Apartment telephone (Ch10 opening):** may ring, optional, answered = distorted incomplete signal with no orders, unanswered = no penalty. Must not become a normal mission-assignment system. The closing call of Ch10 is a warning, unchanged. Chapters that DO use phone assignments (e.g. Ch01 and others) are unaffected.
3. **Recorder's apartment (persistent location):**
   - One apartment, the Recorder's main private location throughout Q6 (not required in every mission).
   - Recognizable fixed layout: living room (TV, radio, telephone, cassette deck, CRT), kitchen (clock stopped at 23:47), bedroom (tape shelf), hallway (door, mail slot).
   - Allowed changes only for narrative reasons, tied to events/chapters: new tape on the shelf, document in the mail slot, a device silent or active, a trace added or removed.
   - Known uses: Ch01 ring and aftermath, Ch04/Ch06 return scenes, Ch10 opening and close, Ch13 opening and close, Ch15 Part IV (Recorder segment) opening. Ch10 states: transmitter destroyed -> devices silent; fourth cable connected -> deck counter moves and plays the closing recording; master preserved -> labelled tape on shelf.
   - Continuity check: Ch13's opening must read Ch10 flags (final call, audio discoveries) with defaults; Ch15 Part IV (the Recorder segment; the spec calls it "Act IV") opening must read the apartment state without requiring any optional item; Ch14 does not use the apartment.
4. Continuity check performed for Ch10 against Ch06, Ch07, Ch08, Ch09, Ch11, Ch12, Ch13, Ch14–15: no conflicts found. Resolved by section 30.3: the Ch13 title is shown as "???" until Ch13 is unlocked.

## 30. DECISIONS 22 Dec 2026 (fourth batch) — APPROVED
### 30.1 Mira's age and timeline
- Ch14 stays 21 Nov 1988, 04:26. No move to 1994.
- Mira Marrow (Aftermath perspective, dev-only name until revealed): **age 20 in 1988, age 26 in 1994.** Ilan Marrow's younger sister (Ilan is 34 in 1988; gap 14 years).
- Audit result:
  - Ch05 (Aftermath at the Vesper, working date 16 Nov 1988): Mira is 20; no name, no face, no relationship stated in Ch05 (rule unchanged). No contradiction.
  - Ch14 (21 Nov 1988, 04:26): Mira is 20. The Bible's old premise "six years after the events she is given a box of damaged tapes" (character section) and the "Mira in 1994" apartment note conflict with the approved chronology.
  - Ch15 (anchor 22 Nov 1988 00:41): the Aftermath segment (Part III of Ch15, campaign Act IV) uses Mira at 20. The Ch14-15 spec does not require a 1994 scene; an optional 1994 layer would show her at 26.
- Rule: Mira is never given an age in-game before the reveal; ages are development-only and must be consistent when used (20 in 1988, 26 in 1994).
### 30.2 Additional contradictions found — APPLIED in the cleanup pass of 22 Dec 2026 (see Q6_NARRATIVE_BIBLE_CLEANUP_REPORT.md)
1. Character section (Mira's background): "six years after the events" premise is superseded for Ch14. APPLIED: section 1 now says she reconstructs events as they unfold in Nov 1988.
2. Apartment table (section 5): lists the Recorder's apartment for Ch14 "Mira in 1994: empty". The Ch14-15 spec does not use the apartment in Ch14. APPLIED: section 6 no longer lists Ch14 or 1994.
3. Ending A (section 9): "release the tapes to Mira, needs >= 12 tapes" predates the Ch14-15 spec, which defines ending A as the archive choice (preserve). APPLIED: section 9 follows the Ch14-15 spec; tape collection is optional enrichment only.
4. Relationship between "Mira's 1994" and Ch15's "1981/1984/1994 layers" (section 4 line for Ch15): the 1994 layer is now optional. APPLIED: labelled OPTIONAL / NOT APPROVED FOR IMPLEMENTATION; nothing depends on it.
### 30.3 Chapter 13 title visibility (presentation and spoiler control)
- The real title THE SWITCHBOARD stays in development documents and the Bible. It is not changed; plot, chronology and reveal are unchanged.
- Before Chapter 13 is unlocked (unlock = Ch13 becomes available in the player's order after Ch12 is completed): Mission Select shows "???" or an equivalent classified placeholder. The real title must not appear in chapter lists, recaps, achievements, previews, loading screens, save-slot summaries, debug-visible UI, dossier entries, or any other player-facing material.
- After Ch13 is unlocked: show the full title THE SWITCHBOARD.
- Implementation notes (for later, no code now): a `title_public` / `title_dev` pair per mission; a build check that fails if `title_dev` for Ch13 appears in any player-facing string table before unlock; the same for the achievements/commendations list entries that contain the word (Ch13's own commendations appear only after unlock).
- This tightens the earlier "board / switchboard" rule (section 29): the title is the only place the word would otherwise appear before Ch13.


---------------------------------------------------------------------

## 31. CLEANUP PASS 2 — decisions applied (22 Dec 2026, documentation only)
Source: Q6_CANON_RESOLUTION.md (read-only). This pass is a canon-boundary correction, not a story rewrite. Nothing was deleted; unsupported v1 material is labelled in place. Original backup: BIBLE_before_pass2.md.

**31.1 Caller.** The Caller / assignment voice stays UNIDENTIFIED (OPEN). "Hale controls the Caller" is LEGACY v1 — UNSUPPORTED. No replacement identity.
**31.2 Unsupported v1 characters.** Tamsin Rook, Joss Arden, Lenny Vale, Dorian Pike, Pru Okafor, Registrar Edmund Hale and Inspector Anwen Quist (and the Meridian Line Telecommunications / Project Meridian / Appraisal Register premise) are LEGACY v1 — NOT APPROVED CANON. They are not added to any mission spec, dialogue, flag or implementation plan. The warning's authorship is not assigned. (Elena Voss: the rename is approved, her v1 role is not.)
**31.3 Recorder.** Identity OPEN; name-reveal timing OPEN; "Ilan Marrow = Recorder" is an UNCONFIRMED Bible assumption. Confirmed: Mira Marrow is Ilan Marrow's younger sister; Mira is the Aftermath perspective.
**31.4 Secrets.** v1 S1–S4 are SUPERSEDED — LEGACY v1. Per-chapter secrets are retained. No separate secret missions. OPEN: whether per-chapter secrets satisfy the master brief's "3–5 secret missions" requirement.
**31.5 Address.** 17 Calder Street everywhere; the Communications Office and Apartment 4B remain distinct records (Ch08). "Calder Lane" survives only in text that labels it stale.
**31.6 Gameplay identities.** Source of truth = chapter specs. Confirmed: Recorder (Observation Ch04, Audio Analysis Ch06, Frequency Tuning Ch10, Signal Routing Ch13, adaptive combat/stealth); Previous Operator (MOMENTUM Ch03/07/12, Record Manipulation Ch09, Record Origin Ch12); Inspector (investigation/evidence/notebook/board, Case Reconstruction Ch02, Address Reconstruction Ch08, Testimony Reconstruction Ch11, limited ammo); Aftermath (Reconstruction Ch05, reconstruction/survival Ch14). The v1 mechanics in section 1 (6-second lure capture, "one-hit-deadly on both sides", ambush/lure and phone-patch lures, 2-shell shotgun, 3-round revolver and score/trust cost, "no firearm, no melee" and echo rearranging for Aftermath) are LEGACY v1 — NOT APPROVED FOR IMPLEMENTATION.
**31.7 Relationships.** Confirmed only: Mira–Ilan (sister); Mira = Aftermath; Host = one character across Ch03/04/07/09/12/14; Nadia is a missing Vesper worker whose record the Host preserves (fate unresolved); Host–Previous Operator link (Operator's file in the Host's archive; the Host helps the Operator escape; Ch14 tape; Ch15 Part I); the Previous Operator visited the Vesper before the Recorder; Previous Operator active in 1988. All other chart edges are LEGACY v1 or OPEN.
**31.8 Switchboard terminology (strict spoiler rule wins).** Before Ch13 is unlocked, player-facing text contains no "SWITCHBOARD", and no "EXCHANGE" as the identity of the Central Telecommunications Exchange. Mapping for implementation (internal identifiers/flags may keep old names if never shown):
| Where | Internal | Player-facing label |
|---|---|---|
| Ch03 physical object (motel) | switchboard / `_found_switchboard_message`, `_disabled_switchboard` | RELAY PANEL (functionality and interaction unchanged); evidence "relay message" |
| Ch06 mysterious voice | "Switchboard voice", `q6_ch06_met_switchboard` | UNIDENTIFIED VOICE; recording RELAY RECORDING; voice never identified or explained |
| Ch10 master tape | — | "the board" |
| Ch13 title | THE SWITCHBOARD | "???" until Ch13 is unlocked, then THE SWITCHBOARD |
Applies to subtitles, evidence names, UI, environmental labels, localized strings and chapter previews. Ch13 and later reveals are unchanged. The Ch03/Ch06 chapter spec files were NOT edited; this table is the governing rule for implementation.
**31.9 Acts.** ACT I — THE CALLS = Ch01–04; ACT II — THE PATTERN = Ch05–08; ACT III — THE UNCOUNTED = Ch09–12; ACT IV — THE LAST TRANSMISSION = Ch13–15. Ch01–03 in Act I is a structural classification. The refined Ch07 document's "Act: II — THE INCIDENT" was corrected to THE PATTERN (it was an act label, not a chapter subtitle). Notes elsewhere that call Ch09 Act III or place Ch10–12 in Act III agree with this list; the old Canon Summary line "Ch10-12 = Act III" was incomplete (Ch09 also belongs to Act III) and is replaced.
**31.10 Dates.** Ch07 = 1984 and Ch14 = 21 Nov 1988 04:26 are approved. Ch15 anchor 22 Nov 1988 00:41 = RECOMMENDED — DEV WORKING DATE. All other dates are development working dates unless a chapter spec states them. Chronology and event order unchanged.
**31.11 Unchanged:** Q1–Q5 canon, 15-mission structure, four perspectives, Host fate/archive separation, four endings, Maker R1–R9, localization policy, Nadia / Elena Voss renames, 1994 optional-layer restriction, fourth-channel mystery, Switchboard voice's unresolved identity, no-reset-explanation safeguard, and the reserved-word list.
