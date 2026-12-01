// ============================================================
// demo-steps.js — demo panel narration and step metadata
// Edit this file to customize the guided demo for any Slack app prototype.
// Do NOT edit src/js/main.js to change step text — change it here.
// ============================================================

// Flow 01 step order (used by the step counter)
window.DEMO_STEP_LABELS = [
    { id: 'step-home',             label: 'Choose an opportunity' },
    { id: 'step-slashcmd',         label: 'Account confirmed' },
    { id: 'step-url-prompt',       label: 'Website URL requested' },
    { id: 'step-url-typed',        label: 'URL provided' },
    { id: 'step-pov',              label: 'Customer challenges surfaced' },
    { id: 'step-pov-context',      label: 'Adding context' },
    { id: 'step-pov-updated',      label: 'POV updated with context' },
    { id: 'step-pov-context2',     label: 'Adding more context' },
    { id: 'step-oppsummary',       label: 'Confirm opportunity' },
    { id: 'step-challenges',        label: 'Review customer challenges' },
    { id: 'step-challenge-confirm', label: 'Review customer challenges' },
    { id: 'step-add-context',       label: 'Add context' },
    { id: 'step-considerations',    label: 'Add context' },
    { id: 'step-scenario-preview', label: 'Review scenario plan' },
    { id: 'step-scenarios',        label: 'Pick a pricing scenario' },
    { id: 'step-next-action',      label: 'Choose next action' },
    { id: 'step-pick-scenario',    label: 'Select scenario to submit' },
    { id: 'step-deck-gen',         label: 'Review deck content' },
    { id: 'step-deck-done',        label: 'Proposal deck generated' },
    { id: 'step-deck-next',        label: 'Choose next action' },
    { id: 'step-canvas-sent',        label: 'Shared for feedback' },
    { id: 'step-manager-feedback',   label: 'Jordan returns with feedback' },
    { id: 'step-dealdesk-gate',      label: 'Deal Desk review required' },
    { id: 'step-dealdesk-approved',  label: 'Case submitted to Deal Desk' },
    { id: 'step-dd-wait-options',    label: 'Choose next action' },
    { id: 'step-po-check',           label: 'PO requirement flagged' },
    { id: 'step-billing',            label: 'Billing details' },
    { id: 'step-billing-confirmed', label: 'Billing confirmed' },
    { id: 'step-billing-proceed',   label: 'Proceed to terms' },
    { id: 'step-dd-notify-confirm', label: 'Watching for Deal Desk response' },
    { id: 'step-dd-nudge-prompt',  label: 'Flag urgency to Deal Desk' },
    { id: 'step-dd-nudge-sent',    label: 'Nudge sent to Deal Desk & Rev Rec' },
    { id: 'step-dd-response',      label: 'Deal Desk counter-proposal' },
    { id: 'step-dd-accepted',      label: 'Approved scenario' },
    { id: 'step-terms',            label: 'Pricing terms' },
    { id: 'step-terms-card',       label: 'Review terms' },
    { id: 'step-lines',            label: 'Quote preview' },
    { id: 'step-pdf',              label: 'PDF & email' },
    { id: 'step-org62',            label: 'Published to Org 62' },
    { id: 'step-manager',          label: 'Manager approves' },
    { id: 'step-published',        label: 'Quote published' },
  ];

// Flow 03 step order (Existing Business)
window.DEMO_EB_STEP_LABELS = [
    { id: 'step-home-er',      label: 'Choose a renewal' },
    { id: 'eb-step-signal',    label: 'Opportunity detected' },
    { id: 'eb-step-footprint', label: 'Account footprint' },
    { id: 'eb-step-scenarios', label: 'Pick a pricing scenario' },
    { id: 'eb-step-manager',   label: 'Send for review' },
    { id: 'eb-step-deck-gen',  label: 'Generate proposal deck' },
    { id: 'eb-step-deck-done', label: 'Proposal complete' },
  ];

// Flow 02 step order (Early Renewal)
window.DEMO_ER_STEP_LABELS = [
    { id: 'step-home-er',            label: 'Choose a renewal' },
    { id: 'step-er-oppconfirm',      label: 'Confirm opportunity' },
    { id: 'step-er-contractconfirm', label: 'Confirm contract' },
    { id: 'step-er-renewaltype',     label: 'Confirm renewal type' },
    { id: 'step-er-credit',          label: 'Confirm credit lines' },
    { id: 'step-er-sops-draft',      label: 'Review SOPs ticket' },
    { id: 'step-er-sops-done',       label: 'SOPs ticket submitted' },
    { id: 'step-er-billing',         label: 'Billing details' },
    { id: 'step-er-terms',           label: 'Set terms' },
    { id: 'step-er-terms-card',      label: 'Review & confirm terms' },
    { id: 'step-er-quote-preview',   label: 'Review quote' },
    { id: 'step-er-sops-resolved',   label: 'SOPs resolved — publish ready' },
    { id: 'step-er-org62',           label: 'Published to Org 62' },
  ];

