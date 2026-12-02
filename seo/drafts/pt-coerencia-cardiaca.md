---
slug: pt/coerencia-cardiaca
final_url: https://tryrefresher.app/pt/coerencia-cardiaca
judge: "82 PASS (2026-12-02, fresh subagent; fixes applied)"
keyword: coerência cardíaca como fazer
locale: pt (pt-BR)
intent: informational how-to (not the app query; the /pt home targets "aplicativo de respiração")
serp_format: "Pesquisado em 2026-12-02. Autocomplete do Google BR (hl=pt-BR, gl=br): 'respiração coerente' e 'respiração ressonante' não devolvem nenhuma cauda longa; 'coerência cardíaca' devolve 'como fazer', 'exercícios', 'o que é', 'heartmath', 'joe dispenza', 'livro', 'pdf', 'meditação', 'aparelho coerencia cardiaca', 'app coerencia cardiaca', 'respiração coerência cardíaca'; também 'respiração 365' e 'respiração 5 5'. SERP (WebSearch, índice dos EUA, consultas em português): Tua Saúde (notícia de 13/05/2026) no topo, blog da Withings em português europeu, dissertação da UNESP, páginas em espanhol e francês, fichas da App Store (Coherence, Inner Balance), Catraca Livre, CB Radar do Correio Braziliense. Para 'respiração coerente' (google.com.br, captura do orquestrador): verywellmind e PMC traduzidos automaticamente, breathball.com, Spotify. Conteúdo brasileiro de passo a passo é raso; nenhuma página explica 5 contra 5,5 nem une a técnica a um marcador de ritmo. Formato: página de técnica de ~900-1.200 palavras, HowTo + FAQ."
angle: "Responder 'como fazer' em uma frase (5 s inspirando, 5 s expirando, sem retenção), ligar os dois nomes (coerência cardíaca = respiração coerente, o nome no app), explicar de onde vêm o 5 e o 5,5 (Lehrer e Gevirtz), traduzir o 365 em rodadas e só então apresentar o marcador de ritmo; honesto sobre o que o app mostra (frequência cardíaca antes/depois com Apple Watch, VFC apenas como tendência de 30 dias)."
author: Yauheni Malashchytski (developer of Refresher)
datePublished: 2026-12-02
sources:
  - url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/
    opened: "2026-12-02 via curl with a browser user agent (WebFetch returned only a browser-verification page); page title 'Heart rate variability biofeedback: how and why does it work? - PMC'"
    supports: "Lehrer & Gevirtz 2014: 'This frequency varied from individual to individual, but was ∼0.1 Hz. (In later research we refined the average frequency for highest heart rate oscillations to be at about 0.09 Hz, or 5.5 breaths per minute, with breath duration of about 11 s; Vaschillo et al., 2002.)'; 'The maximum heart rate oscillations at respiratory frequency occurred at approximately 0.1 Hz (six breaths per minute), the one frequency at which heart rate oscillates with breathing at a 0° phase relationship, i.e., exactly in phase.'"
  - url: https://www.tuasaude.com/news/2026/05/13/o-que-e-a-coerencia-cardiaca-e-como-funciona/
    opened: "2026-12-02; Tua Saúde, 'O que é a coerência cardíaca e como funciona?', por Gessika Julia Carvalho, 13/05/2026 (fonte nativa em português do Brasil)"
    supports: "'A técnica consiste em respirar de forma rítmica, geralmente com cinco segundos de inspiração e cinco segundos de expiração, totalizando seis respirações por minuto.'; 'A técnica pode ser feita em qualquer lugar e não exige equipamentos.'; 'O padrão mais estudado é o 365: três sessões diárias, com seis respirações por minuto durante cinco minutos. Inspirar profundamente pelo nariz por cinco segundos, expirar lentamente pela boca pelo mesmo tempo...'"
    not_used: "The page's efficacy claims (cortisol, vagus nerve, benefits) are deliberately not repeated."
  - url: https://www.correiobraziliense.com.br/cbradar/essa-pratica-simples-pode-acalmar-ate-as-emocoes-mais-intensas/
    opened: "2026-12-02; Correio Braziliense, CB Radar, Paulo Custodio, 13/06/2025 (fonte nativa em português do Brasil)"
    supports: "'Respiração Coerente: Perfeita para equilibrar o sistema nervoso. Inspire pelo nariz contando até 5. Expire pelo nariz contando até 5. Mantenha esse ritmo por alguns minutos.' Used only for the name 'respiração coerente' with the 5/5 count and for exhaling through the nose; its efficacy phrase is not repeated."
