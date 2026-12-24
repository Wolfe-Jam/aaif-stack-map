# AAIF Stack Map

An interactive map of the ten [Agentic AI Foundation](https://aaif.io/projects) projects and the links between them. Every documented line on the map is a link one project's own documentation states, with the quote and the file it comes from; examples and open seams are labelled as such.

A community map by James Wolfe, AAIF Ambassador, built from each project's own documentation.

## What it shows

- **10 projects** in five layers: context, agents & apps, protocols, gateways, and run & train. The list matches [aaif.io/projects](https://aaif.io/projects); stages come from the [technical committee table](https://github.com/aaif/technical-committee).
- **16 documented links, 1 example and 2 open seams.** A documented link is stated in a project's docs. An example is a mention only. An open seam is an overlap no document settles.
- **5 flows** that step through how the projects work together: a coding agent at work, through the gateway, agents talking to agents, train then serve, and an app calls a model.
- **A lesson to run:** "A coding agent at work" gives each step a Try it block: commands that run with no API key and no sandbox server, and what they print. CI runs every step but the last, which starts goose and needs a model key.
- **Which flow is mine?** One question, five answers: each answer lights a flow's path on the map and steps through it.
- **Docs and repository** for each project, one click from its panel.

## Confirm your project

Work on one of the ten projects? Click it below: the page opens with your project's details filled in. If they're right, add your GitHub handle after `Verified by: @`, click the green button, then "Create pull request". Done ✅

- [Agent Skills](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/skills.md&value=Project%3A%20Agent%20Skills%0AStage%3A%20Impact%0AOrigin%3A%20Anthropic%0AJoined%20AAIF%3A%20Oct%2022%2C%202026%0ADocs%3A%20https%3A//agentskills.io%0ARepository%3A%20https%3A//github.com/agentskills/agentskills%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20goose%20loads%20Agent%20Skills%0A-%20OpenSandbox%27s%20CLI%20installs%20its%20skills%2C%20as%20SKILL.md%20for%20opencode%0A-%20Open%20seam%3A%20AGENTS.md%20and%20Agent%20Skills%0A)
- [AGENTS.md](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/agentsmd.md&value=Project%3A%20AGENTS.md%0AStage%3A%20Impact%0AJoined%20AAIF%3A%20Dec%202025%20%28launch%20project%29%0ADocs%3A%20https%3A//agents.md%0ARepository%3A%20https%3A//github.com/agentsmd/agents.md%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20goose%20reads%20AGENTS.md%0A-%20Open%20seam%3A%20AGENTS.md%20and%20Agent%20Skills%0A)
- [goose](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/goose.md&value=Project%3A%20goose%0AStage%3A%20Impact%0AOrigin%3A%20Block%0AJoined%20AAIF%3A%20Dec%202025%20%28launch%20project%29%0ADocs%3A%20https%3A//goose-docs.ai%0ARepository%3A%20https%3A//github.com/aaif-goose/goose%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20goose%20reads%20AGENTS.md%0A-%20goose%20loads%20Agent%20Skills%0A-%20goose%20extensions%20are%20based%20on%20MCP%0A-%20goose%20runs%20through%20Agent%20Router%0A)
- [Open Responses](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/responses.md&value=Project%3A%20Open%20Responses%0AStage%3A%20Impact%0AOrigin%3A%20OpenAI%0AJoined%20AAIF%3A%20Oct%2022%2C%202026%0ADocs%3A%20https%3A//www.openresponses.org%0ARepository%3A%20https%3A//github.com/openresponses/openresponses%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20An%20app%20speaks%20Open%20Responses%0A-%20Open%20Responses%3A%20one%20interface%2C%20many%20providers%0A-%20Open%20Responses%20names%20MCP%20as%20an%20example%0A)
- [MCP](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/mcp.md&value=Project%3A%20MCP%0AStage%3A%20Impact%0AOrigin%3A%20Anthropic%0AJoined%20AAIF%3A%20Dec%202025%20%28launch%20project%29%0ADocs%3A%20https%3A//modelcontextprotocol.io%0ARepository%3A%20https%3A//github.com/modelcontextprotocol/modelcontextprotocol%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20goose%20extensions%20are%20based%20on%20MCP%0A-%20A2A%20and%20MCP%3A%20two%20directions%0A-%20agentgateway%3A%20MCP%20gateway%0A-%20Agent%20Router%20reaches%20MCP%20servers%0A-%20OpenEnv%20serves%20tools%20over%20MCP%0A-%20OpenSandbox%20ships%20an%20MCP%20server%0A-%20Open%20Responses%20names%20MCP%20as%20an%20example%0A)
- [A2A](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/a2a.md&value=Project%3A%20A2A%0AStage%3A%20Growth%0AOrigin%3A%20Google%0ADocs%3A%20https%3A//a2a-protocol.org%0ARepository%3A%20https%3A//github.com/a2aproject/A2A%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20A2A%20and%20MCP%3A%20two%20directions%0A-%20agentgateway%3A%20A2A%20gateway%0A-%20Agent%20Router%3A%20A2A%20traffic%20%28preview%29%0A)
- [Agent Router](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/router.md&value=Project%3A%20Agent%20Router%0AStage%3A%20Growth%0AOrigin%3A%20Envoy%20AI%20Gateway%20%28renamed%29%0ADocs%3A%20https%3A//theagentrouter.ai/docs%0ARepository%3A%20https%3A//github.com/theagentrouter/agent-router%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20goose%20runs%20through%20Agent%20Router%0A-%20Agent%20Router%20reaches%20MCP%20servers%0A-%20Agent%20Router%20reaches%20models%0A-%20Agent%20Router%3A%20A2A%20traffic%20%28preview%29%0A-%20Open%20seam%3A%20two%20gateways%0A)
- [agentgateway](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/agw.md&value=Project%3A%20agentgateway%0AStage%3A%20Growth%0AOrigin%3A%20Solo.io%0ADocs%3A%20https%3A//agentgateway.dev/docs/standalone/latest%0ARepository%3A%20https%3A//github.com/agentgateway/agentgateway%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20agentgateway%3A%20MCP%20gateway%0A-%20agentgateway%3A%20A2A%20gateway%0A-%20agentgateway%3A%20LLM%20gateway%0A-%20Open%20seam%3A%20two%20gateways%0A)
- [OpenSandbox](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/sandbox.md&value=Project%3A%20OpenSandbox%0AStage%3A%20Sandbox%0AOrigin%3A%20Alibaba%0AJoined%20AAIF%3A%20Oct%2022%2C%202026%0ADocs%3A%20https%3A//open-sandbox.ai%0ARepository%3A%20https%3A//github.com/opensandbox-group/OpenSandbox%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20OpenSandbox%20ships%20an%20MCP%20server%0A-%20OpenSandbox%27s%20CLI%20installs%20its%20skills%2C%20as%20SKILL.md%20for%20opencode%0A)
- [OpenEnv](https://github.com/Wolfe-Jam/aaif-stack-map/new/main?filename=confirmed/openenv.md&value=Project%3A%20OpenEnv%0AStage%3A%20Growth%0AOrigin%3A%20Hugging%20Face%0AJoined%20AAIF%3A%20Oct%2022%2C%202026%0ADocs%3A%20https%3A//huggingface.co/docs/openenv%0ARepository%3A%20https%3A//github.com/openenv/OpenEnv%0A%0AVerified%20by%3A%20%40%0A%0AYour%20connections%20on%20the%20map%20today%20%28for%20information%2C%20nothing%20to%20confirm%29%3A%0A-%20OpenEnv%20serves%20tools%20over%20MCP%0A)

Something off? Say so on your project's [Check your details issue](https://github.com/Wolfe-Jam/aaif-stack-map/issues?q=is%3Aissue+label%3Aproject-check).

## Run it

```sh
bunx serve .
```

Then open the address it prints. The page reads `data/*.json`, so it needs to be served; opening `index.html` as a file will not load the data.

## Verify

Needs a recent Bun: CI uses 1.4.4, and Bun 1.3 can't read `bun.lock`.

```sh
bun install
bun scripts/verify.ts
```

The script clones each source repository (shallow, into `.cache/repos`) and runs three tiers of tests, and a fourth with `--lessons`:

| Tier | Checks |
| --- | --- |
| 1 · Sources | Every source repository is reachable, every source file exists, and every quote still appears in its file. |
| 2 · Stages | Every stage matches the technical committee table, and the map has exactly the projects the table lists. |
| 3 · Data | The data files are consistent: unique ids, links between real nodes, flow steps that name real links, complete project records, and chooser answers that each play a real flow, one per flow. |
| 4 · Lessons | With `--lessons` (CI always): every lesson step runs as written in a fresh folder and prints the line it says it prints. |

It prints every test and exits non-zero if any fails. CI runs it on pushes to `main`, on pull requests and once a week; when the weekly run finds drift, it opens an issue labelled `drift`. Each passing run on `main` is recorded in `verified.json` on the [`verified`](https://github.com/Wolfe-Jam/aaif-stack-map/tree/verified) branch, and the page shows it as "Last passing check".

## Contribute

- **Share a path:** these are some of the paths to discover relationships between the projects: the five flows on the map. Share yours: [open a path issue](https://github.com/Wolfe-Jam/aaif-stack-map/issues/new?template=share-a-path.yml).
- **Propose a link:** [open a link issue](https://github.com/Wolfe-Jam/aaif-stack-map/issues/new?template=propose-a-link.yml) with the quote and the source file URL, or send a pull request.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Work on it with an agent

- [`AGENTS.md`](AGENTS.md) gives any coding agent the rules for this repository.
- [`.agents/skills/add-aaif-link`](.agents/skills/add-aaif-link/SKILL.md) is an Agent Skill for adding a link the verify script can prove.
- [`recipes/recheck.yaml`](recipes/recheck.yaml) is a goose recipe that runs the verify script and proposes fixes for any drift:

  ```sh
  goose run --recipe recipes/recheck.yaml
  ```

- [`recipes/review-pr.yaml`](recipes/review-pr.yaml) is a goose recipe that reviews a pull request against AGENTS.md and CONTRIBUTING.md, with verify and typecheck, in its own worktree. Report only:

  ```sh
  goose run --recipe recipes/review-pr.yaml --params pr=<number>
  ```

**Works with goose.** goose reads `AGENTS.md` first. When the weekly verify opens a `drift` issue, run `recheck.yaml`: goose finds the current wording in the project's own repository, updates the data file and re-runs verify. Pull requests are reviewed with `review-pr.yaml` before they're merged. Neither commits or comments; you review and merge.

## Data

| File | Holds |
| --- | --- |
| `data/projects.json` | Projects: stage, docs, repository, origin and date joined (only where a cited source states them), and map position |
| `data/links.json` | Links: ends, kind, quote, source repository and path |
| `data/flows.json` | Flows: ordered link ids with one caption each |
| `data/lessons.json` | Lessons: per flow step, the commands to run, what they print, and the facts they cite |
| `data/chooser.json` | "Which flow is mine?": one question and one answer per flow |

## License

Code and data files: MIT. Quotes belong to their projects and are reproduced short, with their source file linked.
