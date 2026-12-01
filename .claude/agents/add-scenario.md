# Agent guide: Add a pricing scenario card

Use this guide whenever the user asks to:
- "Add a fourth pricing scenario"
- "Add a [product] option to the scenario cards"
- "Change what the scenario cards show"

---

## How the scenario section works

The three scenario cards live in a `<div class="scenario-stack">` inside the step with id `step-scenarios`. Each card is a `<div class="scenario-full">` (or `scenario-full recommended` for the highlighted one).

The step is revealed by `advance(['step-scenarios'], ...)` called from `src/js/main.js`.

Each card has:
1. **Header** — scenario name, term, total price, blended discount
2. **Punchline** — one sentence positioning the scenario
3. **Intel block** — top challenge, what we're solving, recommended sales angle
4. **Compact product list** — product name + price rows
5. **Full quote table** (hidden, revealed by a toggle) — detailed SKU table with quantity, term, dates, list price, discount, sales price
6. **Edit panel** (hidden) — interactive discount inputs that recalculate the total
7. **Spiff row** — eligible/ineligible incentives
8. **Footer** — approval tier, win-rate metrics, action buttons

---

## Step 1 — Add the entry in `data/scenarios.js`

Add a new object to `window.DEMO_SCENARIOS`. Copy the structure of an existing entry and fill in all fields. This is the source of truth.

```javascript
{
  id:              "your-id",        // Must match HTML ids below
  label:           "Scenario 4",
  name:            "Full Platform",
  term:            "36 mo",
  subtitle:        "All three clouds",
  totalPrice:      "$450,000",
  totalRaw:        450000,
  blendedDiscount: "20%",
  isRecommended:   false,

  approvalTier:    "vp",             // "auto" | "mgr" | "dd" | "vp"
  approvalLabel:   "VP approval required",
  winRate:         "38%",
  simDelta:        "vs. similar −5 pts",
  simDirection:    "negative",       // "positive" | "negative"
  acvDisplay:      "ACV +$150,000",  // Annual portion if multi-year
  commission:      "~$45,000",

  punchline: "One sentence positioning this option for the customer.",

  intel: {
    challenge:   "The core problem this scenario directly solves.",
    solving:     "How this specific product combination addresses it.",
    salesAngle:  "The angle to use in the meeting room."
  },

  products: [
    { name: "Product A", sku: "SKU-A", qty: 100, term: "36 mo",
      listPrice: 500, discount: 20, salesPrice: 400, total: 480000 }
  ],

  spiffs: [
    { label: "Q4 New Logo Accelerator", eligible: true  },
    { label: "Multi-Year Bonus",         eligible: true  }
  ]
}
```

---

## Step 2 — Add the HTML card in `index.html`

Find the `<div class="scenario-stack">` inside `id="step-scenarios"` and add your card after the last existing one.

**Full card template (copy and fill in):**

