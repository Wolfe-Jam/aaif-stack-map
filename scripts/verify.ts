#!/usr/bin/env bun
// Verifies every claim the map makes against the projects' own repositories.
// Tier 1 SOURCES: every quote still appears in its source file; every source file exists.
// Tier 2 STAGES: every stage matches the AAIF technical committee table; the project count matches.
// Tier 3 DATA: the data files are internally consistent.
// Tier 4 LESSONS (with --lessons): every lesson step runs as written and prints what it says it prints.
// Usage: bun scripts/verify.ts [--repos-dir <dir>] [--json <file>] [--lessons]

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

type Kind = "documented" | "example" | "seam";
interface Source { repo?: string; path?: string; label?: string; note?: string }
interface Link { id: string; from: string; to: string; kind: Kind; title: string; quote: string; source: Source; added?: string; bend?: number }
interface Node {
  id: string; name: string; kind: string; layer: string; x: number; y: number; outside?: boolean; hub?: boolean;
  origin?: string; joined?: string; stage?: string; role: string; repo?: string; docs?: string; committeeName?: string;
}
interface Flow { name: string; steps: { link: string; caption: string }[] }
interface Cite { repo?: string; path?: string; quote?: string }
interface LessonStep { try?: string; expect?: string; note?: string; cite?: Cite[] }
interface Lesson { needs?: string; steps?: Record<string, LessonStep>; finally?: { label?: string; try?: string; note?: string } }
type Tier = 1 | 2 | 3 | 4;
interface Result { tier: Tier; name: string; pass: boolean; detail: string }

const ROOT = resolve(import.meta.dir, "..");
const COMMITTEE = "aaif/technical-committee";
const STAGES = ["Sandbox", "Growth", "Impact", "Emeritus"] as const;

const args = process.argv.slice(2);
const argValue = (flag: string): string | undefined => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : undefined;
};
const reposDir = resolve(argValue("--repos-dir") ?? join(ROOT, ".cache", "repos"));
const jsonOut = argValue("--json");
const runLessons = args.includes("--lessons");

const readJson = <T>(file: string): T => JSON.parse(readFileSync(join(ROOT, "data", file), "utf8")) as T;
const { nodes } = readJson<{ nodes: Node[] }>("projects.json");
const { links } = readJson<{ links: Link[] }>("links.json");
const { flows } = readJson<{ flows: Record<string, Flow> }>("flows.json");
type Chooser = { question?: string; answers?: ({ label?: string; flow?: string } | null)[] };
let chooser: Chooser = {};
let chooserError = "";
let lessons: Record<string, Lesson> = {};
let lessonsError = "";
try { lessons = readJson<{ lessons?: Record<string, Lesson> }>("lessons.json")?.lessons ?? {}; } catch (err) { lessonsError = (err as Error).message.split("\n")[0] ?? "unreadable"; }
try { chooser = readJson<Chooser>("chooser.json") ?? {}; } catch (err) { chooserError = (err as Error).message.split("\n")[0] ?? "unreadable"; }

const results: Result[] = [];
const record = (tier: Tier, name: string, pass: boolean, detail = ""): void => { results.push({ tier, name, pass, detail }); };

// --- Repository access ------------------------------------------------------

const run = (cmd: string[], cwd?: string): { ok: boolean; out: string } => {
  const p = Bun.spawnSync(cmd, { cwd, stdout: "pipe", stderr: "pipe" });
  return { ok: p.exitCode === 0, out: p.stdout.toString() + p.stderr.toString() };
};
const dirFor = (repo: string): string => join(reposDir, repo.replace("/", "_"));

function ensureRepo(repo: string): boolean {
  const dir = dirFor(repo);
  if (existsSync(join(dir, ".git"))) {
    // A failed fetch must not pass on an old cached copy: the quotes would not be current.
    const fetched = run(["git", "fetch", "-q", "--depth", "1", "origin", "HEAD"], dir);
    if (!fetched.ok) return false;
    run(["git", "update-ref", "HEAD", "FETCH_HEAD"], dir);
    return run(["git", "rev-parse", "HEAD"], dir).ok;
  }
  mkdirSync(reposDir, { recursive: true });
  return run(["git", "clone", "-q", "--depth", "1", "--no-checkout", "--filter=blob:limit=2m", `https://github.com/${repo}`, dir]).ok;
}

