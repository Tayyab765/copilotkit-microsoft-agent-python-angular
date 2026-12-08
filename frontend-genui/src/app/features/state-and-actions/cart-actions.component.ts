// doc: State and actions, "Run your code on a click", Angular tab (registerGenerativeUIFunction), verbatim. The
// page's `@Component({ /* ... */ })` leaves out the metadata; selector and template are ADDED.
import { Component, inject } from "@angular/core";
import { registerGenerativeUIFunction } from "@copilotkit/angular/generative-ui";
import { CartStore } from "./cart.store";
import { shopUI } from "./shop-ui";

@Component({
  /* ... */
  selector: "app-cart-actions", // ADDED: the page leaves the metadata out
  template: ``, // ADDED
})
export class CartActions {
  readonly #cart = inject(CartStore);

  constructor() {
    registerGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
      this.#cart.addItem(productId, quantity);
      return { added: productId };
    });
  }
}
