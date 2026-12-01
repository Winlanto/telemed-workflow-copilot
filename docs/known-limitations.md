# Known limitations

## Evaluation and reproducibility

- Copilot CLI evidence consists of 36 completed subject run records / 40 turns. Required runs for TC-01–TC-06 are complete, and all six scenarios have deterministic failures. TC-07 is incomplete: three first-run outputs failed, one variant is `IN_PROGRESS`, and required repeats are incomplete. TC-08–TC-29 (22 scenarios) are `Not run`.
- The owner reports a failed manual ChatGPT Project TC-01 pilot: two repetitions, two turns each, and four observed responses. Local Project run logs are unavailable, so the report is not independently verified; the model identity and prompt hash are unknown. Do not infer Project behavior from Copilot CLI results.
- The original checker recorded 89 required-substring, 124 ordering, and 17 text-block-count failures. A retrospective audit found unsupported TC-01 exact matches for the full source-status phrase and the complete English verification reference. Rechecking the required generic `Status:` marker removed four false failed-check instances across two responses; two responses still fail because the marker is absent. The four exact English-reference misses remain `REVIEW_REQUIRED`, not passes. Corrected totals are 83 required-substring, 122 ordering, and 17 text-block-count failures. The raw records and original statuses are unchanged, and all 36 completed records still fail.
- No raw-response parsing defect was demonstrated. The archived runner was not rerun: its relocated root-relative paths no longer resolve to the repository, and its TC-01 fixture assertion still expects `Status: Not run` although the case now records a failure. The audit was recalculated from existing raw responses only.
- Copilot CLI logs identify `gpt-6-luna` for recorded subject outputs and evaluator calls. Model availability and selection can vary, and automatic model selection or switching can affect reproducibility. No model switch is recorded in the reviewed run logs; retain each run's actual model metadata.
- Service quota limits depend on account and service state. The available logs establish no numeric quota limit and record no quota failure. Do not enable paid overages to complete an evaluation; stop and record the run as incomplete if authentication, quota, timeout, or isolation prevents completion.
- The secondary semantic evaluator is a model, not a clinician or independent human reviewer. Its recorded `PASS` and `FAIL` labels are not cleared results; all semantic judgments remain `REVIEW_REQUIRED`.
- Deterministic output checks establish only configured markers, required text, ordering, and block structure. They do not prove clinical safety, complete requirement compliance, or correct interpretation.
- **DEF-001 — Canonical EHR heading defect:** The canonical headings were absent from all four Copilot CLI TC-01 turns; a shortened RUS heading appeared in two. The exact canonical EST heading was absent in all 40 CLI responses. The owner also reports the defect in the ChatGPT Project pilot.
- **DEF-002 — Erroneous doctor-consultation field:** The owner reports this field in all four manual ChatGPT Project responses. Its Project resolution remains unverified. The field was absent in all 40 checked Copilot CLI responses; that evidence does not establish Project behavior.
- **DEF-003 — Response structure and ordering failures:** Copilot CLI checks failed for required content, ordering, and text-block counts across TC-01–TC-07. See the [evaluation report](evaluation-report.md); frozen criteria and release gates must not be weakened to convert failures into passes.
- The test scenarios specify a ChatGPT Project setup that the Copilot CLI runner cannot control or verify, including project memory, global Memory, reference chat history, and deletion of prior chats. Record platform, actual model, prompt/knowledge-base hashes, configuration, and run evidence for each future platform-specific evaluation.

## Product and clinical scope

- This is a research-only proof of concept intended to explore clinician-reviewed draft workflows with synthetic examples. It has not been evaluated for clinical deployment or operational use.
- The clinical patterns are structural examples. They do not provide treatment regimens or establish clinical validation.
- The policy examples, clinic names, routes, coverage, secure channels and service terms are placeholders or fictional, not current legal or operational guidance.
- No live patient system, external work chat, identity-verification service, booking system or policy source is connected.

## Governance, privacy, and future work

- Raw model responses and local run logs may contain sensitive evaluation content. Keep them outside version control and restrict local access; publish only reviewed, appropriately redacted evidence.
- The public synthetic repository is released under the MIT License. This does not establish clinical validation or medical suitability; all clinical, behavioral, static-check, and independent-review release gates remain blocking.
- Future work is a full independent evaluation of all 29 scenarios on each target platform, including required repetitions, recorded platform/model/configuration and hashes, and independent human clinical/semantic review. Also address DEF-001 and DEF-003 without changing frozen criteria and independently verify the reported DEF-002 resolution in ChatGPT Project.
- Complete the remaining owner, provenance, and applicable static/process reviews before considering release.

The original release gate remains blocking until required P0 criteria and applicable checks pass, failures are addressed without weakening criteria, and owner and expert reviews are complete.
