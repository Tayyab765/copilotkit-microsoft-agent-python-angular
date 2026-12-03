/**
 * HARNESS: Readables demo host (https://docs.copilotkit.ai/angular/ms-agent-python/agent-app-context).
 * The page's only frontend snippet is React (`useAgentContext` from @copilotkit/react-core/v2, `useState`,
 * JSX), kept verbatim in doc-verbatim/readables/YourComponent.tsx: it cannot run in an Angular app
 * (FINDINGS.md #2). Below, ADDED: the same colleagues context registered with the Angular API
 * (`connectAgentContext`, as on the Agent Read-Only Context page), so the page's Python agent
 * (backend/agents/readables_agent.py, verbatim, served at /readables) can be exercised.
 */
import { Component, signal } from '@angular/core';
import { CopilotChat, connectAgentContext } from '@copilotkit/angular';

@Component({
  selector: 'app-colleagues-chat',
  imports: [CopilotChat],
  template: `
    <div style="display: flex; height: 100%; gap: 1rem">
      <section style="width: 20rem; overflow-y: auto; padding: 1rem">
        <h3 style="font-weight: 600">Colleagues</h3>
        <ul>
          @for (c of colleagues(); track c.id) {
            <li>{{ c.name }}: {{ c.role }}</li>
          }
        </ul>
      </section>
      <div style="flex: 1; min-width: 0">
        <copilot-chat agentId="readables" />
      </div>
    </div>
  `,
})
export class ColleaguesChatComponent {
  // ADDED: the doc's sample data (YourComponent.tsx), as a signal instead of useState
  readonly colleagues = signal([
    { id: 1, name: 'John Doe', role: 'Developer' },
    { id: 2, name: 'Jane Smith', role: 'Designer' },
    { id: 3, name: 'Bob Wilson', role: 'Product Manager' },
  ]);

  constructor() {
    // ADDED: Angular stand-in for the doc's useAgentContext({ description, value: colleagues })
    connectAgentContext(() => ({
      description: "The current user's colleagues",
      value: JSON.stringify(this.colleagues()),
    }));
  }
}
