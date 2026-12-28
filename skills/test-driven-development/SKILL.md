---
name: test-driven-development
description: Use when implementing any feature, bugfix or behavior change, before writing the code
user-invocable: false
---

# Test-Driven Development

**No production code without a failing test first.** If you didn't watch it fail, you don't know what it tests. Code written first: delete it. Exceptions, stated in one line: throwaway spikes, generated code, pure config.

1. **Red:** one test, one behavior, named as a sentence, real code over mocks.
2. **Watch it fail** (run only it) for the right reason: missing behavior, not a typo. Passes? Fix the test.
3. **Green:** the simplest code that passes. No extras.
4. **Verify:** it passes, neighbors pass, output clean. Full suite once per group.
5. **Refactor** on green only.

Test through public APIs; pure logic with no I/O. Expected values are hand-derived literals, table-driven where possible, with sources for published figures. Test names are unique. Deleted code takes its tests; move guarantees down first. Bugs: reproduce with a test, then fix.

Writing tests or mocks: [writing-good-tests.md](writing-good-tests.md), including the mutation check.
