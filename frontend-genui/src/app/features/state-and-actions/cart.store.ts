// ADDED: the State and actions page injects `CartStore` from "./cart.store" (items() and addItem(productId, quantity))
// and never shows it (FINDINGS.md). A signal store with exactly those two members.
import { Injectable, signal } from "@angular/core";

export type CartItem = { productId: string; quantity: number };

@Injectable({ providedIn: "root" })
export class CartStore {
  readonly items = signal<CartItem[]>([]);

  addItem(productId: string, quantity: number) {
    this.items.update((items) => {
      const found = items.find((item) => item.productId === productId);
      return found
        ? items.map((item) => (item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item))
        : [...items, { productId, quantity }];
    });
  }
}
