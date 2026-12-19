// Tous les textes visibles du site, en français.
// Pour ajouter l'arabe ou l'anglais : créer ar.ts / en.ts avec la même forme.

export const fr = {
  nav: {
    label: 'Navigation principale',
    home: 'Accueil',
    webmaster: 'Webmaster',
    applications: 'Applications',
    contact: 'Contact',
    whatsapp: 'WhatsApp',
    menu: 'Menu',
    close: 'Fermer le menu',
    skip: 'Aller au contenu',
  },

  floatingWhatsapp: 'Écrire sur WhatsApp',

  footer: {
    tagline: 'Sites web et applications sur mesure, conçus et développés à Al Hoceima.',
    contactTitle: 'Contact',
    pagesTitle: 'Pages',
    location: 'Al Hoceima, Maroc',
    rights: 'Tous droits réservés.',
  },

  seo: {
    home: {
      title: 'GoWebs — Sites web & applications sur mesure à Al Hoceima',
      description:
        "Création de sites web et d'applications de gestion sur mesure pour les entreprises, les associations et les particuliers, partout au Maroc. Prix clairs, contact direct avec l’équipe qui réalise votre projet.",
    },
    webmaster: {
      title: 'Création de site web — prix en MAD | GoWebs',
      description:
        'Site vitrine, e-commerce, réservation, multilingue : calculez le prix de votre site web en dirhams et parlons-en sur WhatsApp.',
    },
    applications: {
      title: 'Applications de gestion sur mesure | GoWebs',
      description:
        'Applications pour pharmacie, salle de sport, point de vente, stock et entreprise. R-GYM, gestion de salle de sport avec pointage biométrique.',
    },
    contact: {
      title: 'Contact | GoWebs',
      description: 'Parlons de votre projet sur WhatsApp ou par email. Réponse en moins de 24 h.',
    },
    notFound: {
      title: 'Page introuvable | GoWebs',
      description: "Cette page n'existe pas.",
    },
  },

  notFound: {
    title: 'Cette page est sortie de son orbite.',
    text: "L'adresse n'existe pas ou a changé.",
    cta: "Revenir à l'accueil",
  },

  work: {
    label: 'Réalisations',
    title: 'Projets réalisés',
    text: 'De vrais projets, pour de vrais clients. Survolez ou touchez une fenêtre pour la faire défiler.',
    visit: 'Voir le site',
    more: 'Voir les réalisations',
    items: [
      {
        name: 'RocStones',
        kind: 'Béton ciré, partout au Maroc',
        url: 'rocstones.ma',
        href: 'https://rocstones.ma',
        image: '/images/work/rocstones.webp',
        text: 'Béton ciré et revêtements décoratifs partout au Maroc. Site en cinq langues, galerie de réalisations et mode sombre.',
      },
      {
        name: 'BNT Luxury Cars',
        kind: 'Location de voitures, Al Hoceima et Nador',
        url: 'bnt.ma',
        href: 'https://www.bnt.ma',
        image: '/images/work/bnt.webp',
        text: 'Location de voitures à Al Hoceima et Nador. Recherche par lieu et par dates, présentation de la flotte et réservation en ligne.',
      },
      {
        name: 'AM Atelier',
        kind: 'Microciment et béton ciré',
        url: 'Projet en cours',
        status: 'Bientôt en ligne',
        image: '/images/work/am-atelier.webp',
        text: 'Microciment et béton ciré haut de gamme au Maroc. Simulateur de couleurs et de finitions, avant / après, projets, site en français et en anglais.',
      },
    ],
    also: 'Nous avons aussi créé la boutique en ligne Skinino, cosmétiques.',
  },
  home: {
    hero: {
      title: 'Sites web et applications sur mesure pour les entreprises, les associations et les particuliers.',
      subtitle: 'Vous parlez directement à l’équipe qui réalise votre projet.',
      ctaWeb: 'Créer mon site web',
      ctaApp: 'Créer mon application',
    },
    whatIDo: {
      label: 'Ce que nous faisons',
      title: 'Du site vitrine à',
      accent: 'l’application',
      web: {
        title: 'Des sites web',
        text: 'Pour que vos clients vous trouvent sur Google, voient vos horaires, votre adresse et vos prix, et vous écrivent sur WhatsApp.',
        items: ['Site vitrine', 'Boutique en ligne', 'Réservation', 'Site en plusieurs langues'],
        cta: 'Voir les sites web et les prix',
        price: 'Site vitrine dès 3.000 MAD',
      },
      apps: {
        title: 'Des applications',
        text: 'Pour remplacer le cahier et le fichier Excel : ventes, stock, clients et abonnements au même endroit.',
        items: ['Pharmacie', 'Salle de sport', 'Point de vente et stock', 'Gestion d’entreprise'],
        cta: 'Voir les applications',
        price: 'Prix sur devis',
      },
    },
    about: {
      label: 'Qui sommes-nous',
      title: 'L’équipe GoWebs, à Al Hoceima.',
      p1: 'Depuis plus de 10 ans, nous créons des sites web et des applications pour des entreprises, des associations et des particuliers. Chaque projet GoWebs est conçu et développé par notre équipe.',
      p2: 'Pas d’intermédiaire : quand vous nous écrivez sur WhatsApp, vous parlez à ceux qui réalisent votre projet, en français, darija et espagnol.',
      cta: 'Écrire à l’équipe',
      alt: 'Rafik, fondateur de GoWebs',
      caption: 'Rafik, fondateur de GoWebs',
      message: 'Bonjour GoWebs, je souhaite parler de mon projet avec votre équipe.',
    },
    motto: "L'image de votre entreprise, c'est ce qui compte.",
    mottoBy: 'L’équipe GoWebs',
    why: {
      label: 'Comment nous travaillons',
      title: 'Pourquoi travailler avec nous',
      items: [
        { value: 3000, unit: 'MAD', prefix: 'dès', title: 'Des prix affichés', text: 'Le calculateur vous donne une estimation en dirhams avant même de nous écrire.' },
        { value: 24, unit: 'h', prefix: '<', title: 'Une réponse rapide', text: 'Nous répondons sur WhatsApp en moins de 24 h, sans jargon technique.' },
        { value: 30, unit: 'jours', prefix: '', title: 'Un suivi après la mise en ligne', text: '30 jours de support inclus, puis une maintenance mensuelle si vous voulez.' },
        { value: 100, unit: '%', prefix: '', title: 'Tout vous appartient', text: 'Vous recevez tous les accès : hébergement, domaine, administration.' },
      ],
    },
    process: {
      title: 'Comment ça marche',
      label: 'Les étapes',
      steps: [
        { title: 'On en parle', text: 'Vous nous expliquez votre activité sur WhatsApp. Nous vous proposons une solution et un prix clair.' },
        { title: 'Nous construisons', text: 'Nous commençons sous 48 h après votre accord. Vous voyez l’avancement et vous validez chaque étape.' },
        { title: 'Mise en ligne', text: 'Votre site ou votre application est en ligne. Nous vous montrons comment l’utiliser, et nous restons disponibles.' },
      ],
    },
    finalCta: {
      title: 'Un projet en tête ?',
      text: 'Décrivez-le en deux lignes sur WhatsApp. Nous vous répondons avec une première estimation.',
      cta: 'Décrire mon projet sur WhatsApp',
      message: 'Bonjour GoWebs, j’ai un projet et j’aimerais en parler.',
    },
  },

  webmaster: {
    intro: {
      title: 'Des sites web qui travaillent pour votre entreprise.',
      text: 'Chaque site est conçu pour votre activité, rapide sur mobile et facile à mettre à jour.',
      cta: 'Calculer mon devis',
    },
    services: {
      title: 'Ce que nous pouvons créer',
      heading: 'Un site adapté à votre activité',
      items: [
        { title: 'Site vitrine', art: 'vitrine', icon: 'globe', text: 'Présenter votre activité, vos horaires, votre adresse sur Google Maps.' },
        { title: 'E-commerce', art: 'ecommerce', icon: 'cart', text: 'Vendre en ligne avec panier, paiement et suivi des commandes.' },
        { title: 'Portfolio', art: 'portfolio', icon: 'image', text: 'Montrer vos réalisations : photographe, architecte, artisan.' },
        { title: 'Blog', art: 'blog', icon: 'pen', text: 'Publier des articles et attirer des visiteurs depuis Google.' },
        { title: 'Réservation', art: 'reservation', icon: 'calendar', text: 'Tables, chambres, rendez-vous : vos clients réservent seuls.' },
        { title: 'Espace membre', art: 'membre', icon: 'lock', text: 'Un accès privé pour vos clients ou adhérents.' },
        { title: 'Multilingue', art: 'multilingue', icon: 'languages', text: 'Français, arabe, anglais, espagnol.' },
        { title: 'SEO', art: 'seo', icon: 'search', text: 'Être trouvé sur Google par les clients de votre ville.' },
      ],
    },
    examples: {
      label: 'Exemples',
      title: 'Exemples de réalisations possibles',
      text: 'Survolez ou touchez une fenêtre pour faire défiler le site.',
      disclaimer: 'Projets fictifs, créés pour illustrer ce que nous pouvons réaliser.',
    },
    calculator: {
      label: 'Votre devis',
      title: 'Calculez votre devis',
      text: "Choisissez vos options : le prix s'affiche en direct, en dirhams.",
      groups: { type: 'Type de site', pages: 'Nombre de pages', design: 'Design', seo: 'Référencement (SEO)', extras: 'Options' },
      estimateLabel: 'Estimation',
      summaryLabel: 'Votre sélection',
      note: 'Estimation pour la création. Le prix final peut varier.',
      yearly: 'Frais annuels non inclus : hébergement à partir de 400 MAD/an, nom de domaine à partir de 150 MAD/an.',
      autonomy: 'Autonomie totale : vous recevez tous les accès pour renouveler vous-même hébergement et domaine.',
      tranquility: 'Option « Tranquillité » : nous gérons les renouvellements et la maintenance technique, pour un forfait unique de 500 MAD au début du projet.',
      cta: 'Discuter de ce devis',
    },
    included: {
      label: 'Inclus',
      title: 'Inclus dans chaque site',
      items: [
        'Design adapté au mobile, à la tablette et à l’ordinateur',
        'Certificat SSL (cadenas https)',
        'Formation pour modifier vos textes et images',
        '30 jours de support gratuit après la mise en ligne',
        'Petits ajustements pendant le projet',
        'Bouton WhatsApp et plan Google Maps',
      ],
      other: 'Paiement en ligne (e-commerce) et réservation sont des options du calculateur. Une autre intégration (CRM, logiciel de caisse…) ? Sur devis.',
    },
    payment: {
      label: 'Paiement',
      title: 'Paiement en trois fois',
      steps: [
        { pct: '30 %', title: 'Lancement', text: 'On confirme le projet, nous commençons le design.' },
        { pct: '40 %', title: 'Version de démonstration', text: 'Vous testez le site et demandez vos ajustements.' },
        { pct: '30 %', title: 'Mise en ligne', text: 'Après les derniers tests, le site est publié.' },
      ],
      discount: '5 % de remise si vous réglez la totalité au démarrage.',
    },
    practical: {
      label: 'En pratique',
      title: 'Délais et suivi',
    },
    delays: {
      title: 'Délais',
      items: [
        { label: 'Site vitrine', value: '2 à 3 semaines' },
        { label: 'E-commerce', value: '6 à 8 semaines' },
        { label: 'Démarrage', value: 'sous 48 h après confirmation' },
      ],
    },
    after: {
      title: 'Après la mise en ligne',
      text: '30 jours de support gratuit pour vos questions et petites corrections. Ensuite, une maintenance mensuelle à partir de 990 MAD/mois : mises à jour de sécurité, sauvegardes, support prioritaire et heures de développement.',
    },
    tech: {
      title: 'Technologies',
      text: 'Nous choisissons l’outil adapté à votre projet, pas l’inverse.',
      items: ['WordPress', 'WooCommerce', 'React', 'Node.js', 'Laravel', 'Python'],
    },
    faq: {
      title: 'Questions fréquentes',
      more: 'Une autre question ? Écrivez-nous, nous vous répondons directement.',
      cta: 'Poser ma question',
      message: 'Bonjour GoWebs, j’ai une question sur la création de mon site.',
      items: [
        {
          q: 'Que comprend le prix ? Y a-t-il des frais cachés ?',
          a: "Le prix couvre la création : design, développement, mise en ligne, formation et 30 jours de support. L'hébergement (à partir de 400 MAD/an) et le nom de domaine (à partir de 150 MAD/an) ne sont pas inclus : vous les payez directement, ou nous nous en occupons avec l'option Tranquillité.",
        },
        {
          q: 'Combien de temps faut-il ?',
          a: 'Un site vitrine prend 2 à 3 semaines, une boutique en ligne 6 à 8 semaines. Nous démarrons sous 48 h après votre confirmation.',
        },
        {
          q: 'Dois-je tout payer d’avance ?',
          a: 'Non. Le paiement se fait en trois fois : 30 % au lancement, 40 % à la version de démonstration, 30 % à la mise en ligne. Si vous préférez tout régler au début, vous avez 5 % de remise.',
        },
        {
          q: 'Puis-je demander des modifications en cours de projet ?',
          a: "Oui. Les ajustements raisonnables sont inclus. Si vous voulez ajouter une fonctionnalité qui n'était pas prévue, nous vous donnons un prix avant de commencer.",
        },
        {
          q: 'Quelles technologies utilisez-vous ?',
          a: 'WordPress pour les sites vitrines et les blogs, WooCommerce pour les boutiques, React et Node.js pour les sites interactifs, Laravel et Python pour les applications.',
        },
        {
          q: 'Et après la mise en ligne ?',
          a: 'Vous avez 30 jours de support gratuit. Ensuite, nous proposons une maintenance mensuelle à partir de 990 MAD/mois, sans engagement de longue durée.',
        },
        {
          q: 'Pouvez-vous connecter mon site à d’autres services ?',
          a: 'WhatsApp et Google Maps sont inclus ; le paiement en ligne et la réservation sont des options du calculateur. Pour un autre service (CRM, logiciel de caisse, emailing…), nous regardons ce qui est possible et nous vous faisons un devis.',
        },
        {
          q: 'Puis-je avoir des animations comme sur ce site ?',
          a: 'Oui, c’est l’option Design premium du calculateur. On en parle ensemble pour choisir le niveau d’animation adapté à votre image.',
        },
      ],
    },
    finalCta: {
      title: 'Votre site, en ligne dans quelques semaines.',
      cta: 'Parler de mon site sur WhatsApp',
      message: 'Bonjour GoWebs, je souhaite créer un site web.',
    },
  },

  applications: {
    intro: {
      title: 'Des applications pour gérer votre activité.',
      text: 'Fini les cahiers et les fichiers Excel éparpillés. Une application faite pour votre façon de travailler, sur ordinateur, sur le web ou sur mobile.',
      cta: 'Demander un devis',
    },
    types: {
      title: 'Ce que nous développons',
      heading: 'Une application pour chaque métier',
      items: [
        { title: 'Restaurant', art: 'restaurant', icon: 'utensils', text: 'Commandes, menu, caisse, tickets cuisine.' },
        { title: 'Pharmacie', art: 'pharmacie', icon: 'pill', text: 'Stock, ventes, fournisseurs, alertes de rupture et de péremption.' },
        { title: 'Point de vente & stock', art: 'pos', icon: 'box', text: 'Caisse, inventaire, entrées et sorties de marchandises.' },
        { title: 'Salle de sport', art: 'gym', icon: 'dumbbell', text: 'Abonnements, pointage biométrique, paiements.' },
        { title: 'Gestion d’entreprise', art: 'entreprise', icon: 'briefcase', text: 'Clients, factures, documents, tâches administratives.' },
        { title: 'Applications web et mobiles', art: 'mobile', icon: 'phone', text: 'Un outil sur mesure accessible partout.' },
      ],
    },
    examples: {
      label: 'Exemples',
      title: 'Exemples d’interfaces',
      disclaimer: 'Interfaces fictives, créées pour illustrer ce que nous pouvons réaliser.',
      rgym: 'R-GYM, salle de sport',
      pharmacie: 'Pharmacie',
      pos: 'Point de vente & stock',
    },
    yokka: {
      title: 'Yokka, la caisse de votre restaurant',
      text: 'Une application de caisse pour restaurants, cafés et snacks : prise de commande par table, envoi en préparation et encaissement.',
      features: [
        'Connexion du personnel par code PIN',
        'Commandes par table, menu en catégories illustrées et recherche de produits',
        'Envoi des commandes en préparation et impression par catégorie',
        'Addition, remises et encaissement',
        'Plan de salle : zones, tables et déplacement d’une commande',
        'Utilisateurs, serveurs, produits (import / export) et imprimantes',
      ],
      cta: 'Demander une démo de Yokka',
      mailSubject: 'Démo Yokka',
      mailBody: 'Bonjour GoWebs, je souhaite une démonstration de Yokka.',
      shotsNote: 'Captures réelles de l’application.',
      shots: [
        { src: '/images/yokka/commande.webp', alt: 'Yokka : commande d’une table', caption: 'Commande d’une table', width: 1400, height: 882 },
        { src: '/images/yokka/configuration.webp', alt: 'Yokka : configuration', caption: 'Configuration du restaurant', width: 1000, height: 632 },
        { src: '/images/yokka/code-pin.webp', alt: 'Yokka : connexion par code PIN', caption: 'Connexion par code PIN', width: 1000, height: 632 },
      ],
    },
    rgym: {
      title: 'Notre solution pour les salles de sport',
      text: 'Une application de bureau complète pour gérer votre salle, sans abonnement mensuel. Elle est déjà utilisée dans plusieurs salles de sport.',
      features: [
        'Pointage par empreinte avec les terminaux ZKTeco (plusieurs appareils par IP et port)',
        'Membres, dates d’expiration et rapports PDF',
        'Programmes d’entraînement et suivi des niveaux',
        'Paiements, historique et statistiques',
        'Synchronisation des utilisateurs et des pointages avec les terminaux',
        'Base de données locale SQLite sécurisée',
      ],
      license: 'Licence à vie, mises à jour gratuites incluses.',
      tech: 'Développée en Python avec CustomTkinter.',
      shotsNote: 'Captures réelles de l’application.',
      shots: [
        { src: '/images/rgym/tableau-de-bord.webp', alt: 'R-GYM : tableau de bord', caption: 'Tableau de bord', width: 1400, height: 751 },
        { src: '/images/rgym/membres.webp', alt: 'R-GYM : gestion des membres', caption: 'Gestion des membres', width: 1000, height: 539 },
        { src: '/images/rgym/empreintes.webp', alt: 'R-GYM : empreintes digitales', caption: 'Empreintes digitales (ZKTeco)', width: 1000, height: 542 },
      ],
      cta: 'Demander une démo de R-GYM',
      mailSubject: 'Démo R-GYM',
      mailBody: 'Bonjour GoWebs, je souhaite une démonstration de R-GYM.',
    },
    devis: {
      label: 'Votre devis',
      title: 'Demandez votre devis',
      text: 'Prix sur devis : chaque application est adaptée à votre activité.',
      typeLabel: 'Type d’application',
      formatLabel: 'Sur quel support ?',
      activityLabel: 'Votre activité en une phrase (facultatif)',
      activityPlaceholder: 'Ex. : pharmacie avec deux employés à Imzouren',
      chooseType: 'Choisissez un type d’application.',
      cta: 'Demander le prix sur WhatsApp',
    },
    finalCta: {
      title: 'Une idée d’application ?',
      cta: 'En parler sur WhatsApp',
      message: 'Bonjour GoWebs, j’ai une idée d’application.',
    },
  },

  contact: {
    title: 'Parlons de votre projet.',
    text: 'Le plus simple est WhatsApp : nous répondons en moins de 24 h. Vous pouvez aussi utiliser le formulaire.',
    whatsappTitle: 'WhatsApp',
    whatsappCta: 'Ouvrir WhatsApp',
    emailTitle: 'Email',
    locationTitle: 'Où',
    form: {
      title: 'Formulaire',
      nom: 'Nom',
      telephone: 'Téléphone (facultatif)',
      type: 'Type de projet',
      message: 'Message',
      sendWhatsapp: 'Envoyer sur WhatsApp',
      sendEmail: 'Envoyer par email',
      types: { site: 'Site web', application: 'Application', rgym: 'R-GYM', autre: 'Autre' },
      errors: {
        nom: 'Indiquez votre nom.',
        message: 'Écrivez quelques mots sur votre projet.',
        telephone: 'Numéro invalide, exemple : 06 39 08 33 15.',
      },
    },
  },
} as const

export type Fr = typeof fr
