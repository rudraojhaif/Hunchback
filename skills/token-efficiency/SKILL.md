---
name: token-efficiency
description: Use before reading many files, running noisy commands, or when context is growing
user-invocable: false
---

# Token Efficiency

Everything in context is paid for again every turn.

- **Read:** Grep, then Read a range. Once per task; keep `path:line` notes. Stop when you can answer. Wide search: `explorer`, answer capped at 200 words with citations.
- **Run:** filter at the source (`tail`, `rg`, `-q`, `--stat`). Long runs in the background with a timeout. Test what the change touches; full suite once per task group. Batch independent calls.
- **Write:** result first. No narration, recaps or pasted logs; counts and failing names. Bullets over prose.
- **Delegate:** bulk work to cheap tiers with one complete brief; ask for conclusions, not dumps.
- **Context:** plans and findings live in files. `/clear` between unrelated tasks; `hunchback:session-handoff` before compacting.
