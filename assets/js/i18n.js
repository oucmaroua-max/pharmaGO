/* ==========================================================================
   PharmaGo — Traductions FR / AR (préparation RTL complète)
   ========================================================================== */

window.PharmaGo = window.PharmaGo || {};

window.PharmaGo.I18N = {
  fr: {
    'nav.home': 'Accueil',
    'nav.search': 'Recherche',
    'nav.reservations': 'Réservations',
    'nav.chifa': 'Chifa',
    'nav.profile': 'Profil',
    'nav.guard': 'Pharmacies de garde',
    'nav.scan': 'Scanner ordonnance',
    'nav.notifications': 'Notifications',
    'nav.landing': 'Présentation',
    'nav.section.services': 'Services rapides',
    'nav.section.account': 'Mon compte',
    'status.available': 'Disponible',
    'status.low': 'Stock faible',
    'status.out': 'Rupture',
    'status.open': 'Ouvert',
    'status.closed': 'Fermé',
    'status.guard': 'De garde',
    'res.pending': 'En attente',
    'res.confirmed': 'Confirmée',
    'res.ready': 'Prête au comptoir',
    'res.picked_up': 'Retirée',
    'res.refused': 'Refusée',
    'res.cancelled': 'Annulée',
    'res.expired': 'Expirée',
    'action.call': 'Appeler',
    'action.directions': 'Itinéraire',
    'action.choose_pharmacy': 'Choisir cette pharmacie',
    'action.send_request': 'Envoyer la demande',
    'action.see_qr': 'Voir le QR',
    'action.see_all': 'Tout voir',
    'action.map': 'Carte',
    'action.list': 'Liste',
    'action.back': 'Retour',
    'auth.welcome': 'Bienvenue sur PharmaGo',
    'auth.subtitle': 'Choisissez votre profil pour continuer.',
    'auth.signup': 'Inscription',
    'auth.login': 'Connexion',
    'auth.create': 'Créer mon compte',
    'auth.signin': 'Se connecter',
    'home.greeting': 'Bonjour,',
    'home.search_ph': 'Rechercher un médicament (ex. Doliprane 1000)',
    'home.scan': 'Scanner une ordonnance',
    'home.guard': 'Pharmacies de garde',
    'home.current_res': 'Réservation en cours',
    'home.nearby': 'Pharmacies à proximité',
    'profile.title': 'Mon profil',
    'notif.title': 'Notifications',
    'chifa.title': 'Carte Chifa',
    'res.title': 'Mes réservations'
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.search': 'بحث',
    'nav.reservations': 'حجوزاتي',
    'nav.chifa': 'شفاء',
    'nav.profile': 'حسابي',
    'nav.guard': 'صيدليات المناوبة',
    'nav.scan': 'مسح الوصفة',
    'nav.notifications': 'الإشعارات',
    'nav.landing': 'الصفحة الرئيسية',
    'nav.section.services': 'خدمات سريعة',
    'nav.section.account': 'حسابي',
    'status.available': 'متوفر',
    'status.low': 'مخزون قليل',
    'status.out': 'غير متوفر',
    'status.open': 'مفتوح',
    'status.closed': 'مغلق',
    'status.guard': 'مناوبة',
    'res.pending': 'قيد الانتظار',
    'res.confirmed': 'مؤكد',
    'res.ready': 'جاهز بالصيدلية',
    'res.picked_up': 'تم الاستلام',
    'res.refused': 'مرفوض',
    'res.cancelled': 'ملغى',
    'res.expired': 'منتهي الصلاحية',
    'action.call': 'اتصال',
    'action.directions': 'الاتجاهات',
    'action.choose_pharmacy': 'اختر هذه الصيدلية',
    'action.send_request': 'إرسال الطلب',
    'action.see_qr': 'عرض رمز QR',
    'action.see_all': 'عرض الكل',
    'action.map': 'خريطة',
    'action.list': 'قائمة',
    'action.back': 'رجوع',
    'auth.welcome': 'مرحباً بكم في فارماغو',
    'auth.subtitle': 'اختر نوع حسابك للمتابعة.',
    'auth.signup': 'إنشاء حساب',
    'auth.login': 'تسجيل الدخول',
    'auth.create': 'إنشاء حسابي',
    'auth.signin': 'دخول',
    'home.greeting': 'مرحباً،',
    'home.search_ph': 'ابحث عن دواء (مثال: Doliprane 1000)',
    'home.scan': 'مسح وصفة طبية',
    'home.guard': 'صيدليات المناوبة',
    'home.current_res': 'الحجز الحالي',
    'home.nearby': 'صيدليات قريبة منك',
    'profile.title': 'ملفي الشخصي',
    'notif.title': 'الإشعارات',
    'chifa.title': 'بطاقة الشفاء',
    'res.title': 'حجوزاتي'
  }
};

window.PharmaGo.t = function (key, fallback) {
  const lang = window.PharmaGo.store ? window.PharmaGo.store.get().lang : 'fr';
  const dict = window.PharmaGo.I18N[lang] || window.PharmaGo.I18N.fr;
  return dict[key] || window.PharmaGo.I18N.fr[key] || fallback || key;
};

window.PharmaGo.applyI18n = function () {
  const lang = window.PharmaGo.store ? window.PharmaGo.store.get().lang : 'fr';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const txt = window.PharmaGo.t(key);
    if (txt) el.textContent = txt;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const txt = window.PharmaGo.t(key);
    if (txt) el.setAttribute('placeholder', txt);
  });

  document.querySelectorAll('.lang-toggle button').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });
};
