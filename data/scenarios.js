// ============================================================
// scenarios.js — pricing scenario metadata for this prototype
// Each object maps to one scenario card.
// Phase 3 will render the cards from this data automatically.
// For now, these values are the source of truth — the HTML
// cards reference the same numbers.
// ============================================================

window.DEMO_SCENARIOS = [

  {
    id:              "standard",
    label:           "Scenario 1",
    name:            "Health Cloud Expansion",
    term:            "12 mo",
    subtitle:        "Health Cloud only",
    totalPrice:      "$89,100",
    totalRaw:        89100,
    blendedDiscount: "10%",
    isRecommended:   false,

    approvalTier:    "auto",
    approvalLabel:   "✓ Auto-approved",
    winRate:         "52%",
    simDelta:        "vs. similar −6 pts",
    simDirection:    "negative",
    acvDisplay:      "ACV +$89,100",
    commission:      "~$8,910",

    punchline: "Lightest entry point — Health Cloud to unify the AmSurg-acquired facilities. No Agentforce Voice yet. Expand contact center automation at renewal once core platform value is proven.",

    intel: {
      challenge:    "Contact center can't scale across 91 hospitals + 300 AmSurg sites — fragmented patient routing and manual dispatch driving FTE costs.",
      solving:      "Health Cloud Enterprise unifies patient and ops data across legacy and acquired facilities — single view of all locations from day one.",
      salesAngle:   "Land on platform unification first. Similar health systems reduced cross-site ops overhead by 30% in year one before adding AI automation."
    },

    products: [
      { name: "Health Cloud Enterprise", sku: "HC-ENT-USR", qty: 300, term: "12 mo", listPrice: 330, discount: 10, salesPrice: 297, total: 89100 }
    ],

    spiffs: [
      { label: "Q4 New Logo Accelerator",       eligible: true  },
      { label: "Multi-Year Commitment Bonus",    eligible: false },
      { label: "Data Cloud Attach Spiff",        eligible: false }
    ]
  },

  {
    id:              "recommended",
    label:           "Scenario 2",
    name:            "HC + Agentforce Voice",
    term:            "12 mo",
    subtitle:        "Health Cloud + Agentforce Voice",
    totalPrice:      "$107,115",
    totalRaw:        107115,
    blendedDiscount: "12%",
    isRecommended:   true,
    recommendedTag:  "Recommended",

    approvalTier:    "mgr",
    approvalLabel:   "⚠ Manager approval",
    winRate:         "61%",
    simDelta:        "vs. similar +3 pts",
    simDirection:    "positive",
    acvDisplay:      "ACV +$107,115",
    commission:      "~$10,712",

    punchline: "Directly addresses both challenges — Health Cloud unifies AmSurg facilities while Agentforce Voice automates contact center dispatch. Outcome-based story for the November QBR. Matches 3 comparable won healthcare deals. Within Manager threshold.",

    intel: {
      challenge:    "Manual scheduling and dispatch driving FTE costs up across 91 hospitals — 2.7% workforce reduction means no headcount relief, automation is the only path.",
      solving:      "Health Cloud + Agentforce Voice (Genesys BYOT) automates patient dispatch and care coordination — reduces FTE dependency and delivers measurable cost takeout tied to the November QBR.",
      salesAngle:   "Lead with outcome-based ROI: \"Similar health systems cut scheduling FTE costs by 25% in year one.\" Tie pricing to cost takeout, not per-seat. Address the QBR deadline directly — Eduardo is presenting this roadmap to the board in November."
    },

    products: [
      { name: "Health Cloud Enterprise",  sku: "HC-ENT-USR",    qty: 300, term: "12 mo", listPrice: 330,  discount: 10, salesPrice: 297,   total: 89100  },
      { name: "Agentforce Voice",         sku: "AF-VOICE-USR",  qty: 50,  term: "12 mo", listPrice: 450,  discount: 15, salesPrice: 382.5, total: 19125  },
      { name: "Premier Success Plan",     sku: "PSP-ADD",       qty: 1,   term: "12 mo", listPrice: 8890, discount: 0,  salesPrice: 8890,  total: 8890   }
    ],

    spiffs: [
      { label: "Q4 New Logo Accelerator",       eligible: true  },
      { label: "Agentforce Voice Launch Bonus",  eligible: true  },
      { label: "Multi-Year Commitment Bonus",    eligible: false }
    ]
  },

  {
    id:              "strategic",
    label:           "Scenario 3",
    name:            "36-Month Strategic Commitment",
    term:            "36 mo",
    subtitle:        "Multi-year expansion + cross-sell",
    totalPrice:      "$330,975",
    totalRaw:        330975,
    annualPrice:     "$110,325",
    blendedDiscount: "18%",
    isRecommended:   false,

    approvalTier:    "vp",
    approvalLabel:   "VP approval required",
    winRate:         "44%",
    simDelta:        "vs. similar −2 pts",
    simDirection:    "negative",
    acvDisplay:      "ACV +$110,325",
    commission:      "~$33,098",

    punchline: "Multi-year lock-in with deepest discount — brings Agentforce Voice, Data Cloud Starter, and Premier Success across all facilities over 36 months. Highest total value but requires VP approval and strong multi-year commitment from the customer.",

    intel: {
      challenge:    "CFO needs a 3-year cost certainty story alongside the operational transformation pitch — single-year deals don't fit the board roadmap Eduardo is presenting in November.",
      solving:      "36-month commitment locks in price across Health Cloud, Agentforce Voice, and Data Cloud Starter — gives the CFO cost certainty and Ascension the full platform story for the board.",
      salesAngle:   "Frame as a transformation investment, not a product purchase. Year 1 ROI from FTE cost takeout, Year 2 from data-driven care coordination, Year 3 from cross-facility AI automation at scale."
    },

    products: [
      { name: "Health Cloud Enterprise",  sku: "HC-ENT-USR",    qty: 300, term: "36 mo", listPrice: 330,   discount: 15, salesPrice: 280.5, total: 302940 },
      { name: "Agentforce Voice",         sku: "AF-VOICE-USR",  qty: 50,  term: "36 mo", listPrice: 450,   discount: 18, salesPrice: 369,   total: 55350  },
      { name: "Data Cloud Starter",       sku: "DC-STARTER",    qty: 1,   term: "36 mo", listPrice: 10000, discount: 18, salesPrice: 8200,  total: 24600  }
    ],

    spiffs: [
      { label: "Q4 New Logo Accelerator",       eligible: true  },
      { label: "Multi-Year Commitment Bonus",    eligible: true  },
      { label: "Data Cloud Attach Spiff",        eligible: true  }
    ]
  }

];
