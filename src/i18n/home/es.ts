import type { HomeStrings } from '../home';

const t: HomeStrings = {
  title: "App de respiración exacta al segundo: cuadrada, 4-7-8",
  description: "Marcador de ritmo para iPhone, iPad y Apple Watch: respiración cuadrada 4-4-4-4, 4-7-8, coherente a 5,5 respiraciones por minuto y Hielo y Fuego Power.",
  meta: [["Plataforma", "iPhone · Watch · iPad"], ["Requiere", "iOS 18"], ["Salud", "HealthKit"], ["Prueba", "7 días"]],
  h1: "Un marcador de ritmo para respirar, exacto al segundo.",
  lede: "Cuadrada a 4-4-4-4. 4-7-8. Coherente a 5,5 respiraciones por minuto. Hielo y Fuego Power. Dos minutos y, al final, un número.",
  answer: "Refresher es un marcador de ritmo para respirar en iPhone, iPad y Apple Watch. Marca la respiración cuadrada a 4-4-4-4, la 4-7-8, la coherente con 5,5 segundos para inhalar y 5,5 para exhalar, Hielo y Fuego Power y cinco técnicas más. Con un Apple Watch mide tu pulso al empezar y al terminar cada sesión, y guarda tus minutos de mindfulness en la app Salud.",
  trial: "Prueba gratis de 7 días",
  spine: [["Cuatro", "para inhalar"], ["Siete", "para retener"], ["Ocho", "para exhalar"]],
  spineAria: "Un ciclo de respiración: inhalar, retener, exhalar y, después, la lectura",
  phases: [
    { label: "Inhala", value: "4 s", body: "La figura crece. Nada que leer, nada que contar." },
    { label: "Mantén", value: "7 s", body: "Una retención exacta en cada ronda. Si prefieres, haz menos rondas; los siete segundos no cambian." },
    { label: "Exhala", value: "8 s", body: "La fase larga. En la 4-7-8 dura el doble que la inhalación." },
    { label: "Después", value: "Lectura", body: "Tu pulso antes y después, guardado en tu historial. Necesitas un Apple Watch." },
  ],
  techniques: {
    lbl: "Las técnicas",
    h2: "Para qué sirve cada patrón.",
    p: "Ocho funcionan con un marcador que mantiene cada fase exacta. El temporizador es una simple cuenta regresiva con campana. Con un Apple Watch, cada sesión empieza y termina con una medición del pulso, y los minutos van a la app Salud. Cinco están disponibles desde el principio. Tres se desbloquean a medida que avanzas, con una prueba gratis cada una. Premium añade el Constructor y el ajuste fino: tus propios tiempos en la coherente y en la exhalación prolongada y, en Hielo y Fuego Power, las respiraciones por ronda, su velocidad, cada retención y el número de rondas.",
  },
  table: { technique: "Técnica", pattern: "Patrón", access: "Acceso", ratio: "Proporción de fases", when: "Cuándo elegirla" },
  technique: {
    box: { name: "Respiración cuadrada", pattern: "4 · 4 · 4 · 4", when: "Fases iguales, con retención en los dos extremos" },
    '478': { name: "4-7-8", pattern: "4 · 7 · 8", when: "La exhalación más larga de los patrones fijos" },
    coherent: { name: "Respiración coherente", pattern: "5,5 inhalar · 5,5 exhalar", when: "Ajustable de 3 a 10 segundos por fase" },
    wim: { name: "Hielo y Fuego Power", pattern: "3 × 30 + 60/90/90 s", when: "Sentado o acostado, nunca en el agua. Con Premium ajustas cada número" },
    timer: { name: "Temporizador", pattern: "Tu duración", when: "Sin marcador, solo una campana" },
    sigh: { name: "Suspiro fisiológico", pattern: "1,8 · 1,0 sorbo · 6,0", when: "Una sola respiración, ahora mismo" },
    nostril: { name: "Respiración alterna", pattern: "4 · 4 · 4, ambos lados", when: "Un rato más largo y sin prisa" },
    extended: { name: "Exhalación prolongada", pattern: "4 inhalar · 8 exhalar", when: "Lo que importa es la exhalación" },
    builder: { name: "Constructor", pattern: "Tu patrón", when: "Ya conoces tus números" },
  },
  access: { Included: "Incluida", '1 free try': "1 prueba gratis", Premium: "Premium" },
  legend: { inhale: "Inhala", hold: "Mantén", exhale: "Exhala", pause: "Pausa", scale: "Las barras muestran la duración relativa de cada fase" },
  articlesLbl: "Para seguir leyendo",
  evidence: {
    lbl: "El número del final",
    h2: "Tu pulso, antes y después.",
    p: "Con el Apple Watch puesto, la sesión empieza con una medición y termina con otra. El seguimiento de frecuencia cardíaca es un interruptor en Ajustes y viene desactivado. Lo que cuenta es la diferencia. Con ella, dos minutos se convierten en algo que puedes comprobar.",
  },
  panel: { readout: "Resumen de la sesión", example: "Ejemplo", heartRate: "Pulso · antes → después", pace: "Ritmo", perMin: "resp/min", duration: "Duración" },
  claims: [
    ["Medido en el Apple Watch.", "La diferencia aparece en la pantalla final y queda en tu historial. Si no hay lectura, la app no muestra nada en lugar de un cero."],
    ["Tu VFC junto a los días que practicas.", "Una tendencia de 30 días, leída de la app Salud. No es un número por sesión, y el motivo está más abajo."],
    ["Guardado en la app Salud.", "Cada sesión se registra como minutos de mindfulness. Tu historial se sincroniza con tu propio iCloud, no a través de nosotros."],
    ["Sin cuenta.", "Nada que crear, ningún inicio de sesión. Sin anuncios y sin SDK publicitarios. Las compras las gestiona Apple."],
  ],
  noteBy: (developer, app) => `${developer}, desarrollador de ${app}`,
  note: [
    "Me negué a poner un número de VFC por sesión en la pantalla final. Dos minutos de respiración no pueden dar uno honesto, y quien se fija en la VFC es justo quien lo notaría. Así que tienes un pulso medido al principio y al final y una tendencia de 30 días, sin nada inventado entre medias.",
    "Por eso mismo la pantalla final de la app no sale en las capturas de abajo. Su imagen principal es una flor de loto, y una sesión en marcha dice más que un estado de ánimo.",
  ],
  screens: {
    lbl: "Las pantallas",
    h2: "Una sesión, los patrones y lo que llevas hecho.",
    shots: [
      { alt: "Una sesión de respiración coherente en Refresher, con el marcador a mitad de la inhalación y el temporizador de fase debajo", caption: "Una sesión en marcha" },
      { alt: "El selector de técnicas de Refresher con la respiración cuadrada, la 4-7-8, la coherente, Hielo y Fuego Power y el resto, cada una con su patrón", caption: "Cada técnica y su patrón" },
      { alt: "Estadísticas de Refresher: racha, horas totales y cómo se reparten las sesiones entre técnicas", caption: "Lo que llevas hecho" },
    ],
  },
  platforms: {
    lbl: "Dónde funciona",
    h2: "Una app, cuatro lugares.",
    items: [
      { label: "iPhone", title: "El instrumento", body: "Todas las técnicas y una voz que cuenta cada fase en tu idioma. O ninguna voz." },
      { label: "Apple Watch", title: "En la muñeca", body: "Una vez instalada, la app hace la sesión y mide el pulso sin el iPhone cerca." },
      { label: "Pantalla de bloqueo", title: "Actividades en directo", body: "La sesión sigue a la vista mientras dura. Los widgets y Siri inician la siguiente." },
      { label: "iPad", title: "A tamaño completo", body: "Universal, con el mismo historial y los mismos números que en el iPhone." },
    ],
  },
  faq: {
    lbl: "Preguntas",
    h2: "Lo que se pregunta antes de instalar.",
    items: [
      { q: "¿Qué es un marcador de ritmo para respirar?", a: "Un marcador fija la duración de cada fase para que sigas un ritmo en lugar de contar. Refresher hace crecer y encoger una figura en la inhalación, la retención, la exhalación y la pausa, con los tiempos exactos que configuras. Tú la miras y no llevas la cuenta de cabeza." },
      { q: "¿Con qué técnica empiezo?", a: "La respiración cuadrada a 4-4-4-4, si quieres fases iguales con retención en los dos extremos. Si buscas la exhalación más larga de los patrones fijos, la 4-7-8. Y para un ritmo constante sin retenciones, la coherente, con 5,5 segundos para inhalar y 5,5 para exhalar." },
      { q: "¿Necesito un Apple Watch?", a: "Para el marcador, no. Para medir el pulso y ver la tendencia de VFC, sí, porque el iPhone no tiene sensor de frecuencia cardíaca. El seguimiento de frecuencia cardíaca es un interruptor aparte en Ajustes y está desactivado hasta que lo enciendes." },
      { q: "¿La respiración de caja es lo mismo que la cuadrada?", a: "Sí. Los dos nombres, igual que el inglés box breathing, se refieren al mismo patrón 4-4-4-4: cuatro segundos para inhalar, cuatro de retención, cuatro para exhalar y cuatro de retención. En Refresher se llama Respiración cuadrada." },
      { q: "¿Cuánto debe durar una sesión?", a: "Lo que quieras. La app está pensada en torno a dos minutos. Los valores por defecto se acercan más a cinco, y el número de rondas lo eliges tú en cada técnica." },
    ],
  },
  close: {
    h2: "Elige el patrón, no el estado de ánimo.",
    p: "Si ya sabes qué técnica quieres, el trabajo de la app es ejecutarla con exactitud y darte un número al final. El producto es eso y nada más.",
    fine: "Prueba gratis de 7 días · Sin anuncios · Sin cuenta",
  },
  howTo: {
    name: "Cómo hacer una sesión de respiración 4-7-8 con un marcador de ritmo",
    description: "Sigue un ciclo 4-7-8 marcado: inhala cuatro segundos, retén siete, exhala ocho y luego mira tu pulso.",
    tools: ["Refresher para iPhone", "Apple Watch, para medir la frecuencia cardíaca"],
    steps: [
      { name: "Inhala", text: "Toma aire durante cuatro segundos mientras la figura crece. No hay nada que leer ni que contar." },
      { name: "Retén", text: "Retén el aire siete segundos. La app lo mantiene exacto en cada ronda. Tú eliges cuántas rondas; la retención sigue en siete." },
      { name: "Exhala", text: "Suelta el aire durante ocho segundos. En la 4-7-8, la exhalación dura el doble que la inhalación." },
      { name: "Mira el número", text: "Comprueba tu pulso antes y después de la sesión. Lo mide el Apple Watch y queda en tu historial." },
    ],
  },
};

export default t;
