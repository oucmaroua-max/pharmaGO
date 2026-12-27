/* ==========================================================================
   PharmaGo — Logique Confirmation & Suivi Réservation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { store, mountShell, reservationBadge, renderQR, formatDA, getParam, mapsUrl, openModal, toast, escapeHtml } = window.PharmaGo;

  mountShell({ active: 'reservations', hideBottomNav: true });

  const state = store.get();
  const reqId = getParam('id', null);
  const res = state.reservations.find((r) => r.id === reqId) || state.reservations[0];

  if (!res) {
    window.location.href = 'reservations.html';
    return;
  }

  const pharmacy = store.getPharmacy(res.pharmacyId);

  function render() {
    const fresh = store.get().reservations.find((r) => r.id === res.id) || res;
    document.getElementById('crumb-res-id').textContent = `#${fresh.id}`;
    document.getElementById('res-id-badge').textContent = `#${fresh.id}`;
    document.getElementById('res-qr-box').innerHTML = renderQR(fresh.qrCode, 148, '#23312A');
    document.getElementById('res-qr-code').textContent = fresh.qrCode;
    document.getElementById('res-status-badge-slot').innerHTML = reservationBadge(fresh.status);

    const phLink = document.getElementById('res-ph-link');
    phLink.textContent = fresh.pharmacyName;
    phLink.href = `pharmacie.html?id=${encodeURIComponent(fresh.pharmacyId)}`;

    const dirBtn = document.getElementById('res-directions-btn');
    dirBtn.href = mapsUrl(pharmacy);
    dirBtn.target = '_blank';
    dirBtn.rel = 'noopener noreferrer';

    document.getElementById('res-items-text').textContent =
      fresh.items.map((i) => `${i.name} (×${i.qty})`).join(' · ');

    const total = fresh.items.reduce((s, i) => s + i.qty * i.price, 0);
    document.getElementById('res-total-text').textContent = formatDA(total);
    document.getElementById('res-ben-text').textContent =
      `Bénéficiaire : ${fresh.beneficiaryName}${fresh.useChifa ? ' · Carte Chifa' : ''}`;

    const pickupBanner = document.getElementById('res-pickup-banner');
    const pickupText = document.getElementById('res-pickup-text');
    if (['pending', 'confirmed', 'ready'].includes(fresh.status) && fresh.pickupUntil) {
      pickupBanner.className = 'info-banner info-banner-sage';
      pickupText.innerHTML = `Retrait avant <strong>${escapeHtml(fresh.pickupUntil)}</strong> ${escapeHtml(fresh.dateLabel.toLowerCase())}`;
    } else {
      pickupBanner.className = 'info-banner info-banner-low';
      pickupText.textContent = fresh.reason || `Statut final : ${fresh.dateLabel}`;
    }

    const steps = [
      { label: 'En attente', meta: fresh.createdAt, icon: 'check', done: true },
      { label: 'Confirmée', meta: fresh.confirmedAt || 'En cours de validation', icon: 'check', done: ['confirmed', 'ready', 'picked_up'].includes(fresh.status), current: fresh.status === 'pending' },
      { label: 'Prête au comptoir', meta: fresh.status === 'ready' ? 'Disponible maintenant' : 'Notification automatique', icon: 'inventory_2', done: ['ready', 'picked_up'].includes(fresh.status), current: fresh.status === 'confirmed' },
      { label: 'Retirée', meta: fresh.status === 'picked_up' ? fresh.dateLabel : 'Au comptoir', icon: 'done_all', done: fresh.status === 'picked_up', current: fresh.status === 'ready' }
    ];

    document.getElementById('res-timeline').innerHTML = steps.map((st, idx) => {
      const cls = st.done ? 'is-done' : st.current ? 'is-current' : '';
      return `
        <div class="timeline-step ${cls}">
          <div class="timeline-rail">
            <span class="timeline-dot"><span class="icon icon-sm">${st.done ? 'check' : st.icon}</span></span>
            ${idx < steps.length - 1 ? '<span class="timeline-line"></span>' : ''}
          </div>
          <div class="timeline-content">
            <div class="t-label-lg">${st.label}</div>
            <div class="t-label-sm t-muted tabular-nums">${escapeHtml(st.meta || '')}</div>
          </div>
        </div>
      `;
    }).join('');

    const cancelBtn = document.getElementById('res-cancel-btn');
    cancelBtn.hidden = !['pending', 'confirmed', 'ready'].includes(fresh.status);
  }

  document.getElementById('res-cancel-btn').addEventListener('click', () => {
    openModal({
      title: 'Annuler la réservation ?',
      bodyHtml: `Voulez-vous vraiment annuler votre réservation <strong>#${escapeHtml(res.id)}</strong> auprès de <strong>${escapeHtml(res.pharmacyName)}</strong> ?`,
      cancelLabel: 'Garder',
      primaryLabel: 'Oui, annuler',
      danger: true,
      onPrimary: () => {
        store.cancelReservation(res.id);
        toast(`Réservation #${res.id} annulée`, 'success');
        render();
      }
    });
  });

  render();
});
