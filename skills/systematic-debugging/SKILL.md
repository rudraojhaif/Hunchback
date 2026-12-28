---
name: systematic-debugging
description: Use on any bug, test failure, flaky or slow run, before proposing a fix
user-invocable: false
---

# Systematic Debugging

**No fix without a reproduced root cause.**

1. Reproduce with the smallest command; capture the exact failure.
2. Read the trace, assertion and recent diff before guessing.
3. One testable hypothesis, one change at a time. Note tried / result / next.
4. Probe the real tool rather than reading about it.
5. Write the failing test, fix the cause, verify neighbors.

After 3 failed fixes, stop and question the premise.

- Re-run alone first. Fails only in parallel: shared path or port, or a lifetime bug. Measure before calling it flaky.
- A timeout near the normal runtime is a broken test.
- "Slower" and "failing" are often one fact: measure the parent commit.
- Near-zero CPU in a leaf process means blocked (dialog, prompt, lock).
- Never turn red green with a wider tolerance, retry or sleep.
