// ============================================================
// demo-steps.js — demo panel narration and step metadata
// Edit this file to customize the guided demo for any Slack app prototype.
// Do NOT edit src/js/main.js to change step text — change it here.
// ============================================================

// Flow 01 step order (Auto-Attach — Happy Path)
// Note: startFlow() in main.js auto-reveals step-slashcmd and step-url-prompt first.
window.DEMO_STEP_LABELS = [
  { id: 'step-home',          label: 'Quote alert detected' },
  { id: 'step-slashcmd',      label: 'Quote confirmed' },
  { id: 'step-url-prompt',    label: 'Tenant ID lookup started' },
  { id: 'step-tenant-found',  label: 'Tenant ID resolved' },
  { id: 'step-quote-updated', label: 'Quote updated with Tenant ID' },
  { id: 'step-send-options',  label: 'Quote ready to send' },
];

// Flow 02 step order (Manual SOPS — Escalation Path)
window.DEMO_NB_STEP_LABELS = [
  { id: 'nb-step-home',        label: 'Quote alert detected' },
  { id: 'step-02-not-found',   label: 'Tenant ID not found' },
  { id: 'step-02-resolution',  label: 'Choose resolution path' },
  { id: 'step-02-sops-draft',  label: 'SOPS ticket prepared' },
  { id: 'step-02-sops-sent',   label: 'Ticket submitted to SOPS' },
  { id: 'step-02-resolved',    label: 'Ticket resolved — quote ready' },
];

// Demo panel content: phase labels, titles, descriptions, and CTAs for every step
window.DEMO_PHASE_DATA = {

  // ── Flow 01 · Auto-Attach — Happy Path ─────────────────
  'step-home': {
    flow: '01', phase: 1, total: 4, section: 'QUOTE DETECTION',
    title: 'A Core Edition quote is waiting.',
    desc: 'Bot detected a pending quote for Acme Corporation — 350 seats of Slack Core Edition at $42,000 ACV. It needs a Slack Tenant ID before it can be sent.',
    cta: 'Click <strong>Attach Tenant ID →</strong> on Acme Corporation to start the lookup',
    nextTarget: 'btn-start-riverside'
  },

  'step-slashcmd': {
    flow: '01', phase: 1, total: 4, section: 'QUOTE CONFIRMED',
    title: 'Quote confirmed. Searching for Tenant ID.',
    desc: 'Bot confirmed the Acme Corporation quote: 350 seats, Slack Core Edition, $42K ACV. It is now searching Slack\'s provisioning database for a matching Tenant ID.',
    cta: 'Wait for the bot to surface the Tenant ID',
  },

  'step-url-prompt': {
    flow: '01', phase: 2, total: 4, section: 'TENANT LOOKUP',
    title: 'Tenant ID lookup in progress.',
    desc: 'The bot is cross-referencing the Salesforce org record for Acme Corporation against Slack\'s provisioning database. This usually takes a few seconds.',
    cta: 'Wait for the result — or click <strong>Next</strong>',
  },

  'step-tenant-found': {
    flow: '01', phase: 3, total: 4, section: 'AUTO-ATTACHMENT',
    title: 'Tenant ID found. Attaching automatically.',
    desc: 'The bot matched Tenant ID T012ABCDEF to the Acme Corporation org. It is being attached to quote QT-00938271 automatically — no manual steps needed.',
    cta: 'Click <strong>Confirm attachment →</strong>',
    nextTarget: 'btn-confirm-attach'
  },

  'step-quote-updated': {
    flow: '01', phase: 3, total: 4, section: 'AUTO-ATTACHMENT',
    title: 'Quote updated. Tenant ID is live.',
    desc: 'Quote QT-00938271 now has Tenant ID T012ABCDEF attached. Review the quote summary — product, seats, ACV, and the Tenant ID are all confirmed.',
    cta: 'Click <strong>Send to customer →</strong> or choose another action',
    nextTarget: 'btn-send-quote'
  },

  'step-send-options': {
    flow: '01', phase: 4, total: 4, section: 'QUOTE READY',
    title: 'Quote sent. Done.',
    desc: 'The quote is complete with Tenant ID attached and has been sent to the Acme Corporation contact. The full audit trail is logged in Salesforce.',
    cta: 'Flow complete — click <strong>Next</strong> to restart',
    nextFn: 'dpBack'
  },

};

// Flow 02 phase data entries
Object.assign(window.DEMO_PHASE_DATA, {

  // ── Flow 02 · Manual SOPS — Escalation Path ────────────
  'nb-step-home': {
    flow: '02', phase: 1, total: 4, section: 'QUOTE DETECTION',
    title: 'A Core Edition quote needs a Tenant ID.',
    desc: 'Bot detected a pending quote for Bright Systems Inc. — 150 seats of Slack Core Edition. It searched for a Tenant ID but could not find a match automatically.',
    cta: 'Click <strong>Resolve Tenant ID →</strong> on Bright Systems to see the options',
    nextTarget: 'nb-btn-start-attach'
  },

  'step-02-not-found': {
    flow: '02', phase: 2, total: 4, section: 'TENANT LOOKUP',
    title: 'No Tenant ID found automatically.',
    desc: 'The bot searched Slack\'s provisioning database but found no match for Bright Systems Inc. This happens when the customer\'s Slack org is not linked in Salesforce.',
    cta: 'Review the resolution options below',
  },

  'step-02-resolution': {
    flow: '02', phase: 2, total: 4, section: 'TENANT LOOKUP',
    title: 'Three paths to resolve this.',
    desc: 'You can create a SOPS ticket (auto-filled, fastest handoff), enter the Tenant ID manually if you have it, or skip and revisit later.',
    cta: 'Select <strong>Create SOPS ticket</strong> and click <strong>Submit →</strong>',
    nextTarget: 'nb-btn-submit-resolution'
  },

  'step-02-sops-draft': {
    flow: '02', phase: 3, total: 4, section: 'SOPS TICKET',
    title: 'SOPS ticket ready to submit.',
    desc: 'The bot auto-filled the ticket with the customer name, quote number, and all required fields. Review before submitting — no copy-pasting needed.',
    cta: 'Click <strong>Submit ticket →</strong>',
    nextTarget: 'nb-btn-submit-sops'
  },

  'step-02-sops-sent': {
    flow: '02', phase: 3, total: 4, section: 'SOPS TICKET',
    title: 'Ticket submitted. Watching for a response.',
    desc: 'SOPS ticket #SOPS-28371 is in the queue. Estimated resolution is 2 hours. The bot will notify Jordan in Slack the moment the Tenant ID is ready.',
    cta: 'Click <strong>SOPS resolved →</strong> to simulate the ticket closing',
    nextTarget: 'nb-btn-sops-resolved'
  },

  'step-02-resolved': {
    flow: '02', phase: 4, total: 4, section: 'QUOTE READY',
    title: 'SOPS resolved. Quote ready to send.',
    desc: 'The SOPS team attached Tenant ID T098XYZABC to quote QT-00846103. The bot notified Jordan and the quote is now complete — ready to send to Bright Systems.',
    cta: 'Flow complete — click <strong>Next</strong> to restart',
    nextFn: 'dpBack'
  },

});
