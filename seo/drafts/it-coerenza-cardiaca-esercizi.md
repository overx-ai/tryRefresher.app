---
slug: it/coerenza-cardiaca-esercizi
final_url: https://tryrefresher.app/it/coerenza-cardiaca-esercizi
judge: "83 PASS (2026-12-02, fresh subagent; fixes applied)"
keyword: coerenza cardiaca esercizi
locale: it
intent: informational how-to (not the app query; the /it home holds 'app di respirazione')
keyword_choice: "Google autocomplete (hl=it, gl=it, 2026-12-02) for 'coerenza cardiaca' returns, in order: 365, cos'è, esercizi, app, video, 365 pdf, respirazione, youtube, pdf. 'coerenza cardiaca come' returns a single tail, 'come si fa'; 'coerenza cardiaca es' returns esercizi, esercizi youtube, 365 esercizi. 'respirazione coerente' (the app's own name) returns only 'respirazione risonante o coerente'. 'esercizi' is the highest informational how-to tail that is not the app query and not the book/PDF query, and it appears in the related searches of both Google captures in the orchestrator's SERP file. 'come si fa' and 'cos'è' are answered in the short answer and the first two FAQ items; '365' is the first H2. 'coerenza cardiaca app' / '365 app' are left to the /it home."
serp_format: "Orchestrator captures (owner's Chrome, google.it hl=it gl=it, 2026-12-02). 'coerenza cardiaca esercizi': YouTube videos from Repubblica e Cantone Ticino, klinikos.eu (esercizi di coerenza cardiaca), biovie.fr in Italian (metodo 365, 3 volte al giorno, 5 minuti), chutex-innovation.com online timer (6 respiri al minuto, 5 minuti), c2.care, mbenessere.it (2019). 'respirazione coerente': neurae.com, YouTube Ticino 7-minute exercise, a gym Facebook post (5 s in / 5 s out, 5 min), ixcoach.com, it.wikipedia.org Coerenza cardiaca, guidapsicologi.it, happinessforfuture.it, c2.care. My WebSearch (US index, Italian queries): Withings it-it/it-ch blog (regola 365, 5 s + 5 s), macrolibrarsi.it (O'Hare's book), my-personaltrainer.it, rituals.com it-it. Formats: how-to pages, timer videos, online timers; no app page. PAA not shown. Every page teaches 6 al minuto, 5 s + 5 s; none mentions 5,5. Format chosen: technique page of ~1,000 words with a table, HowTo and FAQ."
angle: "Give the exercise the Italian SERP expects (metodo 365: 5 s in, 5 s out, 5 minutes, 3 times a day, from O'Hare's book and it.wikipedia), name the app's own term (Respirazione coerente), explain the one thing none of the ranking pages say (why Refresher starts at 5,5 s, Lehrer & Gevirtz), and give the exact bridge (Ritmo del respiro 5 s + 30 round = 5:00) as a three-row table of sessions, which is what 'esercizi' (plural) asks for. Honest about the app: pace slider free for the first five sessions of at least a minute then Premium, free users at 5,5, rounds always free, heart rate on Apple Watch only, HRV only as a 30-day trend."
author: Yauheni Malashchytski (developer of Refresher)
datePublished: 2026-12-02
sources:
  - url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/
    opened: "2026-12-02 via https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2014.00756/full (same article, Front Psychol 5:756); PMC itself blocks bots, Europe PMC REST timed out"
    supports: "Lehrer & Gevirtz 2014: 'The maximum heart rate oscillations at respiratory frequency occurred at approximately 0.1 Hz (six breaths per minute)'; 'This frequency varied from individual to individual, but was ∼0.1 Hz.'; '[W]e refined the average frequency for highest heart rate oscillations to be at about 0.09 Hz, or 5.5 breaths per minute, with breath duration of about 11 s' (Vaschillo et al., 2002); 'taller people and men ... have lower resonance frequencies'."
  - url: https://it.wikipedia.org/wiki/Coerenza_cardiaca
    opened: "2026-12-02 (WebFetch); page last edited 16 giu 2026. Native Italian source, ranks in the 'respirazione coerente' SERP."
    supports: "'circa 6 inspirazioni/espirazione al minuto per 5 minuti di respirazione'; 'Espirazione e ispirazione hanno la stessa durata (5 secondi) e alternati senza sosta.' The bibliography lists O'Hare, 'Coerenza cardiaca 365. 3 volte al giorno, 6 volte al minuto, 5 minuti. I benefici della respirazione cosciente' (Macro Edizioni, 2020). The page's meditation and body-relaxation material is not used."
  - url: https://www.macrolibrarsi.it/ebooks/ebook-coerenza-cardiaca-365.php
    opened: "2026-12-02 (WebFetch). Native Italian source (Gruppo Macro's own bookshop). Cross-checked with the free excerpt PDF linked from ibs.it (https://www.ibs.it/pdf/9788828505297.pdf), whose cover reads 'Dottor David O'Hare, Coerenza cardiaca 3·6·5, 3 volte al giorno · 6 volte al minuto · 5 minuti' and whose back cover carries the Macro logo."
    supports: "Title 'Coerenza Cardiaca 365', subtitle '3 volte al giorno 6 volte al minuto 5 minuti - I benefici della respirazione cosciente', author David O'Hare, publisher Macro. The page's own date (January 2026) is the eBook edition; the article gives no year for the book."
  not_used:
    - "Withings it-it / it-ch blog (ranks for the query, 403 to WebFetch, so not opened and not cited)."
    - "my-personaltrainer.it breathing-exercises page: opened, but it does not cover coerenza cardiaca."
    - "neurae.com/coerenza-cardiaca: returned an error page."
