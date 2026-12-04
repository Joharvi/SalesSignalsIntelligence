# Tenant ID Auto-Attachment — Slack Prototype

An interactive Slack app prototype built for stakeholder demos. No installs, no server, no terminal — open one HTML file and it runs in any browser.

This is a **template**. Fork it, swap the data files, and you have a new demo in minutes. The current implementation is **Tenant ID Auto-Attachment**, an agentic Slackbot that resolves Core Edition Tenant IDs without leaving Slack.

---

## Live demos

| | Link |
|---|---|
| **Landing page** | [Open landing page](https://pages.git.soma.salesforce.com/jgarciaconde/Unified-Prototype-Template/landing-page.html) |
| **Flow 01 — Auto-Attach Happy Path** | [Start Flow 01](https://pages.git.soma.salesforce.com/jgarciaconde/Unified-Prototype-Template/index.html?flow=01) |
| **Flow 02 — Manual SOPS Escalation** | [Start Flow 02](https://pages.git.soma.salesforce.com/jgarciaconde/Unified-Prototype-Template/index.html?flow=02) |

> **Fork or clone this template:** [git.soma.salesforce.com/jgarciaconde/Unified-Prototype-Template](https://git.soma.salesforce.com/jgarciaconde/Unified-Prototype-Template)

---

## What this prototype shows

### Today's experience
- AE discovers that a Core Edition quote requires a Slack Tenant ID before it can be sent
- AE manually creates a SOPS ticket with the customer details and waits for the ops team to respond
- Resolution typically takes 1–4 hours depending on queue depth
- AE returns to the quote, copies the Tenant ID from the SOPS ticket, and manually updates the quote record
- Delays accumulate when quoting multiple Core Edition opportunities in the same week
- No visibility into ticket status — AE must check SOPS manually or ping the ops team on Slack

### Tenant ID Auto-Attachment
- Bot detects Core Edition quote and automatically searches for a matching Slack Tenant ID
- When found, Tenant ID is attached to the quote in under 60 seconds — no manual steps
- When a partial match is found, AE confirms the right workspace in one click
- When no match is found, bot auto-creates a SOPS ticket with all fields pre-filled and notifies AE when resolved
- Full audit trail: every attachment logged with source, timestamp, and resolution path
- AE never leaves Slack — quote is ready to send from the same thread

---

## Demo flows

### Flow 01 — Auto-Attach: Happy Path
*Tenant ID resolved automatically*

Bot detects a pending Core Edition quote, finds the Tenant ID automatically from the Salesforce org record, attaches it to the quote, and confirms the quote is ready to send. (~3 min)

| Phase | What happens |
|-------|-------------|
| 1 · Quote Detection | Bot spots a Core Edition quote pending a Tenant ID |
| 2 · Tenant Lookup | Bot searches for a matching Slack Tenant ID |
| 3 · Auto-Attachment | Tenant ID matched and attached automatically |
| 4 · Quote Ready | AE confirms and sends the quote to the customer |

### Flow 02 — Manual SOPS: Escalation Path
*No match found — SOPS ticket created*

Bot cannot resolve the Tenant ID automatically. A SOPS ticket is created with all fields pre-filled, and the AE is notified in Slack when the Tenant ID is ready. (~3 min)

| Phase | What happens |
|-------|-------------|
| 1 · Quote Detection | Bot spots a Core Edition quote pending a Tenant ID |
| 2 · Tenant Lookup | Bot searches — no match found for this org |
| 3 · SOPS Ticket | Bot creates a SOPS ticket automatically |
| 4 · Resolution | SOPS team resolves — AE notified and quote ready |

---

## How to use the template

1. **Fork or clone** this repository from [git.soma.salesforce.com/jgarciaconde/Unified-Prototype-Template](https://git.soma.salesforce.com/jgarciaconde/Unified-Prototype-Template)
2. **Open `landing-page.html`** in Chrome or Safari — the landing page opens immediately
3. **Click a flow card** to read the description and phases
4. **Click "Start demo"** in the modal — the prototype opens with that flow active

> If the page looks unstyled, open it in Chrome or Safari. Firefox can restrict local file access. Alternatively, right-click `landing-page.html` in VS Code → Open with Live Server.

You can also open `index.html` directly to skip the landing page and start the demo immediately.

---

## What to edit for a new demo

Everything content-specific lives in four small data files. You don't need to touch the HTML or JavaScript.

| File | What to change |
|------|----------------|
| `data/flows.js` | Landing page: title, flow cards, team credits, comparison text |
| `data/account.js` | Company name, ACV, seats, renewal date, AE persona |
| `data/demo-steps.js` | Guide panel text: phase labels, step titles, descriptions, CTAs |
| `data/scenarios.js` | Pricing scenario names, prices, products, approval tiers |

Edit these files, save, and refresh the browser. Changes appear immediately.

---

## How the demo engine works

### Step reveal system
Every message and card in the Slack window starts hidden. Clicking a button calls `advance(['step-id-1', 'step-id-2'])`, which makes the listed elements visible, scrolls to them, and updates the guide panel with the next instruction. Guide content is entirely driven by `data/demo-steps.js` — no narration is hardcoded in the HTML.

### Landing page data system
`landing-page.html` is a skeleton with empty placeholders. On load, `src/js/landing-loader.js` reads `window.DEMO_FLOWS` from `data/flows.js` and renders all content: header, team credits, comparison writeup, flow cards, and modal.

### Flow selection and hand-off
Clicking "Start demo" in the modal sets a `sessionStorage` flag, navigates to `index.html?flow=01` (or `02`), and the prototype reads the `?flow` parameter to activate the correct flow. The intro modal is skipped — the user already selected a flow.

---

## File structure

```
landing-page.html       Entry point. Open this first.
index.html              The Slack prototype. Can also be opened directly.

data/
  flows.js              Landing page content: flows, team, comparison
  account.js            Account and persona data (Acme Corporation / Jordan Lee)
  scenarios.js          Pricing scenario metadata
  demo-steps.js         Guide panel content for every step

assets/
  icons/                SVG/PNG icons used in the prototype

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

This project is designed for AI-assisted editing. The `.claude/` folder contains detailed instructions that Claude reads automatically when you open this project in Claude Code. Just describe what you want:

- *"Change the demo account to [Company]. Update data/account.js with: company [X], ACV [X], renewal date [X], AE name [X]."*
- *"Update data/flows.js to add a third flow card: name [X], description [X], phases [list them]."*
- *"Add a new step after 'step-challenges' showing a Block Kit card titled '[Title]'."*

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
