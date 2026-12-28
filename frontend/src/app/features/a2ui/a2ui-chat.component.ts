/**
 * A2UI demo host. ADDED: the page shows no chat. The page's provider (a2ui/app.config.ts) is applied at the
 * app root by src/main.ts on this URL, with an ADDED `productCatalog` (a2ui-catalog.ts, built from the page's
 * `fixedDefinitions`); the runtime has `a2ui: {}` (frontend/server.ts). The page's web-components snippet uses
 * `AcmeBadge` and `PanelComponent`, never defined: kept verbatim in frontend/doc-verbatim/a2ui/.
 * https://docs.copilotkit.ai/angular/ms-agent-python/generative-ui/a2ui
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-a2ui-chat',
  imports: [CopilotChat],
  template: `<div style="height: 100%"><copilot-chat /></div>`,
})
export class A2uiChatComponent {}
