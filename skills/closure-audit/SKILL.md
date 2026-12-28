---
name: closure-audit
description: Use as the final gate, after review fixes and a green build, before calling a plan or feature done
user-invocable: false
---

# Closure Audit

Run by `hunchback:planner` or the main chat, never the builder. **Done = every item PASS with fresh evidence and zero caveats. The auditor fixes what it finds.**

1. **Sources:** request, spec or design, plan. List every plan item and every requirement line. A requirement with no item is a finding.
2. **Each item:** collect your own evidence on the current tree (file:line, test name, passed/total). Ticks, sign-offs and summaries prove nothing.
3. **Sweep** the diff and docs, then read the hits: `TODO|FIXME|XXX|HACK`, "follow-up", "later", "skipped", "partial", "assumed", "for now"; disabled tests, loosened tolerances, deleted assertions; unanswered review findings; deviations; stale docs; orphaned code; claims without numbers.
4. **Fix** each failure test-first. Never widen a tolerance or skip a test. Append to the plan's `## Fix log`: root cause and which step let it slip, evidence, change.
5. **Re-run** what the fix invalidated, then audit again from step 1 until one pass is clean.

Leave open only a user decision (spec conflict, product choice, destructive action) or an outside blocker, each with its measurement and options; never tick it. The same item failing three audits: stop, the approach is wrong.

Close by marking items DONE with evidence and reporting:

```
closure audit: N/N items PASS, 0 caveats
fixed in audit: <none | 1-3 lines>
```
