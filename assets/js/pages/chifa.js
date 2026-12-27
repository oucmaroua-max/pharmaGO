/* ==========================================================================
   PharmaGo — Logique Carte Chifa (Simulation)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { store, mountShell, renderQR, openModal, toast, escapeHtml } = window.PharmaGo;

  mountShell({ active: 'chifa' });

  const ownerEl = document.getElementById('chifa-owner-name');
  const numEl = document.getElementById('chifa-number');
  const rateEl = document.getElementById('chifa-rate');
  const qrMini = document.getElementById('chifa-qr-mini');
  const listEl = document.getElementById('beneficiaries-list');

  function render() {
    const state = store.get();
    ownerEl.textContent = state.user.name;
    numEl.textContent = `N° ${state.user.chifaNumber}`;
    rateEl.textContent = `Taux de couverture : ${state.user.chifaCoverage} %`;
    qrMini.innerHTML = renderQR(`CHIFA-${state.user.chifaNumber}`, 62, '#456653');

    const dependents = state.beneficiaries.filter((b) => !b.primary);
    if (!dependents.length) {
      listEl.innerHTML = `
        <div class="card empty-state">
          <span class="empty-state-icon"><span class="icon icon-lg">family_restroom</span></span>
          <p class="t-title">Aucun ayant droit enregistré</p>
          <p class="t-label-md t-secondary">Ajoutez un membre de votre famille pour préparer vos réservations.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = dependents.map((b) => `
      <div class="beneficiary-card">
        <span class="beneficiary-avatar"><span class="icon icon-lg">${escapeHtml(b.icon || 'person')}</span></span>
        <div class="stack-sm" style="gap:2px;flex:1;min-width:0;">
          <div class="t-title">${escapeHtml(b.name)}</div>
          <div class="t-label-sm t-secondary tabular-nums">${escapeHtml(b.relation)} · N° ${escapeHtml(b.chifaShort)}</div>
        </div>
        <div class="flex-center" style="gap:4px;">
          <span class="icon icon-md" style="color:var(--color-primary);" title="Vérifié (simulation)">verified</span>
          <button type="button" class="icon-btn" data-remove-ben="${escapeHtml(b.id)}" aria-label="Retirer ${escapeHtml(b.name)}" style="width:36px;height:36px;border:0;box-shadow:none;background:transparent;">
            <span class="icon icon-sm" style="color:var(--color-text-muted);">delete</span>
          </button>
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-remove-ben]').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.removeBeneficiary(btn.dataset.removeBen);
        toast('Ayant droit retiré', 'success');
        render();
      });
    });
  }

  /* Agrandir le QR dans une modal */
  function openQrModal() {
    const state = store.get();
    openModal({
      title: 'QR Carte Chifa (Simulation)',
      bodyHtml: `
        <div style="display:flex;flex-direction:column;align-items:center;gap:16px;padding:12px 0;text-align:center;">
          <div class="qr-box">${renderQR(`CHIFA-${state.user.chifaNumber}`, 200, '#456653')}</div>
          <div>
            <div class="t-title" style="color:var(--color-text);">${escapeHtml(state.user.name)}</div>
            <div class="t-label-md t-secondary tabular-nums">N° ${escapeHtml(state.user.chifaNumber)} · Taux ${state.user.chifaCoverage}&nbsp;%</div>
          </div>
        </div>
      `,
      primaryLabel: 'Fermer'
    });
  }

  const trigger = document.getElementById('chifa-qr-trigger');
  trigger.addEventListener('click', openQrModal);
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openQrModal(); }
  });

  /* Ajouter un ayant droit */
  document.getElementById('add-beneficiary-btn').addEventListener('click', () => {
    openModal({
      title: 'Ajouter un ayant droit',
      bodyHtml: `
        <div class="stack" style="margin-top:6px;">
          <div class="field">
            <label for="new-ben-name" class="field-label">Nom complet</label>
            <input id="new-ben-name" type="text" class="input" placeholder="Ex. Lina Benali" />
          </div>
          <div class="field">
            <label for="new-ben-rel" class="field-label">Lien de parenté</label>
            <select id="new-ben-rel" class="input">
              <option value="Enfant">Enfant</option>
              <option value="Conjoint(e)">Conjoint(e)</option>
              <option value="Parent">Parent</option>
            </select>
          </div>
        </div>
      `,
      cancelLabel: 'Annuler',
      primaryLabel: 'Enregistrer',
      onPrimary: (panel) => {
        const name = panel.querySelector('#new-ben-name').value.trim();
        const rel = panel.querySelector('#new-ben-rel').value;
        if (!name) {
          toast('Veuillez saisir un nom complet.', 'error');
          return false;
        }
        store.addBeneficiary(name, rel);
        toast(`${name} ajouté aux ayants droit`, 'success');
        render();
        return true;
      }
    });
  });

  render();
});
