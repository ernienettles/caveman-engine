# Caveman Engine workflow

| Owner | Responsibility |
|---|---|
| Orchestrator | Keep a short active handoff with each owner's next task, accepted revision and blocker. Link to historical records and test pickup from a clean session. |
| Engineering | Give workers bounded jobs with measurable acceptance criteria. Preserve completed test logs. Resume at unfinished steps and treat missing completion markers or timeouts as incomplete. |
| Review lead | Keep critique examples and revision-specific verdicts. Evaluate reviewers on unseen failures, near-misses and clean controls. Require locations and observed defects. Reject blanket lists of failure labels. |
| Art and scene leads | Take one representative asset and one playable scene through import, review and runtime checks before scaling production. Inspect the strongest and weakest views at play scale. |

For every verdict record the claim, exact revision, evidence, reviewer and retest. Label temporary self-approval as pending independent review. Final acceptance requires independent evidence. Record study and runtime claims separately.

Use the configured DeepSeek V4.1 Flash worker for routine implementation. In Codex start with GPT-6 Luna for deterministic tasks and GPT-6.1 Terra for visual review or ambiguous integration. Escalate after a concrete acceptance test fails. Track retries and usage per accepted change.
