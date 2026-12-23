/* ==========================================================================
   PharmaGo — Logique Mes Réservations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { store, mountShell, reservationBadge, escapeHtml, t } = window.PharmaGo;

  mountShell({ active: 'reservations' });

  let tab = 'active';
  const tabActive = document.getElementById('tab-active');
  const tabHistory = document.getElementById('tab-history');
  const listEl = document.getElementById('reservations-list');

  function render() {
    const all = store.get().reservations;
    const isActiveTab = tab === 'active';
    const activeItems = all.filter((r) => ['pending', 'confirmed', 'ready'].includes(r.status));
    const historyItems = all.filter((r) => !['pending', 'confirmed', 'ready'].includes(r.status));
    const list = isActiveTab ? activeItems : historyItems;

    tabActive.textContent = `En cours (${activeItems.length})`;
    tabHistory.textContent = `Historique (${historyItems.length})`;
    tabActive.classList.toggle('is-active', isActiveTab);
    tabActive.setAttribute('aria-selected', String(isActiveTab));
    tabHistory.classList.toggle('is-active', !isActiveTab);
    tabHistory.setAttribute('aria-selected', String(!isActiveTab));

    if (!list.length) {
      listEl.innerHTML = `
        <div class="card empty-state" style="grid-column:1 / -1;">
          <span class="empty-state-icon"><span class="icon icon-lg">receipt_long</span></span>
          <h2 class="t-title">${isActiveTab ? 'Aucune réservation en cours' : 'Historique vide'}</h2>
          <p class="t-label-md t-secondary">Recherchez un médicament pour créer une réservation gratuite au comptoir.</p>
          <a href="recherche.html" class="btn btn-primary btn-sm">Rechercher un médicament</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = list.map((r) => {
      const meds = r.items.map((i) => i.name).join(' · ');
      const metaLine = isActiveTab
        ? (r.pickupUntil ? `Retrait avant ${r.pickupUntil}` : `Envoyée ${r.createdAt}`)
        : `${r.reason ? `${r.reason} · ` : ''}${r.dateLabel}`;
      const ctaLabel = r.status === 'confirmed' || r.status === 'ready' ? t('action.see_qr') : 'Détails';

      return `
        <a href="confirmation.html?id=${encodeURIComponent(r.id)}" class="card card-interactive stack-sm">
          <div class="flex-between" style="align-items:flex-start;">
            <div class="stack-sm" style="gap:4px;min-width:0;">
              <h2 class="t-title">${escapeHtml(r.pharmacyName)}</h2>
              <p class="t-label-md t-secondary">${escapeHtml(meds)}</p>
            </div>
            ${reservationBadge(r.status)}
          </div>
          <hr class="card-divider" style="margin:6px 0;" />
          <div class="flex-between">
            <span class="t-label-sm t-muted tabular-nums">${escapeHtml(metaLine)}</span>
            <span class="section-link">
              <span>${escapeHtml(ctaLabel)}</span>
              <span class="icon icon-sm icon-flip-rtl">arrow_forward</span>
            </span>
          </div>
        </a>
      `;
    }).join('');
  }

  tabActive.addEventListener('click', () => { tab = 'active'; render(); });
  tabHistory.addEventListener('click', () => { tab = 'history'; render(); });
  window.PharmaGo.onLangChange = () => render();

  render();
});
