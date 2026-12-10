// doc: Markdown mode, "Turn it on", Angular tab, src/app/app.config.ts, verbatim except the runtime URL. The page
// shows the imports and the `providers` array; the ApplicationConfig around it is ADDED.
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/markdown-mode
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is a fragment
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = { // ADDED: the snippet is a fragment
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8802/api/copilotkit" }), // CHANGED: doc "/api/copilotkit" (relative; ng serve has no proxy, runtime on 8802)
    provideGenerativeUI({ ui: standardUI, transport: "markdown" }),
  ],
}; // ADDED
