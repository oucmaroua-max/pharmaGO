/* ==========================================================================
   PharmaGo — Logique Vérification d'Ordonnance
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { DATA, store, mountShell, escapeHtml } = window.PharmaGo;

  mountShell({ active: 'scan', hideBottomNav: true });

  const items = JSON.parse(JSON.stringify(store.get().prescription || DATA.defaultPrescription));
  const itemsEl = document.getElementById('prescription-items');
  const compareEl = document.getElementById('pharmacy-compare-list');
  const countEl = document.getElementById('selected-meds-count');

  function renderItems() {
    itemsEl.innerHTML = items.map((item, idx) => `
      <div class="flex-center" style="gap:var(--space-3);">
        <input type="checkbox" id="rx-check-${idx}" data-idx="${idx}" ${item.checked ? 'checked' : ''}
               style="width:20px;height:20px;accent-color:var(--color-primary);cursor:pointer;flex-shrink:0;" />
        <input type="text" class="input" data-idx="${idx}" value="${escapeHtml(item.name)}"
               aria-label="Médicament ${idx + 1}" />
      </div>
    `).join('');

    itemsEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const idx = Number(cb.dataset.idx);
        items[idx].checked = cb.checked;
        persist();
        renderComparison();
      });
    });

    itemsEl.querySelectorAll('input[type="text"]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.idx);
        items[idx].name = inp.value;
        persist();
      });
    });
  }

  function persist() {
    store.update((s) => { s.prescription = items; });
  }

  function renderComparison() {
    const selected = items.filter((i) => i.checked && i.medId);
    countEl.textContent = `${selected.length} sélectionné${selected.length > 1 ? 's' : ''}`;

    if (!selected.length) {
      compareEl.innerHTML = `
        <div class="card empty-state">
          <span class="empty-state-icon"><span class="icon icon-lg">checklist</span></span>
          <p class="t-title">Cochez au moins un médicament</p>
          <p class="t-label-md t-secondary">La comparaison des pharmacies se met à jour automatiquement.</p>
        </div>
      `;
      return;
    }

    const medsParam = selected.map((i) => i.medId).join(',');

    const ranked = DATA.pharmacies.map((ph) => {
      const available = [];
      const missing = [];
      selected.forEach((item) => {
        const entry = ph.stock[item.medId];
        if (entry && entry.status !== 'out') available.push(item);
        else missing.push(item);
      });
      return { ph, availableCount: available.length, total: selected.length, missing };
    }).sort((a, b) => b.availableCount - a.availableCount || a.ph.distanceKm - b.ph.distanceKm);

    compareEl.innerHTML = ranked.map(({ ph, availableCount, total, missing }) => {
      const allOk = availableCount === total;
      const badge = allOk
        ? `<span class="badge badge-available"><span class="icon icon-sm">check_circle</span><span>Tout disponible</span></span>`
        : `<span class="badge badge-low"><span class="icon icon-sm">warning</span><span>${availableCount} sur ${total} disponibles</span></span>`;
      const missingText = missing.length
        ? `Rupture : ${missing.map((m) => m.name.replace(/ \d+.*$/, '')).join(', ')}`
        : `${availableCount} sur ${total} médicaments`;

      return `
        <article class="card stack-sm">
          <div class="flex-between" style="align-items:flex-start;">
            <div class="stack-sm" style="gap:3px;">
              <h3 class="t-title">${escapeHtml(ph.name)}</h3>
              <p class="t-label-md t-secondary tabular-nums">${escapeHtml(ph.commune)} · ${escapeHtml(ph.distanceLabel)}</p>
            </div>
            ${badge}
          </div>
          <hr class="card-divider" style="margin:6px 0;" />
          <div class="flex-between">
            <span class="t-label-sm ${missing.length ? '' : 't-secondary'}" style="${missing.length ? 'color:var(--color-out);font-weight:500;' : ''}">${escapeHtml(missingText)}</span>
            <a href="nouvelle-reservation.html?pharmacie=${encodeURIComponent(ph.id)}&meds=${encodeURIComponent(medsParam)}" class="btn ${allOk ? 'btn-primary' : 'btn-secondary'} btn-sm">
              <span>Choisir</span>
              <span class="icon icon-sm icon-flip-rtl">arrow_forward</span>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  renderItems();
  renderComparison();
});
