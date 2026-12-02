---
slug: nl/hartcoherentie-ademhaling
final_url: https://tryrefresher.app/nl/hartcoherentie-ademhaling
judge: "85 PASS (2026-12-02, fresh subagent; fixes applied)"
keyword: hartcoherentie ademhaling
locale: nl (nl-NL, readable in Flanders)
intent: informational how-to/definition (not the app query; the /nl home holds 'ademhalingsapp', and 'hartcoherentie ademhaling app' stays with the home)
keyword_choice: "Google autocomplete hl=nl gl=nl on 2026-12-02 for 'hartcoherentie': hartcoherentie, hartcoherentie oefening, hartcoherentie training, hartcoherentie ademhaling, hartcoherentie app, betekenis, meter, therapie, meditatie, meten. 'hartcoherentie ademhaling' expands to: ademhaling app, ademhaling oefening, ademhalingsoefeningen, hoeveel ademhalingen per minuut, uitleg, wat is hartcoherentie ademhaling. 'hartcoherentie oefening' expands to: oefeningen, oefeningen kinderen, oefeningen 4 6, youtube hartcoherentie oefening 4 6 uit, i.e. a video-leaning query. 'hartcoherentie hoe' gives: hoeveel ademhalingen per minuut, hoe ademen, hoe lang. Picked 'hartcoherentie ademhaling' because the orchestrator's Google nl/NL capture shows text pages for it (gezondheid.be, gezondheidenwetenschap.be, ademregie.nl, psyned.nl, fysio-instituut.nl, blijvenademen.be ...), which a page can win, and because its tail ('hoeveel ademhalingen per minuut', 'hoe ademen', 'hoe lang', '4 6', 'wat is') is exactly the how-to/definition set the page answers. The 'app' tail stays with /nl. H1 uses the hyphenated compound 'Hartcoherentie-ademhaling' (Taalunie allows a hyphen in a long compound for readability; Google tokenizes it as the two query words)."
serp_format: "Orchestrator's Google capture (hl=nl, gl=nl) for 'hartcoherentie ademhaling', 2026-12-02: gezondheid.be (6 per minute, 4 s in / 6 s out), gezondheidenwetenschap.be (2024, 'een chic woord voor langzaam in- en uitademen'), ademregie.nl, YouTube Blijven Ademen, psyned.nl (meestal zes keer per minuut), thebreathworkmovement.nl, fysio-instituut.nl, blijvenademen.be, praktijk-wittevrouwen.nl, ademtherapie.nu. Mensen zoeken ook naar: hartcoherentie app, ademhaling YouTube, oefeningen, therapie, oefening balletje, bij angst, muziek, ervaringen. PAA not shown. Format: short practice/explainer pages, 600-1,200 words, often with a 'bolletje' animation or a video. Dutch and Flemish pages split 4/6 against equal phases; none explains 5,5. My own fetches: ademregie.nl is a HeartMath practice page with no timing; fysio-instituut.nl gives definition + 2-3x daily 7-10 min; gezondheid.be and psyned.nl could not be opened (404 on guessed URLs, 403)."
angle: "Answer 'hoe doe je het' in one line (zes per minuut, tien seconden per ademhaling, geen pauze), show the two splits the Dutch/Flemish sources use (VRT 4 in / 6 uit, Kloptdatwel 5 / 5), then the thing no ranking page explains: why Refresher starts at 5,5 s per phase (Lehrer & Gevirtz), how to set the 5/5 version in the app (pace 5 s, 30 rondes = 5:00) and, honestly, that Coherente ademhaling cannot do 4/6 because one slider sets both phases (Verlengde uitademing can, with its own gating). Then heart rate on Apple Watch and HRV only as a 30-day trend."
author: Yauheni Malashchytski (developer of Refresher)
datePublished: 2026-12-02
sources:
  - url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/
    opened: "2026-12-02 via https://www.ebi.ac.uk/europepmc/webservices/rest/PMC4104929/fullTextXML (HTTP 200); PMC URL kept on the page"
    supports: "Lehrer & Gevirtz 2014: 'Working in St. Petersburg, Russia, Vaschillo systematically studied relationships between breathing and heart rate'; 'For each person, he found, there was a specific frequency where heart rate changes per unit change in blood pressure were greatest. This frequency varied from individual to individual, but was ∼0.1 Hz. (In later research we refined the average frequency for highest heart rate oscillations to be at about 0.09 Hz, or 5.5 breaths per minute, with breath duration of about 11 s; Vaschillo et al., 2002.)'; 'most studies find that maximum effects usually are achieved when breathing at a rate of approximately 0.1 Hz (six breaths per minute)'; 'We have found that taller people and men ... have lower resonance frequencies (Vaschillo et al., 2006).'"
  - url: https://www.vrt.be/vrtnws/nl/2021/05/20/5-redenen-om-beter-te-leren-ademen/
    opened: "2026-12-02 with curl (HTTP 200) and WebFetch; VRT NWS, Peter Brems & Alexander Dumarey, gepubliceerd ma 24 mei 2021 (native Flemish source)"
    supports: "'Russische wetenschappers onderzochten in de jaren zeventig en tachtig de ademhaling en de hartslag van kosmonauten. Ze ontdekten daarbij iets wat ze niet verwacht hadden: wanneer mensen ademen aan een frequentie van 5 à 6 ademhalingen per minuut, dan heeft dat een grote invloed op hun hartslag.'; '\"Het hartritme versnelt sterk bij het inademen en het vertraagt even snel bij het uitademen\", zegt neuroloog Inge Declercq'; 'Dit soort ademhaling werd resonance frequency breathing of resonante ademhaling gedoopt.'; 'Adem vier seconden rustig in door de neus. Adem zes seconden rustig uit door licht getuite lippen.'; 'Een tiental minuten volstaat.'; 'Het is ook zeker niet de bedoeling dat je altijd aan deze frequentie probeert te ademen. Voor en na het oefenen kan je dus normaal ademhalen.'"
    not_used: "Its outcome claims (angst, depressie, prestaties, slaap) are deliberately not repeated. 'Neuroloog' dropped from the page to keep medical vocabulary out."
  - url: https://www.test-aankoop.be/gezond/dagelijkse-verzorging/welzijn/antwoord-van-expert/moonbird
    opened: "2026-12-02 with curl (HTTP 200); Test-Aankoop, 28 oktober 2025 (native Flemish/Belgian consumer organisation)"
    supports: "'Je hartslag verandert mee met je ademhaling: bij inademen klopt het hart iets sneller, bij uitademen iets langzamer. Dit verschijnsel heet respiratoire sinusaritmie en is een normaal teken van een gezond zenuwstelsel. In populaire termen wordt dit vaak hartcoherentie genoemd. Je hartritme en ademhaling zijn \"coherent\" als ze mooi op elkaar zijn afgestemd.'"
    not_used: "The page is about a device (Moonbird); the device is not named on our page. Its stress/anxiety and sleep-study lines are not used."
  - url: https://kloptdatwel.nl/2012/04/27/happinez-2-2012/
    opened: "2026-12-02 with curl (HTTP 200, reached via https://kloptdatwel.nl/?p=8820); Kloptdatwel, Agnes Tieben, 27 april 2012 (native Dutch source)"
    supports: "'Na wat oefenen lukte het om zo'n golf op het beeldscherm te krijgen. Het was gewoon een kwestie van heel geconcentreerd consequent vijf seconden in en vijf seconden uit ademen. Niet bepaald ontspannend om te doen.' Context: 'besloot ik de proef op de som te nemen door een test te doen met de emwave, één van de biofeedbackapparaten'; 'De heartmath-fan van wie ik het apparaatje had geleend'."
  - url: https://www.fysio-instituut.nl/hartcoherentie
    opened: "2026-12-02 with curl (HTTP 200); Fysiotherapeutisch Instituut, Gezondheidscentrum Presikhaaf, Arnhem (native Dutch source; named on the page as 'een fysiopraktijk in Arnhem' to keep 'therapeut' out of the copy)"
    supports: "'Het is mogelijk om je hartcoherentie te trainen. Dit kan je doen door twee tot drie keer per dag voor 7 tot 10 minuten, bewust rustig te ademen.'"
