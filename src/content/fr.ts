import type { SiteCopy } from "./types.ts";

/** French copy for plith.app. Same shape as en.ts; " " is a non-breaking space before : ? ! */
export const fr: SiteCopy = {
  meta: {
    title: "Plith : l'îlot en haut de Windows 11",
    description:
      "Une dynamic island pour Windows 11 qui remplace les volets du volume et de la luminosité. Elle connaît Voicemeeter, votre vraie sortie et ce qui est en lecture, et reste au-dessus des jeux en plein écran. Gratuite et open source.",
  },
  nav: {
    label: "Sections",
    island: "Îlot",
    worlds: "Univers",
    games: "Jeux",
    faq: "FAQ",
    download: "Télécharger",
    language: "Langue",
  },
  suggest: {
    text: "Cette page existe aussi en français.",
    go: "Lire en français",
    dismiss: "Non merci",
  },
  hero: {
    title: "Le son descend du haut de votre écran.",
    lead:
      "Un îlot au bord supérieur de Windows 11 qui remplace les volets du volume et de la luminosité. Il connaît Voicemeeter, votre vraie sortie et ce qui est en lecture, et reste au-dessus des jeux en plein écran.",
    download: "Télécharger pour Windows",
    source: "Source sur GitHub",
    picker: "Choisir un univers",
  },
  island: {
    title: "Cliquez sur l'îlot. Quatre pages, chacune pour une seule tâche.",
    lead: "Au repos, c'est une petite pilule noire au bord supérieur. Un clic l'ouvre ; rien ne s'affiche au survol.",
    tablist: "Pages de l'îlot",
    swipe: "Faites glisser l'image pour voir toute la page.",
    shelfHint: "Glissez un fichier de votre ordinateur sur l'étagère. Il reste dans cette page, rien n'est envoyé.",
    pages: [
      { id: "audio", tab: "Audio",
        alt: "Page audio de Plith : quatre strips Voicemeeter routés vers les bus casque, enceintes et Discord",
        text: "Chaque strip et chaque bus de Voicemeeter Standard, Banana ou Potato, avec vumètres et muet. Cliquez sur une source, puis sur une sortie, pour la router. La ligne lime montre où passe le son en ce moment." },
      { id: "media", tab: "Médias",
        alt: "Page médias de Plith : Midnight City de M83 en lecture, avec la sortie qui la diffuse",
        text: "Ce qui est en lecture dans Spotify, un navigateur ou toute application connue de Windows, et la sortie qui le diffuse." },
      { id: "shelf", tab: "Étagère",
        alt: "Page étagère de Plith : une zone de dépôt vide pour des fichiers",
        text: "Glissez un fichier au-dessus de l'îlot et l'étagère s'ouvre. Il y attend jusqu'à ce que vous le ressortiez." },
      { id: "system", tab: "Système",
        alt: "Page système de Plith : luminosité de l'écran à 70 pour cent et microphone routé vers le bus B1",
        text: "La luminosité de votre écran, même externe, et votre microphone. Des raccourcis font varier la luminosité du pas que vous choisissez." },
      { id: "plain", tab: "Sans Voicemeeter",
        alt: "Page audio de Plith sans Voicemeeter : le casque par défaut à 62 pour cent et les autres sorties Windows",
        text: "Pas de Voicemeeter ? La page audio affiche vos sorties Windows. Cliquez sur l'une d'elles pour en faire la sortie par défaut, ou épinglez l'îlot à une sortie." },
    ],
    rest: {
      tab: "Au repos",
      alt: "Plith au repos : l'heure, la météo relevée à 14:00 et les morceaux du jour sur une ligne",
      text: "Ouvert sans rien à faire, il montre la journée : l'heure, la météo avec l'heure du relevé, et les morceaux écoutés sur une ligne.",
    },
  },
  worlds: {
    title: "Cinq univers. Chacun laisse sa propre empreinte.",
    lead:
      "Un univers est une matière, pas un simple changement de couleur : sa propre surface, son bord et son mouvement d'ouverture, avec une encre réglée pour que chaque mot reste lisible.",
    note: "Essayez-les un par un avec le sélecteur en haut de cette page.",
    wear: "Utiliser",
    worn: "Actif",
  },
  games: {
    title: "Toujours là quand le jeu prend tout l'écran.",
    lead:
      "Au-dessus du plein écran exclusif, un petit utilitaire signé, plith-osd.exe, dessine l'affichage du volume et de la luminosité par-dessus le jeu. Plith lui-même s'exécute sans élévation.",
    points: [
      "Les touches de volume et de luminosité affichent leur niveau sur le jeu, avec la typographie de Plith.",
      "Le volet de Windows peut rester masqué pendant que l'affichage de Plith fonctionne.",
      "Il se dessine dans sa propre fenêtre au-dessus du jeu et ne touche jamais au jeu lui-même.",
    ],
    figure: "L'affichage du volume de Plith dessiné sur un jeu en plein écran",
    caption: "Plein écran exclusif · dessiné par plith-osd.exe",
    hint: "Appuyez sur les flèches, faites défiler sur le jeu ou utilisez les boutons.",
    up: "Monter le volume",
    down: "Baisser le volume",
    flyout: "Masquer l'indicateur de Windows",
  },
  measured: {
    title: "Chaque affirmation vient avec la mesure qui la soutient.",
    lead:
      "Plith 0.4.0 est réécrit de zéro en Rust, sur un nouveau moteur : Win32, Direct3D 11, Direct2D et DirectComposition, avec un seul thread de rendu qui possède tous les objets graphiques.",
    readings: [
      { value: "240", unit: "fps", what: "ouverture et fermeture", where: "Mesuré sur un écran 240 Hz" },
      { value: "0–1", unit: "", what: "saccade par ouverture", where: "Même mesure" },
      { value: "8", unit: "", what: "langues", where: "Chaque texte vérifié pour tenir à sa place dans chacune" },
      { value: "1", unit: "", what: "invite UAC à l'installation", where: "Annoncée à l'écran avant d'apparaître" },
    ],
    meter: {
      axis: "Durée d'image, ms · 4 dernières s",
      chart: "Durées d'image de cette page comparées à l'image de 4,2 ms de Plith à 240 Hz",
      button: "Ouvrir et fermer",
      browser: "Cette page, dans votre navigateur",
      display: "L'image de votre écran",
      displayLive: "Votre écran : environ {hz} Hz, une image toutes les {ms} ms",
      plith: "Plith à 240 Hz : une image toutes les 4,2 ms",
      note: "La ligne grise est cette page, mesurée en direct pendant que le petit îlot s'ouvre et se ferme. Un navigateur ne peut dessiner qu'au rythme du rafraîchissement de votre écran, il suit donc la ligne en pointillés. La ligne lime est l'image que Plith tient sur un écran 240 Hz, d'après le relevé de la version 0.4.0. Une page web ne peut pas mesurer l'application elle-même.",
    },
  },
  setup: {
    title: "Son propre installateur, dessiné avec le même moteur.",
    points: [
      { title: "Une seule invite, annoncée d'abord", text: "L'installateur vous parle de l'unique invite UAC avant que Windows ne l'affiche." },
      { title: "Mise à niveau sur place", text: "Il installe, met à jour et désinstalle, y compris par-dessus l'application WPF 0.3.x. Votre thème, l'interrupteur météo et votre ville sont conservés." },
      { title: "Mises à jour depuis GitHub", text: "Plith vérifie sur GitHub la présence d'une nouvelle version et vous la propose là où vous êtes." },
      { title: "Un certificat honnête", text: "L'installateur et l'utilitaire OSD sont signés avec un certificat auto-signé, limité à la signature de code. L'installateur lui fait confiance sur cette machine pour que Windows laisse l'utilitaire dessiner sur les jeux en plein écran. Un vrai certificat de signature de code le remplacera dans une prochaine version." },
    ],
    languagesTitle: "Huit langues",
    sample: "L'installation de Plith, en exemple direct",
    again: "Relancer",
    langHint: "Choisissez une langue, l'îlot vous répond dans celle-ci.",
  },
  download: {
    title: "Plith pour Windows 11.",
    lead: "Gratuit et open source sous licence MIT. Windows 11 uniquement.",
    button: "Télécharger l'installateur",
    notes: "Notes de version",
    smartscreen:
      "Windows SmartScreen peut indiquer qu'il a protégé votre PC, car le certificat est auto-signé. Choisissez Informations complémentaires, puis Exécuter quand même.",
  },
  faq: {
    title: "Les questions qu'on pose d'abord.",
    items: [
      { q: "Plith est-il gratuit ?", a: "Oui. Il est open source sous licence MIT, et le code est sur GitHub." },
      { q: "Faut-il Voicemeeter ?", a: "Non. Sans lui, la page audio affiche vos sorties Windows et vous cliquez sur l'une d'elles pour en faire la sortie par défaut. Avec Voicemeeter lancé, vous avez chaque strip et chaque bus, avec vumètres et muet." },
      { q: "Pourquoi l'installateur ajoute-t-il un certificat ?", a: "Windows ne laisse l'utilitaire OSD dessiner sur les jeux en plein écran exclusif que si sa signature remonte à une racine de confiance. Plith est pour l'instant signé avec un certificat auto-signé : l'installateur l'ajoute donc aux racines et aux éditeurs de confiance de cette machine. Il est limité à la signature de code, et un vrai certificat le remplacera dans une prochaine version." },
      { q: "Puis-je garder l'îlot sur une seule sortie ?", a: "Oui. Épinglez-le à une sortie Windows et il y reste au lieu de suivre le périphérique par défaut." },
      { q: "J'utilise la 0.3.x. Qu'est-ce qui change ?", a: "L'installateur met à niveau l'ancienne application et conserve votre thème, l'interrupteur météo et votre ville. L'îlot s'ouvre désormais au clic et occupe une place fixe en haut. Les modes Clair et Auto n'existent plus : les univers de thème les remplacent." },
      { q: "Fonctionne-t-il sous Windows 10 ?", a: "Non. Plith est conçu uniquement pour Windows 11." },
      { q: "Où se trouve le journal ?", a: "Dans %LOCALAPPDATA%\\Plith\\plith.log. L'utilitaire OSD écrit son propre plith-osd.log à côté." },
    ],
  },
  footer: {
    free: "Gratuit",
    made: "Créé par Berke Erdoğan chez Praxvon.",
    linksLabel: "Liens du projet",
    languages: "Langues",
    releases: "Versions",
    issues: "Signaler un problème",
  },
};
