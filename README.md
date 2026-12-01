# Slack App Prototype Template

A browser-runnable, interactive Slack app prototype built for stakeholder demos. No installs, no server, no terminal. Open one file and it runs.

This is a **template** — fork it, swap the account data, and you have a new demo in minutes. The current implementation is **Sales Signals**, an agentic selling assistant embedded in Slack.

> **[→ View live template demo](https://joharvi.github.io/SalesSignalsIntelligence/index.html?flow=04)**

---

## How to use it

1. **Fork or clone** this repository
2. **Open `landing-page.html`** by double-clicking it — the landing page opens in your browser
3. **Click a flow card** to see the flow description and phases
4. **Click "Start demo →"** in the modal — the prototype opens with that flow already active

> If the page looks unstyled (no colors, broken icons), open it in Chrome or Safari. Firefox can restrict local file access. Alternatively, use the Live Server extension in VS Code: right-click `landing-page.html` → Open with Live Server.

You can also open `index.html` directly to skip the landing page and start the demo immediately.

---

## What you're looking at

### Landing page (`landing-page.html`)
The entry point. Shows project context, team credits, a comparison writeup, and clickable flow cards. Clicking a card opens a modal with the flow description and phase list. "Start demo" navigates to the prototype with the selected flow active.

### Prototype (`index.html`)
A full Slack-style interface with a dark **guide panel** on the left:

```
┌──────────────────────────────────────────────────────────────────┐
│  Guide panel  │              Slack window                        │
│  (dark, left) │  Sidebar  │  Main conversation                   │
│               │           │                                      │
│  Tells you    │  Channel  │  Messages and cards appear           │
│  what to      │  list     │  here as you click through           │
│  click next   │           │                                      │
└──────────────────────────────────────────────────────────────────┘
```

The guide panel tells you what phase you're in, what the screen is showing, and what to click next. Two demo flows are included:

- **Flow 01 — Existing Business:** AE spots a buying signal and builds three pricing scenarios
- **Flow 02 — Early Renewal:** Early renewal is flagged and the AE generates a quote

---

## What to edit for a new demo

Everything content-specific lives in four small data files. You don't need to touch the HTML or JavaScript.

| File | What to change |
|------|---------------|
| `data/flows.js` | Landing page flows: names, descriptions, phases, team credits, comparison text |
| `data/account.js` | Company name, ACV, seats, renewal date, AE persona |
| `data/demo-steps.js` | Guide panel text: phase labels, step titles, descriptions, CTAs |
| `data/scenarios.js` | Pricing scenario names, prices, products, approval tiers |

Edit these, save, and refresh the browser. Changes appear immediately.

For anything beyond these files — adding a new step, implementing a Figma design, changing colors — use Claude (see below).

---

## How the demo engine works

### Step reveal system
Every message and card in the Slack window starts hidden. When the user clicks a button, JavaScript reveals the next group of elements with a short animation. The guide panel updates to show the next instruction.

The core function is `advance(['step-id-1', 'step-id-2'])`. It:
1. Makes the listed elements visible
2. Scrolls the conversation to them
3. Updates the guide panel with the next phase/title/description

The guide content — what the panel shows at each step — is entirely driven by `data/demo-steps.js`. No guide text is hardcoded in the HTML.

### Landing page data system
`landing-page.html` is a skeleton with empty placeholders. On load, `src/js/landing-loader.js` reads `window.DEMO_FLOWS` from `data/flows.js` and renders all content: the header, team credits, comparison writeup, flow cards, and modal. Nothing in the landing page HTML is hardcoded — everything comes from the data file.

### Flow selection and hand-off
When the user clicks "Start demo →" in the landing page modal:
1. `sessionStorage` is set to record they came from the landing page
2. The browser navigates to `index.html?flow=01` (or `?flow=02`)
3. `index.html` reads the `?flow` parameter and activates the correct flow
4. The intro modal is skipped — the user already selected a flow and read the description

Pressing **Back** at step 1 in the prototype returns to `landing-page.html`.

---

## File structure

```
landing-page.html       Entry point. Open this first.
index.html              The Slack prototype. Can also be opened directly.
SalesSignals-v2.0.html  Original single-file backup. Do not edit.

data/
  flows.js              Landing page content: flows, team, comparison
  account.js            Account and persona data
  scenarios.js          Pricing scenario metadata
  demo-steps.js         Guide panel content for every step

assets/
  icons/                7 SVG/PNG icons used in the prototype

src/
  styles/
    tokens.css          All colors and shadows — edit here for branding
    landing.css         Landing page styles
    main.css            Imports all prototype component CSS files
    components/         One CSS file per UI area (layout, messages, modals…)
  js/
    landing-loader.js   Renders landing page content from data/flows.js
    data-loader.js      Injects account data into the prototype on load
    main.js             All demo behavior (~2,200 lines)

.claude/
  CLAUDE.md             Rules Claude reads when you open this project
  agents/               Detailed guides for specific tasks (add step, swap account…)

docs/
  getting-started.md    How to open and run the prototype
  how-to-customize.md   How to change account data, narration, pricing
  how-to-ask-claude.md  Copy-paste prompts for every common task
  project-structure.md  Full file map with explanations
```

---

## Customizing with Claude

This project is designed for AI-assisted editing. The `.claude/` folder contains detailed instructions that Claude reads automatically when you open this project in Claude Code (VS Code extension or CLI). You don't need to explain the file structure — just describe what you want.

Example prompts:
- *"Change the demo account to [Company]. Update data/account.js with: company [X], ACV [X], renewal date [X], AE name [X]."*
- *"Update data/flows.js to add a third flow card: name [X], description [X], phases [list them]."*
- *"Add a new step after 'step-challenges' showing a Block Kit card titled '[Title]'."*
- *"I have a Figma design at [URL]. Implement it as a new demo step after 'step-scenarios'."*

See [`docs/how-to-ask-claude.md`](docs/how-to-ask-claude.md) for a full set of copy-paste prompts.

---

## Docs

| Guide | Read it when… |
|-------|--------------|
| [Getting started](docs/getting-started.md) | Opening the project for the first time |
| [How to customize](docs/how-to-customize.md) | Changing account data, narration, or pricing |
| [How to ask Claude](docs/how-to-ask-claude.md) | You want ready-to-use AI prompts |
| [Project structure](docs/project-structure.md) | Understanding what every file does |

---

## What this is not

- Not a Salesforce org or Lightning Web Component project
- Not a React, Vue, or Node app — it runs as a plain HTML file
- Not production code — it is a stakeholder prototype only
