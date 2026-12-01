# How to ask Claude to modify this prototype

This guide gives you ready-to-use prompts for every common task. Copy, fill in the brackets, and send.

The prototype's `.claude/` folder contains detailed instructions that Claude reads automatically when you open this project in Claude Code. You don't need to explain the file structure — just describe what you want.

---

## Before asking anything: give Claude context

Start every session by opening the project folder in Claude Code (VS Code extension or the `claude` CLI). Claude will read the project rules automatically. Then describe what you want.

If Claude seems confused about the structure, say:
> "Read the .claude/CLAUDE.md file in this project first, then answer."

---

## Swapping the account

**Minimal swap** (just the data files):
> "Change the demo account from Ascension Health Alliance to [Company Name]. Update data/account.js with: company name [X], industry [X], product [X], ACV [X], renewal date [X], seats used [X] of [X] total, and AE name [X]."

**Full swap** (data files + all HTML references):
> "Update the prototype to use [Company Name] instead of Ascension Health Alliance. Change data/account.js with the new account details, update all references in data/demo-steps.js, and update the conversation text in index.html wherever the old company name appears."

**Change the AE persona:**
> "Update the AE persona in data/account.js. New name: [Full Name], initials: [XX], first name: [Name], avatar color: [hex color]."

---

## Changing the demo narration

**Update one step's description:**
> "In data/demo-steps.js, update the description and CTA for the step 'step-scenarios'. New description: [your text]. New CTA: 'Click [Button Label] to [action].'"

**Rewrite all Flow 01 narration for a different product:**
> "Rewrite all the desc and cta fields in DEMO_PHASE_DATA for flow '01' in data/demo-steps.js to match a demo about [product/feature]. The core story is [1–2 sentence summary of what the demo shows]."

---

## Adding a new demo step

**Add a bot message with a card:**
> "Add a new demo step after 'step-challenges' in index.html. The step should show a message from Sales Signals with a Block Kit card titled '[Card Title]'. The card should have [describe content: fields, text, buttons]. Wire it with a primary button labeled '[Button Label]' that advances to the next step. Add the corresponding entry to DEMO_PHASE_DATA in data/demo-steps.js with phase [N], section '[SECTION NAME]', title '[short title]', and desc '[description of what the user is seeing].'"

**Add a simple AE reply:**
> "Add a new step after 'step-consumption' showing a short reply from Jordan Lee (the AE). The message text is: '[message text]'. The step ID should be 'step-ae-reply'. Add it to DEMO_STEP_LABELS in data/demo-steps.js."

**Add a step with a choice (checkboxes):**
> "Add a new step after [step-id] that asks the user to choose between [option A] and [option B] using a checkbox list. Include a primary 'Submit →' button. Add the DEMO_PHASE_DATA entry with section '[SECTION NAME]'."

---

## Implementing a Figma design as a step

**Share a Figma frame:**
> "I have a Figma design at [Figma URL]. Implement it as a new demo step after 'step-[id]'. The step should be a message from Sales Signals. Use the Block Kit card component patterns from this project."

**Describe a screen without a Figma link:**
> "Add a new step after 'step-scenarios' showing a confirmation card. The card should have: a title 'Quote submitted for approval', two fields (Account: [X], Scenario: [Y]), and a green success message. Include a 'Track status →' button."

---

## Updating pricing scenarios

**Change a scenario price:**
> "Update Scenario 2 (Recommended) to show a total price of $112,000 at 14% blended discount. Update data/scenarios.js and the matching HTML card in index.html."

**Add a fourth scenario:**
> "Add a fourth pricing scenario card after Scenario 3. Name: [name], term: [X] mo, total price: [X], blended discount: [X]%, products: [product A at $X/user × Y users, product B at $X]. Approval tier: [auto/manager/deal desk/VP]. Add the entry to data/scenarios.js too."

**Remove a scenario:**
> "Remove the Scenario 3 card entirely from the prototype. Remove its entry from data/scenarios.js and the scenario stack in index.html. Keep Scenarios 1 and 2."

---

## Changing colors and branding

**Swap the sidebar color:**
> "Change the Slack sidebar color from aubergine purple to [describe color, e.g. dark navy #0D1B2A]. Update the relevant tokens in src/styles/tokens.css. Don't change any component CSS files."

**Update the app icon:**
> "Replace the Sales Signals logo with the file [filename] that I've added to assets/icons/. Update all references in index.html where the signals-logo.png src appears."

---

## Adding a modal dialog

> "Add a modal dialog that opens when the user clicks '[Button Label]' in [step description]. The modal should show [describe content]. Include a close button and a primary action '[Label]'."

---

## Fixing something that looks broken

> "The [describe what looks wrong] in the prototype is broken. Here's what I expected: [X]. Here's what I see: [Y]. Please check [the relevant step / the data files / the CSS] and fix it without changing anything else."

---

## Tips for getting better results

**Be specific about where things should go.** "Add a step after the challenges card" is better than "add a step somewhere in the middle."

**Mention the step ID if you know it.** The step IDs are labelled in the HTML as comments like `<!-- STEP 3 — Customer Challenges -->`.

**Describe the visual outcome, not the code.** "Show a green success banner that says 'Quote submitted'" is better than "set display:block on the div."

**Ask for one thing at a time.** Small, focused changes are easier to verify and undo than large ones.

**Always refresh your browser after a change.** The prototype doesn't hot-reload — you need to hit refresh to see updates.
