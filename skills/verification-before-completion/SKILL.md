---
name: verification-before-completion
description: Use before claiming work is done or passing, committing, ticking an item, or accepting a subagent's report
user-invocable: false
---

# Verification Before Completion

**A tick means done with no caveat.** Anything less stays open, with the gap written out, then fixed.

## Gate

1. Run, or confirm a still-valid run of, the command that proves the claim on **this** tree.
2. Read it: passed of total, exit code, failures by name.
3. Claim with the numbers ("3,238 of 3,238"), never "all green" or "should work".

## Ways a tick goes bad

- Evidence covers less than the item's title says.
- It cites a test that does not exist. Resolve every name.
- Code changed after the run (including a format or "one last fix"). Re-run. An unchanged tree needs no re-run.
- A green file is reported as a green suite. Run the project's test command and name every failure, including ones you did not cause.

Order: edit, format, lint, build, full run, commit. Never bypass hooks.

Not a caveat: a deliberate decision that carries its measurement. Re-scoping is not closing: build it, or measure it and leave it open.

Before declaring a plan or feature done, run `hunchback:closure-audit`.
