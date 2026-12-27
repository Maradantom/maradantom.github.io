/*
  Toutes les apps du site. Pour en ajouter une, copie un bloc { ... } et modifie-le.

  id           adresse directe du popup (#mydock). Ne plus la changer une fois partagée.
  nom          affiché partout. C'est le seul endroit où le changer.
  phrase       environ 60 caractères, affichée sur la carte
  plateforme   "Mac", "iPhone" ou "Web"
  statut       "disponible", "beta" ou "bientot" ("bientot" n'affiche jamais de bouton)
  icone        image carrée en WebP, ou null pour un emplacement provisoire
  captures     la première sert de visuel sur la carte. Liste vide : emplacement provisoire.
  action       { texte, lien } pour ouvrir une adresse, ou
               { texte, copie, copieFaite } pour copier un texte à coller ailleurs
  version, mention, fonctions, etapes, configuration : facultatifs
*/
const APPS = [
  {
    id: "mydock",
    nom: "MyDock",
    phrase: "Un dock personnalisé qui remplace celui du Mac.",
    description: "Vos apps, vos dossiers et vos widgets dans un dock à votre goût. Si vous quittez l'app, le Dock d'Apple revient avec ses réglages d'origine.",
    plateforme: "Mac",
    statut: "beta",
    version: "1.7",
    icone: "assets/icons/mydock.webp",
    captures: [
      { src: "assets/screenshots/mydock-survol.webp", largeur: 1376, hauteur: 860, alt: "Le dock au passage de la souris : l'icône de Messages s'agrandit et son nom s'affiche." },
      { src: "assets/screenshots/mydock-complet.webp", largeur: 1376, hauteur: 860, alt: "Un dock complet : heure, météo, apps, musique, batterie et corbeille." },
      { src: "assets/screenshots/mydock-reglages.webp", largeur: 1376, hauteur: 860, alt: "Les réglages : position, taille, agrandissement au survol, couleurs et transparence." },
    ],
    fonctions: [
      "Apps et dossiers dans un même dock",
      "Widgets, dont la météo",
      "Pastilles de notification",
      "Mises à jour automatiques, désactivables dans les réglages",
    ],
    action: {
      texte: "Copier la commande d'installation",
      copie: "curl -fsSL https://raw.githubusercontent.com/Maradantom/mydock/main/installer-mydock.sh -o /tmp/installer-mydock.sh && bash /tmp/installer-mydock.sh",
      copieFaite: "Commande copiée. Collez-la dans le Terminal.",
    },
    etapes: [
      "Copiez la commande, puis ouvrez le Terminal (Applications > Utilitaires).",
      "Collez la commande et appuyez sur Entrée.",
      "Si le Mac propose d'installer les outils de développement, acceptez, attendez la fin, puis relancez la commande.",
    ],
    configuration: "macOS 14 ou plus récent, avec les outils de développement Apple (gratuits).",
  },
  {
    id: "mynotch",
    nom: "MyNotch",
    phrase: "L'encoche du Mac devient utile.",
    description: "Une encoche interactive, avec votre musique, vos fichiers et vos outils à portée de souris.",
    plateforme: "Mac",
    statut: "beta",
    version: "1.7",
    icone: "assets/icons/mynotch.webp",
    captures: [
      { src: "assets/screenshots/mynotch-outils.webp", largeur: 688, hauteur: 430, alt: "Onglet Outils ouvert dans l'encoche : veille, miroir, pipette, capture, et état du Mac." },
      { src: "assets/screenshots/mynotch-fichiers.webp", largeur: 688, hauteur: 430, alt: "Onglet Fichiers : deux fichiers déposés dans l'encoche, prêts à envoyer par AirDrop." },
      { src: "assets/screenshots/mynotch-minuteur.webp", largeur: 688, hauteur: 430, alt: "Onglet Minuteur, réglé sur 25 minutes." },
    ],
    fonctions: [
      "Musique en cours, volume et batterie",
      "Dépôt de fichiers et envoi par AirDrop",
      "Presse-papiers, notes et rappels",
      "Calendrier, météo et minuteur",
      "Mises à jour automatiques, désactivables dans les réglages",
    ],
    action: {
      texte: "Copier la commande d'installation",
      copie: "curl -fsSL https://raw.githubusercontent.com/Maradantom/mynotch/main/installer-mynotch.sh -o /tmp/installer-mynotch.sh && bash /tmp/installer-mynotch.sh",
      copieFaite: "Commande copiée. Collez-la dans le Terminal.",
    },
    etapes: [
      "Copiez la commande, puis ouvrez le Terminal (Applications > Utilitaires).",
      "Collez la commande et appuyez sur Entrée.",
      "Si le Mac propose d'installer les outils de développement, acceptez, attendez la fin, puis relancez la commande.",
    ],
    configuration: "macOS 14 ou plus récent, avec les outils de développement Apple (gratuits).",
  },
  {
    id: "mycam",
    nom: "MyCam",
    phrase: "Les réglages d'un boîtier pro sur iPhone.",
    description: "Une app caméra manuelle, pour la photo et la vidéo, avec les aides à la visée et les réglages de couleur d'un vrai boîtier.",
    plateforme: "iPhone",
    statut: "beta",
    version: "1.3",
    icone: "assets/icons/mycam.webp",
    captures: [
      { src: "assets/screenshots/mycam-reglages-photo.webp", largeur: 780, hauteur: 1696, alt: "Réglages photo : format, bracketing, retardateur, intervallomètre et aides à la visée." },
      { src: "assets/screenshots/mycam-reglages-video.webp", largeur: 780, hauteur: 1696, alt: "Réglages vidéo : définition, couleur, codec, stabilisation et obturateur à 180°." },
      { src: "assets/screenshots/mycam-lut.webp", largeur: 780, hauteur: 1696, alt: "Réglages des LUT : aperçu dans le viseur, incrustation et intensité." },
    ],
    fonctions: [
      "Focus peaking, zebra et histogramme",
      "Vidéo en Apple Log",
      "LUT intégrées, et import de fichiers .cube",
      "Bracketing d'exposition",
      "Retardateur, grille des tiers et niveau",
    ],
    action: {
      texte: "Copier la source AltStore",
      copie: "https://github.com/Maradantom/mycam/releases/latest/download/apps.json",
      copieFaite: "Source copiée. Ajoutez-la dans AltStore ou SideStore.",
    },
    etapes: [
      "Installez AltStore Classic (altstore.io) ou SideStore (sidestore.io) sur l'iPhone, avec un ordinateur. À faire une seule fois.",
      "Dans AltStore ou SideStore, ajoutez la source copiée.",
      "Installez l'app depuis cette source.",
    ],
    configuration: "iOS 18 ou plus récent. Avec un compte Apple gratuit, la signature est à renouveler tous les 7 jours depuis AltStore ou SideStore.",
  },
  {
    id: "flip7",
    nom: "Flip 7",
    phrase: "Le compteur de points pour vos parties de Flip 7.",
    description: "Touchez les cartes de chaque joueur en fin de manche : les points, le classement et les statistiques se calculent tout seuls.",
    mention: "App non officielle, créée par un joueur.",
    plateforme: "Web",
    statut: "disponible",
    icone: "assets/icons/flip7.webp",
    captures: [
      { src: "assets/screenshots/flip7-classement.webp", largeur: 780, hauteur: 1560, alt: "Classement après 3 manches : Nina mène avec 100 points." },
      { src: "assets/screenshots/flip7-saisie.webp", largeur: 780, hauteur: 1560, alt: "Saisie d'une manche : les cartes de Léa sont sélectionnées, 38 points." },
      { src: "assets/screenshots/flip7-statistiques.webp", largeur: 780, hauteur: 1560, alt: "Historique des manches et statistiques de chaque joueur." },
    ],
    fonctions: [
      "Bonus, cartes spéciales et Flip 7 comptés automatiquement",
      "Classement mis à jour à chaque manche",
      "Correction d'une manche déjà validée",
      "Historique et statistiques par joueur",
    ],
    action: { texte: "Ouvrir l'app", lien: "https://maradantom.github.io/flip7/" },
    etapes: [
      "Ouvrez l'app dans le navigateur, il n'y a rien à installer.",
      "Pour la garder sous la main, choisissez « Sur l'écran d'accueil » dans le menu Partager de l'iPhone.",
    ],
    configuration: "Un navigateur récent, sur téléphone ou ordinateur.",
  },
];
