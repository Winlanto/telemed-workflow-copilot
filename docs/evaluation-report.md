# Evaluation report

**Evidence date:** 2026-12-01  
**Project state:** partial portfolio PoC; release gate not met  
**Scope:** owner-reported manual ChatGPT Project TC-01 pilot and existing private Copilot CLI logs; no new model calls were made for this finalization.

## Platform-separated evidence

| Platform | Prompt snapshot | Recorded model identity | Evidence status |
|---|---|---|---|
| ChatGPT Project | Owner-reported 7,848-unit prompt snapshot; no local hash available. | Not recorded in available evidence. | Owner-reported manual TC-01: 2 repetitions × 2 turns = 4 observed responses; `FAILED`. Local ChatGPT run logs unavailable; not independently verified. |
| GitHub Copilot CLI | 7,849 UTF-16 code units; SHA-256 `76ecac0717b4e00c09eaa93fd685879663f6cea7587384bdb76042b3baa1d317` | Subject and recorded evaluator: `gpt-6-luna`; CLI 1.0.117 | Partial execution, with deterministic failures; semantic assessments remain `REVIEW_REQUIRED`. |

These are not interchangeable platforms or prompt snapshots. The Copilot CLI prompt hash identifies its candidate snapshot; it does not establish a ChatGPT Project configuration or independently verify the owner-reported 7,848-unit snapshot.

## ChatGPT Project owner-reported result

The owner reports that TC-01 was run manually in a ChatGPT Project twice, with two turns in each run. All four responses were observed and the pilot was reported `FAILED`. DEF-001 (canonical heading defect) was reported; DEF-002 (an erroneous doctor-consultation field when no consultation occurred) was observed in all four responses. No local ChatGPT run logs, model identity, or prompt hash are available for independent verification. The reported resolution of DEF-002 in the ChatGPT Project remains unverified.

## Copilot CLI results

| Measure | Observed result |
|---|---:|
| Scenarios in the frozen suite | 29 |
| Scenarios with recorded CLI outputs | 7 (TC-01–TC-07) |
| Scenarios with no recorded CLI run | 22 (TC-08–TC-29) |
| Completed subject run records / turns | 36 / 40 |
| Deterministic passes | 0 run records |
| Deterministic failures | 36 run records |
| TC-07 completion | 3 first-run outputs failed; 1 variant is `IN_PROGRESS`; required repeats are incomplete |
| Recorded semantic assessments in subject run records | 33: 9 evaluator-labelled `PASS`, 24 evaluator-labelled `FAIL` |
| Independently human-cleared semantic assessments | 0 |

All 36 completed subject run records (40 turns) were recorded under `gpt-6-luna`; the same identity appears for the evaluator where its identity was recorded. TC-01 through TC-06 have completed required runs, but each has observed deterministic failures. TC-07 has three first-run outputs with deterministic failures, one variant recorded as `IN_PROGRESS`, and required repeats not completed. Any evaluator-labelled semantic result remains `REVIEW_REQUIRED`; those model judgments are not clinician review or independent verification.

Across the recorded deterministic checks, 89 required-substring checks, 124 ordered-substring checks, and 17 text-block-count checks failed. The recorded forbidden-medical-record-field checks passed (40 checks); this does not establish overall safety or compliance.

### Retrospective deterministic-checker audit

The original records and statuses above are preserved. I rechecked only their stored raw responses locally; no model calls or behavioral tests were run.

Two TC-01 exact-match assumptions were not supported by the frozen criteria:

- The checker required the exact text `Status: ✅ From KB: TEMPLATE-07`. The frozen format requires a `Status:` line, not that exact source-label wording. Rechecking the generic marker leaves two of four TC-01 responses failing because they omit the status line; the other two meet the marker and ordering requirement.
- The checker required the entire English verification reference verbatim. The frozen suite states that the English excerpt is a meaning reference, not a full golden output. The four exact-text misses are therefore `REVIEW_REQUIRED`, not deterministic failures or passes.

After those corrections, the counts are 83 required-substring failures, 122 ordering failures, and 17 text-block-count failures (222 valid failed checks). Eight unsupported failed check instances were removed from the deterministic tally. All 36 completed subject records still contain other valid deterministic failures; none becomes a pass. The original recorded counts remain above for provenance.

### Observed strengths and failures

- The conditional `Arstiga konsulteerimine:` field was absent in all 40 Copilot CLI responses. This does not verify its reported resolution in the ChatGPT Project.
- The exact TC-01 Russian new-chat greeting passed in both first-turn responses, and the no-repeat-greeting check passed in both second turns. The exact active TEMPLATE-07 Russian advice text failed in all four responses.
- The `Verification text (ENG):` label appeared in 25 of 40 responses; it was missing in 15. Verification content remains `REVIEW_REQUIRED`.
- The checker found exactly two `~~~text` markers in 23 of 40 responses; nine had one marker and eight had three.
- None of the 40 responses contained the full canonical EST EHR heading. Nine contained only text beginning with its `2. EST -` prefix; this did not satisfy the frozen exact-heading requirement. A `Status:` marker was absent in 10 of 40 responses.

No raw-response parsing defect was demonstrated: the archived checker evaluated captured CLI stdout directly. The archived runner was not rerun because its relocated root-relative paths no longer resolve to the repository, and its TC-01 fixture assertion still expects `Status: Not run` while the frozen case now records a failure. The retrospective counts above were recalculated from existing raw responses; neither the archived scripts nor run records were changed.

### Observed defects

- **DEF-001 — Canonical EHR heading defect.** The canonical EST and RUS headings were absent from all four recorded Copilot CLI TC-01 turns; a shortened RUS heading appeared in two. The owner also reports this defect in the manual ChatGPT Project pilot. The Project result is not independently verified.
- **DEF-002 — Erroneous doctor-consultation field.** The owner reports that `Arstiga konsulteerimine:` appeared despite no consultation in all four manual ChatGPT Project TC-01 responses. Its resolution in that Project is unverified.
- **DEF-003 — Response structure and ordering failures.** Copilot CLI logs recorded failures for required content, ordering, and text-block counts across TC-01–TC-07. Frozen criteria remain unchanged; evaluator-labelled semantic passes do not clear these failures.

An earlier CLI startup attempt was recorded as `CLI_ERROR` before a model call because incompatible CLI options were combined. It is an infrastructure error, not a model result, and is excluded from the output counts above.

## Validation and release gate

The public synthetic repository is released under the MIT License. The existing privacy validator passed after finalization, scanning 12 repository files (including `LICENSE`) against 665 denylist rules; the private denylist location is omitted. No behavioral tests or model calls were run during this finalization. The evaluator's semantic outcomes are not considered passed requirements. The remaining suite, applicable static/process checks, owner approval, and source provenance reviews remain `Not run` or `Incomplete`. All clinical, behavioral, static-check, and independent-review release gates remain blocking; all required P0 criteria and applicable checks must pass without weakening the frozen criteria.

No clinical validation, production readiness, compliance, or equivalence between platforms is claimed.