product_facts_used:
  note: "Quoted from seo/product.md so the judge can check without the file. Dutch app terms (Coherente ademhaling, Verlengde uitademing, rondes, sessie, eindscherm, Hartslagmeting, Instellingen, het beeld groeit en krimpt, 1 gratis poging, 7 dagen gratis proberen) follow src/i18n/home/nl.ts."
  items:
    - "'iOS: yes, 18.0+. iPhone and iPad, universal'; 'watchOS: yes, 10.0+, a companion Watch app (... requires the iPhone app to install; runs a session without the phone in range)'. nl.ts: 'Eenmaal geïnstalleerd draait hij een sessie ... ook als je telefoon niet in de buurt is.'"
    - "'| Coherent | 5.5 in · 5.5 out | 27 | inhale/exhale, 3–10 s |'"
    - "'Box, 4-7-8 and coherent are free from the start and never level-gated.'"
    - "'Rounds: 1 to 200 on all three. Defaults: ... coherent 27 (4:57). Round count is free for everyone.' (infinite toggle not mentioned)"
    - "'Coherent pace: 3 to 10 s per phase, 0.5 s steps, one slider drives both. Free for the first 5 qualifying sessions, then Premium. Free users run at 5.5'; 'Free tier, by qualifying session (≥60 s)'. Hence: Coherente ademhaling cannot do 4 in / 6 out."
    - "'| Extended exhale | 4 in · 8 out | 20 | inhale 3–7 s, exhale 4–12 s |'; 'three are level-gated at Level 10 / 20 qualifying sessions with one free try each (physiological sigh, alternate nostril, extended exhale)'; 'Extended exhale timings ... follow the same rule as the coherent pace slider: free for the first five qualifying sessions, then Premium'. nl.ts: 'Drie komen gaandeweg vrij, elk met één gratis poging.'"
    - "'Heart rate before and after a session, with the delta rendered on the completion screen ... Produced from Apple Watch samples; an iPhone alone cannot measure it, and heartRateTrackingEnabled defaults off. Absent data renders as silence, never as a zero.'; 'The HR delta needs ≥3 samples at both ends or the row is omitted.'"
    - "'HRV as a 30-day TREND, not a delta ... Needs an Apple Watch, heartRateTrackingEnabled (defaults off), and ≥2 days of data.'; sanctioned sentence 'see your HRV alongside the days you practise' (nl.ts: 'Je HRV naast de dagen dat je oefent'); 'The completion card shows the latest HRV reading from Apple Health with its date, never a session delta.' The page does not say the 30-day chart is free."
    - "'Voice guidance that counts each phase, in the user's language, and switchable off entirely'"
    - "'Paid: \"Refresher Premium\" ... 7-day free trial, live and verified'. No price, rating, inventory count, zero-ceremony claim or causal HRV wording on the page."
    - "Arithmetic: 30 × (5 + 5) s = 5:00; 27 × 11 s = 4:57; 11 × 11 s = 2:01 ('ongeveer twee minuten'); 60 / (4 + 4) = 7,5 per minute; 60 / 11 ≈ 5,5 per minute."
