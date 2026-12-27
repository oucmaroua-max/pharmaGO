/* ==========================================================================
   PharmaGo — Données centralisées (contexte algérien : Alger, DA, CNAS)
   Règle domaine : aucune quantité exacte de stock côté patient.
   ========================================================================== */

window.PharmaGo = window.PharmaGo || {};

window.PharmaGo.DATA = {
  pharmacies: [
    {
      id: 'el-amel',
      name: 'Pharmacie El Amel',
      commune: 'Alger Centre',
      wilaya: 'Alger',
      address: '42 Rue Didouche Mourad, Alger Centre',
      phone: '021 63 45 12',
      telHref: 'tel:+21321634512',
      distanceKm: 0.35,
      distanceLabel: '350 m',
      isOpen: true,
      hours: '08:00 – 22:00',
      isOnGuard: true,
      guardUntil: '08:00',
      updatedAgo: '10 min',
      mapPos: { x: 46, y: 44 },
      stock: {
        'doliprane-1000': { status: 'available', price: 180 },
        'augmentin-1g': { status: 'low', price: 1240 },
        'amoxicilline-500': { status: 'available', price: 320 },
        'spasfon-80': { status: 'available', price: 290 }
      }
    },
    {
      id: 'ibn-sina',
      name: 'Pharmacie Ibn Sina',
      commune: 'Hydra',
      wilaya: 'Alger',
      address: 'Place El Qods, Hydra, Alger',
      phone: '021 60 18 94',
      telHref: 'tel:+21321601894',
      distanceKm: 0.85,
      distanceLabel: '850 m',
      isOpen: true,
      hours: '08:30 – 21:30',
      isOnGuard: true,
      guardUntil: '08:00',
      updatedAgo: '10 min',
      mapPos: { x: 64, y: 66 },
      stock: {
        'doliprane-1000': { status: 'low', price: 185 },
        'augmentin-1g': { status: 'available', price: 1240 },
        'amoxicilline-500': { status: 'available', price: 330 },
        'spasfon-80': { status: 'out', price: 295 }
      }
    },
    {
      id: 'didouche',
      name: 'Pharmacie Didouche',
      commune: "Sidi M'Hamed",
      wilaya: 'Alger',
      address: "18 Boulevard Krim Belkacem, Sidi M'Hamed",
      phone: '021 71 22 40',
      telHref: 'tel:+21321712240',
      distanceKm: 1.4,
      distanceLabel: '1,4 km',
      isOpen: true,
      hours: '08:00 – 20:30',
      isOnGuard: false,
      guardUntil: null,
      updatedAgo: '10 min',
      mapPos: { x: 30, y: 58 },
      stock: {
        'doliprane-1000': { status: 'available', price: 180 },
        'augmentin-1g': { status: 'out', price: 1250 },
        'amoxicilline-500': { status: 'available', price: 315 },
        'spasfon-80': { status: 'low', price: 290 }
      }
    },
    {
      id: 'el-biar',
      name: 'Pharmacie El Biar',
      commune: 'El Biar',
      wilaya: 'Alger',
      address: '91 Avenue Ali Khodja, El Biar, Alger',
      phone: '021 92 14 78',
      telHref: 'tel:+21321921478',
      distanceKm: 2.1,
      distanceLabel: '2,1 km',
      isOpen: false,
      hours: '08:30 – 19:30',
      isOnGuard: false,
      guardUntil: null,
      updatedAgo: '10 min',
      mapPos: { x: 24, y: 28 },
      stock: {
        'doliprane-1000': { status: 'out', price: 190 },
        'augmentin-1g': { status: 'low', price: 1260 },
        'amoxicilline-500': { status: 'low', price: 325 },
        'spasfon-80': { status: 'available', price: 290 }
      }
    }
  ],

  medications: [
    {
      id: 'doliprane-1000',
      name: 'Doliprane 1000 mg',
      shortName: 'Doliprane 1000',
      form: 'Boîte de 8 comprimés',
      dci: 'Paracétamol',
      defaultPrice: 180,
      chifaEligible: true
    },
    {
      id: 'augmentin-1g',
      name: 'Augmentin 1 g',
      shortName: 'Augmentin 1 g',
      form: 'Boîte de 14 comprimés',
      dci: 'Amoxicilline / Ac. clavulanique',
      defaultPrice: 1240,
      chifaEligible: true
    },
    {
      id: 'amoxicilline-500',
      name: 'Amoxicilline 500 mg',
      shortName: 'Amoxicilline 500',
      form: 'Boîte de 12 gélules',
      dci: 'Amoxicilline',
      defaultPrice: 320,
      chifaEligible: true
    },
    {
      id: 'spasfon-80',
      name: 'Spasfon Lyoc 80 mg',
      shortName: 'Spasfon Lyoc',
      form: 'Boîte de 10 lyophilisats',
      dci: 'Phloroglucinol',
      defaultPrice: 290,
      chifaEligible: true
    }
  ],

  defaultUser: {
    name: 'Amine Benali',
    firstName: 'Amine',
    phone: '05 50 12 34 56',
    location: 'Alger Centre · 16000',
    commune: 'Alger Centre',
    role: 'patient',
    chifaNumber: '•••• •••• 4829 16',
    chifaCoverage: 80,
    pickupReminders: true,
    isAuthenticated: true
  },

  defaultBeneficiaries: [
    {
      id: 'ben-1',
      name: 'Amine Benali',
      relation: 'Assuré principal',
      chifaShort: '•••• 4829 16',
      icon: 'person',
      primary: true
    },
    {
      id: 'ben-2',
      name: 'Yasmine Benali',
      relation: 'Conjointe',
      chifaShort: '•••• 4829 02',
      icon: 'person',
      primary: false
    },
    {
      id: 'ben-3',
      name: 'Sami Benali',
      relation: 'Enfant',
      chifaShort: '•••• 4829 03',
      icon: 'child_care',
      primary: false
    }
  ],

  defaultReservations: [
    {
      id: 'PG-4821',
      qrCode: 'PG-4821-ALG',
      pharmacyId: 'el-amel',
      pharmacyName: 'Pharmacie El Amel',
      status: 'confirmed',
      createdAt: '14:10',
      confirmedAt: '14:18',
      pickupUntil: '19:30',
      dateLabel: "Aujourd'hui",
      useChifa: true,
      beneficiaryName: 'Amine Benali',
      items: [
        { medId: 'doliprane-1000', name: 'Doliprane 1000 mg', qty: 1, price: 180 },
        { medId: 'augmentin-1g', name: 'Augmentin 1 g', qty: 1, price: 1240 }
      ]
    },
    {
      id: 'PG-4824',
      qrCode: 'PG-4824-ALG',
      pharmacyId: 'ibn-sina',
      pharmacyName: 'Pharmacie Ibn Sina',
      status: 'pending',
      createdAt: 'Il y a 5 min',
      confirmedAt: null,
      pickupUntil: '20:30',
      dateLabel: "Aujourd'hui",
      useChifa: false,
      beneficiaryName: 'Amine Benali',
      items: [
        { medId: 'spasfon-80', name: 'Spasfon Lyoc 80 mg', qty: 1, price: 295 }
      ]
    },
    {
      id: 'PG-4790',
      qrCode: 'PG-4790-ALG',
      pharmacyId: 'didouche',
      pharmacyName: 'Pharmacie Didouche',
      status: 'picked_up',
      createdAt: '18 déc.',
      confirmedAt: '18 déc.',
      pickupUntil: null,
      dateLabel: '18 déc.',
      useChifa: true,
      beneficiaryName: 'Yasmine Benali',
      items: [
        { medId: 'amoxicilline-500', name: 'Amoxicilline 500 mg', qty: 1, price: 315 }
      ]
    },
    {
      id: 'PG-4762',
      qrCode: 'PG-4762-ALG',
      pharmacyId: 'el-biar',
      pharmacyName: 'Pharmacie El Biar',
      status: 'refused',
      reason: 'Rupture survenue au comptoir',
      createdAt: '12 déc.',
      dateLabel: '12 déc.',
      useChifa: false,
      beneficiaryName: 'Amine Benali',
      items: [
        { medId: 'augmentin-1g', name: 'Augmentin 1 g', qty: 1, price: 1260 }
      ]
    },
    {
      id: 'PG-4731',
      qrCode: 'PG-4731-ALG',
      pharmacyId: 'ibn-sina',
      pharmacyName: 'Pharmacie Ibn Sina',
      status: 'cancelled',
      createdAt: '05 déc.',
      dateLabel: '05 déc.',
      useChifa: false,
      beneficiaryName: 'Sami Benali',
      items: [
        { medId: 'doliprane-1000', name: 'Doliprane 1000 mg', qty: 1, price: 185 }
      ]
    },
    {
      id: 'PG-4702',
      qrCode: 'PG-4702-ALG',
      pharmacyId: 'el-amel',
      pharmacyName: 'Pharmacie El Amel',
      status: 'expired',
      reason: 'Délai de retrait dépassé',
      createdAt: '01 déc.',
      dateLabel: '01 déc.',
      useChifa: false,
      beneficiaryName: 'Amine Benali',
      items: [
        { medId: 'spasfon-80', name: 'Spasfon Lyoc 80 mg', qty: 1, price: 290 }
      ]
    }
  ],

  defaultNotifications: [
    {
      id: 'notif-1',
      type: 'ready',
      icon: 'inventory_2',
      tone: 'available',
      title: 'Commande prête',
      time: 'Il y a 5 min',
      message: 'Votre réservation #PG-4821 est prête à la Pharmacie El Amel.',
      read: false,
      href: 'confirmation.html?id=PG-4821'
    },
    {
      id: 'notif-2',
      type: 'expiring',
      icon: 'schedule',
      tone: 'low',
      title: 'Expire bientôt',
      time: 'Il y a 25 min',
      message: "Retirez votre traitement avant 19:30 aujourd'hui.",
      read: false,
      href: 'confirmation.html?id=PG-4821'
    },
    {
      id: 'notif-3',
      type: 'confirmed',
      icon: 'check_circle',
      tone: 'sage',
      title: 'Réservation confirmée',
      time: 'Il y a 1 h',
      message: 'Pharmacie El Amel a confirmé Doliprane 1000 mg et Augmentin 1 g.',
      read: true,
      href: 'confirmation.html?id=PG-4821'
    },
    {
      id: 'notif-4',
      type: 'restock',
      icon: 'notifications_active',
      tone: 'neutral',
      title: 'Retour en stock',
      time: 'Hier',
      message: 'Augmentin 1 g est de nouveau disponible à la Pharmacie Ibn Sina.',
      read: true,
      href: 'pharmacie.html?id=ibn-sina'
    }
  ],

  defaultPrescription: [
    { medId: 'doliprane-1000', name: 'Doliprane 1000 mg', checked: true },
    { medId: 'augmentin-1g', name: 'Augmentin 1 g', checked: true },
    { medId: 'amoxicilline-500', name: 'Amoxicilline 500 mg', checked: true },
    { medId: 'spasfon-80', name: 'Spasfon Lyoc 80 mg', checked: true }
  ]
};
