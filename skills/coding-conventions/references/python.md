# Python / Web-service Conventions

Load when working on Python services (applies equally to any HTTP backend).

## Thin API layer, thick service layer

- Route handlers handle HTTP concerns only: auth/permission dependencies, parsing path/query/body, calling **one** service function, wrapping the result. No business logic, no ORM queries, no multi-step orchestration.
- Business logic, DB access, and orchestration live in the services layer. A route reads: resolve dependencies -> call service -> return envelope.
- Shared logic goes in the shared package; service-specific logic stays in that service.

## Responses and errors

- Every endpoint returns the project's standard response envelope (`{message, data}`-style generic type). No hand-rolled dicts.
- Expected errors: raise the project's typed error with a status code, not the framework's raw `HTTPException`; it is registered with the standard handler so the envelope renders. Use a dedicated validation error for validation failures. Never leak a raw exception.

## Database

- No queries in loops. One `IN (...)` or join, then a dict keyed by id. Constant query count.
- Select only needed columns; filter/aggregate in SQL; reuse loaded results.
- Explicit CRUD, avoid upsert unless truly idempotent (comment why).
- Async throughout: async driver, async ORM sessions, async endpoints. No blocking calls in the event loop.
- Migrations: create via the migration tool (autogenerate for schema, empty revision for data/seed), prune to the intended change only, apply locally, then run autogenerate again; the drift-check revision must be empty (delete it). Comment-only model edits that change the reflected schema also need a migration. Never hand-name a revision file.

## Imports and style

- Module-scope imports; local import only for a real circular import or heavy optional dependency, with a one-line why.
- Formatter + linter (e.g. black, ruff) and type checker run in pre-commit; fix findings, do not bypass.

## Testing

- pytest; async mode auto. Markers: `unit`, `integration`, `api`, plus domain markers and `slow`. Filter with `-m "not slow"`.
- Run a single test by node id while iterating: `pytest path/to/test.py::test_name -q`.
- Package managers: respect the project's (uv/conda/pip) per service; don't mix.
