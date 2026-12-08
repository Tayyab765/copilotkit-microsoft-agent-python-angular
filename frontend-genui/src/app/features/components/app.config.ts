// doc: Components and surfaces, step 3 "Turn on generative UI", Angular tab, src/app/app.config.ts, verbatim
// except the runtime URL. https://docs.copilotkit.ai/ms-agent-python/generative-ui/components
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";
import { provideGenerativeUI, standardUI } from "@copilotkit/angular/generative-ui";

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({ runtimeUrl: "http://localhost:8592/api/copilotkit" }), // CHANGED: doc :8200, harness runtime on 8592
    provideGenerativeUI({ ui: standardUI }),
  ],
};
