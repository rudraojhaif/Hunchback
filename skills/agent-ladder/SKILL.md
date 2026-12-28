---
name: agent-ladder
description: Use before first delegating in a project, or when the model setup changes or a tier keeps failing
user-invocable: false
---

# Agent Ladder

Per-project record of which agent or model fills each role. It is the source of truth for every dispatch.

`ladder` = `node <plugin>/scripts/ladder.js` (path is in the session-start line).

```
ladder get [--short]     prints NEW (exit 3) if none
ladder set --preset balanced|solo|strong | --tier role=model ... | JSON on stdin  [--label L] [--notes N]
ladder list | remove | touch | presets
```

## Use it

- `ladder get --short` before non-trivial work. Found: use silently and never re-ask. `ladder touch` on first dispatch.
- **NEW:** ask once with `AskUserQuestion`, then save:

| Option | Ladder (coordinator, implementer, explorer, reviewer) |
|---|---|
| Balanced (Recommended) | opus, sonnet, haiku, sonnet |
| Solo + scout: cheapest | sonnet (builds inline), none, haiku, sonnet |
| All strong: highest cost | opus, opus, sonnet, opus |
| Custom | `role=model`; may be `external:<cli>` |

No question tool: use balanced for this session, save nothing.

## Dispatch

Role's `agent` as `subagent_type`, its `model` as override. `coordinator` is the main chat: mention a model mismatch, don't switch. `external:` agents: see `hunchback:delegating-work`. Missing role: the tier above does it. Use the cheapest tier whose `when` covers the work.

## Change

A tier failing after one corrected brief: redo at `escalate_to`. Same role escalating twice: ask once about promoting it. User states a new setup: `ladder set`, with `--notes`.
