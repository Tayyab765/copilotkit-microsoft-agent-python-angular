# ADDED (FINDINGS.md #7): the agent for the Shared State page. The Angular page shows no backend code, and the
# quickstart agent never sees the state written with agent.setState. The React page of the same docs gives the
# missing step (docs.copilotkit.ai/ms-agent-python/shared-state, "Declare the state with state_schema"): "Pass a
# state_schema to AgentFrameworkAgent ... Without a state_schema, the agent never sees those writes."
# STATE_SCHEMA holds the fields of the Angular page's WorkspaceState. Served at /shared-state (agent_server.py).
from agent_framework import Agent, BaseChatClient
from agent_framework_ag_ui import AgentFrameworkAgent

STATE_SCHEMA: dict[str, object] = {
    "notes": {"type": "array", "items": {"type": "string"}},
    "priority": {"type": "string", "enum": ["low", "normal", "high"]},
}


def create_shared_state_agent(chat_client: BaseChatClient) -> AgentFrameworkAgent:
    base_agent = Agent(
        name="shared_state_agent",
        instructions="You are a helpful assistant.",  # the quickstart agent's instructions
        client=chat_client,
    )
    return AgentFrameworkAgent(
        agent=base_agent,
        name="SharedStateAgent",
        description="Assistant that sees the shared state the UI writes.",
        state_schema=STATE_SCHEMA,
        require_confirmation=False,
    )
