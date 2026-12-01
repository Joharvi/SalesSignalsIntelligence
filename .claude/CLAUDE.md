# Slack App Prototype Template

## What this project is

A fully-interactive HTML prototype of a Slack-style app, built for stakeholder demos. It renders as a pixel-accurate Slack interface running in a browser — no server required.

The current implementation is "Sales Signals", an agentic selling assistant embedded in Slack. It walks through a multi-step guided demo (Flow 01: new business, Flow 02: early renewal) using a dark guide panel on the left.

This project is a **template**. Other designers will fork it to prototype their own Slack apps.

---

## File map — read this before editing anything

```
index.html              HTML-only. No inline CSS or JS. 4000 lines.
data/
  account.js            Account/persona fields (company name, ACV, seats, etc.)
  scenarios.js          Pricing scenario metadata (names, prices, products)
  demo-steps.js         Demo panel step labels, titles, descriptions, CTAs
src/
  styles/
    tokens.css          ALL CSS custom properties — the only place colors live
    base.css            Reset + body
    main.css            @imports all component files in cascade order
    components/
      layout.css        Slack chrome: shell, topbar, rail, sidebar, main grid
      channel.css       Channel header + tab bar
      message.css       Conversation feed, messages, Block Kit cards, buttons
      scenario.css      Pricing scenario cards, SKU tables, POV cards
      modal.css         All modals and slide-in panels
      table.css         Opportunity and compare tables
      utility.css       Composer, banner, chips, flow switcher
      demo-panel.css    Dark guided-tour panel + step-visibility animations
      intro.css         Intro overlay and modal
  js/
    data-loader.js      Runs first. Wires data/*.js globals into HTML + main.js.
    main.js             All behavior logic (2200 lines). No data constants.
assets/
  icons/                7 SVG/PNG icon files
```

---

## Core patterns — follow these exactly

### Adding a demo step
→ Read `.claude/agents/add-new-step.md` before doing anything.

### Swapping the account
→ Read `.claude/agents/customize-account.md`.

### Implementing a Figma design
→ Read `.claude/agents/figma-to-prototype.md`.

### Adding a pricing scenario
→ Read `.claude/agents/add-scenario.md`.

### CSS and component reference
→ Read `.claude/agents/slack-patterns.md`.

---

## Non-negotiable rules

1. **Never write inline `<style>` or `<style>` blocks in index.html.** All CSS lives in `src/styles/`.
2. **Never add inline JS event handler logic that belongs in main.js.** `onclick="advance([...])"` is fine — pasting 10-line logic into HTML is not.
3. **Never define new CSS custom properties outside `tokens.css`.** Use existing tokens.
4. **Never add a `<script>` tag at the end of body unless it is the last two (`data-loader.js` loads in head, `main.js` at end of body).**
5. **Never hardcode a company name, price, or account field** that belongs in `data/account.js` or `data/scenarios.js`.
6. **Never invent new Slack-style component classes.** Use only the classes documented in `slack-patterns.md`.

---

## How the demo engine works

Every visible screen/message is an HTML element with class `step` or `step-block`. It starts hidden (`display: none`). Clicking a CTA button calls `advance(['step-id-1', 'step-id-2'], this)`, which adds `.visible` to those elements and scrolls to them.

The dark demo panel (left sidebar) is driven entirely by `PHASE_DATA` in `data/demo-steps.js`. Each key in that object maps to a step ID and contains the phase label, title, description, and CTA text shown in the panel.

Two flows exist: Flow 01 (New Business) and Flow 02 (Early Renewal). Body gets class `show-flow-01` or `show-flow-02` to show/hide the right content.

---

## What this project is NOT

- Not a Salesforce org or LWC project
- Not a React, Vue, or Node project — it runs as a plain HTML file
- Not production code — it is a stakeholder prototype only
- The `SalesSignals-v2.0.html` file in the root is the original monolith backup — do not edit it