```html
<!-- Scenario 4 -->
<div class="scenario-full">
  <div class="scenario-full-header">
    <div>
      <h3>Scenario 4 <span class="edited-badge" id="edited-your-id">Edited</span></h3>
      <div class="sub">36 mo · All three clouds</div>
    </div>
    <div class="totals">
      <div>Total Pricing (3 year)</div>
      <div class="big">$450,000</div>
      <div>Blended discount 20%</div>
    </div>
  </div>

  <div class="scenario-punchline">
    One sentence positioning this option for the customer.
  </div>

  <div class="intel-block">
    <div class="intel-row challenge">
      <div class="intel-label">Top challenge</div>
      <div class="intel-value">The core problem this scenario directly solves.</div>
    </div>
    <div class="intel-row">
      <div class="intel-label">What we're solving</div>
      <div class="intel-value">How this specific product combination addresses it.</div>
    </div>
    <div class="intel-row angle">
      <div class="intel-label">Recommended sales angle</div>
      <div class="intel-value">The angle to use in the meeting room.</div>
    </div>
  </div>

  <div class="compact-products">
    <div class="compact-product-row">
      <div class="compact-product-name">Product A<span class="sku-inline">SKU-A · 100 users · 36 mo · 20% off</span></div>
      <div class="compact-product-amount">$450,000</div>
    </div>
    <div class="compact-product-row total-row">
      <div class="compact-product-name">Grand total</div>
      <div class="compact-product-amount" id="compact-total-your-id">$450,000</div>
    </div>
  </div>

  <!-- Edit panel: must match function IDs below -->
  <div class="edit-panel" id="edit-your-id">
    <div class="edit-panel-header">
      <span>Suggest adjustments <span class="edit-hint">— enter new discounts and I'll recalculate</span></span>
      <span class="edit-hint">Approval thresholds: 0–20% Manager · 21–30% Deal Desk · &gt;30% VP</span>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr>
          <th class="edit-th" style="width:40%">Product</th>
          <th class="edit-th num">List Price</th>
          <th class="edit-th num">Discount %</th>
          <th class="edit-th num">Sales Price</th>
          <th class="edit-th num">Total Pricing</th>
        </tr>
      </thead>
      <tbody id="edit-rows-your-id">
        <tr>
          <td class="edit-td">Product A <span style="font-size:10px;color:var(--slack-text-muted);font-family:monospace">SKU-A</span><br><span class="edit-hint">100 users</span></td>
          <td class="edit-td num">$500</td>
          <td class="edit-td num">
            <input class="disc-input" type="number" min="0" max="50" step="0.5"
              value="20"
              data-list="500" data-qty="100"
              data-scenario="your-id" data-idx="0"
              oninput="recalcEdit(this)">%
          </td>
          <td class="edit-td num" id="ey0-sales">$400</td>
          <td class="edit-td num" id="ey0-total">$480,000</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td class="edit-td" colspan="3" style="font-weight:700;text-align:right">
            New grand total &nbsp;
            <span id="ey-approval" class="approval-pill auto" style="margin-left:4px;">✓ Auto-approved</span>
          </td>
          <td class="edit-td num" colspan="2" style="font-weight:700;font-size:14px;" id="ey-grand">$480,000</td>
        </tr>
      </tfoot>
    </table>
    <div style="padding:10px 14px;display:flex;gap:8px;border-top:1px solid var(--slack-hairline);">
      <button class="btn primary" onclick="applyEdit('your-id', this)">Apply changes</button>
      <button class="btn ghost" onclick="closeEdit('your-id')">Cancel</button>
    </div>
  </div>

  <div class="spiff-row">
    <span class="spiff-label">Spiffs</span>
    <span class="spiff-tag eligible">Q4 New Logo Accelerator</span>
    <span class="spiff-tag eligible">Multi-Year Bonus</span>
  </div>

  <div class="scenario-full-footer">
    <div class="metrics">
      <span class="approval-pill vp" id="pill-approval-your-id">VP approval required</span>
      <span class="metric-pill negative" id="pill-sim-your-id">vs. similar −5 pts</span>
      <span class="metric-pill" id="pill-win-your-id">Win 38%</span>
      <span class="metric-pill" id="pill-acv-your-id">ACV +$150,000</span>
      <span class="metric-pill" id="pill-comm-your-id" title="Estimated commission">Commission ~$45,000</span>
    </div>
    <div class="card-actions">
      <button class="btn ghost" id="btn-edit-your-id" onclick="toggleEdit('your-id', this)">Edit</button>
      <button class="btn ghost" onclick="openScenarioCanvas('your-id')">Full detail</button>
    </div>
  </div>
</div>
```

---

## Step 3 — ID substitution

In the HTML above, replace every occurrence of `your-id` with your scenario's actual ID (e.g., `full-platform`). The IDs must match exactly between:
- `id="edit-your-id"` (edit panel container)
- `id="edit-rows-your-id"` (edit table body)
- `data-scenario="your-id"` (discount inputs)
- `id="pill-approval-your-id"` etc. (metric pills)
- `id="btn-edit-your-id"` (edit toggle button)
- `id="compact-total-your-id"` (compact view total)
- `id="edited-your-id"` (edited badge)

The functions `toggleEdit('your-id', ...)`, `applyEdit('your-id', ...)`, `closeEdit('your-id')`, and `openScenarioCanvas('your-id')` in `main.js` already accept any scenario ID as a string — no changes to `main.js` are needed.

---

## Approval tier CSS classes

| Tier | Class | When to use |
|------|-------|-------------|
| Auto-approved | `approval-pill auto` | Discount ≤ 20% |
| Manager | `approval-pill mgr` | Discount 21–30% |
| Deal Desk | `approval-pill dd` | Discount > 30% |
| VP | `approval-pill vp` | Strategic, multi-year, or > 35% |

---

## Metric pill sentiment

| Direction | Class | When to use |
|-----------|-------|-------------|
| Positive | `metric-pill positive` | Win rate or sim delta is better than average |
| Neutral | `metric-pill` | Neutral (no modifier) |
| Warning | `metric-pill warning` | Slightly below average |
| Negative | `metric-pill negative` | Below average |
