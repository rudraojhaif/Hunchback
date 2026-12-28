#!/usr/bin/env node
// Injects the core rules plus one ladder line at session start.
// Must never break session start: every step is guarded, output is always valid JSON.
const path = require("path");

const lines = [
  "hunchback: three rules.",
  "1. AUTONOMOUS: finish the task end to end. Stop only for design approval, destructive actions, or a decision that is the user's.",
  "2. ZERO CAVEATS: done means fresh evidence with numbers. Whoever finds a gap fixes it.",
  "3. LEAN: Grep before Read, filter output, reply briefly.",
  "Non-trivial coding task: start with skill hunchback:autonomous-workflow.",
];

try {
  const cli = path.join(__dirname, "..", "scripts", "ladder.js");
  const r = require(cli).lookup(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  lines.push(
    (r.state === "known"
      ? "agent ladder: " + r.summary + "; use it, no questions."
      : "agent ladder: none for this project; invoke hunchback:agent-ladder before delegating.") +
      ' cli: node "' + cli + '"'
  );
} catch (e) {
  /* ledger unreadable or git missing: stay silent */
}

process.stdout.write(
  JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: lines.join("\n") } })
);
