#!/usr/bin/env node
// Agent-ladder ledger CLI + library. No dependencies. Atomic writes (tmp + rename).
// Usage: ladder.js get|set|list|remove|touch|presets [--key K] [--short] [--preset P]
//        [--tier role=model]... [--label L] [--notes N]   (set may also read JSON on stdin)
// Exit: 0 ok, 2 error, 3 NEW (no entry for the project).
"use strict";
const fs = require("fs");
const path = require("path");
const os = require("os");
const cp = require("child_process");

// Default agent and escalation target per role; the ladder overrides, these fill gaps.
const ROLES = {
  coordinator: { agent: null, esc: null, when: "understand, plan, brief, verify; design and ambiguous debugging" },
  implementer: { agent: "hunchback:implementer", esc: "coordinator", when: "build from a complete brief; tests; mechanical edits" },
  explorer: { agent: "hunchback:explorer", esc: "implementer", when: "read-only lookups and summaries" },
  reviewer: { agent: "hunchback:reviewer", esc: "coordinator", when: "fresh-eyes review of completed work, then fix and close everything it found" },
};
const ORDER = ["coordinator", "implementer", "explorer", "reviewer"];
const PRESETS = {
  balanced: { tiers: [["coordinator", "opus"], ["implementer", "sonnet"], ["explorer", "haiku"], ["reviewer", "sonnet"]] },
  solo: {
    tiers: [["coordinator", "sonnet", "does the building inline; delegate only lookups and review"], ["explorer", "haiku"], ["reviewer", "sonnet"]],
  },
  strong: { tiers: [["coordinator", "opus"], ["implementer", "opus"], ["explorer", "sonnet"], ["reviewer", "opus"]] },
};

function dataFile() {
  // Outside the plugin folder on purpose: a plugin update replaces that folder.
  const dir =
    process.env.HUNCHBACK_DATA_DIR || path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), ".claude"), "hunchback");
  return path.join(dir, "agent-ladders.json");
}

function git(args, cwd) {
  try {
    return cp
      .execFileSync("git", args, { cwd, encoding: "utf8", timeout: 3000, stdio: ["ignore", "pipe", "ignore"], windowsHide: true })
      .trim();
  } catch (e) {
    return "";
  }
}

function normPath(p) {
  let s = path.resolve(p).replace(/\\/g, "/").replace(/\/+$/, "");
  if (process.platform === "win32") s = s.toLowerCase();
  return s;
}

