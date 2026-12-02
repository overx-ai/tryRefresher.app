---
slug: fr/coherence-cardiaque-exercice
final_url: https://tryrefresher.app/fr/coherence-cardiaque-exercice
judge: "87 PASS (2026-12-02, fresh subagent; fixes applied)"
keyword: exercice de cohérence cardiaque
locale: fr
intent: informational how-to (not the app query; the French home owns 'appli de cohérence cardiaque')
serp_format: "google.fr (hl=fr, gl=fr) le 2026-12-02 pour 'cohérence cardiaque exercice': ifemdr.fr, santementale-info-service.fr (liste d'exercices avec vidéo), chu-lyon.fr (fiche santé), une vidéo de 5 minutes sur un site education.fr, fullphysio.com, YouTube, campus.coach, ulaval.ca. Informational how-to pages, timer videos and health-institution sheets; no app page. Related searches: exercice gratuit, exercice 5 minutes, exercice pdf, exercice stress, cohérence cardiaque danger, gratuite musicale, YouTube 5 minutes. PAA not captured. The pages opened give 6 respirations par minute (5 s / 5 s, méthode 365 or 3-6-5); none of them mentions 5,5."
angle: "Give the exercise the French SERP expects (méthode 365: 5 s in, 5 s out, 5 minutes, 3 times a day), then the one thing those pages do not say: why Refresher starts at 5,5 s per phase (Lehrer & Gevirtz) and how to set the exact 5 s / 30 cycles. Honest about the app: pace slider free for the first five sessions of at least a minute then Premium, cycles always free, heart rate on Apple Watch only, HRV only as a 30-day trend."
author: Yauheni Malashchytski (developer of Refresher)
datePublished: 2026-12-02
sources:
  - url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/
    supports: "Lehrer & Gevirtz 2014 (Front Psychol 5:756): 'This frequency varied from individual to individual, but was ∼0.1 Hz. (In later research we refined the average frequency for highest heart rate oscillations to be at about 0.09 Hz, or 5.5 breaths per minute, with breath duration of about 11 s; Vaschillo et al., 2002.)'; 'approximately 0.1 Hz (six breaths per minute), the one frequency at which heart rate oscillates with breathing at a 0° phase relationship, i.e., exactly in phase.' Opened with curl and a browser User-Agent (HTTP 200); WebFetch got a verification page."
  - url: https://www.larevuedupraticien.fr/exercice/coherence-cardiaque-quels-benefices-prouves
    supports: "(France, août 2025) 'La cohérence cardiaque consiste à respirer à un rythme lent (souvent 6 cycles par minute) pendant plusieurs minutes'; 'Le protocole le plus employé de cohérence cardiaque est la méthode « 3-6-5 » : 3 fois par jour, effectuer 6 respirations (inspiration/expiration) par minute pendant 5 minutes (10 secondes par respiration : temps d’inspiration de 3-4 secondes, temps expiratoire de 6-7 secondes).'; attributed there to the réseau Sentinelles: 'la plupart des études sur la cohérence cardiaque sont de mauvaise qualité méthodologique' and '« Les exercices de cohérence cardiaque sont vraisemblablement dépourvus de risque et ne coûtent que le temps qu’on y consacre.'"
  - url: https://www.ulaval.ca/mon-equilibre-ul/mes-habitudes-de-vie/coherence-cardiaque
    supports: "(Université Laval, Québec, fr-CA) 'La pratique de la cohérence cardiaque se résume au nombre 365'; 'Trois fois par jour, soit au lever, avant le repas du midi et en fin d’après-midi'; 'Six respirations par minute, c’est-à-dire une inspiration de cinq secondes, suivie d’une expiration de cinq secondes'; 's’asseoir confortablement, en se tenant droit'"
  - url: https://www.pourquoidocteur.fr/Mieux-Vivre/43416-La-coherence-cardiaque-une-technique-de-respiration-pour-chasser-le-stress
    supports: "(France, 10.12.2021) 'par le médecin nutritionniste David O’Hare. Sa méthode baptisée « 3-6-5 », désormais notoire, consiste à répéter trois fois par jour un exercice de six respirations par minute (cinq secondes d’inspiration, cinq d’expiration), et ce durant cinq minutes.'; 'Cohérence cardiaque 365 (éd. Thierry Souccar, 2012)'"
