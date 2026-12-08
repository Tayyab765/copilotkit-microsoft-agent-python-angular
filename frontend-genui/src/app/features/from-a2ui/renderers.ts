// ADDED: the Adopt from A2UI page starts from an app that already has these renderers ("const renderers = { Airport,
// Arrow }", "Your renderers stay as they are") and does not show them. Stand-ins with the props the catalog declares.
import { Component, input } from "@angular/core";

@Component({
  selector: "app-airport",
  template: `
    <div class="airport">
      <strong>{{ code() }}</strong>
      <span>{{ city() }}</span>
    </div>
  `,
  styles: `
    .airport { display: inline-flex; flex-direction: column; align-items: center; padding: 8px 14px; border: 1px solid #d4d4d8; border-radius: 10px; }
    strong { font-size: 1.4rem; letter-spacing: 0.05em; }
    span { color: #52525b; font-size: 0.85rem; }
  `,
})
export class Airport {
  readonly code = input.required<string>();
  readonly city = input.required<string>();
}

@Component({
  selector: "app-arrow",
  template: `<span class="arrow" aria-hidden="true">→</span>`,
  styles: `.arrow { font-size: 1.6rem; padding: 0 12px; }`,
})
export class Arrow {}
