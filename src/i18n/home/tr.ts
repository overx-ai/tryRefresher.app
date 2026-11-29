import type { HomeStrings } from '../home';

const t: HomeStrings = {
  title: 'Nefes egzersizi uygulaması: kutu, 4-7-8, dakikada 5,5 nefes',
  description: 'iPhone, iPad ve Apple Watch için nefes egzersizi uygulaması: kutu nefesi 4-4-4-4, 4-7-8, dakikada 5,5 nefesle uyumlu nefes ve Buz ve Ateş Gücü.',
  meta: [['Platform', 'iPhone · Watch · iPad'], ['Gereksinim', 'iOS 18'], ['Sağlık', 'HealthKit'], ['Deneme', '7 gün']],
  h1: 'Saniyesi saniyesine tempo tutan bir nefes uygulaması.',
  lede: '4-4-4-4 kutu nefesi. 4-7-8. Dakikada 5,5 nefesle uyumlu nefes. Buz ve Ateş Gücü. İki dakika ve sonunda bir sayı.',
  answer: 'Refresher, iPhone, iPad ve Apple Watch için nefes temposu tutan bir uygulama. 4-4-4-4 kutu nefesi, 4-7-8, 5,5 saniye alıp 5,5 saniye verdiğin uyumlu nefes, Buz ve Ateş Gücü ve beş teknik daha içerir. Apple Watch ile her seansın başında ve sonunda kalp atış hızını ölçer, farkındalık dakikalarını da Apple Sağlık’a yazar.',
  trial: '7 gün ücretsiz deneme',
  spine: [['Dört saniye', 'al'], ['Yedi saniye', 'tut'], ['Sekiz saniye', 'ver']],
  spineAria: 'Bir nefes döngüsü: nefes al, tut, ver, ardından ölçüm',
  phases: [
    { label: 'Nefes al', value: '4 sn', body: 'Ekrandaki şekil genişler. Okunacak ya da sayılacak bir şey yok.' },
    { label: 'Tut', value: '7 sn', body: 'Her turda tam süresince. İstersen daha az tur yap; yedi saniye aynı kalır.' },
    { label: 'Nefes ver', value: '8 sn', body: 'Uzun faz. 4-7-8’de nefes almanın iki katı sürer.' },
    { label: 'Sonra', value: 'Ölçüm', body: 'Öncesi ve sonrası kalp atış hızı, geçmişinde saklanır. Apple Watch gerekir.' },
  ],
  techniques: {
    lbl: 'Teknikler',
    h2: 'Hangi kalıp ne için.',
    p: 'Sekizi, her fazı tam süresinde tutan bir tempoyla çalışır. Zamanlayıcı, zil sesiyle biten sade bir geri sayımdır. Apple Watch ile her seans bir kalp atış hızı ölçümüyle başlar ve biter, dakikalar da Apple Sağlık’a gider. Beşi baştan açıktır. Üçü ilerledikçe açılır ve her birinin bir ücretsiz deneme hakkı vardır. Premium, Özel nefes’i ve ince ayarları ekler: uyumlu nefeste ve uzatılmış nefes vermede kendi sürelerin, Buz ve Ateş Gücü’nde ise turdaki nefes sayısı, nefeslerin hızı, her tutuş ve tur sayısı.',
  },
  table: { technique: 'Teknik', pattern: 'Kalıp', access: 'Erişim', ratio: 'Faz oranı', when: 'Ne zaman seçilir' },
  technique: {
    box: { name: 'Kutu nefesi', pattern: '4 · 4 · 4 · 4', when: 'Eşit fazlar, iki uçta da tutuş' },
    '478': { name: '4-7-8 nefesi', pattern: '4 · 7 · 8', when: 'Sabit kalıplar içindeki en uzun nefes verme' },
    coherent: { name: 'Uyumlu nefes', pattern: '5,5 al · 5,5 ver', when: 'Faz başına 3 ile 10 saniye arasında ayarlanır' },
    wim: { name: 'Buz ve Ateş Gücü', pattern: '3 × 30 + 60/90/90 sn', when: 'Oturarak ya da uzanarak, asla suda değil. Premium ile her sayı ayarlanabilir' },
    timer: { name: 'Zamanlayıcı', pattern: 'Senin süren', when: 'Tempo yok, sadece bir zil' },
    sigh: { name: 'Fizyolojik iç çekiş', pattern: '1,8 · 1,0 yudum · 6,0', when: 'Tek bir nefes, hemen şimdi' },
    nostril: { name: 'Dönüşümlü burun nefesi', pattern: '4 · 4 · 4, iki taraf', when: 'Daha uzun, bilinçli bir oturuş' },
    extended: { name: 'Uzatılmış nefes verme', pattern: '4 al · 8 ver', when: 'Asıl mesele nefes verme' },
    builder: { name: 'Özel nefes', pattern: 'Senin kalıbın', when: 'Sayıları zaten biliyorsun' },
  },
  access: { Included: 'Dahil', '1 free try': '1 ücretsiz deneme', Premium: 'Premium' },
  legend: { inhale: 'Nefes al', hold: 'Tut', exhale: 'Nefes ver', pause: 'Bekle', scale: 'Çubuklar fazların göreli uzunluğunu gösterir' },
  articlesLbl: 'Devamını oku',
  evidence: {
    lbl: 'Sonundaki sayı',
    h2: 'Kalp atış hızın, öncesi ve sonrası.',
    p: 'Apple Watch takılıyken seans bir ölçümle açılır, bir ölçümle kapanır. Kalp atış hızı takibi Ayarlar’daki bir anahtardır ve kapalı başlar. Asıl önemli olan fark. İki dakikayı kontrol edebileceğin bir şeye dönüştüren de o.',
  },
  panel: { readout: 'Seans özeti', example: 'Örnek', heartRate: 'Kalp atış hızı · önce → sonra', pace: 'Tempo', perMin: 'nefes/dk', duration: 'Süre' },
  claims: [
    ['Apple Watch’ta ölçülür.', 'Fark, tamamlama ekranında görünür ve geçmişinde kalır. Ölçüm yoksa uygulama sıfır yerine hiçbir şey göstermez.'],
    ['HRV değerin, seans yaptığın günlerle yan yana.', '30 günlük bir eğilim, Apple Sağlık’tan okunur. Seans başına bir sayı değildir, nedenini aşağıda bulabilirsin.'],
    ['Apple Sağlık’a yazılır.', 'Her seans farkındalık dakikası olarak kaydedilir. Geçmişin bizim üzerimizden değil, kendi iCloud’un üzerinden eşzamanlanır.'],
    ['Hesap gerekmez.', 'Oluşturulacak bir hesap, girilecek bir oturum yok. Reklam yok, reklam SDK’sı yok. Satın almaları Apple yönetir.'],
  ],
  noteBy: (developer, app) => `${app} geliştiricisi ${developer}`,
  note: [
    'Tamamlama ekranına seans başına bir HRV sayısı koymayı reddettim. İki dakikalık nefes egzersizi dürüstçe böyle bir sayı üretemez ve HRV’yi önemseyen kişi tam da bunu fark edecek kişidir. Bu yüzden iki uçta ölçülmüş bir kalp atış hızı ve 30 günlük bir eğilim görürsün, arada uydurulmuş hiçbir şey olmadan.',
    'Uygulamanın tamamlama ekranının aşağıdaki görüntülerde olmamasının nedeni de bu. O ekranın merkezinde bir lotus var ve süren bir seans, bir ruh halinden daha çok şey anlatır.',
  ],
  screens: {
    lbl: 'Ekranlar',
    h2: 'Bir seans, kalıplar ve şimdiye kadar yaptıkların.',
    shots: [
      { alt: 'Refresher’da süren bir uyumlu nefes seansı; şekil nefes almanın ortasında, altında faz zamanlayıcısı', caption: 'Süren bir seans' },
      { alt: 'Refresher teknik seçimi: kutu nefesi, 4-7-8, uyumlu nefes, Buz ve Ateş Gücü ve diğerleri, her biri kalıbıyla', caption: 'Her teknik ve kalıbı' },
      { alt: 'Refresher istatistikleri: seri, toplam saat ve seansların tekniklere göre dağılımı', caption: 'Şimdiye kadar yaptıkların' },
    ],
  },
  platforms: {
    lbl: 'Nerede çalışır',
    h2: 'Tek uygulama, dört yer.',
    items: [
      { label: 'iPhone', title: 'Asıl araç', body: 'Tüm teknikler ve her fazı senin dilinde sayan bir ses. İstersen hiç ses olmadan.' },
      { label: 'Apple Watch', title: 'Bileğinde', body: 'Kurulduktan sonra telefon yakında olmasa da seansı yürütür ve kalp atış hızını ölçer.' },
      { label: 'Kilitli Ekran', title: 'Canlı Etkinlikler', body: 'Seans sürerken görünür kalır. Widget’lar ve Siri bir sonrakini başlatır.' },
      { label: 'iPad', title: 'Büyük ekranda', body: 'Evrensel; geçmişi ve sayıları telefondakiyle aynı.' },
    ],
  },
  faq: {
    lbl: 'Sorular',
    h2: 'Yüklemeden önce sorulanlar.',
    items: [
      { q: 'Tempolu nefes uygulaması nedir?', a: 'Her fazın süresini belirler; sen saymak yerine bir ritmi takip edersin. Refresher, nefes alma, tutma, verme ve bekleme boyunca ekrandaki bir şekli tam ayarladığın sürelerle büyütüp küçültür. Sayıları kafanda tutmak yerine şekli izlersin.' },
      { q: 'Hangi teknikle başlamalıyım?', a: 'İki uçta tutuşla eşit fazlar istiyorsan 4-4-4-4 kutu nefesi. Sabit kalıplar içindeki en uzun nefes vermeyi istiyorsan 4-7-8. Tutuş olmadan tek ve düzenli bir tempo istiyorsan 5,5 saniye alıp 5,5 saniye verdiğin uyumlu nefes.' },
      { q: 'Apple Watch gerekli mi?', a: 'Tempo için değil. Kalp atış hızı ölçümü ve HRV eğilimi için gerekli, çünkü iPhone’da kalp atış hızı sensörü yok. Kalp atış hızı takibi Ayarlar’da ayrı bir anahtardır ve sen açana kadar kapalı kalır.' },
      { q: 'Kutu nefesi ile kare nefes aynı şey mi?', a: 'Evet. İki ad da aynı 4-4-4-4 kalıbını anlatır: dört saniye al, dört tut, dört ver, dört tut. Refresher’da adı Kutu nefesi.' },
      { q: 'Bir seans ne kadar sürmeli?', a: 'İstediğin kadar. Uygulama iki dakika üzerine kurulu. Varsayılan ayarlar beş dakikaya daha yakın sürer ve her teknikte tur sayısını kendin belirlersin.' },
    ],
  },
  close: {
    h2: 'Ruh halini değil, kalıbı seç.',
    p: 'Hangi tekniği istediğini zaten biliyorsan, uygulamanın işi onu tam olarak yürütmek ve sonunda sana bir sayı vermek. Ürünün tamamı bu.',
    fine: '7 gün ücretsiz deneme · Reklam yok · Hesap yok',
  },
  howTo: {
    name: 'Tempolu bir 4-7-8 nefes seansı nasıl yapılır',
    description: 'Tempolu bir 4-7-8 döngüsünü takip et: dört saniye nefes al, yedi saniye tut, sekiz saniye ver, sonra kalp atış hızına bak.',
    tools: ['iPhone için Refresher', 'Kalp atış hızı ölçümü için Apple Watch'],
    steps: [
      { name: 'Nefes al', text: 'Şekil genişlerken dört saniye nefes al. Okunacak ya da sayılacak bir şey yok.' },
      { name: 'Tut', text: 'Yedi saniye tut. Uygulama bu süreyi her turda tam olarak korur. Tur sayısını sen seçersin; tutuş yedi saniyede kalır.' },
      { name: 'Nefes ver', text: 'Sekiz saniye nefes ver. 4-7-8’de nefes verme, nefes almanın iki katı sürer.' },
      { name: 'Sayıya bak', text: 'Seanstan önceki ve sonraki kalp atış hızına bak. Apple Watch’ta ölçülür ve geçmişinde saklanır.' },
    ],
  },
};

export default t;
