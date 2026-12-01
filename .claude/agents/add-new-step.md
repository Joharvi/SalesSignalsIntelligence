# Agent guide: Add a new demo step

Use this guide whenever the user asks to:
- "Add a step showing [feature]"
- "Add a new screen after step X"
- "Add a message from Quinn explaining Y"

---

## The 4-file checklist

Every new step requires changes in exactly these places:

| File | What to add |
|------|------------|
| `index.html` | The HTML block for the step |
| `data/demo-steps.js` | The step's PHASE_DATA entry (panel narration) |
| `data/demo-steps.js` | The step's entry in DEMO_STEP_LABELS |
| `src/js/main.js` | A function wiring the CTA button to `advance()` |

Never add all four in one go. Do them in order and verify each before moving on.

---

## Step 1 — Write the HTML block in `index.html`

Steps live inside the `.conversation` div, inside the `#messages-pane` pane.

Find the step that comes BEFORE your new step and insert after it.

**Every step uses one of two patterns:**

### Pattern A: A message from the app bot (most common)

```html
<!-- ========= STEP N — Your step name ========= -->
<div class="msg step" id="step-your-id">
  <div class="avatar app">
    <img src="assets/icons/signals-logo.png"
         style="width:28px;height:28px;border-radius:4px;object-fit:cover;"
         alt="Sales Signals" />
  </div>
  <div>
    <div class="meta">
      <span class="username">Sales Signals</span>
      <span class="app-tag">APP</span>
      <span class="ts">9:43 AM</span>
    </div>
    <div class="body">
      Introductory sentence here.
      <div class="bk-card" style="margin-top:8px;">
        <div class="bk-header">
          <div class="bk-title">Card Title</div>
        </div>
        <div class="bk-divider"></div>
        <div class="bk-section">
          <p>Card body content.</p>
        </div>
        <div class="bk-actions">
          <button class="btn primary" onclick="yourFunction(this)">Label →</button>
          <button class="btn ghost" onclick="otherFunction(this)">Other label</button>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Pattern B: A message from the AE (Jordan)

```html
<!-- ========= STEP N — AE reply ========= -->
<div class="msg step" id="step-your-id">
  <div class="avatar jordan">JL</div>
  <div>
    <div class="meta">
      <span class="username">Jordan Lee</span>
      <span class="ts">Today at 9:44 AM</span>
    </div>
    <div class="body">
      Message text here.
    </div>
  </div>
</div>
```

### Pattern C: A non-message block (inline reveal, not a message)

```html
<!-- ========= STEP N — Inline block ========= -->
<div class="step-block" id="step-your-id">
  <!-- Any HTML content; use bk-card if it's a structured card -->
</div>
```

**Rules for the HTML block:**
- `id` must be unique across the entire file. Format: `step-kebab-name`
- Class is `msg step` for messages, `step-block` for non-message reveals
- Never add `display` or `visibility` inline styles — visibility is controlled by `.visible` class
- Do not use inline `<style>` blocks

---

## Step 2 — Add the PHASE_DATA entry in `data/demo-steps.js`

Find `window.DEMO_PHASE_DATA` and add your entry. Match the flow it belongs to.

```javascript
'step-your-id': {
  flow: '01',          // '01' = New Business, '02' = Early Renewal
  phase: 3,            // Which phase number (1–5 for flow 01, 1–4 for flow 02)
  total: 5,            // Total phases in this flow (5 for flow 01, 4 for flow 02)
  section: 'SECTION NAME',  // ALL CAPS, shown in the panel header
  title: 'Short punchy headline.',
  desc: 'One or two sentences describing what the user is looking at and why it matters.',
  cta: 'Click <strong>Button Label</strong> to proceed',
  nextTarget: 'btn-your-button-id'   // OR nextFn: 'yourFunctionName'
},
```

**`nextTarget` vs `nextFn`:**
- `nextTarget` — the panel's Next button will click the element with that ID automatically
- `nextFn` — calls `window[functionName]()` for steps that need conditional logic before advancing
- Omit both if the panel's Next button should use generic text-matching fallback

---

## Step 3 — Add to DEMO_STEP_LABELS in `data/demo-steps.js`

Find `window.DEMO_STEP_LABELS` (for Flow 01) or `window.DEMO_ER_STEP_LABELS` (for Flow 02) and insert at the correct position in the array. Order matters — it drives the step counter.

```javascript
{ id: 'step-your-id', label: 'Short label for step counter' },
```

---

## Step 4 — Wire the CTA button in `src/js/main.js`

Add a function that calls `advance()` with the IDs to reveal, and optionally a typing indicator.

**Simple advance (no typing delay):**
```javascript
function yourFunction(btn) {
  advance(['step-your-id'], btn);
}
```

**Advance with typing indicator (makes it feel like the bot is "thinking"):**
```javascript
function yourFunction(btn) {
  btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
    b.disabled = true;
    b.style.opacity = '0.55';
  });
  // Show typing dots
  document.getElementById('typing-your-id').classList.add('visible');
  setTimeout(() => {
    document.getElementById('typing-your-id').classList.remove('visible');
    advance(['step-your-id'], null);
  }, 1800);
}
```

To use a typing indicator, add this HTML just before your step:
```html
<div class="msg typing-indicator" id="typing-your-id">
  <div class="avatar app" style="opacity:.5;">Q</div>
  <div id="typing-dots-your-id" style="display:flex;gap:4px;align-items:center;padding:10px 0;">
    <span></span><span></span><span></span>
  </div>
</div>
```

---

## Common mistakes to avoid

- **Don't add a step ID to `DEMO_STEP_LABELS` but forget `DEMO_PHASE_DATA`** — the panel will go blank when that step activates
- **Don't reuse an existing step ID** — it breaks the `.visible` reveal logic
- **Don't call `advance()` from an inline onclick with HTML inside** — keep all logic in `main.js` functions
- **Don't add `class="visible"` to a step in the HTML** — it should start hidden
