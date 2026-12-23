/* ==========================================================================
   PharmaGo — Logique Profil
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { store, mountShell, openModal, toast, escapeHtml } = window.PharmaGo;

  mountShell({ active: 'profile' });

  const nameEl = document.getElementById('profile-name');
  const metaEl = document.getElementById('profile-meta');
  const famEl = document.getElementById('profile-family-summary');
  const savedEl = document.getElementById('profile-saved-pharmacies');
  const remindersToggle = document.getElementById('profile-reminders-toggle');

  function render() {
    const state = store.get();
    nameEl.textContent = state.user.name;
    metaEl.textContent = `${state.user.phone} · ${state.user.commune}`;

    const deps = Math.max(0, state.beneficiaries.length - 1);
    famEl.textContent = `${deps} bénéficiaire${deps > 1 ? 's' : ''} enregistré${deps > 1 ? 's' : ''} · Rappels de renouvellement actifs.`;
    remindersToggle.checked = Boolean(state.user.pickupReminders);

    if (!state.savedPharmacies.length) {
      savedEl.innerHTML = `<p class="t-label-md t-muted">Aucune pharmacie enregistrée pour le moment.</p>`;
    } else {
      savedEl.innerHTML = state.savedPharmacies.map((id) => {
        const ph = store.getPharmacy(id);
        return `
          <a href="pharmacie.html?id=${encodeURIComponent(ph.id)}" class="flex-between" style="padding:10px 12px;border-radius:var(--radius-button);background:var(--color-surface);">
            <div class="flex-center" style="gap:var(--space-2);">
              <span class="icon icon-md" style="color:var(--color-primary);">bookmark</span>
              <span class="t-label-lg">${escapeHtml(ph.name)}</span>
            </div>
            <span class="t-label-sm t-muted tabular-nums">${escapeHtml(ph.distanceLabel)}</span>
          </a>
        `;
      }).join('');
    }
  }

  remindersToggle.addEventListener('change', () => {
    store.update((s) => { s.user.pickupReminders = remindersToggle.checked; });
    toast(remindersToggle.checked ? 'Rappels de retrait activés' : 'Rappels de retrait désactivés', 'success');
  });

  document.getElementById('profile-edit-btn').addEventListener('click', () => {
    const u = store.get().user;
    openModal({
      title: 'Modifier mon profil',
      bodyHtml: `
        <div class="stack" style="margin-top:6px;">
          <div class="field">
            <label for="edit-name" class="field-label">Nom complet</label>
            <input id="edit-name" type="text" class="input" value="${escapeHtml(u.name)}" />
          </div>
          <div class="field">
            <label for="edit-phone" class="field-label">Téléphone mobile</label>
            <input id="edit-phone" type="tel" class="input tabular-nums" value="${escapeHtml(u.phone)}" />
          </div>
          <div class="field">
            <label for="edit-commune" class="field-label">Commune</label>
            <select id="edit-commune" class="input">
              <option value="Alger Centre" ${u.commune === 'Alger Centre' ? 'selected' : ''}>Alger Centre</option>
              <option value="Hydra" ${u.commune === 'Hydra' ? 'selected' : ''}>Hydra</option>
              <option value="Sidi M'Hamed" ${u.commune === "Sidi M'Hamed" ? 'selected' : ''}>Sidi M'Hamed</option>
              <option value="El Biar" ${u.commune === 'El Biar' ? 'selected' : ''}>El Biar</option>
            </select>
          </div>
        </div>
      `,
      cancelLabel: 'Annuler',
      primaryLabel: 'Enregistrer',
      onPrimary: (panel) => {
        const newName = panel.querySelector('#edit-name').value.trim();
        const newPhone = panel.querySelector('#edit-phone').value.trim();
        const newCommune = panel.querySelector('#edit-commune').value;
        if (!newName) {
          toast('Le nom ne peut pas être vide.', 'error');
          return false;
        }
        store.update((s) => {
          s.user.name = newName;
          s.user.firstName = newName.split(/\s+/)[0];
          s.user.phone = newPhone || s.user.phone;
          s.user.commune = newCommune;
          s.user.location = `${newCommune} · 16000`;
          if (s.beneficiaries[0]) s.beneficiaries[0].name = newName;
        });
        toast('Profil mis à jour', 'success');
        mountShell({ active: 'profile' });
        render();
        return true;
      }
    });
  });

  document.getElementById('profile-delete-btn').addEventListener('click', () => {
    openModal({
      title: 'Supprimer mes données ?',
      bodyHtml: 'Cette action réinitialisera toutes vos données locales de démonstration (réservations ajoutées, favoris, ayants droit et préférences).',
      cancelLabel: 'Annuler',
      primaryLabel: 'Réinitialiser',
      danger: true,
      onPrimary: () => {
        store.resetAll();
        toast('Données locales réinitialisées', 'success');
        mountShell({ active: 'profile' });
        render();
      }
    });
  });

  render();
});