experience_quoted:
  - "Coherent: 'The default is 5.5 s in, 5.5 s out because Lehrer and Gevirtz put the average resonance frequency at about 5.5 breaths a minute, and the slider runs 3 to 10 s in half-second steps because resonance varies by person. The pace is the one phase setting I made adjustable, and it goes Premium after five sessions; the round count never does.' (aside of section 3, first person)"
  - "HRV: 'Apple Watch writes a handful of SDNN samples a day, not a stream, so a before/after HRV number for one session can't be produced honestly. I refused to fake one. The app charts 30 days of HRV straight from HealthKit' (section 5, second paragraph, first person)"
  - "Heart rate delta: 'The completion card needs both endpoints and at least three samples, or it omits the row ... Tracking is a separate switch ... and starts off.' (section 5, first paragraph)"
faq_origin: "Autocomplete hl=nl gl=nl: 'hartcoherentie hoeveel ademhalingen per minuut', 'hartcoherentie oefeningen 4 6' / 'youtube hartcoherentie oefening 4 6 uit', 'hartcoherentie hoe lang', 'hartcoherentie ademhaling app' / 'hartcoherentie app' (gratis), and 'hartcoherentie meter/meten' (Apple Watch). PAA not shown."
refrain_check: "Writer's script over every visible string (lede, answer, sections, asides, HowTo, FAQ, sources, close): '5,5' twice, 'vijfenhalve seconde' twice, '27' twice, '4:57' twice, 'zes ademhalingen per minuut' twice, '5 à 6' twice, 'tien seconden' twice in prose, no em or en dashes, units with U+00A0."
siblings: "None yet: first nl article, so siblings={[]}."
schema: "TechniqueLayout emits Article (article prop), MobileApplication, FAQPage, HowTo, BreadcrumbList; H1 = query prop; self-canonical, no hreflang. HowTo steps carry no seconds prop: timing is in the HowTo description, which keeps the 5,5 figure from repeating."
integration_note: "Not done by the writer: add 'nl' to ArticleLocale in src/site-pages.ts, add the nl block to TECHNIQUE_STRINGS, register the slug in src/site-pages.ts. The page will not build until those are in."
---

