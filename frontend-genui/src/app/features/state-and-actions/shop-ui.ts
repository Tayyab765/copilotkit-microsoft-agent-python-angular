// doc: State and actions, src/app/shop-ui.ts (Angular tabs). The page gives this file twice: "Show live app state"
// (state + bind) and "Run your code on a click" (functions + events), each a whole createGenerativeUI call. Both are
// kept verbatim and merged into one call, as the steps add up; the imports are ADDED (the snippets have none).
// https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/state-and-actions
import { z } from "zod"; // ADDED: the snippets have no imports
import { createGenerativeUI } from "@copilotkit/angular/generative-ui"; // ADDED
import { ProductCard } from "./product-card.component"; // ADDED

// doc: "Show live app state"
const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  // doc: "Run your code on a click"
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} }, // doc: "Run your code on a click"
    },
  },
});
