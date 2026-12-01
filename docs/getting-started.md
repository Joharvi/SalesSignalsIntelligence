# Getting started

This is an interactive Slack app prototype that runs in your browser — no installs, no accounts, no server. You open one file and click through a demo.

---

## How to open it

**Double-click `index.html`.** That's it. The prototype opens in your default browser.

If it looks broken (no styles, or icons missing), your browser may be blocking local file requests. Fix: right-click `index.html` → Open With → Chrome or Safari. Alternatively, in VS Code, install the "Live Server" extension, right-click `index.html`, and choose "Open with Live Server".

---

## What you're looking at

When it opens, you'll see an intro modal explaining the demo. Hit **Start demo** to dismiss it.

The screen has three panels:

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

- **Guide panel** — the dark left strip. It tells you what phase you're in, what the screen is showing, and what to click next. It also has **Back** and **Next** buttons to auto-navigate.
- **Slack window** — the main prototype. Looks and feels like a real Slack app.

---

## Running the demo

The demo is a step-by-step click-through. Each step reveals a new message or card.

**Two ways to advance:**
1. Click the highlighted button directly in the Slack window (the button with a pulsing ring around it).
2. Click **Next →** in the guide panel to auto-click it for you.

**Two demo flows are available:**
- **Flow 01 — New Business:** An Account Executive gets a live buying signal and builds three pricing scenarios. Starts on the Signals tab (Home tab).
- **Flow 02 — Early Renewal:** An early renewal is flagged and the AE generates the quote. The renewal row is in the Home tab table.

Switch between flows using the flow buttons at the bottom of the guide panel.

---

## The five phases (Flow 01)

| Phase | What happens |
|-------|-------------|
| 1 · Opportunity Detection | AE spots a live signal in the Signals tab and kicks off the proposal |
| 2 · Account Footprint | Agent pulls current contract, seat usage, and renewal date |
| 3 · Customer Challenges | Agent surfaces three challenges from the Account POV |
| 4 · Scenario Builder | Three pricing scenarios are generated and displayed |
| 5 · Proposal Delivery | AE picks a scenario and generates the proposal deck |

---

## Resetting the demo

Click the **←** restart icon in the guide panel to reset back to step 1. All revealed messages collapse and the guide resets.

---

## Running it in a meeting

Before a stakeholder meeting:
1. Open `index.html` in Chrome or Safari
2. Set your browser to full-screen (F11 on Windows, Control+Command+F on Mac)
3. The prototype is designed for 1440px wide — it looks best on a laptop or external monitor
4. Use the guide panel to orient yourself, then minimize it (click **—**) to show only the Slack window to stakeholders

The **—** button in the guide panel collapses it. A small vertical tab appears on the left edge so you can re-expand it.
