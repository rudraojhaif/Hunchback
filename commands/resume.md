---
description: Carry on from the handoff the previous session left
argument-hint: [topic or handoff path]
disable-model-invocation: true
---

Resume: $ARGUMENTS

1. Read the named handoff, else the newest unfinished one in `docs/handoff/`. No note: use a plan in `docs/plans/` with TODO items. Neither: say so and ask what to resume. Several unrelated candidates: ask which.
2. The note may be stale. Check it against `git status`, recent commits and the plan before trusting it.
3. State in two lines where things stand and the next step, then continue with `hunchback:autonomous-workflow` through to the closure audit.
