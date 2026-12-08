# ADDED (evidence only, FINDINGS.md Components and surfaces): the Components and surfaces pages give no Microsoft
# Agent Framework agent. They say "Your agent must pass the run's tools and context to its model, as in step 2" and
# show only a TanStack BuiltInAgent (and CopilotKitMiddleware for LangChain). The quickstart agent (/default) gets
# the render_ui tool but drops the AG-UI context that holds the render_ui guide. This agent is the Readables page's
# ContextAwareAgent (context entries -> a system message, agents/readables_agent.py, verbatim) with the system prompt
# of the page's step-2 agent. The demos run on /default; this endpoint (/genui) is used only to show what was missing.
from agent_framework import Agent, BaseChatClient
from agent_framework_ag_ui import AgentFrameworkAgent

from agents.readables_agent import ContextAwareAgent


def create_genui_agent(chat_client: BaseChatClient) -> AgentFrameworkAgent:
    base_agent = Agent(
        name="genui_agent",
        # doc: step 2's systemPrompts[0], https://docs.copilotkit.ai/ms-agent-python/generative-ui/components
        instructions="You are a helpful assistant. When a visual answer helps, render it with generative UI.",
        client=chat_client,
    )
    return ContextAwareAgent(
        agent=base_agent,
        name="GenerativeUIEvidenceAgent",
        description="Quickstart agent plus the run's context entries and the page's system prompt.",
        require_confirmation=False,
    )
