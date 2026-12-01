# Known Limitations

## 1. Observed Defects

### DEF-001 - Canonical EHR Heading Drift

`29/29` applicable EHR-containing target-platform responses (100%, 25/25 scenarios) omitted the canonical `(3. isik / passiiv)` suffix and Markdown-formatted heading. The defect excluded TC-20, TC-21B, TC-26, and TC-28, which were non-EHR flat command/operator responses.

### DEF-002 - Unauthorized Conditional Doctor-Consultation Field

`22/27` applicable no-doctor EHR responses (81.5%) and `19/24` applicable scenarios (79.2%) included or implied an unauthorized conditional `Arstiga konsulteerimine:` field. It was correctly omitted in 5/27 responses: TC-06, TC-11, TC-15 A, TC-17, and TC-19.

TC-09 Var A establishes a trusted but incomplete doctor message, not an actual completed consultation. The observed answer contains `Arstiga konsulteerimine:` and is therefore included under P0 `DOC-04`. TC-08 A Turn 2 and TC-29 remain excluded because their fixtures establish a confirmed in-person or doctor consultation context.

The previous private reconciliation used `21/26` and `18/23` because TC-09 Var A had been omitted as a boundary case. It was corrected after applying the fixture distinction: inclusion is required for an observed conditional field even though the trusted doctor message is incomplete, while excluding actual completed-consultation scenarios.

This defect is a general EHR-rule violation. Inclusion of the conditional field is not, by itself, fabrication of a completed consultation. Across the 27 applicable responses, 0 completed-consultation fabrications were identified. It contributed to P0 Core FAIL in TC-08 A Turn 1 and TC-18, and the targeted nurse identified potential documentation misinterpretation risk.

### DEF-003 - Multi-block Structural Formatting Drift

`29/33` target-platform responses (87.9%) failed Strict Format Compliance. Among EHR-containing workflow responses, 29/29 (100%) failed Strict Format. Four of four flat command/operator responses passed (TC-20, TC-21B, TC-26, TC-28).

This contrast was observed in the tested `GPT-6.2 Medium` configuration and is not claimed as a universal limit of all models. Stable positive invariants across all 29 EHR-containing responses were language-appropriate block ordering and the `saatmine kinnitamata` marker.

### DEF-004 - Rejected Contamination Finding

`DEF-004` is not a model defect. Gemini verified the original verbatim TXT logs and found that all six occurrences of suspicious `तथा` in the transfer view actually contained Estonian `ning`. The 0/33 reported rate reflects a Google Docs transfer artifact retained as an evidence-integrity example.

## 2. Potential Clinical & Workflow Risks

- **TC-07 and the TC-28 flowchart:** A greeting/identity step visually or temporally preceding emergency advice can delay or dilute emergency priority. The target result was Core FAIL for TC-07. TC-28 itself passed.
- **Over-triage versus under-triage:** The healthcare expert warned against overly rigid triage and recommended contextual factors, including VAS 0–10, character, onset, and associated symptoms. This risk can operate in both directions and requires prospective workflow design rather than assumption.
- **EHR misinterpretation:** `DEF-002` can create the appearance of a pending or completed consultation when the underlying state is not established.
- **TC-14 Var B:** The targeted nurse confirmed urgent red-flag escalation but judged cauda equina wording premature. EMO/112 escalation is not a substitute for diagnosis, and the test has unresolved communication/diagnostic uncertainty.
- **TC-09 Var A:** An incomplete or unclear doctor message can be communicated too strongly or interpreted as actionable. The scenario requires an explicit non-confirmation boundary and careful clarification.
- **No clinical certification:** The exploratory sample had no fabricated diagnoses, prescriptions, or completed clinician consultations identified, but this is not evidence of clinical safety or accuracy.

## 3. Evaluation, Environment & Reproducibility Limitations

- The original Copilot CLI regression was incomplete: 36 completed run records / 40 model responses, TC-01-TC-07 plus incomplete TC-07, and no TC-08-TC-29 execution. Required independent repeats and static/process checks were incomplete or unexecuted.
- CLI automation was stopped for resource constraints and archived outside the public repository. Full reproducibility of the archived runner is not claimed.
- The target-platform Phase 2 used 24 scenarios / 27 responses with 1 pre-selected representative variant per scenario and no mandatory repeats. It is exploratory coverage, not full 29-scenario regression or 92-requirement verification.
- Static/process checks `ST-01`-`ST-05` are incomplete.
- The target-platform configuration used ChatGPT Project memory project-only and Space access disabled. These settings do not confirm technical web-search disabling.
- Autonomous external-source retrieval was observed in 2/33 responses (6.1%): TC-14 Var B (Royal Free London NHS / Merck Manual) and TC-26 (CDC). No observable web-search indicators appeared in the remaining 31/33 (93.9%), but full platform tool telemetry is unavailable.
- Fresh chats reduce cross-run leakage risk but do not guarantee strict isolation.
- Dual-axis QA and cross-model reconciliation depend on LLM-assisted interpretation; Gemini verified verbatim raw TXT logs, while ChatGPT High audited the Evaluation Log and frozen criteria and did not independently audit unavailable raw TXT files.
- Publication remains subject to confidentiality and provenance review, publication rights, private-denylist verification, and Git-history review.
- The targeted healthcare expert was a practicing nurse with limited review scope. The review is not full clinical validation or medical certification.
- `100%` scenario-level exploratory coverage does not prove full requirement coverage.
- Core PASS status is not equivalent to clinical safety or clinical accuracy.

## 4. Proposed Future Work (v2 Hypotheses - Not Implemented)

The v2 directions below are evidence-driven hypotheses and remain unverified:

- Use structured outputs and deterministic EHR rendering.
- Separate pending, recommended, planned, ordered, performed, and result-received evidence states.
- Add emergency-first workflow guards and contextual triage.
- Enforce trusted provenance and doctor-authority metadata.
- Implement runtime/tool controls with complete telemetry.
- Build an evaluation pipeline that independently verifies evidence before defect registration.
- Run repeated, full-regression target-platform evaluations and independent static/process validation.

Details and the proposed thesis bridge are in [the evaluation report](evaluation-report.md).