## Page source (src/pages/nl/hartcoherentie-ademhaling.astro)
---
import TechniqueLayout from '../../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="hartcoherentie-ademhaling"
  locale="nl"
  technique="coherent"
  crumb="Hartcoherentie-ademhaling"
  query="Hartcoherentie-ademhaling: zo doe je het"
  title="Hartcoherentie-ademhaling: zes keer per minuut"
  description="Hartcoherentie-ademhaling: tien seconden per ademhaling, 5 in en 5 uit of 4 in en 6 uit. Zo doe je het, en waarom Refresher een halve seconde langer neemt."
  lede="Zes ademhalingen per minuut, zonder pauze tussen in en uit. Meer techniek zit er niet in. Het lastige is dat tempo minutenlang vasthouden zonder ongemerkt te versnellen."
  answer="Bij hartcoherentie-ademhaling adem je ongeveer zes keer per minuut, zonder pauzes: elke ademhaling duurt tien seconden. Sommige bronnen verdelen die gelijk, 5 seconden in en 5 uit, andere nemen 4 in en 6 uit. Houd dat enkele minuten vol. Refresher geeft het tempo aan op iPhone, iPad en Apple Watch en begint op 5,5 seconden per fase."
  sections={[
    {
      h2: 'Wat hartcoherentie is',
      paras: [
        "Je hartslag gaat mee met je adem. Bij het inademen klopt je hart iets sneller, bij het uitademen iets langzamer. Test-Aankoop noemt dat een normaal teken van een gezond zenuwstelsel en schrijft dat het in de volksmond vaak hartcoherentie heet: hartritme en ademhaling zijn dan mooi op elkaar afgestemd.",
        "Inge Declercq zegt het tegenover VRT NWS zo: „Het hartritme versnelt sterk bij het inademen en het vertraagt even snel bij het uitademen.” Het artikel noemt de bijbehorende manier van ademen resonante ademhaling. In Refresher heet de techniek Coherente ademhaling.",
      ],
    },
    {
      h2: 'Vijf en vijf, of vier en zes',
      paras: [
        "Zes keer per minuut betekent tien seconden voor één keer in- en uitademen, zonder stilstand ertussen. Hoe je die verdeelt, verschilt per bron. Het VRT-artikel laat je vier seconden rustig door de neus inademen en zes seconden uitademen door licht getuite lippen. Volgens VRT ontdekten Russische onderzoekers, die de ademhaling en hartslag van kosmonauten bestudeerden, dat 5 à 6 ademhalingen per minuut een grote invloed hebben op de hartslag.",
        "Agnes Tieben probeerde het voor Kloptdatwel met een geleend biofeedbackapparaatje. Een gelijkmatige golf op het scherm kreeg ze pas door „heel geconcentreerd consequent vijf seconden in en vijf seconden uit” te ademen. Dat is hetzelfde tempo, met twee even lange fases.",
        "Bij de verdeling van VRT krijgt de uitademing meer tijd. Kies wat prettig voelt en houd die verdeling de hele sessie vast.",
      ],
    },
    {
      h2: 'Waarom Refresher een halve seconde langer neemt',
      paras: [
        "Lehrer en Gevirtz (2014) noemen het ademtempo waarbij de hartslag het sterkst meeschommelt de resonantiefrequentie. Ze beschrijven het werk van Vaschillo in Sint-Petersburg: die frequentie lag rond 0,1 Hz, zes per minuut, en verschilde per persoon. Later stelden ze het gemiddelde bij tot ongeveer 0,09 Hz, of 5,5 ademhalingen per minuut met een ademhaling van ongeveer 11 seconden.",
        "Gelijk verdeeld zijn dat twee fases van vijfenhalve seconde, dus per fase iets langer dan vijf en vijf. Ook dit getal is maar een gemiddelde. Lange mensen en mannen hebben volgens dezelfde auteurs een lagere resonantiefrequentie.",
      ],
      aside: [
        "Ik heb de standaard op die elf seconden per ademhaling gezet, half in en half uit, omdat dat overzicht het gemiddelde daar legt. Omdat ieder zijn eigen frequentie heeft, loopt de regelaar van 3 tot 10 seconden per fase, in stappen van een halve seconde. Eén regelaar stelt inademen en uitademen tegelijk in.",
        "Bij deze techniek is het tempo de enige fase-instelling die ik aanpasbaar heb gemaakt. In je eerste vijf sessies van minstens een minuut gebruik je de regelaar gratis. Daarna hoort hij bij Premium, en zonder abonnement adem je op die standaard. Rondes instellen blijft altijd gratis.",
      ],
    },
    {
      h2: 'Zo stel je het in Refresher in',
      paras: [
        "Wie in het hoofd telt, versnelt makkelijk zodra de aandacht afdwaalt. Tel je elke fase van vijf seconden een tel te kort, dan adem je zeven en een half keer per minuut in plaats van zes. In Refresher groeit het beeld terwijl je inademt en krimpt het terwijl je uitademt. Een stem telt elke fase in jouw taal, of je zet hem uit en volgt alleen het beeld.",
        "Voor de versie met 5 en 5 zet je het tempo op 5 seconden en kies je 30 rondes, samen precies vijf minuten. Daarvoor heb je de regelaar nodig, dus doe je het binnen die eerste sessies of met Premium.",
        "Een ongelijke verdeling zoals die van VRT kan deze techniek niet, want inademen en uitademen duren daar altijd even lang. Bij Verlengde uitademing stel je ze wel apart in: inademen van 3 tot 7 seconden, uitademen van 4 tot 12. Die techniek komt gaandeweg vrij, met één gratis poging, en het aanpassen van de tijden valt daar na vijf sessies ook onder Premium.",
        "Het aantal rondes kies je van 1 tot 200, zonder Premium. Standaard zijn het er 27, samen 4:57. Heb je maar twee minuten, neem dan 11 rondes.",
      ],
    },
    {
      h2: 'Hartslag voor en na, met een Apple Watch',
      paras: [
        "Staat Hartslagmeting aan, dan meet Refresher je hartslag op de Apple Watch aan het begin en aan het eind van de sessie. Het verschil staat op het eindscherm. Ontbreekt een meting, dan laat de app die regel weg in plaats van een nul te tonen. Een iPhone alleen heeft daar geen sensor voor, en de schakelaar in Instellingen staat standaard uit.",
        "Een HRV-verschil voor en na één sessie heb ik er bewust niet in gezet. Het horloge schrijft maar een handvol HRV-metingen per dag weg, en een verschil op basis daarvan zou verzonnen zijn. De app toont je HRV daarom als trend over 30 dagen uit Apple Health, naast de dagen dat je oefent. Daarvoor zijn een Apple Watch, Hartslagmeting en minstens twee dagen aan gegevens nodig. Op het eindscherm staat wel je laatste HRV-waarde uit Apple Health, met de datum.",
      ],
    },
    {
      h2: 'Hoe lang en hoe vaak',
      paras: [
        "Daarover lopen de adviezen uiteen. VRT schrijft dat een tiental minuten volstaat. Een fysiopraktijk in Arnhem noemt twee tot drie keer per dag 7 tot 10 minuten bewust rustig ademen.",
        "Je hoeft niet de hele dag zo te ademen. Volgens VRT adem je buiten de oefening gewoon normaal. Voelt het langzame ademen onprettig, adem dan minder diep of stop. Refresher geeft het tempo aan, meer niet.",
      ],
    },
  ]}
  howTo={{
    name: 'Hartcoherentie-ademhaling op tempo met Refresher',
    description: 'Een ronde is één keer inademen en één keer uitademen, standaard elf seconden samen. Refresher houdt het tempo vast en telt de rondes.',
    totalTime: 'PT4M57S',
    steps: [
      { name: 'Ga rechtop zitten', text: 'Schouders los, voeten op de grond. Open Refresher en kies Coherente ademhaling.' },
      { name: 'Adem in terwijl het beeld groeit', text: 'Rustig, zonder je longen tot de rand te vullen.' },
      { name: 'Adem uit terwijl het beeld krimpt', text: 'Laat de lucht gelijkmatig gaan en begin meteen aan de volgende inademing.' },
      { name: 'Ga door tot de laatste ronde', text: 'De app telt mee tot het aantal dat je hebt gekozen. Met een Apple Watch en Hartslagmeting aan zie je daarna hoeveel je hartslag is veranderd.' },
    ],
  }}
  faqs={[
    {
      q: 'Hoeveel ademhalingen per minuut doe je bij hartcoherentie?',
      a: 'Ongeveer zes, zonder pauze tussen in- en uitademen. Lehrer en Gevirtz leggen het gemiddelde van de resonantiefrequentie in een overzicht uit 2014 iets lager, rond vijfenhalf per minuut, en schrijven dat het per persoon verschilt. Daarom begint Refresher op dat gemiddelde, met een even lange in- en uitademing.',
    },
    {
      q: 'Adem je bij hartcoherentie 5 seconden in en 5 uit, of 4 in en 6 uit?',
      a: 'Beide komen voor, en allebei geven ze zes ademhalingen per minuut. VRT beschrijft vier seconden inademen door de neus en zes uitademen door getuite lippen. Gelijk verdeeld duurt elke fase vijf seconden. In Refresher heeft Coherente ademhaling altijd gelijke fases; een aparte in- en uitademing stel je in bij Verlengde uitademing.',
    },
    {
      q: 'Hoe lang duurt een hartcoherentie-oefening?',
      a: 'Dat verschilt per advies. VRT noemt een tiental minuten, een fysiopraktijk in Arnhem 7 tot 10 minuten, twee tot drie keer per dag. In Refresher duurt een sessie standaard 4:57, met 27 rondes. Met 11 rondes ben je in ongeveer twee minuten klaar.',
    },
    {
      q: 'Is hartcoherentie-ademhaling gratis in Refresher?',
      a: 'Ja, de techniek zit er vanaf de eerste sessie in, en het aantal rondes kies je altijd gratis. Het tempo zelf instellen kan in je eerste vijf sessies van minstens een minuut. Daarna hoort dat bij Premium en adem je zonder Premium op vijfenhalve seconde per fase. Premium kun je 7 dagen gratis proberen.',
    },
    {
      q: 'Heb je een Apple Watch nodig voor hartcoherentie-ademhaling in Refresher?',
      a: 'Niet om te ademen: het tempo werkt op iPhone en iPad. Het horloge is nodig voor je hartslag aan het begin en eind van een sessie en voor de HRV-trend, want een iPhone heeft geen hartslagsensor. Eenmaal geïnstalleerd draait de app op je Apple Watch ook als je telefoon niet in de buurt is.',
    },
  ]}
  siblings={[]}
  sources={[
    { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/', supports: 'Lehrer en Gevirtz, 2014: Vaschillo vond in Sint-Petersburg een resonantiefrequentie rond 0,1 Hz, individueel verschillend; later bijgesteld tot gemiddeld ongeveer 0,09 Hz, met een ademhaling van ongeveer 11 s; lagere frequentie bij lange mensen en mannen' },
    { url: 'https://www.vrt.be/vrtnws/nl/2021/05/20/5-redenen-om-beter-te-leren-ademen/', supports: 'VRT NWS, 24 mei 2021: resonante ademhaling, 4 s in en 6 s uit; Russisch onderzoek bij kosmonauten naar 5 à 6 ademhalingen per minuut; ongeveer tien minuten oefenen volstaat; Inge Declercq over het hartritme tijdens de ademhaling' },
    { url: 'https://www.test-aankoop.be/gezond/dagelijkse-verzorging/welzijn/antwoord-van-expert/moonbird', supports: 'Test-Aankoop, 28 oktober 2025: het hart klopt iets sneller tijdens de inademing en iets langzamer tijdens de uitademing, een normaal verschijnsel dat in populaire termen vaak hartcoherentie heet' },
    { url: 'https://kloptdatwel.nl/2012/04/27/happinez-2-2012/', supports: 'Kloptdatwel, Agnes Tieben, april 2012: een gelijkmatige golf op een biofeedbackapparaat door geconcentreerd 5 s in en 5 s uit te ademen' },
    { url: 'https://www.fysio-instituut.nl/hartcoherentie', supports: 'Fysio-instituut Arnhem: hartcoherentie trainen door twee- tot driemaal daags zeven tot tien minuten bewust rustig te ademen' },
  ]}
  closeH2="Laat het tellen aan het beeld over."
  closeP="Open Refresher, kies de techniek en volg het beeld. Wil je langer ademen dan de standaardsessie, kies dan meer rondes, tot tweehonderd."
  article={{ datePublished: '2026-12-02', dateModified: '2026-12-02' }}
/>
