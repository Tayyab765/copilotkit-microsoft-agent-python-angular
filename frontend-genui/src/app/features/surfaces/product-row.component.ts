// ADDED: the Surfaces page renders <app-product-row> (`ProductRow` from "./product-row.component") as the fallback
// of the target and never shows it (FINDINGS.md). A plain row of the app's own featured products.
import { Component, input } from "@angular/core";
import type { Product } from "./product";

@Component({
  selector: "app-product-row",
  template: `
    <div class="product-row">
      @for (product of products(); track product.name) {
        <article>
          <h4>{{ product.name }}</h4>
          <p>{{ "$" + product.price }}</p>
        </article>
      }
    </div>
  `,
  styles: `
    .product-row { display: flex; gap: 12px; }
    article { border: 1px solid #e4e4e7; border-radius: 10px; padding: 12px 16px; min-width: 140px; }
    h4 { margin: 0 0 4px; }
    p { margin: 0; color: #52525b; }
  `,
})
export class ProductRow {
  readonly products = input.required<Product[]>();
}
