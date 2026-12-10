/**
 * HARNESS: one Angular app for the Components and surfaces pages. The doc requires provideGenerativeUI in the
 * ROOT providers ("the chat resolves its renderers from the root injector, so a provider in a lazy route is never
 * seen"), and each page gives its own catalog and options. So each demo URL bootstraps that page's own
 * app.config.ts and root component: /<page id>/demo -> features/<page>/. A page change is a full page load
 * (the main frontend's <page id>/demo routes forward here).
 */
import { type ApplicationConfig, type Type } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

type PageApp = { appConfig: ApplicationConfig; App: Type<unknown> };

const PAGES: Record<string, () => Promise<PageApp>> = {
  'gen-ui-components': async () => ({
    appConfig: (await import('./app/features/components/app.config')).appConfig,
    App: (await import('./app/features/components/app')).App,
  }),
  'gen-ui-surfaces': async () => ({
    appConfig: (await import('./app/features/surfaces/app.config')).appConfig,
    App: (await import('./app/features/surfaces/app')).App,
  }),
  'gen-ui-catalogs': async () => ({
    appConfig: (await import('./app/features/catalogs/app.config')).appConfig,
    App: (await import('./app/features/catalogs/app')).App,
  }),
  'gen-ui-standard-catalog': async () => ({
    appConfig: (await import('./app/features/standard-catalog/app.config')).appConfig,
    App: (await import('./app/features/standard-catalog/app')).App,
  }),
  'gen-ui-state-actions': async () => ({
    appConfig: (await import('./app/features/state-and-actions/app.config')).appConfig,
    App: (await import('./app/features/state-and-actions/app')).App,
  }),
  'gen-ui-theming': async () => ({
    appConfig: (await import('./app/features/theming/app.config')).appConfig,
    App: (await import('./app/features/theming/app')).App,
  }),
  'gen-ui-transports': async () => ({
    appConfig: (await import('./app/features/transports/app.config')).appConfig,
    App: (await import('./app/features/transports/app')).App,
  }),
  'gen-ui-markdown-mode': async () => ({
    appConfig: (await import('./app/features/markdown-mode/app.config')).appConfig,
    App: (await import('./app/features/markdown-mode/app')).App,
  }),
  'gen-ui-from-a2ui': async () => ({
    appConfig: (await import('./app/features/from-a2ui/app.config')).appConfig,
    App: (await import('./app/features/from-a2ui/app')).App,
  }),
};


/**
 * HARNESS: the bar above each demo: the page title, the prompt to send (the recorder's prompt,
 * autorecorder/config/pages.config.ts; same text as frontend/src/app/lib/try-it.ts) and links back.
 */
const INFO: Record<string, { title: string; doc: string; prompt: string; then?: string }> = {
  'gen-ui-components': { title: "Components and surfaces", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components', prompt: 'Show me a card with three quick facts about the Moon.' },
  'gen-ui-surfaces': { title: "Surfaces", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/surfaces', prompt: 'Show the featured products here: a Classic Tee for $20 (image https://picsum.photos/seed/tee/200) and a Canvas Tote for $15 (image https://picsum.photos/seed/tote/200).' },
  'gen-ui-catalogs': { title: "Catalogs", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/catalogs', prompt: 'Show a product grid with a Classic Tee for $20 (image https://picsum.photos/seed/tee/200) and a Canvas Tote for $15 (image https://picsum.photos/seed/tote/200).' },
  'gen-ui-standard-catalog': { title: "Standard catalog", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/standard-catalog', prompt: 'Show me a card titled Inner planets with a short list of the four inner planets.' },
  'gen-ui-state-actions': { title: "State and actions", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/state-and-actions', prompt: 'Show me a ProductCard for product id tee named Classic Tee, with the add to cart action, so I can add it to my cart.', then: '(click "Add to cart" on the card)' },
  'gen-ui-theming': { title: "Theming", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/theming', prompt: 'Show me a card titled Weekly report with one line of text and a button labelled Open.' },
  'gen-ui-transports': { title: "Transports", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/transports', prompt: 'Show me a small table of three cities and their populations.' },
  'gen-ui-markdown-mode': { title: "Markdown mode", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/markdown-mode', prompt: 'Give me three tips for better sleep, and show them in a card.' },
  'gen-ui-from-a2ui': { title: "Adopt from A2UI", doc: 'https://docs.copilotkit.ai/ms-agent-python/generative-ui/components/from-a2ui', prompt: 'Show my flight from SFO (San Francisco) to JFK (New York) with the Airport and Arrow components.' },
};

const id = location.pathname.split('/').filter(Boolean)[0] ?? '';
const load = PAGES[id];

function showBar(info: (typeof INFO)[string]): void {
  const bar = document.createElement('div');
  bar.className = 'genui-bar';
  const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
  bar.innerHTML =
    `<a href="http://localhost:4800/${id}">← Notes &amp; source</a>` +
    `<strong>${esc(info.title)}</strong><span class="muted">live demo</span>` +
    `<span class="try" title="${esc(info.prompt)}"><b>Try:</b> ${esc(info.prompt)}` +
    (info.then ? ` <span class="muted">→ then:</span> ${esc(info.then)}` : '') +
    `</span><a class="doc" href="${info.doc}" target="_blank" rel="noreferrer">Doc ↗</a>`;
  document.body.prepend(bar);
  document.body.classList.add('has-genui-bar');
}
if (INFO[id]) showBar(INFO[id]);

if (load) {
  load()
    .then(({ appConfig, App }) => bootstrapApplication(App, appConfig))
    .catch((err) => console.error(err));
} else {
  document.body.innerHTML =
    '<main style="font-family:sans-serif;padding:2rem"><h1>Components and surfaces demos</h1><ul>' +
    Object.keys(PAGES)
      .map((p) => `<li><a href="/${p}/demo">${p}</a></li>`)
      .join('') +
    '</ul></main>';
}
