/**
 * ADDED: Copilot Runtime for the Components and surfaces pages (frontend-genui/, ng serve 4382).
 * docs.copilotkit.ai/ms-agent-python/generative-ui/components, step 2 "Add the runtime and an agent", Angular tab:
 * the shape is that server.ts (createCopilotNodeListener on node:http, cors: true). The page's agent is a TanStack
 * BuiltInAgent, not Microsoft Agent Framework; the page says "Already have CopilotKit running? Do step 3 only", so
 * this runtime binds the quickstart's Microsoft Agent Framework agent instead, as frontend/server.ts does
 * (HttpAgent -> backend/agent_server.py /default). The page's own server.ts is kept verbatim in
 * doc-verbatim/components/server.ts.
 * Own process (not frontend/server.ts on 8590) because the page's install step gets @copilotkit/runtime 1.91,
 * whose generative UI middleware adds render_ui; the main frontend pins 1.85.
 * Ports: runtime 8592 (doc: 8200), agent 8591 (doc: 8000). Override with PORT / AGENT_URL.
 */
import { createServer } from "node:http";
import { CopilotRuntime, InMemoryAgentRunner } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { HttpAgent } from "@ag-ui/client";

const agentUrl = process.env["AGENT_URL"] ?? "http://localhost:8591/default"; // CHANGED: MS Agent Framework quickstart agent (doc: TanStack BuiltInAgent)

const runtime = new CopilotRuntime({
  agents: { default: new HttpAgent({ url: agentUrl }) },
  runner: new InMemoryAgentRunner(),
});

const port = Number(process.env["PORT"] ?? 8592); // CHANGED: harness port 8592 (doc: 8200)

createServer(
  createCopilotNodeListener({ runtime, basePath: "/api/copilotkit", cors: true }),
).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
  console.log(`Microsoft Agent Framework agent: ${agentUrl}`);
});