// Demo panel content: phase labels, titles, descriptions, and CTAs for every step
window.DEMO_PHASE_DATA = {
    // ── Flow 01 · New Business ──────────────────────────────
    'step-home': {
      flow: '01', phase: 1, total: 5, section: 'OPPORTUNITY DETECTION',
      title: 'One signal. One click. Proposal started.',
      desc: 'The Signals app surfaces different signals which indicate customers\' buying intent, indicating the start of a negotiation or proposal stage for AEs.',
      cta: 'Click <strong>Ascension Health — Digital Transformation</strong> to review the opportunity',
      nextTarget: 'opp-link-ascension'
    },
    'step-slashcmd': {
      flow: '01', phase: 2, total: 5, section: 'OPPORTUNITY CONFIRMED',
      title: 'Ascension Health Alliance confirmed.',
      desc: 'Jordan clicked Prepare Proposal on the Ascension Health — Digital Transformation opportunity. Sales Signals is ready to research the customer.',
      cta: 'Click <strong>Share URL →</strong> when prompted',
      nextTarget: 'btn-url-submit'
    },
    'step-url-prompt': {
      flow: '01', phase: 2, total: 5, section: 'CUSTOMER RESEARCH',
      title: 'Agent asks for the customer website.',
      desc: 'Sales Signals needs the customer\'s website URL to surface relevant challenges and opportunity areas before building pricing scenarios.',
      cta: 'Click <strong>Share URL →</strong>',
      nextTarget: 'btn-url-submit'
    },
    'step-url-typed': {
      flow: '01', phase: 2, total: 5, section: 'CUSTOMER RESEARCH',
      title: 'URL submitted. Agent is researching.',
      desc: 'Jordan shared ascensionhealth.org. Sales Signals is cross-referencing the website with the account POV to surface the most relevant customer challenges.',
      cta: 'Wait for <strong>Sales Signals</strong> to surface the POV',
    },
    'step-pov': {
      flow: '01', phase: 3, total: 5, section: 'CUSTOMER CHALLENGES',
      title: 'Three challenges. Three paths to close.',
      desc: 'Sales Signals surfaced Ascension\'s key challenges: contact center scaling, manual scheduling costs, and an upcoming QBR. Add context the CRM can\'t capture, or generate scenarios now.',
      cta: 'Click <strong>Add Context</strong> to sharpen the output, or <strong>Generate Scenarios →</strong> to proceed',
      nextTarget: 'btn-pov-add-context'
    },
    'step-pov-context': {
      flow: '01', phase: 2, total: 5, section: 'CUSTOMER CHALLENGES',
      title: 'Share what the CRM can\'t.',
      desc: 'Type any deal context the agent should factor in — competitor activity, stakeholder dynamics, budget constraints. Attach PDF docs or Gemini recording notes if you have them.',
      cta: 'Fill in context and click <strong>Submit context →</strong>',
      nextTarget: 'btn-pov-context-submit'
    },
    'step-pov-updated': {
      flow: '01', phase: 3, total: 5, section: 'CUSTOMER CHALLENGES',
      title: 'POV updated with your context.',
      desc: 'Sales Signals has factored in everything you shared. Ready to build scenarios — generate now, or add more context if needed.',
      cta: 'Click <strong>Generate Scenarios →</strong>',
      nextTarget: 'btn-pov-generate'
    },
    'step-pov-context2': {
      flow: '01', phase: 3, total: 5, section: 'CUSTOMER CHALLENGES',
      title: 'Add more context.',
      desc: 'Share anything else the agent should consider. When ready, Sales Signals will build three pricing scenarios grounded in Ascension\'s challenges.',
      cta: 'Fill in context and click <strong>Generate Scenarios →</strong>',
      nextTarget: 'btn-pov-context-submit2'
    },
    'step-consumption': {
      flow: '01', phase: 2, total: 5, section: 'ACCOUNT FOOTPRINT',
      title: '$480K ACV. 87% seats. 65 days to act.',
      desc: 'Ascension Health Alliance is near capacity on Health Cloud Enterprise (1,740 of 2,000 seats). Contract renewal is Dec 31, 2026 — auto-renew is off. This footprint shapes every scenario.',
      cta: 'Click <strong>Continue →</strong> to review customer challenges',
      nextTarget: 'btn-consumption-continue'
    },
    'step-opp-type': {
      flow: '01', phase: 2, total: 5, section: 'ACCOUNT FOOTPRINT',
      title: 'Select the quote types to explore.',
      desc: 'Sales Signals is asking which types of quotes to build — Add On, Renewal, or both. Select at least one to unlock the scenario generator.',
      cta: 'Select an option then click <strong>Submit →</strong>',
      nextFn: 'dpNextOppType'
    },
    'step-challenges': {
      flow: '01', phase: 3, total: 5, section: 'CUSTOMER CHALLENGES',
      title: 'Three blockers. Three paths to expansion.',
      desc: 'Sales Signals pulled 3 challenges from Ascension\'s Account POV: contact center scaling, manual scheduling costs, and a November QBR tied to the Dec 31 renewal. Review before generating scenarios.',
      cta: 'Click <strong>Yes, generate scenarios →</strong>',
      nextTarget: 'btn-yes-scenarios'
    },
    'step-challenge-confirm': {
      flow: '01', phase: 3, total: 5, section: 'CUSTOMER CHALLENGES',
      title: 'Does this match your read of the account?',
      desc: 'Sales Signals is asking whether the three POV challenges reflect your understanding. Confirm to move straight to scenarios, or add context to sharpen the output.',
      cta: 'Click <strong>Yes, generate scenarios →</strong>',
      nextTarget: 'btn-yes-scenarios'
    },
    'step-add-context': {
      flow: '01', phase: 3, total: 5, section: 'ADD YOUR CONTEXT',
      title: 'You know this deal. Signals doesn\'t — yet.',
      desc: 'Add what the CRM can\'t capture: competitor activity, stakeholder concerns, pricing constraints. Signals uses it to shape every scenario it builds.',
      cta: 'Type your context and click <strong>Submit context →</strong>'
    },
    'step-considerations': {
      flow: '01', phase: 3, total: 5, section: 'ADD YOUR CONTEXT',
      title: 'One last check before scenarios generate.',
      desc: 'Signals is asking about deal factors — budget ceiling, timing pressure, competitive situation. Add what\'s relevant, or skip straight to scenario generation.',
      cta: 'Click <strong>Submit context →</strong> or <strong>Skip, show scenarios</strong>'
    },
    'step-scenario-preview': {
      flow: '01', phase: 4, total: 5, section: 'SCENARIO BUILDER',
      title: 'Three approaches ready to price.',
      desc: 'Sales Signals outlined 3 paths: (1) Health Cloud Expansion, (2) Expansion + Agentforce Voice, (3) Multi-year Expansion + Cross-sell. Each is grounded in Ascension\'s POV challenges. Approve to generate full pricing.',
      cta: 'Click <strong>Build Scenarios →</strong>',
      nextTarget: 'btn-build-scenarios'
    },
    'step-scenarios': {
      flow: '01', phase: 4, total: 5, section: 'SCENARIO BUILDER',
      title: '$89K · $107K · $331K. Pick the right room.',
      desc: 'Three pricing scenarios benchmarked against 4 comparable healthcare contact-center wins. Conservative expansion at $89K, Recommended HC + Agentforce Voice at $107K, Strategic multi-year at $331K.',
      cta: 'Click <strong>Edit</strong> on Scenario 2 to adjust per-SKU discounts — the approver updates live. Then click <strong>Continue →</strong>',
      nextTarget: 'btn-edit-recommended'
    },
    'step-next-action': {
      flow: '01', phase: 4, total: 5, section: 'SCENARIO CONFIRMED',
      title: 'Scenario confirmed. What happens next?',
      desc: 'Signals can generate a one-pager, a full proposal deck, submit for approval, or build more scenarios. Pick the path that matches where this deal is.',
      cta: 'Select <strong>Generate a proposal deck</strong> then click <strong>Continue →</strong>',
      nextTarget: 'label-next-action-deck'
    },
    'step-pick-scenario': {
      flow: '01', phase: 5, total: 5, section: 'SCENARIO SELECTION',
      title: 'Which scenario are you submitting?',
      desc: 'Select the scenario you want to submit for approval. Scenario 2 is the recommended path — Health Cloud + Agentforce Voice at $107K.',
      cta: 'Select <strong>Scenario 2</strong> then click <strong>Submit this scenario →</strong>',
      nextTarget: 'label-pick-scenario-recommended'
    },
    'step-dealdesk-gate': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK REVIEW',
      title: 'Agentforce Voice attach — Deal Desk required.',
      desc: 'Scenario 2 bundles Agentforce Voice (Genesys BYOT) which requires Deal Desk sign-off before the scenario is confirmed. Signals has drafted the case — review and submit.',
      cta: 'Click <strong>Submit to Deal Desk</strong>',
      nextTarget: 'btn-submit-dd'
    },
    'step-dealdesk-approved': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK REVIEW',
      title: 'Case submitted. Waiting for Deal Desk.',
      desc: 'DD-2026-04821 is in the queue. Deal Desk will review the Scenario 2 bundle within 1 business day. Signals is monitoring the channel.',
      cta: 'Click <strong>What can I do while I wait?</strong>',
    },
    'step-dd-wait-options': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK REVIEW',
      title: 'Three paths while Deal Desk reviews.',
      desc: 'Watch for the response, flag urgency with a nudge, or share scenarios with the manager for early feedback.',
      cta: 'Select <strong>Notify me when Deal Desk responds</strong> then click <strong>Submit</strong>',
      nextTarget: 'label-dd-wait-notify'
    },
    'step-dd-notify-confirm': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK REVIEW',
      title: 'Watching for Deal Desk response.',
      desc: "Signals is monitoring DD-2026-04821 in #deal-desk. Jordan will be notified the moment Deal Desk replies.",
      cta: 'Or click <strong>Send this →</strong> to flag urgency now',
      nextTarget: 'btn-dd-nudge-send'
    },
    'step-dd-nudge-prompt': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK REVIEW',
      title: 'Send a nudge to flag urgency.',
      desc: 'Signals drafted a message to #deal-desk and #rev-rec explaining the timeline pressure. Edit if needed, then send.',
      cta: 'Click <strong>Send this →</strong>',
      nextTarget: 'btn-dd-nudge-send'
    },
    'step-dd-nudge-sent': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK REVIEW',
      title: 'Nudge sent. Deal Desk is aware.',
      desc: 'Both #deal-desk and #rev-rec have been flagged. Signals will watch for a counter-proposal and surface it here.',
      cta: 'Wait for Deal Desk\'s counter-proposal',
    },
    'step-dd-response': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK COUNTER',
      title: 'Deal Desk countered at 10%.',
      desc: 'Priya Anand came back with a counter: 10% blended discount, 12 months. Click the Home tab to view the notification and respond.',
      cta: 'Click the <strong>Home</strong> tab to view the counter-proposal',
      nextTarget: 'tab-home'
    },
    'step-dd-accepted': {
      flow: '01', phase: 5, total: 5, section: 'DEAL DESK APPROVED',
      title: 'Counter accepted. Ready to build the quote.',
      desc: 'The 10% blended discount has been accepted. Signals will now walk through billing details and pricing terms before generating the quote.',
      cta: 'Click <strong>Proceed to building the quote →</strong>',
      nextTarget: 'btn-dd-proceed-quote'
    },
    'step-billing': {
      flow: '01', phase: 5, total: 5, section: 'BILLING DETAILS',
      title: 'Confirm billing before the quote is built.',
      desc: 'Signals pulled billing details from Salesforce for Ascension Health Alliance. Use those or enter manually.',
      cta: 'Click <strong>Use billing from system records</strong> or <strong>Enter manually</strong>',
      nextTarget: 'btn-billing-enter-manually'
    },
    'step-billing-confirmed': {
      flow: '01', phase: 5, total: 5, section: 'BILLING CONFIRMED',
      title: 'Billing locked in. Proceed to terms.',
      desc: 'Billing details confirmed for Elena Vargas (CFO). Ready to add pricing terms before generating the final quote.',
      cta: 'Click <strong>Yes, proceed to terms</strong>',
    },
    'step-deck-gen': {
      flow: '01', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
      title: 'Review the deck before it generates.',
      desc: 'Signals pre-filled Objectives, Challenges, and Scenario narratives from the account POV. Edit any section, then generate the deck.',
      cta: 'Click <strong>Generate deck →</strong>'
    },
    'step-deck-done': {
      flow: '01', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
      title: 'Six-slide deck. Ready to open or share.',
      desc: 'The proposal deck is built — Objectives, Challenges, three Scenarios, and Next Steps, as a 6-page PDF. Open it to view, download, share in Slack, or email it to the customer.',
      cta: 'Click <strong>Open deck →</strong>'
    },
    'step-deck-next': {
      flow: '01', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
      title: 'Deck done. What\'s next?',
      desc: 'With the deck in hand, Signals offers the next moves: a one-pager, submitting for approval, more scenarios, or editing the current ones.',
      cta: 'Select <strong>Submit your pricing proposal for approval</strong> then click <strong>Continue →</strong>',
      nextTarget: 'label-deck-next-approval'
    },
    'step-canvas-sent': {
      flow: '01', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
      title: 'Canvas shared. The proposal is live.',
      desc: 'Pricing Scenarios sent to Alex Chen and Rachel Park via Canvas. Signals will flag the moment they respond or leave feedback.',
      cta: 'Flow complete — click <strong>Next</strong> to restart',
      nextFn: 'dpBack'
    },
    // ── Flow 02 · Early Renewal ─────────────────────────────
    'step-home-er': {
      flow: '02', phase: 1, total: 4, section: 'RENEWAL DETECTION',
      title: '47 days to contract end. Act now.',
      desc: 'Goodyear\'s renewal is flagged — auto-renew is off and the window is closing fast. Click Start Renewal to pull the contract and begin the quote.',
      cta: 'Click <strong>Start Renewal</strong> on Goodyear Tire & Rubber Company',
      nextTarget: 'btn-start-goodyear'
    },
    'step-er-oppconfirm': {
      flow: '02', phase: 2, total: 4, section: 'OPPORTUNITY REVIEW',
      title: 'Signals found the renewal opportunity.',
      desc: 'UE+ 300 Renewal Early — $100K ACV, Stage 01, Close Date Oct 30 2027. Confirm this is the right opportunity before Signals loads the contract.',
      cta: 'Click <strong>Confirm opportunity</strong>'
    },
    'step-er-contractconfirm': {
      flow: '02', phase: 2, total: 4, section: 'CONTRACT REVIEW',
      title: 'One card instead of five tabs.',
      desc: 'Signals selected the most recent active contract (05098649, ending Oct 2 2027) with all current product lines. Confirm before setting renewal type.',
      cta: 'Click <strong>Confirm contract</strong>'
    },
    'step-er-renewaltype': {
      flow: '02', phase: 3, total: 4, section: 'RENEWAL STRUCTURE',
      title: 'Same deal or something new?',
      desc: 'Choose straight renewal to keep products and quantities identical, or renewal with changes to add, remove, or swap. Signals builds the quote structure from this selection.',
      cta: 'Select a type and click <strong>Confirm renewal type</strong>',
      nextFn: 'dpNextRenewalType'
    },
    'step-er-credit': {
      flow: '02', phase: 3, total: 4, section: 'RENEWAL STRUCTURE',
      title: '47 days of credits confirmed before the quote goes out.',
      desc: 'Early renewal triggers a credit memo (~$12,849) for the remaining term. Net customer charge is $87,151. Confirm the credit lines before Signals raises the SOPs ticket.',
      cta: 'Click <strong>Credits look right — continue</strong>'
    },
    'step-er-sops-draft': {
      flow: '02', phase: 3, total: 4, section: 'SOPs TICKET',
      title: 'Credits can\'t go in CPQ — they go through SOPs.',
      desc: 'The Credit Memo Estimation QST must be submitted via SOPs before the quote publishes. Signals has drafted the ticket — review and submit it on your behalf.',
      cta: 'Click <strong>Submit ticket to SOPs</strong>'
    },
    'step-er-sops-done': {
      flow: '02', phase: 3, total: 4, section: 'SOPs TICKET',
      title: 'SOPs ticket submitted. Waiting for processing.',
      desc: 'SOPS-2026-09482 is in the queue. Same-business-day SLA applies. Signals will monitor it and flag when the credit QST is resolved.',
      cta: 'Click <strong>Continue to billing</strong>',
      nextTarget: 'btn-er-billing-continue'
    },
    'step-er-billing': {
      flow: '02', phase: 3, total: 4, section: 'BILLING DETAILS',
      title: 'Billing details found. Confirm or enter manually.',
      desc: 'Signals pulled billing contact from Tom Briggs\'s renewal email (CFO, Akron OH). Use it directly or enter the details yourself.',
      cta: 'Click <strong>Use billing from email</strong>'
    },
    'step-er-terms': {
      flow: '02', phase: 4, total: 4, section: 'PRICING TERMS',
      title: 'Set the terms before Signals builds the quote.',
      desc: 'Select Auto Renew, Annual invoicing Net 30, and any custom clauses the customer requested. The Credit Memo QST is pre-checked — it\'s pending SOPs.',
      cta: 'Select terms and click <strong>Submit</strong>',
      nextFn: 'dpNextErTerms'
    },
    'step-er-terms-card': {
      flow: '02', phase: 4, total: 4, section: 'PRICING TERMS',
      title: 'Terms confirmed. Review before the quote.',
      desc: 'Auto Renew Yes, Annual invoicing Net 30, and Credit Memo QST (~$12,849) pending SOPS-2026-09482. Confirm when the terms look right.',
      cta: 'Click <strong>Confirm & proceed to quote preview</strong>'
    },
    'step-er-quote-preview': {
      flow: '02', phase: 4, total: 4, section: 'QUOTE REVIEW',
      title: 'Quote draft ready. One click to hold for SOPs.',
      desc: 'Q-ER-00100-DRAFT shows all line items, credits (−$12,849), and billing details for Tom Briggs. Approve and Signals holds it for SOPs to complete the credit QST.',
      cta: 'Click <strong>Looks good — hold for SOPs</strong>'
    },
    'step-er-sops-resolved': {
      flow: '02', phase: 4, total: 4, section: 'QUOTE REVIEW',
      title: 'SOPs resolved. Ready to publish.',
      desc: 'SOPS-2026-09482 is complete — the Credit Memo QST has been added to the quote. Review and publish to Org62 when ready.',
      cta: 'Click <strong>Publish to Org62</strong>',
      nextTarget: 'btn-er-publish-org62'
    },
    'step-er-org62': {
      flow: '02', phase: 4, total: 4, section: 'PUBLISHED',
      title: 'Quote published to Org62.',
      desc: 'Goodyear\'s renewal quote is live in Org62 and ready for the customer. The deal is on record and the clock on the next renewal cycle has started.',
      cta: 'Flow complete — click <strong>Next</strong> to restart',
      nextFn: 'dpBack'
    },
  };


