# Backend: Microsoft Agent Framework over AG-UI

The agent server of the harness: `agent_server.py` (FastAPI) serves one AG-UI endpoint per agent with
`add_agent_framework_fastapi_endpoint`, on port 8801 (the doc uses 8000).

| File | What |
|---|---|
| `agent_server.py` | The Microsoft Agent Framework quickstart's Python `main.py` (lines marked `# doc`; docs.copilotkit.ai/ms-agent-python/quickstart). The Angular quickstart shows no backend (FINDINGS.md minor notes). Endpoints: `/default` (quickstart and guide pages), `/subagents`, `/readables`, all `single_user=True`; `GET /health` for `start-all.sh` and CI. |
| `agents/subagents_agent.py` | The Sub-agents page's agent, verbatim; the supervisor and `create_subagents_agent` come from the page's Code tab (FINDINGS.md #3). |
| `agents/readables_agent.py` | The Readables page's `main.py (excerpt)`, verbatim (FINDINGS.md #2). |

## Run

```bash
cp .env.example .env      # set OPENAI_API_KEY
uv sync
uv run --env-file .env python agent_server.py
```

`bash ../start-all.sh` starts it together with the runtime and the Angular apps.
