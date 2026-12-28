---
name: requesting-code-review
description: Use after a delegated task or major feature, or before merging non-trivial work, for a fresh-eyes review that also fixes
user-invocable: false
---

# Requesting Code Review

**The reviewer reviews, then fixes everything it finds.** Findings never become a builder brief. Skip for trivial changes.

1. **Range:** `git merge-base origin/main HEAD` (or `HEAD~1`) to HEAD, or "working tree vs HEAD".
2. **Dispatch** the ladder's reviewer tier (default `hunchback:reviewer`) with [code-reviewer.md](code-reviewer.md). Pass SHAs and requirements, not the diff, your history or your conclusion.
3. It edits the tree, so it runs alone, after the builder signs off. High-risk work: a different backend or the strongest tier.
4. **Verify its sign-off** like a builder's (`hunchback:verification-before-completion`).
5. **Rule on returns:** DISPUTED needs evidence; if you overrule it, send it back to the same reviewer. Decisions go to you or the user, then the reviewer implements them. "Declined to judge" items are yours to rule. An unfixed confirmed finding goes back to it.

Do not loop reviews for nitpicks. Review is not closure: `hunchback:closure-audit` comes next.