// Flow 03 step order (New Business quoting)
window.DEMO_NB_STEP_LABELS = [
  { id: 'nb-step-home',              label: 'Choose an opportunity' },
  { id: 'nb-step-slashcmd',          label: 'Confirm opportunity' },
  { id: 'nb-step-oppsummary',        label: 'Confirm opportunity' },
  { id: 'nb-step-challenges',        label: 'Review customer challenges' },
  { id: 'nb-step-challenge-confirm', label: 'Review customer challenges' },
  { id: 'nb-step-add-context',       label: 'Add context' },
  { id: 'nb-step-considerations',    label: 'Add context' },
  { id: 'nb-step-scenarios',         label: 'Pick a pricing scenario' },
  { id: 'nb-step-next-action',       label: 'Choose next action' },
  { id: 'nb-step-pick-scenario',     label: 'Select scenario to submit' },
  { id: 'nb-step-deck-gen',          label: 'Review deck content' },
  { id: 'nb-step-deck-done',         label: 'Proposal deck generated' },
  { id: 'nb-step-canvas-sent',       label: 'Shared for feedback' },
  { id: 'nb-step-manager-feedback',  label: 'Jordan returns with feedback' },
  { id: 'nb-step-dealdesk-gate',     label: 'Deal Desk review required' },
  { id: 'nb-step-dealdesk-approved', label: 'Case submitted to Deal Desk' },
  { id: 'nb-step-dd-wait-options',   label: 'Choose next action' },
  { id: 'nb-step-po-check',          label: 'PO requirement flagged' },
  { id: 'nb-step-billing',           label: 'Billing details' },
  { id: 'nb-step-billing-proceed',   label: 'Billing confirmed' },
  { id: 'nb-step-dd-notify-confirm', label: 'Watching for Deal Desk response' },
  { id: 'nb-step-dd-nudge-prompt',   label: 'Flag urgency to Deal Desk' },
  { id: 'nb-step-dd-nudge-sent',     label: 'Nudge sent to Deal Desk' },
  { id: 'nb-step-dd-response',       label: 'Deal Desk counter-proposal' },
  { id: 'nb-step-dd-accepted',       label: 'Approved scenario' },
  { id: 'nb-step-terms',             label: 'Pricing terms' },
  { id: 'nb-step-terms-card',        label: 'Review terms' },
  { id: 'nb-step-lines',             label: 'Quote preview' },
  { id: 'nb-step-pdf',               label: 'PDF & email' },
  { id: 'nb-step-org62',             label: 'Published to Org 62' },
  { id: 'nb-step-manager',           label: 'Manager approves' },
  { id: 'nb-step-published',         label: 'Quote published' },
];

