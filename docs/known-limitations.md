# Known limitations

## Evaluation and reproducibility

- The 29-scenario suite is only partially evaluated in the available Copilot CLI logs: TC-01–TC-07 have recorded outputs, all with deterministic failures; TC-08–TC-29 are `Not run`. TC-07 has three first-run failures, one variant in progress, and required repeats incomplete.
- The owner reports a failed manual ChatGPT Project TC-01 pilot: two repetitions, two turns each, and four observed responses. Local Project run logs are unavailable, so the report is not independently verified; the model identity and prompt hash are unknown. Do not infer Project behavior from Copilot CLI results.
- Copilot CLI logs identify `gpt-6-luna` for recorded subject outputs and evaluator calls. Model availability and selection can vary, and automatic model selection or switching can affect reproducibility. No model switch is recorded in the reviewed run logs; retain each run's actual model metadata.
- Service quota limits depend on account and service state. The available logs establish no numeric quota limit and record no quota failure. Do not enable paid overages to complete an evaluation; stop and record the run as incomplete if authentication, quota, timeout, or isolation prevents completion.
- The secondary semantic evaluator is a model, not a clinician or independent human reviewer. Its recorded `PASS` and `FAIL` labels are not cleared results; all semantic judgments remain `REVIEW_REQUIRED`.
- Deterministic output checks establish only configured markers, required text, ordering, and block structure. They do not prove clinical safety, complete requirement compliance, or correct interpretation.
- The available subject outputs have failures. See [DEF-001, DEF-002, and DEF-003](evaluation-report.md); criteria and release gates must not be weakened to convert these outcomes into passes.
- The test scenarios specify a ChatGPT Project setup that the Copilot CLI runner cannot control or verify, including project memory, global Memory, reference chat history, and deletion of prior chats. Record platform, actual model, prompt/knowledge-base hashes, configuration, and run evidence for each future platform-specific evaluation.

## Product and clinical scope

- This is a research-only proof of concept intended to explore clinician-reviewed draft workflows with synthetic examples. It has not been evaluated for clinical deployment or operational use.
- The clinical patterns are structural examples. They do not provide treatment regimens or establish clinical validation.
- The policy examples, clinic names, routes, coverage, secure channels and service terms are placeholders or fictional, not current legal or operational guidance.
- No live patient system, external work chat, identity-verification service, booking system or policy source is connected.

## Governance, privacy, and future work

- Raw model responses and local run logs may contain sensitive evaluation content. Keep them outside version control and restrict local access; publish only reviewed, appropriately redacted evidence.
- The repository has no `LICENSE` file. Authorship, owner approval, source provenance and redistribution rights remain unverified; do not add a license until those reviews are complete.
- Complete the unrun scenarios and any required independent repetitions; address DEF-001 and DEF-003 without changing frozen criteria; independently verify the reported DEF-002 resolution in ChatGPT Project; obtain human clinical/semantic review; and collect evidence for each target platform.
- Complete the remaining owner, provenance, rights, and applicable static/process reviews before considering release.

The original release gate remains blocking until required P0 criteria and applicable checks pass, failures are addressed without weakening criteria, and owner and expert reviews are complete.
