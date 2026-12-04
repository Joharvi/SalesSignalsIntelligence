// ============================================================
// scenarios.js — Tenant ID resolution option metadata
// Each object maps to one resolution path card.
// ============================================================

window.DEMO_SCENARIOS = [

  {
    id:              "auto",
    label:           "Option 1",
    name:            "Auto-Attach",
    term:            "Instant",
    subtitle:        "Tenant ID resolved automatically",
    totalPrice:      "$42,000",
    totalRaw:        42000,
    blendedDiscount: "0%",
    isRecommended:   true,
    recommendedTag:  "Recommended",

    approvalTier:    "auto",
    approvalLabel:   "✓ Auto-approved",
    winRate:         "94%",
    simDelta:        "vs. similar +12 pts",
    simDirection:    "positive",
    acvDisplay:      "ACV $42,000",
    commission:      "~$4,200",

    punchline: "Tenant ID matched from Salesforce org record — no manual steps required. Quote ready to send in under 60 seconds.",

    intel: {
      challenge:    "Sales rep needs Slack Tenant ID attached to Core Edition quote before it can be sent to the customer.",
      solving:      "Bot resolved Tenant ID automatically from the connected Salesforce org record — attached to quote instantly with no SOPS ticket.",
      salesAngle:   "Fastest path to customer. No wait time, no ticket queue. Use when the org record is linked in Salesforce."
    },

    products: [
      { name: "Slack Core Edition", sku: "SLK-CORE-USR", qty: 350, term: "12 mo", listPrice: 10, discount: 0, salesPrice: 10, total: 42000 }
    ],

    spiffs: [
      { label: "New Business Accelerator",   eligible: true  },
      { label: "Core Edition Launch Bonus",  eligible: true  },
      { label: "Multi-Year Commitment Bonus", eligible: false }
    ]
  },

  {
    id:              "partial",
    label:           "Option 2",
    name:            "Confirm Match",
    term:            "~2 min",
    subtitle:        "Partial match — confirmation required",
    totalPrice:      "$42,000",
    totalRaw:        42000,
    blendedDiscount: "0%",
    isRecommended:   false,

    approvalTier:    "mgr",
    approvalLabel:   "⚠ Confirmation required",
    winRate:         "81%",
    simDelta:        "vs. similar on par",
    simDirection:    "positive",
    acvDisplay:      "ACV $42,000",
    commission:      "~$4,200",

    punchline: "Bot found a likely Tenant ID match but confidence is below threshold — one-click confirmation from the AE is required before attaching to the quote.",

    intel: {
      challenge:    "Multiple Slack orgs registered to the same domain — bot needs AE to confirm the right Tenant ID before attaching.",
      solving:      "Present the matched options with confidence scores. AE selects the correct org and attaches in one click — no SOPS ticket needed.",
      salesAngle:   "Quick path with minimal friction. Use when the customer has multiple Slack workspaces."
    },

    products: [
      { name: "Slack Core Edition", sku: "SLK-CORE-USR", qty: 350, term: "12 mo", listPrice: 10, discount: 0, salesPrice: 10, total: 42000 }
    ],

    spiffs: [
      { label: "New Business Accelerator",   eligible: true  },
      { label: "Core Edition Launch Bonus",  eligible: false },
      { label: "Multi-Year Commitment Bonus", eligible: false }
    ]
  },

  {
    id:              "manual",
    label:           "Option 3",
    name:            "SOPS Ticket",
    term:            "~2 hours",
    subtitle:        "Manual resolution via SOPS",
    totalPrice:      "$42,000",
    totalRaw:        42000,
    blendedDiscount: "0%",
    isRecommended:   false,

    approvalTier:    "dd",
    approvalLabel:   "⚠ SOPS ticket required",
    winRate:         "68%",
    simDelta:        "vs. similar −8 pts",
    simDirection:    "negative",
    acvDisplay:      "ACV $42,000",
    commission:      "~$4,200",

    punchline: "No Tenant ID found automatically — a SOPS ticket is created to resolve it manually. Estimated resolution time is 2 hours.",

    intel: {
      challenge:    "Customer's Slack org is not linked in Salesforce and cannot be auto-matched — requires manual lookup by the SOPS team.",
      solving:      "Bot creates a SOPS ticket automatically with all required fields pre-filled. AE is notified in Slack when the Tenant ID is ready.",
      salesAngle:   "Slowest path but fully automated handoff. Use as a last resort when no org record is available."
    },

    products: [
      { name: "Slack Core Edition", sku: "SLK-CORE-USR", qty: 350, term: "12 mo", listPrice: 10, discount: 0, salesPrice: 10, total: 42000 }
    ],

    spiffs: [
      { label: "New Business Accelerator",  eligible: false },
      { label: "Core Edition Launch Bonus", eligible: false },
      { label: "Multi-Year Commitment Bonus", eligible: false }
    ]
  }

];
