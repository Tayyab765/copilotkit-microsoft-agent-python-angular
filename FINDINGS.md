# Findings: CopilotKit docs, Microsoft Agent Framework (Python) + Angular

Open doc defects for https://docs.copilotkit.ai/angular/ms-agent-python (Angular pages), plus the Components and surfaces pages of the main Microsoft Agent Framework sidebar (https://docs.copilotkit.ai/ms-agent-python/generative-ui/components, Angular tabs). Page statuses come from the team QA document (`team-testing-doc.docx`, Microsoft-agent-framework (Python)); pages it does not cover were set by the owner, or from probes (Components and surfaces; #1 and #7 to #11, 2026-12-28). Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.93.2 (`@copilotkit/core` 1.93.1), `@ag-ui/client` 1.0.8, `@angular/core` 22.3.4 · `agent-framework-ag-ui` 1.9.0, `agent-framework-core` 1.29.0, `agent-framework-openai` 1.19.1, FastAPI / uvicorn, model gpt-6-luna · Node 24.21.0, npm 12, Python 3.13 (uv) · Microsoft Windows 11 · docs snapshot unchanged on 2026-12-28 · Components and surfaces pages (`frontend-genui/`, the page's install step): `@copilotkit/angular` 0.7.0, `@copilotkit/runtime` 1.91.0 (`@copilotkit/core` 1.91.0), `@ag-ui/client` 1.0.5, `@angular/core` 22.3.2, zod 4.6.7, docs read 2026-12-07. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `ng serve` and normal use of the page)

### [Agent Read-Only Context](https://docs.copilotkit.ai/angular/ms-agent-python/shared-state/agent-readonly)
**#1 The agent does not use the read-only context.**
- **Doc:** "Use agent context when the application owns a value and the agent only reads it" (`connectAgentContext`, `CopilotKitAgentContext`). No backend step is shown.
- **Result:** the run carries both entries (Ada / Europe/London, record-42), but the quickstart agent answers "I can't determine your name, timezone, or which record is selected" (probes 2026-12-28: 0 of 2 pass). `agent-framework-ag-ui` 1.9.0 hands AG-UI context only to its A2UI runner, never to the model.
- **Confirmed by harness:** the same page sent to the Readables page's `ContextAwareAgent` (`/readables`) answers "Your name is Ada, your timezone is Europe/London, and record-42 is selected." The page does not mention or link that agent.

### [Shared State](https://docs.copilotkit.ai/angular/ms-agent-python/shared-state)
**#7 The agent never sees the state written with `agent.setState`.**
- **Doc:** "Click **Mark high priority**, then ask the agent for the current priority. It answers "high"."
- **Result:** the panel shows "Priority: high" and the run carries `state: {"priority":"high"}`, but the agent answers "I don't see a priority setting in this conversation" (probes 2026-12-28: 0 of 2 pass). `agent-framework-ag-ui` 1.9.0 gives state to the model only when the agent has a `state_schema`; the page shows no backend code and never says so.