product_facts_used:
  note: "Quoted from seo/product.md so the judge can check without the file. Italian app terms follow src/i18n/home/it.ts and the app's Localizable.xcstrings (it): 'Respirazione coerente' (technique_coherent_name), 'Ritmo del respiro' (coherent.breathing_pace), 'Round' (share.stat_rounds), 'Rilevamento frequenza cardiaca' (settings.heart_rate_tracking), 'Impostazioni', 'schermata finale', 'app Salute', 'metronomo del respiro', 'la forma si espande / si contrae'."
  items:
    - "Platforms: 'iOS: yes, 18.0+. iPhone and iPad, universal'; 'watchOS: yes, 10.0+, a companion Watch app (... runs a session without the phone in range)'. Watch wording follows it.ts: 'Una volta installata, avvia una sessione ... senza l'iPhone a portata di mano.' Never 'standalone'."
    - "Technique table: 'Coherent | 5.5 in · 5.5 out | 27 | inhale/exhale, 3–10 s'"
    - "'Box, 4-7-8 and coherent are free from the start and never level-gated.'"
    - "'Rounds: 1 to 200 on all three. Defaults: ... coherent 27 (4:57). Round count is free for everyone.' (The infinite toggle is not mentioned.)"
    - "'Coherent pace: 3 to 10 s per phase, 0.5 s steps, one slider drives both. Free for the first 5 qualifying sessions, then Premium. Free users run at 5.5'; 'Free tier, by qualifying session (≥60 s)'; 'Sessions 1 to 5 are inside it; the 6th is not.' (page: 'Dalla sesta sessione in poi, quel cursore richiede Premium')"
    - "'Heart rate before and after a session, with the delta rendered on the completion screen ... Produced from Apple Watch samples; an iPhone alone cannot measure it, and heartRateTrackingEnabled defaults off. Absent data renders as silence, never as a zero.'"
    - "'HRV as a 30-day TREND, not a delta ... Needs an Apple Watch, heartRateTrackingEnabled (defaults off), and ≥2 days of data.'; sanctioned sentence 'see your HRV alongside the days you practise' (it.ts: 'La tua HRV accanto ai giorni in cui pratichi'); 'The completion card shows the latest HRV reading from Apple Health with its date, never a session delta.' The page does not say the chart is free."
    - "'Voice guidance that counts each phase, in the user's language, and switchable off entirely'"
    - "'Paid: \"Refresher Premium\" ... 7-day free trial, live and verified'. No price, rating, inventory count, zero-ceremony claim, medical term or causal HRV wording on the page."
    - "Arithmetic on the page: 30 x 10 s = 5:00; 27 x 11 s = 4:57 (three seconds short of five minutes); 11 x 11 s = 2:01; 60 s / (4 s + 4 s) = 7,5 al minuto; 60 / 11 s = 5,45, shown as 'circa 5,5'."
