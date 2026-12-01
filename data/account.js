// ============================================================
// account.js — account and persona data for this prototype
// Change these values to adapt the demo to a new account.
// The data-loader.js script injects them into HTML elements
// marked with data-account="key" attributes.
// ============================================================

window.DEMO_ACCOUNT = {

  // ── Flow 01 account (Ascension Health) ──────────────────
  companyName:    "Ascension Health Alliance",
  companyShort:   "Ascension Health",
  industry:       "Healthcare",
  product:        "Health Cloud Enterprise",
  acv:            "$480K",
  renewalDate:    "Dec 31, 2026",
  seatsUsed:      1740,
  seatsTotal:     2000,
  seatsPercent:   "87%",
  seatsLabel:     "1,740 of 2,000 seats activated",
  daysToRenewal:  65,

  // Account Executive persona
  ae: {
    name:     "Jordan",
    fullName: "Jordan Lee",
    initials: "JL",
    color:    "#E8912D"
  },

  // ── Flow 02 account (Goodyear) ───────────────────────────
  flow02: {
    companyName:  "Goodyear Tire & Rubber Company",
    companyShort: "Goodyear",
    product:      "UE+ 300",
    acv:          "$100K",
    renewalDate:  "Oct 2, 2027",
    daysToRenewal: 47,
    contract:     "05098649"
  }

};
