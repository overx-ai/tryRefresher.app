import type { HomeStrings } from '../home';

const t: HomeStrings = {
  title: 'Aplicativo de respiração: quadrada, 4-7-8 e 5,5 por minuto',
  description: 'Aplicativo de respiração para iPhone, iPad e Apple Watch: quadrada em 4-4-4-4, 4-7-8, coerência cardíaca a 5,5 respirações por minuto e Gelo e Fogo Power.',
  meta: [['Plataforma', 'iPhone · Watch · iPad'], ['Requer', 'iOS 18'], ['Saúde', 'HealthKit'], ['Teste', '7 dias']],
  h1: 'Um aplicativo de respiração preciso até o segundo.',
  lede: 'Quadrada em 4-4-4-4. 4-7-8. Coerente a 5,5 respirações por minuto. Gelo e Fogo Power. Dois minutos, e um número no final.',
  answer: 'O Refresher é um aplicativo de respiração para iPhone, iPad e Apple Watch que marca o ritmo de cada fase. Ele roda a respiração quadrada em 4-4-4-4, a 4-7-8, a coerente com 5,5 segundos inspirando e 5,5 expirando, o Gelo e Fogo Power e mais cinco. Com um Apple Watch, mede a frequência cardíaca no início e no fim de cada sessão, e registra seus minutos de atenção plena no Apple Health.',
  trial: '7 dias de teste grátis',
  spine: [['Quatro', 'inspirando'], ['Sete', 'segurando'], ['Oito', 'expirando']],
  spineAria: 'Um ciclo de respiração: inspirar, segurar, expirar e depois a leitura',
  phases: [
    { label: 'Inspirar', value: '4 s', body: 'O visual se expande. Nada para ler, nada para contar.' },
    { label: 'Segurar', value: '7 s', body: 'Tempo exato, em todas as rodadas. Prefere menos rodadas? Tudo bem; os sete segundos continuam.' },
    { label: 'Expirar', value: '8 s', body: 'A fase longa. Na 4-7-8, dura o dobro da inspiração.' },
    { label: 'Depois', value: 'Leitura', body: 'Frequência cardíaca antes e depois, guardada no seu histórico. Precisa de um Apple Watch.' },
  ],
  techniques: {
    lbl: 'As técnicas',
    h2: 'Para que serve cada padrão.',
    p: 'Oito delas rodam num marcador de ritmo que mantém cada fase exata. O Temporizador é uma contagem regressiva simples com um sino. Com um Apple Watch, cada sessão começa e termina com uma leitura da frequência cardíaca, e os minutos vão para o Apple Health. Cinco estão disponíveis desde o início. Três são liberadas com o uso, com um teste grátis cada. O Premium acrescenta o Construtor e os ajustes finos: seus próprios tempos na coerente e na expiração prolongada e, no Gelo e Fogo Power, as respirações por rodada, a velocidade delas, cada retenção e o número de rodadas.',
  },
  table: { technique: 'Técnica', pattern: 'Padrão', access: 'Acesso', ratio: 'Proporção das fases', when: 'Quando usar' },
  technique: {
    box: { name: 'Respiração quadrada', pattern: '4 · 4 · 4 · 4', when: 'Fases iguais, com retenção nas duas pontas' },
    '478': { name: 'Respiração 4-7-8', pattern: '4 · 7 · 8', when: 'A expiração mais longa entre os padrões fixos' },
    coherent: { name: 'Respiração coerente', pattern: '5,5 inspira · 5,5 expira', when: 'Ajustável de 3 a 10 segundos por fase' },
    wim: { name: 'Gelo e Fogo Power', pattern: '3 × 30 + 60/90/90 s', when: 'Sentado ou deitado, nunca na água. Com o Premium, todos os números são ajustáveis' },
    timer: { name: 'Temporizador', pattern: 'Sua duração', when: 'Sem marcador de ritmo, só um sino' },
    sigh: { name: 'Suspiro fisiológico', pattern: '1,8 · 1,0 puxada extra · 6,0', when: 'Uma respiração, agora mesmo' },
    nostril: { name: 'Respiração alternada', pattern: '4 · 4 · 4, dos dois lados', when: 'Uma sessão mais longa e deliberada' },
    extended: { name: 'Expiração prolongada', pattern: '4 inspira · 8 expira', when: 'O que importa é a expiração' },
    builder: { name: 'Construtor', pattern: 'Seu padrão', when: 'Você já sabe os números' },
  },
  access: { Included: 'Incluída', '1 free try': '1 teste grátis', Premium: 'Premium' },
  legend: { inhale: 'Inspirar', hold: 'Segurar', exhale: 'Expirar', pause: 'Pausa', scale: 'As barras mostram a duração relativa das fases' },
  articlesLbl: 'Leia mais',
  evidence: {
    lbl: 'O número no final',
    h2: 'Sua frequência cardíaca, antes e depois.',
    p: 'Com um Apple Watch no pulso, a sessão abre com uma leitura e fecha com outra. O Monitoramento Cardíaco é um botão nas Configurações e vem desligado. O que interessa é a diferença. É ela que transforma dois minutos em algo que você pode conferir.',
  },
  panel: { readout: 'Resultado da sessão', example: 'Exemplo', heartRate: 'Frequência cardíaca · antes → depois', pace: 'Ritmo', perMin: 'resp/min', duration: 'Duração' },
  claims: [
    ['Medida no Apple Watch.', 'A diferença aparece na tela de conclusão e fica no seu histórico. Quando não há leitura, o app não mostra nada em vez de um zero.'],
    ['Sua VFC ao lado dos dias em que você pratica.', 'Uma tendência de 30 dias, lida do Apple Health. Não é um número por sessão, e o motivo está logo abaixo.'],
    ['Registrado no Apple Health.', 'Cada sessão entra como minutos de atenção plena. Seu histórico sincroniza pelo seu próprio iCloud, não por nós.'],
    ['Sem conta.', 'Nada para criar, nenhum login. Sem anúncios e sem SDKs de anúncios. As compras ficam com a Apple.'],
  ],
  noteBy: (developer, app) => `${developer}, desenvolvedor do ${app}`,
  note: [
    'Eu me recusei a colocar um número de VFC por sessão na tela de conclusão. Dois minutos de respiração não produzem esse número com honestidade, e quem quer ver VFC é justamente quem perceberia. Então você recebe a frequência cardíaca medida nas duas pontas e uma tendência de 30 dias, sem nada inventado no meio.',
    'É pelo mesmo motivo que a tela de conclusão do app não está nas imagens abaixo. O destaque dela é uma flor de lótus, e uma sessão em andamento diz mais do que um estado de espírito.',
  ],
  screens: {
    lbl: 'As telas',
    h2: 'Uma sessão, os padrões e o que você já fez.',
    shots: [
      { alt: 'Uma sessão de respiração coerente em andamento no Refresher, com o visual no meio da inspiração e o cronômetro da fase logo abaixo', caption: 'Uma sessão em andamento' },
      { alt: 'A lista de técnicas do Refresher com respiração quadrada, 4-7-8, coerente, Gelo e Fogo Power e as demais, cada uma com seu padrão', caption: 'Cada técnica e seu padrão' },
      { alt: 'Estatísticas do Refresher: sequência, total de horas e como as sessões se dividem entre as técnicas', caption: 'O que você fez até agora' },
    ],
  },
  platforms: {
    lbl: 'Onde funciona',
    h2: 'Um app, quatro lugares.',
    items: [
      { label: 'iPhone', title: 'O instrumento', body: 'Todas as técnicas e uma voz que conta cada fase no seu idioma. Ou nenhuma voz.' },
      { label: 'Apple Watch', title: 'No pulso', body: 'Depois de instalado, roda uma sessão e faz a leitura da frequência cardíaca sem o iPhone por perto.' },
      { label: 'Tela Bloqueada', title: 'Atividades ao Vivo', body: 'A sessão continua visível enquanto roda. Widgets e a Siri iniciam a próxima.' },
      { label: 'iPad', title: 'Em tela grande', body: 'Universal, com o mesmo histórico e os mesmos números do iPhone.' },
    ],
  },
  faq: {
    lbl: 'Perguntas',
    h2: 'O que as pessoas perguntam antes de instalar.',
    items: [
      { q: 'O que é um marcador de ritmo respiratório?', a: 'Ele define o tempo de cada fase para você seguir um ritmo em vez de contar. O Refresher expande e contrai um visual ao longo da inspiração, retenção, expiração e pausa, nos tempos exatos que você definir. Você acompanha com os olhos em vez de contar de cabeça.' },
      { q: 'Por qual técnica começar?', a: 'Respiração quadrada em 4-4-4-4 se você quer fases iguais com retenção nas duas pontas. 4-7-8 se quer a expiração mais longa entre os padrões fixos. Coerente, com 5,5 segundos inspirando e 5,5 expirando, se quer um ritmo constante, sem retenções.' },
      { q: 'Preciso de um Apple Watch?', a: 'Para o marcador de ritmo, não. Para a leitura da frequência cardíaca e a tendência de VFC, sim, porque o iPhone não tem sensor de frequência cardíaca. O Monitoramento Cardíaco é um botão separado nas Configurações e fica desligado até você ativar.' },
      { q: 'Respiração quadrada e respiração em caixa são a mesma coisa?', a: 'Sim. Os dois nomes indicam o mesmo padrão 4-4-4-4: quatro segundos inspirando, quatro segurando, quatro expirando, quatro segurando. No Refresher, ela aparece como Respiração Quadrada.' },
      { q: 'Quanto tempo deve durar uma sessão?', a: 'O quanto você quiser. O app foi pensado em torno de dois minutos. As configurações iniciais ficam mais perto de cinco minutos, e você define o número de rodadas em todas as técnicas.' },
    ],
  },
  close: {
    h2: 'Escolha o padrão, não o humor.',
    p: 'Se você já sabe qual técnica quer, o trabalho do app é rodá-la com exatidão e entregar um número no final. O produto é só isso.',
    fine: '7 dias de teste grátis · Sem anúncios · Sem conta',
  },
  howTo: {
    name: 'Como fazer uma sessão de respiração 4-7-8 com marcador de ritmo',
    description: 'Siga um ciclo 4-7-8 no ritmo marcado: inspire por quatro segundos, segure por sete, expire por oito e depois confira sua frequência cardíaca.',
    tools: ['Refresher para iPhone', 'Apple Watch, para a leitura da frequência cardíaca'],
    steps: [
      { name: 'Inspirar', text: 'Inspire por quatro segundos enquanto o visual se expande. Nada para ler, nada para contar.' },
      { name: 'Segurar', text: 'Segure por sete segundos. O app mantém o tempo exato em todas as rodadas. Você escolhe quantas rodadas; a retenção continua em sete.' },
      { name: 'Expirar', text: 'Expire por oito segundos. Na 4-7-8, a expiração dura o dobro da inspiração.' },
      { name: 'Ler o número', text: 'Confira sua frequência cardíaca antes e depois da sessão. Ela é medida no Apple Watch e fica no seu histórico.' },
    ],
  },
};

export default t;
