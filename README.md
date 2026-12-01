# Telemed Workflow Copilot

A research and portfolio proof of concept intended solely to explore clinician-reviewed telemedicine draft workflows using synthetic examples. It has not been evaluated for clinical or operational use; it does not connect to a clinic or work chat. Do not use it with real patient information.

## What is in this repository

- [System prompt](prompts/system-prompt.md) — workflow, safety, identity, language, and documentation rules.
- [Synthetic knowledge base](knowledge-base/) — canned examples, structural clinical guidance, and fictional policy examples.
- [Regression scenarios](tests/regression-cases.md) — 29 frozen scenarios and the original ChatGPT Project protocol.
- [Requirements traceability](docs/requirements-traceability.md) — 92 mapped requirements and release gates.
- [Evaluation report](docs/evaluation-report.md) — owner-reported ChatGPT Project pilot and private Copilot CLI results, separated by evidence status.
- [Known limitations](docs/known-limitations.md) — defects, evaluation constraints, and remaining work.
- [Structural validator](scripts/validate.mjs) — repository checks; does not evaluate model behavior.

Experimental evaluation automation, fixtures, and instructions are archived outside this checkout. Raw evaluation records remain private and are not included in the repository.

## Scope and safety

All examples are synthetic. The prompt produces drafts for professional review; it does not diagnose, prescribe, send messages, access patient records, or verify clinic policy. Do not add credentials, private source material, real patient data, or raw evaluation logs to this repository.

ChatGPT Project and Copilot CLI results are separate. The owner reports a failed manual ChatGPT Project TC-01 pilot; its local run logs are unavailable, so the report is not independently verified. Private Copilot CLI logs contain separate partial results. See the [evaluation report](docs/evaluation-report.md) and [known limitations](docs/known-limitations.md).

## Validation

From the repository root, set `PRIVATE_DENYLIST_PATH` to the private denylist path outside the checkout, then run:

```powershell
$env:PRIVATE_DENYLIST_PATH = '<PRIVATE_DENYLIST_PATH>'
node scripts/validate.mjs --denylist $env:PRIVATE_DENYLIST_PATH
```

The structural-only mode skips the private denylist and is not a substitute for the full check:

```powershell
node scripts/validate.mjs --allow-no-denylist
```

## Release status

This project is not release-ready. Owner-reported ChatGPT Project TC-01 results failed, and available Copilot CLI records show deterministic failures in each of the seven scenarios with recorded outputs. Other scenarios and required reviews remain incomplete or unrun. The original P0 and applicable static-check release gates remain in force. No `LICENSE` file is included because redistribution rights and owner approval are unconfirmed.
