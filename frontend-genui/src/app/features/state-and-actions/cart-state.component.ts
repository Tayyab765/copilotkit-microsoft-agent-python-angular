// doc: State and actions, "Then give the state its value from your app", Angular tab, verbatim. The page's
// `@Component({ /* ... */ })` leaves out the metadata; selector and template are ADDED (the template shows the cart).
import { Component, inject } from "@angular/core";
import { connectGenerativeUIState } from "@copilotkit/angular/generative-ui";
import { CartStore } from "./cart.store";
import { shopUI } from "./shop-ui";

@Component({
  /* ... */
  selector: "app-cart-state", // ADDED: the page leaves the metadata out
  template: `
    <section class="cart">
      <h2>Cart</h2>
      @for (item of cart.items(); track item.productId) {
        <p data-cart-item>{{ item.productId }} × {{ item.quantity }}</p>
      } @empty {
        <p>Empty</p>
      }
    </section>
  `, // ADDED
})
export class CartState {
  readonly #cart = inject(CartStore);
  protected readonly cart = this.#cart; // ADDED: for the template above

  constructor() {
    connectGenerativeUIState(shopUI, "cart", () => ({ items: this.#cart.items() }));
  }
}
