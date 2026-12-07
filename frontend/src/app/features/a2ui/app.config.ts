// src/app/app.config.ts on the A2UI page, verbatim except the runtime URL and the catalog import.
// https://docs.copilotkit.ai/angular/ms-agent-python/generative-ui/a2ui
// HARNESS: mounted as the providers of the a2ui/demo route (app.routes.ts), not the app root,
// so the other pages keep their own provider.
import { ApplicationConfig } from "@angular/core";
import { provideCopilotKit } from "@copilotkit/angular";

import { productCatalog } from "./a2ui-catalog"; // ADDED: the page never defines `productCatalog` (FINDINGS.md, A2UI)

export const appConfig: ApplicationConfig = {
  providers: [
    provideCopilotKit({
      runtimeUrl: "http://localhost:8590/api/copilotkit", // HARNESS: doc says "/api/copilotkit" (relative, ng serve has no proxy); runtime on 8590
      a2ui: {
        catalog: productCatalog,
        recovery: { showAfterMs: 2_000, showAfterAttempts: 2 },
      },
    }),
  ],
};
