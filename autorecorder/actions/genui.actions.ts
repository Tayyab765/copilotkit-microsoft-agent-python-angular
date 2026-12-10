/**
 * Page actions for the Components and surfaces pages (docs.copilotkit.ai/ms-agent-python/generative-ui/components
 * and its children, Angular tabs). The demos run in frontend-genui/ (ng serve :4802, runtime :8802); the main
 * frontend's <id>/demo routes forward there. Each action checks the effect its page promises and calls ctx.fail
 * when it is missing.
 */
import { type Locator, type Page } from 'playwright';

import { type ActionContext, type PageActionHandler } from '../core/types';
import { sendPrompt, waitForAgentResponseCompletion } from '../core/actions';
import { sleep } from '../core/overlays/cursor';
import { glideClick, glideTo } from '../core/glide-click';

/** A surface the agent rendered in the chat (Angular renderer markers). */
export const CHAT_SURFACE = '[data-generative-ui-chat-surface], copilot-chat .a2ui-surface';

async function settle(page: Page, msgCount: number, ctx: ActionContext, quietMs = 3000): Promise<void> {
  try {
    await waitForAgentResponseCompletion(page, quietMs, msgCount, undefined, {
      startTimeoutMs: ctx.timeouts.replyStartMs,
      streamTimeoutMs: ctx.timeouts.replyStreamMs,
    });
  } catch (e) {
    ctx.warn(`Reply did not complete cleanly: ${String(e).slice(0, 160)}`);
  }
}

/** Waits until `selector` matches at least `min` elements; true when it did. */
async function waitForCount(page: Page, selector: string, min = 1, timeoutMs = 120_000): Promise<boolean> {
  return page
    .waitForFunction(({ s, n }) => document.querySelectorAll(s).length >= n, { s: selector, n: min }, { timeout: timeoutMs })
    .then(() => true)
    .catch(() => false);
}

/** Text of the whole chat transcript, for failure messages. */
async function transcript(page: Page): Promise<string> {
  const t = await page.locator('copilot-chat').first().innerText().catch(() => '');
  return t.replace(/\s+/g, ' ').trim().slice(-400);
}

/** Sends a prompt and waits for the run to end. Returns the assistant message count before it. */
async function ask(page: Page, prompt: string, ctx: ActionContext, opts: { inputSelector?: string } = {}): Promise<number> {
  const n = await sendPrompt(page, prompt, { timeoutMs: 20_000, ...opts });
  await settle(page, n, ctx, 4000);
  return n;
}

async function show(page: Page, target: Locator, ms = 2500): Promise<void> {
  await glideTo(page, target, ms).catch(() => {});
}

/**
 * One prompt, then `selector` (inside a chat surface unless `anywhere`) must match at least `min` elements.
 * Returns the matched locator, or null after ctx.fail.
 */
async function expectRendered(
  page: Page,
  prompt: string,
  ctx: ActionContext,
  what: string,
  selector: string,
  min = 1,
): Promise<Locator | null> {
  await ask(page, prompt, ctx);
  if (!(await waitForCount(page, selector, min, 30_000))) {
    const n = await page.locator(selector).count();
    const surfaces = await page.locator(CHAT_SURFACE).count();
    ctx.fail(`${what}: found ${n} (need ${min}); chat surfaces on the page: ${surfaces}. Chat: ${await transcript(page)}`);
    return null;
  }
  const hit = page.locator(selector).last();
  await show(page, hit);
  return hit;
}

const inChatSurface = (s: string) => `:is(${CHAT_SURFACE}) ${s}`;

/** Components and surfaces (main page): standardUI in the root providers; the prompt's card renders in the chat. */
export const runGenUiComponentsAction: PageActionHandler = async (page, config, _root, ctx) => {
  await expectRendered(page, config.prompt, ctx, 'A surface rendered in the chat', CHAT_SURFACE, 1);
};

/** Surfaces: the prompt's products render as ProductCards in the `featured` page target, over its fallback. */
export const runGenUiSurfacesAction: PageActionHandler = async (page, config, _root, ctx) => {
  const target = 'app-featured-products copilot-generative-ui-surface';
  await page.locator('app-product-row').first().waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {});
  const cards = `${target} app-product-card`;
  const hit = await expectRendered(page, config.prompt, ctx, 'ProductCards in the "featured" page target', cards, 1);
  if (!hit) return;
  if (await page.locator(`${target} app-product-row`).isVisible().catch(() => false))
    ctx.warn('The fallback row is still shown next to the agent surface.');
  const again = config.prompts?.[1];
  if (!again) return;
  await ask(page, again, ctx);
  const back = await page
    .locator(`${target} app-product-row`)
    .first()
    .waitFor({ state: 'visible', timeout: 30_000 })
    .then(() => true)
    .catch(() => false);
  await show(page, page.locator(target).first());
  if (!back) ctx.warn('"Show the featured products again" did not bring the fallback row back.');
};

