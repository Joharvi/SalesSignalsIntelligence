window.DEMO_FLOWS = {

  meta: {
    eyebrow: 'Slack Prototype Kit',
    title: 'Tenant ID Auto-Attachment',
    feedbackUrl: '',
    footer: 'Slack Prototype Kit · Example Prototype — not production code'
  },

  team: {
    idea: [
      {
        name: 'Your Name',
        role: 'Your Role',
        avatar: ''
      }
    ],
    validated: [],
    design: []
  },

  comparison: {
    today: {
      heading: "Today's experience",
      items: [
        'AE discovers that a Core Edition quote requires a Slack Tenant ID before it can be sent',
        'AE manually creates a SOPS ticket with the customer details and waits for the ops team to respond',
        'Resolution typically takes 1–4 hours depending on queue depth',
        'AE returns to the quote, copies the Tenant ID from the SOPS ticket, and manually updates the quote record',
        'Delays accumulate when quoting multiple Core Edition opportunities in the same week',
        'No visibility into ticket status — AE must check SOPS manually or ping the ops team on Slack'
      ]
    },
    new: {
      heading: 'Tenant ID Auto-Attachment',
      items: [
        'Bot detects Core Edition quote and automatically searches for a matching Slack Tenant ID',
        'When found, Tenant ID is attached to the quote in under 60 seconds — no manual steps',
        'When a partial match is found, AE confirms the right workspace in one click',
        'When no match is found, bot auto-creates a SOPS ticket with all fields pre-filled and notifies AE when resolved',
        'Full audit trail: every attachment logged with source, timestamp, and resolution path',
        'AE never leaves Slack — quote is ready to send from the same thread'
      ]
    }
  },

  flows: [
    {
      id: '01',
      number: 'Flow 01',
      name: 'Auto-Attach — Happy Path',
      tagline: 'Tenant ID resolved automatically',
      description: 'Bot detects a pending Core Edition quote, finds the Tenant ID automatically from the Salesforce org record, attaches it to the quote, and confirms the quote is ready to send.',
      status: 'ready',
      estimatedTime: '~3 min',
      phases: [
        { label: '1 · Quote Detection',   desc: 'Bot spots a Core Edition quote pending a Tenant ID' },
        { label: '2 · Tenant Lookup',     desc: 'Bot searches for a matching Slack Tenant ID' },
        { label: '3 · Auto-Attachment',   desc: 'Tenant ID matched and attached automatically' },
        { label: '4 · Quote Ready',       desc: 'AE confirms and sends the quote to the customer' }
      ]
    },
    {
      id: '02',
      number: 'Flow 02',
      name: 'Manual SOPS — Escalation Path',
      tagline: 'No match found — SOPS ticket created',
      description: 'Bot cannot resolve the Tenant ID automatically. A SOPS ticket is created with all fields pre-filled, and the AE is notified in Slack when the Tenant ID is ready.',
      status: 'ready',
      estimatedTime: '~3 min',
      phases: [
        { label: '1 · Quote Detection',  desc: 'Bot spots a Core Edition quote pending a Tenant ID' },
        { label: '2 · Tenant Lookup',    desc: 'Bot searches — no match found for this org' },
        { label: '3 · SOPS Ticket',      desc: 'Bot creates a SOPS ticket automatically' },
        { label: '4 · Resolution',       desc: 'SOPS team resolves — AE notified and quote ready' }
      ]
    }
  ]

};
