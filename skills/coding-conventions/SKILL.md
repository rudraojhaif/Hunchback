---
name: coding-conventions
description: Use when writing or reviewing code in any language
user-invocable: false
---

# Coding Conventions

Project docs override these. Load as needed: [python](references/python.md), [cpp](references/cpp.md), [agent-drivable-ui](references/agent-drivable-ui.md).

**Least code**
- Fewest clear lines; reuse helpers; table-drive repetition.
- No layer, interface or factory without a second case today.
- No pass-through chains or near-identical variants: one path, parameterised.
- No avoidable O(n^2); paginate large results.
- Delete what your change orphans, with its tests. Move any guarantee it carried down first.

**Structure**
- Layers depend only downward; pure layers test without I/O; heavy dependencies stay private; enforce with the build.
- Expected failures use the project's typed errors, converted at boundaries. One response envelope.
- No queries in loops; fetch only what is needed; explicit CRUD over upsert; migrations via the tool.
- No global mutable state. Imports at module scope unless breaking a cycle.

**Names and comments**
- Use the domain vocabulary; no `utils`, `helpers`, `common`, `manager`.
- Don't store what you can derive.
- Comments say why, not what. Public APIs document parameters (with units), returns and failures.
- Each file opens with what it owns.

**Safety and commits**
- No credentials in the repo. Copy nothing from incompatibly licensed code.
- Never spend a tolerance or budget that isn't yours; report it.
- Obey formatter, linter and hooks; never bypass.
- Follow the project's commit format and attribution rules. One coherent commit per task group.
- Edit with file tools, not shell redirection. Test first.
