// ADDED: the Surfaces page shows no provider for shopUI ("Pass the same catalog that you gave the provider"); this is the
// Catalogs page's provider. doc: Catalogs, "Then give it to the provider", Angular tab, src/app/app.config.ts. The page shows only the
// `providers` array; the imports and the ApplicationConfig around it are ADDED (as in the main page's app.config.ts).
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/catalogs
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is a fragment
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: the snippet is a fragment
import { provideGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED: the snippet is a fragment
import { shopUI } from "./shop-ui"; // ADDED: the snippet is a fragment

export const appConfig: ApplicationConfig = { // ADDED: the snippet is a fragment
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8802/api/copilotkit" }), // CHANGED: doc "/api/copilotkit" (relative; ng serve has no proxy, the runtime is its own process on 8802)
    provideGenerativeUI({ ui: shopUI }),
  ],
}; // ADDED
