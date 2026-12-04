(function () {
  var f = window.DEMO_FLOWS;
  if (!f) return;

  // ── Helpers ────────────────────────────────────────────────

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function teamMemberHTML(m) {
    return '<div class="team-member">' +
      '<img src="' + m.avatar + '" alt="' + m.name + '" onerror="this.style.display=\'none\'" />' +
      '<div><div class="name">' + m.name + '</div>' +
      '<div class="role">' + m.role + '</div></div>' +
      '</div>';
  }

  // ── Header ─────────────────────────────────────────────────

  function renderHeader() {
    var eyebrow = document.getElementById('lp-eyebrow');
    var title   = document.getElementById('lp-title');
    if (eyebrow) eyebrow.textContent = f.meta.eyebrow;
    if (title)   title.innerHTML = '<span>' + f.meta.title + '</span>';
  }

  // ── Teams ──────────────────────────────────────────────────

  function renderTeam(containerId, members) {
    var c = document.getElementById(containerId);
    if (!c) return;
    c.innerHTML = members.map(teamMemberHTML).join('');
  }

  function renderRoleCard(containerId, members) {
    var c = document.getElementById(containerId);
    if (!c) return;
    var seen = {};
    var roles = [];
    members.forEach(function(m) {
      if (!seen[m.role]) { seen[m.role] = true; roles.push(m.role); }
    });
    c.innerHTML = '<div class="role-card">' +
      roles.map(function(r) { return '<span class="role-tag">' + r + '</span>'; }).join('') +
      '</div>';
  }

  function renderFeedbackLink() {
    var link = document.getElementById('lp-feedback-link');
    if (link) link.href = f.meta.feedbackUrl;
  }

  // ── Comparison ─────────────────────────────────────────────

  function renderComparison() {
    var today = document.getElementById('comparison-today');
    var newCol = document.getElementById('comparison-new');
    if (!today || !newCol) return;

    var c = f.comparison;
    today.innerHTML =
      '<div class="comparison-heading today">' + c.today.heading + '</div>' +
      '<ul>' + c.today.items.map(function(i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';

    newCol.innerHTML =
      '<div class="comparison-heading new">' + c.new.heading + '</div>' +
      '<ul>' + c.new.items.map(function(i) { return '<li>' + i + '</li>'; }).join('') + '</ul>';
  }

  // ── Flow cards ─────────────────────────────────────────────

  function renderFlowCards() {
    var grid = document.getElementById('flow-grid');
    if (!grid) return;
    grid.innerHTML = '';

    f.flows.forEach(function(flow) {
      var card = document.createElement('button');
      card.className = 'flow-card' + (flow.status === 'planned' ? ' disabled' : '');

      var pillHTML = flow.status !== 'ready'
        ? '<span class="status-pill ' + flow.status + '">' + (flow.status === 'wip' ? 'WIP' : 'Planned') + '</span>'
        : '';

      var bottomHTML;
      if (flow.buttons && flow.buttons.length) {
        bottomHTML = '<div class="card-btns">' +
          flow.buttons.map(function(b, i) {
            return '<a class="card-btn' + (i === 0 ? ' card-btn-primary' : ' card-btn-secondary') + '" href="' + b.url + '">' + b.label + '</a>';
          }).join('') +
          '</div>';
      } else {
        bottomHTML = '<div class="card-cta">View demo <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></div>';
      }

      card.innerHTML =
        '<div class="card-top">' +
          '<div class="flow-number">' + flow.number + '</div>' +
          pillHTML +
        '</div>' +
        '<h2>' + flow.name + '</h2>' +
        '<div class="description">' + flow.description + '</div>' +
        bottomHTML;

      if (!(flow.buttons && flow.buttons.length)) {
        card.addEventListener('click', function() { openModal(flow.id); });
      }
      grid.appendChild(card);
    });
  }

  // ── Footer ─────────────────────────────────────────────────

  function renderFooter() {
    var footer = document.getElementById('lp-footer');
    if (footer) footer.textContent = f.meta.footer;
  }

  // ── Modal ──────────────────────────────────────────────────

  var _activeFlowId = null;

  function openModal(flowId) {
    var flow = f.flows.find(function(fl) { return fl.id === flowId; });
    if (!flow) return;
    _activeFlowId = flowId;

    document.getElementById('modal-flow-number').textContent = flow.number;
    document.getElementById('modal-title').textContent = flow.name;
    document.getElementById('modal-tagline').textContent = flow.tagline || '';
    document.getElementById('modal-desc').textContent = flow.description;
    document.getElementById('modal-meta').textContent = 'Estimated time: ' + flow.estimatedTime;

    var phasesEl = document.getElementById('modal-phases');
    phasesEl.innerHTML = flow.phases.map(function(p) {
      return '<div class="modal-phase-row">' +
        '<div class="modal-phase-label">' + p.label + '</div>' +
        '<div class="modal-phase-desc">' + p.desc + '</div>' +
        '</div>';
    }).join('');

    var startBtn = document.getElementById('modal-start-btn');
    if (flow.status === 'wip' || flow.status === 'planned') {
      startBtn.textContent = 'Coming soon';
      startBtn.className = 'modal-btn-start coming-soon';
      startBtn.removeAttribute('href');
    } else {
      startBtn.textContent = 'Start demo →';
      startBtn.className = 'modal-btn-start';
      startBtn.href = 'index.html?flow=' + flow.id;
    }

    document.getElementById('flow-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('flow-modal').classList.remove('open');
    document.body.style.overflow = '';
    _activeFlowId = null;
  }

  // ── Init ───────────────────────────────────────────────────

  function init() {
    renderHeader();
    renderRoleCard('team-idea', f.team.idea);
    renderRoleCard('team-validated', f.team.validated);
    renderTeam('team-design', f.team.design);
    renderFeedbackLink();
    renderComparison();
    renderFlowCards();
    renderFooter();

    // Modal controls
    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-cancel-btn').addEventListener('click', closeModal);
    document.getElementById('flow-modal').addEventListener('click', function(e) {
      if (e.target === this) closeModal();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeModal();
    });

    // Mark landing as visited so index.html can skip the intro modal
    document.getElementById('modal-start-btn').addEventListener('click', function() {
      sessionStorage.setItem('from_landing', '1');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
