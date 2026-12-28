---
name: session-handoff
description: Use during multi-step work to keep a resume note, and before pausing, /clear, /compact or handing over
user-invocable: false
---

# Session Handoff

Keep one file per task, at most 300 words, at `docs/handoff/<topic>.md`, so `/hunchback:resume` finds it. Update it in place. Assume the reader has no history. Don't commit it unless the project does.

```
# Handoff: <topic>
Goal / done when:
State: done | in progress | not started    Tip commit:
Tree: clean/dirty, last run's figures, anything touched since
Decisions and reasons:
Key locations (path:line):
Ruled out and traps:
Next steps and stop conditions:
Questions for the user:
Commands (build, test, gates):
```

Then `/compact` with a focus hint, or `/clear` and start from the path. The plan file stays the status of record.