const fileCache = new Map<string, string | null>();
function readFromRepo(repo: string, path: string): string | null {
  const key = `${repo}:${path}`;
  if (!fileCache.has(key)) {
    const r = run(["git", "show", `HEAD:${path}`], dirFor(repo));
    fileCache.set(key, r.ok ? r.out : null);
  }
  return fileCache.get(key) ?? null;
}

// Compares text the way a reader sees it: markdown links reduced to their text,
// tags and punctuation dropped, case and whitespace ignored.
const normalize = (s: string): string =>
  s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const quoteSegments = (quote: string): string[] => quote.split("…").map(normalize).filter(s => s.length > 0);

// --- Tier 3: data integrity (runs first, needs no network) -------------------

const nodeIds = new Set(nodes.map(n => n.id));
const linkIds = new Set(links.map(l => l.id));
const projects = nodes.filter(n => !n.outside);

record(3, "node ids are unique", nodeIds.size === nodes.length, `${nodes.length} nodes`);
record(3, "link ids are unique", linkIds.size === links.length, `${links.length} links`);
for (const l of links) {
  const missing = [l.from, l.to].filter(id => !nodeIds.has(id));
  record(3, `link ${l.id}: both ends exist`, missing.length === 0, missing.length ? `unknown: ${missing.join(", ")}` : `${l.from} ↔ ${l.to}`);
}
for (const [key, f] of Object.entries(flows)) {
  const missing = f.steps.map(s => s.link).filter(id => !linkIds.has(id));
  record(3, `flow ${key}: every step names a link`, missing.length === 0, missing.length ? `unknown: ${missing.join(", ")}` : `${f.steps.length} steps`);
}
// data/chooser.json: "Which flow is mine?" Every answer plays a real flow, and every flow has an answer.
record(3, "chooser: data/chooser.json reads as JSON", chooserError === "", chooserError || "ok");
const answers = (Array.isArray(chooser.answers) ? chooser.answers : []).map(a => a ?? {});
record(3, "chooser: has a question and a list of answers", typeof chooser.question === "string" && chooser.question.trim() !== "" && answers.length > 0, `${answers.length} answers`);
for (const [i, a] of answers.entries()) {
  const name = typeof a.label === "string" && a.label.trim() ? a.label : `answer ${i + 1}`;
  record(3, `chooser "${name}": has a label`, typeof a.label === "string" && a.label.trim() !== "", String(a.label ?? "(none)"));
  record(3, `chooser "${name}": plays a real flow`, typeof a.flow === "string" && Object.hasOwn(flows, a.flow), String(a.flow));
}
const repeated = answers.map(a => a.flow).filter((f, i, all) => all.indexOf(f) !== i);
record(3, "chooser: one answer per flow", repeated.length === 0, repeated.length ? `repeated: ${[...new Set(repeated)].join(", ")}` : "no repeats");
const unanswered = Object.keys(flows).filter(k => !answers.some(a => a.flow === k));
record(3, "chooser: every flow has an answer", unanswered.length === 0, unanswered.length ? `no answer for: ${unanswered.join(", ")}` : `${answers.length} answers`);
// data/lessons.json: a lesson per flow; each step names a link in that flow and says what to run and what it prints.
record(3, "lessons: data/lessons.json reads as JSON", lessonsError === "", lessonsError || `${Object.keys(lessons).length} lesson(s)`);
for (const [key, lesson] of Object.entries(lessons)) {
  const flow = Object.hasOwn(flows, key) ? flows[key] : undefined;
  record(3, `lesson ${key}: is a flow`, flow !== undefined, flow ? flow.name : "no flow with this key");
  const stepLinks = new Set(flow ? flow.steps.map(s => s.link) : []);
  const given = new Set(Object.keys(lesson?.steps ?? {}));
  const uncovered = [...stepLinks].filter(id => !given.has(id));
  record(3, `lesson ${key}: every step of the flow has a lesson step`, flow !== undefined && uncovered.length === 0, uncovered.length ? `no lesson step for: ${uncovered.join(", ")}` : `${given.size} steps`);
  if (lesson?.finally !== undefined) {
    const f = lesson.finally as { label?: unknown; try?: unknown };
    const ok = typeof f.label === "string" && f.label.trim() !== "" && typeof f.try === "string" && f.try.trim() !== "";
    record(3, `lesson ${key}: finally has a label and commands`, ok, ok ? String(f.label) : "label or try missing");
  }
  for (const [link, st] of Object.entries(lesson?.steps ?? {})) {
    record(3, `lesson ${key} › ${link}: a step of the flow`, stepLinks.has(link), link);
    const ok = typeof st?.try === "string" && st.try.trim() !== "" && typeof st?.expect === "string" && st.expect.trim() !== "";
    record(3, `lesson ${key} › ${link}: has commands and expected output`, ok, ok ? (st.expect ?? "") : "try or expect missing");
    for (const c of st?.cite ?? []) record(3, `lesson ${key} › ${link}: cite is complete`, !!(c?.repo && c.path && c.quote), `${c?.repo ?? "?"}/${c?.path ?? "?"}`);
  }
}
const lessonCites = Object.entries(lessons).flatMap(([key, l]) => Object.entries(l?.steps ?? {}).flatMap(([link, st]) => (st?.cite ?? []).map(c => ({ where: `${key} › ${link}`, c }))));
for (const p of projects) {
  // origin and joined are optional: shown only where a cited source states them (AGENTS.md rule 7).
  const gaps = (["repo", "docs", "stage", "committeeName"] as const).filter(k => !p[k]);
  record(3, `project ${p.id}: required fields present`, gaps.length === 0, gaps.length ? `missing: ${gaps.join(", ")}` : "repo, docs, stage, committee name");
  if (p.docs) record(3, `project ${p.id}: docs link is https`, p.docs.startsWith("https://"), p.docs);
  if (p.stage) record(3, `project ${p.id}: stage is a known stage`, (STAGES as readonly string[]).includes(p.stage), p.stage);
}
// confirmed/<project id>.md: one file per project, the details someone from that project confirmed (see CONTRIBUTING).
// Git records who and when; the file is kept as confirmed, so later data changes don't fail it.
const projectIds = new Set(projects.map(p => p.id));
const confirmedDir = join(ROOT, "confirmed");
const confirmed = existsSync(confirmedDir) ? readdirSync(confirmedDir).filter(f => f.endsWith(".md") && f !== "README.md") : [];
for (const file of confirmed) {
  const id = file.slice(0, -".md".length);
  record(3, `confirmed/${file}: names a project`, projectIds.has(id), projectIds.has(id) ? id : `no project with id "${id}" in data/projects.json`);
}

