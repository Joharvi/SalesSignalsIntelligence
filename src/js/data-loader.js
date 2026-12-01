// ============================================================
// data-loader.js
// Runs before main.js. Reads the data/*.js window globals and:
//   1. Makes step data available as the variables main.js expects
//   2. Injects account fields into [data-account] HTML elements
//
// To adapt this prototype to a new account:
//   → Edit data/account.js
//   → Edit data/demo-steps.js (step narration and CTAs)
//   → Edit data/scenarios.js (pricing and product data)
// ============================================================

// ── 1. Expose step data as the globals main.js uses ────────
//  (main.js references STEP_LABELS, ER_STEP_LABELS, PHASE_DATA
//   directly; these assignments bridge the data files to those vars)
var STEP_LABELS    = window.DEMO_STEP_LABELS;
var ER_STEP_LABELS = window.DEMO_ER_STEP_LABELS;
var NB_STEP_LABELS = window.DEMO_NB_STEP_LABELS;
var EB_STEP_LABELS = window.DEMO_EB_STEP_LABELS;
var PHASE_DATA     = window.DEMO_PHASE_DATA;

// ── 2. Inject account data into [data-account] elements ────
//  Usage in HTML: <span data-account="acv">$480K</span>
//  Supports dot-path notation: data-account="ae.fullName"
(function injectAccountData() {
  var a = window.DEMO_ACCOUNT;
  if (!a) return;

  function resolve(obj, path) {
    return path.split('.').reduce(function(o, k) {
      return o != null ? o[k] : undefined;
    }, obj);
  }

  function inject() {
    document.querySelectorAll('[data-account]').forEach(function(el) {
      var val = resolve(a, el.dataset.account);
      if (val !== undefined) el.textContent = val;
    });

    // Also fill data-account-html for rich (innerHTML) injection
    document.querySelectorAll('[data-account-html]').forEach(function(el) {
      var val = resolve(a, el.dataset.accountHtml);
      if (val !== undefined) el.innerHTML = val;
    });
  }

  // Inject immediately if DOM is ready, otherwise wait
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
}());
