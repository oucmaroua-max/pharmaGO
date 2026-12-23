/* ==========================================================================
   PharmaGo — Composants UI partagés
   Sidebar Desktop, Bottom Nav Mobile, Badges, QR SVG, Toasts & Modals
   ========================================================================== */

window.PharmaGo = window.PharmaGo || {};

(function () {
  const { store, t, escapeHtml } = window.PharmaGo;

  /* Badges statut médicament (jamais la couleur seule : icône + texte) */
  window.PharmaGo.statusBadge = function (status, soft) {
    const map = {
      available: { cls: soft ? 'badge-available-soft' : 'badge-available', icon: 'check_circle', key: 'status.available' },
      low:       { cls: soft ? 'badge-low-soft' : 'badge-low', icon: 'warning', key: 'status.low' },
      out:       { cls: soft ? 'badge-out-soft' : 'badge-out', icon: 'cancel', key: 'status.out' }
    };
    const cfg = map[status] || map.available;
    return `<span class="badge ${cfg.cls}"><span class="icon icon-sm">${cfg.icon}</span><span>${t(cfg.key)}</span></span>`;
  };

  /* Badge statut réservation */
  window.PharmaGo.reservationBadge = function (status) {
    const map = {
      pending:   { cls: 'badge-low', icon: 'schedule', key: 'res.pending' },
      confirmed: { cls: 'badge-available', icon: 'check_circle', key: 'res.confirmed' },
      ready:     { cls: 'badge-available', icon: 'inventory_2', key: 'res.ready' },
      picked_up: { cls: 'badge-sage', icon: 'done_all', key: 'res.picked_up' },
      refused:   { cls: 'badge-out', icon: 'cancel', key: 'res.refused' },
      cancelled: { cls: 'badge-neutral', icon: 'block', key: 'res.cancelled' },
      expired:   { cls: 'badge-low-soft', icon: 'timer_off', key: 'res.expired' }
    };
    const cfg = map[status] || map.pending;
    return `<span class="badge ${cfg.cls}"><span class="icon icon-sm">${cfg.icon}</span><span>${t(cfg.key)}</span></span>`;
  };

  /* Générateur de QR Code SVG déterministe (visuel réaliste et net) */
  window.PharmaGo.renderQR = function (seedText, size, fgColor) {
    const dim = size || 120;
    const fg = fgColor || '#23312A';
    const cells = 21;
    const cellSize = dim / cells;

    let hash = 2166136261;
    const str = String(seedText || 'PHARMAGO');
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    function nextBit() {
      hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
      hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
      hash ^= hash >>> 16;
      return (hash >>> 0) % 2 === 0;
    }

    function isFinder(r, c) {
      const inTL = r < 7 && c < 7;
      const inTR = r < 7 && c >= cells - 7;
      const inBL = r >= cells - 7 && c < 7;
      return inTL || inTR || inBL;
    }

    function finderFilled(r, c) {
      const lr = r >= cells - 7 ? r - (cells - 7) : r;
      const lc = c >= cells - 7 ? c - (cells - 7) : c;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    }

    let rects = '';
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        let on = false;
        if (isFinder(r, c)) {
          on = finderFilled(r, c);
        } else if (
          (r === 7 && (c < 8 || c >= cells - 8)) ||
          (c === 7 && (r < 8 || r >= cells - 8))
        ) {
          on = false;
        } else if (r === 6 || c === 6) {
          on = (r + c) % 2 === 0;
        } else {
          on = nextBit();
        }
        if (on) {
          const x = (c * cellSize).toFixed(2);
          const y = (r * cellSize).toFixed(2);
          const w = (cellSize + 0.15).toFixed(2);
          rects += `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="0.6" fill="${fg}"/>`;
        }
      }
    }

    return `<svg width="${dim}" height="${dim}" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="QR Code ${escapeHtml(str)}">${rects}</svg>`;
  };

  /* Injection Sidebar Desktop + Bottom Nav Mobile */
  window.PharmaGo.mountShell = function ({ active, hideBottomNav, stickyBar }) {
    const state = store.get();
    const unread = store.unreadCount();
    const activeRes = store.activeReservationsCount();
    const initials = (state.user.name || 'AB')
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] ? w[0].toUpperCase() : '')
      .join('');

    const navPrimary = [
      { id: 'home', href: 'accueil.html', icon: 'home', labelKey: 'nav.home' },
      { id: 'search', href: 'recherche.html', icon: 'search', labelKey: 'nav.search' },
      { id: 'reservations', href: 'reservations.html', icon: 'receipt_long', labelKey: 'nav.reservations', count: activeRes },
      { id: 'chifa', href: 'carte-chifa.html', icon: 'badge', labelKey: 'nav.chifa' },
      { id: 'profile', href: 'profil.html', icon: 'person', labelKey: 'nav.profile' }
    ];

    const navServices = [
      { id: 'guard', href: 'pharmacies-de-garde.html', icon: 'nights_stay', labelKey: 'nav.guard' },
      { id: 'scan', href: 'scan-ordonnance.html', icon: 'document_scanner', labelKey: 'nav.scan' },
      { id: 'notifications', href: 'notifications.html', icon: 'notifications', labelKey: 'nav.notifications', count: unread }
    ];

    const sidebarEl = document.getElementById('app-sidebar');
    if (sidebarEl) {
      sidebarEl.className = 'app-sidebar';
      sidebarEl.setAttribute('aria-label', 'Navigation principale');
      sidebarEl.innerHTML = `
        <a href="../index.html" class="sidebar-brand" title="Retour à la présentation">
          <img src="../assets/img/logo-pharmago.png" alt="Logo PharmaGo" class="img-blend" />
          <span class="sidebar-brand-name">PharmaGo</span>
        </a>

        <nav class="sidebar-nav">
          ${navPrimary.map((item) => `
            <a href="${item.href}" class="sidebar-link ${active === item.id ? 'is-active' : ''}" id="side-nav-${item.id}">
              <span class="icon">${item.icon}</span>
              <span data-i18n="${item.labelKey}">${t(item.labelKey)}</span>
              ${item.count ? `<span class="badge-count">${item.count}</span>` : ''}
            </a>
          `).join('')}

          <div class="sidebar-section-label" data-i18n="nav.section.services">${t('nav.section.services')}</div>
          ${navServices.map((item) => `
            <a href="${item.href}" class="sidebar-link ${active === item.id ? 'is-active' : ''}" id="side-nav-${item.id}">
              <span class="icon">${item.icon}</span>
              <span data-i18n="${item.labelKey}">${t(item.labelKey)}</span>
              ${item.count ? `<span class="badge-count">${item.count}</span>` : ''}
            </a>
          `).join('')}
        </nav>

        <div class="sidebar-footer">
          <div class="flex-between" style="padding: 0 6px;">
            <span class="t-label-sm t-secondary">Langue</span>
            <div class="lang-toggle" role="group" aria-label="Choisir la langue">
              <button type="button" data-lang="fr" class="${state.lang === 'fr' ? 'is-active' : ''}">FR</button>
              <button type="button" data-lang="ar" class="${state.lang === 'ar' ? 'is-active' : ''}">AR</button>
            </div>
          </div>
          <a href="profil.html" class="sidebar-user">
            <span class="sidebar-avatar">${escapeHtml(initials)}</span>
            <div style="min-width:0;">
              <div class="t-label-md" style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(state.user.name)}</div>
              <div class="t-label-sm t-muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(state.user.commune)}</div>
            </div>
          </a>
        </div>
      `;
    }

    const mainEl = document.querySelector('.app-main');
    if (mainEl) {
      if (hideBottomNav) mainEl.classList.add('no-bottom-nav');
      if (stickyBar) mainEl.classList.add('has-sticky-bar');
    }

    const bottomEl = document.getElementById('bottom-nav');
    if (bottomEl && !hideBottomNav) {
      bottomEl.className = 'bottom-nav';
      bottomEl.setAttribute('aria-label', 'Navigation mobile');
      bottomEl.innerHTML = navPrimary.map((item) => `
        <a href="${item.href}" class="bottom-nav-item ${active === item.id ? 'is-active' : ''}" id="bot-nav-${item.id}" ${active === item.id ? 'aria-current="page"' : ''}>
          <span class="bottom-nav-pill">
            <span class="icon icon-md">${item.icon}</span>
          </span>
          <span class="bottom-nav-label" data-i18n="${item.labelKey}">${t(item.labelKey)}</span>
        </a>
      `).join('');
    } else if (bottomEl && hideBottomNav) {
      bottomEl.remove();
    }

    /* Bind bascule langue FR/AR */
    document.querySelectorAll('.lang-toggle button').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.setLang(btn.dataset.lang);
        if (window.PharmaGo.onLangChange) window.PharmaGo.onLangChange(btn.dataset.lang);
        window.PharmaGo.toast(btn.dataset.lang === 'ar' ? 'تم تفعيل العربية (RTL)' : 'Langue : Français', 'success');
      });
    });

    window.PharmaGo.applyI18n();
  };

  /* Notifications Toast */
  window.PharmaGo.toast = function (message, tone) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      container.setAttribute('role', 'status');
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = `toast ${tone === 'success' ? 'toast-success' : tone === 'error' ? 'toast-error' : ''}`;
    const iconName = tone === 'success' ? 'check_circle' : tone === 'error' ? 'error' : 'info';
    el.innerHTML = `<span class="icon icon-sm">${iconName}</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(el);

    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 180ms ease, transform 180ms ease';
      setTimeout(() => el.remove(), 200);
    }, 3200);
  };

  /* Modal générique réutilisable */
  window.PharmaGo.openModal = function ({ title, bodyHtml, primaryLabel, onPrimary, cancelLabel, danger }) {
    let backdrop = document.getElementById('pg-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'pg-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `<div class="modal-panel" role="dialog" aria-modal="true"></div>`;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) window.PharmaGo.closeModal();
      });
    }

    const panel = backdrop.querySelector('.modal-panel');
    panel.innerHTML = `
      <div class="modal-header">
        <h2 class="t-headline-md">${escapeHtml(title)}</h2>
        <button type="button" class="icon-btn" id="pg-modal-close" aria-label="Fermer" style="width:38px;height:38px;">
          <span class="icon icon-md">close</span>
        </button>
      </div>
      <div class="t-body t-secondary">${bodyHtml}</div>
      <div class="modal-actions">
        ${cancelLabel ? `<button type="button" class="btn btn-outline" id="pg-modal-cancel">${escapeHtml(cancelLabel)}</button>` : ''}
        ${primaryLabel ? `<button type="button" class="btn ${danger ? 'btn-danger-outline' : 'btn-primary'}" id="pg-modal-primary">${escapeHtml(primaryLabel)}</button>` : ''}
      </div>
    `;

    backdrop.querySelector('#pg-modal-close').onclick = () => window.PharmaGo.closeModal();
    const cancelBtn = backdrop.querySelector('#pg-modal-cancel');
    if (cancelBtn) cancelBtn.onclick = () => window.PharmaGo.closeModal();
    const primaryBtn = backdrop.querySelector('#pg-modal-primary');
    if (primaryBtn) {
      primaryBtn.onclick = () => {
        const res = onPrimary ? onPrimary(panel) : true;
        if (res !== false) window.PharmaGo.closeModal();
      };
    }

    requestAnimationFrame(() => backdrop.classList.add('is-open'));
  };

  window.PharmaGo.closeModal = function () {
    const backdrop = document.getElementById('pg-modal-backdrop');
    if (backdrop) backdrop.classList.remove('is-open');
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.PharmaGo.closeModal();
  });
})();