for (const l of links.filter(l => l.kind !== "seam")) {
  record(3, `link ${l.id}: has a repository source`, Boolean(l.source.repo && l.source.path), l.source.repo ? `${l.source.repo}/${l.source.path}` : "no source");
}

// --- Fetch repositories ---------------------------------------------------

const repos = [...new Set([COMMITTEE, ...links.map(l => l.source.repo), ...lessonCites.map(x => x.c.repo)].filter((r): r is string => Boolean(r)))];
const reachable = new Set<string>();
for (const repo of repos) {
  const ok = ensureRepo(repo);
  if (ok) reachable.add(repo);
  record(1, `repository ${repo} is reachable`, ok, ok ? run(["git", "rev-parse", "--short", "HEAD"], dirFor(repo)).out.trim() : "clone or fetch failed");
}

// --- Tier 1: sources and quotes --------------------------------------------

for (const l of links) {
  const { repo, path } = l.source;
  if (!repo || !path) continue;
  if (!reachable.has(repo)) { record(1, `link ${l.id}: source file exists`, false, `${repo} unreachable`); continue; }
  const text = readFromRepo(repo, path);
  record(1, `link ${l.id}: source file exists`, text !== null, `${repo}/${path}`);
  if (text === null || l.kind === "seam") continue;
  const body = normalize(text);
  const missing = quoteSegments(l.quote).filter(seg => !body.includes(seg));
  record(1, `link ${l.id}: quote appears in source`, missing.length === 0, missing[0] !== undefined ? `not found: "${missing[0].slice(0, 80)}"` : l.title);
}

