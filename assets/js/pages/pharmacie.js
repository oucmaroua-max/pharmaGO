/* ==========================================================================
   PharmaGo — Logique Fiche Pharmacie
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { DATA, store, mountShell, statusBadge, formatDA, getParam, mapsUrl, escapeHtml, toast, t } = window.PharmaGo;

  mountShell({ active: 'search', stickyBar: true });

  const pharmacyId = getParam('id', 'el-amel');
  const pharmacy = store.getPharmacy(pharmacyId);
  const highlightMed = getParam('med', null);

  document.title = `${pharmacy.name} — PharmaGo`;

  /* Bouton Favori */
  const bookmarkBtn = document.getElementById('bookmark-btn');
  function syncBookmark() {
    const saved = store.isPharmacySaved(pharmacy.id);
    bookmarkBtn.classList.toggle('is-saved', saved);
    bookmarkBtn.setAttribute('aria-pressed', String(saved));
    bookmarkBtn.querySelector('.icon').textContent = saved ? 'bookmark' : 'bookmark_border';
  }
  bookmarkBtn.addEventListener('click', () => {
    const saved = store.toggleSavedPharmacy(pharmacy.id);
    syncBookmark();
    toast(saved ? `${pharmacy.name} ajoutée à vos favoris` : 'Pharmacie retirée des favoris', 'success');
  });
  syncBookmark();

  /* Fiche identité */
  const openBadge = pharmacy.isOpen
    ? `<span class="badge badge-available"><span class="icon icon-sm">check_circle</span><span>${t('status.open')}</span></span>`
    : `<span class="badge badge-out-soft"><span class="icon icon-sm">schedule</span><span>${t('status.closed')}</span></span>`;

  document.getElementById('pharmacy-info-card').innerHTML = `
    <div class="flex-between" style="align-items:flex-start;">
      <div class="stack-sm" style="gap:4px;">
        <h2 class="t-headline-lg">${escapeHtml(pharmacy.name)}</h2>
        <p class="t-label-md t-secondary tabular-nums">À ${escapeHtml(pharmacy.distanceLabel)} · ${escapeHtml(pharmacy.commune)}</p>
      </div>
      <div class="stack-sm" style="align-items:flex-end;gap:6px;">
        ${openBadge}
        ${pharmacy.isOnGuard ? `<span class="badge badge-nude"><span class="icon icon-sm">nights_stay</span><span>${t('status.guard')}</span></span>` : ''}
      </div>
    </div>

    <hr class="card-divider" style="margin:0;" />

    <div class="meta-list">
      <div class="meta-row">
        <span class="icon icon-md">location_on</span>
        <span>${escapeHtml(pharmacy.address)}</span>
      </div>
      <div class="meta-row">
        <span class="icon icon-md">schedule</span>
        <span class="tabular-nums">Ouvert aujourd'hui : <strong>${escapeHtml(pharmacy.hours)}</strong>${pharmacy.isOnGuard ? ` · Garde jusqu'à ${escapeHtml(pharmacy.guardUntil)}` : ''}</span>
      </div>
      <div class="meta-row">
        <span class="icon icon-md">call</span>
        <a href="${escapeHtml(pharmacy.telHref)}" class="tabular-nums" style="color:var(--color-primary);font-weight:600;">${escapeHtml(pharmacy.phone)}</a>
      </div>
    </div>

    <div class="grid-2-fixed">
      <a href="${escapeHtml(pharmacy.telHref)}" class="btn btn-secondary" id="ph-call-btn">
        <span class="icon icon-md">call</span>
        <span data-i18n="action.call">${t('action.call')}</span>
      </a>
      <a href="${escapeHtml(mapsUrl(pharmacy))}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" id="ph-directions-btn">
        <span class="icon icon-md">directions</span>
        <span data-i18n="action.directions">${t('action.directions')}</span>
      </a>
    </div>
  `;

  /* Liste des médicaments disponibles */
  document.getElementById('availability-updated').textContent = `Mis à jour il y a ${pharmacy.updatedAgo}`;
  const medsList = document.getElementById('pharmacy-meds-list');

  medsList.innerHTML = DATA.medications.map((med) => {
    const entry = pharmacy.stock[med.id];
    const isHighlighted = highlightMed === med.id;
    return `
      <div class="card med-item" style="${isHighlighted ? 'border-color:var(--color-primary);background-color:#FCFDFB;' : ''}">
        <div class="med-item-info stack-sm" style="gap:4px;">
          <h3 class="t-title">${escapeHtml(med.name)}</h3>
          <p class="t-label-md t-secondary">${escapeHtml(med.form)} · <span class="med-price">${formatDA(entry.price)}</span></p>
        </div>
        ${statusBadge(entry.status)}
      </div>
    `;
  }).join('');

  /* Lien CTA vers nouvelle réservation */
  const cta = document.getElementById('choose-pharmacy-cta');
  const medParam = highlightMed ? `&med=${encodeURIComponent(highlightMed)}` : '';
  cta.href = `nouvelle-reservation.html?pharmacie=${encodeURIComponent(pharmacy.id)}${medParam}`;
});
