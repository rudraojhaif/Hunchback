# External Agent CLIs

They spend none of your tokens, have no history, cannot ask, and hold tool rules loosely. A second, different CLI is the strongest fresh-eyes reviewer.

- Probe with a one-word prompt first; learn flags from `--help`. "Model not supported" may mean a malformed slug.
- Put the brief in a file, grant read access to its folder, and state the tip commit.
- Run in the background, detached for long runs, with a timeout and a `DONE` file holding the exit code.
- PowerShell: write `${var}:`, not `$var:`.
- Two editing agents never share a tree. A parallel builder gets `git worktree add -b <branch> <dir> $(git stash create)` and its own build dir; you merge, run gates in the main tree, and clean up.
- Stopping one: a thin client's service may keep editing. Kill the process tree, export and delete the unfinished session, check `git status`.
- After each run, check for orphaned processes.
- Crash without sign-off: read the log, review the tree, give a different model a continuation brief.
