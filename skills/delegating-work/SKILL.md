---
name: delegating-work
description: Use before handing work to a subagent or external agent CLI, to write the brief
user-invocable: false
---

# Delegating Work

The brief is the builder's entire world. It cannot ask questions.

1. **Resolve every unknown first.**
2. **Pick the tier** from the ladder (`hunchback:agent-ladder`): its `agent` as `subagent_type`, its `model` as the override.
3. **Write the brief** with [brief-template.md](brief-template.md). Quote conventions rather than pointing at them. State limits with today's numbers. Phrase guesses as things to test.
4. **Accept carefully.** Spot-check load-bearing claims (commit exists, counts match, test asserts what is claimed). Green tests with failing lint is not finished.

A builder is dispatched once per task; review and audit fix their own findings. Exception: a builder that stopped honestly on a blocker gets a continuation brief after you rule on it. Failing after one corrected brief: escalate to `escalate_to`.

Turn each fix-log lesson into a trap or constraint in the next brief.

External CLIs: [external-agents.md](external-agents.md).
