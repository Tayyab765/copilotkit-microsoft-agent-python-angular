/**
 * HARNESS: generic doc route for the guide pages (route data: title, docPath, demo,
 * sources; docUrl for a page outside the Angular tree). Shows the doc link, the demo link and the verbatim source files.
 */
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { SourceCode, TryIt } from '../components/ui';
import { findTryIt } from '../lib/try-it';

@Component({
  selector: 'app-doc-view',
  imports: [RouterLink, SourceCode, TryIt],
  template: `
    <h1 class="mb-3 text-2xl font-bold">{{ data['title'] }}</h1>
    <div class="mb-6 flex gap-3 text-sm">
      <a [routerLink]="data['demo']" class="rounded-md bg-[var(--accent)] px-3 py-1.5 text-white">Open demo ↗</a>
      <a [href]="data['docUrl'] ?? 'https://docs.copilotkit.ai/angular/ms-agent-python/' + data['docPath']" target="_blank" rel="noreferrer" class="rounded-md border px-3 py-1.5">Doc page ↗</a>
    </div>
    <div class="space-y-6">
      @if (tryIt; as t) {
        <ui-try-it>
          <p class="mt-1 text-slate-700">
            @if (t.steps) { {{ t.steps }} } @else { Open the demo and send: }
          </p>
          <p class="mt-1 font-mono text-[13px] text-slate-900">“{{ t.prompt }}”</p>
          @if (t.followUp) {
            <p class="mt-1 text-slate-700">Then: <span class="font-mono text-[13px] text-slate-900">“{{ t.followUp }}”</span></p>
          }
          <p class="mt-2 text-slate-700">
            <strong>Pass:</strong> {{ t.pass }}
            <strong>Fail:</strong> {{ t.fail }}
          </p>
        </ui-try-it>
      }
      @for (src of data['sources']; track src) {
        <ui-source [path]="src" />
      }
    </div>
  `,
})
export default class DocView {
  protected readonly data = inject(ActivatedRoute).snapshot.data;
  protected readonly tryIt = findTryIt(this.data['demo']); // HARNESS: Try it box (lib/try-it.ts)
}
