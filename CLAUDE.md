# Microsoft Agent Framework (Python) + angular harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Microsoft Agent Framework (Python) (angular): https://docs.copilotkit.ai/angular/ms-agent-python. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **4800**: frontend (ng serve)
  - **4801**: ng serve for frontend-headless/ (Headless UI page only)
  - **4802**: ng serve for frontend-genui/ (Components and surfaces pages)
  - **8800**: Copilot Runtime (frontend/server.ts): /api/copilotkit plus /threads, /voice, /auth mounts
  - **8801**: agent server (backend/agent_server.py, Microsoft Agent Framework): /default, /subagents, /readables, /genui, /health
  - **8802**: Copilot Runtime for frontend-genui/ (frontend-genui/server.ts, runtime 1.91)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Copied from openai-agents-python/angular: the guide pages' Angular code is the same on both doc trees; only the quickstart's backend step, Sub-agents and Readables (agent-app-context) differ.
- Angular has no server route, so the Copilot Runtime is its own Node process (`frontend/server.ts`, 8800); it binds the Python agent server (8801) with `HttpAgent`.
- The Angular quickstart shows no Microsoft Agent Framework code: backend/agent_server.py is the MS Agent Framework quickstart's Python main.py (HARNESS), one endpoint per agent.
- The Headless UI page runs alone in `frontend-headless/` (4801).
- The Components and surfaces pages (main MS Agent Framework sidebar, Generative UI > Declarative, Angular tabs) run in `frontend-genui/` (4802, runtime 8802): `provideGenerativeUI` must be in the root providers and each page has its own catalog, so `src/main.ts` bootstraps the page's own `app.config.ts` by URL. They run on `/genui` (agents/genui_agent.py), a Microsoft Agent Framework agent that passes the run's context to its model; nothing renders on `/default` (FINDINGS.md #4).
- Env files: `backend/.env` (`OPENAI_API_KEY`), `frontend/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`, Threads pages).
- Page statuses are taken from the team QA doc, not probed.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
