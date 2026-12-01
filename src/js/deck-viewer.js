// ============================================================
// deck-viewer.js — 6-slide proposal deck: view, download PDF,
// share in Slack, email. Opened by the "Open deck →" buttons.
// ============================================================

(function () {
  const SLIDE_W = 960;
  const SLIDE_H = 540;
  const FILE_NAME = 'Ascension-Health-Alliance-Proposal.pdf';
  const PDF_LIBS = [
    'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
    'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'
  ];
  const SHARE_PEOPLE = [
    { name: 'Alex Chen',    role: 'Manager',               initials: 'AC', color: '#E8912D', checked: true  },
    { name: 'Rachel Park',  role: 'Sales Cloud Specialist', initials: 'RP', color: '#1164A3', checked: true  },
    { name: 'David Kim',    role: 'Renewals Manager',      initials: 'DK', color: '#007A5A', checked: false },
    { name: 'Maria Torres', role: 'Core AE',               initials: 'MT', color: '#611F69', checked: false }
  ];

  let slides = [];
  let current = 0;

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

  function readDraft(prefix) {
    const val = id => (document.getElementById(prefix + id) || {}).value || '';
    const scenarioTexts = Array.from(document.querySelectorAll('#' + prefix + 'deck-scenarios .deck-textarea')).map(t => t.value);
    return {
      objectives: val('deck-objectives-text'),
      challenges: val('deck-challenges-text'),
      scenarioTexts
    };
  }

  // ── Slide templates ─────────────────────────────────────
  function frame(n, eyebrow, title, inner) {
    const acct = window.DEMO_ACCOUNT || {};
    const ae = (acct.ae && acct.ae.fullName) || 'Account Executive';
    return `
      <div class="dv-slide">
        <div class="dv-slide-bar"></div>
        <div class="dv-slide-head">
          <span>${esc(acct.companyName || 'Ascension Health Alliance')} · Proposal</span>
          <span>${String(n).padStart(2, '0')} / 06</span>
        </div>
        <div class="dv-slide-eyebrow">${eyebrow}</div>
        <div class="dv-slide-title">${title}</div>
        <div class="dv-slide-content">${inner}</div>
        <div class="dv-slide-foot">
          <span>Prepared by ${esc(ae)} · Salesforce</span>
          <span>Confidential</span>
        </div>
      </div>`;
  }

  function stats(items) {
    return `<div class="dv-stats">${items.map(([v, l]) =>
      `<div class="dv-stat"><div class="dv-stat-v">${v}</div><div class="dv-stat-l">${l}</div></div>`).join('')}</div>`;
  }

  function scenarioSlide(n, s, narrative) {
    const rows = s.products.map(p => `
      <tr><td>${esc(p.name)}</td><td>${p.qty}</td><td>${money(p.salesPrice)}</td><td>${p.discount}%</td><td>${money(p.total)}</td></tr>`).join('');
    const badge = s.isRecommended ? '<span class="dv-badge">★ Recommended</span>' : '';
    return frame(n,
      `${String(n).padStart(2, '0')} · ${esc(s.label)} ${badge}`,
      esc(s.name),
      `<div class="dv-scn">
        <div class="dv-scn-main">
          <div class="dv-scn-price">${esc(s.totalPrice)} <span>${esc(s.term)} · ${esc(s.blendedDiscount)} blended discount</span></div>
          <p class="dv-body">${esc(narrative || s.punchline)}</p>
          <table class="dv-table">
            <thead><tr><th>Product</th><th>Qty</th><th>${s.term === '12 mo' ? 'Unit price' : 'Unit / yr'}</th><th>Disc.</th><th>Total</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="dv-scn-side">
          <div class="dv-kv"><div>Win rate</div><b>${esc(s.winRate)}</b></div>
          <div class="dv-kv"><div>ACV impact</div><b>${esc(s.acvDisplay.replace('ACV ', ''))}</b></div>
          <div class="dv-kv"><div>Approval</div><b>${esc(s.approvalLabel.replace(/^[✓⚠]\s*/, ''))}</b></div>
          <div class="dv-kv"><div>Sales angle</div><p>${esc(s.intel.salesAngle)}</p></div>
        </div>
      </div>`);
  }

  function buildSlides(prefix) {
    const d = readDraft(prefix);
    const scn = window.DEMO_SCENARIOS || [];
    const rec = scn.find(s => s.isRecommended) || scn[0];
    return [
      frame(1, '01 · Objectives', 'What Ascension is trying to achieve',
        `<p class="dv-body dv-lead">${esc(d.objectives)}</p>` +
        stats([['91', 'Hospitals'], ['300+', 'AmSurg surgery centres'], ['Nov', 'Board QBR deadline']])),
      frame(2, '02 · Challenges', "What's standing in the way",
        `<p class="dv-body dv-lead">${esc(d.challenges)}</p>` +
        stats([['45%', 'First-touch failure rate'], ['Legacy', 'IVR contact centre'], ['12 mo', 'To prove platform value']])),
      ...scn.map((s, i) => scenarioSlide(i + 3, s, d.scenarioTexts[i])),
      frame(6, '06 · Next Steps', 'Path to signature',
        `<ol class="dv-steps">
          <li><b>Align on ${esc(rec.label)} — ${esc(rec.name)}</b><span>Review with Eduardo Conrado ahead of the November QBR board presentation.</span></li>
          <li><b>Secure internal approval</b><span>${esc(rec.approvalLabel.replace(/^[✓⚠]\s*/, ''))} for ${esc(rec.blendedDiscount)} blended discount.</span></li>
          <li><b>Finalise quote &amp; order form</b><span>Lock pricing at ${esc(rec.totalPrice)} for a ${esc(rec.term)} term.</span></li>
          <li><b>Kick off implementation planning</b><span>Scope AmSurg facility onboarding and contact centre rollout.</span></li>
        </ol>`)
    ];
  }

  // ── Viewer ──────────────────────────────────────────────
  function ensureDom() {
    if (document.getElementById('dv-overlay')) return;
    const el = document.createElement('div');
    el.id = 'dv-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = `
      <div class="dv-top">
        <div class="dv-file">
          <span class="dv-pdf-icon">PDF</span>
          <div><div class="dv-file-name">${FILE_NAME}</div><div class="dv-file-meta">6 pages · Generated by Signals</div></div>
        </div>
        <div class="dv-actions">
          <button class="btn ghost" id="dv-download">⬇ Download</button>
          <button class="btn ghost" id="dv-share-btn">Share</button>
          <button class="btn ghost" id="dv-email-btn">✉ Email</button>
          <button class="dv-close" id="dv-close" aria-label="Close">✕</button>
        </div>
      </div>
      <div class="dv-main">
        <div class="dv-thumbs" id="dv-thumbs"></div>
        <div class="dv-stage" id="dv-stage">
          <button class="dv-nav dv-prev" id="dv-prev" aria-label="Previous slide">‹</button>
          <div class="dv-slide-holder" id="dv-holder"></div>
          <button class="dv-nav dv-next" id="dv-next" aria-label="Next slide">›</button>
          <div class="dv-pager" id="dv-pager"></div>
        </div>
        <div class="dv-drawer" id="dv-drawer"></div>
      </div>
      <div class="dv-toast" id="dv-toast"></div>`;
    document.body.appendChild(el);

    el.querySelector('#dv-close').onclick = closeDeckViewer;
    el.querySelector('#dv-prev').onclick = () => go(current - 1);
    el.querySelector('#dv-next').onclick = () => go(current + 1);
    el.querySelector('#dv-download').onclick = e => downloadPdf(e.currentTarget);
    el.querySelector('#dv-share-btn').onclick = () => openDrawer('share');
    el.querySelector('#dv-email-btn').onclick = () => openDrawer('email');
    window.addEventListener('resize', fit);
    document.addEventListener('keydown', e => {
      if (!el.classList.contains('open')) return;
      const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        if (el.querySelector('#dv-drawer').classList.contains('open')) closeDrawer(); else closeDeckViewer();
      } else if (!typing && e.key === 'ArrowRight') go(current + 1);
      else if (!typing && e.key === 'ArrowLeft') go(current - 1);
    }, true);
  }

  function render() {
    document.getElementById('dv-thumbs').innerHTML = slides.map((s, i) => `
      <button class="dv-thumb${i === current ? ' active' : ''}" data-i="${i}">
        <span class="dv-thumb-n">${i + 1}</span>
        <div class="dv-thumb-frame"><div class="dv-thumb-inner">${s}</div></div>
      </button>`).join('');
    document.querySelectorAll('.dv-thumb').forEach(b => b.onclick = () => go(+b.dataset.i));
    go(current);
  }

  function go(i) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    document.getElementById('dv-holder').innerHTML = slides[current];
    document.getElementById('dv-pager').textContent = `Page ${current + 1} of ${slides.length}`;
    document.getElementById('dv-prev').disabled = current === 0;
    document.getElementById('dv-next').disabled = current === slides.length - 1;
    document.querySelectorAll('.dv-thumb').forEach((b, idx) => b.classList.toggle('active', idx === current));
    const active = document.querySelector('.dv-thumb.active');
    if (active) active.scrollIntoView({ block: 'nearest' });
    fit();
  }

  function fit() {
    const stage = document.getElementById('dv-stage');
    const holder = document.getElementById('dv-holder');
    if (!stage || !holder) return;
    const scale = Math.min((stage.clientWidth - 120) / SLIDE_W, (stage.clientHeight - 70) / SLIDE_H);
    holder.style.transform = `scale(${Math.max(scale, 0.2)})`;
  }

  function openDeckViewer(prefix) {
    ensureDom();
    slides = buildSlides(prefix || '');
    current = 0;
    closeDrawer();
    document.getElementById('dv-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    render();
  }

  function closeDeckViewer() {
    const el = document.getElementById('dv-overlay');
    if (el) el.classList.remove('open');
    document.body.style.overflow = '';
  }

  function toast(msg) {
    const t = document.getElementById('dv-toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // ── PDF download ────────────────────────────────────────
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  async function downloadPdf(btn) {
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ Preparing PDF…';
    const stash = document.createElement('div');
    stash.className = 'dv-render-stash';
    stash.innerHTML = slides.join('');
    document.body.appendChild(stash);
    try {
      for (const src of PDF_LIBS) await loadScript(src);
      const pdf = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'px', format: [SLIDE_W, SLIDE_H], hotfixes: ['px_scaling'] });
      const nodes = stash.querySelectorAll('.dv-slide');
      for (let i = 0; i < nodes.length; i++) {
        const canvas = await window.html2canvas(nodes[i], { scale: 2, backgroundColor: '#ffffff', logging: false });
        if (i > 0) pdf.addPage([SLIDE_W, SLIDE_H], 'landscape');
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, SLIDE_W, SLIDE_H);
      }
      pdf.save(FILE_NAME);
      toast('Downloaded ' + FILE_NAME);
    } catch (err) {
      console.error(err);
      toast('Could not generate the PDF — check your internet connection.');
    } finally {
      stash.remove();
      btn.disabled = false;
      btn.textContent = label;
    }
  }

  // ── Share / Email drawer ────────────────────────────────
  function attachmentChip() {
    return `<div class="dv-attach"><span class="dv-pdf-icon sm">PDF</span><div><b>${FILE_NAME}</b><div>6 pages</div></div></div>`;
  }

  function openDrawer(kind) {
    const d = document.getElementById('dv-drawer');
    const acct = window.DEMO_ACCOUNT || {};
    const company = acct.companyName || 'Ascension Health Alliance';
    if (kind === 'share') {
      d.innerHTML = `
        <div class="dv-drawer-head"><b>Share in Slack</b><button class="dv-close sm" data-close>✕</button></div>
        <div class="dv-drawer-body">
          <label class="dv-label">People</label>
          ${SHARE_PEOPLE.map((p, i) => `
            <label class="dv-person">
              <input type="checkbox" data-p="${i}" ${p.checked ? 'checked' : ''} />
              <span class="dv-avatar" style="background:${p.color}">${p.initials}</span>
              <span><b>${p.name}</b><small>${p.role}</small></span>
            </label>`).join('')}
          <label class="dv-label">Message</label>
          <textarea class="dv-input" id="dv-share-msg" rows="4">Here's the proposal deck for ${esc(company)} — 6 slides covering objectives, challenges, all three pricing scenarios and next steps. Would love your feedback before I send it to the customer.</textarea>
          ${attachmentChip()}
          <button class="dv-link-btn" id="dv-copy-link">🔗 Copy link</button>
        </div>
        <div class="dv-drawer-foot">
          <button class="btn ghost" data-close>Cancel</button>
          <button class="btn primary" id="dv-share-send">Share</button>
        </div>`;
      d.querySelector('#dv-copy-link').onclick = () => {
        const link = 'https://salesforce.enterprise.slack.com/files/deck/ascension-proposal';
        (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).catch(() => {});
        toast('Link copied to clipboard');
      };
      d.querySelector('#dv-share-send').onclick = () => {
        const names = Array.from(d.querySelectorAll('[data-p]:checked')).map(c => SHARE_PEOPLE[+c.dataset.p].name);
        if (!names.length) { toast('Pick at least one person to share with'); return; }
        closeDrawer();
        toast('Deck shared with ' + names.join(', ') + ' in Slack');
      };
    } else {
      d.innerHTML = `
        <div class="dv-drawer-head"><b>Email deck</b><button class="dv-close sm" data-close>✕</button></div>
        <div class="dv-drawer-body">
          <label class="dv-label">To</label>
          <input class="dv-input" id="dv-email-to" value="eduardo.conrado@ascension.org" />
          <label class="dv-label">Cc</label>
          <input class="dv-input" id="dv-email-cc" placeholder="Add people" />
          <label class="dv-label">Subject</label>
          <input class="dv-input" id="dv-email-subject" value="${esc(company)} — Salesforce Proposal" />
          <label class="dv-label">Message</label>
          <textarea class="dv-input" rows="7">Hi Eduardo,

Ahead of the November QBR, I've attached our proposal covering your objectives, the challenges we discussed, and three pricing options — including our recommended Health Cloud + Agentforce Voice scenario.

Happy to walk through it this week.

Best,
${esc((acct.ae && acct.ae.fullName) || '')}</textarea>
          ${attachmentChip()}
        </div>
        <div class="dv-drawer-foot">
          <button class="btn ghost" data-close>Cancel</button>
          <button class="btn primary" id="dv-email-send">Send email</button>
        </div>`;
      d.querySelector('#dv-email-send').onclick = () => {
        const to = d.querySelector('#dv-email-to').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+/.test(to)) { toast('Enter a valid email address'); return; }
        closeDrawer();
        toast('Email sent to ' + to + ' with ' + FILE_NAME);
      };
    }
    d.querySelectorAll('[data-close]').forEach(b => b.onclick = closeDrawer);
    d.classList.add('open');
    setTimeout(fit, 220);
  }

  function closeDrawer() {
    const d = document.getElementById('dv-drawer');
    if (!d) return;
    d.classList.remove('open');
    setTimeout(fit, 220);
  }

  window.openDeckViewer = openDeckViewer;
  window.closeDeckViewer = closeDeckViewer;
})();
