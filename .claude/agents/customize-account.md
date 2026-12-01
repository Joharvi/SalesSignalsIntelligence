# Agent guide: Customize for a new account

Use this guide whenever the user asks to:
- "Change this to show [Company Name] instead of Ascension Health"
- "Update the account to [new customer]"
- "Adapt this demo for [industry / product]"

---

## The two-file approach

All account-specific data lives in exactly two files:

| File | What to change |
|------|---------------|
| `data/account.js` | Company name, ACV, seats, renewal date, AE persona |
| `data/demo-steps.js` | All step descriptions and CTAs that mention the account by name |

Do not search-replace in `index.html` directly. Use `data-account` bindings for values that repeat.

---

## Step 1 — Update `data/account.js`

Replace all values in `window.DEMO_ACCOUNT` with the new account's details.

```javascript
window.DEMO_ACCOUNT = {
  companyName:    "Salesforce",          // Full legal name
  companyShort:   "Salesforce",          // Short name used in prose
  industry:       "Technology",
  product:        "Sales Cloud Enterprise",
  acv:            "$320K",
  renewalDate:    "Mar 31, 2027",
  seatsUsed:      820,
  seatsTotal:     1000,
  seatsPercent:   "82%",
  seatsLabel:     "820 of 1,000 seats activated",
  daysToRenewal:  90,

  ae: {
    name:     "Alex",
    fullName: "Alex Rivera",
    initials: "AR",
    color:    "#1264A3"   // Background color for the AE avatar circle
  },

  flow02: { ... }  // Update if Flow 02 is used, otherwise leave as-is
};
```

**How the binding works:** Elements in `index.html` that have a `data-account` attribute are filled by `src/js/data-loader.js` at load time. For example, `<span data-account="acv">` becomes `$320K`. Dot paths work too: `data-account="ae.name"` resolves to `Alex`.

Currently bound elements (will auto-update):
- Intro modal: company name, AE first name
- Consumption card: ACV value, renewal date, seat %, seat count label

**Elements NOT bound (still hardcoded in index.html):**
- Message thread prose ("Before we build scenarios for Ascension Health...")
- The opportunity table rows
- The challenges and POV content

For a quick demo swap, update `account.js` and `demo-steps.js` — the most visible values (card metrics, intro modal, panel narration) will reflect the new account. For a thorough swap, also search `index.html` for the old company name and update the prose.

---

## Step 2 — Update `data/demo-steps.js`

Find every occurrence of the old company name in the `DEMO_PHASE_DATA` object and replace it with the new one.

Look for these patterns:
```javascript
desc: "... Ascension Health's CFO just requested pricing 12 minutes ago.",
// → replace with new account context

desc: "... $480K ACV. 87% seats. 65 days to act.",
// → replace with new account's numbers

cta: 'Click <strong>Prepare proposal</strong> on Ascension Health Alliance',
// → replace with new account name
```

The description fields in `DEMO_PHASE_DATA` are the narration the designer reads aloud during the demo. Make them specific to the new account — generic descriptions make demos feel hollow.

---

## Step 3 — Update `data/scenarios.js` (if pricing changes)

If the account has different products or pricing, update the scenario data:

```javascript
window.DEMO_SCENARIOS = [
  {
    name:            "Sales Cloud Expansion",   // New product name
    totalPrice:      "$92,400",                 // New price
    blendedDiscount: "8%",
    // ... update all fields
  }
];
```

Note: The scenario CARDS in `index.html` are currently hardcoded HTML, not rendered from `scenarios.js`. Changing `scenarios.js` does not auto-update the cards — you must also update the card HTML. Use `scenarios.js` as the source of truth to track what the cards should show.

---

## Step 4 — Search for remaining hardcoded references (optional, for thorough swap)

```bash
grep -n "Ascension Health\|$480K\|Dec 31, 2026\|1,740\|Health Cloud Enterprise" index.html
```

Common hardcoded locations:
- `index.html` line ~752: "...snapshot for **Ascension Health Alliance**"
- `index.html` line ~757: "Key account and product metrics for..."
- `index.html` line ~770: "65 days remaining" (days-to-renewal, not data-bound)
- `index.html` line ~922: "...Ascension Health's situation..."
- Various challenge and POV description paragraphs

Update these manually to match the new account's story.

---

## What to avoid

- **Do not use find-replace on the entire `index.html` blindly** — some instances are inside JavaScript strings or comments
- **Do not change the `id` attributes on step elements** — the JS depends on them
- **Do not add new CSS for the new account's brand colors** — put any new colors in `tokens.css` as CSS custom properties
