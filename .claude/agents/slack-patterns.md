# Agent guide: Slack component patterns

This is the canonical reference for all HTML/CSS patterns used in this prototype.
Read this before writing any new HTML to avoid inventing patterns that already exist.

---

## CSS custom properties (tokens)

All in `src/styles/tokens.css`. Never hardcode these values.

```
--slack-aubergine:       #3F0E40   Slack sidebar background
--slack-aubergine-side:  #4D1A4F   Sidebar panel
--slack-aubergine-hover: #350D36   Sidebar hover
--slack-purple-accent:   #611F69   App icon background, new-card border
--slack-active:          #1264A3   Primary blue (links, active state, primary buttons)
--slack-active-bg:       rgba(18,100,163,0.08)  Light blue fill
--slack-text:            #1D1C1D   Body text
--slack-text-muted:      #616061   Secondary text
--slack-text-link:       #1264A3   Link text
--slack-border:          rgba(29,28,29,.13)      Light border
--slack-border-strong:   rgba(29,28,29,.3)       Stronger border
--slack-hairline:        rgba(29,28,29,.13)       Divider lines
--slack-bg:              #FFFFFF   Main pane background
--slack-sidebar-text:    rgba(249,237,255,.78)   Sidebar text color
--slack-sidebar-active-bg: #F9EDFF  Sidebar active item background
--slack-hover:           #F8F8F8   Row hover background
--slack-green:           #007A5A   Success green
--slack-green-hover:     #148567   Green hover
--slack-yellow:          #ECB22E   Warning yellow
--slack-red:             #E01E5A   Error/danger red
--card-border:           rgba(29,28,29,.13)  Card border
--shadow-card:           0 1px 2px rgba(0,0,0,0.06)  Card shadow
--bk-border-color:       rgba(94,93,96,.13)   Block Kit border
```

---

## Message structure

Every message in the conversation follows this grid:

```html
<div class="msg">                     <!-- 2-column grid: avatar | content -->
  <div class="avatar jordan">JL</div>  <!-- or .avatar.app for the bot -->
  <div>
    <div class="meta">
      <span class="username">Name</span>
      <span class="app-tag">APP</span>  <!-- only for bot messages -->
      <span class="ts">9:41 AM</span>
    </div>
    <div class="body">
      Content here.
    </div>
  </div>
</div>
```

**Avatar variants:**
```html
<div class="avatar jordan">JL</div>     <!-- AE: orange background -->
<div class="avatar dealdesk">DD</div>   <!-- Deal Desk: green -->
<div class="avatar system">S</div>      <!-- System: gray -->
<div class="avatar app">                <!-- Bot: uses the logo image -->
  <img src="assets/icons/signals-logo.png" style="width:28px;height:28px;border-radius:4px;object-fit:cover;" alt="Sales Signals" />
</div>
```

For custom bot avatars, add a new `.avatar.yourname { background: #COLOR; }` rule in `src/styles/components/message.css`.

---

## Block Kit card

```html
<div class="bk-card">
  <div class="bk-header">
    <div class="bk-title">Title</div>
    <span style="font-size:11px;color:var(--slack-text-muted);">Subtitle</span>
  </div>
  <div class="bk-divider"></div>
  <div class="bk-section">
    <p>Paragraph content.</p>
  </div>
  <div class="bk-fields">
    <div class="label">Field name</div>
    <div class="value">Field value</div>
    <div class="label">Field name</div>
    <div class="value">Field value</div>
  </div>
  <div class="bk-divider"></div>
  <div class="bk-actions">
    <button class="btn primary" onclick="...">Primary action →</button>
    <button class="btn ghost" onclick="...">Secondary</button>
  </div>
</div>
```

**Card color variants (left border accent):**
```html
<div class="bk-card new">   <!-- purple — new/informational -->
<div class="bk-card attn">  <!-- yellow — attention required -->
<div class="bk-card ok">    <!-- green — success/complete -->
<div class="bk-card info">  <!-- blue — informational -->
```

---

## Buttons

```html
<button class="btn primary">Primary (green)</button>
<button class="btn blue">Primary (blue)</button>
<button class="btn ghost">Secondary (outline)</button>
<button class="btn danger">Destructive</button>
<button class="btn" disabled>Disabled</button>
```

Buttons go inside `<div class="bk-actions">`.

---

## Checkbox option list

Used for multi-select choices (e.g., "Select quote types"):

```html
<div class="opt-list">
  <label class="opt-row">
    <input type="checkbox" class="opt-cb" name="group" value="a" />
    <div>
      <div class="opt-title">Option Title</div>
      <div class="opt-desc">Short description of this option.</div>
    </div>
  </label>
  <label class="opt-row opt-disabled">
    <input type="checkbox" class="opt-cb" disabled />
    <div>
      <div class="opt-title">Unavailable Option</div>
      <div class="opt-desc">Not available in this demo.</div>
    </div>
  </label>
</div>
```

---

## Status pills

```html
<!-- Approval tier -->
<span class="approval-pill auto">✓ Auto-approved</span>    <!-- green -->
<span class="approval-pill mgr">⚠ Manager approval</span>  <!-- yellow -->
<span class="approval-pill dd">Deal Desk required</span>    <!-- red -->
<span class="approval-pill vp">VP approval required</span>  <!-- dark purple -->

<!-- Metric tags -->
<span class="metric-pill positive">Win 61%</span>
<span class="metric-pill">Win 52%</span>
<span class="metric-pill warning">vs. similar −2 pts</span>
<span class="metric-pill negative">vs. similar −6 pts</span>
```

---

## Typing indicator

Shows animated dots while the bot "thinks":

```html
<div class="msg typing-indicator" id="typing-your-id">
  <div class="avatar app" style="opacity:.5;">
    <img src="assets/icons/signals-logo.png" style="width:28px;height:28px;border-radius:4px;object-fit:cover;" alt="" />
  </div>
  <div id="typing-dots-your-id" style="display:flex;gap:4px;align-items:center;padding:10px 0;">
    <span></span><span></span><span></span>
  </div>
</div>
```

Show/hide via `.classList.add('visible')` / `.classList.remove('visible')`.

---

## Warning and info banners

```html
<div class="banner">
  <b>Warning:</b> Verify payment terms before submitting.
</div>

<div class="banner info">
  <b>Note:</b> This step is in read-only mode.
</div>
```

---

## Chips / tags

For compact metadata tags:

```html
<div class="chips">
  <span class="chip">Healthcare</span>
  <span class="chip">Q4 2026</span>
  <span class="chip">New Logo</span>
</div>
```

---

## Step visibility system

Steps start hidden. The JS adds `.visible` to reveal them.

```css
.step       { display: none; }          /* hidden by default */
.step.visible { display: grid; animation: stepIn 0.35s ease-out; }

.step-block { display: none; }
.step-block.visible { display: block; animation: stepIn 0.35s ease-out; }
```

Never override this with inline styles. Never add `display:block` to a step element.

---

## Flow visibility

Flow 01 and Flow 02 content is shown/hidden by a class on `<body>`:

```css
body.show-flow-01 .flow-01 { display: block; }
body.show-flow-02 .flow-02 { display: block; }
```

To make a block Flow-01-only: `<div class="flow-01 step" id="step-x">`.

---

## Things that do NOT exist in this component set

If the user asks for these, explain the gap and offer the closest alternative:

- Slack thread replies (not implemented — use sequential messages instead)
- Slack emoji reactions
- File attachment previews
- Rich text formatting toolbar (the composer UI exists but is non-functional)
- Dark mode
- Mobile responsive layout
- Any chart or graph component