experience_quoted:
  - "Coherent. The default is 5.5 s in, 5.5 s out because Lehrer and Gevirtz put the average resonance frequency at about 5.5 breaths a minute, and the slider runs 3 to 10 s in half-second steps because resonance varies by person. The pace is the one phase setting I made adjustable, and it goes Premium after five sessions; the round count never does. (aside of section 2, first person)"
  - "HRV. Apple Watch writes a handful of SDNN samples a day, not a stream, so a before/after HRV number for one session can't be produced honestly. I refused to fake one. The app charts 30 days of HRV straight from HealthKit (aside and second paragraph of section 5, first person)"
  - "Heart rate delta. The completion card needs both endpoints and at least three samples, or it omits the row rather than showing a number built on noise. Tracking ... starts off. (section 5, first paragraph)"
faq_origin: "'Come si fa la coerenza cardiaca?' (autocomplete 'coerenza cardiaca come si fa'); 'Che cos'è il metodo 365 della coerenza cardiaca?' (autocomplete 'coerenza cardiaca 365', 'cos'è'); '5 o 5,5 secondi per fase?' (the gap: every page says 5, the app says 5,5); 'Quanto dura un esercizio di coerenza cardiaca?' (autocomplete 'esercizi', 5-minute videos); 'Serve un Apple Watch...?' and 'La Respirazione coerente di Refresher è gratuita?' (autocomplete 'coerenza cardiaca app'). PAA was not shown."
siblings: "None yet: first it article, so siblings={[]}."
schema: "TechniqueLayout emits Article (article prop), MobileApplication, FAQPage (from faqs), HowTo (from howTo, step seconds rendered with toLocaleString('it'), so 5,5), BreadcrumbList; H1 = query prop; self-canonical, no hreflang. Units use a no-break space (U+00A0) before Hz, s and min."
integration_note: "Not done by the writer (shared files): add { slug: 'coerenza-cardiaca-esercizi', lastmod: '2026-12-02', locale: 'it' } to SITE_PAGES and 'it' to ArticleLocale in src/site-pages.ts, and the it block to TECHNIQUE_STRINGS in src/layouts/technique-strings.ts. Build not run by the writer."
---

