  // Step labels, ER step labels, and PHASE_DATA are loaded from
  // data/demo-steps.js via data-loader.js — edit them there.

  const TOTAL_STEPS = 5;

  function updateCounter(activeId) {
    const idx = STEP_LABELS.findIndex(s => s.id === activeId);
    if (idx < 0) return;
    // Cap the "of N" at 8 (published is the terminal state).
    const display = Math.min(idx + 1, TOTAL_STEPS);
    document.getElementById('stepCounter').textContent = display;
    document.getElementById('stepLabel').textContent = STEP_LABELS[idx].label;
  }

  function advance(ids, btnEl) {
    // Disable the clicked action row so buttons don't fire twice.
    if (btnEl) {
      const row = btnEl.closest('.bk-actions');
      if (row) {
        row.querySelectorAll('button').forEach(b => {
          b.disabled = true;
          b.style.opacity = '0.55';
          b.style.cursor = 'not-allowed';
        });
      }
    }
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('visible');
    });
    // Move the step counter to the last revealed step.
    const last = ids[ids.length - 1];
    updateCounter(last);
    // Scroll into view within the conversation pane.
    setTimeout(() => {
      const lastEl = document.getElementById(last);
      if (lastEl) lastEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function switchTab(tab) {
    const homePane = document.getElementById('home-pane');
    const messagesPane = document.getElementById('messages-pane');
    const aboutPane = document.getElementById('about-pane');
    const tabHome = document.getElementById('tab-home');
    const tabMessages = document.getElementById('tab-messages');
    const tabAbout = document.getElementById('tab-about');
    homePane.style.display = 'none';
    messagesPane.style.display = 'none';
    aboutPane.style.display = 'none';
    tabHome.classList.remove('active');
    tabMessages.classList.remove('active');
    tabAbout.classList.remove('active');
    if (tab === 'home') {
      homePane.style.display = '';
      tabHome.classList.add('active');
      tabHome.style.animation = ''; // clear pulse when user navigates to Home
    } else if (tab === 'about') {
      aboutPane.style.display = '';
      tabAbout.classList.add('active');
    } else {
      messagesPane.style.display = '';
      tabMessages.classList.add('active');
    }
  }

  // Make tabs clickable
  document.getElementById('tab-home').addEventListener('click', () => switchTab('home'));
  document.getElementById('tab-messages').addEventListener('click', () => switchTab('messages'));
  document.getElementById('tab-about').addEventListener('click', () => switchTab('about'));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.getElementById('edit-modal-overlay').classList.contains('open')) { closeEditModal(); return; }
      if (document.getElementById('canvas-modal-overlay').classList.contains('open')) { closeCanvasModal(); return; }
      if (document.getElementById('dd-panel').style.transform === 'translateX(0px)' || document.getElementById('dd-panel').style.transform === 'translateX(0)') { closeDDPanel(); return; }
      closeOppPanel();
    }
  });

  // ---- Opp detail panel ----
  function openDDPanel(evt) {
    if (evt) evt.preventDefault();
    document.getElementById('dd-panel-overlay').style.display = 'block';
    document.getElementById('dd-panel').style.transform = 'translateX(0)';
  }

  function closeDDPanel() {
    document.getElementById('dd-panel-overlay').style.display = 'none';
    document.getElementById('dd-panel').style.transform = 'translateX(100%)';
  }

  function openOppPanel(evt) {
    if (evt) evt.preventDefault();
    var lnk = document.getElementById('opp-link-ascension');
    if (lnk) lnk.classList.remove('opp-link-pulse');
    document.getElementById('opp-panel-overlay').classList.add('open');
    document.getElementById('opp-panel').classList.add('open');
  }

  function closeOppPanel() {
    document.getElementById('opp-panel-overlay').classList.remove('open');
    document.getElementById('opp-panel').classList.remove('open');
  }

  function startFlowFromPanel(btn) {
    closeOppPanel();
    // Dismiss nudge, highlight row, disable buttons.
    const hint = document.getElementById('hint-start');
    if (hint) hint.style.display = 'none';
    document.getElementById('row-riverside').classList.add('highlight');
    document.querySelectorAll('#step-home button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    switchTab('messages');
    ['step-slashcmd', 'step-url-prompt'].forEach(id => {
      document.getElementById(id).classList.add('visible');
    });
    updateCounter('step-url-prompt');
    setTimeout(() => {
      document.getElementById('step-url-prompt').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  // ---- Grid Prepare Proposal button ----
  function startFlow(btnEl) {
    const hint = document.getElementById('hint-start');
    if (hint) hint.style.display = 'none';
    document.getElementById('row-riverside').classList.add('highlight');
    document.querySelectorAll('#step-home button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    switchTab('messages');
    ['step-slashcmd', 'step-url-prompt'].forEach(id => {
      document.getElementById(id).classList.add('visible');
    });
    updateCounter('step-url-prompt');
    setTimeout(() => {
      document.getElementById('step-url-prompt').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function povAttachFile(input, labelId) {
    const label = document.getElementById(labelId);
    if (!label) return;
    if (input.files && input.files[0]) {
      label.textContent = '📎 ' + input.files[0].name;
      label.style.display = 'inline';
    }
  }

  function submitPovContext(btn) {
    const input = document.getElementById('pov-context-input');
    const text = input ? input.value.trim() : '';
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    if (input) input.disabled = true;
    // Inject context note into the updated POV card before revealing it
    const note = document.getElementById('pov-context-note');
    const preview = document.getElementById('pov-context-preview');
    if (note && preview) {
      if (text) {
        preview.textContent = text;
        note.style.display = 'block';
      }
    }
    const updated = document.getElementById('step-pov-updated');
    if (updated) updated.classList.add('visible');
    updateCounter('step-pov-updated');
    setTimeout(() => {
      if (updated) updated.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function toggleOppOption(labelId, checkbox) {
    const label = document.getElementById(labelId);
    if (checkbox.checked) {
      label.style.borderColor = '#1D1C1D';
    } else {
      label.style.borderColor = 'var(--slack-border)';
    }
  }

  let _stepHistory = [];

  function restart() {
    closeOppPanel();
    // Switch back to Home tab.
    switchTab('home');
    // Hide every step.
    document.querySelectorAll('.step').forEach(el => el.classList.remove('visible'));
    // Reset the row + Start Quote button on Riverside.
    document.getElementById('row-riverside').classList.remove('highlight');
    document.querySelectorAll('#step-home button').forEach(b => {
      b.style.opacity = '';
      b.style.cursor = '';
      // Only re-enable Riverside; the other three stay disabled by design.
      if (b.id === 'btn-start-riverside') b.disabled = false;
    });
    // Re-enable all action-row buttons that we may have disabled during the flow.
    document.querySelectorAll('.bk-actions button').forEach(b => {
      // Preserve buttons that were disabled at authoring time via [title="Demo"] etc.
      if (b.getAttribute('title') === 'Demo') return;
      if (b.hasAttribute('data-locked')) return;
      b.disabled = false;
      b.style.opacity = '';
      b.style.cursor = '';
    });
    // Re-enable scenario Edit/Select buttons and clear the "picked" highlight.
    document.querySelectorAll('.scenario-full').forEach(c => { c.classList.remove('picked'); c.style.maxWidth = ''; });
    closeEditModal();
    document.querySelectorAll('.edit-panel').forEach(p => p.classList.remove('open'));
    document.querySelectorAll('.scenario-full .card-actions .btn').forEach(b => {
      b.disabled = false;
      b.style.opacity = '';
      b.style.cursor = '';
    });
    // Reset context textarea and submit button.
    const ctxInput = document.getElementById('challenges-context-input');
    if (ctxInput) { ctxInput.value = ''; ctxInput.disabled = false; }
    const addCtxStep = document.getElementById('step-add-context');
    if (addCtxStep) addCtxStep.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; });
    // Reset POV toggle link.
    const povLink = document.getElementById('pov-toggle-link');
    if (povLink) { povLink.textContent = 'View full POV'; }
    const povPanel = document.getElementById('full-pov-panel');
    if (povPanel) povPanel.style.display = 'none';

    // Show Flow 01 nudge again.
    const hint = document.getElementById('hint-start');
    if (hint) hint.style.display = '';
    // Reset step-block elements.
    document.querySelectorAll('.step-block').forEach(el => el.classList.remove('visible'));

    // Reset Flow 02 state.
    const goodyear = document.getElementById('row-goodyear');
    if (goodyear) goodyear.classList.remove('highlight');
    const btnGoodyear = document.getElementById('btn-start-goodyear');
    if (btnGoodyear) { btnGoodyear.disabled = false; btnGoodyear.style.opacity = ''; }
    const hintEr = document.getElementById('hint-start-er');
    if (hintEr) hintEr.style.display = '';
    const erDots = document.getElementById('er-typing-dots');
    if (erDots) erDots.classList.add('visible');
    // Reset typing dots 1b
    const erDots1b = document.getElementById('er-typing-dots1b');
    if (erDots1b) erDots1b.classList.add('visible');
    // Re-enable contract radios
    document.querySelectorAll('input[name="er-contract-choice"]').forEach(r => r.disabled = false);
    // Reset contract picker
    const erPicker = document.getElementById('er-contract-picker');
    if (erPicker) erPicker.style.display = 'none';
    const erChangeBtn = document.getElementById('er-change-contract-btn');
    if (erChangeBtn) erChangeBtn.style.display = 'inline';
    const erContractTitle = document.getElementById('er-contract-title');
    if (erContractTitle) erContractTitle.textContent = 'Active Contract · 05098649';
    const erContractRadios = document.querySelectorAll('input[name="er-contract-choice"]');
    erContractRadios.forEach(r => { r.checked = r.value === '05098649'; });
    const erDots2 = document.getElementById('er-typing-dots2');
    if (erDots2) erDots2.classList.add('visible');
    const erDots3 = document.getElementById('er-typing-dots3');
    if (erDots3) erDots3.classList.add('visible');
    const erDots4 = document.getElementById('er-typing-dots4');
    if (erDots4) erDots4.classList.add('visible');
    const erDots5 = document.getElementById('er-typing-dots5');
    if (erDots5) erDots5.classList.add('visible');
    const erDots6 = document.getElementById('er-typing-dots6');
    if (erDots6) erDots6.classList.add('visible');
    const erDots7 = document.getElementById('er-typing-dots7');
    if (erDots7) erDots7.classList.add('visible');
    // Reset billing
    const erBillingEmail = document.getElementById('er-billing-from-email');
    if (erBillingEmail) erBillingEmail.style.display = 'none';
    const erBillingConfirmed = document.getElementById('er-billing-confirmed');
    if (erBillingConfirmed) erBillingConfirmed.style.display = 'none';
    const erBillingModal = document.getElementById('er-billing-modal-overlay');
    if (erBillingModal) erBillingModal.style.display = 'none';
    const erBillingChoiceActions = document.getElementById('er-billing-choice-actions');
    if (erBillingChoiceActions) erBillingChoiceActions.style.display = '';
    const erBillingConfirmActions = document.getElementById('er-billing-confirm-actions');
    if (erBillingConfirmActions) erBillingConfirmActions.style.display = 'none';
    // Reset terms checkboxes and submit button
    document.querySelectorAll('#step-er-terms input[type="checkbox"]').forEach(c => {
      if (c.id === 'er-chk-credit-qst') { c.checked = true; c.disabled = true; }
      else { c.checked = false; c.disabled = false; }
    });
    const erTermsNotes = document.getElementById('er-terms-notes');
    if (erTermsNotes) { erTermsNotes.value = ''; erTermsNotes.disabled = false; }
    const erTermsBtn = document.getElementById('er-btn-build-terms');
    if (erTermsBtn) { erTermsBtn.disabled = true; erTermsBtn.style.opacity = '0.45'; erTermsBtn.style.cursor = 'not-allowed'; }
    const erNotesDiv = document.getElementById('er-terms-notes-divider');
    if (erNotesDiv) erNotesDiv.style.display = 'none';
    const erNotesRow = document.getElementById('er-terms-notes-row');
    if (erNotesRow) erNotesRow.style.display = 'none';
    // Reset renewal type radio + submit button
    document.querySelectorAll('input[name="renewal-type"]').forEach(r => { r.checked = false; r.disabled = false; });
    const rtSubmit = document.getElementById('btn-submit-renewal-type');
    if (rtSubmit) rtSubmit.disabled = true;

    // Reset Flow 03 (NB) state.
    const nbHint = document.getElementById('nb-hint-start');
    if (nbHint) nbHint.style.display = '';
    const nbRow = document.getElementById('nb-row-riverside');
    if (nbRow) nbRow.classList.remove('highlight');
    const nbStartBtn = document.getElementById('nb-btn-start-riverside');
    if (nbStartBtn) { nbStartBtn.disabled = false; nbStartBtn.style.opacity = ''; }
    const nbDDOverlay = document.getElementById('nb-dd-panel-overlay');
    if (nbDDOverlay) nbDDOverlay.style.display = 'none';
    const nbOppOverlay = document.getElementById('nb-opp-panel-overlay');
    if (nbOppOverlay) nbOppOverlay.style.display = 'none';
    const nbBillingModal = document.getElementById('nb-billing-modal-overlay');
    if (nbBillingModal) nbBillingModal.style.display = 'none';
    const nbShareModal = document.getElementById('nb-share-modal-overlay');
    if (nbShareModal) nbShareModal.style.display = 'none';
    const nbEditModal = document.getElementById('nb-edit-modal-overlay');
    if (nbEditModal) nbEditModal.style.display = 'none';
    const nbCanvasModal = document.getElementById('nb-canvas-modal-overlay');
    if (nbCanvasModal) nbCanvasModal.style.display = 'none';

    // Reset next-action radio buttons for both flows
    document.querySelectorAll('input[name="next-action"]').forEach(r => {
      r.disabled = (r.value === 'onepager' || r.value === 'more-scenarios');
      r.checked  = r.value === 'approval';
    });
    document.querySelectorAll('input[name="nb-next-action"]').forEach(r => {
      r.disabled = r.value !== 'deck';
      r.checked  = r.value === 'deck';
    });

    // Reset counter based on active flow.
    if (activeFlow === '03') {
      _stepHistory = ['step-home-er'];
      erUpdateCounter('step-home-er');
      const el = document.getElementById('step-home-er');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (activeFlow === '02') {
      _stepHistory = ['nb-step-home'];
      nbUpdateCounter('nb-step-home');
    } else {
      _stepHistory = ['step-home'];
      updateCounter('step-home');
      document.getElementById('step-home').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const SCENARIOS = {
    standard: {
      label: 'Scenario 1',
      total: '$89,100',
      disc: '10%',
      term: '12 months (01/01/2027 – 12/31/2027)',
      billingTotal: '$89,100',
      billingDisc: '10% (Health Cloud only)',
      billingTerm: '12 mo · 01/01/2027 – 12/31/2027',
      billingApprover: 'Auto-approved',
      approver: 'Auto-approved — no manager needed',
      approverShort: 'the auto-approver (no manager step)',
      threshold: '10% discount · auto-approved by policy',
      products: '1 line item · 300 Health Cloud Enterprise users',
      justification: 'Land &amp; Expand entry for Ascension Health Alliance — 300-seat Health Cloud Enterprise at 10% discount. No Agentforce Voice yet. Below median of 5 matched healthcare contact center deals (16%), projected win probability 52%. Designed to land on Health Cloud platform and expand to Agentforce Voice at renewal once ROI is demonstrated.',
    },
    recommended: {
      label: 'Scenario 2 (Recommended)',
      total: '$96,404',
      disc: '10%',
      term: '12 months (01/01/2027 – 12/31/2027)',
      billingTotal: '$96,404',
      billingDisc: '10% blended',
      billingTerm: '12 mo · 01/01/2027 – 12/31/2027',
      billingApprover: 'Alex Chen (Manager)',
      approver: 'Alex Chen (Manager) · SLA ~4 business hours',
      approverShort: 'Alex Chen',
      threshold: '10% ≤ 20% Manager ceiling · within policy',
      products: '3 line items · Health Cloud Enterprise + Agentforce Voice + Premier Success',
      justification: 'Full platform entry for Ascension Health Alliance — Health Cloud Enterprise + Agentforce Voice + Premier Success. 10% blended discount reflects Deal Desk counter-proposal, stays well inside Manager threshold (20%), and is in line with comparable healthcare contact center new-business deals. Strong outcome-based story for November QBR. Projected win probability 74%.',
    },
    strategic: {
      label: 'Scenario 3',
      total: '$330,975',
      disc: '22%',
      term: '36 months (01/01/2027 – 12/31/2029)',
      billingTotal: '$330,975',
      billingDisc: '22% blended',
      billingTerm: '36 mo · 01/01/2027 – 12/31/2029',
      billingApprover: 'Priya Anand (Deal Desk)',
      approver: 'Priya Anand (Deal Desk) · SLA ~1 business day',
      approverShort: 'Priya Anand',
      threshold: '22% > 20% Manager ceiling · Deal Desk review required',
      products: '3 line items over 36 mo · 300 Health Cloud Enterprise users + Agentforce Voice (Genesys BYOT) + Premier Success',
      justification: '3-year strategic commitment for Ascension Health Alliance — Health Cloud Enterprise + Agentforce Voice (Genesys BYOT) + Premier Success. 22% blended discount at 36-month term delivers $110,325 ACV/yr, locks in Ascension\'s digital transformation roadmap pricing, and protects against Epic/Oracle displacement at renewal. Qualifies for all three active spiffs. Requires Deal Desk approval given 22% exceeds Manager ceiling. Eduardo Conrado (CEO) may need board sign-off on multi-year — flag before submitting.',
    },
  };

  function setText(id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; }
  function setHTML(id, html) { const el = document.getElementById(id); if (el) el.innerHTML = html; }

  function updateBillingCard(s) {
    const shortLabel = s.label.replace(' (Recommended)', '');
    setText('billing-scenario-label', shortLabel);
    setText('billing-card-title', shortLabel);
    setHTML('billing-total', `<b>${s.billingTotal}</b>`);
    setText('billing-disc', s.billingDisc);
    setText('billing-term', s.billingTerm);
    setText('billing-approver', s.billingApprover);
  }

  function pickScenario(key, btnEl) {
    const s = SCENARIOS[key];
    if (!s) return;
    updateBillingCard(s);
    // Lock all Edit/Select buttons inside card footers
    document.querySelectorAll('.scenario-full .card-actions .btn').forEach(b => {
      b.disabled = true;
      b.style.opacity = '0.55';
      b.style.cursor = 'not-allowed';
    });
    // Mark the picked card visually — button is inside .card-actions → .scenario-full-footer → .scenario-full
    document.querySelectorAll('.scenario-full').forEach(c => c.classList.remove('picked'));
    if (btnEl) {
      const card = btnEl.closest('.scenario-full');
      if (card) card.classList.add('picked');
    }

    // Update Jordan's pick message.
    const msg = document.getElementById('pick-msg');
    if (msg) msg.textContent = `Go with the ${s.label}.`;

    // Update the lines intro line.

    // Update ready-to-submit fields.
    setText('lines-title', `Ready to submit · DD-2026-04821 · ${s.label}`);
    setHTML('rts-scenario', `<b>${s.label}</b>`);
    setHTML('lines-total', `<b>${s.total}</b>`);
    setText('lines-disc', s.disc);
    setText('lines-term', s.term);
    setText('rts-products', s.products);
    setText('lines-approver', s.approver);
    setText('rts-threshold', s.threshold);
    setText('rts-approver-short', s.approverShort);
    setHTML('rts-justification', s.justification);

    // Reveal the pick step first, then branch on whether DD gate is needed.
    const userpick = document.getElementById('step-userpick');
    if (userpick) userpick.classList.add('visible');

    if (key === 'strategic') {
      // Scenario 3 — Deal Desk gate before billing
      const ddGate = document.getElementById('step-dealdesk-gate');
      if (ddGate) ddGate.classList.add('visible');
      updateCounter('step-dealdesk-gate');
      setTimeout(() => {
        ddGate.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    } else {
      // Scenarios 1 & 2 — PO check then billing
      showPOCheck();
    }
  }

  function handleNextAction(btn) {
    const choice = document.querySelector('input[name="next-action"]:checked');
    if (!choice) return;
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    document.querySelectorAll('input[name="next-action"]').forEach(r => r.disabled = true);
    if (choice.value === 'approval') {
      const step = document.getElementById('step-pick-scenario');
      step.classList.add('visible');
      updateCounter('step-pick-scenario');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    } else if (choice.value === 'deck') {
      const step = document.getElementById('step-deck-gen');
      step.classList.add('visible');
      updateCounter('step-deck-gen');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    } else if (choice.value === 'edits') {
      const step = document.getElementById('step-scenarios');
      if (step) setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function submitScenarioChoice(btn) {
    const choice = document.querySelector('input[name="pick-scenario-choice"]:checked');
    if (!choice) return;
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    document.querySelectorAll('input[name="pick-scenario-choice"]').forEach(r => r.disabled = true);
    const key = choice.value;
    // highlight the chosen card
    document.querySelectorAll('.scenario-full').forEach(c => c.classList.remove('picked'));
    const cardMap = { standard: 0, recommended: 1, strategic: 2 };
    const cards = document.querySelectorAll('.scenario-full');
    if (cards[cardMap[key]]) cards[cardMap[key]].classList.add('picked');
    // update pick message
    const s = SCENARIOS[key];
    const msg = document.getElementById('pick-msg');
    if (msg && s) msg.textContent = `Go with the ${s.label}.`;
    if (s) {
      updateBillingCard(s);
      setText('lines-title', `Ready to submit · DD-2026-04821 · ${s.label}`);
      setHTML('rts-scenario', `<b>${s.label}</b>`);
      setHTML('lines-total', `<b>${s.total}</b>`);
      setText('lines-disc', s.disc);
      setText('lines-term', s.term);
      setText('rts-products', s.products);
      setText('lines-approver', s.approver);
      setText('rts-threshold', s.threshold);
      setText('rts-approver-short', s.approverShort);
      setHTML('rts-justification', s.justification);
    }
    setTimeout(() => {
      if (key === 'strategic' || key === 'recommended') {
        const ddGate = document.getElementById('step-dealdesk-gate');
        if (ddGate) { ddGate.classList.add('visible'); updateCounter('step-dealdesk-gate'); }
        // Re-enable Submit Case in case the user came back via "Pick a different scenario"
        const submitDdBtn = document.getElementById('btn-submit-dd');
        if (submitDdBtn) { submitDdBtn.disabled = false; submitDdBtn.style.opacity = ''; }
        setTimeout(() => ddGate && ddGate.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      } else {
        showPOCheck();
      }
    }, 300);
  }

  function submitDealDesk(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const typing = document.getElementById('step-dealdesk-typing');
    if (typing) typing.classList.add('visible');
    setTimeout(() => {
      document.getElementById('dd-typing-dots').classList.remove('visible');
      if (typing) typing.classList.remove('visible');
      const approved = document.getElementById('step-dealdesk-approved');
      if (approved) {
        approved.classList.add('visible');
        updateCounter('step-dealdesk-approved');
        setTimeout(() => approved.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
    }, 2000);
  }

  function backToScenarios(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // Re-enable scenario select/edit buttons
    document.querySelectorAll('.scenario-full .card-actions .btn').forEach(b => {
      b.disabled = false;
      b.style.opacity = '';
      b.style.cursor = '';
    });
    document.querySelectorAll('.scenario-full').forEach(c => c.classList.remove('picked'));
    // Re-enable step-pick-scenario so the user can re-submit
    const recommendedRadio = document.querySelector('input[name="pick-scenario-choice"][value="recommended"]');
    if (recommendedRadio) { recommendedRadio.disabled = false; recommendedRadio.checked = true; }
    const pickSubmitBtn = document.querySelector('#step-pick-scenario .bk-actions .btn');
    if (pickSubmitBtn) { pickSubmitBtn.disabled = false; pickSubmitBtn.style.opacity = ''; }
    setTimeout(() => {
      const pickStep = document.getElementById('step-pick-scenario');
      if (pickStep) pickStep.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function toggleDDEdit(btn) {
    const view = document.getElementById('dd-justification-view');
    const edit = document.getElementById('dd-justification-edit');
    const isEditing = edit.style.display !== 'none';
    if (isEditing) {
      view.textContent = edit.value;
      view.style.display = '';
      edit.style.display = 'none';
      btn.textContent = 'Edit details';
    } else {
      edit.value = view.textContent;
      view.style.display = 'none';
      edit.style.display = '';
      edit.focus();
      btn.textContent = 'Save details';
    }
  }

  function proceedToBillingFromDD(btn) {
    document.querySelectorAll('#step-dealdesk-approved .bk-actions button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55';
    });
    const billing = document.getElementById('step-billing');
    if (billing) {
      billing.classList.add('visible');
      updateCounter('step-billing');
      setTimeout(() => billing.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function toggleContext(e) {
    e.preventDefault();
    const box = document.getElementById('inline-context');
    const btn = document.getElementById('add-context-btn');
    const open = box.style.display === 'none';
    box.style.display = open ? 'block' : 'none';
    btn.textContent = open ? '− Hide context' : '+ Add context';
    if (open) {
      setTimeout(() => {
        document.getElementById('ctx-input').focus();
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 40);
    }
  }

  function showConsiderations(btn) {
    btn.disabled = true;
    btn.style.opacity = '0.55';
    const step = document.getElementById('step-considerations');
    if (step) {
      step.classList.add('visible');
      updateCounter('step-considerations');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function _proceedToScenarios() {
    const previewEl = document.getElementById('step-scenario-preview');
    if (previewEl) previewEl.classList.add('visible');
    updateCounter('step-scenario-preview');
    setTimeout(() => {
      if (previewEl) previewEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function advanceToScenarios(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const scenEl = document.getElementById('step-scenarios');
    if (scenEl) scenEl.classList.add('visible');
    updateCounter('step-scenarios');
    setTimeout(() => {
      if (scenEl) scenEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function submitConsiderations(btn) {
    const input = document.getElementById('considerations-input');
    btn.disabled = true;
    btn.style.opacity = '0.55';
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    if (input) { input.disabled = true; }
    setTimeout(_proceedToScenarios, 400);
  }

  function skipConsiderations(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const input = document.getElementById('considerations-input');
    if (input) { input.disabled = true; }
    setTimeout(_proceedToScenarios, 200);
  }

  function submitChallengeContext(btn) {
    const input = document.getElementById('challenges-context-input');
    const hasContext = input && input.value.trim().length > 0;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    if (input) { input.disabled = true; }
    if (hasContext) {
      const confirmLine = document.createElement('div');
      confirmLine.style.cssText = 'font-size:12px;color:var(--slack-green);font-weight:700;margin-top:6px;';
      confirmLine.textContent = '✓ Context added — Signals will factor this into your scenarios.';
      btn.after(confirmLine);
      setTimeout(_proceedToScenarios, 600);
    } else {
      setTimeout(_proceedToScenarios, 300);
    }
  }

  function skipChallengeContext(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    setTimeout(_proceedToScenarios, 200);
  }

  function showAddContext(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const addCtxStep = document.getElementById('step-add-context');
    if (addCtxStep) {
      addCtxStep.classList.add('visible');
      setTimeout(() => addCtxStep.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
    }
  }

  function toggleFullPOV(evt) {
    evt.preventDefault();
    const panel = document.getElementById('full-pov-panel');
    const link = document.getElementById('pov-toggle-link');
    const isOpen = panel.style.display !== 'none';
    panel.style.display = isOpen ? 'none' : 'block';
    link.textContent = isOpen ? 'View full POV' : 'Hide POV';
  }

  function togglePOVEdit(btn) {
    const panel = document.getElementById('pov-edit-panel');
    const isOpen = panel.style.display !== 'none';
    panel.style.display = isOpen ? 'none' : 'block';
    btn.textContent = isOpen ? 'Edit POV' : 'Cancel';
    if (!isOpen) setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }

  function savePOVEdit(btn) {
    const challenge = document.getElementById('pov-edit-challenge').value;
    const solving   = document.getElementById('pov-edit-solving').value;
    const angle     = document.getElementById('pov-edit-angle').value;
    // Write edited values back into the visible POV sections
    const sections = document.querySelectorAll('#step-deal-summary .pov-section p');
    if (sections[0]) sections[0].textContent = challenge;
    if (sections[1]) sections[1].textContent = solving;
    if (sections[2]) sections[2].textContent = angle;
    // Close panel and update button
    document.getElementById('pov-edit-panel').style.display = 'none';
    const editBtn = document.getElementById('btn-edit-pov');
    if (editBtn) editBtn.textContent = 'Edit POV';
  }

  function submitDealSummaryAction(btn) {
    const choice = document.querySelector('input[name="deal-summary-action"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="deal-summary-action"]').forEach(r => r.disabled = true);
    // All three are future flows — no action for now
  }

  function toggleEmail(e) {
    e.preventDefault();
    const preview = document.getElementById('email-preview');
    const toggle = document.getElementById('email-toggle');
    const open = preview.style.display === 'none';
    preview.style.display = open ? 'block' : 'none';
    toggle.textContent = open ? 'Hide email ↑' : 'Read email ↓';
    if (open) {
      setTimeout(() => preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
    }
  }

  // Kick off with initial counter state.
  updateCounter('step-home');

  // ---- Billing info ----

  function billingInitActions() {
    return document.getElementById('billing-init-actions');
  }

  function useBillingFromEmail(btn) {
    // Disable the choice buttons
    const initActions = document.getElementById('billing-init-actions');
    if (initActions) {
      initActions.querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed'; b.style.animation = ''; });
    }
    // Hide manual billing step if visible
    const manualStep = document.getElementById('step-manual-billing');
    if (manualStep) manualStep.classList.remove('visible');
    // Show the billing details as a separate agent message
    const detailsStep = document.getElementById('step-billing-details');
    if (detailsStep) {
      detailsStep.classList.add('visible');
      updateCounter('step-billing-details');
      setTimeout(() => detailsStep.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function showManualBilling(btn) {
    const detailsStep = document.getElementById('step-billing-details');
    if (detailsStep) detailsStep.classList.remove('visible');
    const el = document.getElementById('step-manual-billing');
    if (el) el.classList.add('visible');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }

  function showBillingConfirmed(contact, email, address, invoice, prebill) {
    // Hide the confirm/edit buttons in billing details step
    const detailsActions = document.getElementById('billing-details-actions');
    if (detailsActions) detailsActions.style.display = 'none';
    // Populate and show the confirmed summary inside step-billing-details
    const setText2 = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText2('bc-contact', contact);
    setText2('bc-email', email);
    setText2('bc-address', address);
    setText2('bc-invoice', invoice);
    setText2('bc-prebill', prebill);
    const confirmed = document.getElementById('billing-confirmed');
    if (confirmed) confirmed.style.display = 'block';
  }

  function revealBillingProceed() {
    if (window.viaDealDesk) {
      // DD path: show typing indicator then DD counter-proposal
      const typing = document.getElementById('step-dealdesk-typing');
      if (typing) typing.classList.add('visible');
      setTimeout(() => {
        if (typing) typing.classList.remove('visible');
        const ddResp = document.getElementById('step-dd-response');
        if (ddResp) {
          ddResp.classList.add('visible');
          updateCounter('step-dd-response');
          setTimeout(() => ddResp.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
        }
        // Show notification on Home tab
        const homeNotif = document.getElementById('home-dd-notification');
        if (homeNotif) homeNotif.style.display = 'block';
      }, 1800);
    } else {
      const el = document.getElementById('step-billing-proceed');
      if (el) el.classList.add('visible');
      updateCounter('step-billing-proceed');
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function confirmBilling(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    showBillingConfirmed(
      'Elena Vargas (CFO)',
      'elena.vargas@riversidedental.com',
      '4820 Riverside Pkwy, Suite 300, Riverside, CA 92506',
      'Email', '30'
    );
    revealBillingProceed();
  }

  function proceedToTerms(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    const el = document.getElementById('step-terms');
    if (el) el.classList.add('visible');
    updateCounter('step-terms');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function declineTerms(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    const el = document.getElementById('step-lines');
    if (el) el.classList.add('visible');
    updateCounter('step-lines');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function submitDDWaitChoice(btn) {
    const choice = document.querySelector('input[name="dd-wait-choice"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="dd-wait-choice"]').forEach(r => r.disabled = true);
    if (choice.value === 'notify') {
      window.viaDealDesk = true;
      // Step 1 — QA confirms it's watching
      const confirm = document.getElementById('step-dd-notify-confirm');
      if (confirm) {
        confirm.classList.add('visible');
        updateCounter('step-dd-notify-confirm');
        setTimeout(() => confirm.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
      // Step 2 — offer urgency nudge
      setTimeout(() => {
        const nudge = document.getElementById('step-dd-nudge-prompt');
        if (nudge) {
          nudge.classList.add('visible');
          updateCounter('step-dd-nudge-prompt');
          setTimeout(() => nudge.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
        }
      }, 1800);
    }
    // share and deck are future flows — no action for now
  }

  function _showDDResponse() {
    const ddResp = document.getElementById('step-dd-response');
    if (ddResp) {
      ddResp.classList.add('visible');
      updateCounter('step-dd-response');
      setTimeout(() => ddResp.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
    const homeNotif = document.getElementById('home-dd-notification');
    if (homeNotif) homeNotif.style.display = 'block';
    // Pulse the Home tab to draw attention
    const tabHome = document.getElementById('tab-home');
    if (tabHome) tabHome.style.animation = 'proposalPulse 1.5s ease-in-out infinite';
  }

  function sendDDNudge(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const input = document.getElementById('nudge-draft-input');
    if (input) { input.disabled = true; }
    // Copy edited text into the sent confirmation card
    const msgBody = document.getElementById('nudge-sent-body');
    if (msgBody && input) { msgBody.textContent = input.value; }
    const sent = document.getElementById('step-dd-nudge-sent');
    if (sent) {
      sent.classList.add('visible');
      updateCounter('step-dd-nudge-sent');
      setTimeout(() => sent.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
    setTimeout(_showDDResponse, 4000);
  }

  function skipDDNudge(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const input = document.getElementById('nudge-draft-input');
    if (input) { input.disabled = true; }
    setTimeout(_showDDResponse, 3500);
  }

  function showDDWaitOptions(btn) {
    // Disable both action buttons so only one path can be taken
    document.querySelectorAll('#step-dealdesk-approved .bk-actions button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55';
    });
    const step = document.getElementById('step-dd-wait-options');
    if (step) {
      step.classList.add('visible');
      updateCounter('step-dd-wait-options');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function toggleDeckSection(id, header) {
    const body = document.getElementById(id);
    const chevron = header.querySelector('.deck-chevron');
    const isOpen = body.style.display !== 'none';
    body.style.display = isOpen ? 'none' : '';
    if (chevron) chevron.textContent = isOpen ? '▶' : '▼';
  }

  function generateDeck(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // disable textareas
    document.querySelectorAll('#step-deck-gen .deck-textarea').forEach(t => t.disabled = true);
    btn.textContent = '⏳ Generating…';
    setTimeout(() => {
      const done = document.getElementById('step-deck-done');
      if (done) {
        done.classList.add('visible');
        updateCounter('step-deck-done');
        setTimeout(() => done.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
      setTimeout(() => {
        const next = document.getElementById('step-deck-next');
        if (!next) return;
        next.classList.add('visible');
        updateCounter('step-deck-next');
        setTimeout(() => next.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }, 900);
    }, 1400);
  }

  function handleDeckNextAction(btn, prefix) {
    const name = prefix + 'deck-next-action';
    const choice = document.querySelector('input[name="' + name + '"]:checked');
    if (!choice) return;
    const counter = prefix ? nbUpdateCounter : updateCounter;
    if (choice.value === 'edit') {
      toggleEdit('recommended');
      return;
    }
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    document.querySelectorAll('input[name="' + name + '"]').forEach(r => r.disabled = true);
    if (choice.value === 'approval') {
      const step = document.getElementById(prefix + 'step-pick-scenario');
      // Move the picker below this message so the conversation reads in order
      document.getElementById(prefix + 'step-deck-next').after(step);
      step.classList.add('visible');
      counter(prefix + 'step-pick-scenario');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
    // one-pager & additional scenarios: no-op, matching the earlier next-action menu
  }

  function homeAcceptDDSuggestion(btn) {
    btn.disabled = true; btn.style.opacity = '0.55';
    closeDDPanel();
    const notif = document.getElementById('home-dd-notification');
    if (notif) notif.style.display = 'none';
    switchTab('messages');
    const step = document.getElementById('step-dd-accepted');
    if (step) {
      step.classList.add('visible');
      updateCounter('step-dd-accepted');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 300);
    }
  }

  function homeRespondToDD(btn) {
    btn.disabled = true; btn.style.opacity = '0.55';
    closeDDPanel();
    const notif = document.getElementById('home-dd-notification');
    if (notif) notif.style.display = 'none';
    switchTab('messages');
    const gate = document.getElementById('step-dealdesk-gate');
    if (gate) {
      gate.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; });
      setTimeout(() => gate.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
    }
  }

  function acceptDDSuggestion(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const step = document.getElementById('step-dd-accepted');
    if (step) {
      step.classList.add('visible');
      updateCounter('step-dd-accepted');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function acceptDDProceedToQuote(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    window.viaDealDesk = false;
    // Skip PO check — go directly to billing
    const billing = document.getElementById('step-billing');
    if (billing) {
      billing.classList.add('visible');
      updateCounter('step-billing');
      setTimeout(() => billing.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function submitDDAcceptedAction(btn) {
    const choice = document.querySelector('input[name="dd-accepted-action"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="dd-accepted-action"]').forEach(r => r.disabled = true);
    // email and onepager are future flows — no action for now
  }

  function raiseDDTicket(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // Scroll back up to the DD gate step so they can resubmit
    const gate = document.getElementById('step-dealdesk-gate');
    if (gate) {
      gate.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; });
      setTimeout(() => gate.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function generateFPSummary(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // Placeholder — F&P summary step to be built
    alert('F&P Executive Summary — coming next!');
  }

  function updateTermsSubmit() {
    const anyChecked = ['chk-quote-terms','chk-product-terms','chk-billing-terms']
      .some(id => document.getElementById(id).checked);
    const btn = document.getElementById('btn-build-terms');
    btn.disabled = !anyChecked;
    btn.style.opacity = anyChecked ? '1' : '0.45';
    btn.style.cursor = anyChecked ? 'pointer' : 'not-allowed';
    btn.style.animation = anyChecked ? 'proposalPulse 1.5s ease-in-out infinite' : '';
  }

  function buildTerms(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';

    // Show/hide term sections based on checkboxes
    const showQuote   = document.getElementById('chk-quote-terms').checked;
    const showProduct = document.getElementById('chk-product-terms').checked;
    const showBilling = document.getElementById('chk-billing-terms').checked;
    const show = (id, visible) => { const el = document.getElementById(id); if (el) el.style.display = visible ? '' : 'none'; };
    show('tc-quote', showQuote);
    show('tc-product', showProduct);
    show('tc-product-divider', showProduct);
    show('tc-billing', showBilling);
    show('tc-billing-divider', showBilling);

    // Surface customer notes if entered
    const notes = (document.getElementById('terms-notes').value || '').trim();
    if (notes) {
      document.getElementById('terms-notes-divider').style.display = '';
      document.getElementById('terms-notes-row').style.display = '';
      document.getElementById('terms-notes-display').textContent = notes;
      setText('terms-card-intro', 'Here are the pricing terms for DD-2026-04821, incorporating your notes — review and confirm when ready.');
    }

    const el = document.getElementById('step-terms-card');
    if (el) el.classList.add('visible');
    updateCounter('step-terms-card');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function submitQuoteAction(btn) {
    const choice = document.querySelector('input[name="quote-action"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="quote-action"]').forEach(r => r.disabled = true);
    if (choice.value === 'pdf') generatePDF(btn);
    // onepager is a future flow — no action for now
  }

  function generatePDF(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';
    btn.textContent = '✓ PDF generated';
    const el = document.getElementById('step-pdf');
    if (el) el.classList.add('visible');
    updateCounter('step-pdf');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function publishOrg62(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';
    btn.textContent = '✓ Publishing…';
    // Populate approver in org62 step from rts-approver-short if available
    const approverShort = document.getElementById('rts-approver-short');
    if (approverShort) {
      const el2 = document.getElementById('rts-approver-short2');
      if (el2) el2.textContent = approverShort.textContent;
      const el3 = document.getElementById('org62-approver');
      if (el3) el3.textContent = approverShort.textContent + ' · notified via Slack';
    }
    const el = document.getElementById('step-org62');
    if (el) el.classList.add('visible');
    updateCounter('step-org62');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    // Show flow-end annotation after a short delay so it lands below step-org62
    setTimeout(() => {
      const endEl = document.getElementById('step-flow01-end');
      if (endEl) {
        endEl.classList.add('visible');
        setTimeout(() => endEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
    }, 600);
  }

  function confirmTerms(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';
    const el = document.getElementById('step-lines');
    if (el) el.classList.add('visible');
    updateCounter('step-lines');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function openBillingModal() {
    document.getElementById('billing-modal-overlay').style.display = 'flex';
  }

  function closeBillingModal() {
    document.getElementById('billing-modal-overlay').style.display = 'none';
  }

  function saveBillingModal() {
    closeBillingModal();
    // Read values by label text for robustness
    const getField = (labelText) => {
      const labels = document.querySelectorAll('#billing-modal-overlay label');
      for (const lbl of labels) {
        if (lbl.textContent.trim().toLowerCase() === labelText.toLowerCase()) {
          const field = lbl.closest('.billing-modal-field').querySelector('input, select');
          return field ? field.value : '';
        }
      }
      return '';
    };
    showBillingConfirmed(
      getField('Billing Contact'),
      getField('Billing Email'),
      getField('Billing Address'),
      getField('Invoice Dispatch Method'),
      getField('Order Prebill Days')
    );
    // Disable the Open billing form button in the manual step
    const manualStep = document.getElementById('step-manual-billing');
    if (manualStep) manualStep.querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    revealBillingProceed();
  }

  function toggleShipping(cb) {
    document.getElementById('shipping-fields').style.display = cb.checked ? 'none' : 'grid';
  }

  document.getElementById('billing-modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) closeBillingModal();
  });

  // ---- Share for feedback modal ----

  const SHARE_RECIPIENTS = {
    manager:   { first: 'Alex',   row: 'share-row-manager' },
    specialist:{ first: 'Rachel', row: 'share-row-specialist' },
    renewals:  { first: 'David',  row: 'share-row-renewals' },
    coreae:    { first: 'Maria',  row: 'share-row-coreae' },
  };

  function getExtraRecipientNames() {
    const raw = (document.getElementById('share-extra-recipients') || {}).value || '';
    return raw.split(',').map(s => s.trim()).filter(Boolean);
  }

  function updateShareMessage() {
    const checkboxNames = Object.values(SHARE_RECIPIENTS)
      .filter(r => document.querySelector('#' + r.row + ' input').checked)
      .map(r => r.first);
    const extraNames = getExtraRecipientNames();
    const allNames = [...checkboxNames, ...extraNames];
    const greeting = allNames.length ? 'Hi ' + allNames.join(', ') : 'Hi team';
    const msg = document.getElementById('share-message');
    msg.value = greeting + ' — here are 3 pricing scenarios for Ascension Health Alliance. Happy to jump on a quick call to discuss before I proceed. Which direction do you think works best?';
  }

  function openShareModal() {
    const overlay = document.getElementById('share-modal-overlay');
    overlay.style.display = 'flex';
  }

  function closeShareModal() {
    document.getElementById('share-modal-overlay').style.display = 'none';
  }

  // Close modal on overlay click
  document.getElementById('share-modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) closeShareModal();
  });

  function sendCanvas(btn) {
    const checkboxNames = Object.values(SHARE_RECIPIENTS)
      .filter(r => document.querySelector('#' + r.row + ' input').checked)
      .map(r => r.first);
    const allNames = [...checkboxNames, ...getExtraRecipientNames()];
    closeShareModal();
    document.getElementById('canvas-sent-names').textContent = allNames.length ? allNames.join(', ') : 'team';
    const shareBtn = document.getElementById('btn-share-feedback');
    shareBtn.disabled = true;
    shareBtn.style.opacity = '0.55';
    shareBtn.textContent = '✓ Sent';
    advance(['step-canvas-sent', 'step-manager-feedback'], btn);
    // Show typing dots then auto-reveal billing step
    setTimeout(() => {
      document.getElementById('typing-billing').classList.add('visible');
    }, 800);
    setTimeout(() => {
      document.getElementById('typing-billing').classList.remove('visible');
      proceedFromFeedback();
    }, 2200);
  }

  function proceedFromFeedback() {
    // Populate ready-to-submit fields with Scenario 2 data (same as pickScenario but skip step-userpick)
    const s = SCENARIOS['recommended'];
    updateBillingCard(s);
    setText('lines-title', `Ready to submit · DD-2026-04821 · ${s.label}`);
    setHTML('rts-scenario', `<b>${s.label}</b>`);
    setHTML('lines-total', `<b>${s.total}</b>`);
    setText('lines-disc', s.disc);
    setText('lines-term', s.term);
    setText('rts-products', s.products);
    setText('lines-approver', s.approver);
    setText('rts-threshold', s.threshold);
    setText('rts-approver-short', s.approverShort);
    setHTML('rts-justification', s.justification);

    // Reset billing panel to initial state in case it was used in the direct path
    const billingDetails = document.getElementById('step-billing-details');
    if (billingDetails) billingDetails.classList.remove('visible');
    const billingConfirmed = document.getElementById('billing-confirmed');
    if (billingConfirmed) billingConfirmed.style.display = 'none';
    const detailsActions = document.getElementById('billing-details-actions');
    if (detailsActions) detailsActions.style.display = 'flex';
    const proceedStep = document.getElementById('step-billing-proceed');
    if (proceedStep) { proceedStep.classList.remove('visible'); proceedStep.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; b.style.cursor = ''; }); }
    const manualStep = document.getElementById('step-manual-billing');
    if (manualStep) { manualStep.classList.remove('visible'); manualStep.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; b.style.cursor = ''; }); }
    const initAct = billingInitActions();
    if (initAct) { initAct.style.display = 'flex'; initAct.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; b.style.cursor = ''; }); }

    // Go straight to billing — skip step-userpick (Jordan already stated her choice)
    const el = document.getElementById('step-billing');
    if (el) el.classList.add('visible');
    updateCounter('step-billing');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  // ---- Edit panel logic ----

  const EDIT_PREFIX = { standard: 'es', recommended: 'er', strategic: 'et' };

  function toggleAddSku(scenario) {
    const editTbody = document.querySelector('#edit-rows-' + scenario) || document.querySelector('#edit-' + scenario + ' tbody');
    const existingRow = document.getElementById('add-sku-input-' + scenario);
    if (existingRow) { existingRow.remove(); return; }
    const defaultTerm = scenario === 'strategic' ? '36 mo' : '12 mo';
    const tr = document.createElement('tr');
    tr.id = 'add-sku-input-' + scenario;
    tr.style.background = '#F8F8F8';
    tr.innerHTML = `
      <td class="edit-td"><input type="text" placeholder="Product name" id="sku-name-${scenario}" style="width:100%;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;"/><br/><input type="text" placeholder="SKU code" style="width:100%;font-size:10px;margin-top:3px;font-family:monospace;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;" id="sku-code-${scenario}"/></td>
      <td class="edit-td num"><input type="number" min="1" value="1" style="width:50px;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;text-align:right;" id="sku-qty-${scenario}"/></td>
      <td class="edit-td num"><input type="number" min="0" value="0" placeholder="List $" style="width:70px;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;text-align:right;" id="sku-list-${scenario}"/></td>
      <td class="edit-td num"><input type="number" min="0" max="50" value="0" style="width:46px;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;text-align:right;" id="sku-disc-${scenario}"/>%</td>
      <td class="edit-td num" colspan="2">
        <button class="btn primary" style="font-size:11px;padding:4px 10px;" onclick="confirmAddSku('${scenario}')">Add</button>
        <button class="btn ghost" style="font-size:11px;padding:4px 8px;margin-left:4px;" onclick="toggleAddSku('${scenario}')">Cancel</button>
      </td>`;
    if (editTbody) editTbody.appendChild(tr);
  }

  function confirmAddSku(scenario) {
    const name = document.getElementById('sku-name-' + scenario).value || 'New Product';
    const skuCode = document.getElementById('sku-code-' + scenario)?.value || 'CUSTOM';
    const qty = parseInt(document.getElementById('sku-qty-' + scenario).value) || 1;
    const list = parseFloat(document.getElementById('sku-list-' + scenario).value) || 0;
    const disc = parseFloat(document.getElementById('sku-disc-' + scenario).value) || 0;
    const sales = list * (1 - disc / 100);
    const total = sales * qty;
    const term = scenario === 'strategic' ? '36 mo' : '12 mo';
    const start = '01/01/2027';
    const end = scenario === 'strategic' ? '12/31/2029' : '12/31/2027';
    const tbody = document.getElementById('tbody-' + scenario);
    const fmt = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:0, maximumFractionDigits:0});
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
      <td>${name}<span class="sku">${skuCode}</span></td>
      <td class="num">${qty}</td>
      <td class="num">${term}</td>
      <td>${start}</td><td>${end}</td>
      <td class="num">${fmt(list)}</td>
      <td class="num disc${disc === 0 ? ' zero' : ''}">${disc}%</td>
      <td class="num">${fmt(sales)}</td>
      <td class="num">${fmt(total)}</td>`;
    document.getElementById('add-sku-input-' + scenario).remove();
    tbody.appendChild(newRow);
  }

  let _editModalKey = null;
  let _editPanelParent = null;
  let _editPanelNextSibling = null;

  function toggleEdit(key) {
    _editModalKey = key;
    const panel = document.getElementById('edit-' + key);
    _editPanelParent = panel.parentNode;
    _editPanelNextSibling = panel.nextSibling;
    const scenarioNames = { standard: 'Scenario 1', recommended: 'Scenario 2', strategic: 'Scenario 3' };
    document.getElementById('edit-modal-title').textContent = 'Edit ' + (scenarioNames[key] || key);
    const body = document.getElementById('edit-modal-body');
    panel.classList.add('open');
    body.appendChild(panel);
    document.getElementById('edit-modal-overlay').classList.add('open');
  }

  function closeEditModal() {
    if (!_editModalKey) return;
    const panel = document.getElementById('edit-' + _editModalKey);
    panel.classList.remove('open');
    if (_editPanelParent) {
      _editPanelParent.insertBefore(panel, _editPanelNextSibling || null);
    }
    document.getElementById('edit-modal-overlay').classList.remove('open');
    _editModalKey = null;
    _editPanelParent = null;
    _editPanelNextSibling = null;
  }

  function applyEditModal() {
    closeEditModal();
  }

  function closeEdit(key) {
    if (_editModalKey === key) closeEditModal();
  }

  function fmt(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function approvalLabel(disc) {
    if (disc <= 0)  return { cls: 'auto', label: 'L1 · Auto' };
    if (disc <= 10) return { cls: 'auto', label: 'L1 · Auto' };
    if (disc <= 20) return { cls: 'mgr',  label: 'L2 · Manager' };
    if (disc <= 30) return { cls: 'dd',   label: 'L3 · Deal Desk' };
    return               { cls: 'vp',   label: 'L4 · VP' };
  }

  function recalcEdit(input) {
    const scenario = input.dataset.scenario;
    const pfx = EDIT_PREFIX[scenario];
    const inputs = document.querySelectorAll(`[data-scenario="${scenario}"]`);

    let totalList = 0, totalSales = 0;
    inputs.forEach((inp, i) => {
      const disc = Math.min(Math.max(parseFloat(inp.value) || 0, 0), 50);
      const list = parseFloat(inp.dataset.list);
      const qty  = parseFloat(inp.dataset.qty);
      const term = parseFloat(inp.dataset.term) || 1;
      const sales = list * (1 - disc / 100);
      const total = sales * qty * term;
      const listTotal = list * qty * term;
      document.getElementById(pfx + i + '-sales').textContent = fmt(sales);
      document.getElementById(pfx + i + '-total').textContent = fmt(total);
      totalList  += listTotal;
      totalSales += total;
      // update per-SKU approver cell if present
      const skuAp = approvalLabel(disc);
      const skuApEl = document.getElementById(pfx + i + '-approver');
      if (skuApEl) { skuApEl.className = 'approval-pill ' + skuAp.cls; skuApEl.textContent = skuAp.label; }
    });

    const blended = totalList > 0 ? ((totalList - totalSales) / totalList) * 100 : 0;
    const ap = approvalLabel(blended);
    const grandEl = document.getElementById(pfx + '-grand');
    const apEl    = document.getElementById(pfx + '-approval');
    if (grandEl) grandEl.textContent = fmt(totalSales);
    if (apEl) {
      apEl.className = 'approval-pill ' + ap.cls;
      apEl.textContent = ap.label;
    }
  }

  function applyEdit(key, btn) {
    const pfx = EDIT_PREFIX[key];
    const inputs = document.querySelectorAll(`[data-scenario="${key}"]`);

    let totalList = 0, totalSales = 0;
    inputs.forEach((inp, i) => {
      const disc = Math.min(Math.max(parseFloat(inp.value) || 0, 0), 50);
      const list = parseFloat(inp.dataset.list);
      const qty  = parseFloat(inp.dataset.qty);
      const term = parseFloat(inp.dataset.term) || 1;
      const sales = list * (1 - disc / 100);
      const total = sales * qty * term;
      totalList  += list * qty * term;
      totalSales += total;

      // Update scenario table cells — use _editPanelParent because the panel may be inside the modal
      const cardInner = _editPanelParent || document.getElementById('edit-' + key).closest('.scenario-full');
      if (cardInner) {
        const rows = cardInner.querySelectorAll('.quote-table tbody tr');
        if (rows[i]) {
          const cells = rows[i].querySelectorAll('td');
          // disc col = index 5, sales col = 6, total col = 7
          if (cells[5]) {
            cells[5].textContent = disc === 0 ? '0%' : disc + '%';
            cells[5].className = 'num disc' + (disc === 0 ? ' zero' : '');
          }
          if (cells[6]) cells[6].textContent = fmt(sales);
          if (cells[7]) cells[7].textContent = fmt(total);
        }
      }
    });

    // Close modal first so the panel is back in its original place before DOM lookups
    closeEdit(key);

    // Update grand total in the main table tfoot
    const card = document.getElementById('edit-' + key).closest('.scenario-full');
    const tfoot = card.querySelector('.quote-table tfoot td.num');
    if (tfoot) tfoot.textContent = fmt(totalSales);

    // Update header total
    const bigEl = card.querySelector('.totals .big');
    if (bigEl) bigEl.textContent = fmt(totalSales);

    const blended = totalList > 0 ? ((totalList - totalSales) / totalList) * 100 : 0;
    const ap = approvalLabel(blended);

    // Update footer pills
    const apPill = document.getElementById('pill-approval-' + key);
    if (apPill) { apPill.className = 'approval-pill ' + ap.cls; apPill.textContent = ap.label; }

    // Update commission pill (10% of ACV = totalSales for 12mo, or annual for 36mo)
    const isStrategic = key === 'strategic';
    const acvForComm = isStrategic ? totalSales / 3 : totalSales;
    const comm = acvForComm * 0.10;
    const commPill = document.getElementById('pill-comm-' + key);
    if (commPill) {
      commPill.textContent = 'Commission ~' + fmt(comm) + (isStrategic ? '/yr' : '');
      commPill.className = 'metric-pill' + (comm > 0 ? ' positive' : '');
    }

    // Show Edited badge
    const badge = document.getElementById('edited-' + key);
    if (badge) badge.style.display = 'inline-flex';

    // Update header sub line blended discount
    const sub = card.querySelector('.sub');
    if (sub) {
      const subText = sub.textContent.replace(/·\s*[\d.]+%\s*blended|·\s*No discount/i, '').trim();
      sub.textContent = subText + (blended > 0 ? ' · ' + blended.toFixed(1).replace('.0','') + '% blended' : ' · No discount');
    }

    // Scroll to the card
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    // Advance to step-next-action once the user has applied edits
    setTimeout(() => {
      const next = document.getElementById('step-next-action');
      if (next && !next.classList.contains('visible')) {
        next.classList.add('visible');
        updateCounter('step-next-action');
        setTimeout(() => next.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
    }, 600);
  }

  // ── Add-product secondary modal ──────────────────────────
  let _addProductScenario = null;

  function openAddProductModal(scenario) {
    _addProductScenario = scenario;
    document.getElementById('ap-name').value = 'Agentforce for Service';
    document.getElementById('ap-sku').value = 'AFS-ENT-USR';
    document.getElementById('ap-start').value = 'Jan 1, 2027';
    document.getElementById('ap-end').value = 'Dec 31, 2027';
    document.getElementById('ap-qty').value = '300';
    document.getElementById('ap-list').value = '25';
    document.getElementById('ap-disc').value = '0';
    recalcAddProduct();
    document.getElementById('add-product-overlay').classList.add('open');
  }

  function closeAddProductModal() {
    document.getElementById('add-product-overlay').classList.remove('open');
    _addProductScenario = null;
  }

  function recalcAddProduct() {
    const list = parseFloat(document.getElementById('ap-list').value) || 0;
    const qty  = parseInt(document.getElementById('ap-qty').value)   || 1;
    const disc = Math.min(Math.max(parseFloat(document.getElementById('ap-disc').value) || 0, 0), 50);
    const selling = list * (1 - disc / 100);
    const total   = selling * qty;
    const fmtN = n => '$' + Math.round(n).toLocaleString('en-US');
    document.getElementById('ap-selling').textContent = fmtN(selling);
    document.getElementById('ap-total').textContent   = fmtN(total);
    const ap   = approvalLabel(disc);
    const pill = document.getElementById('ap-approver');
    pill.className   = 'approval-pill ' + ap.cls;
    pill.textContent = ap.label;
  }

  function submitAddProduct() {
    const scenario = _addProductScenario;
    if (!scenario) return;
    const name  = document.getElementById('ap-name').value.trim()  || 'New Product';
    const sku   = document.getElementById('ap-sku').value.trim()   || 'CUSTOM';
    const start = document.getElementById('ap-start').value.trim() || 'Jan 1, 2027';
    const end   = document.getElementById('ap-end').value.trim()   || 'Dec 31, 2027';
    const qty   = parseInt(document.getElementById('ap-qty').value)   || 1;
    const list  = parseFloat(document.getElementById('ap-list').value) || 0;
    const disc  = Math.min(Math.max(parseFloat(document.getElementById('ap-disc').value) || 0, 0), 50);
    const selling = list * (1 - disc / 100);
    const total   = selling * qty;
    const fmtN  = n => '$' + Math.round(n).toLocaleString('en-US');
    const ap    = approvalLabel(disc);
    const pfx   = EDIT_PREFIX[scenario];
    // Use current input count as the next index so IDs are unique
    const idx   = document.querySelectorAll(`[data-scenario="${scenario}"]`).length;

    // Add row to edit panel table
    const editTbody = document.querySelector('#edit-' + scenario + ' tbody');
    if (!editTbody) return;
    const tr = document.createElement('tr');
    tr.style.background = '#F0F7FE';
    tr.innerHTML = `
      <td class="edit-td">${name}<br><span style="font-size:10px;color:var(--slack-text-muted);font-family:monospace">${sku}</span></td>
      <td class="edit-td num">${start}</td>
      <td class="edit-td num">${end}</td>
      <td class="edit-td num">${qty}</td>
      <td class="edit-td num">${fmtN(list)}</td>
      <td class="edit-td num" id="${pfx}${idx}-sales">${fmtN(selling)}</td>
      <td class="edit-td num">
        <input class="disc-input" type="number" min="0" max="50" step="0.5" value="${disc}"
               data-list="${list}" data-qty="${qty}" data-scenario="${scenario}" data-idx="${idx}"
               oninput="recalcEdit(this)">%
      </td>
      <td class="edit-td num" id="${pfx}${idx}-total">${fmtN(total)}</td>
      <td class="edit-td num"><span id="${pfx}${idx}-approver" class="approval-pill ${ap.cls}">${ap.label}</span></td>`;
    editTbody.appendChild(tr);

    // Add corresponding row to the quote table so Apply changes can update it
    const quoteTbody = document.getElementById('tbody-' + scenario);
    if (quoteTbody) {
      const qtr = document.createElement('tr');
      qtr.dataset.added = 'true';
      qtr.innerHTML = `
        <td>${name}<span class="sku">${sku}</span></td>
        <td class="num">${qty}</td>
        <td class="num">12 mo</td>
        <td>${start}</td><td>${end}</td>
        <td class="num">${fmtN(list)}</td>
        <td class="num disc${disc === 0 ? ' zero' : ''}">${disc}%</td>
        <td class="num">${fmtN(selling)}</td>
        <td class="num">${fmtN(total)}</td>`;
      quoteTbody.appendChild(qtr);
    }

    closeAddProductModal();
    // Trigger grand total recalc in edit panel
    const anyInput = document.querySelector(`[data-scenario="${scenario}"]`);
    if (anyInput) recalcEdit(anyInput);
  }

  // ── Flow 03 · New Business functions ────────────────────
  function nbUpdateCounter(activeId) {
    const idx = NB_STEP_LABELS.findIndex(s => s.id === activeId);
    if (idx < 0) return;
    document.getElementById('stepCounter').textContent = idx + 1;
    document.getElementById('stepLabel').textContent = NB_STEP_LABELS[idx].label;
  }

  function nbOpenDDPanel(evt) {
    if (evt) evt.preventDefault();
    document.getElementById('nb-dd-panel-overlay').style.display = 'block';
    document.getElementById('nb-dd-panel').style.transform = 'translateX(0)';
  }

  function nbCloseDDPanel() {
    document.getElementById('nb-dd-panel-overlay').style.display = 'none';
    document.getElementById('nb-dd-panel').style.transform = 'translateX(100%)';
  }

  function nbOpenOppPanel(evt) {
    if (evt) evt.preventDefault();
    const overlay = document.getElementById('nb-opp-panel-overlay');
    const panel = document.getElementById('nb-opp-panel');
    if (overlay) overlay.classList.add('open');
    if (panel) panel.classList.add('open');
  }

  function nbCloseOppPanel() {
    const overlay = document.getElementById('nb-opp-panel-overlay');
    const panel = document.getElementById('nb-opp-panel');
    if (overlay) overlay.classList.remove('open');
    if (panel) panel.classList.remove('open');
  }

  function nbStartFlowFromPanel(btn) {
    nbCloseOppPanel();
    const hint = document.getElementById('nb-hint-start');
    if (hint) hint.style.display = 'none';
    document.getElementById('nb-row-riverside').classList.add('highlight');
    document.querySelectorAll('#nb-step-home button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    switchTab('messages');
    ['nb-step-slashcmd', 'nb-step-oppsummary'].forEach(id => {
      document.getElementById(id).classList.add('visible');
    });
    nbUpdateCounter('nb-step-oppsummary');
    setTimeout(() => {
      document.getElementById('nb-step-oppsummary').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  // ---- Grid Prepare Proposal button ----
  function nbStartFlow(btnEl) {
    const hint = document.getElementById('nb-hint-start');
    if (hint) hint.style.display = 'none';
    document.getElementById('nb-row-riverside').classList.add('highlight');
    document.querySelectorAll('#nb-step-home button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    switchTab('messages');
    ['nb-step-slashcmd', 'nb-step-oppsummary'].forEach(id => {
      document.getElementById(id).classList.add('visible');
    });
    nbUpdateCounter('nb-step-oppsummary');
    setTimeout(() => {
      document.getElementById('nb-step-oppsummary').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }


  function nbSetText(id, txt) { const el = document.getElementById(id); if (el) el.textContent = txt; }
  function nbSetHTML(id, html) { const el = document.getElementById(id); if (el) el.innerHTML = html; }

  function nbUpdateBillingCard(s) {
    const shortLabel = s.label.replace(' (Recommended)', '');
    nbSetText('nb-billing-scenario-label', shortLabel);
    nbSetText('nb-billing-card-title', shortLabel);
    nbSetHTML('nb-billing-total', `<b>${s.billingTotal}</b>`);
    nbSetText('nb-billing-disc', s.billingDisc);
    nbSetText('nb-billing-term', s.billingTerm);
    nbSetText('nb-billing-approver', s.billingApprover);
  }

  function nbPickScenario(key, btnEl) {
    const s = SCENARIOS[key];
    if (!s) return;
    nbUpdateBillingCard(s);
    // Lock all Edit/Select buttons inside card footers
    document.querySelectorAll('.scenario-full .card-actions .btn').forEach(b => {
      b.disabled = true;
      b.style.opacity = '0.55';
      b.style.cursor = 'not-allowed';
    });
    // Mark the picked card visually — button is inside .card-actions → .scenario-full-footer → .scenario-full
    document.querySelectorAll('.scenario-full').forEach(c => c.classList.remove('picked'));
    if (btnEl) {
      const card = btnEl.closest('.scenario-full');
      if (card) card.classList.add('picked');
    }

    // Update Jordan's pick message.
    const msg = document.getElementById('nb-pick-msg');
    if (msg) msg.textContent = `Go with the ${s.label}.`;

    // Update the lines intro line.

    // Update ready-to-submit fields.
    nbSetText('nb-lines-title', `Ready to submit · DD-2026-04821 · ${s.label}`);
    nbSetHTML('nb-rts-scenario', `<b>${s.label}</b>`);
    nbSetHTML('nb-lines-total', `<b>${s.total}</b>`);
    nbSetText('nb-lines-disc', s.disc);
    nbSetText('nb-lines-term', s.term);
    nbSetText('nb-rts-products', s.products);
    nbSetText('nb-lines-approver', s.approver);
    nbSetText('nb-rts-threshold', s.threshold);
    nbSetText('nb-rts-approver-short', s.approverShort);
    nbSetHTML('nb-rts-justification', s.justification);

    // Reveal the pick step first, then branch on whether DD gate is needed.
    const userpick = document.getElementById('nb-step-userpick');
    if (userpick) userpick.classList.add('visible');

    if (key === 'strategic') {
      // Scenario 3 — Deal Desk gate before billing
      const ddGate = document.getElementById('nb-step-dealdesk-gate');
      if (ddGate) ddGate.classList.add('visible');
      nbUpdateCounter('nb-step-dealdesk-gate');
      setTimeout(() => {
        ddGate.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    } else {
      // Scenarios 1 & 2 — PO check then billing
      showPOCheck();
    }
  }

  function nbHandleNextAction(btn) {
    const choice = document.querySelector('input[name="nb-next-action"]:checked');
    if (!choice) return;
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    document.querySelectorAll('input[name="nb-next-action"]').forEach(r => r.disabled = true);
    if (choice.value === 'approval') {
      const step = document.getElementById('nb-step-pick-scenario');
      step.classList.add('visible');
      nbUpdateCounter('nb-step-pick-scenario');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    } else if (choice.value === 'deck') {
      const step = document.getElementById('nb-step-deck-gen');
      step.classList.add('visible');
      nbUpdateCounter('nb-step-deck-gen');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
    // options 1 & 4 intentionally no-op for now
  }

  function nbSubmitScenarioChoice(btn) {
    const choice = document.querySelector('input[name="pick-scenario-choice"]:checked');
    if (!choice) return;
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    document.querySelectorAll('input[name="pick-scenario-choice"]').forEach(r => r.disabled = true);
    const key = choice.value;
    // highlight the chosen card
    document.querySelectorAll('.scenario-full').forEach(c => c.classList.remove('picked'));
    const cardMap = { standard: 0, recommended: 1, strategic: 2 };
    const cards = document.querySelectorAll('.scenario-full');
    if (cards[cardMap[key]]) cards[cardMap[key]].classList.add('picked');
    // update pick message
    const s = SCENARIOS[key];
    const msg = document.getElementById('nb-pick-msg');
    if (msg && s) msg.textContent = `Go with the ${s.label}.`;
    if (s) {
      nbUpdateBillingCard(s);
      nbSetText('nb-lines-title', `Ready to submit · DD-2026-04821 · ${s.label}`);
      nbSetHTML('nb-rts-scenario', `<b>${s.label}</b>`);
      nbSetHTML('nb-lines-total', `<b>${s.total}</b>`);
      nbSetText('nb-lines-disc', s.disc);
      nbSetText('nb-lines-term', s.term);
      nbSetText('nb-rts-products', s.products);
      nbSetText('nb-lines-approver', s.approver);
      nbSetText('nb-rts-threshold', s.threshold);
      nbSetText('nb-rts-approver-short', s.approverShort);
      nbSetHTML('nb-rts-justification', s.justification);
    }
    setTimeout(() => {
      const ddGate = document.getElementById('nb-step-dealdesk-gate');
      if (ddGate) { ddGate.classList.add('visible'); nbUpdateCounter('nb-step-dealdesk-gate'); }
      setTimeout(() => ddGate && ddGate.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }, 300);
  }

  function nbSubmitDealDesk(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const typing = document.getElementById('nb-step-dealdesk-typing');
    if (typing) typing.classList.add('visible');
    setTimeout(() => {
      document.getElementById('nb-dd-typing-dots').classList.remove('visible');
      if (typing) typing.classList.remove('visible');
      const approved = document.getElementById('nb-step-dealdesk-approved');
      if (approved) {
        approved.classList.add('visible');
        nbUpdateCounter('nb-step-dealdesk-approved');
        setTimeout(() => approved.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
        setTimeout(() => {
          const endEl = document.getElementById('nb-flow02-end');
          if (endEl) {
            endEl.classList.add('visible');
            setTimeout(() => endEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
          }
        }, 800);
      }
    }, 2000);
  }

  function nbBackToScenarios(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // Re-enable scenario select/edit buttons
    document.querySelectorAll('.scenario-full .card-actions .btn').forEach(b => {
      b.disabled = false;
      b.style.opacity = '';
      b.style.cursor = '';
    });
    document.querySelectorAll('.scenario-full').forEach(c => c.classList.remove('picked'));
    setTimeout(() => {
      document.getElementById('nb-step-scenarios').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function nbToggleDDEdit(btn) {
    const view = document.getElementById('nb-dd-justification-view');
    const edit = document.getElementById('nb-dd-justification-edit');
    const isEditing = edit.style.display !== 'none';
    if (isEditing) {
      view.textContent = edit.value;
      view.style.display = '';
      edit.style.display = 'none';
      btn.textContent = 'Edit details';
    } else {
      edit.value = view.textContent;
      view.style.display = 'none';
      edit.style.display = '';
      edit.focus();
      btn.textContent = 'Save details';
    }
  }

  function nbProceedToBillingFromDD(btn) {
    document.querySelectorAll('#step-dealdesk-approved .bk-actions button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55';
    });
    const billing = document.getElementById('nb-step-billing');
    if (billing) {
      billing.classList.add('visible');
      nbUpdateCounter('nb-step-billing');
      setTimeout(() => billing.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function nbToggleContext(e) {
    e.preventDefault();
    const box = document.getElementById('nb-inline-context');
    const btn = document.getElementById('nb-add-context-btn');
    const open = box.style.display === 'none';
    box.style.display = open ? 'block' : 'none';
    btn.textContent = open ? '− Hide context' : '+ Add context';
    if (open) {
      setTimeout(() => {
        document.getElementById('nb-ctx-input').focus();
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 40);
    }
  }

  function nbShowConsiderations(btn) {
    btn.disabled = true;
    btn.style.opacity = '0.55';
    const step = document.getElementById('nb-step-considerations');
    if (step) {
      step.classList.add('visible');
      nbUpdateCounter('nb-step-considerations');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function nb_proceedToScenarios() {
    const scenEl = document.getElementById('nb-step-scenarios');
    if (scenEl) scenEl.classList.add('visible');
    nbUpdateCounter('nb-step-scenarios');
    setTimeout(() => {
      if (scenEl) scenEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    // Show "What do you want to do next?" after scenarios have rendered
    setTimeout(() => {
      const next = document.getElementById('nb-step-next-action');
      if (next) {
        next.classList.add('visible');
        nbUpdateCounter('nb-step-next-action');
        setTimeout(() => next.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
    }, 1200);
  }

  function nbSubmitConsiderations(btn) {
    const input = document.getElementById('nb-considerations-input');
    btn.disabled = true;
    btn.style.opacity = '0.55';
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    if (input) { input.disabled = true; }
    setTimeout(nb_proceedToScenarios, 400);
  }

  function nbSkipConsiderations(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const input = document.getElementById('nb-considerations-input');
    if (input) { input.disabled = true; }
    setTimeout(nb_proceedToScenarios, 200);
  }

  function nbSubmitChallengeContext(btn) {
    const input = document.getElementById('nb-challenges-context-input');
    const hasContext = input && input.value.trim().length > 0;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    if (input) { input.disabled = true; }
    if (hasContext) {
      const confirmLine = document.createElement('div');
      confirmLine.style.cssText = 'font-size:12px;color:var(--slack-green);font-weight:700;margin-top:6px;';
      confirmLine.textContent = '✓ Context added — Signals will factor this into your scenarios.';
      btn.after(confirmLine);
      setTimeout(nb_proceedToScenarios, 600);
    } else {
      setTimeout(nb_proceedToScenarios, 300);
    }
  }

  function nbSkipChallengeContext(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    setTimeout(nb_proceedToScenarios, 200);
  }

  function nbShowAddContext(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const addCtxStep = document.getElementById('nb-step-add-context');
    if (addCtxStep) {
      addCtxStep.classList.add('visible');
      setTimeout(() => addCtxStep.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 80);
    }
  }

  function nbToggleFullPOV(evt) {
    evt.preventDefault();
    const panel = document.getElementById('nb-full-pov-panel');
    const link = document.getElementById('nb-pov-toggle-link');
    const isOpen = panel.style.display !== 'none';
    panel.style.display = isOpen ? 'none' : 'block';
    link.textContent = isOpen ? '📄 View full POV ↓' : '📄 Hide POV ↑';
  }

  function nbTogglePOVEdit(btn) {
    const panel = document.getElementById('nb-pov-edit-panel');
    const isOpen = panel.style.display !== 'none';
    panel.style.display = isOpen ? 'none' : 'block';
    btn.textContent = isOpen ? 'Edit POV' : 'Cancel';
    if (!isOpen) setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }

  function nbSavePOVEdit(btn) {
    const challenge = document.getElementById('nb-pov-edit-challenge').value;
    const solving   = document.getElementById('nb-pov-edit-solving').value;
    const angle     = document.getElementById('nb-pov-edit-angle').value;
    // Write edited values back into the visible POV sections
    const sections = document.querySelectorAll('#step-deal-summary .pov-section p');
    if (sections[0]) sections[0].textContent = challenge;
    if (sections[1]) sections[1].textContent = solving;
    if (sections[2]) sections[2].textContent = angle;
    // Close panel and update button
    document.getElementById('nb-pov-edit-panel').style.display = 'none';
    const editBtn = document.getElementById('nb-btn-edit-pov');
    if (editBtn) editBtn.textContent = 'Edit POV';
  }

  function nbSubmitDealSummaryAction(btn) {
    const choice = document.querySelector('input[name="deal-summary-action"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="deal-summary-action"]').forEach(r => r.disabled = true);
    // All three are future flows — no action for now
  }

  function nbToggleEmail(e) {
    e.preventDefault();
    const preview = document.getElementById('nb-email-preview');
    const toggle = document.getElementById('nb-email-toggle');
    const open = preview.style.display === 'none';
    preview.style.display = open ? 'block' : 'none';
    toggle.textContent = open ? 'Hide email ↑' : 'Read email ↓';
    if (open) {
      setTimeout(() => preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
    }
  }

  // Kick off with initial counter state.
  nbUpdateCounter('nb-step-home');

  // ---- Billing info ----

  function nbBillingInitActions() {
    return document.querySelector('#step-billing .body > .bk-actions');
  }

  function nbUseBillingFromEmail(btn) {
    document.getElementById('nb-billing-from-email').style.display = 'block';
    const manualStep = document.getElementById('nb-step-manual-billing');
    if (manualStep) manualStep.classList.remove('visible');
    setTimeout(() => document.getElementById('nb-billing-from-email').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }

  function nbShowManualBilling(btn) {
    document.getElementById('nb-billing-from-email').style.display = 'none';
    const el = document.getElementById('nb-step-manual-billing');
    if (el) el.classList.add('visible');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 40);
  }

  function nbShowBillingConfirmed(contact, email, address, invoice, prebill) {
    // Hide the choice buttons and all panels
    nbBillingInitActions().style.display = 'none';
    document.getElementById('nb-billing-from-email').style.display = 'none';
    document.getElementById('nb-billing-manual').style.display = 'none';
    // Populate and show the confirmed summary
    const setText2 = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setText2('nb-bc-contact', contact);
    setText2('nb-bc-email', email);
    setText2('nb-bc-address', address);
    setText2('nb-bc-invoice', invoice);
    setText2('nb-bc-prebill', prebill);
    document.getElementById('nb-billing-confirmed').style.display = 'block';
  }

  function nbRevealBillingProceed() {
    if (window.viaDealDesk) {
      // DD path: show typing indicator then DD counter-proposal
      const typing = document.getElementById('nb-step-dealdesk-typing');
      if (typing) typing.classList.add('visible');
      setTimeout(() => {
        if (typing) typing.classList.remove('visible');
        const ddResp = document.getElementById('nb-step-dd-response');
        if (ddResp) {
          ddResp.classList.add('visible');
          nbUpdateCounter('nb-step-dd-response');
          setTimeout(() => ddResp.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
        }
        // Show notification on Home tab
        const homeNotif = document.getElementById('nb-home-dd-notification');
        if (homeNotif) homeNotif.style.display = 'block';
      }, 1800);
    } else {
      const el = document.getElementById('nb-step-billing-proceed');
      if (el) el.classList.add('visible');
      nbUpdateCounter('nb-step-billing-proceed');
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function nbConfirmBilling(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    nbShowBillingConfirmed(
      'Elena Vargas (CFO)',
      'elena.vargas@riversidedental.com',
      '4820 Riverside Pkwy, Suite 300, Riverside, CA 92506',
      'Email', '30'
    );
    nbRevealBillingProceed();
  }

  function nbProceedToTerms(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    const el = document.getElementById('nb-step-terms');
    if (el) el.classList.add('visible');
    nbUpdateCounter('nb-step-terms');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function nbDeclineTerms(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    const el = document.getElementById('nb-step-lines');
    if (el) el.classList.add('visible');
    nbUpdateCounter('nb-step-lines');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function nbSubmitDDWaitChoice(btn) {
    const choice = document.querySelector('input[name="dd-wait-choice"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="dd-wait-choice"]').forEach(r => r.disabled = true);
    if (choice.value === 'notify') {
      window.viaDealDesk = true;
      // Step 1 — QA confirms it's watching
      const confirm = document.getElementById('nb-step-dd-notify-confirm');
      if (confirm) {
        confirm.classList.add('visible');
        nbUpdateCounter('nb-step-dd-notify-confirm');
        setTimeout(() => confirm.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
      // Step 2 — offer urgency nudge
      setTimeout(() => {
        const nudge = document.getElementById('nb-step-dd-nudge-prompt');
        if (nudge) {
          nudge.classList.add('visible');
          nbUpdateCounter('nb-step-dd-nudge-prompt');
          setTimeout(() => nudge.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
        }
      }, 1800);
    }
    // share and deck are future flows — no action for now
  }

  function nb_showDDResponse() {
    const ddResp = document.getElementById('nb-step-dd-response');
    if (ddResp) {
      ddResp.classList.add('visible');
      nbUpdateCounter('nb-step-dd-response');
      setTimeout(() => ddResp.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
    const homeNotif = document.getElementById('nb-home-dd-notification');
    if (homeNotif) homeNotif.style.display = 'block';
  }

  function nbSendDDNudge(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const input = document.getElementById('nb-nudge-draft-input');
    if (input) { input.disabled = true; }
    // Copy edited text into the sent confirmation card
    const msgBody = document.getElementById('nb-nudge-sent-body');
    if (msgBody && input) { msgBody.textContent = input.value; }
    const sent = document.getElementById('nb-step-dd-nudge-sent');
    if (sent) {
      sent.classList.add('visible');
      nbUpdateCounter('nb-step-dd-nudge-sent');
      setTimeout(() => sent.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
    setTimeout(nb_showDDResponse, 4000);
  }

  function nbSkipDDNudge(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const input = document.getElementById('nb-nudge-draft-input');
    if (input) { input.disabled = true; }
    setTimeout(nb_showDDResponse, 3500);
  }

  function nbShowDDWaitOptions(btn) {
    // Disable both action buttons so only one path can be taken
    document.querySelectorAll('#step-dealdesk-approved .bk-actions button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55';
    });
    const step = document.getElementById('nb-step-dd-wait-options');
    if (step) {
      step.classList.add('visible');
      nbUpdateCounter('nb-step-dd-wait-options');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function nbToggleDeckSection(id, header) {
    const body = document.getElementById(id);
    const chevron = header.querySelector('.deck-chevron');
    const isOpen = body.style.display !== 'none';
    body.style.display = isOpen ? 'none' : '';
    if (chevron) chevron.textContent = isOpen ? '▶' : '▼';
  }

  function nbGenerateDeck(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // disable textareas
    document.querySelectorAll('#step-deck-gen .deck-textarea').forEach(t => t.disabled = true);
    btn.textContent = '⏳ Generating…';
    setTimeout(() => {
      const done = document.getElementById('nb-step-deck-done');
      if (done) {
        done.classList.add('visible');
        nbUpdateCounter('nb-step-deck-done');
        setTimeout(() => done.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }
      setTimeout(() => {
        const next = document.getElementById('nb-step-deck-next');
        if (!next) return;
        next.classList.add('visible');
        nbUpdateCounter('nb-step-deck-next');
        setTimeout(() => next.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
      }, 900);
    }, 1400);
  }

  function nbHomeAcceptDDSuggestion(btn) {
    btn.disabled = true; btn.style.opacity = '0.55';
    nbCloseDDPanel();
    const notif = document.getElementById('nb-home-dd-notification');
    if (notif) notif.style.display = 'none';
    switchTab('messages');
    const step = document.getElementById('nb-step-dd-accepted');
    if (step) {
      step.classList.add('visible');
      nbUpdateCounter('nb-step-dd-accepted');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 300);
    }
  }

  function nbHomeRespondToDD(btn) {
    btn.disabled = true; btn.style.opacity = '0.55';
    nbCloseDDPanel();
    const notif = document.getElementById('nb-home-dd-notification');
    if (notif) notif.style.display = 'none';
    switchTab('messages');
    const gate = document.getElementById('nb-step-dealdesk-gate');
    if (gate) {
      gate.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; });
      setTimeout(() => gate.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
    }
  }

  function nbAcceptDDSuggestion(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const step = document.getElementById('nb-step-dd-accepted');
    if (step) {
      step.classList.add('visible');
      nbUpdateCounter('nb-step-dd-accepted');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function nbAcceptDDProceedToQuote(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    window.viaDealDesk = false;
    showPOCheck();
  }

  function nbSubmitDDAcceptedAction(btn) {
    const choice = document.querySelector('input[name="dd-accepted-action"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="dd-accepted-action"]').forEach(r => r.disabled = true);
    // email and onepager are future flows — no action for now
  }

  function nbRaiseDDTicket(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // Scroll back up to the DD gate step so they can resubmit
    const gate = document.getElementById('nb-step-dealdesk-gate');
    if (gate) {
      gate.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; });
      setTimeout(() => gate.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }

  function nbGenerateFPSummary(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    // Placeholder — F&P summary step to be built
    alert('F&P Executive Summary — coming next!');
  }

  function nbUpdateTermsSubmit() {
    const anyChecked = ['nb-chk-quote-terms','nb-chk-product-terms','nb-chk-billing-terms']
      .some(id => document.getElementById(id).checked);
    const btn = document.getElementById('nb-btn-build-terms');
    btn.disabled = !anyChecked;
    btn.style.opacity = anyChecked ? '1' : '0.45';
    btn.style.cursor = anyChecked ? 'pointer' : 'not-allowed';
  }

  function nbBuildTerms(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';

    // Show/hide term sections based on checkboxes
    const showQuote   = document.getElementById('nb-chk-quote-terms').checked;
    const showProduct = document.getElementById('nb-chk-product-terms').checked;
    const showBilling = document.getElementById('nb-chk-billing-terms').checked;
    const show = (id, visible) => { const el = document.getElementById(id); if (el) el.style.display = visible ? '' : 'none'; };
    show('nb-tc-quote', showQuote);
    show('nb-tc-product', showProduct);
    show('nb-tc-product-divider', showProduct);
    show('nb-tc-billing', showBilling);
    show('nb-tc-billing-divider', showBilling);

    // Surface customer notes if entered
    const notes = (document.getElementById('nb-terms-notes').value || '').trim();
    if (notes) {
      document.getElementById('nb-terms-notes-divider').style.display = '';
      document.getElementById('nb-terms-notes-row').style.display = '';
      document.getElementById('nb-terms-notes-display').textContent = notes;
      nbSetText('nb-terms-card-intro', 'Here are the pricing terms for DD-2026-04821, incorporating your notes — review and confirm when ready.');
    }

    const el = document.getElementById('nb-step-terms-card');
    if (el) el.classList.add('visible');
    nbUpdateCounter('nb-step-terms-card');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function nbSubmitQuoteAction(btn) {
    const choice = document.querySelector('input[name="quote-action"]:checked');
    if (!choice) return;
    btn.disabled = true;
    btn.style.opacity = '0.55';
    document.querySelectorAll('input[name="quote-action"]').forEach(r => r.disabled = true);
    if (choice.value === 'pdf') nbGeneratePDF(btn);
    // onepager is a future flow — no action for now
  }

  function nbGeneratePDF(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';
    btn.textContent = '✓ PDF generated';
    const el = document.getElementById('nb-step-pdf');
    if (el) el.classList.add('visible');
    nbUpdateCounter('nb-step-pdf');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function nbPublishOrg62(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';
    btn.textContent = '✓ Publishing…';
    // Populate approver in org62 step from rts-approver-short if available
    const approverShort = document.getElementById('nb-rts-approver-short');
    if (approverShort) {
      const el2 = document.getElementById('nb-rts-approver-short2');
      if (el2) el2.textContent = approverShort.textContent;
      const el3 = document.getElementById('nb-org62-approver');
      if (el3) el3.textContent = approverShort.textContent + ' · notified via Slack';
    }
    const el = document.getElementById('nb-step-org62');
    if (el) el.classList.add('visible');
    nbUpdateCounter('nb-step-org62');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function nbConfirmTerms(btn) {
    btn.disabled = true; btn.style.opacity = '0.55'; btn.style.cursor = 'not-allowed';
    const el = document.getElementById('nb-step-lines');
    if (el) el.classList.add('visible');
    nbUpdateCounter('nb-step-lines');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  function nbOpenBillingModal() {
    document.getElementById('nb-billing-modal-overlay').style.display = 'flex';
  }

  function nbCloseBillingModal() {
    document.getElementById('nb-billing-modal-overlay').style.display = 'none';
  }

  function nbSaveBillingModal() {
    nbCloseBillingModal();
    // Read values by label text for robustness
    const getField = (labelText) => {
      const labels = document.querySelectorAll('#billing-modal-overlay label');
      for (const lbl of labels) {
        if (lbl.textContent.trim().toLowerCase() === labelText.toLowerCase()) {
          const field = lbl.closest('.billing-modal-field').querySelector('input, select');
          return field ? field.value : '';
        }
      }
      return '';
    };
    nbShowBillingConfirmed(
      getField('Billing Contact'),
      getField('Billing Email'),
      getField('Billing Address'),
      getField('Invoice Dispatch Method'),
      getField('Order Prebill Days')
    );
    // Disable the Open billing form button in the manual step
    const manualStep = document.getElementById('nb-step-manual-billing');
    if (manualStep) manualStep.querySelectorAll('button').forEach(b => {
      b.disabled = true; b.style.opacity = '0.55'; b.style.cursor = 'not-allowed';
    });
    nbRevealBillingProceed();
  }

  function nbToggleShipping(cb) {
    document.getElementById('nb-shipping-fields').style.display = cb.checked ? 'none' : 'grid';
  }

  (function() { var el = document.getElementById('nb-billing-modal-overlay'); if (el) el.addEventListener('click', function(e) { if (e.target === this) nbCloseBillingModal(); }); })();

  // ---- Share for feedback modal ----

  const NB_SHARE_RECIPIENTS = {
    manager:   { first: 'Alex',   row: 'nb-share-row-manager' },
    specialist:{ first: 'Rachel', row: 'nb-share-row-specialist' },
    renewals:  { first: 'David',  row: 'nb-share-row-renewals' },
    coreae:    { first: 'Maria',  row: 'nb-share-row-coreae' },
  };

  function nbGetExtraRecipientNames() {
    const raw = (document.getElementById('nb-share-extra-recipients') || {}).value || '';
    return raw.split(',').map(s => s.trim()).filter(Boolean);
  }

  function nbUpdateShareMessage() {
    const checkboxNames = Object.values(NB_SHARE_RECIPIENTS)
      .filter(r => document.querySelector('#' + r.row + ' input').checked)
      .map(r => r.first);
    const extraNames = nbGetExtraRecipientNames();
    const allNames = [...checkboxNames, ...extraNames];
    const greeting = allNames.length ? 'Hi ' + allNames.join(', ') : 'Hi team';
    const msg = document.getElementById('nb-share-message');
    msg.value = greeting + ' — here are 3 pricing scenarios for Ascension Health Alliance. Happy to jump on a quick call to discuss before I proceed. Which direction do you think works best?';
  }

  function nbOpenShareModal() {
    const overlay = document.getElementById('nb-share-modal-overlay');
    overlay.style.display = 'flex';
  }

  function nbCloseShareModal() {
    document.getElementById('nb-share-modal-overlay').style.display = 'none';
  }

  // Close modal on overlay click
  (function() { var el = document.getElementById('nb-share-modal-overlay'); if (el) el.addEventListener('click', function(e) { if (e.target === this) nbCloseShareModal(); }); })();

  function nbSendCanvas(btn) {
    const checkboxNames = Object.values(NB_SHARE_RECIPIENTS)
      .filter(r => document.querySelector('#' + r.row + ' input').checked)
      .map(r => r.first);
    const allNames = [...checkboxNames, ...nbGetExtraRecipientNames()];
    nbCloseShareModal();
    document.getElementById('canvas-sent-names').textContent = allNames.length ? allNames.join(', ') : 'team';
    const shareBtn = document.getElementById('btn-share-feedback');
    shareBtn.disabled = true;
    shareBtn.style.opacity = '0.55';
    shareBtn.textContent = '✓ Sent';
    advance(['nb-step-canvas-sent', 'nb-step-manager-feedback'], btn);
    // Show typing dots then auto-reveal billing step
    setTimeout(() => {
      document.getElementById('typing-billing').classList.add('visible');
    }, 800);
    setTimeout(() => {
      document.getElementById('typing-billing').classList.remove('visible');
      nbProceedFromFeedback();
    }, 2200);
  }

  function nbProceedFromFeedback() {
    // Populate ready-to-submit fields with Scenario 2 data (same as nbPickScenario but skip step-userpick)
    const s = SCENARIOS['recommended'];
    nbUpdateBillingCard(s);
    nbSetText('nb-lines-title', `Ready to submit · DD-2026-04821 · ${s.label}`);
    nbSetHTML('nb-rts-scenario', `<b>${s.label}</b>`);
    nbSetHTML('nb-lines-total', `<b>${s.total}</b>`);
    nbSetText('nb-lines-disc', s.disc);
    nbSetText('nb-lines-term', s.term);
    nbSetText('nb-rts-products', s.products);
    nbSetText('nb-lines-approver', s.approver);
    nbSetText('nb-rts-threshold', s.threshold);
    nbSetText('nb-rts-approver-short', s.approverShort);
    nbSetHTML('nb-rts-justification', s.justification);

    // Reset billing panel to initial state in case it was used in the direct path
    document.getElementById('nb-billing-from-email').style.display = 'none';
    document.getElementById('nb-billing-confirmed').style.display = 'none';
    const proceedStep = document.getElementById('nb-step-billing-proceed');
    if (proceedStep) { proceedStep.classList.remove('visible'); proceedStep.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; b.style.cursor = ''; }); }
    const manualStep = document.getElementById('nb-step-manual-billing');
    if (manualStep) { manualStep.classList.remove('visible'); manualStep.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; b.style.cursor = ''; }); }
    const initAct = nbBillingInitActions();
    if (initAct) initAct.style.display = 'flex';

    // Go straight to billing — skip step-userpick (Jordan already stated her choice)
    const el = document.getElementById('nb-step-billing');
    if (el) el.classList.add('visible');
    nbUpdateCounter('nb-step-billing');
    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }

  // ---- Edit panel logic ----


  function nbToggleAddSku(scenario) {
    const editTbody = document.querySelector('#edit-rows-' + scenario) || document.querySelector('#edit-' + scenario + ' tbody');
    const existingRow = document.getElementById('add-sku-input-' + scenario);
    if (existingRow) { existingRow.remove(); return; }
    const defaultTerm = scenario === 'strategic' ? '36 mo' : '12 mo';
    const tr = document.createElement('tr');
    tr.id = 'add-sku-input-' + scenario;
    tr.style.background = '#F8F8F8';
    tr.innerHTML = `
      <td class="edit-td"><input type="text" placeholder="Product name" id="sku-name-${scenario}" style="width:100%;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;"/><br/><input type="text" placeholder="SKU code" style="width:100%;font-size:10px;margin-top:3px;font-family:monospace;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;" id="sku-code-${scenario}"/></td>
      <td class="edit-td num"><input type="number" min="1" value="1" style="width:50px;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;text-align:right;" id="sku-qty-${scenario}"/></td>
      <td class="edit-td num"><input type="number" min="0" value="0" placeholder="List $" style="width:70px;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;text-align:right;" id="sku-list-${scenario}"/></td>
      <td class="edit-td num"><input type="number" min="0" max="50" value="0" style="width:46px;border:1px solid var(--slack-border);border-radius:4px;padding:3px 6px;font-family:inherit;font-size:12px;text-align:right;" id="sku-disc-${scenario}"/>%</td>
      <td class="edit-td num" colspan="2">
        <button class="btn primary" style="font-size:11px;padding:4px 10px;" onclick="nbConfirmAddSku('${scenario}')">Add</button>
        <button class="btn ghost" style="font-size:11px;padding:4px 8px;margin-left:4px;" onclick="nbToggleAddSku('${scenario}')">Cancel</button>
      </td>`;
    if (editTbody) editTbody.appendChild(tr);
  }

  function nbConfirmAddSku(scenario) {
    const name = document.getElementById('sku-name-' + scenario).value || 'New Product';
    const skuCode = document.getElementById('sku-code-' + scenario)?.value || 'CUSTOM';
    const qty = parseInt(document.getElementById('sku-qty-' + scenario).value) || 1;
    const list = parseFloat(document.getElementById('sku-list-' + scenario).value) || 0;
    const disc = parseFloat(document.getElementById('sku-disc-' + scenario).value) || 0;
    const sales = list * (1 - disc / 100);
    const total = sales * qty;
    const term = scenario === 'strategic' ? '36 mo' : '12 mo';
    const start = '01/01/2027';
    const end = scenario === 'strategic' ? '12/31/2029' : '12/31/2027';
    const tbody = document.getElementById('tbody-' + scenario);
    const nbFmt = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:0, maximumFractionDigits:0});
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
      <td>${name}<span class="sku">${skuCode}</span></td>
      <td class="num">${qty}</td>
      <td class="num">${term}</td>
      <td>${start}</td><td>${end}</td>
      <td class="num">${nbFmt(list)}</td>
      <td class="num disc${disc === 0 ? ' zero' : ''}">${disc}%</td>
      <td class="num">${nbFmt(sales)}</td>
      <td class="num">${nbFmt(total)}</td>`;
    document.getElementById('add-sku-input-' + scenario).remove();
    tbody.appendChild(newRow);
  }


  function nbToggleEdit(key) {
    _editModalKey = key;
    const panel = document.getElementById('edit-' + key);
    _editPanelParent = panel.parentNode;
    _editPanelNextSibling = panel.nextSibling;
    const scenarioNames = { standard: 'Scenario 1', recommended: 'Scenario 2', strategic: 'Scenario 3' };
    document.getElementById('nb-edit-modal-title').textContent = 'Edit ' + (scenarioNames[key] || key);
    const body = document.getElementById('nb-edit-modal-body');
    panel.classList.add('open');
    body.appendChild(panel);
    document.getElementById('nb-edit-modal-overlay').classList.add('open');
  }

  function nbCloseEditModal() {
    if (!_editModalKey) return;
    const panel = document.getElementById('edit-' + _editModalKey);
    panel.classList.remove('open');
    if (_editPanelParent) {
      _editPanelParent.insertBefore(panel, _editPanelNextSibling || null);
    }
    document.getElementById('nb-edit-modal-overlay').classList.remove('open');
    _editModalKey = null;
    _editPanelParent = null;
    _editPanelNextSibling = null;
  }

  function applyEditModal() {
    nbCloseEditModal();
  }

  function nbCloseEdit(key) {
    if (_editModalKey === key) nbCloseEditModal();
  }

  function nbFmt(n) {
    return '$' + Math.round(n).toLocaleString('en-US');
  }

  function nbApprovalLabel(blended) {
    if (blended <= 0)  return { cls: 'auto', label: '✓ Auto-approved' };
    if (blended <= 20) return { cls: 'mgr',  label: '⏳ Manager approval' };
    if (blended <= 30) return { cls: 'dd',   label: '⚠ Deal Desk approval' };
    return               { cls: 'vp',   label: '🔒 VP approval' };
  }

  function nbRecalcEdit(input) {
    const scenario = input.dataset.scenario;
    const pfx = EDIT_PREFIX[scenario];
    const inputs = document.querySelectorAll(`[data-scenario="${scenario}"]`);

    let totalList = 0, totalSales = 0;
    inputs.forEach((inp, i) => {
      const disc = Math.min(Math.max(parseFloat(inp.value) || 0, 0), 50);
      const list = parseFloat(inp.dataset.list);
      const qty  = parseFloat(inp.dataset.qty);
      const term = parseFloat(inp.dataset.term) || 1;
      const sales = list * (1 - disc / 100);
      const total = sales * qty * term;
      const listTotal = list * qty * term;
      document.getElementById(pfx + i + '-sales').textContent = nbFmt(sales);
      document.getElementById(pfx + i + '-total').textContent = nbFmt(total);
      totalList  += listTotal;
      totalSales += total;
    });

    const blended = totalList > 0 ? ((totalList - totalSales) / totalList) * 100 : 0;
    const ap = nbApprovalLabel(blended);
    const grandEl = document.getElementById(pfx + '-grand');
    const apEl    = document.getElementById(pfx + '-approval');
    if (grandEl) grandEl.textContent = nbFmt(totalSales);
    if (apEl) {
      apEl.className = 'approval-pill ' + ap.cls;
      apEl.textContent = ap.label;
    }
  }

  function nbApplyEdit(key, btn) {
    const pfx = EDIT_PREFIX[key];
    const inputs = document.querySelectorAll(`[data-scenario="${key}"]`);

    let totalList = 0, totalSales = 0;
    inputs.forEach((inp, i) => {
      const disc = Math.min(Math.max(parseFloat(inp.value) || 0, 0), 50);
      const list = parseFloat(inp.dataset.list);
      const qty  = parseFloat(inp.dataset.qty);
      const term = parseFloat(inp.dataset.term) || 1;
      const sales = list * (1 - disc / 100);
      const total = sales * qty * term;
      totalList  += list * qty * term;
      totalSales += total;

      // Update the main quote table row
      const tableRows = document.querySelectorAll(`#edit-${key} ~ table tbody tr, .scenario-full .quote-table tbody tr`);
      // Update scenario table cells directly via the same card
      const card = document.getElementById('edit-' + key).closest('.scenario-full');
      const rows = card.querySelectorAll('.quote-table tbody tr');
      if (rows[i]) {
        const cells = rows[i].querySelectorAll('td');
        // disc col = index 5, sales col = 6, total col = 7
        if (cells[5]) {
          cells[5].textContent = disc === 0 ? '0%' : disc + '%';
          cells[5].className = 'num disc' + (disc === 0 ? ' zero' : '');
        }
        if (cells[6]) cells[6].textContent = nbFmt(sales);
        if (cells[7]) cells[7].textContent = nbFmt(total);
      }
    });

    // Update grand total in the main table tfoot
    const card = document.getElementById('edit-' + key).closest('.scenario-full');
    const tfoot = card.querySelector('.quote-table tfoot td.num');
    if (tfoot) tfoot.textContent = nbFmt(totalSales);

    // Update header total
    const bigEl = card.querySelector('.totals .big');
    if (bigEl) bigEl.textContent = nbFmt(totalSales);

    const blended = totalList > 0 ? ((totalList - totalSales) / totalList) * 100 : 0;
    const ap = nbApprovalLabel(blended);

    // Update footer pills
    const apPill = document.getElementById('pill-approval-' + key);
    if (apPill) { apPill.className = 'approval-pill ' + ap.cls; apPill.textContent = ap.label; }

    // Update commission pill (10% of ACV = totalSales for 12mo, or annual for 36mo)
    const isStrategic = key === 'strategic';
    const acvForComm = isStrategic ? totalSales / 3 : totalSales;
    const comm = acvForComm * 0.10;
    const commPill = document.getElementById('pill-comm-' + key);
    if (commPill) {
      commPill.textContent = 'Commission ~' + nbFmt(comm) + (isStrategic ? '/yr' : '');
      commPill.className = 'metric-pill' + (comm > 0 ? ' positive' : '');
    }

    // Show Edited badge
    const badge = document.getElementById('edited-' + key);
    if (badge) badge.style.display = 'inline-flex';

    // Update header sub line blended discount
    const sub = card.querySelector('.sub');
    if (sub) {
      const subText = sub.textContent.replace(/·\s*[\d.]+%\s*blended|·\s*No discount/i, '').trim();
      sub.textContent = subText + (blended > 0 ? ' · ' + blended.toFixed(1).replace('.0','') + '% blended' : ' · No discount');
    }

    nbCloseEdit(key);

    // Scroll to the card
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ── Flow switcher ──────────────────────────────────────────
  let activeFlow = '01';


  function switchFlow(flow) {
    if (activeFlow === flow) return;
    activeFlow = flow;
    // Reset before switching
    restart();
    const wasCollapsed = document.body.classList.contains('panel-collapsed');
    document.body.className = 'show-flow-' + flow + (wasCollapsed ? ' panel-collapsed' : '');
    document.getElementById('btn-flow-01').classList.toggle('active', flow === '01');
    document.getElementById('btn-flow-02').classList.toggle('active', flow === '02');
    const btnFlow03 = document.getElementById('btn-flow-03');
    if (btnFlow03) btnFlow03.classList.toggle('active', flow === '03');
    // Update step counter label for new flow
    if (flow === '01') {
      document.getElementById('stepLabel').textContent = 'Choose an opportunity';
    } else if (flow === '02') {
      document.getElementById('stepLabel').textContent = 'Choose an opportunity';
      document.getElementById('stepCounter').textContent = '1';
    } else if (flow === '03') {
      document.getElementById('stepLabel').textContent = 'Choose a renewal';
      document.getElementById('stepCounter').textContent = '1';
    }
    const conv = document.getElementById('messages-pane') || document.getElementById('conversation');
    if (conv) conv.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Flow 02 functions ─────────────────────────────────────

  function erUpdateCounter(id) {
    const idx = ER_STEP_LABELS.findIndex(s => s.id === id);
    if (idx < 0) return;
    document.getElementById('stepCounter').textContent = idx + 1;
    document.getElementById('stepLabel').textContent = ER_STEP_LABELS[idx].label;
  }

  function startRenewalFlow(btn) {
    document.getElementById('hint-start-er').style.display = 'none';
    document.getElementById('row-goodyear').classList.add('highlight');
    btn.disabled = true;
    // Switch to Messages tab.
    switchTab('messages');
    ['step-er-divider', 'step-er-oppconfirm'].forEach(id => {
      document.getElementById(id).classList.add('visible');
    });
    erUpdateCounter('step-er-oppconfirm');
    setTimeout(() => {
      document.getElementById('step-er-oppconfirm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function erShowContractPicker() {
    document.getElementById('er-contract-picker').style.display = 'block';
    document.getElementById('er-change-contract-btn').style.display = 'none';
  }

  function erHideContractPicker() {
    document.getElementById('er-contract-picker').style.display = 'none';
    document.getElementById('er-change-contract-btn').style.display = 'inline';
  }

  function erSwitchContract(value) {
    document.getElementById('er-contract-title').textContent = 'Active Contract · ' + value;
  }

  function erConfirmOpp(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-typing').classList.add('visible');
    setTimeout(() => {
      document.getElementById('er-typing-dots').classList.remove('visible');
      document.getElementById('step-er-contractconfirm').classList.add('visible');
      erUpdateCounter('step-er-contractconfirm');
      setTimeout(() => {
        document.getElementById('step-er-contractconfirm').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }, 1800);
  }

  function erConfirmContract(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-typing1b').classList.add('visible');
    setTimeout(() => {
      document.getElementById('er-typing-dots1b').classList.remove('visible');
      document.getElementById('step-er-renewaltype').classList.add('visible');
      erUpdateCounter('step-er-renewaltype');
      setTimeout(() => {
        document.getElementById('step-er-renewaltype').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }, 1800);
  }

  function erRadioChange() {
    const selected = document.querySelector('input[name="renewal-type"]:checked');
    const submitBtn = document.getElementById('btn-submit-renewal-type');
    if (submitBtn) submitBtn.disabled = !selected;
  }

  function erSubmitRenewalType(btn) {
    const selected = document.querySelector('input[name="renewal-type"]:checked');
    if (!selected) return;
    // Lock all inputs
    document.querySelectorAll('input[name="renewal-type"]').forEach(r => r.disabled = true);
    btn.disabled = true;
    const type = selected.value;
    if (type === 'straight') {
      document.getElementById('step-er-typing2').classList.add('visible');
      setTimeout(() => {
        document.getElementById('er-typing-dots2').classList.remove('visible');
        document.getElementById('step-er-credit').classList.add('visible');
        erUpdateCounter('step-er-credit');
        setTimeout(() => {
          document.getElementById('step-er-credit').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 60);
      }, 1800);
    } else {
      document.getElementById('step-er-typing2').classList.add('visible');
      setTimeout(() => {
        document.getElementById('er-typing-dots2').classList.remove('visible');
        alert('Renewal with product changes — coming in a future prototype step.');
      }, 1800);
    }
  }

  function erConfirmCredits(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-typing3').classList.add('visible');
    setTimeout(() => {
      document.getElementById('er-typing-dots3').classList.remove('visible');
      document.getElementById('step-er-sops-draft').classList.add('visible');
      erUpdateCounter('step-er-sops-draft');
      setTimeout(() => {
        document.getElementById('step-er-sops-draft').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }, 1800);
  }

  function erSubmitSops(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-typing4').classList.add('visible');
    setTimeout(() => {
      document.getElementById('er-typing-dots4').classList.remove('visible');
      document.getElementById('step-er-sops-done').classList.add('visible');
      erUpdateCounter('step-er-sops-done');
      setTimeout(() => {
        document.getElementById('step-er-sops-done').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }, 1800);
  }

  function erProceed(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-billing').classList.add('visible');
    erUpdateCounter('step-er-billing');
    setTimeout(() => {
      document.getElementById('step-er-billing').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function erUseBillingEmail(btn) {
    document.getElementById('er-billing-choice-actions').style.display = 'none';
    document.getElementById('er-billing-from-email').style.display = 'block';
    const confirmActions = document.getElementById('er-billing-confirm-actions');
    if (confirmActions) confirmActions.style.display = 'flex';
    setTimeout(() => {
      document.getElementById('er-billing-from-email').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function erShowManualBilling(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    // Hide email panel if open
    document.getElementById('er-billing-from-email').style.display = 'none';
    document.getElementById('er-billing-modal-overlay').style.display = 'flex';
  }

  function erCloseBillingModal() {
    document.getElementById('er-billing-modal-overlay').style.display = 'none';
  }

  function erSaveBillingModal() {
    erCloseBillingModal();
    const getField = (labelText) => {
      const labels = document.querySelectorAll('#er-billing-modal-overlay label');
      for (const lbl of labels) {
        if (lbl.textContent.trim().toLowerCase() === labelText.toLowerCase()) {
          const field = lbl.closest('.billing-modal-field').querySelector('input, select');
          return field ? field.value : '';
        }
      }
      return '';
    };
    const contact  = getField('Billing Contact');
    const email    = getField('Billing Email');
    const address  = getField('Billing Address');
    const invoice  = getField('Invoice Dispatch Method');
    const prebill  = getField('Order Prebill Days');
    // Populate and show the confirmed summary
    const confirmed = document.getElementById('er-billing-confirmed');
    confirmed.querySelector('.bk-fields').innerHTML = `
      <div><div class="label" style="color:var(--slack-text-muted);">Billing contact</div><div class="value">${contact}</div></div>
      <div><div class="label" style="color:var(--slack-text-muted);">Billing email</div><div class="value">${email}</div></div>
      <div><div class="label" style="color:var(--slack-text-muted);">Billing address</div><div class="value">${address}</div></div>
      <div><div class="label" style="color:var(--slack-text-muted);">Invoice method</div><div class="value">${invoice}</div></div>
      <div><div class="label" style="color:var(--slack-text-muted);">Order prebill days</div><div class="value">${prebill}</div></div>
    `;
    confirmed.style.display = 'block';
    // Re-enable "Use from email" flow buttons that were disabled when Enter manually was clicked
    document.querySelectorAll('#step-er-billing .bk-actions button').forEach(b => b.disabled = true);
    document.getElementById('step-er-billing-proceed').classList.add('visible');
    setTimeout(() => {
      document.getElementById('step-er-billing-proceed').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function erToggleShipping(cb) {
    document.getElementById('er-shipping-fields').style.display = cb.checked ? 'none' : 'grid';
  }

  document.getElementById('er-billing-modal-overlay').addEventListener('click', function(e) {
    if (e.target === this) erCloseBillingModal();
  });

  function erConfirmBilling(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('er-billing-from-email').style.display = 'none';
    const confirmActions = document.getElementById('er-billing-confirm-actions');
    if (confirmActions) confirmActions.style.display = 'none';
    document.getElementById('er-billing-confirmed').style.display = 'block';
    document.getElementById('step-er-billing-proceed').classList.add('visible');
    erUpdateCounter('step-er-billing-proceed');
    setTimeout(() => {
      document.getElementById('step-er-billing-proceed').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function erProceedToTerms(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-terms').classList.add('visible');
    erUpdateCounter('step-er-terms');
    setTimeout(() => {
      document.getElementById('step-er-terms').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function erSkipTerms(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-next').classList.add('visible');
    setTimeout(() => {
      document.getElementById('step-er-next').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  }

  function erUpdateTermsSubmit() {
    const anyChecked = document.querySelector('#step-er-terms input[type="checkbox"]:checked');
    const btn = document.getElementById('er-btn-build-terms');
    if (!btn) return;
    btn.disabled = !anyChecked;
    btn.style.opacity = anyChecked ? '' : '0.45';
    btn.style.cursor  = anyChecked ? '' : 'not-allowed';
  }

  function erBuildTerms(btn) {
    btn.disabled = true;
    document.querySelectorAll('#step-er-terms input[type="checkbox"]').forEach(c => c.disabled = true);
    document.getElementById('er-terms-notes').disabled = true;
    const notes = document.getElementById('er-terms-notes').value.trim();
    if (notes) {
      document.getElementById('er-terms-notes-divider').style.display = '';
      document.getElementById('er-terms-notes-row').style.display = '';
      document.getElementById('er-terms-notes-display').textContent = notes;
    }
    document.getElementById('step-er-typing5').classList.add('visible');
    setTimeout(() => {
      document.getElementById('er-typing-dots5').classList.remove('visible');
      document.getElementById('step-er-terms-card').classList.add('visible');
      erUpdateCounter('step-er-terms-card');
      setTimeout(() => {
        document.getElementById('step-er-terms-card').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }, 1800);
  }

  function erConfirmTerms(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-typing6').classList.add('visible');
    setTimeout(() => {
      document.getElementById('er-typing-dots6').classList.remove('visible');
      document.getElementById('step-er-quote-preview').classList.add('visible');
      erUpdateCounter('step-er-quote-preview');
      setTimeout(() => {
        document.getElementById('step-er-quote-preview').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }, 1800);
  }

  function erReviewQuote(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-holding').classList.add('visible');
    setTimeout(() => {
      document.getElementById('step-er-holding').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
    // Simulate SOPs resolving after a short delay — shows the notification
    setTimeout(() => {
      document.getElementById('step-er-sops-resolved').classList.add('visible');
      erUpdateCounter('step-er-sops-resolved');
      setTimeout(() => {
        document.getElementById('step-er-sops-resolved').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }, 3000);
  }

  function erPublishOrg62(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => b.disabled = true);
    document.getElementById('step-er-typing7').classList.add('visible');
    setTimeout(() => {
      document.getElementById('er-typing-dots7').classList.remove('visible');
      document.getElementById('step-er-org62').classList.add('visible');
      erUpdateCounter('step-er-org62');
      setTimeout(() => {
        document.getElementById('step-er-org62').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
      setTimeout(() => {
        const endEl = document.getElementById('er-flow03-end');
        if (endEl) {
          endEl.classList.add('visible');
          setTimeout(() => endEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
        }
      }, 800);
    }, 1800);
  }

  // ── Canvas modal ──────────────────────────────────────────
  const CANVAS_DATA = {
    standard: {
      name: 'Scenario 1 — Health Cloud Enterprise',
      badge: 'Land &amp; Expand',
      badgeColor: '#E8F4FF',
      total: '$89,100',
      totalLabel: 'ACV · 12-month term',
      term: '12 months · Jan 1 – Dec 31, 2027',
      approval: 'Manager threshold — no escalation needed',
      winRate: '65%',
      topChallenge: 'Fragmented reporting across 91 hospitals + newly acquired AmSurg facilities — no single source of truth for patient and operational data.',
      whatSolving: 'Health Cloud unifies patient and operational data across 300+ locations, replacing disconnected EHR integrations and giving clinical ops a single view.',
      salesAngle: 'Land &amp; Expand — start with platform unification, position Agentforce Voice contact-center automation as a natural renewal conversation once core value is proven.',
      products: [
        { name: 'Health Cloud Enterprise', sku: 'HC-ENT-USR', qty: '300 users', disc: '10%', total: '$89,100' }
      ],
      spiffs: [
        { label: 'Q4 New Logo Accelerator', eligible: true },
        { label: 'Multi-Year Commitment Bonus', eligible: false },
        { label: 'Data Cloud Attach Spiff', eligible: false }
      ],
      historical: '3 comparable healthcare consolidation deals closed in the last 18 months at similar ACV. Median discount: 8%. All 3 expanded to add-on products within 14 months of initial land.'
    },
    recommended: {
      name: 'Scenario 2 — Health Cloud + Agentforce Voice + Premier Success',
      badge: 'Recommended',
      badgeColor: '#E8F4FF',
      badgeFontColor: '#0B5085',
      total: '$107,115',
      totalLabel: 'ACV · 12-month term',
      term: '12 months · Jan 1 – Dec 31, 2027',
      approval: 'Manager threshold — within 20% discount band',
      winRate: '74%',
      topChallenge: 'Contact center dispatch running on legacy IVR — 45% of inbound calls unresolved at first touch, driving patient dissatisfaction across the AmSurg portfolio.',
      whatSolving: 'Health Cloud + Agentforce Voice automates intelligent dispatch routing; Premier Success ensures frontline adoption is hit within 90 days of go-live.',
      salesAngle: 'Outcome-based story for the November QBR — tie to Eduardo Conrado\'s digital-first transformation mandate. Three comparable won healthcare deals validate the bundle.',
      products: [
        { name: 'Health Cloud Enterprise', sku: 'HC-ENT-USR', qty: '300 users', disc: '10%', total: '$87,120' },
        { name: 'Agentforce Voice (Genesys BYOT)', sku: 'AGNTFRC-VOICE-BYOT', qty: '1', disc: '12%', total: '$10,560' },
        { name: 'Premier Success Auto', sku: 'PREM-SUCC-AUTO', qty: '1', disc: '0%', total: '$9,435' }
      ],
      spiffs: [
        { label: 'Q4 New Logo Accelerator', eligible: true },
        { label: 'Multi-Year Commitment Bonus', eligible: false },
        { label: 'Data Cloud Attach Spiff', eligible: true }
      ],
      historical: 'Matches 3 comparable won healthcare deals with identical bundle structure. Average ACV: $103k. Average time-to-close: 62 days. All 3 closed within one quarter of initial signal.'
    },
    strategic: {
      name: 'Scenario 3 — 36-Month Strategic Commitment',
      badge: 'Highest ACV',
      badgeColor: '#F1F8F1',
      badgeFontColor: '#0b6b3a',
      total: '$330,975',
      totalLabel: 'total · 3-year term ($110,325 / yr ACV)',
      term: '36 months · Jan 1, 2027 – Dec 31, 2029',
      approval: 'Deal Desk required — 22% blended discount exceeds Manager threshold',
      winRate: '81%',
      topChallenge: 'Without a multi-year commitment, Ascension\'s renewal window opens to competitive displacement by Epic\'s integrated cloud platform or Oracle Health.',
      whatSolving: '36-month lock-in aligns to Ascension\'s FY27–FY29 digital transformation roadmap, maximises discount leverage, and qualifies for all three active SPIFFs.',
      salesAngle: 'Protect the territory + maximise ACV + unlock full SPIFF stack. Eduardo Conrado may need board sign-off on multi-year — flagged. Deal Desk auto-routed.',
      products: [
        { name: 'Health Cloud Enterprise', sku: 'HC-ENT-USR', qty: '300 users × 36 mo', disc: '22%', total: '$277,920' },
        { name: 'Agentforce Voice (Genesys BYOT)', sku: 'AGNTFRC-VOICE-BYOT', qty: '1 × 36 mo', disc: '22%', total: '$28,080' },
        { name: 'Premier Success Auto', sku: 'PREM-SUCC-AUTO', qty: '1 × 36 mo', disc: '0%', total: '$24,975' }
      ],
      spiffs: [
        { label: 'Q4 New Logo Accelerator', eligible: true },
        { label: 'Multi-Year Commitment Bonus', eligible: true },
        { label: 'Data Cloud Attach Spiff', eligible: true }
      ],
      historical: 'Similar 3-year healthcare commitments (n=2) show 81% close rate when deal is positioned as strategic roadmap alignment, not discount play. Eduardo Conrado (CEO) board sign-off flagged for multi-year.'
    }
  };

  function openScenarioCanvas(key) {
    const d = CANVAS_DATA[key];
    if (!d) return;
    const badgeFg = d.badgeFontColor || '#0B5085';
    const isRec = key === 'recommended';

    const productRows = d.products.map(p =>
      `<tr>
        <td style="padding:8px 10px;font-size:13px;border-bottom:1px solid #F0F0F0;">${p.name}<br><span style="font-size:10px;color:#888;font-family:monospace;">${p.sku}</span></td>
        <td style="padding:8px 10px;font-size:13px;border-bottom:1px solid #F0F0F0;text-align:center;">${p.qty}</td>
        <td style="padding:8px 10px;font-size:13px;border-bottom:1px solid #F0F0F0;text-align:center;">${p.disc}</td>
        <td style="padding:8px 10px;font-size:13px;border-bottom:1px solid #F0F0F0;text-align:right;font-weight:600;">${p.total}</td>
      </tr>`
    ).join('');

    const spiffRows = d.spiffs.map(s =>
      `<span style="display:inline-block;font-size:11px;font-weight:600;padding:2px 8px;border-radius:10px;border:1px solid;margin:2px 4px 2px 0;
        ${s.eligible ? 'background:#E6F4EA;color:#0b7764;border-color:#0b776455;' : 'background:#f4f5f7;color:#aaa;border-color:#ddd;text-decoration:line-through;'}
      ">${s.label}</span>`
    ).join('');

    document.getElementById('canvas-modal-title').textContent = d.name;

    document.getElementById('canvas-modal-body').innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;flex-wrap:wrap;">
        <span style="font-size:28px;font-weight:700;color:${isRec ? '#0B5085' : '#1a1a1a'};">${d.total}</span>
        <span style="font-size:13px;color:#888;">${d.totalLabel}</span>
        <span style="background:${d.badgeColor};color:${badgeFg};font-size:11px;font-weight:700;padding:2px 9px;border-radius:10px;${isRec ? 'border:1px solid #0B5085;' : ''}">${d.badge}</span>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">
        <div style="background:#FAFAFA;border:1px solid #E8E8E8;border-radius:6px;padding:12px;">
          <div style="font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#888;margin-bottom:4px;">Term</div>
          <div style="font-size:13px;">${d.term}</div>
        </div>
        <div style="background:#FAFAFA;border:1px solid #E8E8E8;border-radius:6px;padding:12px;">
          <div style="font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#888;margin-bottom:4px;">Win Rate</div>
          <div style="font-size:13px;font-weight:700;color:${isRec ? '#0B5085' : '#1a1a1a'};">${d.winRate}</div>
        </div>
        <div style="background:#FAFAFA;border:1px solid #E8E8E8;border-radius:6px;padding:12px;">
          <div style="font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#888;margin-bottom:4px;">Approval</div>
          <div style="font-size:13px;">${d.approval}</div>
        </div>
        <div style="background:#FAFAFA;border:1px solid #E8E8E8;border-radius:6px;padding:12px;">
          <div style="font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#888;margin-bottom:4px;">Active Spiffs</div>
          <div style="font-size:13px;font-weight:700;color:#0b7764;">${d.spiffs.filter(s => s.eligible).length} of ${d.spiffs.length} eligible</div>
        </div>
      </div>

      <div style="border-radius:6px;overflow:hidden;border:1px solid #E8E8E8;margin-bottom:20px;">
        <div style="background:#A11224;color:#fff;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:7px 12px;">Top Challenge</div>
        <div style="padding:12px;font-size:13px;line-height:1.55;">${d.topChallenge}</div>
      </div>

      <div style="border-radius:6px;overflow:hidden;border:1px solid #E8E8E8;margin-bottom:20px;">
        <div style="background:#0B5085;color:#fff;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:7px 12px;">What We're Solving</div>
        <div style="padding:12px;font-size:13px;line-height:1.55;">${d.whatSolving}</div>
      </div>

      <div style="border-radius:6px;overflow:hidden;border:1px solid #E8E8E8;margin-bottom:20px;">
        <div style="background:#0b6b3a;color:#fff;font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:7px 12px;">Recommended Sales Angle</div>
        <div style="padding:12px;font-size:13px;line-height:1.55;">${d.salesAngle}</div>
      </div>

      <h3 style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#888;margin:0 0 8px;">Product Lines</h3>
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;border:1px solid #E8E8E8;border-radius:6px;overflow:hidden;">
        <thead>
          <tr style="background:#F8F8F8;">
            <th style="text-align:left;padding:7px 10px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:#888;border-bottom:1px solid #E8E8E8;">Product</th>
            <th style="text-align:center;padding:7px 10px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:#888;border-bottom:1px solid #E8E8E8;">Qty</th>
            <th style="text-align:center;padding:7px 10px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:#888;border-bottom:1px solid #E8E8E8;">Disc</th>
            <th style="text-align:right;padding:7px 10px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:#888;border-bottom:1px solid #E8E8E8;">Total</th>
          </tr>
        </thead>
        <tbody>${productRows}</tbody>
        <tfoot>
          <tr style="background:#F8F8F8;">
            <td colspan="3" style="padding:9px 10px;font-size:13px;font-weight:700;">Grand total</td>
            <td style="padding:9px 10px;font-size:14px;font-weight:700;text-align:right;color:${isRec ? '#0B5085' : '#1a1a1a'};">${d.total}</td>
          </tr>
        </tfoot>
      </table>

      <h3 style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#888;margin:0 0 8px;">Spiffs &amp; Incentives</h3>
      <div style="margin-bottom:20px;">${spiffRows}</div>

      <h3 style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#888;margin:0 0 8px;">Historical Grounding</h3>
      <div style="background:#FAFAFA;border:1px solid #E8E8E8;border-radius:6px;padding:12px;font-size:13px;line-height:1.55;margin-bottom:4px;">${d.historical}</div>
    `;

    const overlay = document.getElementById('canvas-modal-overlay');
    overlay.classList.add('open');
    setTimeout(() => document.getElementById('canvas-modal').focus(), 50);
  }

  function openCompareCanvas() {
    document.getElementById('canvas-modal-title').textContent = 'Compare All Three Scenarios';

    const rows = [
      { label: 'Total Price', s1: '$89,100', s2: '$107,115', s3: '$330,975 (3-yr)', highlight: 's3' },
      { label: 'ACV / yr', s1: '$89,100', s2: '$107,115', s3: '$110,325', highlight: 's3' },
      { label: 'Term', s1: '12 months', s2: '12 months', s3: '36 months' },
      { label: 'Products', s1: 'Health Cloud Enterprise only', s2: 'HC Enterprise + Agentforce Voice + Premier Success', s3: 'HC Enterprise + Agentforce Voice + Premier Success' },
      { label: 'Discount', s1: '10% (HC only)', s2: '10–12% blended', s3: '22% blended' },
      { label: 'Win Rate', s1: '65%', s2: '74%', s3: '81%', highlight: 's3' },
      { label: 'Top Challenge', s1: 'Fragmented data across 91 hospitals + AmSurg acquisition', s2: 'Legacy IVR contact center — 45% first-touch failure rate', s3: 'Exposure to Epic/Oracle displacement at renewal' },
      { label: 'Sales Angle', s1: 'Land &amp; expand — earn trust, expand at renewal', s2: 'Outcome story for November QBR — tie to CEO mandate', s3: 'Protect territory + max ACV + full SPIFF stack' },
      { label: 'Approval', s1: 'Manager threshold', s2: 'Manager threshold', s3: 'Deal Desk required' },
      { label: 'Active Spiffs', s1: '1 of 3', s2: '2 of 3', s3: '3 of 3', highlight: 's3' },
      { label: 'Historical Match', s1: '3 comparable wins (land-only)', s2: '3 comparable wins (full bundle)', s3: '2 comparable wins (3-yr strategic)' }
    ];

    const bodyRows = rows.map(r => {
      const cells = ['s1', 's2', 's3'].map(s => {
        const isS2 = s === 's2';
        const isBest = r.highlight === s;
        return `<td style="padding:10px 12px;font-size:12.5px;vertical-align:top;
          ${isS2 ? 'border-left:2px solid #0B5085;border-right:2px solid #0B5085;background:#FAFEFF;' : ''}
          ${isBest && !isS2 ? 'font-weight:700;color:#0b6b3a;' : ''}
          border-bottom:1px solid #F0F0F0;">${r[s]}</td>`;
      }).join('');
      return `<tr>
        <td style="padding:10px 12px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#888;background:#FAFAFA;border-bottom:1px solid #F0F0F0;vertical-align:top;white-space:nowrap;">${r.label}</td>
        ${cells}
      </tr>`;
    }).join('');

    document.getElementById('canvas-modal-body').innerHTML = `
      <p style="font-size:12px;color:#888;margin:0 0 14px;">Ascension Health Alliance · Q4 2026 · Comparing 3 scenarios side-by-side. Recommended scenario highlighted.</p>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;border:1px solid #E8E8E8;border-radius:6px;overflow:hidden;min-width:580px;">
          <thead>
            <tr style="background:#F8F8F8;">
              <th style="padding:10px 12px;text-align:left;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#888;border-bottom:1px solid #E8E8E8;width:130px;"></th>
              <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:700;color:#555;border-bottom:1px solid #E8E8E8;">Scenario 1<br><span style="font-size:10px;font-weight:400;color:#999;">Health Cloud Enterprise</span></th>
              <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:700;color:#0B5085;border-bottom:2px solid #0B5085;border-left:2px solid #0B5085;border-right:2px solid #0B5085;background:#E8F4FF;">Scenario 2 ★<br><span style="font-size:10px;font-weight:600;">HC + Agentforce Voice + Premier</span></th>
              <th style="padding:10px 12px;text-align:left;font-size:12px;font-weight:700;color:#555;border-bottom:1px solid #E8E8E8;">Scenario 3<br><span style="font-size:10px;font-weight:400;color:#999;">36-Month Strategic</span></th>
            </tr>
          </thead>
          <tbody>${bodyRows}</tbody>
        </table>
      </div>
      <p style="font-size:11px;color:#aaa;margin:12px 0 0;">★ Recommended based on 3 comparable won deals, active SPIFFs, and alignment to Eduardo Conrado's digital-first mandate.</p>
    `;

    const overlay = document.getElementById('canvas-modal-overlay');
    overlay.classList.add('open');
  }

  function closeCanvasModal() {
    document.getElementById('canvas-modal-overlay').classList.remove('open');
  }


  // ── Initialise ────────────────────────────────────────────
  const urlFlow = new URLSearchParams(window.location.search).get('flow');
  if (urlFlow === '02') {
    activeFlow = '';
    switchFlow('02');
  } else if (urlFlow === '03') {
    activeFlow = '';
    switchFlow('03');
  } else {
    // Flow 01 default — initialize directly; calling switchFlow would
    // trigger restart() (a no-op reset) and risk a throw before body class is set.
    document.body.className = 'show-flow-01';
    activeFlow = '01';
    switchTab('home');
    document.getElementById('btn-flow-01').classList.add('active');
    document.getElementById('btn-flow-02').classList.remove('active');
    const btnFlow03Init = document.getElementById('btn-flow-03');
    if (btnFlow03Init) btnFlow03Init.classList.remove('active');
    document.getElementById('stepLabel').textContent = 'Choose an opportunity';
  }

  // Skip intro modal when arriving from the landing page flow selector
  if (sessionStorage.getItem('from_landing') === '1') {
    const overlay = document.getElementById('intro-overlay');
    if (overlay) overlay.classList.add('hidden');
  }

  function showPOCheck() {
    const step = document.getElementById('step-po-check');
    if (step) {
      step.classList.add('visible');
      updateCounter('step-po-check');
      setTimeout(() => step.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function proceedToBilling() {
    const billing = document.getElementById('step-billing');
    if (billing) {
      billing.classList.add('visible');
      updateCounter('step-billing');
      setTimeout(() => billing.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  }

  function addPONumber(btn) {
    document.getElementById('po-action-btns').style.display = 'none';
    const row = document.getElementById('po-input-row');
    row.style.display = 'flex';
    row.style.alignItems = 'center';
    setTimeout(() => document.getElementById('po-number-input').focus(), 60);
  }

  function submitPONumber(btn) {
    const input = document.getElementById('po-number-input');
    const val = input.value.trim() || 'PO-2026-48821';
    input.disabled = true;
    btn.disabled = true; btn.style.opacity = '0.55';
    // Show confirmation inline
    const row = document.getElementById('po-input-row');
    const confirm = document.createElement('div');
    confirm.style.cssText = 'margin-top:8px;font-size:13px;color:#1B6B3A;font-weight:600;';
    confirm.textContent = '✓ PO ' + val + ' added to quote — proceeding to billing.';
    row.parentNode.insertBefore(confirm, row.nextSibling);
    setTimeout(() => proceedToBilling(), 800);
  }

  function notePOPending(btn) {
    btn.closest('.bk-actions').querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
    const note = document.createElement('div');
    note.style.cssText = 'margin-top:8px;font-size:13px;color:#8A5A00;font-style:italic;';
    note.textContent = 'Noted — PO marked as pending. You\'ll need to provide it before the quote can be converted.';
    btn.closest('.body').appendChild(note);
    setTimeout(() => proceedToBilling(), 800);
  }

  // ── Resizable opp-table columns ──────────────────────────
  (function () {
    function initResizers(table) {
      const ths = table.querySelectorAll('thead th');
      ths.forEach(th => {
        const resizer = th.querySelector('.col-resizer');
        if (!resizer) return;
        let startX, startW;
        resizer.addEventListener('mousedown', e => {
          startX = e.pageX;
          startW = th.offsetWidth;
          resizer.classList.add('resizing');
          document.body.style.cursor = 'col-resize';
          document.body.style.userSelect = 'none';
          function onMove(e) {
            const delta = e.pageX - startX;
            const newW = Math.max(60, startW + delta);
            th.style.width = newW + 'px';
            th.style.minWidth = newW + 'px';
          }
          function onUp() {
            resizer.classList.remove('resizing');
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
          }
          document.addEventListener('mousemove', onMove);
          document.addEventListener('mouseup', onUp);
          e.preventDefault();
        });
      });
    }
    document.querySelectorAll('.opp-table').forEach(initResizers);
  })();

  function filterOppTable(q, inputEl) {
    const card = inputEl ? inputEl.closest('.opp-table-card') : null;
    const rows = [...(card ? card : document).querySelectorAll('.opp-table tbody tr')];
    const term = q.toLowerCase();
    rows.forEach(tr => { tr.style.display = tr.textContent.toLowerCase().includes(term) ? '' : 'none'; });
    const visible = rows.filter(r => r.style.display !== 'none').length;
    const badge = card ? card.querySelector('.opp-table-count') : document.getElementById('opp-row-count');
    if (badge) badge.textContent = q ? visible + ' of ' + rows.length : rows.length;
  }

  (function initOppRowCount() {
    document.querySelectorAll('.opp-table-card').forEach(function(card) {
      const rows = card.querySelectorAll('.opp-table tbody tr');
      const badge = card.querySelector('.opp-table-count');
      if (badge && rows.length) badge.textContent = rows.length;
    });
  })();

  // Wrap bare text nodes inside cell-icon so CSS flex+ellipsis rules apply
  (function wrapCellIconTextNodes() {
    document.querySelectorAll('.opp-table .cell-icon').forEach(function(ci) {
      Array.from(ci.childNodes).forEach(function(node) {
        if (node.nodeType === 3 && node.textContent.trim()) {
          var span = document.createElement('span');
          ci.insertBefore(span, node);
          span.appendChild(node);
        }
      });
    });
  })();

  // Wrap bare text-only table cells in .cell-text for reliable ellipsis truncation
  (function wrapBareCells() {
    document.querySelectorAll('.mock-tables-stack .opp-table tbody td').forEach(function(td) {
      if (!td.querySelector('span, a, button, div') && td.textContent.trim()) {
        var span = document.createElement('span');
        span.className = 'cell-text';
        while (td.firstChild) span.appendChild(td.firstChild);
        td.appendChild(span);
      }
    });
  })();

  // ═══════════════════════════════════════════════════════════
  //  Demo Panel — guided tour card
  // ═══════════════════════════════════════════════════════════


  var FLOW_NAMES = { '01': 'Flow 01 · New Business', '02': 'Flow 02 · Add On', '03': 'Flow 03 · Early Renewal' };

  function updatePanel(stepId) {
    const d = PHASE_DATA[stepId];
    if (!d) return;
    _currentDpStep = stepId;
    if (_stepHistory[_stepHistory.length - 1] !== stepId) {
      _stepHistory.push(stepId);
    }
    // Flow name stays fixed per flow
    var flowNameEl = document.getElementById('dp-flow-name');
    if (flowNameEl) flowNameEl.textContent = FLOW_NAMES[d.flow] || ('Flow ' + d.flow);
    // Section label hidden (keeps dp-phase for Back logic but not shown)
    document.getElementById('dp-phase').textContent =
      'PHASE ' + d.phase + ' OF ' + d.total + ' · ' + d.section;
    document.getElementById('dp-title').textContent = d.title;
    document.getElementById('dp-desc').textContent = d.desc;
    document.getElementById('dp-cta-text').innerHTML = d.cta;
    // Progress segments
    const prog = document.getElementById('dp-progress');
    prog.innerHTML = '';
    for (let i = 1; i <= d.total; i++) {
      const seg = document.createElement('div');
      seg.className = 'dp-seg' + (i < d.phase ? ' done' : i === d.phase ? ' active' : '');
      prog.appendChild(seg);
    }
  }

  function toggleDemoPanel() {
    document.body.classList.toggle('panel-collapsed');
  }

  function dpBack() {
    const homeSteps = ['step-home', 'step-home-er'];
    // If at the first step or no history, show intro modal
    if (_stepHistory.length <= 1 || homeSteps.includes(_currentDpStep)) {
      // If arrived from the landing page, go back there instead of showing the intro modal
      if (sessionStorage.getItem('from_landing') === '1') {
        window.location.href = 'landing-page.html';
        return;
      }
      const overlay = document.getElementById('intro-overlay');
      if (overlay) overlay.classList.remove('hidden');
      return;
    }
    // Pop current step, restore previous
    _stepHistory.pop();
    const prev = _stepHistory[_stepHistory.length - 1];
    const prevEl = document.getElementById(prev);

    // Hide all .step elements that appear after prevEl in DOM order
    if (prevEl) {
      document.querySelectorAll('.step').forEach(function(el) {
        // DOCUMENT_POSITION_FOLLOWING = 4 — el comes after prevEl
        if (prevEl.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) {
          el.classList.remove('visible');
        }
      });
    }

    // If landing back on a home step, switch to the home tab and re-enable the CTA
    if (homeSteps.includes(prev)) {
      switchTab('home');
      if (prev === 'step-home') {
        const btn = document.getElementById('btn-start-riverside');
        if (btn) { btn.disabled = false; btn.style.opacity = ''; btn.style.cursor = ''; }
        const row = document.getElementById('row-riverside');
        if (row) row.classList.remove('highlight');
        const hint = document.getElementById('hint-start');
        if (hint) hint.style.display = '';
      } else if (prev === 'step-home-er') {
        const btn = document.getElementById('btn-start-goodyear');
        if (btn) { btn.disabled = false; btn.style.opacity = ''; btn.style.cursor = ''; }
        const row = document.getElementById('row-goodyear');
        if (row) row.classList.remove('highlight');
        const hint = document.getElementById('hint-start-er');
        if (hint) hint.style.display = '';
      }
    }

    // Update step counter for the previous step
    if (prev.startsWith('step-er-') || prev === 'step-home-er') {
      erUpdateCounter(prev);
    } else {
      updateCounter(prev);
    }

    // Update panel (deduplication guard in updatePanel prevents double-push)
    const d = PHASE_DATA[prev];
    if (d) {
      _currentDpStep = prev;
      var flowNameEl = document.getElementById('dp-flow-name');
      if (flowNameEl) flowNameEl.textContent = FLOW_NAMES[d.flow] || ('Flow ' + d.flow);
      document.getElementById('dp-phase').textContent = 'PHASE ' + d.phase + ' OF ' + d.total + ' · ' + d.section;
      document.getElementById('dp-title').textContent = d.title;
      document.getElementById('dp-desc').textContent = d.desc;
      document.getElementById('dp-cta-text').innerHTML = d.cta;
      const prog = document.getElementById('dp-progress'); prog.innerHTML = '';
      for (let i = 1; i <= d.total; i++) {
        const seg = document.createElement('div');
        seg.className = 'dp-seg' + (i < d.phase ? ' done' : i === d.phase ? ' active' : '');
        prog.appendChild(seg);
      }
    }

    // Scroll to the restored step
    if (prevEl) prevEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  let _currentDpStep = 'step-home';

  function dpClickBtn(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.style.transition = 'box-shadow 0.2s';
    el.style.boxShadow = '0 0 0 3px #C479E3';
    setTimeout(() => { el.style.boxShadow = ''; el.click(); }, 400);
  }

  function dpNextOppType() {
    // Auto-check "Add On" if nothing is checked, then submit
    const addon = document.getElementById('opt-addon');
    const renewal = document.getElementById('opt-renewal');
    if (addon && !addon.checked && (!renewal || !renewal.checked)) {
      addon.checked = true;
      addon.dispatchEvent(new Event('change'));
      // Animate the label highlight
      const label = document.getElementById('opt-addon-label');
      if (label) {
        label.style.transition = 'background 0.3s';
        label.style.background = '#E6F5EE';
        setTimeout(() => { label.style.background = ''; }, 800);
      }
    }
    setTimeout(() => {
      const submitBtn = document.querySelector('#step-opp-type .btn.primary');
      dpClickBtn(submitBtn);
    }, 600);
  }

  function dpNextRenewalType() {
    // Auto-select "Straight renewal" if nothing chosen, then click Confirm
    const radios = document.querySelectorAll('input[name="renewal-type"]');
    const anyChecked = [...radios].some(r => r.checked);
    if (!anyChecked && radios.length) {
      radios[0].checked = true;
      radios[0].dispatchEvent(new Event('change'));
      const label = radios[0].closest('label');
      if (label) {
        label.style.transition = 'background 0.3s';
        label.style.background = '#E8F4FF';
        setTimeout(() => { label.style.background = ''; }, 800);
      }
    }
    setTimeout(() => {
      dpClickBtn(document.getElementById('btn-submit-renewal-type'));
    }, 600);
  }

  function dpNextErTerms() {
    // Auto-check all enabled term checkboxes, then click Submit
    ['er-chk-quote-terms', 'er-chk-product-terms', 'er-chk-billing-terms'].forEach(id => {
      const cb = document.getElementById(id);
      if (cb && !cb.checked) {
        cb.checked = true;
        cb.dispatchEvent(new Event('change'));
      }
    });
    // Trigger the enable logic
    const updateFn = window.erUpdateTermsSubmit;
    if (typeof updateFn === 'function') updateFn();
    setTimeout(() => {
      dpClickBtn(document.getElementById('er-btn-build-terms'));
    }, 600);
  }

  function dpNextNbNextAction() {
    const deckRadio = document.querySelector('input[name="nb-next-action"][value="deck"]');
    if (deckRadio && !deckRadio.disabled) deckRadio.checked = true;
    setTimeout(() => {
      dpClickBtn(document.getElementById('nb-btn-next-action-continue'));
    }, 300);
  }

  function dpLaunchNewBusiness() {
    openOppPanel(null);
    setTimeout(function() {
      dpClickBtn(document.getElementById('btn-opp-panel-prepare'));
    }, 600);
  }

  function dpRestart() {
    restart();
  }

  function dpNext() {
    const d = PHASE_DATA[_currentDpStep];
    if (d && d.nextFn && typeof window[d.nextFn] === 'function') {
      window[d.nextFn]();
      return;
    }
    if (d && d.nextTarget) {
      dpClickBtn(document.getElementById(d.nextTarget));
      return;
    }
    // Fallback: generic text match
    const cta = document.getElementById('dp-cta-text');
    if (!cta) return;
    const strongEl = cta.querySelector('strong');
    if (!strongEl) return;
    const targetText = strongEl.textContent.trim().toLowerCase().replace(/\s*→$/, '').trim();
    const allBtns = [...document.querySelectorAll('button:not([disabled])')];
    const match = allBtns.find(b => {
      const t = b.textContent.trim().toLowerCase().replace(/\s*→$/, '').trim();
      if (!t) return false;
      return t.includes(targetText) || targetText.includes(t.substring(0, Math.min(t.length, 14)));
    });
    dpClickBtn(match);
  }

  // Hook panel updates into existing step functions
  const _origUpdateCounter = updateCounter;
  updateCounter = function(activeId) {
    _origUpdateCounter(activeId);
    updatePanel(activeId);
  };
  const _origErUpdateCounter = erUpdateCounter;
  erUpdateCounter = function(id) {
    _origErUpdateCounter(id);
    updatePanel(id);
  };
  const _origNbUpdateCounter = nbUpdateCounter;
  nbUpdateCounter = function(id) {
    _origNbUpdateCounter(id);
    updatePanel(id);
  };

  // Init panel on load — pick the home step for whichever flow launched
  if (activeFlow === '02') {
    updatePanel('nb-step-home');
  } else if (activeFlow === '03') {
    updatePanel('step-home-er');
  } else {
    updatePanel('step-home');
  }
