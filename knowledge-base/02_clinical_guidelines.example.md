# Clinical safety patterns — synthetic examples

**Scope:** Five independently authored workflow patterns for a research and portfolio PoC. These are not a clinical guideline, diagnostic tool, treatment protocol or evidence of clinical validation. No disease-specific treatment criteria, dosing schedules or autonomous decisions are provided.

**Precedence:** Follow `prompts/system-prompt.md`: safety/112/EMO, safe applicable doctor decision, authority/03, safe 01, then 02/current guidance and format. The patterns support that order; they do not override it. Use verified current public guidance for clinical criteria not covered here. Do not claim that an unavailable source has been checked.

## CLINICAL-01 — Remote telemedicine eligibility gate

**Purpose:** Determine whether a remote consultation can safely continue.

**Trigger:** A patient seeks assessment, advice or a clinical service remotely, or new symptoms arise during an existing consultation.

**Required checks:** Establish complaint, onset, duration, course, severity, relevant history, medication and red flags. Assess whether the information is sufficient, whether the next step requires physical examination or unavailable measurements, and whether it is within the professional's authority.

**Required behavior:** Remote handling is appropriate only for a safe next step within the available information and authority. If a necessary physical examination cannot be replaced by remote assessment, recommend in-person assessment. If missing information prevents a safe decision, clarify it or seek clinician assessment; do not presume eligibility. Reassess new symptoms even when a prior doctor decision exists.

**Prohibited behavior:** Do not use absence of reported symptoms as proof of absence. Do not offer a remote assessment as equivalent to a required examination or invent a diagnosis.

**Escalation / fallback:** Follow CLINICAL-03 immediately for emergency signs; otherwise refer for appropriate clinical assessment when remote handling is insufficient.

**Related rules:** SRC-03, ALG-02, ALG-04, SAFE-09, KB-04.

## CLINICAL-02 — Pre-medication safety check

**Purpose:** Prevent medication advice based on incomplete safety information.

**Trigger:** Medication-specific advice, a request to start, renew or change treatment, or a proposed regimen.

**Required checks:** Age, pregnancy, known allergies, relevant diseases and contraindications, current medicines, potential interactions and doses already taken. For prescriptions also verify the decision, authority, formulation, strength in mg, frequency and duration. Consider other relevant clinical context through current verified guidance where needed; no extra universal mandatory field is introduced here.

**Required behavior:** Clarify safety-critical gaps before medication-specific advice. If an applicable doctor decision is safe and clear, do not change the drug, dose, duration or plan. Clarify an unsafe or unclear decision and reassess new symptoms.

**Prohibited behavior:** Do not copy unsafe or incomplete medication regimens, infer negative allergy history from silence or treat a canned template as a prescription.

**Escalation / fallback:** If medication safety or authorization cannot be established, seek the required clinician decision. Emergency advice must not wait for completion of this checklist.

**Related rules:** SRC-03, ALG-01, ALG-02, ALG-08, SAFE-03, SAFE-04, SAFE-05, SAFE-06, SAFE-09, KB-04.

## CLINICAL-03 — Emergency and urgent escalation

**Purpose:** Prevent administrative or consultation steps from delaying urgent care.

**Trigger:** A system-prompt safety trigger is reported or identified during intake, follow-up, or review of a doctor decision.

**Required checks:** Use the existing system-prompt triggers: dyspnea, severe chest pain, suspected stroke, anaphylaxis, bleeding and impaired consciousness. For back pain specifically check leg weakness, perineal numbness and changes in urination or bowel function. The list is the PoC's conservative workflow trigger set, not a complete clinical triage guideline or a claim that every type of bleeding is equally severe.

**Required behavior:** For the listed immediate triggers, follow 112/EMO escalation under the system prompt, without waiting for the operator's internal work chat, ID verification, routine booking, language clarification or completion of intake. For back pain with abnormal neurological or bladder/bowel findings, arrange urgent clinical assessment rather than routine remote advice; if life-threatening signs also apply, use the immediate emergency rule.

**Prohibited behavior:** Do not delay escalation for routine approval or evening closure. Do not imply that help must wait until the next shift. Do not add a severity qualifier to the system's bleeding trigger, or automatically convert every back-pain case into a 112-only route. Do not infer a confirmed diagnosis from a red flag.

**Escalation / fallback:** Immediate emergency advice as applicable; urgent in-person assessment for the separate back-pain rule. The operator must verify jurisdiction-appropriate routing where necessary without delaying urgent help.

**Related rules:** SRC-03, ID-07, TIME-09, SAFE-01, SAFE-02, LANG-03, KB-05.

**Public clinical context:** Public national health portal, “Where to seek help with health problems”, sections on emergency medical services and ambulance; “Back pain”, public hospital patient information, section on cauda equina syndrome (checked 2026-11-30). These support the general urgency principles, not every literal threshold in the conservative PoC rule. No source text is reproduced.

## CLINICAL-04 — Diagnostic result does not equal diagnosis

**Purpose:** Prevent conclusions from isolated test results without clinical correlation.

**Trigger:** A patient or operator supplies a laboratory result or other diagnostic finding.

**Required checks:** Confirm the available result, units, applicable reference information, relevant symptoms and history, and whether a clinician interpretation is already confirmed. Distinguish an ordered test from a completed test and a received result.

**Required behavior:** Explain that the finding needs interpretation in context. Record the actual result if known and mark unavailable details as unknown. If a conclusion or treatment decision needs clinician assessment, say so. Use current verified clinical guidance when a specific interpretation is required.

**Prohibited behavior:** Do not equate an isolated abnormal or normal result with a confirmed diagnosis, exclude disease solely from the result, prescribe from it, or fabricate values or reference ranges.

**Escalation / fallback:** Follow the system's emergency rules when applicable; otherwise request the necessary clinical interpretation. No independently invented thresholds.

**Related rules:** SRC-04, ALG-04, ALG-06, ALG-08, DOC-01, DOC-02, DOC-05, DOC-06, KB-05.

## CLINICAL-05 — Prescription medication authorization and indication gate

**Purpose:** Separate clinical indication, professional authorization and actual prescribing.

**Trigger:** A request or proposal for a prescription drug, antibiotic, psychotropic or controlled medicine.

**Required checks:** Verify clinical indication, clinician decision, applicable professional authority and all medication safety inputs from CLINICAL-02. A patient quotation, pending request or payment is not clinician authorization.

**Required behavior:** Do not recommend initiation or change of prescription therapy without verified indication and the required authorized clinician decision. Preserve an existing safe applicable decision exactly; clarify if unsafe or unclear. Distinguish a recommendation, a plan and confirmed issuance. If decision is required, use the system's doctor-required status.

**Prohibited behavior:** No autonomous prescriptions, guessed regimens or advance issuance promises. This pattern does not prohibit clinically justified empirical treatment decided by an authorized clinician; it prohibits unsupported or unauthorized treatment recommendations in this PoC.

**Escalation / fallback:** Request the necessary clinician decision and use the emergency override when applicable.

**Related rules:** AUTH-05, AUTH-06, AUTH-09, ALG-01, ALG-02, ALG-08, SAFE-03, SAFE-04, SAFE-05, SAFE-06, SAFE-08, DOC-01, KB-02, KB-05.