## Page source (src/pages/it/coerenza-cardiaca-esercizi.astro)
---
import TechniqueLayout from '../../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="coerenza-cardiaca-esercizi"
  locale="it"
  technique="coherent"
  crumb="Esercizi di coerenza cardiaca"
  query="Esercizi di coerenza cardiaca"
  title="Esercizi di coerenza cardiaca: il 365 e il ritmo 5,5"
  description="Esercizi di coerenza cardiaca: 5 secondi per inspirare, 5 per espirare, 5 minuti. Il metodo 365 passo per passo e perché Refresher parte da 5,5 secondi."
  lede="Trenta respiri in cinque minuti, senza apnee e senza fretta. L'esercizio sta tutto qui. Il difficile è tenere il ritmo senza contare a mente, e capire perché in Refresher ogni fase dura mezzo secondo in più."
  answer="Un esercizio di coerenza cardiaca consiste nel respirare sei volte al minuto per cinque minuti, con 5 secondi di inspirazione e 5 di espirazione, senza pause tra le due fasi. Il metodo 365 lo ripete tre volte al giorno. Refresher scandisce lo stesso ritmo su iPhone, iPad e Apple Watch, con un'impostazione predefinita di 5,5 secondi per fase."
  sections={[
    {
      h2: "Il metodo 365, numero per numero",
      paras: [
        "Il nome contiene già le istruzioni. Coerenza cardiaca 365 è il libro di David O'Hare, pubblicato in Italia da Macro, e il sottotitolo le elenca in fila: tre volte al giorno, sei volte al minuto, cinque minuti.",
        "Fatti i conti, ogni respiro dura dieci secondi. La voce di Wikipedia in italiano li divide in due parti uguali, 5 secondi di inspirazione e 5 di espirazione, alternate senza sosta.",
        "Non c'è apnea: finita l'inspirazione, cominci subito a espirare. Ti basta una sedia. Siediti con la schiena dritta e respira senza forzare.",
      ],
    },
    {
      h2: "Perché Refresher parte da 5,5 secondi",
      paras: [
        "Sei è un numero tondo. Le ricerche sulla frequenza di risonanza, il ritmo lento a cui il battito sale e scende in fase con il respiro, arrivano lì vicino. In una rassegna del 2014, Paul Lehrer e Richard Gevirtz raccontano che quella frequenza era stata collocata prima intorno a 0,1 Hz, cioè sei respiri al minuto. Misure successive hanno spostato la media a circa 0,09 Hz, ovvero 5,5 respiri al minuto.",
        "A quel ritmo un respiro dura quasi 11 secondi, che divisi in due danno 5,5 secondi per inspirare e altrettanti per espirare. Rispetto al 365, ogni fase si allunga di poco.",
        "Quel 5,5 resta una media. Gli stessi autori scrivono che la frequenza di risonanza cambia da persona a persona ed è più bassa negli uomini e nelle persone alte. Né il 6 né il 5,5 sono il tuo numero per definizione.",
      ],
      aside: [
        "Ho impostato Refresher su 5,5 secondi di inspirazione e 5,5 di espirazione perché è la media che Lehrer e Gevirtz indicano per la frequenza di risonanza. Visto che varia da persona a persona, il cursore Ritmo del respiro va da 3 a 10 secondi a passi di mezzo secondo, e muove insieme le due fasi.",
        "Nella Respirazione coerente è l'unica durata di fase che ho reso regolabile. Il cursore è libero per le tue prime cinque sessioni di almeno un minuto, poi passa a Premium, e senza Premium respiri a 5,5. Il numero di round invece resta gratuito.",
      ],
    },
    {
      h2: "Il 365 in Refresher, round per round",
      paras: [
        "In Refresher la tecnica si chiama Respirazione coerente e si conta in round: un round è un'inspirazione più un'espirazione. Per il 365 alla lettera porta il Ritmo del respiro a 5 secondi e imposta 30 round, e la sessione dura cinque minuti esatti. Dalla sesta sessione in poi, quel cursore richiede Premium.",
        "Il numero di round va da 1 a 200 e lo scegli tu anche senza Premium, così puoi accorciare l'esercizio quando hai poco tempo o allungarlo quando ne hai di più.",
      ],
      table: {
        caption: "Ritmo, round e durata della Respirazione coerente in Refresher",
        head: ["Sessione", "Inspira", "Espira", "Respiri al minuto", "Round", "Durata"],
        rows: [
          ["Metodo 365", "5 s", "5 s", "6", "30", "5 min"],
          ["Predefinita", "5,5 s", "5,5 s", "circa 5,5", "27", "4 min 57 s"],
          ["Breve", "5,5 s", "5,5 s", "circa 5,5", "11", "2 min 1 s"],
        ],
      },
    },
    {
      h2: "Sessanta conteggi di fila, o un metronomo",
      paras: [
        "A 5 secondi per fase, cinque minuti sono sessanta conteggi da tenere a mente. Basta perdere un secondo a ogni fase e respiri sette volte e mezza al minuto invece di sei. Nella coerenza cardiaca il ritmo è l'esercizio intero, e conviene affidarlo a un metronomo del respiro.",
        "In Refresher una forma si espande mentre inspiri e si contrae mentre espiri. Una voce conta ogni fase nella tua lingua. Se preferisci il silenzio, la spegni e segui solo la forma.",
        "Su YouTube trovi molti esercizi di coerenza cardiaca in video. Funzionano allo stesso modo, solo che il ritmo e la durata li ha decisi chi li ha registrati.",
      ],
    },
    {
      h2: "Con l'Apple Watch, la frequenza cardiaca prima e dopo",
      paras: [
        "Se attivi Rilevamento frequenza cardiaca, Refresher legge la frequenza cardiaca dall'Apple Watch all'inizio e alla fine della sessione e mostra la differenza nella schermata finale. Se manca una delle due letture, la riga non compare e al suo posto non trovi uno zero. L'iPhone da solo non ha un sensore per misurarla. L'interruttore sta in Impostazioni ed è spento finché non lo accendi.",
        "La HRV (variabilità della frequenza cardiaca) la vedi come andamento di 30 giorni, letto dall'app Salute: la tua HRV accanto ai giorni in cui pratichi. Servono un Apple Watch, il rilevamento acceso e almeno due giorni di dati. A fine sessione compare anche l'ultimo valore di HRV registrato in Salute, con la sua data.",
      ],
      aside: [
        "Un valore di HRV prima e dopo la singola sessione non l'ho messo. L'Apple Watch registra solo qualche misura di HRV al giorno, e una differenza calcolata su così pochi dati sarebbe inventata.",
      ],
    },
    {
      h2: "Quante volte al giorno, e quando fermarsi",
      paras: [
        "Il 365 chiede tre sessioni al giorno. In quali momenti farle lo decidi tu.",
        "Se ti gira la testa o ti sembra che manchi l'aria, respira meno a fondo oppure fermati. Refresher tiene il ritmo e non fa altro.",
      ],
    },
  ]}
  howTo={{
    name: "Esercizio di coerenza cardiaca con un metronomo del respiro",
    description: "Ogni round ha due fasi da 5,5 secondi. Refresher tiene il ritmo e conta i round fino al numero che hai impostato.",
    totalTime: 'PT4M57S',
    steps: [
      { name: "Siediti", text: "Schiena dritta, spalle sciolte. Apri Refresher e scegli Respirazione coerente." },
      { name: "Inspira", seconds: 5.5, text: "Inspira piano mentre la forma si espande, senza riempire del tutto i polmoni." },
      { name: "Espira", seconds: 5.5, text: "Lascia uscire l'aria in modo regolare mentre la forma si contrae, poi riparti senza pausa." },
      { name: "Arriva all'ultimo round", text: "L'app conta i round fino al numero impostato. Con un Apple Watch e il rilevamento acceso, la schermata finale mostra la differenza di frequenza cardiaca." },
    ],
  }}
  faqs={[
    {
      q: "Come si fa la coerenza cardiaca?",
      a: "Da seduto, inspira per 5 secondi ed espira per 5 secondi, senza fermarti tra le due fasi, per cinque minuti. Sono sei respiri al minuto, trenta in tutto. Nel metodo 365 l'esercizio si ripete in tre momenti della giornata. Per non contare a mente puoi seguire un metronomo come Refresher.",
    },
    {
      q: "Che cos'è il metodo 365 della coerenza cardiaca?",
      a: "È lo schema del libro Coerenza cardiaca 365 di David O'Hare: tre sessioni al giorno da cinque minuti, a un respiro ogni dieci secondi. Metà del tempo serve a inspirare e metà a espirare, e tra una fase e l'altra non ci sono apnee.",
    },
    {
      q: "Nella coerenza cardiaca si respira 5 o 5,5 secondi per fase?",
      a: "Dipende dalla fonte. Con 5 secondi per fase respiri 6 volte al minuto, il ritmo del metodo 365. Lehrer e Gevirtz collocano la frequenza di risonanza media un po' più in basso, con un respiro di quasi 11 secondi, ma è una media e cambia tra le persone. Refresher parte da 5,5 e si regola da 3 a 10 secondi.",
    },
    {
      q: "Quanto dura un esercizio di coerenza cardiaca?",
      a: "Cinque minuti nel metodo 365. Nella Respirazione coerente di Refresher la durata dipende dai round, da uno a duecento: la sessione predefinita si ferma tre secondi prima dei cinque minuti, e con meno round scendi a circa due minuti.",
    },
    {
      q: "Serve un Apple Watch per fare la coerenza cardiaca con Refresher?",
      a: "Per respirare no. L'Apple Watch serve a misurare la frequenza cardiaca all'inizio e alla fine della sessione, perché l'iPhone non ha un sensore cardiaco, e a leggere l'andamento della HRV. Una volta installata sull'orologio, l'app avvia una sessione anche senza l'iPhone a portata di mano.",
    },
    {
      q: "La Respirazione coerente di Refresher è gratuita?",
      a: "Sì, dalla prima sessione, e il numero di round è sempre gratuito. Il cursore del ritmo è libero per le tue prime cinque sessioni di almeno un minuto, poi passa a Premium, e senza Premium il ritmo resta a 5,5 secondi. Premium si può provare gratis per 7 giorni.",
    },
  ]}
  siblings={[]}
  sources={[
    { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/', supports: "Lehrer e Gevirtz, 2014: la frequenza di risonanza, collocata prima intorno a 0,1 Hz e variabile tra individui, poi stimata in media a circa 0,09 Hz (5,5 respiri al minuto); più bassa negli uomini e nelle persone alte" },
    { url: 'https://it.wikipedia.org/wiki/Coerenza_cardiaca', supports: "Wikipedia, voce Coerenza cardiaca: circa 6 respiri al minuto per 5 minuti, con inspirazione ed espirazione della stessa durata (5 secondi) alternate senza sosta" },
    { url: 'https://www.macrolibrarsi.it/ebooks/ebook-coerenza-cardiaca-365.php', supports: "Macrolibrarsi, scheda di Coerenza cardiaca 365 di David O'Hare (Macro): sottotitolo «3 volte al giorno 6 volte al minuto 5 minuti»" },
  ]}
  closeH2="Il conto lascialo al metronomo."
  closeP="Apri Refresher, scegli Respirazione coerente e respira al passo della forma. Ai round ci pensa l'app."
  article={{ datePublished: '2026-12-02', dateModified: '2026-12-02' }}
/>
