// ============================================================
// account.js — account and persona data for this prototype
// Change these values to adapt the demo to a new account.
// The data-loader.js script injects them into HTML elements
// marked with data-account="key" attributes.
// ============================================================

window.DEMO_ACCOUNT = {

  // ── Flow 01 account (Acme Corporation — auto-attach path) ─
  companyName:    "Acme Corporation",
  companyShort:   "Acme Corp",
  industry:       "Technology",
  product:        "Slack Core Edition",
  acv:            "$42,000",
  renewalDate:    "Mar 31, 2027",
  seatsUsed:      280,
  seatsTotal:     350,
  seatsPercent:   "80%",
  seatsLabel:     "280 of 350 seats activated",
  daysToRenewal:  118,

  // Account Executive persona
  ae: {
    name:     "Jordan",
    fullName: "Jordan Lee",
    initials: "JL",
    color:    "#E8912D"
  },

  // ── Flow 02 account (Bright Systems — manual SOPS path) ───
  flow02: {
    companyName:   "Bright Systems Inc.",
    companyShort:  "Bright Systems",
    product:       "Slack Pro + Core Edition",
    acv:           "$28,500",
    renewalDate:   "Jun 15, 2027",
    daysToRenewal: 193,
    contract:      "QT-00938271"
  }

};
