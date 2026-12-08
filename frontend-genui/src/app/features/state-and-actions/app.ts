// ADDED: demo page for the State and actions page: the chat, the cart (CartState, which connects the "cart" state)
// and CartActions (which mounts the addToCart handler), all mounted while the demo runs.
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CartActions } from "./cart-actions.component";
import { CartState } from "./cart-state.component";

@Component({
  selector: "app-root",
  imports: [CopilotChat, CartState, CartActions],
  template: `
    <div class="layout">
      <main>
        <h1>Acme Shop</h1>
        <app-cart-state />
        <app-cart-actions />
      </main>
      <aside><copilot-chat /></aside>
    </div>
  `,
  styles: `
    .layout { display: grid; grid-template-columns: 1fr 480px; height: 100%; font-family: system-ui, sans-serif; }
    main { padding: 24px 32px; overflow: auto; }
    aside { border-left: 1px solid #e4e4e7; height: 100%; overflow: hidden; }
  `,
})
export class App {}
