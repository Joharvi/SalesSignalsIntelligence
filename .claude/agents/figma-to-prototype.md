# Agent guide: Figma design → prototype step

Use this guide when the user says:
- "Implement this Figma frame as a step"
- "Turn this Figma screen into a demo step"
- "Add this design to the prototype"

Read the [figma-design-to-code skill](../../design-skills/) before calling any Figma MCP tools.

---

## How Figma frames map to this prototype

This prototype is a Slack interface. Every Figma frame must be translated into one of:
1. A **Slack message with a Block Kit card** — for app-generated content (cards, buttons, tables)
2. A **Slack message from the AE** — for user-typed messages
3. An **inline block reveal** — for non-message content that appears in the conversation

There is no concept of "pages" or "routes" — the prototype is a single scrolling conversation that progressively reveals content.

---

## Step 1 — Identify the Figma frame type

Before writing any code, look at the Figma frame and answer:

| Question | Determines |
|----------|-----------|
| Is it a Slack message or a separate screen? | If separate screen → use a modal, not a step |
| Who "sends" the message — the app bot or the AE? | Avatar + sender name |
| What is the primary action the user takes? | The CTA button |
| Is there tabular data? | Use `.bk-fields` (2-column) or a table component |
| Are there multiple choices? | Use `.opt-list` with checkboxes or radio buttons |

---

## Step 2 — Match Figma components to HTML patterns

| Figma component | HTML pattern |
|----------------|--------------|
| Block Kit card | `<div class="bk-card">` |
| Card with colored left border | `<div class="bk-card new">` (purple), `.ok` (green), `.attn` (yellow), `.info` (blue) |
| Card title | `<div class="bk-title">` inside `<div class="bk-header">` |
| Two-column fields | `<div class="bk-fields">` with `.label` and `.value` children |
| Horizontal divider | `<div class="bk-divider">` |
| Section with paragraph | `<div class="bk-section"><p>…</p></div>` |
| Action buttons row | `<div class="bk-actions">` |
| Primary button | `<button class="btn primary">` |
| Secondary button | `<button class="btn ghost">` |
| Danger button | `<button class="btn danger">` |
| Checkbox list | `<div class="opt-list">` with `.opt-row` children |
| Status pill (green) | `<span class="approval-pill auto">` |
| Status pill (yellow) | `<span class="approval-pill mgr">` |
| Status pill (red) | `<span class="approval-pill dd">` |
| Metric tag | `<span class="metric-pill">` |
| Metric tag (positive) | `<span class="metric-pill positive">` |
| Metric tag (negative) | `<span class="metric-pill negative">` |
| Warning banner | `<div class="banner">` |
| Info banner | `<div class="banner info">` |
| Tag/chip | `<span class="chip">` inside `<div class="chips">` |

---

## Step 3 — Spacing and sizing rules

Do NOT invent spacing values. Use these:

| Need | Token or value |
|------|---------------|
| Standard card padding | `padding: 12px 16px` |
| Card header padding | `padding: 12px 16px 4px` |
| Field label (uppercase) | `font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--slack-text-muted)` |
| Field value | `font-size: 13px; color: var(--slack-text)` |
| Body text | `font-size: 15px; line-height: 1.46` |
| Secondary text | `font-size: 13px; color: var(--slack-text-muted)` |
| Small label | `font-size: 11px` |
| Hairline divider | `border-top: 1px solid var(--slack-hairline)` |
| Section spacing | `gap: 8px` between sections |

If the Figma design uses a spacing value that is not listed here, use the nearest listed value and note the difference to the user.

---

## Step 4 — Colors

All colors must come from `tokens.css`. Never use raw hex codes in `index.html`.

| Figma color | Token |
|------------|-------|
| Primary blue | `var(--slack-active)` |
| Primary text | `var(--slack-text)` |
| Secondary text | `var(--slack-text-muted)` |
| Green (success) | `var(--slack-green)` |
| Yellow (warning) | `var(--slack-yellow)` |
| Red (error) | `var(--slack-red)` |
| Card border | `var(--card-border)` |
| Sidebar aubergine | `var(--slack-aubergine)` |
| Divider | `var(--slack-hairline)` |
| Link blue | `var(--slack-text-link)` |

**Exception:** Inline `background-color` on avatars (e.g., `style="background:#E8912D"`) is acceptable because avatar colors are persona-specific, not design-token decisions.

---

## Step 5 — Gaps vs Figma

When a Figma element has no SLDS/Block Kit equivalent, stop and tell the user:

> "The Figma frame uses [X]. This prototype's component set doesn't have a direct equivalent. The closest match is [Y], which differs in [Z]. Should I use [Y] or skip that element?"

Never approximate a missing component with custom CSS. The whole point of this template is SLDS/Block Kit purity.

---

## Step 6 — Wire it as a demo step

After writing the HTML, follow the `add-new-step.md` guide to:
- Add `id="step-your-id"` and class `msg step` or `step-block`
- Add a `DEMO_PHASE_DATA` entry describing what the user is looking at
- Add it to `DEMO_STEP_LABELS` in the right position
- Write a wiring function in `main.js`

---

## Modals vs steps

If the Figma frame is a **modal dialog** (overlay on top of the main content), do NOT implement it as a step reveal. Instead:

- Add it as a hidden `<div id="your-modal-overlay">` at the bottom of `index.html`
- Use `display: flex` / `display: none` toggle (see existing modals for pattern)
- Add open/close functions in `main.js`
- Trigger it from a CTA button via `onclick="openYourModal()"`

The existing modals (`#canvas-modal-overlay`, `#edit-modal-overlay`, `#opp-panel-overlay`) are good reference patterns.
