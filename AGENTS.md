# AGENTS.md

Instructions for coding agents (goose, Claude Code, Codex and others) working in this repository.

## What this repository is

An interactive map of the ten Agentic AI Foundation (AAIF) projects and the links between them. Every link on the map is backed by a quote from one project's own documentation, with the file the quote comes from.

## Commands

Bun: CI uses 1.4.4; Bun 1.3 can't read `bun.lock`.

```sh
bun install              # dev dependencies only: TypeScript and Bun's types
bunx serve .             # serve the page, then open the address it prints (opening index.html as a file won't load the data)
bun scripts/verify.ts    # check every claim against the source repositories
bun scripts/verify.ts --lessons   # also run every lesson step (needs Node and uv; a few minutes)
bunx tsc --noEmit        # typecheck the verify script
```

## Where things live

- `data/projects.json`: the ten projects (stage, docs, repository, technical committee name) plus the two outside nodes, "Your app" and "Models".
- `data/links.json`: every line on the map. `kind` is `documented`, `example` or `seam`.
- `data/flows.json`: the guided flows. Each step names a link id.
- `data/lessons.json`: lessons on the flows. A lesson's key is a flow; each step is keyed by one of the flow's link ids and gives the commands to run (`try`), a line of what they print (`expect`), a note, and any facts it cites (`cite`, quoted from the source like a link). The page shows each as a Try it block. `bun scripts/verify.ts --lessons` runs every step in a fresh folder; CI runs it.
- `data/chooser.json`: "Which flow is mine?", one question whose answers each play a flow. Every flow needs an answer; the verify script checks it.
- `index.html`: the page. It reads the five data files. The page works without the chooser's (its button is left out) or the lessons' (no Try it blocks); the verify script requires both. A few sentences on it state counts and dates; CONTRIBUTING lists them.
- `scripts/verify.ts`: checks every claim against the source repositories.
- `verified` branch: `verified.json`, the last passing verify run on `main` (date, count, run). The workflow writes it and the page shows it as "Last passing check"; the page works without it. Never edit it by hand.
- `assets/`: the link card (`og.png`, a picture of the map) and the icons. The card goes stale when projects or links change.
- `project.faf`: the repository's facts (what it is, who it's for, stack, hosting, how it works) as structured YAML, for agents that read it.

## Rules

1. A `documented` or `example` link needs a `quote` copied from the source file and a `source` with `repo` and `path`. Copy the quote as a reader sees it; the verify script ignores markdown, punctuation and case. Use `…` to join two parts of one passage.
2. A `seam` describes an overlap no document settles. Its quote is our own wording, so keep it factual and name what is missing.
3. Stages come only from the project table in `aaif/technical-committee`. Do not infer a stage from a blog post or announcement.
4. The project list comes only from aaif.io/projects. Do not add a project that page does not list.
5. Mark new links with `"added": "YYYY-MM-DD"`, the date you verified them.
6. Do not change `index.html` to change data. Change the data files. If a change makes a count or date on the page or in the README wrong, update that sentence too (CONTRIBUTING lists them).
7. A project's `origin` and `joined` appear only when a cited source states them (the AAIF or Linux Foundation announcement, aaif.io). Otherwise leave them out.

## Leave alone

- `.cache/`: the verify script's shallow clones of the source repositories. Never commit it.
- `bun.lock`: change it only when you change a dependency in `package.json`.
- `report.json`: verify's `--json` output, not part of the repository.

## Before you finish

Run `bun scripts/verify.ts`. Every test must pass, and report the full result, not a summary. If a quote no longer appears in its source, find the current wording in the same repository and update the quote and path; if the project no longer states the link at all, remove the link and any flow step that uses it. If that empties a flow, remove the flow and its answer in `data/chooser.json`.

## Commits

`<type>: <what changed>`, then a blank line and `- <specific detail>` lines. Plain wording, no exclamation marks.
