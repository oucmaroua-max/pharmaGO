/* ==========================================================================
   PharmaGo — Logique Notifications
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { store, mountShell, toast, escapeHtml } = window.PharmaGo;

  mountShell({ active: 'notifications', hideBottomNav: true });

  const listEl = document.getElementById('notifications-list');
  const summaryEl = document.getElementById('notif-summary');
  const markAllBtn = document.getElementById('mark-all-read-btn');

  const toneStyles = {
    available: 'background:var(--color-available-tint);color:var(--color-available);',
    low: 'background:var(--color-low-tint);color:var(--color-low);',
    sage: 'background:var(--color-soft-sage);color:var(--color-primary);',
    neutral: 'background:var(--color-surface-beige);color:var(--color-text);'
  };

  function render() {
    const items = store.get().notifications;
    const unread = items.filter((n) => !n.read).length;
    summaryEl.textContent = unread
      ? `${unread} non lue${unread > 1 ? 's' : ''} · ${items.length} au total`
      : `${items.length} récentes · tout est lu`;
    markAllBtn.disabled = unread === 0;

    listEl.innerHTML = items.map((n) => `
      <a href="${escapeHtml(n.href || 'reservations.html')}" class="notif-card ${n.read ? '' : 'is-unread'}" data-notif-id="${escapeHtml(n.id)}">
        <span class="notif-icon" style="${toneStyles[n.tone] || toneStyles.neutral}">
          <span class="icon icon-md">${escapeHtml(n.icon)}</span>
        </span>
        <div class="stack-sm" style="gap:4px;flex:1;min-width:0;">
          <div class="flex-between">
            <h2 class="t-title" style="font-size:1rem;">${escapeHtml(n.title)}</h2>
            <span class="t-label-sm t-muted nowrap">${escapeHtml(n.time)}</span>
          </div>
          <p class="t-label-md t-secondary">${escapeHtml(n.message)}</p>
        </div>
        ${n.read ? '' : '<span class="notif-dot-unread" aria-label="Non lue"></span>'}
      </a>
    `).join('');

    listEl.querySelectorAll('.notif-card').forEach((card) => {
      card.addEventListener('click', () => {
        store.markNotificationRead(card.dataset.notifId);
      });
    });
  }

  markAllBtn.addEventListener('click', () => {
    store.markAllNotificationsRead();
    toast('Toutes les notifications ont été marquées comme lues', 'success');
    mountShell({ active: 'notifications', hideBottomNav: true });
    render();
  });

  render();
});
