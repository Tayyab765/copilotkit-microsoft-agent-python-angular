import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { findRoute } from '../lib/nav-config';
import { findTryIt } from '../lib/try-it'; // HARNESS: the page's test prompt, shown in the bar

/**
 * Thin bar above a chrome-free demo route. Everything below it is the running
 * feature and nothing else, so a demo can be screen-recorded on its own.
 */
@Component({
  selector: 'app-demo-frame',
  imports: [RouterLink],
  template: `
    <div class="flex h-dvh flex-col">
      <div
        class="flex shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 py-2 text-sm"
      >
        <a
          [routerLink]="backTo()"
          class="rounded-md border border-slate-300 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
          >← Notes &amp; source</a
        >
        <span class="font-semibold text-slate-900">{{ title() }}</span>
        <span class="text-slate-500">live demo</span>
        @if (tryIt(); as t) {
          <span class="ml-2 min-w-0 truncate text-slate-700" [title]="t.prompt + (t.followUp ? ' → ' + t.followUp : '')">
            <span class="font-semibold text-[var(--accent-ink)]">Try:</span> {{ t.prompt }}
            @if (t.followUp) { <span class="text-slate-500">→ then:</span> {{ t.followUp }} }
          </span>
        }
      </div>
      <div class="min-h-0 flex-1">
        <ng-content />
      </div>
    </div>
  `,
})
export class DemoFrame {
  /** App route path of the owning doc route, e.g. `/quickstart`. */
  readonly backTo = input.required<string>();

  /** HARNESS: explicit title for demo routes that have no entry in nav-config. */
  readonly heading = input<string>();

  /** HARNESS: the page's prompt (lib/try-it.ts). */
  protected readonly tryIt = computed(() => findTryIt(this.backTo()));

  protected readonly title = computed(
    () => this.heading() ?? findRoute(this.backTo())?.title ?? 'Demo',
  );
}
