// doc: Standard catalog, "Use it as it is", Angular tab, src/app/app.config.ts. The page shows the import and the
// `providers` array; the rest is ADDED. `ui` takes the page's "Replace a component" catalog (app-ui.ts), which
// extends standardUI, so one demo shows the standard components and the override.
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/standard-catalog
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is a fragment
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: the snippet is a fragment
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // CHANGED: doc also imports standardUI, used here through appUI
import { appUI } from "./app-ui"; // ADDED: the page's "Replace a component" catalog

export const appConfig: ApplicationConfig = { // ADDED: the snippet is a fragment
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8592/api/copilotkit" }), // CHANGED: doc "/api/copilotkit" (relative; ng serve has no proxy, runtime on 8592)
    provideGenerativeUI({ ui: appUI }), // CHANGED: doc `ui: standardUI`; appUI = standardUI + the Card override (same page)
  ],
}; // ADDED
