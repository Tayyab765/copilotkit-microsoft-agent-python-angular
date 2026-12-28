# HARNESS: the Angular quickstart (docs.copilotkit.ai/angular/ms-agent-python/quickstart, "Connect the
# selected agent backend") shows no Microsoft Agent Framework code: it links the Copilot Runtime guide,
# which has no Python agent or server command either. This server is the Microsoft Agent Framework
# quickstart's Python main.py (docs.copilotkit.ai/ms-agent-python/quickstart, lines marked "doc"),
# serving one AG-UI endpoint per agent so each Angular page reaches its agent through Copilot Runtime.
from __future__ import annotations  # doc
import os  # doc
import uvicorn  # doc
from agent_framework import Agent  # doc
from agent_framework.openai import OpenAIChatClient  # doc
from agent_framework.ag_ui import add_agent_framework_fastapi_endpoint  # doc
from azure.identity import DefaultAzureCredential  # doc
from dotenv import load_dotenv  # doc
from fastapi import FastAPI  # doc
from fastapi.middleware.cors import CORSMiddleware  # HARNESS: allow Introduction page browser probe (/openapi.json)

from agents.readables_agent import create_agent as create_readables_agent  # CHANGED: Readables page agent (verbatim file)
from agents.subagents_agent import create_subagents_agent  # CHANGED: Sub-agents page agent (verbatim file)
from agents.shared_state_agent import create_shared_state_agent  # ADDED: Shared State page agent (FINDINGS.md #7)
from agents.genui_agent import create_genui_agent  # ADDED: agent for the Components and surfaces pages (FINDINGS.md #4)

load_dotenv()  # doc


def _build_chat_client():  # doc
    if os.getenv("AZURE_OPENAI_ENDPOINT"):
        azure_api_key = os.getenv("AZURE_OPENAI_API_KEY")
        return OpenAIChatClient(
            model=os.getenv("AZURE_OPENAI_CHAT_DEPLOYMENT_NAME", "gpt-6-luna"),
            api_key=azure_api_key,
            credential=None if azure_api_key else DefaultAzureCredential(),
            azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT"),
        )
    if os.getenv("OPENAI_API_KEY"):
        return OpenAIChatClient(
            model=os.getenv("OPENAI_CHAT_MODEL_ID", "gpt-6-luna"),
            api_key=os.getenv("OPENAI_API_KEY"),
        )
    raise RuntimeError(
        "Set AZURE_OPENAI_ENDPOINT (uses az login unless AZURE_OPENAI_API_KEY is set) or OPENAI_API_KEY."
    )


chat_client = _build_chat_client()  # doc

agent = Agent(  # doc
    name="MyAgent",
    instructions="You are a helpful assistant.",
    client=chat_client,
)

app = FastAPI(title="Microsoft Agent Framework - Quickstart")  # doc
app.add_middleware(  # HARNESS: allow browser connection check from Angular dev server (localhost:4800)
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)
# CHANGED: one endpoint per agent (doc: the single agent at path="/"). `default` serves the quickstart and
# every guide page whose doc shows no agent of its own; Copilot Runtime (frontend/server.ts) binds each path.
# CHANGED: single_user=True on each endpoint. As published, add_agent_framework_fastapi_endpoint(app, agent, path)
# fails at startup with agent-framework-ag-ui 1.8: "AG-UI endpoint authorization must be explicit ... or declare
# single_user=True" (FINDINGS.md minor notes; the team doc notes the same).
add_agent_framework_fastapi_endpoint(app=app, agent=agent, path="/default", single_user=True)
add_agent_framework_fastapi_endpoint(app=app, agent=create_subagents_agent(chat_client), path="/subagents", single_user=True)  # CHANGED: Sub-agents page
add_agent_framework_fastapi_endpoint(app=app, agent=create_readables_agent(chat_client), path="/readables", single_user=True)  # CHANGED: Readables page
# ADDED: A2UI page. CopilotKit sends the catalog schema in the run's context, which the quickstart agent never passes
# to its model (FINDINGS.md, A2UI). The Readables page's ContextAwareAgent (agents/readables_agent.py) does.
add_agent_framework_fastapi_endpoint(app=app, agent=create_readables_agent(chat_client), path="/a2ui", single_user=True)
add_agent_framework_fastapi_endpoint(app=app, agent=create_shared_state_agent(chat_client), path="/shared-state", single_user=True)  # ADDED: Shared State page (state_schema)
add_agent_framework_fastapi_endpoint(app=app, agent=create_genui_agent(chat_client), path="/genui", single_user=True)  # ADDED: Components and surfaces pages (frontend-genui/server.ts)


@app.get("/health")  # CHANGED: readiness check for start-all.sh / CI
async def health() -> dict[str, str]:
    return {"status": "ok"}


if __name__ == "__main__":  # doc
    # CHANGED: port 8801 (doc: 8000, QA-RULES §4); no reload (CI runs it in the background)
    uvicorn.run("agent_server:app", host="0.0.0.0", port=int(os.environ.get("PORT", "8801")))