product_facts_used:
  note: "Quoted from seo/product.md so the judge can check without the file. French app terms (Cohérence cardiaque, cycles, séance, suivi cardiaque, écran de fin, Réglages, VFC) follow src/i18n/home/fr.ts."
  items:
    - "Platforms: 'iOS: yes, 18.0+. iPhone and iPad, universal'; 'watchOS: yes, 10.0+, a companion Watch app'. Watch wording follows fr.ts: 'Une fois installée, elle lance une séance ... sans l'iPhone à portée.' Never 'standalone'."
    - "Technique table: 'Coherent | 5.5 in · 5.5 out | 27 | inhale/exhale, 3–10 s'"
    - "'Box, 4-7-8 and coherent are free from the start and never level-gated.'"
    - "'Rounds: 1 to 200 on all three. Defaults: box 18 (4:48), 4-7-8 16 (5:04), coherent 27 (4:57). Round count is free for everyone.' (the infinite toggle is not mentioned on the page)"
    - "'Coherent pace: 3 to 10 s per phase, 0.5 s steps, one slider drives both. Free for the first 5 qualifying sessions, then Premium. Free users run at 5.5'; 'Free tier, by qualifying session (≥60 s)'; 'Customization window = qualifyingSessions < 5 ... Sessions 1 to 5 are inside it; the 6th is not.'"
    - "'Heart rate before and after a session, with the delta rendered on the completion screen ... Produced from Apple Watch samples; an iPhone alone cannot measure it'; 'The HR delta needs ≥3 samples at both ends or the row is omitted.'; tracking switch 'defaults off'."
    - "'HRV as a 30-day TREND, not a delta'; only sanctioned sentence 'see your HRV alongside the days you practise' (fr.ts: 'Votre VFC à côté des jours où vous pratiquez'); 'The completion card shows the latest HRV reading from Apple Health with its date, never a session delta.' The page does not say the chart is free ('The 30-day HRV chart is inside the advanced-statistics gate')."
    - "'Voice guidance that counts each phase, in the user's language, and switchable off entirely'"
    - "Paid: '7-day free trial, live and verified'. No prices, ratings or counts on the page."
    - "Pacer shape that grows on the inhale and shrinks on the exhale: as in fr.ts ('La forme grandit', 'Refresher fait grandir et rétrécir une forme')."
    - "Arithmetic on the page: 30 × 10 s = 5 min; 27 × 11 s = 4 min 57 s; 11 × 11 s = 2 min 1 s ('environ deux minutes'); 60 s / (4 s + 4 s) = 7,5 respirations par minute."
experience_quoted:
  - "Coherent. The default is 5.5 s in, 5.5 s out because Lehrer and Gevirtz put the average resonance frequency at about 5.5 breaths a minute, and the slider runs 3 to 10 s in half-second steps because resonance varies by person. The pace is the one phase setting I made adjustable, and it goes Premium after five sessions; the round count never does. (aside of section 2, first person)"
  - "HRV. Apple Watch writes a handful of SDNN samples a day, not a stream, so a before/after HRV number for one session can't be produced honestly. I refused to fake one. The app charts 30 days of HRV straight from HealthKit (section 4, second paragraph, first person)"
  - "Heart rate delta. The completion card needs both endpoints and at least three samples, or it omits the row rather than showing a number built on noise. Tracking is a separate switch from HealthKit permission and starts off. (section 4, first paragraph, not first person)"
