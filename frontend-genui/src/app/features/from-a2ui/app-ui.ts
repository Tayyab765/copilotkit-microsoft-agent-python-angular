// doc: Adopt from A2UI, "Convert a custom catalog", Angular tab, "After", verbatim. The snippet uses `z`, `Airport`
// and `Arrow` without imports; those imports are ADDED.
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/from-a2ui
import { z } from "zod"; // ADDED: the snippet uses z with no import
import { Airport, Arrow } from "./renderers"; // ADDED: the app's existing renderers (stand-ins)
import {
  createGenerativeUI,
  standardUI,
} from "@copilotkit/angular/generative-ui";

export const appUI = createGenerativeUI({
  id: "acme/flights@1",
  extends: [standardUI],
  components: {
    Airport: {
      component: Airport,
      description: "An airport by IATA code, with its city under it.",
      props: z.object({ code: z.string(), city: z.string() }),
    },
    Arrow: { component: Arrow, description: "An arrow between two airports." },
  },
});
