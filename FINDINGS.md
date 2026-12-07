# Findings: CopilotKit docs, Microsoft Agent Framework (Python) + Angular

Open doc defects for https://docs.copilotkit.ai/angular/ms-agent-python (Angular pages). Page statuses come from the team QA document (`team-testing-doc.docx`, Microsoft-agent-framework (Python)); pages it does not cover were set by the owner. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.6.0, `@copilotkit/runtime` 1.85.0 (`@copilotkit/core` 1.85.0), `@ag-ui/client` 1.0.4, `@angular/core` 22.1.4 · `agent-framework-ag-ui` 1.8.1, `agent-framework-core` 1.26.0, `agent-framework-openai` 1.18.2, FastAPI / uvicorn, model gpt-6-luna · Node 24.21.0, npm 12, Python 3.13 (uv) · Microsoft Windows 11 · docs snapshot 2026-12-03. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Agent Read-Only Context](https://docs.copilotkit.ai/angular/ms-agent-python/shared-state/agent-readonly)
**#1 The agent does not use the read-only context.**
- **Result:** Not Working (team QA document, Guides (Angular)).

### [Readables](https://docs.copilotkit.ai/angular/ms-agent-python/agent-app-context)
**#2 The page's frontend code is React, not Angular.**
- **Doc:** "Add the data to the Copilot": `YourComponent.tsx` with `"use client"`, `import { useAgentContext } from "@copilotkit/react-core/v2"`, `import { useState } from "react"` and JSX. No Angular code is given on the page.
- **Error:** `npx tsc -p doc-verbatim/readables/tsconfig.json` (from `frontend/`): `TS2307: Cannot find module '@copilotkit/react-core/v2'`, `TS2307: Cannot find module 'react'`, `TS17004: Cannot use JSX unless the '--jsx' flag is provided`.
- **Confirmed by harness:** the verbatim Python `ContextAwareAgent` (`backend/agents/readables_agent.py`) is served at `/readables`; the Angular side exists only as a HARNESS stand-in (`connectAgentContext`, `features/readables/colleagues-chat.component.ts`).

### [Sub-agents](https://docs.copilotkit.ai/angular/ms-agent-python/multi-agent/subagents)
**#3 The supervisor is never shown and the Angular delegation log is a fragment.**
- **Doc:** `_invoke_sub_agent_async` raises "sub-agent '...' is not registered; call create_subagents_agent(...) first", but `create_subagents_agent` and the supervisor `Agent` that exposes `research_agent` / `writing_agent` / `critique_agent` are never shown. The Angular snippet calls `readDelegations(...)` and `registerRenderToolCall(subAgentRendererConfig(name))` with `SubAgentName`, `this.agentId` and `this.feature`, none of them defined.
- **Result:** with the page's code alone there is no agent to register and no delegation log to render.
- **Confirmed by harness:** a HARNESS `create_subagents_agent` (bottom of `backend/agents/subagents_agent.py`) and a HARNESS delegation log (`features/subagents/subagents-chat.component.ts`).

## Minor notes

- Quickstart: the "Connect the selected agent backend" step shows no Microsoft Agent Framework code; the linked Copilot Runtime guide has none either (the harness uses the MS Agent Framework quickstart's Python `main.py`).
- Quickstart: as published, `add_agent_framework_fastapi_endpoint(app=app, agent=agent, path="/")` fails at startup with `agent-framework-ag-ui` 1.8.1 ("AG-UI endpoint authorization must be explicit ... or declare single_user=True"); `single_user=True` fixes it.
- Quickstart: `HttpAgent` comes from `@ag-ui/client`, which the install step never adds.
- Headless UI: the verbatim headless chat fails `ng serve` with today's packages (`TS2739: Type 'AbstractAgent' is missing ... _threadId, _maxEnforcedEntries, maxEnforcedEntries` at `runAgent`): `@copilotkit/angular` 0.6.0 pins `@ag-ui/client` 1.0.2 while `@copilotkit/core` 1.90 (pulled by `@copilotkit/runtime`) uses 1.0.5, so two `AbstractAgent` types meet. CHANGED: `"overrides": { "@ag-ui/client": "1.0.5" }` in `frontend-headless/package.json` (one shared copy); the doc code is unchanged and builds. The page still runs alone in `frontend-headless/` (4381). The team QA document marks the page ✅.
- Prebuilt Components: the page's `AppComponent` mounts `copilot-popup` and `copilot-sidebar` together; both launchers sit on the same spot.
- Prebuilt Components, Headless Threads: `agentId="support"` is used without saying it must be registered in the runtime.
- Frontend Tools: no imports; `BackgroundToolArgs` and `resolveGradient` are never defined.
- Components as Tools: no imports and no host component.
- Human-in-the-loop: the page never says where `ApprovalToolsService` is provided.
- WebMCP: `searchOrders` is never defined (TS2304).
- Headless Interrupts: the `ticketing` agent is never shown or registered (the harness maps it to the quickstart agent).
- MCP Apps, Open Generative UI: `runtimeUrl: "/api/copilotkit"` assumes a same-origin runtime the Angular setup doesn't have.
- Threads Drawer, Headless Threads: the pages never say the list needs a CopilotKit Intelligence runtime or where its key goes.
- Sub-agents: the "State streaming" link (`/angular/ms-agent-python/shared-state/streaming`) redirects to Shared State; there is no streaming page for Angular.
- A2UI: the page says a catalog is required, but `productCatalog` is never defined, `fixedDefinitions` uses an undefined `dynamicString` and has no imports, and no Angular component is shown for any entry. Without a catalog A2UI stays off and the agent answers in text. ADDED: `productCatalog` (`features/a2ui/a2ui-catalog.ts`), built with `createAngularCatalog` from the page's `fixedDefinitions` with one minimal component per entry, `dynamicString = DynamicStringSchema`, `z` from the Zod 3 copy `@copilotkit/angular` uses (the app's Zod 4 schemas fail `A2UICatalogDefinitions`), and the page's provider mounted on the demo route (`features/a2ui/app.config.ts`).
- Readables: the Python tab is an excerpt; `create_agent(chat_client)` is never called or served.