### [Tool Call Rendering](https://docs.copilotkit.ai/angular/ms-agent-python/generative-ui/tool-rendering)
**#8 The weather card shows the app's HTML: `/api/weather` is never provided.**
- **Doc:** the handler calls ``fetch(`/api/weather?city=...`)``; "The weather card shows "Loading weather for Paris", then the city and the tool result."
- **Result:** the card renders "Paris" followed by `<!doctype html> <html lang="en"> ...` (the dev server's `index.html`), and the agent says "the weather service returned an error page" (probes 2026-12-28: 0 of 2 pass). The page never says the reader must build this endpoint. The server-side variant (`registerRenderToolCall`) has no Microsoft Agent Framework `getWeather` tool either.

### [A2UI](https://docs.copilotkit.ai/angular/ms-agent-python/generative-ui/a2ui)
**#9 The agent never gets the catalog schema, so its UI is rejected.**
- **Doc:** "By default, CopilotKit includes the catalog schema in agent context." and "The chat renders that component from your catalog."
- **Error:** "Couldn't generate the UI" in the chat on every run; `render_a2ui` returns `a2ui_render_failed`, e.g. `Component type 'FlightCard' is not in the catalog`, `Component 'Card' (index 0) is missing required prop 'child'`. After retries a plain Card sometimes appears, never the page's Airport / AirlineBadge / PriceTag (probes 2026-12-28: 0 of 2 pass).
- **Cause:** the schema is sent in the run's context, which the quickstart agent does not pass to its model (as in #1). The page shows no Microsoft Agent Framework step.
- **Confirmed by harness:** sent to the Readables page's `ContextAwareAgent`, the page's flight components render with no error (2 of 2).

### [Pausing the Agent for Input](https://docs.copilotkit.ai/angular/ms-agent-python/human-in-the-loop/useInterrupt)
**#10 No agent that pauses is shown, so the interrupt UI never appears.**
- **Doc:** "When the backend agent pauses for input, `injectInterrupt` gives you a typed controller" and `injectInterrupt<ReviewRequest>("default")`.
- **Result:** the quickstart's `default` agent never interrupts; it answers in text and the panel stays empty (probes 2026-12-28: 0 of 2 pass). The page shows no Microsoft Agent Framework code that pauses, nor how to send `title` / `choices`.

### [Headless Interrupts](https://docs.copilotkit.ai/angular/ms-agent-python/human-in-the-loop/headless)
**#11 The `ticketing` agent is never shown or registered, and nothing interrupts.**
- **Doc:** "When the backend agent emits an AG-UI interrupt" and `injectAgentStore("ticketing")`.
- **Result:** no page gives a `ticketing` agent. With the id mapped to the quickstart agent (CHANGED in `frontend/server.ts`) the page loads, but the agent never pauses and Approve / Reject never appear (probes 2026-12-28: 0 of 2 pass).

### [Readables](https://docs.copilotkit.ai/angular/ms-agent-python/agent-app-context)
**#2 The page's frontend code is React, not Angular.**
- **Doc:** "Add the data to the Copilot": `YourComponent.tsx` with `"use client"`, `import { useAgentContext } from "@copilotkit/react-core/v2"`, `import { useState } from "react"` and JSX. No Angular code is given on the page.
- **Error:** `npx tsc -p doc-verbatim/readables/tsconfig.json` (from `frontend/`): `TS2307: Cannot find module '@copilotkit/react-core/v2'`, `TS2307: Cannot find module 'react'`, `TS17004: Cannot use JSX unless the '--jsx' flag is provided`.
- **Confirmed by harness:** the verbatim Python `ContextAwareAgent` (`backend/agents/readables_agent.py`) is served at `/readables`; the Angular side exists only as a HARNESS stand-in (`connectAgentContext`, `features/readables/colleagues-chat.component.ts`).

### [Sub-agents](https://docs.copilotkit.ai/angular/ms-agent-python/multi-agent/subagents)
**#3 The Angular delegation log is a fragment, and every sub-agent call fails.**
- **Doc:** `_invoke_sub_agent_async` raises "sub-agent '...' is not registered; call create_subagents_agent(...) first", but `create_subagents_agent` and the supervisor `Agent` that exposes `research_agent` / `writing_agent` / `critique_agent` are in no snippet, only in the Code tab's `subagents_agent.py`. The Angular snippet calls `readDelegations(...)` and `registerRenderToolCall(subAgentRendererConfig(name))` with `SubAgentName`, `this.agentId` and `this.feature`, none of them defined.
- **Result:** the Angular snippet doesn't compile as given, so the delegation log has to be written by hand.
- **Error (backend):** with the Code tab's `subagents_agent.py` verbatim, the log's first entry is `research_agent · failed`: `ChatClientException: ... <asyncio.locks.Event object ...> is bound to a different event loop`, or the run hangs on the first sub-agent; no sub-agent ever returned (3 runs, 2027-01-01). `_invoke_sub_agent` uses `asyncio.run` in a worker thread on the supervisor's chat client.
- **Harness:** the delegation log in `features/subagents/subagents-chat.component.ts` is hand-written; the verbatim snippet is in `frontend/doc-verbatim/multi-agent-subagents/`.

### [Components and surfaces](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components) (and Surfaces, Catalogs, Standard catalog, State and actions, Theming, Transports, Markdown mode, Adopt from A2UI)
**#4 No Microsoft Agent Framework agent is given; the quickstart agent never sees the `render_ui` guide, so nothing renders.**
- **Doc:** step 2 "Add the runtime and an agent" shows only a TanStack `BuiltInAgent` (`convertInputToTanStackAI`, `openaiText("gpt-6-luna")`). "Already have CopilotKit running? Do step 3 only. ... Your agent must pass the run's tools and context to its model, as in step 2. For a LangChain Python agent, add `CopilotKitMiddleware`." Transports and Markdown mode say the same; no page shows how for Microsoft Agent Framework.
- **Result:** on the quickstart agent (`backend/agent_server.py` `/default`) each run carries `render_ui` and one context entry, "Generative UI guide: available components, functions, targets, and how to call render_ui." (97,355 chars). `agent-framework-ag-ui` 1.8.1 hands AG-UI context only to its A2UI runner, so the model never gets the guide. The page's prompt "Compare the Starter, Team, and Enterprise plans in a table" gets a text question back; an explicit table prompt ends with no reply and no surface (2 of 2 runs). Without the guide the model guesses the call shape, e.g. `render_ui({"target":"chat","operations":[{"op":"render","component":{"type":"Card","children":[{"type":"Slider",...}]}}]})`, and the runtime rejects it: `{"status":"rendered","applied":0,"calls":0,"rejected":[{"index":0,"reason":"operation needs \"version\":\"1.0\""}]}` (Inspector, Agent tab). Nothing renders on any of the 9 pages (probes 2026-12-07).
- **Only the guide is missing:** a prompt that spells out the whole `render_ui` call (target and A2UI v1.0 operations; the `a2ui` fence on Markdown mode) renders on all 9 pages on the quickstart agent (probes 2026-12-08). A bound prop (`inCart`) or an event (`onAddToCart`) in the call is rejected ("unknown prop"), which the guide would tell the model. No reader writes A2UI JSON into a prompt, so this is not a way round it.
- **Fix (in the harness, as on AG2 and Deep Agents):** `frontend-genui/server.ts` binds `/genui` (`backend/agents/genui_agent.py`) instead of `/default`: the Readables page's `ContextAwareAgent` (context entries into a system message) with step 2's system prompt. All 9 pages then render (probes 2026-12-28: 2 of 2 on seven pages, State and actions 4 of 4, Markdown mode 5 of 6; the miss was a plain-text answer), so they are ✅. The page's own prompt still gets "Which product or service's Starter, Team, and Enterprise plans do you mean?" (3 of 3 runs).
- For the docs: in the "Do step 3 only" path, say that a Microsoft Agent Framework agent must pass the context on, and show or link this code.

### [Surfaces](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/surfaces)
**#5 "show me cheap running shoes" needs a product tool that no page gives.**
- **Doc:** "Now 'show me cheap running shoes' swaps the row"; the `ProductCard` of `shopUI` says "One product. Copy every value from a product of a tool result." No page shows a product tool.
- **Result:** even on `/genui` (#4): "I can't access a shoe catalog in this chat. What's your budget, and where are you shopping?", and the row stays. With the products written into the prompt, the `featured` target renders the ProductGrid.

### [Components and surfaces](https://docs.copilotkit.ai/ms-agent-python/generative-ui/components) (install step)
**#6 The optional `npm install chart.js maplibre-gl lucide` breaks the install.**
- **Doc:** "optional: `npm install chart.js maplibre-gl lucide`" (no versions).
- **Error:** it installs lucide 1.88.0 and maplibre-gl 6.x, but `@copilotkit/angular` 0.7.0 declares `peerOptional lucide@"^0.525.0"` and `maplibre-gl@"^5.0.0"`; `npm install` / `npm ci` fail with ERESOLVE ("Conflicting peer dependency: lucide@0.525.0"). The CI run of 2026-12-11 failed at npm install for this reason.
- **Harness:** `lucide@^0.525.0`, `maplibre-gl@^5.24.1` in `frontend-genui/package.json` (same decision as the Vue `maplibre-gl` pin).

## Minor notes

- Quickstart: the "Connect the selected agent backend" step shows no Microsoft Agent Framework code; the linked Copilot Runtime guide has none either (the harness uses the MS Agent Framework quickstart's Python `main.py`).
- Quickstart: as published, `add_agent_framework_fastapi_endpoint(app=app, agent=agent, path="/")` fails at startup with `agent-framework-ag-ui` 1.8.1 ("AG-UI endpoint authorization must be explicit ... or declare single_user=True"); `single_user=True` fixes it.
- Quickstart: `HttpAgent` comes from `@ag-ui/client`, which the install step never adds.
- Headless UI: the verbatim headless chat fails `ng serve` with today's packages (`TS2739: Type 'AbstractAgent' is missing ... _threadId, _maxEnforcedEntries, maxEnforcedEntries` at `runAgent`): `@copilotkit/angular` 0.6.0 pins `@ag-ui/client` 1.0.2 while `@copilotkit/core` 1.90 (pulled by `@copilotkit/runtime`) uses 1.0.5, so two `AbstractAgent` types meet. CHANGED: `"overrides": { "@ag-ui/client": "1.0.5" }` in `frontend-headless/package.json` (one shared copy); the doc code is unchanged and builds. The page still runs alone in `frontend-headless/` (4801). The team QA document marks the page ✅.
- Prebuilt Components: the page's `AppComponent` mounts `copilot-popup` and `copilot-sidebar` together; both launchers sit on the same spot.
- Prebuilt Components, Headless Threads: `agentId="support"` is used without saying it must be registered in the runtime.
- Frontend Tools: no imports; `BackgroundToolArgs` and `resolveGradient` are never defined.
- Components as Tools: no imports and no host component.
- Human-in-the-loop: the page never says where `ApprovalToolsService` is provided.
- WebMCP: `searchOrders` is never defined (TS2304).
- WebMCP: "Expose every tool" (page rewritten 2026-12-11) shows the `webmcp: false` example as a React-style `useFrontendTool({...})` call on the Angular page; Angular has `registerFrontendTool`. `deleteOrder` is never defined.
- MCP Apps, Open Generative UI, Catalogs, Standard catalog, Markdown mode, Adopt from A2UI: `runtimeUrl: "/api/copilotkit"` assumes a same-origin runtime the Angular setup doesn't have (Components and surfaces' own Angular step uses `http://localhost:8200/api/copilotkit`).
- Threads Drawer, Headless Threads: the pages never say the list needs a CopilotKit Intelligence runtime or where its key goes.
- Sub-agents: the "State streaming" link (`/angular/ms-agent-python/shared-state/streaming`) redirects to Shared State; there is no streaming page for Angular.
- A2UI: the page says a catalog is required, but `productCatalog` is never defined, `fixedDefinitions` uses an undefined `dynamicString` and has no imports, and no Angular component is shown for any entry. ADDED: `productCatalog` (`features/a2ui/a2ui-catalog.ts`), built with `createAngularCatalog` from the page's `fixedDefinitions` with one minimal component per entry, `dynamicString = DynamicStringSchema`, `z` from the Zod 3 copy `@copilotkit/angular` uses (the app's Zod 4 schemas fail `A2UICatalogDefinitions`), and the page's provider (`features/a2ui/app.config.ts`) applied at the app root on the demo URL (`src/main.ts`).
- Readables: the Python tab is an excerpt; `create_agent(chat_client)` is never called or served.
- Surfaces: `Product` is never defined (`TS2304: Cannot find name 'Product'` under `ng serve`), and `./product-row.component` and `./shop-ui` are never shown (`shopUI` is on Catalogs). ADDED: `product.ts`, `product-row.component.ts`, Catalogs' `shop-ui.ts`.
- State and actions: `CartStore` (`./cart.store`, `items()` / `addItem()`) is never shown. ADDED: a signal store.
