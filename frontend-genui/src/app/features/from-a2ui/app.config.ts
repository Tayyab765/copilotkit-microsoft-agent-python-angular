// doc: Adopt from A2UI, "Before and after", Angular tab, "After": the two provider calls, verbatim except the runtime
// URL. The imports and the ApplicationConfig around them are ADDED. The runtime "after" (no a2ui option) is
// frontend-genui/server.ts.
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/from-a2ui
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is a fragment
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { appUI } from "./app-ui"; // ADDED

export const appConfig: ApplicationConfig = { // ADDED: the snippet is a fragment
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8802/api/copilotkit" }), // CHANGED: doc "/api/copilotkit" (relative; ng serve has no proxy, runtime on 8802)
    provideGenerativeUI({ ui: appUI }),
  ],
}; // ADDED