// Flow 03 phase data entries
Object.assign(window.DEMO_PHASE_DATA, {
  'nb-step-home': {
    flow: '03', phase: 1, total: 5, section: 'OPPORTUNITY DETECTION',
    title: 'A CFO reply. One click to start.',
    desc: "Ascension Health Alliance's CFO just requested pricing. Sales Signals surfaced it before you opened CRM. Click the opportunity link to review before starting.",
    cta: 'Click <strong>Ascension Health — Digital Transformation</strong> to review the opportunity',
  },
  'nb-step-slashcmd': {
    flow: '03', phase: 2, total: 5, section: 'ACCOUNT FOOTPRINT',
    title: 'Signal confirmed. Pulling account data.',
    desc: 'Jordan selected Ascension Health. Sales Signals is fetching the full account snapshot before building scenarios.',
    cta: 'Wait for <strong>Sales Signals</strong> to respond',
  },
  'nb-step-oppsummary': {
    flow: '03', phase: 2, total: 5, section: 'ACCOUNT FOOTPRINT',
    title: '$480K ACV. New business. 65 days to close.',
    desc: 'Ascension Health Alliance is expanding into Salesforce for the first time. Stage 04 Negotiate, close Oct 15.',
    cta: 'Click <strong>Continue →</strong> to review customer challenges',
  },
  'nb-step-challenges': {
    flow: '03', phase: 3, total: 5, section: 'CUSTOMER CHALLENGES',
    title: 'Three blockers. Three paths to close.',
    desc: "Sales Signals pulled 3 challenges from Ascension's Account POV: contact center scaling, manual scheduling costs, and a November QBR.",
    cta: 'Click <strong>Yes, generate scenarios →</strong>',
  },
  'nb-step-challenge-confirm': {
    flow: '03', phase: 3, total: 5, section: 'CUSTOMER CHALLENGES',
    title: 'Does this match your read of the account?',
    desc: 'Confirm the three POV challenges to move straight to scenarios, or add context to sharpen the output.',
    cta: 'Click <strong>Yes, generate scenarios →</strong>',
  },
  'nb-step-add-context': {
    flow: '03', phase: 3, total: 5, section: 'ADD YOUR CONTEXT',
    title: "You know this deal. Sales Signals doesn't — yet.",
    desc: "Add what the CRM can't capture: competitor activity, stakeholder concerns, pricing constraints.",
    cta: 'Type your context and click <strong>Submit context →</strong>',
  },
  'nb-step-considerations': {
    flow: '03', phase: 3, total: 5, section: 'ADD YOUR CONTEXT',
    title: 'One last check before scenarios generate.',
    desc: "Sales Signals is asking about deal factors. Add what's relevant, or skip straight to scenarios.",
    cta: 'Click <strong>Submit context →</strong> or <strong>Skip, show scenarios</strong>',
  },
  'nb-step-scenarios': {
    flow: '03', phase: 4, total: 5, section: 'SCENARIO BUILDER',
    title: '$89K · $107K · $331K. Pick the right room.',
    desc: 'Three pricing scenarios benchmarked against comparable healthcare wins. Conservative at $89K, Recommended at $107K, Strategic multi-year at $331K.',
    cta: 'Review scenarios then click <strong>Continue →</strong>',
  },
  'nb-step-next-action': {
    flow: '03', phase: 4, total: 5, section: 'SCENARIO CONFIRMED',
    title: 'Scenario confirmed. What happens next?',
    desc: 'Sales Signals can generate a one-pager, a full proposal deck, submit for approval, or build more scenarios.',
    cta: 'Select an option and click <strong>Continue →</strong>',
  },
  'nb-step-pick-scenario': {
    flow: '03', phase: 4, total: 5, section: 'SUBMIT FOR APPROVAL',
    title: 'Choose a scenario to submit for approval.',
    desc: 'Select the pricing scenario you want to submit. Sales Signals will route it to the right approver based on discount level.',
    cta: 'Select a scenario and click <strong>Submit for approval →</strong>',
  },
  'nb-step-deck-gen': {
    flow: '03', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
    title: 'Review the deck before it generates.',
    desc: 'Sales Signals pre-filled Objectives, Challenges, and Scenario narratives from the account POV. Edit any section, then generate.',
    cta: 'Click <strong>Generate deck →</strong>',
  },
  'nb-step-deck-done': {
    flow: '03', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
    title: 'Six-slide deck. Ready to open or share.',
    desc: 'The proposal deck is built — Objectives, Challenges, three Scenarios, and Next Steps, formatted in Google Slides.',
    cta: 'Click <strong>Open deck →</strong>',
  },
  'nb-step-canvas-sent': {
    flow: '03', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
    title: 'Canvas shared. The proposal is live.',
    desc: 'Pricing Scenarios sent to Alex Chen and Rachel Park via Canvas. Sales Signals will flag when they respond.',
    cta: 'Flow complete — click <strong>Next</strong> to restart',
    nextFn: 'dpBack',
  },
  'nb-step-manager-feedback': {
    flow: '03', phase: 5, total: 5, section: 'PROPOSAL DELIVERY',
    title: 'Manager feedback received.',
    desc: 'Alex Chen reviewed the scenarios and came back with a recommendation.',
    cta: 'Review and click <strong>Continue</strong>',
  },
  'nb-step-userpick': {
    flow: '03', phase: 4, total: 5, section: 'SCENARIO SELECTED',
    title: 'Scenario selected.',
    desc: 'Jordan has selected a scenario. Sales Signals is routing the approval request.',
    cta: 'Wait for <strong>Sales Signals</strong> to route the request',
  },
  'nb-step-dealdesk-gate': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK REVIEW',
    title: 'Over 20% discount — Deal Desk required.',
    desc: 'Scenario 3 at 22% exceeds the Manager approval ceiling. A Deal Desk case must be submitted.',
    cta: 'Click <strong>Submit to Deal Desk</strong>',
  },
  'nb-step-dealdesk-approved': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK REVIEW',
    title: 'Case submitted. Waiting for Deal Desk.',
    desc: 'DD-2026-04821 is in the queue. Priya Anand will review within 1 business day.',
    cta: 'Click <strong>What can I do while I wait?</strong>',
  },
  'nb-step-dd-wait-options': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK REVIEW',
    title: 'Three paths while Deal Desk reviews.',
    desc: 'Watch for the response, send a nudge to flag urgency, or share scenarios for early feedback.',
    cta: 'Select an option and click <strong>Submit</strong>',
  },
  'nb-step-dd-notify-confirm': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK REVIEW',
    title: 'Watching for Deal Desk response.',
    desc: "Sales Signals is monitoring DD-2026-04821. You'll be notified the moment Deal Desk replies.",
    cta: 'Wait, or click <strong>Send this →</strong> to nudge Deal Desk',
  },
  'nb-step-dd-nudge-prompt': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK REVIEW',
    title: 'Send a nudge to Deal Desk.',
    desc: 'Sales Signals drafted a message to Priya Anand explaining the urgency. Edit if needed, then send.',
    cta: 'Click <strong>Send this →</strong>',
  },
  'nb-step-dd-nudge-sent': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK REVIEW',
    title: 'Nudge sent. Deal Desk is aware.',
    desc: 'Priya Anand has been notified of the urgency. Sales Signals will watch for a response.',
    cta: "Wait for Deal Desk's counter-proposal",
  },
  'nb-step-dd-response': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK COUNTER',
    title: 'Deal Desk countered at 18%.',
    desc: 'Priya Anand came back with a counter: 18% blended discount, 36 months, $305,802 total.',
    cta: 'Click <strong>Accept suggestion</strong> or <strong>Proceed to building the quote →</strong>',
  },
  'nb-step-dd-accepted': {
    flow: '03', phase: 4, total: 5, section: 'DEAL DESK APPROVED',
    title: 'Counter accepted. Ready to proceed.',
    desc: 'The 18% blended discount has been accepted. Sales Signals can now proceed to billing and terms.',
    cta: 'Click <strong>Proceed to building the quote →</strong>',
  },
  'nb-step-po-check': {
    flow: '03', phase: 4, total: 5, section: 'PO REQUIREMENT',
    title: 'PO requirement flagged.',
    desc: "Ascension Health's procurement team requires a Purchase Order number before the quote can be finalized.",
    cta: 'Click <strong>Add PO number</strong> or <strong>Note as pending</strong>',
  },
  'nb-step-billing': {
    flow: '03', phase: 5, total: 5, section: 'BILLING DETAILS',
    title: 'Billing details ready to confirm.',
    desc: 'Sales Signals pulled the billing contact from the account and the opportunity.',
    cta: 'Click <strong>Use billing from system records</strong>',
  },
  'nb-step-billing-proceed': {
    flow: '03', phase: 5, total: 5, section: 'BILLING CONFIRMED',
    title: 'Billing confirmed. Set terms next.',
    desc: 'Billing details are locked in. Now choose the quote terms before the final quote preview.',
    cta: 'Click <strong>Yes, proceed</strong>',
  },
  'nb-step-terms': {
    flow: '03', phase: 5, total: 5, section: 'PRICING TERMS',
    title: 'Set the terms before Sales Signals builds the quote.',
    desc: 'Select Auto Renew, Annual invoicing Net 30, and any custom clauses.',
    cta: 'Select terms and click <strong>Submit</strong>',
  },
  'nb-step-terms-card': {
    flow: '03', phase: 5, total: 5, section: 'PRICING TERMS',
    title: 'Terms confirmed. Review before the quote.',
    desc: 'Terms are set. Review before Sales Signals builds the final quote draft.',
    cta: 'Click <strong>Confirm &amp; proceed to summary</strong>',
  },
  'nb-step-lines': {
    flow: '03', phase: 5, total: 5, section: 'QUOTE REVIEW',
    title: 'Quote draft ready. Review line items.',
    desc: 'All line items, discounts, and billing details are in. Review the quote summary before generating the PDF.',
    cta: 'Select an action and click <strong>Submit</strong>',
  },
  'nb-step-pdf': {
    flow: '03', phase: 5, total: 5, section: 'QUOTE OUTPUT',
    title: 'PDF generated. Ready to send.',
    desc: 'The quote PDF is ready. Send it to the customer or publish to Org62 to make it official.',
    cta: 'Click <strong>☁ Publish to Org 62</strong>',
  },
  'nb-step-org62': {
    flow: '03', phase: 5, total: 5, section: 'PUBLISHED',
    title: 'Quote published to Org 62.',
    desc: "Ascension Health Alliance's New Business quote is live in Org62.",
    cta: 'Click <strong>Manager approves</strong>',
  },
  'nb-step-manager': {
    flow: '03', phase: 5, total: 5, section: 'MANAGER APPROVAL',
    title: 'Manager approval required.',
    desc: "The scenario requires Alex Chen's sign-off. Sales Signals has drafted the approval request.",
    cta: 'Click <strong>✓ Approve</strong>',
  },
  'nb-step-published': {
    flow: '03', phase: 5, total: 5, section: 'CLOSED',
    title: 'Deal approved and published.',
    desc: 'The New Business quote is approved, published to Org62, and the customer has been notified.',
    cta: 'Flow complete — click <strong>Next</strong> to restart',
    nextFn: 'dpBack',
  },
  'nb-step-audit': {
    flow: '03', phase: 5, total: 5, section: 'CLOSED',
    title: 'Audit trail complete.',
    desc: 'All approvals, Deal Desk responses, and quote history are logged in Org62 for compliance.',
    cta: 'Flow complete',
    nextFn: 'dpBack',
  },
});

