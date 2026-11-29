import { LOCALE_KEYS, type Locale } from '../site-pages';
import { assertSameShape } from './shape';

// Header, footer and badge labels on every page. Legal, support and press pages stay
// English-only, so non-English chrome says so once in the footer.
export interface Chrome {
  sub: string;
  nav: { techniques: string; evidence: string; support: string };
  language: string;
  skip: string;
  footer: { support: string; privacy: string; terms: string; community: string; press: string };
  notMedical: string;
  englishOnly: string;
  appStore: string;
}

export const CHROME: Record<Locale, Chrome> = {
  en: {
    sub: 'Breathing & HRV',
    nav: { techniques: 'Techniques', evidence: 'Evidence', support: 'Support' },
    language: 'Language', skip: 'Skip to content',
    footer: { support: 'Support', privacy: 'Privacy', terms: 'Terms', community: 'Community', press: 'Press' },
    notMedical: 'Refresher is not a medical device.', englishOnly: '',
    appStore: 'Download on the App Store',
  },
  de: {
    sub: 'Atmung & HRV',
    nav: { techniques: 'Techniken', evidence: 'Messwerte', support: 'Support' },
    language: 'Sprache', skip: 'Zum Inhalt springen',
    footer: { support: 'Support', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', community: 'Community', press: 'Presse' },
    notMedical: 'Refresher ist kein Medizinprodukt.',
    englishOnly: 'Support, Datenschutz und Nutzungsbedingungen gibt es nur auf Englisch.',
    appStore: 'Laden im App Store',
  },
  es: {
    sub: 'Respiración y VFC',
    nav: { techniques: 'Técnicas', evidence: 'Mediciones', support: 'Soporte' },
    language: 'Idioma', skip: 'Saltar al contenido',
    footer: { support: 'Soporte', privacy: 'Privacidad', terms: 'Términos', community: 'Comunidad', press: 'Prensa' },
    notMedical: 'Refresher no es un dispositivo médico.',
    englishOnly: 'Soporte, privacidad y términos solo están en inglés.',
    appStore: 'Descárgalo en el App Store',
  },
  fr: {
    sub: 'Respiration et VFC',
    nav: { techniques: 'Techniques', evidence: 'Mesures', support: 'Assistance' },
    language: 'Langue', skip: 'Aller au contenu',
    footer: { support: 'Assistance', privacy: 'Confidentialité', terms: 'Conditions', community: 'Communauté', press: 'Presse' },
    notMedical: "Refresher n'est pas un dispositif médical.",
    englishOnly: "L'assistance, la confidentialité et les conditions sont en anglais uniquement.",
    appStore: "Télécharger dans l'App Store",
  },
  it: {
    sub: 'Respirazione e HRV',
    nav: { techniques: 'Tecniche', evidence: 'Misure', support: 'Assistenza' },
    language: 'Lingua', skip: 'Vai al contenuto',
    footer: { support: 'Assistenza', privacy: 'Privacy', terms: 'Termini', community: 'Community', press: 'Stampa' },
    notMedical: 'Refresher non è un dispositivo medico.',
    englishOnly: 'Assistenza, privacy e termini sono solo in inglese.',
    appStore: "Scarica su App Store",
  },
  nl: {
    sub: 'Ademhaling & HRV',
    nav: { techniques: 'Technieken', evidence: 'Metingen', support: 'Support' },
    language: 'Taal', skip: 'Naar de inhoud',
    footer: { support: 'Support', privacy: 'Privacy', terms: 'Voorwaarden', community: 'Community', press: 'Pers' },
    notMedical: 'Refresher is geen medisch hulpmiddel.',
    englishOnly: 'Support, privacy en voorwaarden zijn alleen in het Engels.',
    appStore: 'Download in de App Store',
  },
  pt: {
    sub: 'Respiração e VFC',
    nav: { techniques: 'Técnicas', evidence: 'Medições', support: 'Suporte' },
    language: 'Idioma', skip: 'Pular para o conteúdo',
    footer: { support: 'Suporte', privacy: 'Privacidade', terms: 'Termos', community: 'Comunidade', press: 'Imprensa' },
    notMedical: 'O Refresher não é um dispositivo médico.',
    englishOnly: 'Suporte, privacidade e termos estão só em inglês.',
    appStore: 'Baixar na App Store',
  },
  ru: {
    sub: 'Дыхание и ВСР',
    nav: { techniques: 'Техники', evidence: 'Измерения', support: 'Поддержка' },
    language: 'Язык', skip: 'Перейти к содержимому',
    footer: { support: 'Поддержка', privacy: 'Конфиденциальность', terms: 'Условия', community: 'Сообщество', press: 'Пресса' },
    notMedical: 'Refresher не является медицинским изделием.',
    englishOnly: 'Поддержка, конфиденциальность и условия доступны только на английском.',
    appStore: 'Загрузите в App Store',
  },
  tr: {
    sub: 'Nefes ve HRV',
    nav: { techniques: 'Teknikler', evidence: 'Ölçümler', support: 'Destek' },
    language: 'Dil', skip: 'İçeriğe geç',
    footer: { support: 'Destek', privacy: 'Gizlilik', terms: 'Koşullar', community: 'Topluluk', press: 'Basın' },
    notMedical: 'Refresher tıbbi bir cihaz değildir.',
    englishOnly: 'Destek, gizlilik ve koşullar sayfaları yalnızca İngilizcedir.',
    appStore: "App Store'dan İndirin",
  },
  hi: {
    sub: 'श्वास और HRV',
    nav: { techniques: 'तकनीकें', evidence: 'माप', support: 'सहायता' },
    language: 'भाषा', skip: 'सामग्री पर जाएँ',
    footer: { support: 'सहायता', privacy: 'गोपनीयता', terms: 'शर्तें', community: 'समुदाय', press: 'प्रेस' },
    notMedical: 'Refresher कोई चिकित्सा उपकरण नहीं है।',
    englishOnly: 'सहायता, गोपनीयता और शर्तें केवल अंग्रेज़ी में हैं।',
    appStore: 'App Store से डाउनलोड करें',
  },
  ja: {
    sub: '呼吸とHRV',
    nav: { techniques: 'テクニック', evidence: '計測', support: 'サポート' },
    language: '言語', skip: '本文へ移動',
    footer: { support: 'サポート', privacy: 'プライバシー', terms: '利用規約', community: 'コミュニティ', press: 'プレス' },
    notMedical: 'Refresherは医療機器ではありません。',
    englishOnly: 'サポート、プライバシー、利用規約は英語のみです。',
    appStore: 'App Storeからダウンロード',
  },
  'zh-hant': {
    sub: '呼吸與 HRV',
    nav: { techniques: '呼吸技巧', evidence: '測量', support: '支援' },
    language: '語言', skip: '跳至內容',
    footer: { support: '支援', privacy: '隱私權', terms: '條款', community: '社群', press: '媒體' },
    notMedical: 'Refresher 並非醫療器材。',
    englishOnly: '支援、隱私權與條款頁面僅提供英文。',
    appStore: '在 App Store 下載',
  },
};

for (const l of LOCALE_KEYS) assertSameShape(CHROME.en, CHROME[l], `chrome.${l}`);
