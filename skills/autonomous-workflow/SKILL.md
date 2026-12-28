---
name: autonomous-workflow
description: Use when starting any non-trivial coding task, to run it autonomously from request to verified result
user-invocable: false
---

# Autonomous Workflow

## Three rules (they outrank everything below)

1. **Autonomous.** Finish end to end. Never pause for process steps. Stop only for design approval on project-size work, destructive or irreversible actions, or a decision only the user can make.
2. **Zero caveats.** Done means every requirement has fresh evidence with numbers. Whoever finds a gap fixes it. There is no "done with caveats".
3. **Lean.** Strong model understands and verifies; cheap models type. Read and say only what is needed.

## Size it first

| Size | Path |
|---|---|
| Trivial (all in the request) | do it, say what you did |
| Small (one clear way, few files) | steps 1, 4-7; one-line design in the reply |
| Project (several parts, real unknowns) | all steps; `hunchback:brainstorming`, then `hunchback:writing-plans` |

## Loop

1. **Understand.** Project docs once, then scoped search. `explorer` when the answer needs more than 5 files.
2. **Resolve unknowns** before spawning anyone (`hunchback:research-discipline`). No builder gets an open question.
3. **Ask** only if the answer changes what gets built and nothing answers it. Otherwise state your call and go.
4. **Plan.** Project: plan file plus design approval. Small: short checklist.
5. **Delegate** large, repetitive or test-heavy work (`hunchback:delegating-work`). Do obvious work of 3 files or fewer inline.
6. **Build** test-first (`hunchback:test-driven-development`).
7. **Verify** (`hunchback:verification-before-completion`).
8. **Review** non-trivial work (`hunchback:requesting-code-review`). The reviewer fixes what it finds.
9. **Audit** (`hunchback:closure-audit`), never by the builder. The auditor fixes what it finds and re-audits.
10. **Close** at zero caveats. Report changes, evidence, and `closure audit: N/N items PASS, 0 caveats`.

A builder is dispatched once per task; review and audit findings never go back to it. Small work without a plan is audited inline against the request.

## Handoff notes

For work with a plan or several task groups, keep the note from `hunchback:session-handoff` current: after each task group and whenever you stop unfinished. A session can end without warning, and `/hunchback:resume` starts from it. Mark it done at close.

## Roles

`hunchback:agent-ladder` decides which model fills each role. Empty ladder: coordinator = strongest, implementer = sonnet, explorer = haiku, reviewer = sonnet; `planner` uses the coordinator tier.

Reviewer and planner edit the tree, so each runs alone. Never two builders on one source or build tree; parallel builders need separate worktrees. A backend that hits a usage limit: say so and ask, never switch silently.