// ── Flow 04 · Slackbot (full-screen) ─────────────────────
Object.assign(window.DEMO_PHASE_DATA, {
  'sb-step-home': {
    flow: '04', phase: 1, total: 5, section: 'ASK SLACKBOT',
    title: 'Start from anywhere in Slack.',
    desc: 'No app to find, no slash command to remember. The AE opens Slackbot from the header and it takes over the window as a full-screen workspace.',
    cta: 'Click <strong>Ask Slackbot</strong> or the Slackbot icon in the header',
    nextFn: 'sbLaunch'
  },
  'sb-step-welcome': {
    flow: '04', phase: 1, total: 5, section: 'ASK SLACKBOT',
    title: 'Slackbot already knows what\'s urgent.',
    desc: 'Suggested prompts come from live signals. The Ascension CFO asked for pricing 12 minutes ago, so that request is at the top.',
    cta: 'Click <strong>Build a pricing proposal for Ascension Health</strong>',
    nextTarget: 'sb-chip-proposal'
  },
  'sb-step-research': {
    flow: '04', phase: 2, total: 5, section: 'ACCOUNT RESEARCH',
    title: 'Research done before the first question.',
    desc: 'Slackbot reads the opportunity, Account POV, website, and call notes, then shows the three challenges that should shape pricing, with its sources.',
    cta: 'Click <strong>Build pricing scenarios →</strong>',
    nextTarget: 'sb-btn-build-scenarios'
  },
  'sb-step-scenarios': {
    flow: '04', phase: 3, total: 5, section: 'PRICING SCENARIOS',
    title: 'Three scenarios, ranked by fit.',
    desc: 'Each card shows price, discount, approval tier, and win rate. Details opens a canvas beside the chat, so the AE never loses the conversation.',
    cta: 'Click <strong>Select</strong> on Scenario 2',
    nextTarget: 'sb-select-recommended'
  },
  'sb-step-next': {
    flow: '04', phase: 4, total: 5, section: 'PROPOSAL & APPROVAL',
    title: 'Pick the next move.',
    desc: 'Slackbot flags who needs to approve before the AE commits, then offers a deck, an approval request, or sharing with the manager.',
    cta: 'Click <strong>Generate proposal deck</strong>',
    nextTarget: 'sb-btn-deck'
  },
  'sb-step-deck': {
    flow: '04', phase: 4, total: 5, section: 'PROPOSAL & APPROVAL',
    title: 'Six-slide deck, built in the thread.',
    desc: 'The same 6-page PDF as the other flows. Open it to view, download, share, or email.',
    cta: 'Click <strong>Submit for approval →</strong>',
    nextTarget: 'sb-btn-submit-approval'
  },
  'sb-step-approval': {
    flow: '04', phase: 4, total: 5, section: 'PROPOSAL & APPROVAL',
    title: 'The approval request writes itself.',
    desc: 'Scenario, discount, approver, and justification are pre-filled from the conversation.',
    cta: 'Click <strong>Send for approval →</strong>',
    nextTarget: 'sb-btn-send-approval'
  },
  'sb-step-approved': {
    flow: '04', phase: 5, total: 5, section: 'QUOTE',
    title: 'Approved, without leaving the chat.',
    desc: 'The approver\'s decision and note come back into the same conversation.',
    cta: 'Click <strong>Create quote in Org 62 →</strong>',
    nextTarget: 'sb-btn-create-quote'
  },
  'sb-step-quote': {
    flow: '04', phase: 5, total: 5, section: 'QUOTE',
    title: 'From question to published quote.',
    desc: 'One conversation took the AE from "what\'s urgent?" to a published Org 62 quote, without opening another app.',
    cta: 'Flow complete. Click <strong>Next</strong> to restart',
    nextFn: 'sbRestart'
  }
});

