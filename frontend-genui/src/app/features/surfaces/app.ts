// ADDED: demo page for the Surfaces page: the page target (<app-featured-products>, verbatim) next to the chat
// that changes it. The products are the app's own featured row (the target's fallback).
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { FeaturedProducts } from "./featured-products.component";
import type { Product } from "./product";

@Component({
  selector: "app-root",
  imports: [CopilotChat, FeaturedProducts],
  template: `
    <div class="layout">
      <main>
        <h1>Acme Shop</h1>
        <h2>Featured Products</h2>
        <app-featured-products [products]="featured" />
      </main>
      <aside><copilot-chat /></aside>
    </div>
  `,
  styles: `
    .layout { display: grid; grid-template-columns: 1fr 440px; height: 100%; font-family: system-ui, sans-serif; }
    main { padding: 24px 32px; overflow: auto; }
    aside { border-left: 1px solid #e4e4e7; height: 100%; overflow: hidden; }
    h1 { margin: 0 0 16px; }
  `,
})
export class App {
  protected readonly featured: Product[] = [
    { name: "Canvas Tote", price: 24, imageUrl: "" },
    { name: "Wool Beanie", price: 18, imageUrl: "" },
    { name: "Desk Lamp", price: 49, imageUrl: "" },
  ];
}
