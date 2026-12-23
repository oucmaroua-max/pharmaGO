/* ==========================================================================
   PharmaGo — Logique Recherche & Carte interactive d'Alger
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { DATA, mountShell, statusBadge, formatDA, getParam, escapeHtml, t } = window.PharmaGo;

  mountShell({ active: 'search' });

  let query = getParam('q', 'Doliprane 1000');
  let view = getParam('view', 'list') === 'map' ? 'map' : 'list';
  let onlyOpen = false;
  let onlyGuard = false;
  let onlyAvailable = false;
  let selectedPharmacyId = DATA.pharmacies[0].id;

  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  const listEl = document.getElementById('results-list-view');
  const mapEl = document.getElementById('results-map-view');
  const pinsLayer = document.getElementById('map-pins-layer');
  const mapCard = document.getElementById('map-selected-card');
  const headingEl = document.getElementById('results-heading');
  const subheadingEl = document.getElementById('results-subheading');
  const mapCountEl = document.getElementById('map-count-label');

  searchInput.value = query;

  /* Détermine le médicament correspondant à la recherche */
  function matchMedication(q) {
    const clean = (q || '').toLowerCase().trim();
    if (!clean) return DATA.medications[0];
    return (
      DATA.medications.find(
        (m) =>
          m.name.toLowerCase().includes(clean) ||
          m.shortName.toLowerCase().includes(clean) ||
          m.dci.toLowerCase().includes(clean)
      ) || DATA.medications[0]
    );
  }

  /* Suggestions rapides */
  function renderSuggestions() {
    const activeMed = matchMedication(query);
    const sugEl = document.getElementById('med-suggestions');
    sugEl.innerHTML = DATA.medications.map((m) => `
      <button type="button" class="chip ${m.id === activeMed.id && query.trim() ? 'is-active' : ''}" data-med="${escapeHtml(m.shortName)}">
        <span class="icon">medication</span>
        <span>${escapeHtml(m.shortName)}</span>
      </button>
    `).join('');

    sugEl.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        query = btn.dataset.med;
        searchInput.value = query;
        render();
      });
    });
  }

  function render() {
    const med = matchMedication(query);
    const filtered = DATA.pharmacies
      .filter((p) => {
        if (onlyOpen && !p.isOpen) return false;
        if (onlyGuard && !p.isOnGuard) return false;
        if (onlyAvailable && p.stock[med.id].status !== 'available') return false;
        return true;
      })
      .sort((a, b) => a.distanceKm - b.distanceKm);

    headingEl.textContent = `${filtered.length} pharmacie${filtered.length > 1 ? 's' : ''} à Alger`;
    subheadingEl.textContent = `Disponibilité pour ${med.name} · ${med.form}`;
    mapCountEl.textContent = `Alger · ${filtered.length} officine${filtered.length > 1 ? 's' : ''}`;

    renderSuggestions();

    /* Liste */
    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="card empty-state" style="grid-column:1 / -1;">
          <span class="empty-state-icon"><span class="icon icon-lg">search_off</span></span>
          <h2 class="t-title">Aucune pharmacie ne correspond à vos filtres</h2>
          <p class="t-label-md t-secondary">Essayez de retirer un filtre pour élargir votre recherche à Alger.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">Réinitialiser les filtres</button>
        </div>
      `;
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        onlyOpen = false;
        onlyGuard = false;
        onlyAvailable = false;
        syncFilterButtons();
        render();
      });
    } else {
      listEl.innerHTML = filtered.map((ph) => {
        const entry = ph.stock[med.id];
        return `
          <a href="pharmacie.html?id=${encodeURIComponent(ph.id)}&med=${encodeURIComponent(med.id)}" class="card card-interactive">
            <div class="flex-between" style="align-items:flex-start;">
              <div class="stack-sm" style="gap:4px;min-width:0;">
                <h2 class="t-title">${escapeHtml(ph.name)}</h2>
                <p class="t-label-md t-secondary tabular-nums">${escapeHtml(ph.commune)} · ${escapeHtml(ph.distanceLabel)}</p>
              </div>
              ${statusBadge(entry.status)}
            </div>
            <hr class="card-divider" />
            <div class="flex-between">
              <span class="t-label-sm t-muted">Mis à jour il y a ${escapeHtml(ph.updatedAgo)}</span>
              <span class="med-price t-title">${formatDA(entry.price)}</span>
            </div>
          </a>
        `;
      }).join('');
    }

    /* Carte */
    if (!filtered.some((p) => p.id === selectedPharmacyId) && filtered.length) {
      selectedPharmacyId = filtered[0].id;
    }

    pinsLayer.innerHTML = filtered.map((ph) => {
      const entry = ph.stock[med.id];
      const iconName = entry.status === 'available' ? 'check_circle' : entry.status === 'low' ? 'warning' : 'cancel';
      const shortName = ph.name.replace('Pharmacie ', '');
      const isSelected = ph.id === selectedPharmacyId;
      return `
        <button type="button"
          class="map-pin pin-${entry.status} ${isSelected ? 'is-selected' : ''}"
          style="left:${ph.mapPos.x}%;top:${ph.mapPos.y}%;"
          data-ph-id="${escapeHtml(ph.id)}"
          aria-label="${escapeHtml(ph.name)} — ${formatDA(entry.price)}">
          <span class="icon">${iconName}</span>
          <span class="tabular-nums">${escapeHtml(shortName)} · ${formatDA(entry.price)}</span>
        </button>
      `;
    }).join('');

    pinsLayer.querySelectorAll('.map-pin').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedPharmacyId = btn.dataset.phId;
        render();
      });
    });

    const selected = filtered.find((p) => p.id === selectedPharmacyId);
    if (selected) {
      const entry = selected.stock[med.id];
      mapCard.hidden = false;
      mapCard.innerHTML = `
        <div class="stack-sm" style="gap:4px;min-width:0;">
          <div class="flex-center" style="flex-wrap:wrap;">
            <span class="t-title">${escapeHtml(selected.name)}</span>
            ${statusBadge(entry.status)}
          </div>
          <span class="t-label-sm t-secondary tabular-nums">${escapeHtml(selected.distanceLabel)} · ${formatDA(entry.price)} · Mis à jour il y a ${escapeHtml(selected.updatedAgo)}</span>
        </div>
        <a href="pharmacie.html?id=${encodeURIComponent(selected.id)}&med=${encodeURIComponent(med.id)}" class="btn btn-primary btn-sm">Voir</a>
      `;
    } else {
      mapCard.hidden = true;
    }

    /* Affichage Liste vs Carte */
    listEl.hidden = view !== 'list';
    mapEl.hidden = view !== 'map';
    document.getElementById('view-list-btn').classList.toggle('is-active', view === 'list');
    document.getElementById('view-list-btn').setAttribute('aria-selected', String(view === 'list'));
    document.getElementById('view-map-btn').classList.toggle('is-active', view === 'map');
    document.getElementById('view-map-btn').setAttribute('aria-selected', String(view === 'map'));
  }

  function syncFilterButtons() {
    const map = [
      ['filter-open', onlyOpen],
      ['filter-guard', onlyGuard],
      ['filter-available', onlyAvailable]
    ];
    map.forEach(([id, state]) => {
      const el = document.getElementById(id);
      el.classList.toggle('is-active', state);
      el.setAttribute('aria-pressed', String(state));
    });
  }

  document.getElementById('search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    query = searchInput.value.trim();
    render();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    query = '';
    searchInput.focus();
    render();
  });

  document.getElementById('filter-open').addEventListener('click', () => {
    onlyOpen = !onlyOpen; syncFilterButtons(); render();
  });
  document.getElementById('filter-guard').addEventListener('click', () => {
    onlyGuard = !onlyGuard; syncFilterButtons(); render();
  });
  document.getElementById('filter-available').addEventListener('click', () => {
    onlyAvailable = !onlyAvailable; syncFilterButtons(); render();
  });

  document.getElementById('view-list-btn').addEventListener('click', () => { view = 'list'; render(); });
  document.getElementById('view-map-btn').addEventListener('click', () => { view = 'map'; render(); });

  window.PharmaGo.onLangChange = () => render();

  render();
});
