# hunchback

hunchback is a Claude Code plugin that plans, builds, tests and reviews a task on its own, and calls it done only with evidence. In one of my projects it cut my Claude usage dramatically. I use Claude Opus to plan and check, external CLIs (`agy`, `opencode`, `kilo`, `codex`, `copilot`) to build, and Claude Haiku to explore and review.

```mermaid
sequenceDiagram
    participant U as You
    participant C as Coordinator
    participant B as Builder
    participant R as Reviewer
    U->>C: task
    C->>B: complete brief
    B-->>C: sign-off (build, tests, gates)
    C->>R: commit range and requirements
    R-->>C: what it fixed, what needs a decision
    C-->>U: result and evidence
```

| Call | What it does |
|---|---|
| `/plugin marketplace add rudraojhaif/Hunchback` | Adds this repository |
| `/plugin install hunchback@hunchback` | Installs the plugin |
| `/hunchback:plan <task>` | Plans, builds, tests, reviews and fixes |
| `/hunchback:resume` | Continues where the last session stopped |

Restart Claude Code after installing (Node.js is required). External tools see your code and have their own limits. [MIT](LICENSE) licensed, with parts adapted from superpowers ([notices](THIRD_PARTY_NOTICES.md)).
