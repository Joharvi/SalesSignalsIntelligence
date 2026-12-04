// ============================================================
// slackbot.js — Flow 04: the quoting flow inside a full-screen
// Slackbot experience, opened from the header Slackbot icon or
// the "Ask Slackbot" button. Loads after main.js and hooks into
// its flow switching, restart, and guide panel.
// ============================================================

(function () {
  const FLOW = '04';
  const ICON = 'assets/icons/slackbot-icon.png';
  const APPROVERS = {
    auto: { name: 'Org 62', role: 'Auto-approval', initials: '✓', color: '#007A5A' },
    mgr:  { name: 'Alex Chen', role: 'Manager', initials: 'AC', color: '#E8912D' },
    dd:   { name: 'Priya Anand', role: 'Deal Desk', initials: 'PA', color: '#7C3AED' }
  };

  let runId = 0;
  let picked = null;

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const scenarios = () => window.DEMO_SCENARIOS || [];
  const acct = () => window.DEMO_ACCOUNT || {};
  const inFlow = () => typeof activeFlow !== 'undefined' && activeFlow === FLOW;

  // Timers from a previous run must not fire after a reset
  function later(ms, fn) {
    const id = runId;
    setTimeout(() => { if (id === runId) fn(); }, ms);
  }

  function track(stepId) {
    if (!inFlow()) return;
    updatePanel(stepId);
    const label = $('stepLabel');
    const d = PHASE_DATA[stepId];
    if (label && d) label.textContent = d.title;
  }

  function reveal(id, opts = {}) {
    const el = $(id);
    if (!el) return;
    el.classList.add('visible');
    if (!opts.silent) track(id);
    later(60, () => el.scrollIntoView({ behavior: 'smooth', block: opts.block || 'nearest' }));
    return el;
  }

  function append(html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html.trim();
    Array.from(tpl.content.children).forEach(n => { n.dataset.dyn = '1'; });
    $('sb-tail').before(tpl.content);
  }

  function resetThink(prefix) {
    const t = $(prefix + '-think');
    if (!t) return;
    t.classList.remove('collapsed');
    t.querySelectorAll('li').forEach(li => li.classList.remove('on', 'done'));
    $(prefix + '-answer').classList.remove('show');
  }

  function enable(root) {
    root.querySelectorAll('button').forEach(b => { b.disabled = false; b.style.opacity = ''; });
  }

  function lockActions(btn) {
    const row = btn.closest('.sb-actions, .sb-scn-grid, .sb-chips');
    (row || btn.parentElement).querySelectorAll('button').forEach(b => { b.disabled = true; b.style.opacity = '0.55'; });
  }

  // ── Message templates ──────────────────────────────────
  const user = (id, text) => `
    <div class="msg step sb-msg sb-user" id="${id}"><div class="sb-bubble">${text}</div></div>`;

  const bot = (id, inner) => `
    <div class="msg step sb-msg sb-bot" id="${id}">
      <img class="sb-av" src="${ICON}" alt="Slackbot" />
      <div class="sb-body"><div class="sb-name">Slackbot <span>now</span></div>${inner}</div>
    </div>`;

  const thinking = (id, label, items) => `
    <div class="sb-think" id="${id}-think">
      <div class="sb-think-head" onclick="this.parentElement.classList.toggle('collapsed')">✦ <span>${label}</span></div>
      <ul>${items.map(t => `<li><span class="tick"></span>${t}</li>`).join('')}</ul>
    </div>`;

  function welcomeHTML() {
    const a = acct();
    const first = (a.ae && a.ae.name) || 'there';
    const chips = [
      { id: 'sb-chip-proposal', ico: '💼', title: `Build a pricing proposal for ${a.companyShort || 'Ascension Health'}`, sub: 'CFO requested initial pricing · 12 min ago', featured: true },
      { id: 'sb-chip-pipeline', ico: '📈', title: 'Summarise my pipeline for this week', sub: '4 opportunities need attention' },
      { id: 'sb-chip-renewal', ico: '🔁', title: 'Which renewals are at risk this quarter?', sub: 'Based on usage and support signals' },
      { id: 'sb-chip-prep', ico: '🗓️', title: 'Prep me for my 2pm call with Aster Health', sub: 'Pull notes, contacts, and open items' }
    ];
    return `
      <div class="step sb-welcome" id="sb-step-welcome">
        <img src="${ICON}" alt="Slackbot" />
        <h2>Good morning, ${esc(first)}</h2>
        <p>I can research accounts, build pricing scenarios, and create quotes — all from here.</p>
        <div class="sb-chips">
          ${chips.map(c => `
            <button class="sb-chip${c.featured ? ' featured' : ''}" id="${c.id}" ${c.featured ? 'onclick="sbAskProposal()" style="animation:proposalPulse 1.5s ease-in-out infinite;"' : 'onclick="sbChipNotInDemo(this)"'}>
              <span class="sb-chip-ico">${c.ico}</span><span><b>${esc(c.title)}</b><small>${esc(c.sub)}</small></span>
            </button>`).join('')}
        </div>
      </div>`;
  }

  function researchHTML() {
    const a = acct();
    return bot('sb-step-research', `
      ${thinking('sb-research', 'Researching Ascension Health Alliance…', [
        'Reading opportunity in Org 62 — Digital Transformation',
        'Reviewing Account POV (refreshed Sep 14, 2026)',
        'Scanning ascensionhealth.org and recent news',
        'Checking last 3 call notes and email threads'
      ])}
      <div class="sb-answer" id="sb-research-answer">
        <div class="sb-sources"><span class="sb-source">Org 62</span><span class="sb-source">Account POV</span><span class="sb-source">ascensionhealth.org</span><span class="sb-source">Call notes</span></div>
        <p>Here's what you need to know before pricing <b>${esc(a.companyName)}</b>. The CFO asked for an initial proposal 12 minutes ago, and Eduardo Conrado (CEO) presents the FY27–29 roadmap to the board on November 12.</p>
        <div class="sb-acct">
          <div><b>91 + 300</b><span>Hospitals + AmSurg sites</span></div>
          <div><b>Health Cloud</b><span>Lead product</span></div>
          <div><b>Nov 12</b><span>Board QBR</span></div>
          <div><b>Buyer intent</b><span>Signal strength: high</span></div>
        </div>
        <h4>Top customer challenges</h4>
        <div class="sb-chal">
          <div class="sb-chal-title">1 · Contact center can't scale across 391 locations</div>
          <div class="sb-chal-desc">The AmSurg acquisition added 300 facilities on separate routing and dispatch systems, with no unified view.</div>
          <div class="sb-chal-fit">→ Health Cloud Enterprise unifies patient and ops data from day one</div>
        </div>
        <div class="sb-chal">
          <div class="sb-chal-title">2 · Manual dispatch is blocking a 2.7% workforce cost target</div>
          <div class="sb-chal-desc">The CFO's board mandate can't be met without automating scheduling and care coordination.</div>
          <div class="sb-chal-fit">→ Agentforce Voice (Genesys BYOT) automates patient dispatch</div>
        </div>
        <div class="sb-chal">
          <div class="sb-chal-title">3 · The board wants a multi-year transformation partner</div>
          <div class="sb-chal-desc">A 12-month deal won't anchor the FY27–29 story; Epic and Oracle are in the conversation.</div>
          <div class="sb-chal-fit">→ A 36-month commitment protects against displacement at renewal</div>
        </div>
        <div class="sb-actions">
          <button class="btn primary" id="sb-btn-build-scenarios" onclick="sbBuildScenarios(this)" style="animation:proposalPulse 1.5s ease-in-out infinite;">Build pricing scenarios →</button>
          <button class="btn ghost" onclick="sbNotInDemo(this)">Add context</button>
        </div>
      </div>`);
  }

  function scenarioCard(s) {
    const tierPill = { auto: 'ok', mgr: 'warn', dd: 'dd' }[s.approvalTier] || '';
    return `
      <div class="sb-scn${s.isRecommended ? ' rec' : ''}" id="sb-scn-${s.id}">
        <div class="sb-scn-top"><span>${esc(s.label)}</span>${s.isRecommended ? '<span class="sb-scn-rec">★ Recommended</span>' : ''}</div>
        <div class="sb-scn-name">${esc(s.name)}</div>
        <div class="sb-scn-price">${esc(s.totalPrice)}</div>
        <div class="sb-scn-meta">${esc(s.term)} · ${esc(s.blendedDiscount)} blended discount</div>
        <div class="sb-scn-pills">
          <span class="sb-pill ${tierPill}">${esc(s.approvalLabel.replace(/^[✓⚠]\s*/, ''))}</span>
          <span class="sb-pill">Win ${esc(s.winRate)}</span>
        </div>
        <div class="sb-scn-actions">
          <button class="btn ghost" onclick="sbOpenScenario('${s.id}')"${s.isRecommended ? ' style="animation:proposalPulse 1.5s ease-in-out infinite;"' : ''}>Details</button>
          <button class="btn primary" id="sb-select-${s.id}" onclick="sbSelectScenario('${s.id}', this)">Select</button>
        </div>
      </div>`;
  }

  function scenariosHTML() {
    return user('sb-step-ask-scenarios', 'Build pricing scenarios') + bot('sb-step-scenarios', `
      ${thinking('sb-scenarios', 'Modelling scenarios…', [
        'Matching challenges to products and SKUs',
        'Benchmarking against 3 comparable won healthcare deals',
        'Checking discount bands against approval tiers'
      ])}
      <div class="sb-answer" id="sb-scenarios-answer">
        <p>I built three scenarios, ranked by fit with Ascension's challenges. <b>Scenario 2</b> addresses both the contact center and the dispatch cost problem, and stays within your manager's approval threshold.</p>
        <div class="sb-scn-grid">${scenarios().map(scenarioCard).join('')}</div>
      </div>`);
  }

  function shell() {
    const el = document.createElement('div');
    el.className = 'sb-full';
    el.id = 'sb-full';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Slackbot');
    el.innerHTML = `
      <aside class="sb-side">
        <div class="sb-side-head"><img src="${ICON}" alt="" />Slackbot</div>
        <button class="sb-new-chat" onclick="sbNotInDemo(this)">✎ New chat</button>
        <div class="sb-side-label">Today</div>
        <div class="sb-recent active" id="sb-recent-current">New chat</div>
        <div class="sb-side-label">Previous 7 days</div>
        <div class="sb-recent">Aster Health renewal prep</div>
        <div class="sb-recent">Q4 pipeline summary</div>
        <div class="sb-recent">Goodyear early renewal credit</div>
        <div class="sb-recent">Draft follow-up to Riverside</div>
      </aside>
      <section class="sb-main">
        <header class="sb-head">
          <div class="sb-title" id="sb-title">Slackbot <small>· Private to you</small></div>
          <div class="sb-head-actions">
            <button class="sb-icon-btn" title="Share" onclick="sbNotInDemo(this)">⤴</button>
            <button class="sb-icon-btn" title="Close" aria-label="Close Slackbot" onclick="closeSlackbot()">✕</button>
          </div>
        </header>
        <div class="sb-scroll" id="sb-scroll">
          <div class="sb-thread" id="sb-thread"></div>
        </div>
        <div class="sb-composer">
          <div class="sb-composer-box">
            <textarea id="sb-input" rows="1" placeholder="Ask Slackbot anything…"></textarea>
            <div class="sb-composer-bar">
              <div class="sb-composer-tools"><span>＋</span><span>@</span><span>☺</span></div>
              <button class="sb-send" aria-label="Send" onclick="sbSend()">➤</button>
            </div>
          </div>
          <div class="sb-disclaimer">Slackbot can make mistakes. Check important info. · Prototype — all data is fictional.</div>
        </div>
      </section>
      <aside class="sb-canvas" id="sb-canvas">
        <div class="sb-canvas-head"><span id="sb-canvas-title">Scenario</span><button class="sb-icon-btn" aria-label="Close canvas" onclick="sbCloseCanvas()">✕</button></div>
        <div class="sb-canvas-body" id="sb-canvas-body"></div>
        <div class="sb-canvas-foot" id="sb-canvas-foot"></div>
      </aside>`;
    document.querySelector('.main').appendChild(el);

    const input = el.querySelector('#sb-input');
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sbSend(); }
    });
    input.addEventListener('input', () => { input.style.height = 'auto'; input.style.height = input.scrollHeight + 'px'; });
  }

  function resetThread() {
    runId++;
    picked = null;
    $('sb-thread').innerHTML = welcomeHTML() + user('sb-step-ask', '') + researchHTML() + scenariosHTML() + '<div id="sb-tail"></div>';
    $('sb-step-welcome').classList.add('visible');
    $('sb-title').innerHTML = 'Slackbot <small>· Private to you</small>';
    $('sb-recent-current').textContent = 'New chat';
    sbCloseCanvas();
  }

  // ── Thinking → answer animation ────────────────────────
  function think(prefix, done) {
    const items = document.querySelectorAll('#' + prefix + '-think li');
    items.forEach((li, i) => {
      later(i * 520, () => li.classList.add('on'));
      later(i * 520 + 480, () => li.classList.add('done'));
    });
    later(items.length * 520 + 200, () => {
      const t = $(prefix + '-think');
      t.classList.add('collapsed');
      t.querySelector('.sb-think-head span').textContent = `Checked ${items.length} sources`;
      const ans = $(prefix + '-answer');
      ans.classList.add('show');
      later(60, () => ans.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      if (done) done();
    });
  }

  // ── Public actions ─────────────────────────────────────
  function openSlackbot() {
    $('sb-full').classList.add('open');
    if (inFlow() && _currentDpStep === 'sb-step-home') {
      if ($('sb-step-welcome').classList.contains('visible')) track('sb-step-welcome');
    }
    later(80, () => $('sb-input').focus());
  }

  function sbLaunch() {
    if (!inFlow()) switchFlow(FLOW);
    openSlackbot();
  }

  function closeSlackbot() {
    const el = $('sb-full');
    if (el) el.classList.remove('open');
    const btn = $('btn-slackbot-toggle');
    if (btn) btn.classList.remove('active');
  }

  function toggleSlackbot() {
    const el = $('sb-full');
    if (el && el.classList.contains('open')) {
      closeSlackbot();
    } else {
      sbLaunch();
      const btn = $('btn-slackbot-toggle');
      if (btn) btn.classList.add('active');
    }
  }

  function sbAskProposal(text) {
    if ($('sb-step-research').classList.contains('visible')) return;
    const a = acct();
    document.querySelectorAll('.sb-chip').forEach(c => { c.disabled = true; });
    $('sb-step-welcome').classList.remove('visible');
    $('sb-step-ask').querySelector('.sb-bubble').textContent =
      text || `Build a pricing proposal for ${a.companyName} — Digital Transformation`;
    $('sb-step-ask').classList.add('visible');
    $('sb-title').innerHTML = `${esc(a.companyShort || 'Ascension')} pricing proposal <small>· Private to you</small>`;
    $('sb-recent-current').textContent = `${a.companyShort || 'Ascension'} pricing proposal`;
    later(350, () => {
      reveal('sb-step-research', { silent: true });
      think('sb-research', () => track('sb-step-research'));
    });
  }

  function sbBuildScenarios(btn) {
    lockActions(btn);
    reveal('sb-step-ask-scenarios', { silent: true });
    later(300, () => {
      reveal('sb-step-scenarios', { silent: true });
      think('sb-scenarios', () => track('sb-step-scenarios'));
    });
  }

  function sbOpenScenario(id) {
    const s = scenarios().find(x => x.id === id);
    if (!s) return;
    const money = n => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
    $('sb-canvas-title').textContent = `${s.label} · Canvas`;
    $('sb-canvas-body').innerHTML = `
      <h3>${esc(s.name)}</h3>
      <div style="color:var(--slack-text-muted);margin-top:2px;">${esc(s.totalPrice)} · ${esc(s.term)} · ${esc(s.blendedDiscount)} blended discount</div>
      <h5>Why this scenario</h5><p style="margin:0;">${esc(s.punchline)}</p>
      <h5>Products</h5>
      <table><thead><tr><th>Product</th><th>Qty</th><th>Disc.</th><th>Total</th></tr></thead>
        <tbody>${s.products.map(p => `<tr><td>${esc(p.name)}</td><td>${p.qty}</td><td>${p.discount}%</td><td>${money(p.total)}</td></tr>`).join('')}</tbody></table>
      <h5>Challenge it solves</h5><p style="margin:0;">${esc(s.intel.solving)}</p>
      <h5>Sales angle</h5><p style="margin:0;">${esc(s.intel.salesAngle)}</p>
      <h5>Deal health</h5>
      <div class="sb-scn-pills"><span class="sb-pill">${esc(s.approvalLabel.replace(/^[✓⚠]\s*/, ''))}</span><span class="sb-pill">Win ${esc(s.winRate)}</span><span class="sb-pill">${esc(s.simDelta)}</span><span class="sb-pill">${esc(s.acvDisplay)}</span></div>`;
    const selectBtn = $('sb-select-' + id);
    $('sb-canvas-foot').innerHTML = selectBtn && !selectBtn.disabled
      ? `<button class="btn ghost" onclick="sbCloseCanvas()">Close</button><button class="btn primary" style="animation:proposalPulse 1.5s ease-in-out infinite;" onclick="sbCloseCanvas(); sbSelectScenario('${id}', document.getElementById('sb-select-${id}'))">Select this scenario</button>`
      : `<button class="btn ghost" onclick="sbCloseCanvas()">Close</button>`;
    $('sb-canvas').classList.add('open');
  }

  function sbCloseCanvas() {
    const c = $('sb-canvas');
    if (c) c.classList.remove('open');
  }

  function sbSelectScenario(id, btn) {
    const s = scenarios().find(x => x.id === id);
    if (!s || picked) return;
    picked = s;
    if (btn) lockActions(btn);
    $('sb-scn-' + id).classList.add('picked');
    const approver = APPROVERS[s.approvalTier] || APPROVERS.mgr;
    const approvalLine = s.approvalTier === 'auto'
      ? 'It\'s within your auto-approval threshold, so no approval is needed.'
      : `At ${esc(s.blendedDiscount)} blended discount it needs <b>${esc(approver.name)} (${esc(approver.role)})</b> to approve.`;
    append(
      user('sb-step-pick', `Go with ${esc(s.label)} — ${esc(s.name)}`) +
      bot('sb-step-next', `
        <p>Good choice — <b>${esc(s.name)}</b> at <b>${esc(s.totalPrice)}</b>. ${approvalLine}</p>
        <p>What do you want to do next?</p>
        <div class="sb-actions">
          <button class="btn primary" id="sb-btn-deck" onclick="sbGenerateDeck(this)" style="animation:proposalPulse 1.5s ease-in-out infinite;">Generate proposal deck</button>
          <button class="btn ghost" id="sb-btn-approval-direct" onclick="sbStartApproval(this)">Submit for approval</button>
          <button class="btn ghost" id="sb-btn-share" onclick="sbShareManager(this)">Share with Alex for feedback</button>
        </div>`));
    reveal('sb-step-pick', { silent: true });
    later(450, () => reveal('sb-step-next'));
  }

  function sbShareManager(btn) {
    btn.disabled = true; btn.style.opacity = '0.55';
    btn.textContent = '✓ Shared with Alex';
    $('sb-step-next').querySelector('.sb-actions').insertAdjacentHTML('beforebegin',
      `<p style="color:var(--slack-text-muted);font-size:13px;">✓ Sent the scenario to Alex Chen in a DM. I'll let you know when Alex replies.</p>`);
  }

  function sbGenerateDeck(btn) {
    lockActions(btn);
    append(
      user('sb-step-ask-deck', 'Generate the proposal deck') +
      bot('sb-step-deck', `
        ${thinking('sb-deck', 'Building your deck…', [
          'Writing Objectives and Challenges from the Account POV',
          'Laying out all three pricing scenarios',
          'Adding Next Steps for the November QBR'
        ])}
        <div class="sb-answer" id="sb-deck-answer">
          <p>Your proposal deck is ready — 6 slides, with <b>${esc(picked.label)}</b> highlighted in Next Steps.</p>
          <div class="sb-card">
            <div class="sb-card-head">📊 ${esc(acct().companyName)} — Proposal Deck <span class="sb-pill ok">✓ Generated</span></div>
            <div class="sb-fields">
              <div class="k">Slides</div><div>6 · Objectives, Challenges, 3 Scenarios, Next Steps</div>
              <div class="k">Format</div><div>PDF · view, download, share or email</div>
            </div>
          </div>
          <div class="sb-actions">
            <button class="btn ghost" onclick="openDeckViewer('')">Open deck →</button>
            <button class="btn primary" id="sb-btn-submit-approval" onclick="sbStartApproval(this)" style="animation:proposalPulse 1.5s ease-in-out infinite;">Submit for approval →</button>
          </div>
        </div>`));
    reveal('sb-step-ask-deck', { silent: true });
    later(300, () => { reveal('sb-step-deck', { silent: true }); think('sb-deck', () => track('sb-step-deck')); });
  }

  function sbStartApproval(btn) {
    lockActions(btn);
    const s = picked;
    const approver = APPROVERS[s.approvalTier] || APPROVERS.mgr;
    const auto = s.approvalTier === 'auto';
    append(
      user('sb-step-ask-approval', `Submit ${esc(s.label)} for approval`) +
      bot('sb-step-approval', `
        <p>${auto ? 'This scenario is within policy — confirm and I\'ll mark it approved.' : `Here's the approval request I drafted for <b>${esc(approver.name)}</b>. Review it and I'll send it.`}</p>
        <div class="sb-card">
          <div class="sb-card-head">Approval request · DD-2026-04821 <span class="sb-pill ${auto ? 'ok' : 'warn'}">${esc(s.approvalLabel.replace(/^[✓⚠]\s*/, ''))}</span></div>
          <div class="sb-fields">
            <div class="k">Scenario</div><div>${esc(s.label)} — ${esc(s.name)}</div>
            <div class="k">Total</div><div><b>${esc(s.totalPrice)}</b> · ${esc(s.term)}</div>
            <div class="k">Discount</div><div>${esc(s.blendedDiscount)} blended</div>
            <div class="k">Approver</div><div>${esc(approver.name)} · ${esc(approver.role)}</div>
            <div class="k">Justification</div><div>${esc(s.intel.salesAngle)}</div>
          </div>
        </div>
        <div class="sb-actions">
          <button class="btn primary" id="sb-btn-send-approval" onclick="sbSendApproval(this)" style="animation:proposalPulse 1.5s ease-in-out infinite;">${auto ? 'Confirm →' : 'Send for approval →'}</button>
        </div>`));
    reveal('sb-step-ask-approval', { silent: true });
    later(350, () => reveal('sb-step-approval'));
  }

  function sbSendApproval(btn) {
    lockActions(btn);
    btn.textContent = '⏳ Waiting for approval…';
    const s = picked;
    const approver = APPROVERS[s.approvalTier] || APPROVERS.mgr;
    const note = s.approvalTier === 'auto'
      ? 'Within policy — approved automatically.'
      : s.approvalTier === 'dd'
        ? 'Approved. The 22% is justified by the 36-month term and the Epic/Oracle risk. Flag board sign-off with the CFO.'
        : 'Approved — strong fit for the QBR story. Go ahead and get the quote to Maria Chen this week.';
    append( bot('sb-step-approved', `
      <p><b>${esc(s.label)}</b> is approved.</p>
      <div class="sb-card">
        <div class="sb-quote-person">
          <span class="av" style="background:${approver.color}">${approver.initials}</span>
          <div><b>${esc(approver.name)}</b> <span style="color:var(--slack-text-muted);font-size:12px;">${esc(approver.role)} · just now</span><br><i>“${esc(note)}”</i></div>
        </div>
      </div>
      <p style="margin-top:10px;">Want me to create the quote in Org 62 with these line items?</p>
      <div class="sb-actions">
        <button class="btn primary" id="sb-btn-create-quote" onclick="sbCreateQuote(this)" style="animation:proposalPulse 1.5s ease-in-out infinite;">Create quote in Org 62 →</button>
      </div>`));
    later(1600, () => reveal('sb-step-approved'));
  }

  function sbCreateQuote(btn) {
    lockActions(btn);
    const s = picked;
    append(
      user('sb-step-ask-quote', 'Create the quote in Org 62') +
      bot('sb-step-quote', `
        ${thinking('sb-quote', 'Creating quote…', [
          'Copying approved line items to a new quote',
          'Applying billing contact and payment terms',
          'Publishing to Org 62'
        ])}
        <div class="sb-answer" id="sb-quote-answer">
          <p>Done — the quote is published in Org 62 and linked to the opportunity.</p>
          <div class="sb-card">
            <div class="sb-card-head">🧾 Quote Q-2026-04821 <span class="sb-pill ok">✓ Published</span></div>
            <div class="sb-fields">
              <div class="k">Account</div><div>${esc(acct().companyName)}</div>
              <div class="k">Scenario</div><div>${esc(s.label)} — ${esc(s.name)}</div>
              <div class="k">Total</div><div><b>${esc(s.totalPrice)}</b> · ${esc(s.term)}</div>
              <div class="k">Line items</div><div>${s.products.length} products</div>
              <div class="k">Status</div><div>Ready to send to Maria Chen (CFO)</div>
            </div>
          </div>
          <div class="sb-actions">
            <button class="btn ghost" onclick="sbNotInDemo(this)">Open in Org 62 ↗</button>
            <button class="btn ghost" onclick="sbNotInDemo(this)">Draft email to Maria</button>
          </div>
          <div id="sb-flow-end" style="display:none;margin-top:20px;padding:16px 20px;background:#FFFBE6;border:1.5px solid #F0E080;border-radius:8px;display:none;align-items:flex-start;gap:12px;">
            <span style="font-size:20px;flex-shrink:0;">🏁</span>
            <div>
              <div style="font-weight:700;font-size:14px;color:#6B4A00;margin-bottom:4px;">Flow 04 complete</div>
              <div style="font-size:13px;color:#7A5500;line-height:1.5;">Jordan went from "what's urgent?" to a published Org 62 quote — in one Slackbot conversation, without opening another app.</div>
            </div>
          </div>
        </div>`));
    reveal('sb-step-ask-quote', { silent: true });
    later(300, () => {
      reveal('sb-step-quote', { silent: true });
      think('sb-quote', () => {
        track('sb-step-quote');
        later(400, () => {
          const el = document.getElementById('sb-flow-end');
          if (el) { el.style.display = 'flex'; el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
        });
      });
    });
  }

  function sbSend() {
    const input = $('sb-input');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    input.style.height = 'auto';
    if ($('sb-step-welcome').classList.contains('visible')) {
      sbAskProposal(text);
      return;
    }
    const n = Date.now();
    append(
      user('sb-free-u-' + n, esc(text)) +
      bot('sb-free-b-' + n, '<p>In this prototype I can only follow the guided proposal flow — use the buttons in the conversation, or click <b>Next</b> in the guide panel.</p>'));
    reveal('sb-free-u-' + n, { silent: true });
    later(400, () => reveal('sb-free-b-' + n, { silent: true }));
  }

  function sbNotInDemo(btn) {
    const old = btn.innerHTML;
    btn.innerHTML = 'Not in this demo';
    setTimeout(() => { btn.innerHTML = old; }, 1200);
  }

  function sbChipNotInDemo(chip) {
    const b = chip.querySelector('b');
    const old = b.textContent;
    b.textContent = 'Not in this demo — try the Ascension proposal';
    setTimeout(() => { b.textContent = old; }, 1400);
  }

  function sbRestart() {
    restart();
  }

  // ── Hooks into main.js ─────────────────────────────────
  window.FLOW_NAMES = window.FLOW_NAMES || {};
  FLOW_NAMES[FLOW] = 'Flow 04 · Slackbot';

  const _restart = restart;
  restart = function () {
    _restart();
    closeSlackbot();
    resetThread();
    if (inFlow()) {
      _stepHistory = ['sb-step-home'];
      updatePanel('sb-step-home');
    }
  };

  const HOME_STEP = { '01': 'step-home', '02': 'step-home-er', '03': 'nb-step-home' };
  const _switchFlow = switchFlow;
  switchFlow = function (flow) {
    if (activeFlow === flow) return;
    const leaving = inFlow();
    _switchFlow(flow);
    if (leaving && HOME_STEP[flow]) { _stepHistory = [HOME_STEP[flow]]; updatePanel(HOME_STEP[flow]); }
    const btn = $('btn-flow-04');
    if (btn) btn.classList.toggle('active', flow === FLOW);
    if (flow === FLOW) {
      _stepHistory = ['sb-step-home'];
      updatePanel('sb-step-home');
      $('stepLabel').textContent = 'Open Slackbot';
    }
  };

  const _dpBack = dpBack;
  dpBack = function () {
    _dpBack();
    if (!inFlow()) return;
    if (_currentDpStep === 'sb-step-home') { closeSlackbot(); resetThread(); return; }
    if (_currentDpStep === 'sb-step-welcome') { resetThread(); return; }
    const cur = $(_currentDpStep);
    if (!cur) return;
    document.querySelectorAll('#sb-thread [data-dyn]').forEach(n => {
      if (cur.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING) n.remove();
    });
    enable(cur);
    if (_currentDpStep === 'sb-step-research') resetThink('sb-scenarios');
    if (['sb-step-research', 'sb-step-scenarios'].includes(_currentDpStep)) {
      picked = null;
      document.querySelectorAll('.sb-scn').forEach(c => c.classList.remove('picked'));
      enable($('sb-step-scenarios'));
    }
  };

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !$('sb-full').classList.contains('open')) return;
    const dv = $('dv-overlay');
    if (dv && dv.classList.contains('open')) return;
    if ($('sb-canvas').classList.contains('open')) sbCloseCanvas(); else closeSlackbot();
    e.stopImmediatePropagation();
  }, true);

  Object.assign(window, {
    sbLaunch, openSlackbot, closeSlackbot, toggleSlackbot, sbAskProposal, sbBuildScenarios, sbOpenScenario, sbCloseCanvas,
    sbSelectScenario, sbShareManager, sbGenerateDeck, sbStartApproval, sbSendApproval, sbCreateQuote,
    sbSend, sbNotInDemo, sbChipNotInDemo, sbRestart
  });

  shell();
  resetThread();

  if (new URLSearchParams(window.location.search).get('flow') === FLOW) {
    activeFlow = '';
    switchFlow(FLOW);
  }
})();
