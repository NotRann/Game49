# Q6 Narrative Bible — Cleanup Report 2 (22 Dec 2026)
Documentation only. No code, asset, gameplay, dialogue, flag or ending was changed.

## Files changed
1. `q6-src/docs/NARRATIVE_BIBLE.md` — Canon Summary corrected (names, ages, switchboard rule, acts); in-place labels added; new section 31 records every decision. Backup: `BIBLE_before_pass2.md`.
2. Refined Chapter 07 document (`Q6_CH07_REFINED_SPEC.md`, dev copy) — only the act label: "Act: II — THE INCIDENT" → "II — THE PATTERN". It was an act label, not a chapter subtitle.
## File created
`Q6_NARRATIVE_BIBLE_CLEANUP_REPORT_2.md` (this file). `Q6_CANON_RESOLUTION.md` was not edited.

## Decisions applied
A Caller unidentified; Hale = Caller marked LEGACY v1 — UNSUPPORTED. B Rook, Arden, Vale, Pike, Okafor (plus Hale, Quist and the Project Meridian / Appraisal Register premise) marked LEGACY v1 — NOT APPROVED CANON; warning authorship unassigned. C Recorder identity and reveal timing OPEN; "Ilan = Recorder" labelled unconfirmed assumption; Mira = Ilan's younger sister and Aftermath kept. D S1–S4 SUPERSEDED — LEGACY v1; per-chapter secrets kept; "3–5 secret missions" satisfaction recorded OPEN. E 17 Calder Street consistent; "Calder Lane" remains only inside sentences that mark it stale. F gameplay: specs are source of truth; v1 mechanics labelled NOT APPROVED FOR IMPLEMENTATION. G relationship chart: only supported relationships confirmed. Switchboard: mapping table in section 31.8 (Ch03 RELAY PANEL; Ch06 UNIDENTIFIED VOICE / RELAY RECORDING; Ch13 title "???" until unlocked). Acts I 01–04, II 05–08 (THE PATTERN), III 09–12, IV 13–15. Ch15 anchor RECOMMENDED — DEV WORKING DATE.

## Final audit
1. Unsupported names: all 100+ occurrences checked; every line now carries a LEGACY/OPEN/NOT APPROVED label (a few inside already-labelled sections were tagged line by line).
2. Player-facing switchboard/exchange: the repository currently contains no Q6 mission text, so nothing player-facing exists to violate the rule; the rule is now recorded as a mapping table (31.8) and a build-time string check is planned. The Ch03 and Ch06 spec files were NOT edited (instruction: no other chapter specs), so they still contain the word as internal identifiers; implementation must use the mapping.
3. Ch13 title hidden: unchanged ("???" until unlocked).
4. Act ranges verified in Canon Summary and 31.9.
5. 17 Calder Street verified.
6. Maker R1–R9 (section 24) and Q1–Q5 safeguards (section 10): text unchanged; the only differences are two label-only suffixes on a Rook-related line (C3) and the appearance table (S9). Reserved words not introduced.

## Unresolved (OPEN)
Caller identity; who made the warnings; Recorder identity and name-reveal timing; whether per-chapter secrets satisfy the brief's secret-mission requirement; whether any v1 mechanics should be adopted; fate of Nadia, the Host, and the fourth channel (intentionally unresolved). Chapter 01 itself: Mission 01 original text is not on disk (my condensed notes only).
