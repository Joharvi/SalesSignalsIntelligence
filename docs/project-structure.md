# Project structure

A quick reference for what each file and folder does. You don't need to memorize this — it's here so you can point Claude to the right file or understand what changed.

---

## Top-level files

| File | What it is |
|------|-----------|
| `index.html` | The prototype. Open this in a browser to run the demo. Contains all the HTML. No CSS or JavaScript is written here — it only links to the files below. |
| `SalesSignals-v2.0.html` | The original single-file version (backup). Do not edit. If something in the new version breaks, you can open this to compare. |

---

## `data/` — the files you edit

These are the only files you should edit directly. Everything account-specific and demo-specific lives here.

| File | What to change here |
|------|-------------------|
| `data/account.js` | Company name, ACV, seats, renewal date, AE persona. Values here automatically fill the intro modal and consumption card metrics. |
| `data/demo-steps.js` | The guide panel text for every step: phase labels, step titles, descriptions, and CTAs. Also controls the step counter order. |
| `data/scenarios.js` | Pricing scenario metadata: names, prices, products, approval tiers, spiffs. The source of truth for what the scenario cards should show. |

---

## `assets/` — images and icons

| Folder | Contents |
|--------|---------|
| `assets/icons/` | 7 icon files used throughout the prototype (app logo, sidebar icons, etc.) |
| `assets/images/` | Reserved for photos and raster images (currently empty) |

To add a new icon: drop the file into `assets/icons/` and reference it as `src="assets/icons/yourfile.svg"`.

---

## `src/styles/` — the CSS

You rarely need to open these. The one exception is `tokens.css` for color changes.

| File | What it controls |
|------|-----------------|
| `src/styles/tokens.css` | **Every color and shadow in the prototype.** If you need to change the sidebar color or button color, edit this file only. |
| `src/styles/base.css` | Page reset and body font settings |
| `src/styles/main.css` | Imports all the component CSS files in the right order. Don't edit directly. |
| `src/styles/components/layout.css` | The Slack chrome: topbar, nav rail, sidebar, main grid |
| `src/styles/components/message.css` | Conversation feed, messages, Block Kit cards, buttons |
| `src/styles/components/scenario.css` | Pricing scenario cards and tables |
| `src/styles/components/modal.css` | All modal dialogs and slide-in panels |
| `src/styles/components/demo-panel.css` | The dark guide panel on the left |
| `src/styles/components/intro.css` | The intro modal that appears on load |
| `src/styles/components/channel.css` | Channel header and tab bar |
| `src/styles/components/table.css` | The opportunity tables in the Home tab |
| `src/styles/components/utility.css` | Composer, banners, chips, flow switcher |

---

## `src/js/` — the behavior

Don't edit these by hand. Ask Claude if something needs to change here.

| File | What it does |
|------|-------------|
| `src/js/data-loader.js` | Runs first. Reads `data/*.js` and fills in the HTML elements marked with `data-account` attributes. Also makes the step data available to `main.js`. |
| `src/js/main.js` | All the demo behavior: step reveals, tab switching, scenario editing, typing indicators, modal open/close, flow switching. ~2,200 lines. |

---

## `.claude/` — instructions for Claude (AI)

These files are read automatically by Claude Code when you open this project. You don't read them — Claude does. They tell the AI exactly how this project is structured, what patterns to follow, and what not to do.

| File | What it tells Claude |
|------|---------------------|
| `.claude/CLAUDE.md` | Project overview, file map, core rules |
| `.claude/agents/add-new-step.md` | How to add a new demo step |
| `.claude/agents/customize-account.md` | How to swap the account data |
| `.claude/agents/add-scenario.md` | How to add a new pricing scenario |
| `.claude/agents/figma-to-prototype.md` | How to turn a Figma design into a step |
| `.claude/agents/slack-patterns.md` | All approved CSS classes and component patterns |

---

## `docs/` — guides for you (the designer)

| File | Read it when... |
|------|----------------|
| `docs/getting-started.md` | You (or another designer) opens this project for the first time |
| `docs/how-to-customize.md` | You need to change the account, narration, or pricing |
| `docs/how-to-ask-claude.md` | You want copy-paste prompts for common tasks |
| `docs/project-structure.md` | This file — a map of what everything does |

---

## How the scripts load (for reference)

When `index.html` opens in a browser, scripts load in this order:

1. `data/account.js` — account data becomes available
2. `data/scenarios.js` — scenario data becomes available
3. `data/demo-steps.js` — step labels and panel content become available
4. `src/js/data-loader.js` — injects account data into HTML, wires step variables
5. *(all the HTML renders)*
6. `src/js/main.js` — attaches all behavior (tabs, step reveals, modals, etc.)

This order matters. If you add a new data file, add its `<script>` tag in `index.html` before `data-loader.js`.
