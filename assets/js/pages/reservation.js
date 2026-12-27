/* ==========================================================================
   PharmaGo — Logique Nouvelle Réservation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { DATA, store, mountShell, formatDA, getParam, escapeHtml, toast } = window.PharmaGo;

  mountShell({ active: 'reservations', hideBottomNav: true, stickyBar: true });

  const pharmacyId = getParam('pharmacie', 'el-amel');
  const pharmacy = store.getPharmacy(pharmacyId);
  const medsParam = getParam('meds', null);
  const singleMedParam = getParam('med', null);
  const state = store.get();

  document.getElementById('res-back-btn').href = `pharmacie.html?id=${encodeURIComponent(pharmacy.id)}`;
  document.getElementById('res-ph-name').textContent = pharmacy.name;
  document.getElementById('res-ph-address').textContent = pharmacy.address;

  /* Initialise la sélection des médicaments */
  let selectedIds = [];
  if (medsParam) {
    selectedIds = medsParam.split(',').filter((id) => DATA.medications.some((m) => m.id === id));
  } else if (singleMedParam && DATA.medications.some((m) => m.id === singleMedParam)) {
    selectedIds = [singleMedParam];
  }
  if (!selectedIds.length) {
    selectedIds = ['doliprane-1000', 'augmentin-1g'];
  }

  const cart = DATA.medications.map((m) => ({
    medId: m.id,
    name: m.name,
    form: m.form,
    price: pharmacy.stock[m.id].price,
    status: pharmacy.stock[m.id].status,
    qty: selectedIds.includes(m.id) ? 1 : 0
  }));

  /* Remplit la liste des bénéficiaires */
  const benSelect = document.getElementById('res-beneficiary');
  benSelect.innerHTML = state.beneficiaries.map((b) =>
    `<option value="${escapeHtml(b.name)}">${escapeHtml(b.name)} (${escapeHtml(b.relation)})</option>`
  ).join('');

  const chifaToggle = document.getElementById('res-chifa-toggle');
  const benWrap = document.getElementById('res-beneficiary-wrap');
  const totalEl = document.getElementById('res-total-price');
  const chifaEstEl = document.getElementById('res-chifa-estimate');
  const medsListEl = document.getElementById('res-meds-list');

  function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    totalEl.textContent = formatDA(subtotal);
    const useChifa = chifaToggle.checked;
    benWrap.hidden = !useChifa;
    if (useChifa && subtotal > 0) {
      const rest = Math.round(subtotal * 0.2);
      chifaEstEl.textContent = `Part estimée après simulation Chifa (80 %) : ${formatDA(rest)} au comptoir.`;
      chifaEstEl.hidden = false;
    } else {
      chifaEstEl.hidden = true;
    }

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('res-submit-btn').disabled = totalQty === 0;
  }

  function renderCart() {
    medsListEl.innerHTML = cart.map((item, idx) => {
      const unavailable = item.status === 'out';
      return `
        <div class="card flex-between" style="opacity:${unavailable ? '0.65' : '1'};">
          <div class="stack-sm" style="gap:3px;min-width:0;">
            <div class="t-title">${escapeHtml(item.name)}</div>
            <div class="t-label-md t-secondary tabular-nums">${formatDA(item.price)} / boîte${unavailable ? ' · Rupture' : ''}</div>
          </div>
          <div class="stepper" role="group" aria-label="Quantité pour ${escapeHtml(item.name)}">
            <button type="button" class="stepper-btn" data-action="dec" data-idx="${idx}" aria-label="Diminuer">−</button>
            <span class="stepper-val" id="qty-${idx}">${item.qty}</span>
            <button type="button" class="stepper-btn" data-action="inc" data-idx="${idx}" aria-label="Augmenter" ${unavailable ? 'disabled' : ''}>+</button>
          </div>
        </div>
      `;
    }).join('');

    medsListEl.querySelectorAll('.stepper-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        if (btn.dataset.action === 'inc') {
          cart[idx].qty = Math.min(5, cart[idx].qty + 1);
        } else {
          cart[idx].qty = Math.max(0, cart[idx].qty - 1);
        }
        renderCart();
        updateSummary();
      });
    });

    updateSummary();
  }

  chifaToggle.addEventListener('change', updateSummary);

  document.getElementById('res-submit-btn').addEventListener('click', () => {
    const items = cart
      .filter((i) => i.qty > 0)
      .map((i) => ({ medId: i.medId, name: i.name, qty: i.qty, price: i.price }));

    if (!items.length) {
      toast('Ajoutez au moins un médicament pour réserver.', 'error');
      return;
    }

    const created = store.addReservation({
      pharmacyId: pharmacy.id,
      items,
      useChifa: chifaToggle.checked,
      beneficiaryName: benSelect.value
    });

    toast(`Demande #${created.id} envoyée à ${pharmacy.name}`, 'success');
    setTimeout(() => {
      window.location.href = `confirmation.html?id=${encodeURIComponent(created.id)}`;
    }, 350);
  });

  renderCart();
});
