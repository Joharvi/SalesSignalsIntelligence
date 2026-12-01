# How to customize this prototype

This template is designed so that the most common customizations require editing small, clearly-labelled files — not digging through thousands of lines of code. For anything beyond these files, ask Claude (see [how-to-ask-claude.md](how-to-ask-claude.md)).

---

## The three data files

Everything specific to this demo lives in the `data/` folder:

| File | What's in it | How often you'd change it |
|------|-------------|--------------------------|
| `data/account.js` | Company name, ACV, seat count, renewal date, AE name | Every new demo account |
| `data/demo-steps.js` | The guide panel text — phase labels, step titles, descriptions, and CTAs | Any time the story changes |
| `data/scenarios.js` | Pricing scenario names, prices, products, win rates, spiffs | Any time pricing changes |

---

## Changing the account

Open `data/account.js`. You'll see a plain list of values:

```javascript
companyName:  "Ascension Health Alliance",
acv:          "$480K",
renewalDate:  "Dec 31, 2026",
seatsPercent: "87%",
```

Change these values and save. When you refresh the browser, the bound elements update automatically — the intro modal, the consumption card metrics (ACV, renewal date, seat count), and the AE name in the intro.

> **Note:** The message conversation text still has the old account name in some places. For a thorough swap, ask Claude: *"Update all references to Ascension Health Alliance in index.html to reflect [new company name]."*

---

## Changing the demo narration

The guide panel text — the titles, descriptions, and "click here" instructions — all live in `data/demo-steps.js` inside an object called `window.DEMO_PHASE_DATA`.

Each step looks like this:

```javascript
'step-challenges': {
  phase: 3,
  section: 'CUSTOMER CHALLENGES',
  title: 'Three blockers. Three paths to expansion.',
  desc:  'Sales Signals pulled 3 challenges from Ascension\'s Account POV...',
  cta:   'Click <strong>Yes, generate scenarios →</strong>',
},
```

Find the step you want to update (they're labelled with their step ID), change `title`, `desc`, or `cta`, and save. Refresh the browser.

**Writing good descriptions:**
- `title` — short and punchy. What's the "so what" of this step?
- `desc` — 1–2 sentences. What is the user looking at and why does it matter for this deal?
- `cta` — the exact button label the user should click, in **bold** using `<strong>...</strong>`

---

## Changing scenario pricing

Open `data/scenarios.js`. Each scenario is an object with fields like:

```javascript
{
  name:            "Health Cloud Expansion",
  totalPrice:      "$89,100",
  blendedDiscount: "10%",
  approvalTier:    "auto",
  winRate:         "52%",
  ...
}
```

Update the values here. **Important:** The scenario cards in the prototype are currently built from HTML directly, so you also need to update the matching card in `index.html`. `scenarios.js` is the source of truth — keep it in sync with the cards.

To update both at once, ask Claude: *"Update Scenario 2 pricing to $112,000 at 14% discount in both data/scenarios.js and the matching HTML card."*

---

## Things you can change in `src/styles/tokens.css`

The `src/styles/tokens.css` file is where all colors are defined. If you're building a prototype for a brand that isn't Slack's aubergine/purple, you can change the sidebar and accent colors here:

```css
--slack-aubergine:      #3F0E40;   /* sidebar background */
--slack-aubergine-side: #4D1A4F;   /* sidebar panel */
--slack-active:         #1264A3;   /* primary blue: links, buttons */
--slack-green:          #007A5A;   /* primary action buttons */
```

Change these and every element using them updates. Do not add new color variables outside this file.

---

## What NOT to edit directly

| File | Why to leave it alone |
|------|-----------------------|
| `index.html` | 4,000 lines. Ask Claude instead of editing by hand. |
| `src/js/main.js` | 2,200 lines of behavior logic. Ask Claude instead. |
| `SalesSignals-v2.0.html` | The original backup. Do not edit. |
| `src/js/data-loader.js` | Wires data files to the HTML. Only change if you know what you're doing. |

---

## Quick-reference: what to edit for common tasks

| Task | File(s) to open |
|------|----------------|
| New account/company name | `data/account.js` |
| New ACV, seats, renewal date | `data/account.js` |
| New AE persona | `data/account.js` → `ae` section |
| Change step narration | `data/demo-steps.js` |
| Change scenario names/prices | `data/scenarios.js` + ask Claude for the HTML card |
| Change sidebar color | `src/styles/tokens.css` |
| Add a new demo step | Ask Claude (see [how-to-ask-claude.md](how-to-ask-claude.md)) |
| Implement a Figma screen | Ask Claude |