function normRemote(u) {
  return u
    .trim()
    .replace(/^[a-z+]+:\/\//i, "")
    .replace(/^[^@/]+(:[^@/]*)?@/, "") // drop credentials / user
    .replace(/^([^/:]+):(?!\/)/, "$1/") // scp-like host:path
    .replace(/\.git$/i, "")
    .replace(/\/+$/, "")
    .toLowerCase();
}

// Stable project identity: git remote URL if any, else normalized git toplevel (or cwd).
function projectKey(cwd) {
  cwd = cwd || process.cwd();
  const top = git(["rev-parse", "--show-toplevel"], cwd);
  const remote = top ? git(["remote", "get-url", "origin"], cwd) : "";
  const base = top || cwd;
  if (remote) {
    const n = normRemote(remote);
    return { key: "git:" + n, label: n.split("/").pop() || path.basename(base) };
  }
  return { key: "path:" + normPath(base), label: path.basename(path.resolve(base)) };
}

function readLedger() {
  const f = dataFile();
  if (!fs.existsSync(f)) return { version: 1, projects: {} };
  const d = JSON.parse(fs.readFileSync(f, "utf8"));
  if (!d || typeof d !== "object" || typeof d.projects !== "object" || d.projects === null) throw new Error("bad ledger shape");
  return d;
}

function writeLedger(d) {
  const f = dataFile();
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const tmp = f + "." + process.pid + ".tmp";
  try {
    fs.writeFileSync(tmp, JSON.stringify(d, null, 2) + "\n");
    fs.renameSync(tmp, f);
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch (_) { /* ignore */ }
    throw e;
  }
}

function tier(t) {
  if (Array.isArray(t)) t = { role: t[0], model: t[1], when: t[2] };
  if (!t || typeof t.role !== "string" || !t.role) throw new Error("tier needs role");
  const role = t.role.toLowerCase();
  const d = ROLES[role] || {};
  const out = { role };
  if (t.model) out.model = String(t.model).toLowerCase();
  const agent = t.agent === undefined ? d.agent : t.agent;
  if (agent) out.agent = agent;
  if (!out.model && !out.agent) throw new Error("tier " + role + " needs model or agent");
  out.when = t.when || d.when || "";
  const esc = t.escalate_to === undefined ? d.esc : t.escalate_to;
  out.escalate_to = esc || null;
  return out;
}

function summaryOf(ladder) {
  const rank = (r) => (ORDER.indexOf(r) < 0 ? 99 : ORDER.indexOf(r));
  return [...ladder]
    .sort((a, b) => rank(a.role) - rank(b.role))
    .map((t) => t.role + "=" + (t.model || t.agent))
    .join(", ");
}

// For the session hook: {state:"known"|"new", summary?}. Throws on unreadable ledger (caller swallows).
function lookup(cwd) {
  const p = projectKey(cwd);
  const e = readLedger().projects[p.key];
  return e ? { state: "known", summary: summaryOf(e.ladder || []), key: p.key } : { state: "new", key: p.key };
}

function parseArgs(argv) {
  const o = { _: [], tier: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--short") o.short = true;
    else if (a.startsWith("--")) {
      const k = a.slice(2);
      const v = argv[++i];
      if (v === undefined) throw new Error("missing value for --" + k);
      if (k === "tier") o.tier.push(v);
      else o[k] = v;
    } else o._.push(a);
  }
  return o;
}

function readStdin() {
  try {
    return fs.readFileSync(0, "utf8");
  } catch (e) {
    return "";
  }
}

function buildLadder(o) {
  if (o.preset) {
    const p = PRESETS[o.preset];
    if (!p) throw new Error("unknown preset " + o.preset + " (" + Object.keys(PRESETS).join("|") + ")");
    return { ladder: p.tiers.map(tier) };
  }
  if (o.tier.length) {
    return {
      ladder: o.tier.map((s) => {
        const [role, model] = s.split("=");
        return tier({ role, model: model || undefined });
      }),
    };
  }
  const raw = readStdin().trim();
  if (!raw) throw new Error("set needs --preset, --tier role=model, or JSON on stdin");
  const j = JSON.parse(raw);
  const arr = Array.isArray(j) ? j : j.ladder;
  if (!Array.isArray(arr) || !arr.length) throw new Error("ladder must be a non-empty array");
  return { ladder: arr.map(tier), label: j.label, notes: j.notes };
}

function main(argv) {
  const o = parseArgs(argv);
  const cmd = o._[0];
  const out = (s) => process.stdout.write(s + "\n");
  if (cmd === "presets") {
    out(Object.keys(PRESETS).map((k) => k + ": " + summaryOf(PRESETS[k].tiers.map(tier))).join("\n"));
    return 0;
  }
  const ledger = readLedger();
  const p = o.key ? { key: o.key, label: o.key } : projectKey(o.cwd);
  const now = new Date().toISOString();
  const e = ledger.projects[p.key];
  switch (cmd) {
    case "get":
      if (!e) { out("NEW"); return 3; }
      out(o.short ? summaryOf(e.ladder) : JSON.stringify({ key: p.key, label: e.label, ladder: e.ladder, notes: e.notes }));
      return 0;
    case "set": {
      const b = buildLadder(o);
      ledger.projects[p.key] = {
        label: o.label || b.label || (e && e.label) || p.label,
        created: (e && e.created) || now,
        updated: now,
        ladder: b.ladder,
      };
      const notes = o.notes !== undefined ? o.notes : b.notes !== undefined ? b.notes : e && e.notes;
      if (notes) ledger.projects[p.key].notes = notes;
      writeLedger(ledger);
      out("OK " + summaryOf(b.ladder));
      return 0;
    }
    case "list":
      for (const [k, v] of Object.entries(ledger.projects)) out(k + "\t" + v.label + "\t" + summaryOf(v.ladder || []));
      return 0;
    case "remove":
      if (!e) { out("NEW"); return 3; }
      delete ledger.projects[p.key];
      writeLedger(ledger);
      out("OK removed");
      return 0;
    case "touch":
      if (!e) { out("NEW"); return 3; }
      e.updated = now;
      writeLedger(ledger);
      out("OK");
      return 0;
    default:
      process.stderr.write("usage: ladder.js get|set|list|remove|touch|presets [--key K] [--short] [--preset P] [--tier role=model] [--label L] [--notes N]\n");
      return 2;
  }
}

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    process.stderr.write("ERR " + e.message + "\n");
    process.exitCode = 2;
  }
}

module.exports = { projectKey, lookup, summaryOf, dataFile };
