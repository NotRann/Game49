# Q6 NARRATIVE BIBLE CLEANUP REPORT (22 Dec 2026)
Documentation only. No code, no Q1–Q5 file, no mission plot, character fate or ending was changed.

## 1. Files inspected
- `q6-src/docs/NARRATIVE_BIBLE.md` (all sections 0–30 plus the Canon Summary) — read in full.
- Saved chapter specs in `/home/claude/g49/`: Q6_M01_SPEC, Q6_CH02…CH13_SPEC, Q6_CH14_15_SPEC, Q6_CH07_REFINED_SPEC, Q6_CH10_DEAD_AIR_REFINED_SPEC (searched for 1994, 12 tapes, Act III Aftermath, Mara, Maren Voss).
- Q6_MAKER_CONTINUITY_PROPOSAL.md and Q6_UNBROKEN_CYCLE_PROPOSAL.md (searched).

## 2. Files changed
1. `q6-src/docs/NARRATIVE_BIBLE.md` — cleanup (backup: `g49/orig_specs/BIBLE_before_cleanup.md`).
2. `q6-src/docs/Q6_NARRATIVE_BIBLE_CLEANUP_REPORT.md` — this report (new).
3. `g49/Q6_MAKER_CONTINUITY_PROPOSAL.md`, `g49/Q6_UNBROKEN_CYCLE_PROPOSAL.md` — a one-line "historical proposal, questions answered" header only.
Not changed: every chapter spec (their own text), Q1–Q5 files, all code.

## 3. The five required corrections
- **A. Mira (Section 1):** the obsolete premise "six years after… box of damaged tapes" is no longer in the profile. Current: age 20 in Nov 1988; Ilan's younger sister; Aftermath; reconstructs events as they unfold in Nov 1988 from damaged recordings, physical evidence, sealed locations and traces; identity undisclosed until the reveal; 26 in 1994 only under an optional layer; no required mission in 1994. Reconstruction identity kept; not a combat character. (Old text appears only in decision-history sections 24/30 as history.)
- **B. Apartment (Section 6):** Ch14 and "Mira in 1994: empty" removed. The table now lists the single persistent apartment with the approved uses (Ch01, Ch04/Ch06 return scenes, Ch10, Ch13, Ch15 Part IV) and the fixed layout; added "Not used in Ch14. No 1994 scene." The Meridian Building row was also corrected (Ch12/Ch13 are not set there); new rows added for the Exchange, Wavelength and the Old Records quarter. Key tag 204 and "Mira inherits the Okada recorder" were de-1994'd.
- **C. Ending A (Section 9):** table rewritten: A preserved_record = archive choice preserve per the Ch14-15 spec; B final_edit = destroy; C dead_frequency = control; D next_line (hidden) per spec. The "12 tapes / release the tapes to Mira" requirement and the old "answered 3 of 4 calls + Rook's key" condition for C are removed. Archive choice, Host fate and optional collectibles are stated as three separate systems; tape collection kept as optional enrichment.
- **D. Optional 1994 layer:** sections 1, 3, 8, 9, 10, 30 and the Canon Summary updated. Era C "AFTERMATH 1994" is retired; Ch05/Ch14/Ch15 required Aftermath material is 1988; any 1994 layer is labelled OPTIONAL / NOT APPROVED FOR IMPLEMENTATION; no new 1994 epilogue invented.
- **E. Act label:** Section 30.1 no longer says "Act III Aftermath". Ch15 (with Ch13 and Ch14) is Act IV — THE LAST TRANSMISSION. Ch15's four segments are named Part I–IV in the Bible to avoid confusion (the spec itself calls them Acts I–IV; spec text untouched).

## 4. Full-audit results (13 checks)
1. Ch14 in 1994: none active; only decision history. PASS.
2. Mira 26 in 1988: none. PASS.
3. 1994 identity/background required: none. PASS.
4. Apartment in Ch14: none (Canon Summary, Section 6, Section 29). PASS.
5. Ending A 12 tapes / mandatory release: removed; remaining mentions are decision history in 30.2. PASS.
6. Ch15 Aftermath assigned to Act III: removed. PASS (remaining "Act III" refers to Ch10–12 correctly).
7. Older mission descriptions contradicting the Canon Summary: corrected in sections 3, 4, 6, 7, 8, 9, 14, 18, 22; the remaining v1 items are labelled LEGACY v1 (see OPEN).
8. Old language policy: section 23 rewritten, 24.1 #3 and 26 #3 marked as history; header corrected. PASS.
9. Mara / Maren Voss: remain only in rename history (sections 24.3, 26, 27, Canon Summary). PASS.
10. Player-facing "switchboard"/"exchange" before Ch13: the Bible is a development document and may use them; no player-facing string is specified in it before Ch13 (Ch10 tape says "the board"). PASS.
11. "Switchboard voice" player-facing: development label only (sections 14, 26, 29). PASS.
12. Ch13 title exposure: only in dev documents; section 30.3 rule stands. PASS.
13. Q1–Q5: no changes; Q1–Q5 appear only in safeguards and the audit. PASS.

## 5. Remaining contradictions / OPEN items (not guessed)
1. **Rook backstory (Section 1, 5):** v1 claims ("survived and spent seven years outside the system", "voice ending tape 0041", "arranged the spliced warning", "never meet before Mission 15") are not confirmed by any user spec and conflict with the Ch06/Ch10 requirement that the warning's maker stays unrevealed. Marked LEGACY v1 — UNCONFIRMED. Needs your decision before implementation.
2. **Recorder's name reveal timing (Section 8):** v1 says Ch13; no chapter spec fixes it. OPEN.
3. **The Caller = Hale's office (Section 2, 7, 8):** v1 only; no spec reveals it. OPEN.
4. **Secret missions S1–S4 (v1):** replaced in effect by the per-chapter secrets; marked UNCONFIRMED. OPEN whether any of S1–S4 survives.
5. **Section 11 Mission 01 text** still carries v1 details (e.g. the "17 Calder Lane" phone note) that Section 16 says is dropped. Not changed because Q6_M01_SPEC governs; flagged.
6. **Section 1 gameplay identities** (Recorder's 6-second recorder tool from Mission 04, Rook's lure/ambush, Quist's revolver) are v1 design; the chapter specs add Observation, Frequency Tuning, Signal Routing, Record Origin, Testimony Reconstruction etc. Not rewritten; implementation should follow the chapter specs.
7. Section 5 relationship chart still shows v1 relationships (e.g. Hale controls the Caller).

## 6–8. Confirmations
- No game code, campaign.js, flags, scenes, localization implementation or systems were created or modified.
- No Q1–Q5 file was read for modification or changed in this pass.
- No mission plot, character fate or ending was redesigned. Host fate rules unchanged. Mission order unchanged. No new characters, deaths, clues, endings or missions. Maker refinements R1–R9 intact (Section 24.1). All four endings intact.

## Final validation
Canon Summary accurate and updated (Acts, Endings and 1994 lines added). Mira ages 20/26 consistent. Ch14 = 21 Nov 1988, 04:26 at the damaged Central Telecommunications Exchange, no apartment. Ch15 = Act IV — THE LAST TRANSMISSION. Ending A = PRESERVED RECORD per the final-act spec; no 12-tape prerequisite. No required mission or ending depends on 1994.
