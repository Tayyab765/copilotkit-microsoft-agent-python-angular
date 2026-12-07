// features/a2ui/a2ui-definitions.ts on the A2UI page, verbatim below the ADDED lines.
// https://docs.copilotkit.ai/angular/ms-agent-python/generative-ui/a2ui
import { DynamicStringSchema, type A2UICatalogDefinitions } from "@copilotkit/angular/a2ui"; // ADDED: the snippet has no imports
import { z } from "../../../../node_modules/@copilotkit/angular/node_modules/zod"; // ADDED: the snippet has no imports. The Zod 3 copy @copilotkit/angular/a2ui is typed against (the app has Zod 4, whose schemas A2UICatalogDefinitions rejects)

const dynamicString = DynamicStringSchema; // ADDED: `dynamicString` is never defined on the page

export const fixedDefinitions = {
  Card: { props: z.object({ child: z.string() }) },
  Title: { props: z.object({ text: dynamicString }) },
  Airport: { props: z.object({ code: dynamicString }) },
  Arrow: { props: z.object({}) },
  AirlineBadge: { props: z.object({ name: dynamicString }) },
  PriceTag: { props: z.object({ amount: dynamicString }) },
  Button: {
    props: z.object({
      child: z.string(),
      variant: z.enum(["primary", "secondary", "ghost"]).optional(),
      action: z.unknown().optional(),
    }),
  },
} satisfies A2UICatalogDefinitions;