/** Catalogs: the custom shopUI catalog renders a ProductGrid of ProductCards in the chat. */
export const runGenUiCatalogsAction: PageActionHandler = async (page, config, _root, ctx) => {
  await expectRendered(page, config.prompt, ctx, 'ProductCard components of shopUI in the chat', inChatSurface('app-product-card'), 2);
};

/** Standard catalog: standard components render, and Card renders through the page's MyCard override. */
export const runGenUiStandardCatalogAction: PageActionHandler = async (page, config, _root, ctx) => {
  await expectRendered(page, config.prompt, ctx, 'A Card rendered through the MyCard override (app-card)', inChatSurface('app-card'), 1);
};

/** State and actions: the card's "Add to cart" runs addToCart (the page's cart updates) and inCart follows the state. */
export const runGenUiStateActionsAction: PageActionHandler = async (page, config, _root, ctx) => {
  const button = inChatSurface('app-product-card button');
  const hit = await expectRendered(page, config.prompt, ctx, 'A ProductCard with an "Add to cart" button', button, 1);
  if (!hit) return;
  const runsBefore = await page.locator('copilot-chat-user-message').count().catch(() => 0);
  await glideClick(page, hit).catch(async () => hit.click());
  const added = await page
    .locator('[data-cart-item]')
    .first()
    .waitFor({ state: 'visible', timeout: 10_000 })
    .then(() => true)
    .catch(() => false);
  await sleep(1500);
  await show(page, page.locator('app-cart-state').first(), 2000);
  if (!added) {
    const alert = await page.locator(inChatSurface('app-product-card [role="alert"]')).innerText().catch(() => '');
    ctx.fail(`Clicking "Add to cart" did not add to the cart (registerGenerativeUIFunction).${alert ? ` Card error: ${alert}` : ''}`);
    return;
  }
  const inCart = await page.locator(inChatSurface('app-product-card')).last().innerText().catch(() => '');
  await show(page, page.locator(inChatSurface('app-product-card')).last(), 2000);
  if (!/In cart:\s*1/.test(inCart)) ctx.warn(`The bound inCart prop did not follow the cart: "${inCart.replace(/\s+/g, ' ')}"`);
  const runsAfter = await page.locator('copilot-chat-user-message').count().catch(() => 0);
  if (runsAfter > runsBefore) ctx.warn('The click also sent a message to the agent (the page says it should not).');
};

/** Theming: the theme's accent (#d97706) reaches the standard components. */
export const runGenUiThemingAction: PageActionHandler = async (page, config, _root, ctx) => {
  const hit = await expectRendered(page, config.prompt, ctx, 'A standard Button in the chat', inChatSurface('button'), 1);
  if (!hit) return;
  const accent = await page
    .locator('.a2ui-surface')
    .last()
    .evaluate((el) => getComputedStyle(el).getPropertyValue('--a2ui-color-accent').trim())
    .catch(() => '');
  const bg = await hit.evaluate((el) => getComputedStyle(el).backgroundColor).catch(() => '');
  await sleep(1500);
  if (accent.toLowerCase() !== '#d97706') ctx.fail(`--a2ui-color-accent on the surface is "${accent}", not the theme's #d97706.`);
  else if (!/217,\s*119,\s*6/.test(bg)) ctx.warn(`The button background is ${bg}, not the accent rgb(217, 119, 6).`);
};

/** Transports: the default tool transport renders standard components through render_ui. */
export const runGenUiTransportsAction: PageActionHandler = async (page, config, _root, ctx) => {
  await expectRendered(page, config.prompt, ctx, 'A table rendered in the chat (tool transport)', inChatSurface('table'), 1);
};

/** Markdown mode: the agent writes an a2ui block in its reply; the chat renders it as a live surface. */
export const runGenUiMarkdownModeAction: PageActionHandler = async (page, config, _root, ctx) => {
  const surface = `copilot-chat-assistant-message :is(.a2ui-surface, [data-generative-ui-surface], [data-generative-ui-chat-surface])`;
  const hit = await expectRendered(page, config.prompt, ctx, 'A surface inside the assistant reply (a2ui block)', surface, 1);
  if (!hit) return;
  const raw = await page.locator('copilot-chat-assistant-message pre, copilot-chat-assistant-message code').allInnerTexts().catch(() => []);
  if (raw.some((t) => t.includes('"createSurface"') || t.includes('"updateComponents"'))) ctx.warn('Part of the a2ui block shows as raw code.');
};

/** Adopt from A2UI: the converted catalog (Airport, Arrow on top of standardUI) renders in the chat. */
export const runGenUiFromA2uiAction: PageActionHandler = async (page, config, _root, ctx) => {
  const hit = await expectRendered(page, config.prompt, ctx, 'Airport components of the converted catalog', inChatSurface('app-airport'), 2);
  if (!hit) return;
  if ((await page.locator(inChatSurface('app-arrow')).count()) === 0) ctx.warn('No Arrow between the airports.');
};
