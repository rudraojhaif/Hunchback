# C++ Conventions

Load when working on C++ (modern, C++20-style).

## Ownership and constness

- RAII everywhere. No raw `new`/`delete`, no manual lifetimes, no owning raw pointers.
- `std::unique_ptr` for ownership; references or `std::span` for borrowing. `shared_ptr` only where ownership is genuinely shared, with a comment why.
- `const` by default (methods, parameters, locals); `constexpr` where free.
- Prefer free functions over a one-method stateless class.
- Do not bind a temporary's sub-object in a range-for or keep a pointer into a temporary: `for (x : f(g()).values())` and `T* p = f(x).find(n);` read freed memory. Bind the temporary to a local. A crash only under parallel test runs is this before it is a flake.

## Errors

- Return a result type (`Result<T>`-style) at every public layer API. Catch third-party exceptions at the boundary and convert; they never escape into upper layers. Exceptions are for unrecoverable programmer error.

## Naming and headers

- `PascalCase` types, `camelCase` functions/variables, `SCREAMING_SNAKE` for macros only; private members `m_name`; no Hungarian notation.
- Public headers minimal: forward-declare rather than include; implementation details in the `.cpp` or an internal `Detail/` header no other layer includes. One reason to change per file.

## Documentation

- Every public type, function, member in a header: `///` doc comment (purpose, parameters with unit/frame, return, failure mode).
- File-opening comment: what it owns and why it is its own file.
- Non-trivial `.cpp` functions: comment the formula + source, sign convention, invariant, or ordering constraint. Never restate the next line.

## Build and test hygiene

- One build target per layer with explicit link dependencies; heavy dependencies linked `PRIVATE`; CI grep of public headers for forbidden namespaces.
- Run tests through the test runner (ctest or equivalent), not the binary directly: runtime libraries come from the runner's environment.
- Use one configuration consistently (e.g. Release) if some dependencies cannot link in another.
- Every test case name unique suite-wide (duplicates are silently dropped by some runners). Fixtures use their own temp folder names; a case that passes alone and fails in parallel usually shares a fixed path.
- Serial-tag tests that cannot run concurrently; hidden/tagged cases may not be registered by the runner, so run them by tag against the executable.
- Widget/GL tests need a real context and cost more than one parallel slot.
- Format (clang-format) and static analysis (clang-tidy) run before the long test run and in the commit hook. Use the analyzer version the project pins; a different one may silently check little. To clear a debt with `--fix`, restrict it to changed lines (line filter built from the staged hunks) or you rewrite pre-existing findings and bury the change.
- Kill the running application before a build that replaces its install tree.
- Reading memory-hungry tools: lint spawns one process per CPU; run it alone, not beside a build.
