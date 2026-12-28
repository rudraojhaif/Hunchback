# Brief Template

Fill every section; write "none" rather than delete.

```
## Goal
<one sentence>. Done when: <command and expected result>.
## Already resolved (do not re-derive)
- <fact> at <path:line>
- Baseline: <sha>. Absolute paths: <list>.
## Conventions (quoted, applicable only)
## Traps
## Hard constraints
- <limit>: current <value> vs bound <value>. Report, never widen.
## Order of work (stop at the first item that will not close cleanly)
1. <failing test and why it must fail>
2. <minimal change>
## Out of scope (and why)
## Tool rules
Edit with native file tools; shell only to run. Long commands in the background with a timeout.
## Push back
If a premise looks wrong, show it with a reproduction, not an explanation.
## Return (at most 150 words plus this)
- build: config / clean? / warnings
- tests: filter / passed of total / time / failures by name / re-run alone?
- gates: formatted? lint?
- last thing touched, and whether after the final test run
- dirty or half-done: named, or "nothing"
```
