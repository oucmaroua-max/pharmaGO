/* ==========================================================================
   PharmaGo — Logique Pharmacies de garde
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { DATA, mountShell, mapsUrl, escapeHtml, t } = window.PharmaGo;

  mountShell({ active: 'guard' });

  const communeSelect = document.getElementById('guard-commune');
  const dateInput = document.getElementById('guard-date');
  const openToggle = document.getElementById('guard-open-toggle');
  const countEl = document.getElementById('guard-count');
  const resultsEl = document.getElementById('guard-results');

  let onlyOpen = true;
  dateInput.value = new Date().toISOString().split('T')[0];

  function render() {
    const commune = communeSelect.value;
    const list = DATA.pharmacies.filter((ph) => {
      if (!ph.isOnGuard) return false;
      if (commune !== 'all' && ph.commune !== commune) return false;
      if (onlyOpen && !ph.isOpen) return false;
      return true;
    });

    countEl.textContent = `${list.length} officine${list.length > 1 ? 's' : ''} de garde`;

    if (!list.length) {
      resultsEl.innerHTML = `
        <div class="card empty-state" style="grid-column:1 / -1;">
          <span class="empty-state-icon"><span class="icon icon-lg">nights_stay</span></span>
          <h2 class="t-title">Aucune pharmacie de garde dans cette commune</h2>
          <p class="t-label-md t-secondary">Sélectionnez « Toutes les communes » pour voir les officines ouvertes à proximité.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="guard-show-all">Afficher toutes les communes</button>
        </div>
      `;
      document.getElementById('guard-show-all').addEventListener('click', () => {
        communeSelect.value = 'all';
        render();
      });
      return;
    }

    resultsEl.innerHTML = list.map((ph) => `
      <article class="card stack">
        <div class="flex-between" style="align-items:flex-start;">
          <div class="stack-sm" style="gap:4px;">
            <a href="pharmacie.html?id=${encodeURIComponent(ph.id)}" class="t-title">${escapeHtml(ph.name)}</a>
            <p class="t-label-md t-secondary tabular-nums">${escapeHtml(ph.address)} · ${escapeHtml(ph.distanceLabel)}</p>
          </div>
          <span class="badge badge-nude"><span class="icon icon-sm">nights_stay</span><span>${t('status.guard')}</span></span>
        </div>

        <div class="flex-center t-label-md tabular-nums" style="color:var(--color-primary);font-weight:500;">
          <span class="icon icon-md">schedule</span>
          <span>Garde continue jusqu'à <strong>${escapeHtml(ph.guardUntil)}</strong></span>
        </div>

        <div class="grid-2-fixed">
          <a href="${escapeHtml(ph.telHref)}" class="btn btn-secondary btn-sm">
            <span class="icon icon-sm">call</span>
            <span>${t('action.call')}</span>
          </a>
          <a href="${escapeHtml(mapsUrl(ph))}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            <span class="icon icon-sm">directions</span>
            <span>${t('action.directions')}</span>
          </a>
        </div>
      </article>
    `).join('');
  }

  communeSelect.addEventListener('change', render);
  dateInput.addEventListener('change', render);
  openToggle.addEventListener('click', () => {
    onlyOpen = !onlyOpen;
    openToggle.classList.toggle('is-active', onlyOpen);
    openToggle.setAttribute('aria-pressed', String(onlyOpen));
    render();
  });

  render();
});
