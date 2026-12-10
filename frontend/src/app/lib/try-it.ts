/**
 * HARNESS: "Try it" for every page: the prompt to send on its demo (the same prompt the recorder sends,
 * autorecorder/config/pages.config.ts), any step before or after it, and what passes or fails. The doc route
 * shows it in a <ui-try-it> box; the demo frame shows the prompt in its bar. Keys are route ids (no slash).
 * The Components and surfaces demos run in frontend-genui/, whose src/main.ts repeats their prompts. Those prompts
 * are the pipeline's Declarative-page prompts (copilotkit-agno-vue, autorecorder/config/pages-declarative.ts).
 */
export interface TryItInfo {
  /** Prompt to send on the demo. */
  prompt: string;
  /** A follow-up prompt, when the page promises a second turn. */
  followUp?: string;
  /** Steps before or after the prompt, when it takes more than sending it. */
  steps?: string;
  pass: string;
  fail: string;
}

const GENUI_FAIL =
  'a text answer and nothing renders: the quickstart agent never gets the runtime’s render_ui guide (FINDINGS.md #4). The Inspector (Agent tab) shows any render_ui result and what it rejected.';

export const TRY_IT: Record<string, TryItInfo> = {
  quickstart: {
    prompt: 'Hey, are you connected? Tell me a quick fun fact about kites.',
    pass: 'the reply streams in and renders as markdown.',
    fail: 'nothing streams — check the connection panel on the Introduction route; one of the servers is down.',
  },
  'prebuilt-components': {
    prompt: 'Hi! Give me one quick tip for writing good bug reports.',
    steps: 'Send it in the inline chat, then open the popup launcher and send "Say hi from the popup in one short sentence."',
    pass: 'the inline chat (agentId "support") replies, and the popup opens and replies too.',
    fail: 'no reply, or the launcher opens the sidebar instead of the popup (both sit on the same spot).',
  },
  'multimodal-attachments': {
    prompt: 'What is the title of this chart, and which quarter has the highest value?',
    steps: 'Attach the chart image with the + button first, then send the prompt.',
    pass: 'the reply reads the chart: its title and the highest quarter.',
    fail: 'the attachment is not sent, or the agent says it cannot see an image.',
  },
  voice: {
    prompt: 'What is the weather in Tokyo?',
    steps: 'Press the microphone, say the prompt, then stop recording.',
    pass: 'the speech is transcribed into the input and the agent replies.',
    fail: 'no transcription (check the /voice runtime and the OpenAI key), or no reply.',
  },
  'clf-css': {
    prompt: 'Hi! Give me one quick tip for naming variables.',
    pass: 'your bubble is blue (#2563eb) and the assistant bubble pale blue (#eff6ff).',
    fail: 'the default chat colours show: the page CSS did not apply.',
  },
  'clf-slots': {
    prompt: 'Hi! Tell me a one-line fun fact about owls.',
    pass: 'the reply renders through the custom component, with its "Assistant" label.',
    fail: 'the default assistant message shows, or the custom one is empty.',
  },
  'clf-headless-ui': {
    prompt: 'Hi! Tell me a one-line fun fact about the moon.',
    steps: 'Type in the hand-written textarea and press Send (the demo runs in frontend-headless/ on :4801).',
    pass: 'the reply appears as an assistant article in the headless transcript.',
    fail: 'the page does not load (the isolated app failed to compile) or no reply appears.',
  },
  'threads-drawer': {
    prompt: 'Hi! Give me a one-line tip for staying focused.',
    pass: 'the agent replies and the drawer lists the conversation under Recent Conversations.',
    fail: 'the drawer stays empty (check the CopilotKit Intelligence key: no key is harness trouble, not a finding).',
  },
  'headless-threads': {
    prompt: 'Hi! Give me a one-line tip for learning a new language.',
    pass: 'the injectThreads list shows the conversation next to "New conversation".',
    fail: 'only the New conversation button (check the Intelligence key first).',
  },
  'frontend-tools': {
    prompt: 'Change the background to a sunset gradient please.',
    pass: 'the agent calls change_background and the gradient behind the chat changes.',
    fail: 'the background stays the same.',
  },
  'gen-ui-tool-based': {
    prompt: 'Show me incident INC-4711 please, it is a sev1.',
    pass: 'show_incident renders the incident card with INC-4711 in the chat.',
    fail: 'a text answer only, no card.',
  },
  'gen-ui-tool-rendering': {
    prompt: 'What is the weather in Paris right now?',
    pass: 'the weather tool call renders as the weather card.',
    fail: 'the tool call shows raw, or no card.',
  },
  a2ui: {
    prompt: 'Show me a flight from SFO to JFK on United for $320 using one of your catalog components.',
    pass: 'an A2UI surface renders a catalog component in the chat.',
    fail: 'a text answer only: A2UI stays off without a catalog (FINDINGS.md minor notes).',
  },
  'mcp-apps': {
    prompt: 'Open an interactive app from your MCP server for me.',
    pass: 'an MCP app renders in the chat.',
    fail: 'no app: the page gives no MCP server to return one.',
  },
  'open-generative-ui': {
    prompt:
      'Generate a small interactive UI right here in the chat: three buttons All, Open and Closed. Clicking one should set the dashboard filter.',
    steps: 'Click one of the generated buttons.',
    pass: 'a sandboxed iframe renders the buttons, and a click calls setDashboardFilter.',
    fail: 'no iframe, or the click changes nothing.',
  },
  'shared-state': {
    prompt: 'What is the priority set to right now?',
    steps: 'Click "Mark high priority" first (agent.setState), then send the prompt.',
    pass: 'the agent answers "high".',
    fail: 'the agent does not know the priority.',
  },
  'agent-readonly': {
    prompt: 'What is my name and timezone, and which record is selected?',
    steps: 'Click "Use London time" first, then send the prompt.',
    pass: 'the agent names Ada, Europe/London and record-42.',
    fail: 'the agent does not see the read-only context (FINDINGS.md #1).',
  },
  'human-in-the-loop': {
    prompt:
      'Use the requestApproval tool to ask me before deleting the staging database. Then quote exactly the JSON result the tool returned.',
    steps: 'Click Approve on the card.',
    pass: 'the approval card appears in the chat and, after Approve, the run continues with the result.',
    fail: 'no card, or the run never resumes.',
  },
  'use-interrupt': {
    prompt: 'Please ship the v2 release.',
    steps: 'Resolve the interrupt panel that appears above the chat.',
    pass: 'the interrupt UI appears, and the run resumes once it is resolved.',
    fail: 'no interrupt UI, or the run does not resume.',
  },
  'headless-interrupts': {
    prompt: 'Please ship ticket TCK-42 to production.',
    steps: 'Approve the ticket in the panel that appears.',
    pass: 'the ticket approval appears, and the run resumes once it is answered.',
    fail: 'no approval UI, or the run does not resume.',
  },
  webmcp: {
    prompt: 'Search my orders that have shipped.',
    pass: 'the agent calls searchOrders and lists the shipped orders.',
    fail: 'the tool is not called.',
  },
  readables: {
    prompt: 'Who are my colleagues? List each name with their role.',
    pass: 'the agent lists the colleagues from the app context.',
    fail: 'the agent has no colleague data (the page gives React code only, FINDINGS.md #2).',
  },
  'multi-agent-subagents': {
    prompt: 'Write a short blog post about solar panels: research it, draft it, then critique it.',
    pass: 'the supervisor delegates and the delegation log fills in (research, writing, critique).',
    fail: 'no delegations in the log (FINDINGS.md #3).',
  },
  auth: {
    prompt: 'Hi! Are you there? Reply in one short sentence.',
    steps: 'Send it signed out first, then sign in and send it again.',
    pass: 'signed out the runtime answers 401 and nothing replies; signed in the agent replies.',
    fail: 'it replies signed out, or not at all signed in.',
  },
  inspector: {
    prompt: 'Hi! Tell me a one-line fun fact about bees.',
    steps: 'Then open the Inspector launcher.',
    pass: 'the agent replies and the Inspector launcher sits in the bottom-left corner (the page CSS).',
    fail: 'no launcher, or it sits in the default corner.',
  },
  // Components and surfaces pages (frontend-genui/, :4802).
  'gen-ui-components': {
    prompt: 'Show me a card with three quick facts about the Moon.',
    pass: 'a standard-catalog card with three Moon facts renders in the chat while the agent writes it.',
    fail: GENUI_FAIL,
  },
  'gen-ui-surfaces': {
    prompt: 'Show the featured products here: a Classic Tee for $20 (image https://picsum.photos/seed/tee/200) and a Canvas Tote for $15 (image https://picsum.photos/seed/tote/200).',
    pass: 'Classic Tee and Canvas Tote ProductCards replace the Featured Products row (the page’s "featured" target).',
    fail: GENUI_FAIL + ' The doc’s "show me cheap running shoes" also needs a product tool no page gives (#5).',
  },
  'gen-ui-catalogs': {
    prompt: 'Show a product grid with a Classic Tee for $20 (image https://picsum.photos/seed/tee/200) and a Canvas Tote for $15 (image https://picsum.photos/seed/tote/200).',
    pass: 'a ProductGrid with the Classic Tee and Canvas Tote ProductCards (shopUI) renders in the chat.',
    fail: GENUI_FAIL,
  },
  'gen-ui-standard-catalog': {
    prompt: 'Show me a card titled Inner planets with a short list of the four inner planets.',
    pass: 'an "Inner planets" card with the list renders, and the Card renders through the page’s MyCard override (app-card).',
    fail: GENUI_FAIL,
  },
  'gen-ui-state-actions': {
    prompt: 'Show me a ProductCard for product id tee named Classic Tee, with the add to cart action, so I can add it to my cart.',
    steps: 'Click "Add to cart" on the card.',
    pass: 'the page’s cart shows tee × 1 (addToCart ran, no message to the agent) and the card shows "In cart: 1".',
    fail: GENUI_FAIL,
  },
  'gen-ui-theming': {
    prompt: 'Show me a card titled Weekly report with one line of text and a button labelled Open.',
    pass: 'the "Weekly report" card renders with the theme: amber accent (#d97706) on the Open button.',
    fail: GENUI_FAIL,
  },
  'gen-ui-transports': {
    prompt: 'Show me a small table of three cities and their populations.',
    pass: 'the tool transport (render_ui) renders a table of three cities in the chat.',
    fail: GENUI_FAIL,
  },
  'gen-ui-markdown-mode': {
    prompt: 'Give me three tips for better sleep, and show them in a card.',
    pass: 'the reply holds a live card with the three tips (an a2ui block), with text around it.',
    fail: 'the a2ui block shows as raw code or plain text. The quickstart agent never gets the context entries (FINDINGS.md #4).',
  },
  'gen-ui-from-a2ui': {
    prompt: 'Show my flight from SFO (San Francisco) to JFK (New York) with the Airport and Arrow components.',
    pass: 'the converted catalog renders two Airport components with an Arrow between them.',
    fail: GENUI_FAIL,
  },
};

/** Try-it info for an app route path such as `/clf-css` or `clf-css`. */
export function findTryIt(path: string | undefined): TryItInfo | undefined {
  return path ? TRY_IT[path.replace(/^\//, '').replace(/\/demo$/, '')] : undefined;
}
