# Agent-Drivable UI

Load when building or changing embedded/web UI that an automation agent (browser protocol, DOM scripting) should be able to discover and drive.

## Annotation attributes (rename the prefix per project)

| Attribute | Goes on | Value |
|---|---|---|
| `data-<app>-screen` | each screen's root container | kebab-case screen name |
| `data-<app>-action` | every clickable that performs an action | kebab-case verb matching the bridge/command name (`AddCondition` -> `add-condition`) |
| `data-<app>-nav` | tab strip entries, rail items, screen switches | the target's id or label |
| `data-path` | every form field | the parameter path the field reads and writes |

## Rules

- New screen: put the screen attribute on its root `div`. That is all discovery needs: no central registry, no JS registration.
- New action: add the action attribute on its button; disabled actions carry the HTML `disabled` attribute.
- New form field: use `data-path`; the agent reads and writes through it.
- Visibility is the DOM's own (`display: none`, hidden page); the agent filters by visibility, no extra attribute.
- **No automation-only JS API.** The agent evaluates against the real DOM; each screen self-describes through attributes. Nothing extra to maintain.
- Page scripts follow the same documentation rule as code: each function opens with a comment saying what it draws or answers and what its arguments are.
