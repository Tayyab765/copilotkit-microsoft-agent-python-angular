// doc: Transports, "Tool transport", Angular tab: the provideGenerativeUI call, verbatim ("This is the default, so
// the provider needs only the catalog"). The page shows only that call; the rest is ADDED (main page step 3).
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/transports
import { ApplicationConfig } from "@angular/core"; // ADDED: the snippet is a fragment
import { provideCopilotKit } from "@copilotkit/angular"; // ADDED: the snippet is a fragment
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui"; // ADDED: the snippet is a fragment

export const appConfig: ApplicationConfig = { // ADDED: the snippet is a fragment
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8802/api/copilotkit" }), // ADDED: main page step 3 (runtime on 8802)
    provideGenerativeUI({ ui: standardUI }),
  ],
}; // ADDED
