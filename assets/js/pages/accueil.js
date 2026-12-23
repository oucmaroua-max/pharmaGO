/* ==========================================================================
   PharmaGo — Logique Accueil Patient
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { store, DATA, mountShell, reservationBadge, escapeHtml, t } = window.PharmaGo;

  mountShell({ active: 'home' });

  const state = store.get();
  document.getElementById('user-location').textContent = state.user.location;
  document.getElementById('user-firstname').textContent = state.user.firstName || state.user.name.split(/\s+/)[0];

  const unread = store.unreadCount();
  const notifDot = document.getElementById('home-notif-dot');
  if (unread > 0) notifDot.hidden = false;

  const extraBen = Math.max(0, state.beneficiaries.length - 1);
  document.getElementById('home-chifa-summary').textContent =
    `Assuré principal + ${extraBen} ayant${extraBen > 1 ? 's' : ''} droit · Simulation`;

  /* Recherche vers recherche.html */
  document.getElementById('home-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('home-search-input').value.trim();
    const target = q ? `recherche.html?q=${encodeURIComponent(q)}` : 'recherche.html';
    window.location.href = target;
  });

  /* Réservation en cours */
  const resSlot = document.getElementById('active-reservation-slot');
  const activeRes = state.reservations.find((r) => ['confirmed', 'ready', 'pending'].includes(r.status));

  if (activeRes) {
    const itemsText = activeRes.items.map((i) => i.name).join(' · ');
    resSlot.innerHTML = `
      <div class="card">
        <div class="flex-between" style="align-items:flex-start;">
          <div class="stack-sm" style="min-width:0;">
            <a href="pharmacie.html?id=${encodeURIComponent(activeRes.pharmacyId)}" class="t-title" style="color:var(--color-text);">${escapeHtml(activeRes.pharmacyName)}</a>
            <p class="t-label-md t-secondary">${escapeHtml(itemsText)}</p>
          </div>
          ${reservationBadge(activeRes.status)}
        </div>
        <hr class="card-divider" />
        <div class="flex-between" style="flex-wrap:wrap;gap:var(--space-3);">
          <div class="flex-center t-label-md tabular-nums">
            <span class="icon icon-md" style="color:var(--color-sage);">schedule</span>
            <span>${activeRes.pickupUntil ? `Retrait avant <strong>${escapeHtml(activeRes.pickupUntil)}</strong>` : escapeHtml(activeRes.createdAt)}</span>
          </div>
          <a href="confirmation.html?id=${encodeURIComponent(activeRes.id)}" class="btn btn-primary btn-sm" id="home-active-qr-btn">
            <span class="icon icon-sm">qr_code_2</span>
            <span data-i18n="action.see_qr">${t('action.see_qr')}</span>
          </a>
        </div>
      </div>
    `;
  } else {
    resSlot.innerHTML = `
      <div class="card empty-state">
        <span class="empty-state-icon"><span class="icon icon-lg">receipt_long</span></span>
        <p class="t-title">Aucune réservation en cours</p>
        <p class="t-label-md t-secondary">Recherchez un médicament pour réserver au comptoir.</p>
        <a href="recherche.html" class="btn btn-primary btn-sm">Rechercher un médicament</a>
      </div>
    `;
  }

  /* Pharmacies à proximité */
  const nearbyEl = document.getElementById('nearby-pharmacies-list');
  nearbyEl.innerHTML = DATA.pharmacies.slice(0, 3).map((ph) => {
    const statusHtml = ph.isOpen
      ? `<span class="badge badge-available"><span class="icon icon-sm">check_circle</span><span>${t('status.open')}</span></span>`
      : `<span class="badge badge-out-soft"><span class="icon icon-sm">schedule</span><span>${t('status.closed')}</span></span>`;
    return `
      <a href="pharmacie.html?id=${encodeURIComponent(ph.id)}" class="card card-interactive pharmacy-row">
        <div class="stack-sm" style="gap:4px;min-width:0;">
          <div class="flex-center" style="flex-wrap:wrap;">
            <span class="t-title">${escapeHtml(ph.name)}</span>
            ${ph.isOnGuard ? `<span class="badge badge-nude"><span class="icon icon-sm">nights_stay</span><span>${t('status.guard')}</span></span>` : ''}
          </div>
          <span class="t-label-md t-secondary tabular-nums">${escapeHtml(ph.commune)} · ${escapeHtml(ph.distanceLabel)}</span>
        </div>
        ${statusHtml}
      </a>
    `;
  }).join('');
});
