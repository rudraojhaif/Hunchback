---
name: writing-plans
description: Use with an approved spec or clear multi-step requirements, before coding or delegating
user-invocable: false
---

# Writing Plans

A plan is a file a builder can execute cold. Default `docs/plans/YYYY-MM-DD-<topic>.md`.

```
# <topic> plan
Goal:   Design: <path>   Baseline: <commit>
## Constraints (today's numbers)
## Out of scope
## Requirements (R1..Rn, every request and spec line, mapped to tasks)
## Tasks
- [ ] T1 <title> | status: TODO | covers: R1
  - Acceptance: <checkable by command or file:line>
  - Files:
  - Test first: <name, assertion, why it fails now>
  - Change:
  - Run: <command> -> <expected>
  - Evidence: <filled when DONE>
## Fix log
- F-1 <date> T1 (reviewer|planner): cause | evidence | change | next brief carries
```

- Status is `TODO` or `DONE`; DONE needs evidence and no caveat.
- Tasks are 2-15 minutes, ordered by dependency; mark which must run in series.
- No "TBD" or "similar to T2". Exact paths, symbols and commands, resolved beforehand.
- Only what the design needs, including deletion of what it orphans.
- Before handover: requirements and tasks map both ways; names consistent; nothing lives only in your head.

Execute with `hunchback:autonomous-workflow`.
