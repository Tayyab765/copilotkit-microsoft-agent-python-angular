// shared state : shared state chat start
/**
 * HARNESS: Shared State demo host. The page's WorkspaceComponent (verbatim but for the agent id) beside one chat on the
 * same agent (the page says to scope the store to the chat's agent id, shows no chat).
 * ADDED: agent "shared-state", which declares a state_schema and so sees agent.setState; the quickstart
 * agent does not (FINDINGS.md #7, backend/agents/shared_state_agent.py).
 * https://docs.copilotkit.ai/angular/ms-agent-python/shared-state
 */

import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

import { WorkspaceComponent } from './workspace.component';

@Component({
  selector: 'app-shared-state-chat',
  imports: [CopilotChat, WorkspaceComponent],
  template: `
    <div style="display: flex; height: 100%; gap: 1rem">
      <div style="width: 20rem; overflow-y: auto; padding: 1rem">
        <app-workspace />
      </div>
      <div style="flex: 1; min-width: 0">
        <copilot-chat agentId="shared-state" />
      </div>
    </div>
  `,
})
export class SharedStateChatComponent {}
// shared state : shared state chat end