// A lesson's cited facts are checked like link quotes.
for (const { where, c } of lessonCites) {
  if (!c.repo || !c.path || !c.quote) continue;
  if (!reachable.has(c.repo)) { record(1, `lesson ${where}: cited file exists`, false, `${c.repo} unreachable`); continue; }
  const text = readFromRepo(c.repo, c.path);
  record(1, `lesson ${where}: cited file exists`, text !== null, `${c.repo}/${c.path}`);
  if (text === null) continue;
  const body = normalize(text), missing = quoteSegments(c.quote).filter(seg => !body.includes(seg));
  record(1, `lesson ${where}: cited quote appears in source`, missing.length === 0, missing[0] !== undefined ? `not found: "${missing[0].slice(0, 80)}"` : c.path);
}

// --- Tier 2: stages ---------------------------------------------------------

const readme = reachable.has(COMMITTEE) ? readFromRepo(COMMITTEE, "README.md") : null;
record(2, "technical committee project table is readable", readme !== null, `${COMMITTEE}/README.md`);
if (readme) {
  const table = new Map<string, string>();
  const row = /<strong>([^<]+)<\/strong>[\s\S]*?<td>\s*(\w+) Stage\s*<\/td>/g;
  for (const m of readme.matchAll(row)) { const [, name, stage] = m; if (name && stage) table.set(name.trim(), stage); }
  record(2, "project count matches the committee table", table.size === projects.length, `map ${projects.length}, table ${table.size}`);
  const named = new Set(projects.map(p => p.committeeName));
  for (const name of table.keys()) {
    if (!named.has(name)) record(2, `committee project "${name}" is on the map`, false, "listed by the committee, missing from the map");
  }
  for (const p of projects) {
    const listed = p.committeeName ? table.get(p.committeeName) : undefined;
    record(2, `project ${p.id}: stage matches committee`, listed === p.stage, `map ${p.stage ?? "none"}, committee ${listed ?? "not listed"}`);
  }
}

// --- Tier 4: lessons, run as written (with --lessons) -----------------------
// Each lesson runs in one fresh temporary folder, its steps in flow order, as a reader would.

if (runLessons) {
  const { mkdtempSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  for (const [key, lesson] of Object.entries(lessons)) {
    const dir = mkdtempSync(join(tmpdir(), `lesson-${key}-`));
    try {
    const order = (flows[key]?.steps ?? []).map(s => s.link).filter((id, i, all) => all.indexOf(id) === i);
    for (const link of order) {
      const st = lesson?.steps?.[link];
      if (!st?.try || !st.expect) continue;
      const started = Date.now();
      const p = Bun.spawnSync(["bash", "-euo", "pipefail", "-c", st.try], { cwd: dir, stdout: "pipe", stderr: "pipe", timeout: 600_000 });
      const out = p.stdout.toString() + p.stderr.toString(), secs = ((Date.now() - started) / 1000).toFixed(1);
      const pass = p.exitCode === 0 && out.includes(st.expect);
      const why = p.exitCode === null ? `timed out after 600s` : p.exitCode !== 0 ? `exit ${p.exitCode}: ${out.trim().split("\n").slice(-2).join(" / ").slice(0, 160)}` : pass ? `${secs}s` : `output lacks "${st.expect}"`;
      record(4, `lesson ${key} › ${link}: runs and prints what it says`, pass, why);
    }
    } finally { rmSync(dir, { recursive: true, force: true }); }
  }
}

// --- Report -----------------------------------------------------------------

const TIER_NAME: Record<Tier, string> = { 1: "SOURCES", 2: "STAGES", 3: "DATA", 4: "LESSONS" };
let failed = 0;
for (const tier of (runLessons ? [1, 2, 3, 4] : [1, 2, 3]) as Tier[]) {
  const rows = results.filter(r => r.tier === tier);
  const passed = rows.filter(r => r.pass).length;
  console.log(`\nTier ${tier}: ${TIER_NAME[tier]} (${passed}/${rows.length})`);
  for (const r of rows) {
    console.log(`  ${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  [${r.detail}]` : ""}`);
    if (!r.pass) failed++;
  }
}
console.log(`\n${results.length - failed}/${results.length} passed${failed ? `, ${failed} failed` : ""}`);
if (jsonOut) writeFileSync(jsonOut, JSON.stringify({ checked: new Date().toISOString(), passed: results.length - failed, failed, results }, null, 2) + "\n");
process.exit(failed ? 1 : 0);
