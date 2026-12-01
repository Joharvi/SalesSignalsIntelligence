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
    winRate:         "79%",
    simDelta:        "vs. similar on par",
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
      { name: "Health Cloud Enterprise",        sku: "HC-ENT-USR",  qty: 300, term: "12 mo", listPrice: 330,   discount: 12, salesPrice: 290.4, total: 87120 },
      { name: "Agentforce Voice (Genesys BYOT)", sku: "AGV-BYOT",    qty: 1,   term: "12 mo", listPrice: 12000, discount: 12, salesPrice: 10560, total: 10560 },
      { name: "Premier Success Plan",           sku: "PSP-STD",     qty: 1,   term: "12 mo", listPrice: 9435,  discount: 0,  salesPrice: 9435,  total: 9435  }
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
    blendedDiscount: "22%",
    isRecommended:   false,

    approvalTier:    "dd",
    approvalLabel:   "⚠ Deal Desk approval",
    winRate:         "67%",
    simDelta:        "vs. similar +6 pts",
    simDirection:    "positive",
    acvDisplay:      "ACV +$110,325",
    commission:      "~$11,033/yr",

    punchline: "Multi-year lock-in with deepest discount — brings Health Cloud, Agentforce Voice, and Premier Success across all facilities over 36 months. Highest total value but requires Deal Desk approval and strong multi-year commitment from the customer.",

    intel: {
      challenge:    "CFO needs a 3-year cost certainty story alongside the operational transformation pitch — single-year deals don't fit the board roadmap Eduardo is presenting in November.",
      solving:      "36-month commitment locks in price across Health Cloud, Agentforce Voice, and Premier Success — gives the CFO cost certainty and Ascension the full platform story for the board.",
      salesAngle:   "Frame as a transformation investment, not a product purchase. Year 1 ROI from FTE cost takeout, Year 2 from data-driven care coordination, Year 3 from cross-facility AI automation at scale."
    },

    products: [
      { name: "Health Cloud Enterprise",        sku: "HC-ENT-USR",  qty: 300, term: "36 mo", listPrice: 395.9, discount: 22, salesPrice: 308.8, total: 277920 },
      { name: "Agentforce Voice (Genesys BYOT)", sku: "AGV-BYOT",    qty: 1,   term: "36 mo", listPrice: 12000, discount: 22, salesPrice: 9360,  total: 28080  },
      { name: "Premier Success Plan",           sku: "PSP-STD",     qty: 1,   term: "36 mo", listPrice: 8325,  discount: 0,  salesPrice: 8325,  total: 24975  }
    ],

    spiffs: [
      { label: "Q4 New Logo Accelerator",       eligible: true  },
      { label: "Multi-Year Commitment Bonus",    eligible: true  },
      { label: "Data Cloud Attach Spiff",        eligible: true  }
    ]
  }

];
