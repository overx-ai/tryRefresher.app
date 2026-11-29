import type { HomeStrings } from '../home';

const t: HomeStrings = {
  title: "Atemübungs-App: Box, 4-7-8 und 5,5 Atemzüge pro Minute",
  description: "Atem-Taktgeber für iPhone, iPad und Apple Watch: Box-Atmung mit 4-4-4-4, 4-7-8, Kohärenzatmung mit 5,5 Atemzügen pro Minute und Eis & Feuer Power.",
  meta: [["Plattform", "iPhone · Watch · iPad"], ["Voraussetzung", "iOS 18"], ["Gesundheit", "HealthKit"], ["Testphase", "7 Tage"]],
  h1: "Ein Atem-Taktgeber, auf die Sekunde genau.",
  lede: "Quadrat-Atmung mit 4-4-4-4. 4-7-8. Kohärenzatmung mit 5,5 Atemzügen pro Minute. Eis & Feuer Power. Zwei Minuten, und am Ende steht eine Zahl.",
  answer: "Refresher ist ein Atem-Taktgeber für iPhone, iPad und Apple Watch. Die App taktet die Quadrat-Atmung mit 4-4-4-4, 4-7-8, die Kohärenzatmung mit 5,5 Sekunden ein und 5,5 Sekunden aus, Eis & Feuer Power und fünf weitere Techniken. Mit einer Apple Watch misst sie deine Herzfrequenz vor und nach jeder Sitzung und trägt deine Achtsamkeitsminuten in Apple Health ein.",
  trial: "7 Tage kostenlos testen",
  spine: [["Vier", "ein"], ["Sieben", "halten"], ["Acht", "aus"]],
  spineAria: "Ein Atemzyklus: einatmen, halten, ausatmen, danach die Messung",
  phases: [
    { label: "Einatmen", value: "4 s", body: "Die Form wächst. Nichts zu lesen, nichts zu zählen." },
    { label: "Halten", value: "7 s", body: "Exakt gehalten, in jeder Runde. Weniger Runden gehen jederzeit, die sieben Sekunden bleiben." },
    { label: "Ausatmen", value: "8 s", body: "Die lange Phase. Bei 4-7-8 dauert sie doppelt so lang wie das Einatmen." },
    { label: "Danach", value: "Messung", body: "Herzfrequenz vorher und nachher, gespeichert in deinem Verlauf. Dafür brauchst du eine Apple Watch." },
  ],
  techniques: {
    lbl: "Die Techniken",
    h2: "Wofür jedes Muster gedacht ist.",
    p: "Acht davon laufen auf einem Taktgeber, der jede Phase exakt hält. Timer ist ein schlichter Countdown mit Glocke. Mit einer Apple Watch beginnt und endet jede Sitzung mit einer Herzfrequenzmessung, und die Minuten landen in Apple Health. Fünf sind von Anfang an da. Drei kommen nach und nach dazu, mit je einem Gratis-Versuch. Premium bringt den Builder und die Feineinstellung: eigene Zeiten bei Kohärenzatmung und verlängertem Ausatmen, bei Eis & Feuer Power außerdem die Atemzüge pro Runde, ihr Tempo, jede Anhaltezeit und die Zahl der Runden.",
  },
  table: { technique: "Technik", pattern: "Muster", access: "Zugang", ratio: "Phasenverhältnis", when: "Wofür" },
  technique: {
    box: { name: "Quadrat-Atmung", pattern: "4 · 4 · 4 · 4", when: "Gleich lange Phasen, Anhalten an beiden Enden" },
    '478': { name: "4-7-8", pattern: "4 · 7 · 8", when: "Das längste Ausatmen der festen Muster" },
    coherent: { name: "Kohärenzatmung", pattern: "5,5 ein · 5,5 aus", when: "Einstellbar von 3 bis 10 Sekunden pro Phase" },
    wim: { name: "Eis & Feuer Power", pattern: "3 × 30 + 60/90/90 s", when: "Im Sitzen oder Liegen, nie im Wasser. Mit Premium ist jede Zahl einstellbar" },
    timer: { name: "Timer", pattern: "Deine Dauer", when: "Kein Taktgeber, nur eine Glocke" },
    sigh: { name: "Physiologischer Seufzer", pattern: "1,8 · 1,0 nachatmen · 6,0", when: "Ein Atemzug, sofort" },
    nostril: { name: "Wechselatmung", pattern: "4 · 4 · 4, beide Seiten", when: "Eine längere, bewusste Sitzung" },
    extended: { name: "Verlängertes Ausatmen", pattern: "4 ein · 8 aus", when: "Hier zählt nur das Ausatmen" },
    builder: { name: "Builder", pattern: "Dein Muster", when: "Du kennst deine Zahlen schon" },
  },
  access: { Included: "Inklusive", '1 free try': "1 Gratis-Versuch", Premium: "Premium" },
  legend: { inhale: "Einatmen", hold: "Halten", exhale: "Ausatmen", pause: "Pause", scale: "Balken zeigen die relative Phasenlänge" },
  articlesLbl: "Weiterlesen",
  evidence: {
    lbl: "Die Zahl am Ende",
    h2: "Deine Herzfrequenz, vorher und nachher.",
    p: "Mit der Apple Watch am Handgelenk beginnt eine Sitzung mit einer Messung und endet mit einer zweiten. Das Herzfrequenz-Tracking ist ein Schalter in den Einstellungen und anfangs aus. Es geht um die Differenz. Mit ihr werden zwei Minuten zu etwas, das du nachprüfen kannst.",
  },
  panel: { readout: "Sitzungsauswertung", example: "Beispiel", heartRate: "Herzfrequenz · vorher → nachher", pace: "Tempo", perMin: "Atemz./Min", duration: "Dauer" },
  claims: [
    ["Gemessen auf der Apple Watch.", "Die Differenz steht auf dem Abschlussbildschirm und bleibt in deinem Verlauf. Fehlt ein Messwert, zeigt die App nichts statt einer Null."],
    ["Deine HRV neben den Tagen, an denen du übst.", "Ein 30-Tage-Verlauf, gelesen aus Apple Health. Eine Zahl pro Sitzung gibt es nicht, den Grund findest du weiter unten."],
    ["In Apple Health eingetragen.", "Jede Sitzung landet dort als Achtsamkeitsminuten. Dein Verlauf synchronisiert sich über deine eigene iCloud, nicht über uns."],
    ["Kein Konto nötig.", "Nichts anzulegen, keine Anmeldung. Keine Werbung und keine Werbe-SDKs. Käufe wickelt Apple ab."],
  ],
  noteBy: (developer, app) => `${developer}, Entwickler von ${app}`,
  note: [
    "Ich habe mich geweigert, eine HRV-Zahl pro Sitzung auf den Abschlussbildschirm zu setzen. Zwei Minuten Atmen liefern keine ehrliche Zahl, und wer auf HRV achtet, ist genau der Mensch, dem das auffallen würde. Deshalb bekommst du eine gemessene Herzfrequenz an beiden Enden und einen 30-Tage-Verlauf, und dazwischen ist nichts erfunden.",
    "Aus demselben Grund fehlt der Abschlussbildschirm der App in den Bildern unten. Sein Motiv ist eine Lotusblüte, und eine laufende Sitzung sagt mehr als eine Stimmung.",
  ],
  screens: {
    lbl: "Die Bildschirme",
    h2: "Eine Sitzung, die Muster und was du bisher geschafft hast.",
    shots: [
      { alt: "Eine laufende Sitzung Kohärenzatmung in Refresher, der Taktgeber mitten im Einatmen, darunter der Phasentimer", caption: "Eine laufende Sitzung" },
      { alt: "Die Technikauswahl in Refresher mit Quadrat-Atmung, 4-7-8, Kohärenzatmung, Eis & Feuer Power und den übrigen Techniken samt Muster", caption: "Jede Technik mit ihrem Muster" },
      { alt: "Statistik in Refresher: Serie, Gesamtstunden und die Verteilung der Sitzungen auf die Techniken", caption: "Was du bisher geschafft hast" },
    ],
  },
  platforms: {
    lbl: "Wo die App läuft",
    h2: "Eine App, vier Orte.",
    items: [
      { label: "iPhone", title: "Das Instrument", body: "Jede Technik und eine Stimme, die jede Phase in deiner Sprache zählt. Oder gar keine." },
      { label: "Apple Watch", title: "Am Handgelenk", body: "Einmal installiert, läuft dort eine Sitzung samt Herzfrequenzmessung, auch ohne iPhone in Reichweite." },
      { label: "Sperrbildschirm", title: "Live-Aktivitäten", body: "Die Sitzung bleibt sichtbar, solange sie läuft. Widgets und Siri starten die nächste." },
      { label: "iPad", title: "In voller Größe", body: "Universal-App, mit demselben Verlauf und denselben Zahlen wie auf dem iPhone." },
    ],
  },
  faq: {
    lbl: "Fragen",
    h2: "Was man vor dem Installieren wissen will.",
    items: [
      { q: "Was ist ein Atem-Taktgeber?", a: "Ein Taktgeber gibt die Dauer jeder Phase vor, damit du einem Rhythmus folgst, statt zu zählen. Refresher lässt eine Form beim Einatmen, Halten, Ausatmen und in der Pause wachsen und schrumpfen, genau nach den eingestellten Zeiten. Du schaust hin und musst keine Zahlen im Kopf behalten." },
      { q: "Mit welcher Technik fange ich an?", a: "Quadrat-Atmung mit 4-4-4-4 passt, wenn du gleich lange Phasen mit Anhalten an beiden Enden willst. Für das längste Ausatmen der festen Muster nimm 4-7-8. Ein gleichmäßiges Tempo ganz ohne Anhalten bekommst du mit der Kohärenzatmung: 5,5 Sekunden ein, 5,5 Sekunden aus." },
      { q: "Brauche ich eine Apple Watch?", a: "Für den Taktgeber nicht. Für die Herzfrequenzmessung und den HRV-Verlauf schon, weil ein iPhone keinen Herzfrequenzsensor hat. Das Herzfrequenz-Tracking ist ein eigener Schalter in den Einstellungen und bleibt aus, bis du es einschaltest." },
      { q: "Ist Box-Atmung dasselbe wie Quadratatmung?", a: "Ja. Beide Namen meinen dasselbe Muster 4-4-4-4: vier Sekunden ein, vier halten, vier aus, vier halten. In Refresher heißt es Quadrat-Atmung." },
      { q: "Wie lange sollte eine Sitzung dauern?", a: "So lange du willst. Die App ist auf zwei Minuten ausgelegt. Mit den Standardwerten läuft eine Sitzung eher fünf Minuten, und die Rundenzahl legst du bei jeder Technik selbst fest." },
    ],
  },
  close: {
    h2: "Wähl das Muster, nicht die Stimmung.",
    p: "Wenn du schon weißt, welche Technik du willst, hat die App eine Aufgabe: sie exakt auszuführen und dir danach eine Zahl zu geben. Mehr ist das Produkt nicht.",
    fine: "7 Tage kostenlos testen · Keine Werbung · Kein Konto",
  },
  howTo: {
    name: "4-7-8-Atmung mit einem Taktgeber",
    description: "Folge einem getakteten 4-7-8-Zyklus: vier Sekunden einatmen, sieben halten, acht ausatmen, dann deine Herzfrequenz ablesen.",
    tools: ["Refresher für iPhone", "Apple Watch, für die Herzfrequenzmessung"],
    steps: [
      { name: "Einatmen", text: "Atme vier Sekunden ein, während die Form wächst. Nichts zu lesen, nichts zu zählen." },
      { name: "Halten", text: "Halte die Luft sieben Sekunden an. Die App hält die Zeit exakt, in jeder Runde. Wie viele Runden, entscheidest du, das Halten selbst bleibt bei sieben." },
      { name: "Ausatmen", text: "Atme acht Sekunden aus. Bei 4-7-8 dauert das Ausatmen doppelt so lang wie das Einatmen." },
      { name: "Zahl ablesen", text: "Sieh dir deine Herzfrequenz vor und nach der Sitzung an. Gemessen wird sie auf der Apple Watch, gespeichert in deinem Verlauf." },
    ],
  },
};

export default t;
