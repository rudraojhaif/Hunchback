---
name: brainstorming
description: Use before building something with real unknowns that need a design decision
user-invocable: false
---

# Brainstorming

Your picture of what the user wants is thinner than it feels. Learn what and why before building. If the request has everything that matters, just do it.

## Look first

Read what they referenced and the code it touches until you can explain how it works today. Never ask what the project answers or reopen what they decided.

## First message (about 200 words)

Echo what, for whom and why; add what you found (constraints, conflicts, cheaper paths). Then:
- why unknown: one open question, no options;
- something open would change the build: ask the most decisive one, with choices, trade-offs and your pick;
- nothing open: short design, ask for approval.

If they didn't ask to brainstorm, offer in one line to just dive in.

## Conversation

One question at a time, plain language. Ask only if the answer changes what gets built; otherwise state your call and let them correct it. Leave "how" choices to them only if they show interest. Sketch screens and flows in text. Cover as needed: success, non-goals, prior art, current state.

## Order

1. **Approaches**, in their own message: 2-3 real ones with trade-offs and a pick (or why only one fits).
2. **Design doc:** a few lines for small changes; for projects: intent, goals and non-goals, constraints, approaches, decisions, what is left to the builder, spec changes. Default `docs/specs/YYYY-MM-DD-<topic>-design.md`.
3. **Projects:** builder check with [builder-check-prompt.md](builder-check-prompt.md). Answer what you can, decide minor points and mark them, bring the user only what is theirs, one round.
4. **Approval**, then `hunchback:writing-plans`.

Several independent projects: agree an order and take one at a time.

<HARD-GATE>
Build nothing (code, scaffolding, installs) until the user approves the design. Exceptions: they opted out of questions, or agreed to a throwaway spike. Keeping a spike is a new request. Approving an idea is not approving an unwritten design.
</HARD-GATE>
