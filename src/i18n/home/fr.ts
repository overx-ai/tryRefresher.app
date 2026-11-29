import type { HomeStrings } from '../home';

const t: HomeStrings = {
  title: "Appli de cohérence cardiaque, 5,5 respirations par minute",
  description: "Métronome respiratoire sur iPhone et Apple Watch : cohérence cardiaque à 5,5 respirations par minute, respiration carrée, 4-7-8 et Glace & Feu Power.",
  meta: [["Plateforme", "iPhone · Watch · iPad"], ["Requiert", "iOS 18"], ["Santé", "HealthKit"], ["Essai", "7 jours"]],
  h1: "Un métronome respiratoire, précis à la seconde.",
  lede: "Cohérence cardiaque à 5,5 respirations par minute. Respiration carrée en 4-4-4-4. 4-7-8. Glace & Feu Power. Deux minutes, et un chiffre à la fin.",
  answer: "Refresher est un métronome respiratoire pour iPhone, iPad et Apple Watch. Il cadence la respiration carrée en 4-4-4-4, la 4-7-8, la cohérence cardiaque avec 5,5 secondes d'inspiration et 5,5 secondes d'expiration, Glace & Feu Power et cinq autres techniques. Avec une Apple Watch, il relève votre fréquence cardiaque au début et à la fin de chaque séance, et il enregistre vos minutes de pleine conscience dans Apple Health.",
  trial: "Essai gratuit de 7 jours",
  spine: [["Quatre", "pour inspirer"], ["Sept", "pour retenir"], ["Huit", "pour expirer"]],
  spineAria: "Un cycle respiratoire : inspiration, rétention, expiration, puis la mesure",
  phases: [
    { label: "Inspiration", value: "4 s", body: "La forme grandit. Rien à lire, rien à compter." },
    { label: "Rétention", value: "7 s", body: "Tenue exactement, à chaque cycle. Vous pouvez faire moins de cycles, les sept secondes ne bougent pas." },
    { label: "Expiration", value: "8 s", body: "La phase longue. En 4-7-8, elle dure deux fois l'inspiration." },
    { label: "Ensuite", value: "Mesure", body: "Fréquence cardiaque avant et après, conservée dans votre historique. Nécessite une Apple Watch." },
  ],
  techniques: {
    lbl: "Les techniques",
    h2: "À quoi sert chaque schéma.",
    p: "Huit d'entre elles tournent sur un métronome qui tient chaque phase à la seconde. Le Minuteur est un simple compte à rebours avec une cloche. Avec une Apple Watch, chaque séance commence et se termine par une mesure de la fréquence cardiaque, et les minutes vont dans Apple Health. Cinq sont disponibles dès le départ. Trois se débloquent au fil des séances, avec un essai gratuit chacune. Premium ajoute le Créateur et les réglages fins : vos propres durées en cohérence cardiaque et en expiration prolongée et, pour Glace & Feu Power, le nombre de respirations par cycle, leur vitesse, chaque rétention et le nombre de cycles.",
  },
  table: { technique: "Technique", pattern: "Schéma", access: "Accès", ratio: "Rapport des phases", when: "Quand la choisir" },
  technique: {
    box: { name: "Respiration carrée", pattern: "4 · 4 · 4 · 4", when: "Phases égales, une rétention à chaque extrémité" },
    '478': { name: "4-7-8", pattern: "4 · 7 · 8", when: "L'expiration la plus longue des schémas fixes" },
    coherent: { name: "Cohérence cardiaque", pattern: "5,5 inspir · 5,5 expir", when: "Réglable de 3 à 10 secondes par phase" },
    wim: { name: "Glace & Feu Power", pattern: "3 × 30 + 60/90/90 s", when: "Assis ou allongé, jamais dans l'eau. Chaque valeur se règle avec Premium" },
    timer: { name: "Minuteur", pattern: "Votre durée", when: "Pas de métronome, juste une cloche" },
    sigh: { name: "Soupir physiologique", pattern: "1,8 · 1,0 reprise · 6,0", when: "Une seule respiration, tout de suite" },
    nostril: { name: "Respiration alternée", pattern: "4 · 4 · 4, des deux côtés", when: "Une séance plus longue, posée" },
    extended: { name: "Expiration prolongée", pattern: "4 inspir · 8 expir", when: "Tout se joue sur l'expiration" },
    builder: { name: "Créateur", pattern: "Votre schéma", when: "Vous connaissez déjà vos chiffres" },
  },
  access: { Included: "Inclus", '1 free try': "1 essai gratuit", Premium: "Premium" },
  legend: { inhale: "Inspiration", hold: "Rétention", exhale: "Expiration", pause: "Pause", scale: "Les barres montrent la durée relative des phases" },
  articlesLbl: "À lire aussi",
  evidence: {
    lbl: "Le chiffre à la fin",
    h2: "Votre fréquence cardiaque, avant et après.",
    p: "Avec une Apple Watch au poignet, la séance s'ouvre sur une mesure et se referme sur une autre. Le suivi cardiaque est un interrupteur dans Réglages, désactivé au départ. C'est l'écart qui compte. Il fait de deux minutes quelque chose que vous pouvez vérifier.",
  },
  panel: { readout: "Bilan de séance", example: "Exemple", heartRate: "Fréquence cardiaque · avant → après", pace: "Rythme", perMin: "resp/min", duration: "Durée" },
  claims: [
    ["Mesurée sur l'Apple Watch.", "L'écart s'affiche sur l'écran de fin de séance et reste dans votre historique. Sans mesure, l'app n'affiche rien plutôt qu'un zéro."],
    ["Votre VFC à côté des jours où vous pratiquez.", "Une tendance sur 30 jours, lue dans Apple Health. Ce n'est pas un chiffre par séance, et la raison est expliquée plus bas."],
    ["Enregistré dans Apple Health.", "Chaque séance y entre en minutes de pleine conscience. Votre historique se synchronise via votre propre iCloud, et non par nous."],
    ["Aucun compte nécessaire.", "Rien à créer, aucune connexion. Pas de publicité, pas de SDK publicitaire. Les achats passent par Apple."],
  ],
  noteBy: (developer, app) => `${developer}, développeur de ${app}`,
  note: [
    "J'ai refusé d'afficher un chiffre de VFC par séance sur l'écran de fin. Deux minutes de respiration ne permettent pas d'en produire un honnêtement, et la personne qui suit sa VFC est justement celle qui s'en apercevrait. Vous avez donc une fréquence cardiaque mesurée au début et à la fin, et une tendance sur 30 jours, sans rien d'inventé entre les deux.",
    "C'est aussi pour cela que l'écran de fin de l'app ne figure pas dans les captures ci-dessous. Son visuel principal est un lotus, et une séance en cours en dit plus qu'une humeur.",
  ],
  screens: {
    lbl: "Les écrans",
    h2: "Une séance, les schémas, et ce que vous avez fait.",
    shots: [
      { alt: "Une séance de cohérence cardiaque en cours dans Refresher, le métronome en pleine inspiration et le minuteur de phase en dessous", caption: "Une séance en cours" },
      { alt: "Le choix des techniques dans Refresher : respiration carrée, 4-7-8, cohérence cardiaque, Glace & Feu Power et les autres, chacune avec son schéma", caption: "Chaque technique et son schéma" },
      { alt: "Les statistiques de Refresher : série, heures au total et répartition des séances par technique", caption: "Ce que vous avez fait jusqu'ici" },
    ],
  },
  platforms: {
    lbl: "Où l’utiliser",
    h2: "Une app, quatre endroits.",
    items: [
      { label: "iPhone", title: "L'instrument", body: "Toutes les techniques, et une voix qui compte chaque phase dans votre langue. Ou aucune voix." },
      { label: "Apple Watch", title: "Au poignet", body: "Une fois installée, elle lance une séance et mesure la fréquence cardiaque sans l'iPhone à portée." },
      { label: "Écran verrouillé", title: "Activités en direct", body: "La séance reste visible tant qu'elle tourne. Les widgets et Siri lancent la suivante." },
      { label: "iPad", title: "En grand", body: "Universelle, avec le même historique et les mêmes chiffres que sur l'iPhone." },
    ],
  },
  faq: {
    lbl: "Questions",
    h2: "Ce qu'on demande avant d'installer.",
    items: [
      { q: "Qu'est-ce qu'un métronome respiratoire ?", a: "Un métronome fixe la durée de chaque phase pour que vous suiviez un rythme au lieu de compter. Refresher fait grandir et rétrécir une forme pendant l'inspiration, la rétention, l'expiration et la pause, selon les durées exactes que vous réglez. Vous la regardez, sans garder de chiffres en tête." },
      { q: "Par quelle technique commencer ?", a: "La respiration carrée en 4-4-4-4 si vous voulez des phases égales avec une rétention à chaque extrémité. La 4-7-8 si vous cherchez l'expiration la plus longue des schémas fixes. La cohérence cardiaque, 5,5 secondes d'inspiration et 5,5 secondes d'expiration, pour un rythme régulier sans rétention." },
      { q: "Faut-il une Apple Watch ?", a: "Pas pour le métronome. Elle est nécessaire pour la mesure de la fréquence cardiaque et la tendance de VFC, car l'iPhone n'a pas de capteur cardiaque. Le suivi cardiaque est un interrupteur à part dans Réglages, désactivé tant que vous ne l'activez pas." },
      { q: "La respiration carrée, est-ce la même chose que le box breathing ?", a: "Oui. Les deux noms désignent le même schéma 4-4-4-4 : quatre secondes d'inspiration, quatre de rétention, quatre d'expiration, quatre de rétention. Dans Refresher, elle s'appelle Respiration carrée." },
      { q: "Combien de temps doit durer une séance ?", a: "Aussi longtemps que vous voulez. L'app est conçue autour de deux minutes. Les réglages par défaut tournent plutôt autour de cinq minutes, et vous fixez vous-même le nombre de cycles pour chaque technique." },
    ],
  },
  close: {
    h2: "Choisissez le schéma, pas l'humeur.",
    p: "Si vous savez déjà quelle technique vous voulez, le rôle de l'app est de l'exécuter à la seconde et de vous donner un chiffre à la fin. C'est tout le produit.",
    fine: "Essai gratuit de 7 jours · Sans publicité · Sans compte",
  },
  howTo: {
    name: "Faire une séance de respiration 4-7-8 avec un métronome",
    description: "Suivez un cycle 4-7-8 cadencé : inspirez quatre secondes, retenez sept, expirez huit, puis lisez votre fréquence cardiaque.",
    tools: ["Refresher pour iPhone", "Apple Watch, pour la mesure de la fréquence cardiaque"],
    steps: [
      { name: "Inspirez", text: "Inspirez quatre secondes, le temps que la forme grandisse. Rien à lire, rien à compter." },
      { name: "Retenez", text: "Retenez votre souffle sept secondes. L'app tient la durée exacte à chaque cycle. Vous choisissez le nombre de cycles ; la rétention reste à sept." },
      { name: "Expirez", text: "Expirez pendant huit secondes. En 4-7-8, l'expiration dure deux fois l'inspiration." },
      { name: "Lisez le chiffre", text: "Regardez votre fréquence cardiaque avant et après la séance. Elle est mesurée sur l'Apple Watch et conservée dans votre historique." },
    ],
  },
};

export default t;
