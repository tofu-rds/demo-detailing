/* ==========================================================
   CONFIG — seul fichier à modifier pour un nouveau client.
   ========================================================== */
window.SITE_CONFIG = {
  // --- Identité ---------------------------------------------------------
  businessName: "Atelier Vantage",
  city: "Lyon",
  tagline: "Detailing automobile premium",
  heroTitle: "Votre voiture, comme au premier jour.",
  heroSubtitle:
    "Nettoyage premium, polissage, protection céramique et covering. Un atelier indépendant, des produits professionnels, un résultat garanti.",
  accentColor: "#C9A24B",          // doré · alternative sportive : "#E5322D"
  whatsappNumber: "33612345678",   // format international, sans + ni espaces
  instagramHandle: "atelier.vantage",
  googleRating: 4.9,
  reviewCount: 127,

  // --- Coordonnées (fictives) ------------------------------------------
  address: "14 rue des Ateliers, 69003 Lyon",
  hours: [
    ["Lundi – Vendredi", "8h30 – 18h30"],
    ["Samedi", "9h00 – 16h00"],
    ["Dimanche", "Fermé"]
  ],

  // --- Estimation ------------------------------------------------------
  currency: "€",
  rangePercent: 10,   // fourchette ± en %
  roundTo: 5,         // arrondi des prix affichés

  // Gabarits : priceMultiplier = coefficient de prix ; durationFactor = coefficient de durée
  vehicleSizes: [
    { id: "citadine",  label: "Citadine",           example: "Clio, 208, Polo",         priceMultiplier: 1.0,  durationFactor: 1.0 },
    { id: "berline",   label: "Berline / Compacte", example: "Golf, Série 3, Classe C", priceMultiplier: 1.2,  durationFactor: 1.15 },
    { id: "suv",       label: "SUV / 4x4",          example: "Q5, X3, Tiguan",          priceMultiplier: 1.4,  durationFactor: 1.3 },
    { id: "utilitaire",label: "Utilitaire",         example: "Trafic, Transit, Vito",   priceMultiplier: 1.6,  durationFactor: 1.5 }
  ],

  // Prestations : basePrice = prix en citadine ; durationMin = minutes en citadine
  services: [
    { id: "lavage",   icon: "drop",   label: "Lavage complet intérieur / extérieur",
      description: "Décontamination, lavage deux seaux, aspiration, plastiques et vitres.",
      basePrice: 90,  durationMin: 180 },
    { id: "polish",   icon: "spark",  label: "Rénovation & Polissage",
      description: "Correction des micro-rayures et hologrammes, brillance profonde.",
      basePrice: 350, durationMin: 480 },
    { id: "ceramic",  icon: "shield", label: "Protection Céramique",
      description: "Polissage léger + céramique 3 ans : hydrophobie et brillance durables.",
      basePrice: 650, durationMin: 840 },
    { id: "leather",  icon: "seat",   label: "Pack Intérieur Cuir",
      description: "Nettoyage en profondeur, nourrissage et protection des cuirs.",
      basePrice: 140, durationMin: 180 }
  ],

  // Options : prix fixe, quel que soit le gabarit
  options: [
    { id: "engine",  label: "Nettoyage compartiment moteur", price: 40, durationMin: 45 },
    { id: "optics",  label: "Rénovation des optiques",       price: 60, durationMin: 60 },
    { id: "glass",   label: "Traitement hydrophobe vitres",  price: 35, durationMin: 30 },
    { id: "wheels",  label: "Soin jantes (décontamination + protection)", price: 50, durationMin: 60 }
  ],

  // --- Preuves sociales -------------------------------------------------
  reviews: [
    { name: "Karim B.", car: "Audi A4", stars: 5,
      text: "Ma voiture a 6 ans et on dirait qu'elle sort de concession. Le polissage a effacé presque toutes les rayures. Travail d'orfèvre." },
    { name: "Sophie L.", car: "Peugeot 3008", stars: 5,
      text: "Pack cuir + lavage complet : l'intérieur sent bon, les sièges sont souples. Devis respecté au centime, équipe très pro." },
    { name: "Thomas R.", car: "BMW Série 1", stars: 5,
      text: "Traitement céramique posé il y a 8 mois : l'eau perle encore comme au premier jour. Je recommande les yeux fermés." }
  ],
  strengths: [
    { icon: "flask",  title: "Produits professionnels", text: "Gammes utilisées par les ateliers de préparation, sans compromis ni raccourcis." },
    { icon: "lock",   title: "Atelier sécurisé",        text: "Local fermé, vidéosurveillance et assurance : votre véhicule dort en sécurité." },
    { icon: "check",  title: "Garantie résultat",       text: "Pas satisfait ? Nous reprenons la prestation gratuitement sous 7 jours." }
  ],

  // --- FAQ ----------------------------------------------------------------
  faq: [
    { q: "Combien de temps dois-je laisser mon véhicule ?",
      a: "De 3 heures pour un lavage complet à 2 jours pour une protection céramique. La durée estimée s'affiche dans votre devis." },
    { q: "Le tarif de l'estimation est-il définitif ?",
      a: "Non, c'est une fourchette indicative. Le tarif exact est confirmé après diagnostic de l'état réel du véhicule (rayures, salissures, matières)." },
    { q: "Combien de temps dure la protection céramique ?",
      a: "Notre traitement est garanti 3 ans avec un entretien simple (lavage doux deux fois par mois recommandé)." },
    { q: "Comment prendre rendez-vous ?",
      a: "Envoyez votre estimation par WhatsApp : nous vous répondons le jour même avec les prochaines disponibilités." }
  ]
};