// ── Flow 03 · Existing Business ─────────────────────────────────────────────
Object.assign(window.DEMO_PHASE_DATA, {
  'step-home-er': {
    flow: '02', phase: 1, total: 4, section: 'OPPORTUNITY DETECTION',
    title: 'Live signal. One click to start.',
    desc: 'The Signals app flags Goodyear\'s renewal — 47 days out, 96% seat utilization, 24% Q4 growth. The window to act is now.',
    cta: 'Click <strong>Start Renewal</strong> on the Goodyear row',
    nextTarget: 'btn-start-goodyear'
  },
  'eb-step-signal': {
    flow: '02', phase: 1, total: 4, section: 'OPPORTUNITY DETECTION',
    title: 'Renewal signal confirmed.',
    desc: 'Sales Signals surfaces the Goodyear opportunity — contract end date, current ACV, and the consumption spike that makes this an expansion conversation, not just a renewal.',
    cta: 'Click <strong>Pull account footprint →</strong>'
  },
  'eb-step-footprint': {
    flow: '02', phase: 2, total: 4, section: 'ACCOUNT FOOTPRINT',
    title: '96% utilization. Expansion is urgent.',
    desc: 'Goodyear is at 287 of 300 seats with 24% quarterly growth. The footprint card shows exactly why a straight renewal leaves money — and relationship — on the table.',
    cta: 'Click <strong>Build pricing scenarios →</strong>'
  },
  'eb-step-scenarios': {
    flow: '02', phase: 3, total: 4, section: 'SCENARIO BUILDER',
    title: '$1.16M · $1.54M · $2.18M. Pick the right room.',
    desc: 'Three scenarios benchmarked against 6 comparable manufacturing renewals. Scenario 2 is recommended — right-sizes capacity, lowest approval burden, strongest renewal protection story.',
    cta: 'Click <strong>Select this scenario →</strong> on Scenario 2'
  },
  'eb-step-manager': {
    flow: '02', phase: 4, total: 4, section: 'PROPOSAL DELIVERY',
    title: 'Route to manager before the deck.',
    desc: 'Scenario 2 needs L1 manager approval. Sales Signals routes it to Alex Chen automatically — same-day turnaround, no separate email needed.',
    cta: 'Click <strong>Send for review →</strong>'
  },
  'eb-step-deck-gen': {
    flow: '02', phase: 4, total: 4, section: 'PROPOSAL DELIVERY',
    title: 'Review the deck before it generates.',
    desc: 'Sales Signals pre-fills the 4-slide deck from the account footprint and scenario. Edit any section, then generate in one click.',
    cta: 'Click <strong>Generate deck →</strong>'
  },
  'eb-step-deck-done': {
    flow: '02', phase: 4, total: 4, section: 'PROPOSAL DELIVERY',
    title: 'Deck, Deal Desk ticket, Org 62 — done.',
    desc: 'The proposal deck, Deal Desk ticket DD-2025-0312, and Org 62 quote Q-2025-04821 are all generated from the same thread. No tool switching.',
    cta: 'Flow complete — click <strong>Next</strong> to restart',
    nextFn: 'dpBack'
  }
});
