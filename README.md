# MicrosoftAgentFramework-Angular: CopilotKit docs QA (Microsoft Agent Framework, Python, Angular)

QA harness for https://docs.copilotkit.ai/angular/ms-agent-python. Every reachable doc page has a route in a real Angular app with the doc's snippets pasted **verbatim** and a chrome-free `<route>/demo` that runs it; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/            Microsoft Agent Framework agent server over AG-UI (FastAPI, 8591): agent_server.py, agents/ (Sub-agents, Readables)
frontend/           Angular 22 app (ng serve, 4380), one route per doc page; Copilot Runtime frontend/server.ts (8590)
frontend/doc-verbatim/  doc snippets kept as published that don't compile, outside src/ so the other pages build
frontend-headless/  the Headless UI page alone (ng serve, 4381): its code fails to compile (FINDINGS.md minor notes)
frontend-genui/     the Components and surfaces pages (ng serve 4382, runtime 8592): @copilotkit/angular 0.7.0, one root provideGenerativeUI per page
autorecorder/       clip recorder (config/pages.config.ts, actions/); films only ✅ pages
doc-snapshot/       docs snapshot used by the drift check
assignment.json     per-page status, findings and clip links
start-all.sh        starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; for the Threads pages, `frontend/.env.intelligence`: `CPK_INTELLIGENCE_API_KEY=...` (see `.env.example`).
2. `cd backend && uv sync`, `cd frontend && npm install`, `cd frontend-headless && npm install`, `cd frontend-genui && npm install`, then `bash start-all.sh`.
3. Open http://localhost:4380 (doc routes) or http://localhost:4380/<route>/demo.
4. Record: `cd autorecorder && npm ci && npx playwright install chromium`, then `npm run record -- --list` and `npm run record -- --<page-id>`.
