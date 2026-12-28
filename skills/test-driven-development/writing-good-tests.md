# Writing Good Tests

Every test **names the break it catches** and **exercises the real thing**.

## Name the break

Before writing: what production change should fail this, and is it a bug or a decision?

- Derive expectations independently. `expect(build(x)).toBe(build(x))` is always true; `toBe('tag:"urgent"')` is not.
- No change detectors: not `expect(MAX_RETRIES).toBe(5)` but "a failing call is tried 5 times, never 6".
- Behavior, not text: run a script or config and assert its effects; never grep its source.
- Test your boundary contract, not the framework, getters or trivial forwarding.

## Use the real thing

- Never assert on a mock's existence.
- Mock only the slow or external operation; keep side effects the test depends on real.
- Doubles mirror the complete real structure and assert arguments, counts and order when those are the contract.
- Test-only helpers live in test code, not production classes.
- Mock setup bigger than the test: write an integration test.

## Mutation check

Before finishing, imagine a wrong constant, wrong branch, missing side effect, empty return, or missing validation (empty, null, unauthorized, malformed). Some test must fail for each.