product_facts_used:
  note: "Quoted from seo/product.md so the judge can check without the file."
  items:
    - "'iOS: yes, 18.0+. iPhone and iPad, universal'; 'watchOS: yes, 10.0+, a companion Watch app (... requires the iPhone app to install; runs a session without the phone in range). Never call it \"standalone\".'"
    - "'| Coherent | 5.5 in · 5.5 out | 27 | inhale/exhale, 3–10 s |'. In-app Portuguese name, from src/i18n/home/pt.ts: 'Respiração coerente'."
    - "'Box, 4-7-8 and coherent are **free from the start and never level-gated**.'"
    - "'Rounds: 1 to 200 on all three. Defaults: box 18 (4:48), 4-7-8 16 (5:04), coherent 27 (4:57). Round count is free for everyone.' (The infinite toggle is not mentioned on the page.)"
    - "'Coherent pace: 3 to 10 s per phase, 0.5 s steps, one slider drives both. Free for the first 5 qualifying sessions, then Premium. Free users run at 5.5'; 'Free tier, by qualifying session (≥60 s)'; 'Customization window = qualifyingSessions < 5 ... Sessions 1 to 5 are inside it; the 6th is not.'"
    - "Arithmetic from those values: 27 x 11 s = 4:57; 11 x 11 s = 2:01; 30 x 10 s = 5:00 (pace at 5.0 s, inside the slider's 3 to 10 s range, so it needs the first-five-sessions window or Premium; the page says so in the aside and in the 365 FAQ)."
    - "'**Heart rate before and after a session**, with the delta rendered on the completion screen ... Produced from Apple Watch samples; an iPhone alone cannot measure it, and heartRateTrackingEnabled **defaults off**. Absent data renders as silence, never as a zero.'; 'The HR delta needs ≥3 samples at both ends or the row is omitted.'"
    - "'**HRV as a 30-day TREND, not a delta** ... Needs an Apple Watch, heartRateTrackingEnabled (**defaults off**), and ≥2 days of data.'; sanctioned sentence 'see your HRV alongside the days you practise'; 'The completion card shows the **latest HRV reading from Apple Health with its date**, never a session delta.'"
    - "'The 30-day HRV chart is **inside the advanced-statistics gate**: free through the 10th qualifying session, then Premium ... Never write \"the HRV chart is free\".'"
    - "'**Voice guidance that counts each phase**, in the user's language, and switchable off entirely'"
    - "Visual that expands on the inhale and contracts on the exhale: wording from src/i18n/home/pt.ts ('o visual se expande'), as on the live de/es technique pages."
    - "'Paid: \"Refresher Premium\" ... **7-day free trial, live and verified**'. No price, rating, inventory count, zero-ceremony claim or causal HRV wording anywhere on the page."
experience_quoted:
  - "Coherent. The default is 5.5 s in, 5.5 s out because Lehrer and Gevirtz put the average resonance frequency at about 5.5 breaths a minute, and the slider runs 3 to 10 s in half-second steps because resonance varies by person. The pace is the one phase setting I made adjustable, and it goes Premium after five sessions; the round count never does."
  - "HRV. Apple Watch writes a handful of SDNN samples a day, not a stream, so a before/after HRV number for one session can't be produced honestly. I refused to fake one. The app charts 30 days of HRV straight from HealthKit"
faq_origin: "'O que é coerência cardíaca?' (autocomplete 'coerencia cardiaca o que é'); 'São 5 ou 5,5 segundos por fase?' (autocomplete 'respiração 5 5', Tua Saúde 5 s contra o padrão de 5,5 s do app); 'O que é o método 365?' (autocomplete 'respiração 365', Tua Saúde); 'Preciso de um aparelho...?' (autocomplete 'aparelho coerencia cardiaca'); 'A respiração coerente é grátis no Refresher?' (autocomplete 'app coerencia cardiaca'). People Also Ask was not captured."
schema: "TechniqueLayout emits Article (article prop), MobileApplication, FAQPage (from faqs), HowTo (from howTo), BreadcrumbList; H1 = query prop; byline from the layout; self-canonical, no hreflang."
siblings_note: "siblings={[]}: no other Portuguese article exists yet."
integration_note: "Not done by the writer: 'pt' is missing from ArticleLocale in src/site-pages.ts and from TECHNIQUE_STRINGS in src/layouts/technique-strings.ts, and the slug is not registered in src/site-pages.ts. The page will not build until those are added."
---

## Page source (src/pages/pt/coerencia-cardiaca.astro)
---
import TechniqueLayout from '../../layouts/TechniqueLayout.astro';
---

