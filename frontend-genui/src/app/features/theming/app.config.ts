// doc: Theming, "What is this?", Angular tab, src/app/app.config.ts: the provideGenerativeUI call, verbatim.
// The page shows only that call; the imports, provideCopilotKit and the ApplicationConfig are ADDED (main page step 3).
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/theming
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is a fragment
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: the snippet is a fragment
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED: the snippet is a fragment

export const appConfig: ApplicationConfig = { // ADDED: the snippet is a fragment
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8802/api/copilotkit" }), // ADDED: main page step 3 (runtime on 8802)
    provideGenerativeUI({
      ui: standardUI,
      theme: {
        "--a2ui-color-accent": "#d97706",
        "--a2ui-font-family": "Inter, sans-serif",
        "--a2ui-radius-md": "10px",
      },
    }),
  ],
}; // ADDED
