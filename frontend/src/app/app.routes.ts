import { Routes } from '@angular/router';

import { AppChrome } from './components/app-chrome';
import { appConfig as mcpAppsConfig } from './features/mcp-apps/app.config'; // HARNESS: MCP Apps page provider, route-scoped
import { appConfig as a2uiConfig } from './features/a2ui/app.config'; // HARNESS: A2UI page provider, route-scoped
import { appConfig as openGenUiConfig } from './features/open-generative-ui/app.config'; // HARNESS: Open Generative UI page provider, route-scoped

/**
 * Doc routes render inside the sidebar chrome; demo routes render outside it,
 * so a demo can be screen-recorded with no page furniture. Paths here mirror
 * `src/app/lib/nav-config.ts`.
 */
export const routes: Routes = [
  // Chrome-free IDE Simulator.
  // HARNESS: demo routes for WebMCP, Authentication, Sub-agents, Native generative UI.
  // HARNESS: Shared State / HITL / interrupt / WebMCP / Sub-agents demos.
  { path: 'webmcp/demo', loadComponent: () => import('./pages/demos').then((m) => m.WebmcpChatDemo) },
  { path: 'readables/demo', loadComponent: () => import('./pages/demos').then((m) => m.ReadablesDemo) }, // HARNESS: Readables page
  { path: 'multi-agent-subagents/demo', loadComponent: () => import('./pages/demos').then((m) => m.SubagentsDemo) },
  { path: 'agent-readonly/demo', loadComponent: () => import('./pages/demos').then((m) => m.AgentReadonlyDemo) },
  { path: 'use-interrupt/demo', loadComponent: () => import('./pages/demos').then((m) => m.UseInterruptDemo) },
  { path: 'headless-interrupts/demo', loadComponent: () => import('./pages/demos').then((m) => m.HeadlessInterruptsDemo) },
  // HARNESS: chat UI / threads / inspector / auth pages, pages/demos-ui.ts.
  { path: 'prebuilt-components/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.PrebuiltComponentsDemo) },
  { path: 'multimodal-attachments/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.MultimodalAttachmentsDemo) },
  { path: 'voice/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.VoicePageDemo) },
  { path: 'clf-css/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.ClfCssDemo) },
  { path: 'clf-slots/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.ClfSlotsDemo) },
  { path: 'clf-headless-ui/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.ClfHeadlessUiDemo) },
  { path: 'threads-drawer/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.ThreadsDrawerDemo) },
  { path: 'headless-threads/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.HeadlessThreadsDemo) },
  { path: 'inspector/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.InspectorPageDemo) },
  { path: 'auth/demo', loadComponent: () => import('./pages/demos-ui').then((m) => m.AuthPageDemo) },
  // HARNESS: Frontend Tools + Generative UI pages, pages/demos-genui.ts. MCP Apps and
  // Open Generative UI take the page's own app.config.ts providers on their route.
  { path: 'frontend-tools/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.FrontendToolsDemo) },
  { path: 'gen-ui-tool-based/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiToolBasedDemo) },
  { path: 'gen-ui-tool-rendering/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiToolRenderingDemo) },
  { path: 'a2ui/demo', providers: a2uiConfig.providers, loadComponent: () => import('./pages/demos-genui').then((m) => m.A2uiPageDemo) },
  { path: 'mcp-apps/demo', providers: mcpAppsConfig.providers, loadComponent: () => import('./pages/demos-genui').then((m) => m.McpAppsDemo) },
  { path: 'open-generative-ui/demo', providers: openGenUiConfig.providers, loadComponent: () => import('./pages/demos-genui').then((m) => m.OpenGenerativeUiDemo) },
  // HARNESS: Components and surfaces pages: demos run in frontend-genui/ (:4802); these routes forward there.
  { path: 'gen-ui-components/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-surfaces/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-catalogs/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-standard-catalog/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-state-actions/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-theming/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-transports/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-markdown-mode/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  { path: 'gen-ui-from-a2ui/demo', loadComponent: () => import('./pages/demos-genui').then((m) => m.GenUiDemoForward) },
  {
    path: 'ide',
    loadComponent: () =>
      import('./pages/ide-view.component').then((m) => m.IdeViewComponent),
  },

  // Chrome-free demos.
  {
    path: 'quickstart/demo',
    loadComponent: () => import('./pages/demos').then((m) => m.QuickstartDemo),
  },
  {
    path: 'human-in-the-loop/demo',
    loadComponent: () => import('./pages/demos').then((m) => m.HitlDemo),
  },
  {
    path: 'shared-state/demo',
    loadComponent: () => import('./pages/demos').then((m) => m.SharedStateDemo),
  },

  // Doc routes, inside the sidebar chrome.
  {
    path: '',
    component: AppChrome,
    children: [
      { path: '', loadComponent: () => import('./pages/introduction') },
      { path: 'quickstart', loadComponent: () => import('./pages/quickstart') },
      { path: 'shared-state', loadComponent: () => import('./pages/doc-view'), data: { title: 'Shared State', docPath: 'shared-state', demo: '/shared-state/demo', sources: ['src/app/features/shared-state/workspace.component.ts'] } },
      { path: 'agent-readonly', loadComponent: () => import('./pages/doc-view'), data: { title: 'Agent Read-Only Context', docPath: 'shared-state/agent-readonly', demo: '/agent-readonly/demo', sources: ['src/app/features/shared-state/account-context.component.ts', 'src/app/features/shared-state/selection-context.component.ts'] } },
      { path: 'human-in-the-loop', loadComponent: () => import('./pages/doc-view'), data: { title: 'HITL Overview', docPath: 'human-in-the-loop', demo: '/human-in-the-loop/demo', sources: ['src/app/features/hitl/approval-card.component.ts', 'src/app/features/hitl/approval-tools.service.ts'] } },
      { path: 'use-interrupt', loadComponent: () => import('./pages/doc-view'), data: { title: 'Pausing the Agent for Input', docPath: 'human-in-the-loop/useInterrupt', demo: '/use-interrupt/demo', sources: ['src/app/features/hitl/interrupt-panel.component.ts'] } },
      { path: 'headless-interrupts', loadComponent: () => import('./pages/doc-view'), data: { title: 'Headless Interrupts', docPath: 'human-in-the-loop/headless', demo: '/headless-interrupts/demo', sources: ['src/app/features/hitl/ticket-approval.component.ts'] } },
      { path: 'webmcp', loadComponent: () => import('./pages/doc-view'), data: { title: 'WebMCP', docPath: 'webmcp', demo: '/webmcp/demo', sources: ['src/app/features/webmcp/order-search.component.ts'] } },
      { path: 'readables', loadComponent: () => import('./pages/doc-view'), data: { title: 'Readables', docPath: 'agent-app-context', demo: '/readables/demo', sources: ['doc-verbatim/readables/YourComponent.tsx', 'src/app/features/readables/colleagues-chat.component.ts', '../backend/agents/readables_agent.py'] } },
      { path: 'multi-agent-subagents', loadComponent: () => import('./pages/doc-view'), data: { title: 'Sub-Agents', docPath: 'multi-agent/subagents', demo: '/multi-agent-subagents/demo', sources: ['src/app/features/subagents/subagents-chat.component.ts'] } },
      { path: 'prebuilt-components', loadComponent: () => import('./pages/doc-view'), data: { title: 'Prebuilt Components', docPath: 'prebuilt-components', demo: '/prebuilt-components/demo', sources: ['src/app/features/chat-ui/support-chat.component.ts', 'src/app/features/chat-ui/popup-sidebar.component.ts'] } },
      { path: 'multimodal-attachments', loadComponent: () => import('./pages/doc-view'), data: { title: 'Multimodal Attachments', docPath: 'multimodal-attachments', demo: '/multimodal-attachments/demo', sources: ['src/app/features/attachments/media-chat.component.ts'] } },
      { path: 'voice', loadComponent: () => import('./pages/doc-view'), data: { title: 'Voice', docPath: 'voice', demo: '/voice/demo', sources: ['src/app/features/media/voice-chat.component.ts'] } },
      { path: 'clf-css', loadComponent: () => import('./pages/doc-view'), data: { title: 'CSS Customization', docPath: 'custom-look-and-feel/css', demo: '/clf-css/demo', sources: ['src/styles.css'] } },
      { path: 'clf-slots', loadComponent: () => import('./pages/doc-view'), data: { title: 'Slots', docPath: 'custom-look-and-feel/slots', demo: '/clf-slots/demo', sources: ['src/app/features/chat-ui/custom-assistant-message.component.ts', 'src/app/features/chat-ui/custom-message-chat.component.ts'] } },
      { path: 'clf-headless-ui', loadComponent: () => import('./pages/doc-view'), data: { title: 'Headless UI', docPath: 'custom-look-and-feel/headless-ui', demo: '/clf-headless-ui/demo', sources: ['../frontend-headless/src/app/features/headless/headless-chat.component.ts'] } }, // HARNESS: Headless UI isolated in frontend-headless/ (compile break)
      { path: 'threads-drawer', loadComponent: () => import('./pages/doc-view'), data: { title: 'Threads Drawer', docPath: 'prebuilt-components/copilot-threads-drawer', demo: '/threads-drawer/demo', sources: ['src/app/features/threads/conversations.component.ts'] } },
      { path: 'headless-threads', loadComponent: () => import('./pages/doc-view'), data: { title: 'Headless Threads', docPath: 'headless-threads', demo: '/headless-threads/demo', sources: ['src/app/features/threads/thread-list.component.ts', 'src/app/features/headless-threads/headless-threads-demo.component.ts'] } },
      { path: 'inspector', loadComponent: () => import('./pages/doc-view'), data: { title: 'Inspector', docPath: 'inspector', demo: '/inspector/demo', sources: ['src/styles.css', 'src/app/features/inspector/inspector-chat.component.ts'] } },
      { path: 'auth', loadComponent: () => import('./pages/doc-view'), data: { title: 'Authentication', docPath: 'auth', demo: '/auth/demo', sources: ['src/app/features/auth/auth-chat.component.ts', 'auth-runtime.ts'] } },
      { path: 'frontend-tools', loadComponent: () => import('./pages/doc-view'), data: { title: 'Frontend Tools', docPath: 'frontend-tools', demo: '/frontend-tools/demo', sources: ['src/app/features/tools/tool-feature-model.ts', 'src/app/features/tools/frontend-tools-chat.component.ts'] } },
      { path: 'gen-ui-tool-based', loadComponent: () => import('./pages/doc-view'), data: { title: 'Components as Tools', docPath: 'generative-ui/tool-based', demo: '/gen-ui-tool-based/demo', sources: ['src/app/features/gen-ui-tool-based/incident-card.component.ts', 'src/app/features/gen-ui-tool-based/tool-based-chat.component.ts'] } },
      { path: 'gen-ui-tool-rendering', loadComponent: () => import('./pages/doc-view'), data: { title: 'Tool Call Rendering', docPath: 'generative-ui/tool-rendering', demo: '/gen-ui-tool-rendering/demo', sources: ['src/app/features/gen-ui-tool-rendering/weather-card.component.ts', 'src/app/features/gen-ui-tool-rendering/tool-rendering-chat.component.ts'] } },
      { path: 'a2ui', loadComponent: () => import('./pages/doc-view'), data: { title: 'A2UI', docPath: 'generative-ui/a2ui', demo: '/a2ui/demo', sources: ['src/app/features/a2ui/app.config.ts', 'src/app/features/a2ui/a2ui-definitions.ts', 'src/app/features/a2ui/a2ui-catalog.ts', 'src/app/features/a2ui/a2ui-chat.component.ts'] } },
      { path: 'mcp-apps', loadComponent: () => import('./pages/doc-view'), data: { title: 'MCP Apps', docPath: 'generative-ui/mcp-apps', demo: '/mcp-apps/demo', sources: ['src/app/features/mcp-apps/app.config.ts'] } },
      { path: 'open-generative-ui', loadComponent: () => import('./pages/doc-view'), data: { title: 'Open Generative UI', docPath: 'generative-ui/open-generative-ui', demo: '/open-generative-ui/demo', sources: ['src/app/features/open-generative-ui/app.config.ts'] } },
      // HARNESS: Components and surfaces pages (main MS Agent Framework sidebar, Angular tabs); sources in frontend-genui/.
      { path: 'gen-ui-components', loadComponent: () => import('./pages/doc-view'), data: { title: 'Components and surfaces', docPath: 'generative-ui/components', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components', demo: '/gen-ui-components/demo', sources: ['../frontend-genui/src/app/features/components/app.config.ts', '../frontend-genui/src/app/features/components/app.ts', '../frontend-genui/server.ts', '../frontend-genui/doc-verbatim/components/server.ts'] } },
      { path: 'gen-ui-surfaces', loadComponent: () => import('./pages/doc-view'), data: { title: 'Surfaces', docPath: 'generative-ui/components/surfaces', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/surfaces', demo: '/gen-ui-surfaces/demo', sources: ['../frontend-genui/src/app/features/surfaces/featured-products.component.ts', '../frontend-genui/src/app/features/surfaces/shop-ui.ts', '../frontend-genui/src/app/features/surfaces/product-row.component.ts', '../frontend-genui/src/app/features/surfaces/product.ts', '../frontend-genui/src/app/features/surfaces/app.config.ts', '../frontend-genui/src/app/features/surfaces/app.ts'] } },
      { path: 'gen-ui-catalogs', loadComponent: () => import('./pages/doc-view'), data: { title: 'Catalogs', docPath: 'generative-ui/components/catalogs', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/catalogs', demo: '/gen-ui-catalogs/demo', sources: ['../frontend-genui/src/app/features/catalogs/shop-ui.ts', '../frontend-genui/src/app/features/catalogs/app.config.ts', '../frontend-genui/src/app/features/catalogs/app.ts'] } },
      { path: 'gen-ui-standard-catalog', loadComponent: () => import('./pages/doc-view'), data: { title: 'Standard catalog', docPath: 'generative-ui/components/standard-catalog', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/standard-catalog', demo: '/gen-ui-standard-catalog/demo', sources: ['../frontend-genui/src/app/features/standard-catalog/app-ui.ts', '../frontend-genui/src/app/features/standard-catalog/app.config.ts'] } },
      { path: 'gen-ui-state-actions', loadComponent: () => import('./pages/doc-view'), data: { title: 'State and actions', docPath: 'generative-ui/components/state-and-actions', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/state-and-actions', demo: '/gen-ui-state-actions/demo', sources: ['../frontend-genui/src/app/features/state-and-actions/shop-ui.ts', '../frontend-genui/src/app/features/state-and-actions/product-card.component.ts', '../frontend-genui/src/app/features/state-and-actions/cart-state.component.ts', '../frontend-genui/src/app/features/state-and-actions/cart-actions.component.ts', '../frontend-genui/src/app/features/state-and-actions/cart.store.ts', '../frontend-genui/src/app/features/state-and-actions/app.config.ts'] } },
      { path: 'gen-ui-theming', loadComponent: () => import('./pages/doc-view'), data: { title: 'Theming', docPath: 'generative-ui/components/theming', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/theming', demo: '/gen-ui-theming/demo', sources: ['../frontend-genui/src/app/features/theming/app.config.ts', '../frontend-genui/doc-verbatim/theming/index.html'] } },
      { path: 'gen-ui-transports', loadComponent: () => import('./pages/doc-view'), data: { title: 'Transports', docPath: 'generative-ui/components/transports', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/transports', demo: '/gen-ui-transports/demo', sources: ['../frontend-genui/src/app/features/transports/app.config.ts', '../frontend-genui/server.ts'] } },
      { path: 'gen-ui-markdown-mode', loadComponent: () => import('./pages/doc-view'), data: { title: 'Markdown mode', docPath: 'generative-ui/components/markdown-mode', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/markdown-mode', demo: '/gen-ui-markdown-mode/demo', sources: ['../frontend-genui/src/app/features/markdown-mode/app.config.ts'] } },
      { path: 'gen-ui-from-a2ui', loadComponent: () => import('./pages/doc-view'), data: { title: 'Adopt from A2UI', docPath: 'generative-ui/components/from-a2ui', docUrl: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/from-a2ui', demo: '/gen-ui-from-a2ui/demo', sources: ['../frontend-genui/src/app/features/from-a2ui/app-ui.ts', '../frontend-genui/src/app/features/from-a2ui/renderers.ts', '../frontend-genui/src/app/features/from-a2ui/app.config.ts', '../frontend-genui/server.ts'] } },
      { path: 'status', loadComponent: () => import('./pages/status') },
      { path: '**', redirectTo: '' },
    ],
  },
];
