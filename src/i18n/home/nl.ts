import type { HomeStrings } from '../home';

const t: HomeStrings = {
  title: 'Ademhalingsapp: box, 4-7-8 en coherent op 5,5 per minuut',
  description: 'Ademhalingsapp voor iPhone, iPad en Apple Watch: boxademhaling op 4-4-4-4, 4-7-8, coherent op 5,5 per minuut en IJs & Vuur Power, elke fase op tijd.',
  meta: [['Platform', 'iPhone · Watch · iPad'], ['Vereist', 'iOS 18'], ['Gezondheid', 'HealthKit'], ['Proefperiode', '7 dagen']],
  h1: 'Een ademhalingsapp, tot op de seconde nauwkeurig.',
  lede: 'Box op 4-4-4-4. 4-7-8. Coherent op 5,5 ademhalingen per minuut. IJs & Vuur Power. Twee minuten, en aan het eind een getal.',
  answer: 'Refresher is een ademhalingsapp voor iPhone, iPad en Apple Watch die het tempo van elke fase aangeeft. Hij draait boxademhaling op 4-4-4-4, 4-7-8, coherente ademhaling met 5,5 seconden in en 5,5 seconden uit, IJs & Vuur Power en nog vijf andere. Met een Apple Watch meet hij je hartslag aan het begin en aan het eind van elke sessie, en hij schrijft je mindfulnessminuten naar Apple Health.',
  trial: '7 dagen gratis proberen',
  spine: [['Vier', 'in'], ['Zeven', 'vast'], ['Acht', 'uit']],
  spineAria: 'Eén ademcyclus: inademen, vasthouden, uitademen, en daarna de meting',
  phases: [
    { label: 'Adem in', value: '4 s', body: 'Het beeld zet uit. Niets te lezen, niets te tellen.' },
    { label: 'Houd vast', value: '7 s', body: 'Precies aangehouden, elke ronde. Liever minder rondes? Dat kan; de zeven seconden blijven.' },
    { label: 'Adem uit', value: '8 s', body: 'De lange fase. Bij 4-7-8 duurt hij twee keer zo lang als de inademing.' },
    { label: 'Daarna', value: 'Meting', body: 'Je hartslag voor en na, bewaard in je geschiedenis. Daarvoor heb je een Apple Watch nodig.' },
  ],
  techniques: {
    lbl: 'De technieken',
    h2: 'Waar je elk patroon voor kiest.',
    p: 'Acht ervan lopen op een tempo dat elke fase precies aanhoudt. Timer is een gewone aftelklok met een bel. Met een Apple Watch krijgt elke sessie een hartslagmeting aan begin en eind, en de minuten gaan naar Apple Health. Vijf zijn er vanaf het begin. Drie komen gaandeweg vrij, elk met één gratis poging. Premium voegt Bouwer en het fijnafstellen toe: je eigen tijden bij coherente ademhaling en verlengde uitademing, en bij IJs & Vuur Power het aantal ademhalingen per ronde, hun snelheid, elke retentietijd en het aantal rondes.',
  },
  table: { technique: 'Techniek', pattern: 'Patroon', access: 'Toegang', ratio: 'Faseverhouding', when: 'Kies hem als' },
  technique: {
    box: { name: 'Boxademhaling', pattern: '4 · 4 · 4 · 4', when: 'Gelijke fases, vasthouden na in én na uit' },
    '478': { name: '4-7-8-ademhaling', pattern: '4 · 7 · 8', when: 'De langste uitademing van de vaste patronen' },
    coherent: { name: 'Coherente ademhaling', pattern: '5,5 in · 5,5 uit', when: 'Instelbaar van 3 tot 10 seconden per fase' },
    wim: { name: 'IJs & Vuur Power', pattern: '3 × 30 + 60/90/90 s', when: 'Zittend of liggend, nooit in het water. Met Premium is elk getal instelbaar' },
    timer: { name: 'Timer', pattern: 'Jouw duur', when: 'Geen tempo, alleen een bel' },
    sigh: { name: 'Fysiologische zucht', pattern: '1,8 · 1,0 hap · 6,0', when: 'Eén ademhaling, nu meteen' },
    nostril: { name: 'Afwisselende neusgatademhaling', pattern: '4 · 4 · 4, beide kanten', when: 'Een langere, bewuste zit' },
    extended: { name: 'Verlengde uitademing', pattern: '4 in · 8 uit', when: 'Het draait om de uitademing' },
    builder: { name: 'Bouwer', pattern: 'Jouw patroon', when: 'Je kent de getallen al' },
  },
  access: { Included: 'Inbegrepen', '1 free try': '1 gratis poging', Premium: 'Premium' },
  legend: { inhale: 'Adem in', hold: 'Houd vast', exhale: 'Adem uit', pause: 'Pauze', scale: 'Balken tonen de relatieve lengte van elke fase' },
  articlesLbl: 'Verder lezen',
  evidence: {
    lbl: 'Het getal aan het eind',
    h2: 'Je hartslag, voor en na.',
    p: 'Met een Apple Watch om begint een sessie met een meting en eindigt hij met een tweede. Hartslagmeting is een schakelaar in Instellingen, en die staat standaard uit. Het verschil is waar het om draait. Daarmee worden twee minuten iets wat je kunt nagaan.',
  },
  panel: { readout: 'Sessieresultaat', example: 'Voorbeeld', heartRate: 'Hartslag · voor → na', pace: 'Tempo', perMin: 'adem/min', duration: 'Duur' },
  claims: [
    ['Gemeten op Apple Watch.', 'Het verschil staat op het eindscherm en blijft in je geschiedenis. Is er geen meting, dan toont de app niets in plaats van een nul.'],
    ['Je HRV naast de dagen dat je oefent.', 'Een trend over 30 dagen, gelezen uit Apple Health. Het is geen getal per sessie, en waarom lees je hieronder.'],
    ['Naar Apple Health geschreven.', 'Elke sessie komt erin als mindfulnessminuten. Je geschiedenis synchroniseert via je eigen iCloud, niet via ons.'],
    ['Geen account nodig.', 'Niets aan te maken en nergens in te loggen. Geen advertenties en geen advertentie-SDK’s. Aankopen lopen via Apple.'],
  ],
  noteBy: (developer, app) => `${developer}, ontwikkelaar van ${app}`,
  note: [
    'Ik heb geweigerd een HRV-getal per sessie op het eindscherm te zetten. Twee minuten ademen kunnen dat getal niet eerlijk opleveren, en wie HRV wil zien, is precies degene die dat zou doorzien. Dus krijg je een gemeten hartslag aan beide kanten en een trend over 30 dagen, en daartussen is niets verzonnen.',
    'Om dezelfde reden staat het eindscherm van de app niet tussen de schermen hieronder. Daarop staat een lotus centraal, en een lopende sessie zegt meer dan een stemming.',
  ],
  screens: {
    lbl: 'De schermen',
    h2: 'Een sessie, de patronen en wat je al hebt gedaan.',
    shots: [
      { alt: 'Een sessie coherente ademhaling in Refresher, het beeld halverwege de inademing met de fasetimer eronder', caption: 'Een lopende sessie' },
      { alt: 'De techniekkeuze in Refresher met boxademhaling, 4-7-8, coherente ademhaling, IJs & Vuur Power en de rest, elk met zijn patroon', caption: 'Elke techniek met zijn patroon' },
      { alt: 'Statistieken in Refresher: reeks, totaal aantal uren en hoe de sessies over de technieken verdeeld zijn', caption: 'Wat je tot nu toe hebt gedaan' },
    ],
  },
  platforms: {
    lbl: 'Waar hij draait',
    h2: 'Eén app, vier plekken.',
    items: [
      { label: 'iPhone', title: 'Het instrument', body: 'Elke techniek, en een stem die elke fase in jouw taal telt. Of helemaal geen stem.' },
      { label: 'Apple Watch', title: 'Om je pols', body: 'Eenmaal geïnstalleerd draait hij een sessie en meet hij je hartslag, ook als je telefoon niet in de buurt is.' },
      { label: 'Toegangsscherm', title: 'Live Activities', body: 'De sessie blijft zichtbaar zolang hij loopt. Widgets en Siri starten de volgende.' },
      { label: 'iPad', title: 'Op volle grootte', body: 'Universeel, met dezelfde geschiedenis en dezelfde getallen als op je telefoon.' },
    ],
  },
  faq: {
    lbl: 'Vragen',
    h2: 'Wat mensen vragen voordat ze installeren.',
    items: [
      { q: 'Wat doet een ademhalingsapp met een vast tempo?', a: 'Hij bepaalt hoe lang elke fase duurt, zodat je een ritme volgt in plaats van te tellen. Refresher laat een beeld groeien en krimpen door inademen, vasthouden, uitademen en pauze, op precies de tijden die je instelt. Je kijkt mee in plaats van getallen in je hoofd bij te houden.' },
      { q: 'Met welke techniek begin ik?', a: 'Boxademhaling op 4-4-4-4 als je gelijke fases wilt, met vasthouden na in én na uit. 4-7-8 als je de langste uitademing van de vaste patronen wilt. Coherente ademhaling, met 5,5 seconden in en 5,5 seconden uit, als je één gelijkmatig tempo zonder vasthouden wilt.' },
      { q: 'Heb ik een Apple Watch nodig?', a: 'Niet voor het tempo. Wel voor de hartslagmeting en de HRV-trend, want een iPhone heeft geen hartslagsensor. Hartslagmeting is een aparte schakelaar in Instellingen en blijft uit tot je hem zelf aanzet.' },
      { q: 'Is boxademhaling hetzelfde als vierkante ademhaling?', a: 'Ja. Beide namen staan voor hetzelfde patroon van 4-4-4-4: vier seconden in, vier vasthouden, vier uit, vier vasthouden. In Refresher heet het Boxademhaling.' },
      { q: 'Hoe lang duurt een sessie?', a: 'Zo lang als je wilt. De app is gebouwd rond twee minuten. Met de standaardinstellingen kom je dichter bij vijf minuten uit, en bij elke techniek stel je zelf het aantal rondes in.' },
    ],
  },
  close: {
    h2: 'Kies het patroon, niet de stemming.',
    p: 'Weet je al welke techniek je wilt, dan is het de taak van de app om die precies uit te voeren en je daarna een getal te geven. Meer is het product niet.',
    fine: '7 dagen gratis proberen · Geen advertenties · Geen account',
  },
  howTo: {
    name: 'Zo doe je een 4-7-8-ademsessie op tempo',
    description: 'Volg een 4-7-8-cyclus op tempo: vier seconden inademen, zeven vasthouden, acht uitademen, en lees daarna je hartslag af.',
    tools: ['Refresher voor iPhone', 'Apple Watch, voor de hartslagmeting'],
    steps: [
      { name: 'Adem in', text: 'Adem vier seconden in terwijl het beeld uitzet. Niets te lezen, niets te tellen.' },
      { name: 'Houd vast', text: 'Houd zeven seconden vast. De app houdt dat precies aan, elke ronde. Jij kiest het aantal rondes; het vasthouden blijft zeven seconden.' },
      { name: 'Adem uit', text: 'Adem acht seconden uit. Bij 4-7-8 duurt de uitademing twee keer zo lang als de inademing.' },
      { name: 'Lees het getal af', text: 'Bekijk je hartslag voor en na de sessie. Die wordt gemeten op Apple Watch en bewaard in je geschiedenis.' },
    ],
  },
};

export default t;