siblings: "None yet: this is the first fr article, so siblings={[]}. Add same-locale siblings when a second fr page exists."
schema: "TechniqueLayout emits MobileApplication, FAQPage (from faqs), HowTo (from howTo), BreadcrumbList and article dates (article prop); H1 = query prop; self-canonical, no hreflang. Step times are folded into the step names ('Inspirez 5,5 secondes') and the seconds prop is omitted, because the layout would print 5.5 with a decimal point. The slug still has to be registered in src/site-pages.ts by the caller."
---

## Page source (src/pages/fr/coherence-cardiaque-exercice.astro)
---
import TechniqueLayout from '../../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="coherence-cardiaque-exercice"
  locale="fr"
  technique="coherent"
  crumb="Exercice de cohérence cardiaque"
  query="Exercice de cohérence cardiaque"
  title="Exercice de cohérence cardiaque : 5 minutes, pas à pas"
  description="Exercice de cohérence cardiaque : 5 secondes d'inspiration, 5 d'expiration, 5 minutes. La méthode 365 pas à pas, et pourquoi Refresher démarre à 5,5."
  lede="Cinq secondes d'inspiration, cinq secondes d'expiration, pendant cinq minutes. C'est tout l'exercice. Reste à tenir le rythme sans compter, et à comprendre pourquoi Refresher propose 5,5 secondes là où la méthode 365 en donne 5."
  answer="Un exercice de cohérence cardiaque consiste à respirer six fois par minute pendant cinq minutes : cinq secondes d'inspiration, cinq secondes d'expiration, sans rétention. C'est la méthode 365, qui le répète trois fois par jour. Refresher cadence cet exercice sur iPhone, iPad et Apple Watch, réglé au départ sur 5,5 secondes par phase."
  sections={[
    {
      h2: "La méthode 365 : 3 fois par jour, 6 respirations, 5 minutes",
      paras: [
        "Le nom donne la consigne : trois fois par jour, six respirations par minute, cinq minutes. C'est la méthode du médecin David O'Hare, auteur de Cohérence cardiaque 365 (2012). En 2025, La Revue du Praticien la présente comme le protocole de cohérence cardiaque le plus employé.",
        "Six respirations par minute, cela fait dix secondes par respiration. L'université Laval les partage en deux moitiés égales, une inspiration de cinq secondes suivie d'une expiration de cinq secondes. Dans cette version, il n'y a pas de rétention et l'expiration suit l'inspiration sans arrêt. En cinq minutes, vous faites trente respirations.",
        "Le partage des dix secondes change selon les sources. La même revue allonge l'expiration, avec 3 à 4 secondes pour inspirer et 6 à 7 pour expirer. Les deux versions gardent la cadence de six par minute.",
      ],
    },
    {
      h2: "Pourquoi 5,5 secondes dans Refresher",
      paras: [
        "Ce six est un chiffre rond. La recherche sur la fréquence de résonance, un rythme lent auquel la fréquence cardiaque oscille en phase avec la respiration, arrive à une valeur voisine. Lehrer et Gevirtz (2014) rapportent que cette fréquence a d'abord été située vers 0,1 Hz, soit six respirations par minute, avec des écarts d'une personne à l'autre. Des mesures ultérieures ont ramené la moyenne à environ 0,09 Hz, soit 5,5 respirations par minute et une respiration d'environ 11 secondes.",
        "Coupée en deux, une respiration de 11 secondes laisse 5,5 secondes pour inspirer et autant pour expirer. L'écart avec la méthode 365 tient à une demi-seconde par phase. Une moyenne ne dit pas où se situe votre propre fréquence.",
        "Pour suivre la méthode 365 à la lettre, placez le curseur de rythme sur 5 secondes et réglez 30 cycles : la séance dure cinq minutes exactement. Avec le réglage d'origine, 27 cycles de 11 secondes durent 4 min 57 s.",
      ],
      aside: [
        "J'ai fixé le réglage par défaut à 5,5 secondes d'inspiration et 5,5 secondes d'expiration parce que Lehrer et Gevirtz situent la fréquence de résonance moyenne vers 5,5 respirations par minute. Comme elle varie d'une personne à l'autre, le curseur va de 3 à 10 secondes, par pas d'une demi-seconde. Il règle les deux phases à la fois.",
        "En cohérence cardiaque, ce rythme est le seul réglage de phase que j'ai rendu modifiable. Vous y avez accès sans Premium pendant vos cinq premières séances d'au moins une minute. Ensuite il fait partie de Premium, et sans Premium vous respirez à 5,5 secondes. Le nombre de cycles reste gratuit.",
      ],
    },
    {
      h2: "Soixante décomptes, ou un métronome",
      paras: [
        "À cinq secondes par phase, cinq minutes représentent soixante décomptes à enchaîner de tête. Une seconde avalée à chaque phase, et vous respirez sept fois et demie par minute au lieu de six. Comme la cadence fait tout l'exercice, autant la confier à un métronome respiratoire.",
        "Dans Refresher, une forme grandit pendant l'inspiration et rétrécit pendant l'expiration. Une voix peut compter chaque phase dans votre langue. Vous pouvez aussi la couper et suivre la forme des yeux.",
        "Le nombre de cycles se règle de 1 à 200, sans Premium. Il y en a 27 par défaut. Pour une séance d'environ deux minutes, réglez-en 11.",
      ],
    },
    {
      h2: "La fréquence cardiaque avant et après, avec une Apple Watch",
      paras: [
        "Quand le suivi cardiaque est activé, Refresher relève votre fréquence cardiaque sur l'Apple Watch au début et à la fin de la séance. L'écart s'affiche sur l'écran de fin. S'il manque une mesure, la ligne disparaît et l'app n'affiche jamais un zéro. Un iPhone seul n'a pas de capteur pour cela, et le suivi est un interrupteur dans Réglages, désactivé au départ.",
        "Je n'ai pas mis de chiffre de VFC (variabilité de la fréquence cardiaque) avant et après la séance. L'Apple Watch n'enregistre que quelques mesures de VFC par jour, et un écart calculé là-dessus serait inventé. L'app trace donc votre VFC sur 30 jours à partir d'Apple Health, à côté des jours où vous pratiquez. L'écran de fin affiche votre dernière mesure de VFC lue dans Apple Health, avec sa date.",
      ],
    },
    {
      h2: "Quand faire l'exercice",
      paras: [
        "Dans la méthode 365, les trois séances se placent au lever, avant le repas de midi et en fin d'après-midi. D'autres moments conviennent aussi.",
        "L'exercice ne demande aucun matériel et se fait assis. Si la respiration lente devient inconfortable, inspirez moins profondément ou arrêtez. Refresher est un métronome respiratoire, rien de plus.",
      ],
    },
  ]}
  howTo={{
    name: "Faire un exercice de cohérence cardiaque avec un métronome",
    description: "Un cycle compte deux phases de 5,5 secondes. Refresher tient le rythme et compte les cycles, 27 par défaut, soit 4 min 57 s.",
    totalTime: 'PT4M57S',
    steps: [
      { name: "Installez-vous", text: "Assis, le dos droit, les épaules relâchées. Ouvrez Refresher et choisissez Cohérence cardiaque." },
      { name: "Inspirez 5,5 secondes", text: "Inspirez pendant que la forme grandit, calmement, sans chercher à remplir les poumons au maximum." },
      { name: "Expirez 5,5 secondes", text: "Laissez l'air sortir régulièrement pendant que la forme rétrécit, puis enchaînez sans pause." },
      { name: "Continuez jusqu'au dernier cycle", text: "L'app compte les cycles jusqu'au nombre réglé. Avec une Apple Watch et le suivi cardiaque activé, l'écran de fin affiche l'écart de fréquence cardiaque." },
    ],
  }}
  faqs={[
    {
      q: "Combien de temps dure un exercice de cohérence cardiaque ?",
      a: "Cinq minutes dans la méthode 365, soit trente respirations à six par minute. Dans Refresher, la séance par défaut compte 27 cycles de 11 secondes et dure 4 min 57 s. Pour environ deux minutes, réglez 11 cycles.",
    },
    {
      q: "Faut-il respirer 5 secondes ou 5,5 secondes ?",
      a: "Les deux se défendent. La méthode 365 donne 5 secondes par phase, soit six respirations par minute. La recherche sur la fréquence de résonance situe la moyenne un peu plus bas, vers 5,5 respirations par minute, et elle change d'une personne à l'autre. Refresher démarre à 5,5 secondes par phase.",
    },
    {
      q: "Combien de fois par jour faire l'exercice ?",
      a: "Trois fois dans la méthode 365, le plus souvent au lever, avant le repas de midi et en fin d'après-midi. Chaque séance dure cinq minutes.",
    },
    {
      q: "La cohérence cardiaque est-elle dangereuse ?",
      a: "Le réseau Sentinelles, cité par La Revue du Praticien, juge ces exercices « vraisemblablement dépourvus de risque ». Le même article précise que la plupart des études sur le sujet sont de mauvaise qualité méthodologique. Si la respiration lente vous met mal à l'aise, arrêtez, et parlez-en à votre médecin en cas de doute.",
    },
    {
      q: "Peut-on faire l'exercice gratuitement dans Refresher ?",
      a: "Oui. La cohérence cardiaque est incluse dès la première séance, et le nombre de cycles se règle sans Premium. Le curseur de rythme est accessible pendant vos cinq premières séances d'au moins une minute, puis il fait partie de Premium, que vous pouvez essayer gratuitement pendant 7 jours.",
    },
    {
      q: "Faut-il une Apple Watch ?",
      a: "Pas pour respirer. Elle sert à mesurer la fréquence cardiaque au début et à la fin de la séance, car l'iPhone n'a pas de capteur cardiaque. Une fois l'app installée sur la montre, vous lancez une séance sans l'iPhone à portée.",
    },
  ]}
  siblings={[]}
  sources={[
    { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/', supports: "Lehrer et Gevirtz, 2014 : fréquence de résonance d'abord située vers 0,1 Hz (six respirations par minute), variable d'une personne à l'autre, puis moyenne affinée à environ 0,09 Hz, soit 5,5 respirations par minute et une respiration d'environ 11 s" },
    { url: 'https://www.larevuedupraticien.fr/exercice/coherence-cardiaque-quels-benefices-prouves', supports: "La Revue du Praticien, août 2025 : la méthode « 3-6-5 » est le protocole le plus employé (3 fois par jour, 6 respirations par minute, 5 minutes), avec 3 à 4 s d'inspiration et 6 à 7 s d'expiration ; le réseau Sentinelles juge les exercices vraisemblablement dépourvus de risque et la plupart des études de mauvaise qualité méthodologique" },
    { url: 'https://www.ulaval.ca/mon-equilibre-ul/mes-habitudes-de-vie/coherence-cardiaque', supports: "Université Laval : le nombre 365, une inspiration de cinq secondes suivie d'une expiration de cinq secondes, trois séances au lever, avant le repas du midi et en fin d'après-midi" },
    { url: 'https://www.pourquoidocteur.fr/Mieux-Vivre/43416-La-coherence-cardiaque-une-technique-de-respiration-pour-chasser-le-stress', supports: "Pourquoi Docteur, 10 décembre 2021 : la méthode « 3-6-5 » de David O'Hare et son livre Cohérence cardiaque 365 (2012)" },
  ]}
  closeH2="Laissez le décompte au métronome."
  closeP="Ouvrez Refresher, choisissez Cohérence cardiaque et suivez la forme. Vingt-sept cycles par défaut, jusqu'à 200 si vous voulez une séance plus longue."
  article={{ datePublished: '2026-12-02', dateModified: '2026-12-02' }}
/>
