/* PharmaGo — à charger APRÈS le script de la page */
document.addEventListener('DOMContentLoaded', () => {
  const PG = window.PharmaGo;
  const { DATA, store, escapeHtml } = PG;
  const $ = (s) => document.querySelector(s);
  const add = (el, where, html) => el && el.insertAdjacentHTML(where, html);
  const chips = (base) => `<div class="chips-row rf-chips">${DATA.medications.map((m) =>
    `<a class="chip" href="${base}recherche.html?q=${encodeURIComponent(m.shortName)}">${escapeHtml(m.shortName)}</a>`).join('')}</div>`;
  const stats = (items) => items.map(([n, label, href]) =>
    `<a href="${href}"><strong>${n}</strong><span>${label}</span></a>`).join('');

  /* 1. Page d’accueil publique : recherche directe + FAQ */
  if ($('.landing-hero')) {
    add($('.landing-cta-group'), 'beforebegin', `
      <form class="rf-search" action="pages/recherche.html" role="search">
        <input class="input" type="search" name="q" required placeholder="Nom du médicament" aria-label="Nom du médicament">
        <button class="btn btn-primary">Rechercher</button>
      </form>${chips('pages/')}`);
    const faq = [
      ['La réservation est-elle payante ?', 'Non. Vous payez vos médicaments au comptoir, rien en ligne.'],
      ['Proposez-vous la livraison ?', 'Non, le retrait se fait uniquement à la pharmacie.'],
      ['La carte Chifa est-elle réellement connectée ?', 'Pas encore : c’est une simulation, aucune donnée n’est envoyée à la CNAS.']
    ];
    add($('#comment-ca-marche'), 'afterend', `
      <section class="landing-section rf-faq"><h2 class="t-headline-lg" style="margin-bottom:16px">Questions fréquentes</h2>
      ${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`);
  }

  /* 2. Tableau de bord : résumé chiffré + raccourcis */
  if ($('#active-reservation-slot')) {
    const guard = DATA.pharmacies.filter((p) => p.isOnGuard && p.isOpen).length;
    add($('#home-search-form'), 'afterend', chips('') + `<nav class="rf-stats rf-cross" aria-label="Résumé">${stats([
      [store.activeReservationsCount(), 'Réservations en cours', 'reservations.html'],
      [store.unreadCount(), 'Notifications non lues', 'notifications.html'],
      [guard, 'Pharmacies de garde ouvertes', 'pharmacies-de-garde.html']])}</nav>`);
  }

  /* 3. Profil : en-tête avec initiales + compteurs à jour */
  const name = $('#profile-name');
  if (name) {
    const card = name.closest('section');
    card.classList.add('rf-identity', 'rf-cross');
    add(card, 'afterend', '<nav class="rf-stats" id="rf-profile-stats" aria-label="Mon activité"></nav>');
    const update = () => {
      const s = store.get();
      card.querySelector('.feature-icon').textContent =
        s.user.name.split(/\s+/).slice(0, 2).map((w) => w.charAt(0).toUpperCase()).join('');
      $('#rf-profile-stats').innerHTML = stats([
        [s.reservations.length, 'Réservations', 'reservations.html'],
        [s.beneficiaries.filter((b) => !b.primary).length, 'Ayants droit', 'carte-chifa.html'],
        [s.savedPharmacies.length, 'Pharmacies favorites', 'recherche.html']]);
    };
    update();
    new MutationObserver(update).observe($('#profile-saved-pharmacies'), { childList: true });
  }
});