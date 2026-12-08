// doc: State and actions, "Run your code on a click", Angular tab (the component with the event input), verbatim,
// plus the bound prop the page describes in "Show live app state": readonly inCart = input.required<number>().
import { Component, input, signal } from "@angular/core";
import type { GenerativeUIEventHandler } from "@copilotkit/angular/generative-ui";
import { shopUI } from "./shop-ui";

@Component({
  selector: "app-product-card",
  template: `
    <article>
      <h4>{{ name() }}</h4>
      <p>In cart: {{ inCart() }}</p> <!-- ADDED: shows the bound prop -->
      @if (onAddToCart(); as addToCart) {
        <button (click)="add(addToCart)">Add to cart</button>
      }
      @if (error(); as error) {
        <p role="alert">{{ error }}</p>
      }
    </article>
  `,
})
export class ProductCard {
  readonly productId = input.required<string>();
  readonly name = input.required<string>();
  readonly inCart = input.required<number>(); // doc: "Show live app state" ("The component reads the bound prop as a normal input")
  readonly onAddToCart = input<GenerativeUIEventHandler<typeof shopUI, "onAddToCart">>();
  protected readonly error = signal<string | undefined>(undefined);

  protected async add(addToCart: GenerativeUIEventHandler<typeof shopUI, "onAddToCart">) {
    const result = await addToCart({ productId: this.productId() });
    this.error.set(result.ok ? undefined : result.error.message);
  }
}