<TechniqueLayout
  slug="coerencia-cardiaca"
  locale="pt"
  technique="coherent"
  crumb="Coerência cardíaca"
  query="Coerência cardíaca: como fazer"
  title="Coerência cardíaca: como fazer a respiração coerente"
  description="Como fazer coerência cardíaca: 5 segundos inspirando, 5 expirando, sem pausa. De onde vem o 5,5 dos aplicativos e como manter o ritmo sem contar de cabeça."
  lede="Cinco segundos inspirando, cinco expirando, sem segurar o ar. É assim que a coerência cardíaca costuma ser descrita em português, e o exercício inteiro cabe nessa frase. Difícil mesmo é manter o ritmo por cinco minutos sem acelerar."
  answer="Para fazer coerência cardíaca, inspire por 5 segundos e expire por 5, sem segurar o ar, durante uns cinco minutos. Dá seis respirações por minuto. Respiração coerente é outro nome para o mesmo exercício. O Refresher marca esse ritmo no iPhone, no iPad e no Apple Watch, com 5,5 segundos por fase como padrão, de graça desde a primeira sessão."
  sections={[
    {
      h2: 'O que é e como se faz',
      paras: [
        "Coerência cardíaca é um exercício de respiração lenta com duas fases do mesmo tamanho, inspirar e expirar, e nenhuma retenção entre elas. O Tua Saúde descreve a técnica com cinco segundos de inspiração e cinco de expiração, seis respirações por minuto, e apresenta o padrão 365: três sessões diárias de cinco minutos nesse ritmo. Segundo a mesma matéria, não exige equipamento.",
        "Numa lista de técnicas do Correio Braziliense, a mesma conta aparece com outro nome, respiração coerente: inspirar contando até 5, expirar contando até 5. É assim que a técnica se chama no Refresher.",
        "As duas matérias só discordam num detalhe. Uma manda soltar o ar pela boca, a outra pelo nariz. Como o ritmo é igual, fique com o jeito mais confortável.",
      ],
    },
    {
      h2: 'De onde vêm o 5 e o 5,5',
      paras: [
        "Os dois números saem das pesquisas sobre a chamada frequência de ressonância, o ritmo lento em que os batimentos sobem e descem em fase com a respiração. Na revisão de 2014, Lehrer e Gevirtz contam que ela foi estimada primeiro em cerca de 0,1 Hz, ou seja, seis respirações por minuto. Com 5 segundos por fase você chega exatamente aí.",
        "Depois, segundo os autores, a média foi refinada para cerca de 0,09 Hz, o que dá 5,5 respirações por minuto, com uns 11 segundos por respiração. Dividindo em duas fases iguais, ficam 5,5 segundos para cada uma.",
        "Seis e 5,5 descrevem a mesma faixa. E 5,5 é uma média: a revisão diz que a frequência de ressonância varia de pessoa para pessoa, então nenhum dos dois números vale como regra para todo mundo.",
      ],
    },
    {
      h2: 'O 365 em rodadas',
      paras: [
        "Cinco minutos a seis respirações por minuto são 30 respirações de 10 segundos. No Refresher, isso é o ritmo em 5,0 segundos com 30 rodadas, que dão 5:00 cravados.",
        "No ritmo padrão, de 5,5 segundos, a sessão vem com 27 rodadas e dura 4:57. O número de rodadas é seu, de 1 a 200. Para uma sessão de dois minutos, onze rodadas a 5,5 segundos dão 2:01.",
        "Como não há retenção, dá para fazer em quase qualquer lugar, sentado à mesa de trabalho ou deitado antes de dormir. Se algo incomodar, respire menos fundo ou pare.",
      ],
      aside: [
        "Deixei o padrão do Refresher em 5,5 segundos inspirando e 5,5 expirando porque Lehrer e Gevirtz colocam a frequência de ressonância média em torno de 5,5 respirações por minuto. Como ela muda de uma pessoa para outra, o controle vai de 3 a 10 segundos, de meio em meio segundo. Um controle só move as duas fases, para que continuem iguais.",
        "Na respiração coerente, o ritmo é o único ajuste de fase que deixei configurável. Nas suas cinco primeiras sessões de pelo menos um minuto ele funciona sem o Premium. Depois passa a fazer parte do Premium, e sem ele a sessão roda a 5,5 segundos por fase. O número de rodadas nunca é cobrado.",
      ],
    },
    {
      h2: 'Por que não contar de cabeça',
      paras: [
        "É fácil acelerar sem perceber quando a atenção escapa. E na coerência cardíaca o ritmo é a técnica inteira, então faz sentido passar a contagem para um aplicativo.",
        "No Refresher você acompanha um visual que se expande na inspiração e se contrai na expiração. Uma voz conta cada fase no seu idioma. Se preferir silêncio, desligue a voz e siga só o visual.",
      ],
    },
    {
      h2: 'Com Apple Watch: frequência cardíaca antes e depois',
      paras: [
        "O Refresher tem um aplicativo para Apple Watch que, depois de instalado, roda a sessão sem o iPhone por perto. Com o Monitoramento Cardíaco ativado, ele mostra sua frequência cardíaca no início e no fim da sessão, com a diferença na tela de conclusão. Se faltar leitura em uma das pontas, a linha não aparece, e o app não põe um zero no lugar. O iPhone sozinho não tem sensor para isso, e o monitoramento vem desligado nas Configurações.",
        "Uma variabilidade da frequência cardíaca (VFC) de antes e outra de depois da mesma sessão eu não mostro. O Apple Watch grava só algumas amostras de VFC por dia, e com tão pouco não dá para calcular esse número com honestidade. O que aparece é a sua VFC dos últimos 30 dias, lida do Apple Health, ao lado dos dias em que você pratica. A tela de conclusão traz ainda a leitura mais recente do Apple Health, com a data.",
        "O gráfico de 30 dias fica nas estatísticas avançadas, liberadas até a sua décima sessão de pelo menos um minuto e depois incluídas no Premium.",
      ],
    },
  ]}
  howTo={{
    name: 'Coerência cardíaca com um marcador de ritmo',
    description: 'Cada rodada tem duas fases de 5,5 segundos. O Refresher marca o ritmo e conta as rodadas.',
    totalTime: 'PT4M57S',
    steps: [
      { name: 'Sente-se', text: 'Coluna reta, ombros soltos. Abra o Refresher e escolha Respiração coerente.' },
      { name: 'Inspire', seconds: 5.5, text: 'Puxe o ar pelo nariz enquanto o visual se expande. Com calma, sem encher o pulmão até o limite.' },
      { name: 'Expire', seconds: 5.5, text: 'Solte o ar por igual enquanto o visual se contrai. Sem pausa no fim.' },
      { name: 'Repita', text: 'O app conta as rodadas até chegar ao número que você escolheu. No padrão são 27, ou 4:57.' },
    ],
  }}
  faqs={[
    {
      q: 'O que é coerência cardíaca?',
      a: 'É um exercício de respiração lenta com duas fases iguais e nenhuma retenção: em geral 5 segundos inspirando e 5 expirando, o que dá seis respirações por minuto. O mesmo ritmo também é chamado de respiração coerente, e no Refresher o padrão é 5,5 segundos por fase.',
    },
    {
      q: 'São 5 ou 5,5 segundos por fase?',
      a: 'Os dois aparecem. Cinco segundos dão seis respirações por minuto, a primeira estimativa da frequência de ressonância. Depois a média foi refinada para cerca de 5,5 por minuto, ou 5,5 segundos por fase. Ela varia de pessoa para pessoa, e por isso o ritmo no Refresher se ajusta de meio em meio segundo.',
    },
    {
      q: 'O que é o método 365?',
      a: 'É um jeito de organizar a coerência cardíaca: três sessões por dia, seis respirações por minuto, cinco minutos cada. No Refresher, uma sessão assim são 30 rodadas com o ritmo em 5,0 segundos, ajuste que passa a ser do Premium depois das cinco primeiras sessões de pelo menos um minuto. No padrão, de 5,5 segundos, são 27 rodadas e 4:57.',
    },
    {
      q: 'Preciso de um aparelho para fazer coerência cardíaca?',
      a: 'Não. Dá para fazer só com a própria contagem, sem equipamento nenhum. Um marcador de ritmo só poupa você de contar. O Apple Watch entra se você quiser ver a frequência cardíaca antes e depois da sessão, porque o iPhone não tem sensor para isso.',
    },
    {
      q: 'A respiração coerente é grátis no Refresher?',
      a: 'Sim, desde a primeira sessão, e o número de rodadas também. O ajuste de ritmo funciona sem o Premium nas suas cinco primeiras sessões de pelo menos um minuto. Depois ele passa a ser do Premium, que tem 7 dias de teste grátis.',
    },
  ]}
  siblings={[]}
  sources={[
    { url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4104929/', supports: 'Lehrer e Gevirtz 2014: frequência de ressonância em torno de 0,1 Hz (seis respirações por minuto), depois refinada para uma média de cerca de 5,5 por minuto, com uns 11 segundos por respiração; varia de pessoa para pessoa' },
    { url: 'https://www.tuasaude.com/news/2026/05/13/o-que-e-a-coerencia-cardiaca-e-como-funciona/', supports: 'Tua Saúde (13/05/2026): cinco segundos de inspiração e cinco de expiração, seis respirações por minuto; padrão 365, com três sessões diárias de cinco minutos; não exige equipamentos' },
    { url: 'https://www.correiobraziliense.com.br/cbradar/essa-pratica-simples-pode-acalmar-ate-as-emocoes-mais-intensas/', supports: 'Correio Braziliense (13/06/2025): respiração coerente, inspirar contando até 5 e expirar contando até 5' },
  ]}
  closeH2="27 rodadas em 4:57, sem contar."
  closeP="Abra o Refresher, escolha Respiração coerente e acompanhe o visual. Para uma sessão mais longa, o contador vai até 200 rodadas."
  article={{ datePublished: '2026-12-02', dateModified: '2026-12-02' }}
/>
