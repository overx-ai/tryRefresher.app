import type { HomeStrings } from '../home';

const t: HomeStrings = {
  title: "App di respirazione: quadrata, 4-7-8, 5,5 respiri al minuto",
  description: "Metronomo del respiro per iPhone, iPad e Apple Watch: respirazione quadrata 4-4-4-4, 4-7-8, coerente a 5,5 respiri al minuto e Ghiaccio e Fuoco Power.",
  meta: [["Piattaforma", "iPhone · Watch · iPad"], ["Richiede", "iOS 18"], ["Salute", "HealthKit"], ["Prova", "7 giorni"]],
  h1: "Un metronomo del respiro, preciso al secondo.",
  lede: "Quadrata a 4-4-4-4. 4-7-8. Coerente a 5,5 respiri al minuto. Ghiaccio e Fuoco Power. Due minuti, e alla fine un numero.",
  answer: "Refresher è un metronomo del respiro per iPhone, iPad e Apple Watch. Scandisce la respirazione quadrata a 4-4-4-4, la 4-7-8, la respirazione coerente con 5,5 secondi di inspirazione e 5,5 di espirazione, Ghiaccio e Fuoco Power e altre cinque tecniche. Con un Apple Watch rileva la frequenza cardiaca all'inizio e alla fine di ogni sessione, e registra i tuoi minuti di consapevolezza nell'app Salute.",
  trial: "Prova gratuita di 7 giorni",
  spine: [["Quattro", "per inspirare"], ["Sette", "in apnea"], ["Otto", "per espirare"]],
  spineAria: "Un ciclo di respiro: inspirazione, apnea, espirazione e poi la lettura",
  phases: [
    { label: "Inspirazione", value: "4 s", body: "La forma si espande. Niente da leggere, niente da contare." },
    { label: "Apnea", value: "7 s", body: "Tenuta esatta, a ogni round. Se preferisci, fai meno round: i sette secondi restano." },
    { label: "Espirazione", value: "8 s", body: "La fase lunga. Nella 4-7-8 dura il doppio dell'inspirazione." },
    { label: "Poi", value: "Lettura", body: "Frequenza cardiaca prima e dopo, salvata nella tua cronologia. Serve un Apple Watch." },
  ],
  techniques: {
    lbl: "Le tecniche",
    h2: "A cosa serve ogni schema.",
    p: "Otto girano su un metronomo che tiene ogni fase al secondo. Il Timer è un semplice conto alla rovescia con una campana. Con un Apple Watch, ogni sessione si apre e si chiude con una rilevazione della frequenza cardiaca, e i minuti finiscono nell'app Salute. Cinque ci sono fin dall'inizio. Tre si sbloccano strada facendo, con una prova gratuita ciascuna. Premium aggiunge Respiro personalizzato e le regolazioni fini: i tuoi tempi nella respirazione coerente e nell'espirazione prolungata e, in Ghiaccio e Fuoco Power, i respiri per round, la loro velocità, ogni apnea e il numero di round.",
  },
  table: { technique: "Tecnica", pattern: "Schema", access: "Accesso", ratio: "Rapporto tra le fasi", when: "Quando sceglierla" },
  technique: {
    box: { name: "Respirazione quadrata", pattern: "4 · 4 · 4 · 4", when: "Fasi uguali, un'apnea a entrambe le estremità" },
    '478': { name: "4-7-8", pattern: "4 · 7 · 8", when: "L'espirazione più lunga tra gli schemi fissi" },
    coherent: { name: "Respirazione coerente", pattern: "5,5 inspira · 5,5 espira", when: "Regolabile da 3 a 10 secondi per fase" },
    wim: { name: "Ghiaccio e Fuoco Power", pattern: "3 × 30 + 60/90/90 s", when: "Seduto o sdraiato, mai in acqua. Con Premium regoli ogni numero" },
    timer: { name: "Timer", pattern: "La tua durata", when: "Nessun metronomo, solo una campana" },
    sigh: { name: "Sospiro fisiologico", pattern: "1,8 · 1,0 sorso · 6,0", when: "Un solo respiro, subito" },
    nostril: { name: "Respirazione a narici alterne", pattern: "4 · 4 · 4, entrambi i lati", when: "Una seduta più lunga e attenta" },
    extended: { name: "Espirazione prolungata", pattern: "4 inspira · 8 espira", when: "Tutto sta nell'espirazione" },
    builder: { name: "Respiro personalizzato", pattern: "Il tuo schema", when: "Conosci già i tuoi numeri" },
  },
  access: { Included: "Inclusa", '1 free try': "1 prova gratuita", Premium: "Premium" },
  legend: { inhale: "Inspirazione", hold: "Apnea", exhale: "Espirazione", pause: "Pausa", scale: "Le barre mostrano la durata relativa delle fasi" },
  articlesLbl: "Da leggere",
  evidence: {
    lbl: "Il numero alla fine",
    h2: "La tua frequenza cardiaca, prima e dopo.",
    p: "Con l'Apple Watch al polso, la sessione si apre con una rilevazione e si chiude con un'altra. Il rilevamento della frequenza cardiaca è un interruttore in Impostazioni, e all'inizio è spento. Conta la differenza. È quella che trasforma due minuti in qualcosa che puoi verificare.",
  },
  panel: { readout: "Riepilogo sessione", example: "Esempio", heartRate: "Frequenza cardiaca · prima → dopo", pace: "Ritmo", perMin: "resp/min", duration: "Durata" },
  claims: [
    ["Misurata su Apple Watch.", "La differenza compare nella schermata finale e resta nella tua cronologia. Se manca la lettura, l'app non mostra nulla invece di uno zero."],
    ["La tua HRV accanto ai giorni in cui pratichi.", "Un andamento di 30 giorni, letto dall'app Salute. Non è un numero per sessione, e il motivo è spiegato più sotto."],
    ["Registrato nell'app Salute.", "Ogni sessione entra come minuti di consapevolezza. La cronologia si sincronizza con il tuo iCloud e non passa da noi."],
    ["Nessun account.", "Niente da creare, nessun accesso da fare. Niente pubblicità e nessun SDK pubblicitario. Gli acquisti li gestisce Apple."],
  ],
  noteBy: (developer, app) => `${developer}, sviluppatore di ${app}`,
  note: [
    "Mi sono rifiutato di mettere un valore di HRV per sessione nella schermata finale. Due minuti di respiro non possono produrne uno onesto, e chi segue la propria HRV è proprio la persona che se ne accorgerebbe. Così hai una frequenza cardiaca misurata all'inizio e alla fine e un andamento di 30 giorni, senza niente di inventato nel mezzo.",
    "È lo stesso motivo per cui la schermata finale dell'app non è tra le immagini qui sotto. Il suo soggetto principale è un fiore di loto, e una sessione in corso dice più di uno stato d'animo.",
  ],
  screens: {
    lbl: "Le schermate",
    h2: "Una sessione, gli schemi e quello che hai fatto.",
    shots: [
      { alt: "Una sessione di respirazione coerente in corso su Refresher, il metronomo a metà inspirazione e il timer di fase sotto", caption: "Una sessione in corso" },
      { alt: "La scelta delle tecniche in Refresher con respirazione quadrata, 4-7-8, coerente, Ghiaccio e Fuoco Power e le altre, ognuna con il suo schema", caption: "Ogni tecnica con il suo schema" },
      { alt: "Statistiche di Refresher: serie, ore totali e come si dividono le sessioni tra le tecniche", caption: "Quello che hai fatto finora" },
    ],
  },
  platforms: {
    lbl: "Dove funziona",
    h2: "Un'app, quattro dispositivi.",
    items: [
      { label: "iPhone", title: "Lo strumento", body: "Tutte le tecniche e una voce che conta ogni fase nella tua lingua. Oppure nessuna voce." },
      { label: "Apple Watch", title: "Al polso", body: "Una volta installata, avvia una sessione e rileva la frequenza cardiaca senza l'iPhone a portata di mano." },
      { label: "Schermata di blocco", title: "Attività in tempo reale", body: "La sessione resta visibile mentre è in corso. Widget e Siri avviano la successiva." },
      { label: "iPad", title: "Su schermo grande", body: "Universale, con la stessa cronologia e gli stessi numeri dell'iPhone." },
    ],
  },
  faq: {
    lbl: "Domande",
    h2: "Cosa si chiede prima di installarla.",
    items: [
      { q: "Cos'è un metronomo del respiro?", a: "Un metronomo fissa la durata di ogni fase, così segui un ritmo invece di contare. Refresher fa espandere e contrarre una forma durante inspirazione, apnea, espirazione e pausa, con i tempi esatti che imposti. La guardi e non devi tenere il conto a mente." },
      { q: "Da quale tecnica comincio?", a: "La respirazione quadrata a 4-4-4-4, se vuoi fasi uguali con un'apnea a entrambe le estremità. La 4-7-8, se cerchi l'espirazione più lunga tra gli schemi fissi. La coerente, con 5,5 secondi di inspirazione e 5,5 di espirazione, se vuoi un ritmo costante senza apnee." },
      { q: "Serve un Apple Watch?", a: "Non per il metronomo. Serve per la rilevazione della frequenza cardiaca e per l'andamento HRV, perché l'iPhone non ha un sensore di frequenza cardiaca. Il rilevamento è un interruttore a parte in Impostazioni e resta spento finché non lo accendi." },
      { q: "Box breathing e respirazione quadrata sono la stessa cosa?", a: "Sì. I due nomi indicano lo stesso schema 4-4-4-4: quattro secondi di inspirazione, quattro di apnea, quattro di espirazione, quattro di apnea. In Refresher si chiama Respirazione quadrata." },
      { q: "Quanto deve durare una sessione?", a: "Quanto vuoi. L'app è pensata intorno ai due minuti. Con le impostazioni predefinite si arriva quasi a cinque, e il numero di round lo scegli tu per ogni tecnica." },
    ],
  },
  close: {
    h2: "Scegli lo schema, non l'umore.",
    p: "Se sai già quale tecnica vuoi, il compito dell'app è eseguirla al secondo e darti un numero alla fine. Il prodotto è tutto qui.",
    fine: "Prova gratuita di 7 giorni · Niente pubblicità · Nessun account",
  },
  howTo: {
    name: "Come fare una sessione di respirazione 4-7-8 con un metronomo",
    description: "Segui un ciclo 4-7-8 scandito: inspira per quattro secondi, trattieni per sette, espira per otto, poi leggi la frequenza cardiaca.",
    tools: ["Refresher per iPhone", "Apple Watch, per la rilevazione della frequenza cardiaca"],
    steps: [
      { name: "Inspira", text: "Inspira per quattro secondi mentre la forma si espande. Niente da leggere, niente da contare." },
      { name: "Trattieni", text: "Trattieni il respiro per sette secondi. L'app tiene il tempo esatto a ogni round. Quanti round fare lo decidi tu, l'apnea resta a sette." },
      { name: "Espira", text: "Espira per otto secondi. Nella 4-7-8 l'espirazione dura il doppio dell'inspirazione." },
      { name: "Leggi il numero", text: "Controlla la frequenza cardiaca prima e dopo la sessione. La misura l'Apple Watch e resta nella tua cronologia." },
    ],
  },
};

export default t;
