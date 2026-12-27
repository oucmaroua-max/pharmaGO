/* ==========================================================================
   PharmaGo — État persistant localStorage & Helpers métier
   ========================================================================== */

window.PharmaGo = window.PharmaGo || {};

(function () {
  const STORAGE_KEY = 'pharmago_state_v1';
  const D = window.PharmaGo.DATA;

  function defaultState() {
    return {
      lang: 'fr',
      user: JSON.parse(JSON.stringify(D.defaultUser)),
      beneficiaries: JSON.parse(JSON.stringify(D.defaultBeneficiaries)),
      reservations: JSON.parse(JSON.stringify(D.defaultReservations)),
      notifications: JSON.parse(JSON.stringify(D.defaultNotifications)),
      savedPharmacies: ['el-amel'],
      prescription: JSON.parse(JSON.stringify(D.defaultPrescription)),
      lastScanPreview: null
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* stockage plein ou indisponible */
    }
  }

  const store = {
    get() {
      return load();
    },

    set(next) {
      save(next);
      return next;
    },

    update(updater) {
      const state = load();
      const updated = updater(state) || state;
      save(updated);
      return updated;
    },

    setLang(lang) {
      this.update((s) => { s.lang = lang === 'ar' ? 'ar' : 'fr'; });
      if (window.PharmaGo.applyI18n) window.PharmaGo.applyI18n();
    },

    getPharmacy(id) {
      return D.pharmacies.find((p) => p.id === id) || D.pharmacies[0];
    },

    getMedication(id) {
      return D.medications.find((m) => m.id === id) || null;
    },

    toggleSavedPharmacy(pharmacyId) {
      let saved = false;
      this.update((s) => {
        const idx = s.savedPharmacies.indexOf(pharmacyId);
        if (idx >= 0) {
          s.savedPharmacies.splice(idx, 1);
          saved = false;
        } else {
          s.savedPharmacies.push(pharmacyId);
          saved = true;
        }
      });
      return saved;
    },

    isPharmacySaved(pharmacyId) {
      return load().savedPharmacies.includes(pharmacyId);
    },

    addReservation({ pharmacyId, items, useChifa, beneficiaryName }) {
      const pharmacy = this.getPharmacy(pharmacyId);
      const num = 4825 + Math.floor(Math.random() * 140);
      const id = `PG-${num}`;
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const pickupHour = String(Math.min(22, now.getHours() + 3)).padStart(2, '0');

      const newRes = {
        id,
        qrCode: `${id}-ALG`,
        pharmacyId: pharmacy.id,
        pharmacyName: pharmacy.name,
        status: 'confirmed',
        createdAt: `${hh}:${mm}`,
        confirmedAt: `${hh}:${mm}`,
        pickupUntil: `${pickupHour}:00`,
        dateLabel: "Aujourd'hui",
        useChifa: Boolean(useChifa),
        beneficiaryName: beneficiaryName || load().user.name,
        items
      };

      this.update((s) => {
        s.reservations.unshift(newRes);
        s.notifications.unshift({
          id: `notif-${Date.now()}`,
          type: 'confirmed',
          icon: 'check_circle',
          tone: 'available',
          title: 'Nouvelle réservation confirmée',
          time: "À l'instant",
          message: `${pharmacy.name} a réservé ${items.map((i) => i.name).join(', ')} (#${id}).`,
          read: false,
          href: `confirmation.html?id=${id}`
        });
      });

      return newRes;
    },

    cancelReservation(id) {
      this.update((s) => {
        const target = s.reservations.find((r) => r.id === id);
        if (target) {
          target.status = 'cancelled';
          target.reason = 'Annulée par le patient';
          target.pickupUntil = null;
        }
      });
    },

    unreadCount() {
      return load().notifications.filter((n) => !n.read).length;
    },

    activeReservationsCount() {
      return load().reservations.filter((r) =>
        ['pending', 'confirmed', 'ready'].includes(r.status)
      ).length;
    },

    markNotificationRead(id) {
      this.update((s) => {
        const n = s.notifications.find((item) => item.id === id);
        if (n) n.read = true;
      });
    },

    markAllNotificationsRead() {
      this.update((s) => {
        s.notifications.forEach((n) => { n.read = true; });
      });
    },

    addBeneficiary(name, relation) {
      const suffix = String(Math.floor(10 + Math.random() * 89));
      const ben = {
        id: `ben-${Date.now()}`,
        name: name.trim(),
        relation: relation || 'Ayant droit',
        chifaShort: `•••• 4829 ${suffix}`,
        icon: relation === 'Enfant' ? 'child_care' : 'person',
        primary: false
      };
      this.update((s) => { s.beneficiaries.push(ben); });
      return ben;
    },

    removeBeneficiary(id) {
      this.update((s) => {
        s.beneficiaries = s.beneficiaries.filter((b) => b.id !== id || b.primary);
      });
    },

    resetAll() {
      localStorage.removeItem(STORAGE_KEY);
      return load();
    }
  };

  window.PharmaGo.store = store;

  /* Helpers formatage & URL */
  window.PharmaGo.formatDA = function (amount) {
    const rounded = Math.round(Number(amount) || 0);
    const formatted = String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
    return `${formatted}\u00A0DA`;
  };

  window.PharmaGo.getParam = function (name, fallback) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name) || fallback || null;
  };

  window.PharmaGo.mapsUrl = function (pharmacy) {
    const q = encodeURIComponent(`${pharmacy.name}, ${pharmacy.address}`);
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  };

  window.PharmaGo.escapeHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };
})();
