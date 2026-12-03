// Партнёрские программы и Google AdSense. Всё, что нужно менять руками, лежит здесь.
//
// Как добавить партнёрскую ссылку: вставьте её в поле url нужного сервиса. Пока url пустой,
// баннер этого сервиса нигде не показывается. Если программа сменит ссылку, правится одна строка.
//
// Как включить AdSense: впишите номер издателя (ca-pub-…) в ADSENSE.client и номера рекламных
// блоков в caseSlot и articleSlot. Пока client пустой, на сайте нет ни кода, ни места под рекламу.
// После этого добавьте файл public/ads.txt со строкой из кабинета AdSense.

export type PartnerId = 'highlevel' | 'manychat' | 'n8n' | 'make' | 'elevenlabs' | 'canva' | 'altegio' | 'freepik';

export type Partner = {
  id: PartnerId;
  name: string;
  url: string;
  title: string;
  text: string;
  button: string;
};

export const PARTNERS: Record<PartnerId, Partner> = {
  highlevel: {
    id: 'highlevel',
    name: 'HighLevel',
    url: '',
    title: 'CRM для салона: все заявки в одном месте',
    text: 'Заявки из рекламы, переписки, напоминания о записи и повторные касания с клиентками в одной системе.',
    button: 'Посмотреть HighLevel',
  },
  manychat: {
    id: 'manychat',
    name: 'ManyChat',
    url: '',
    title: 'Автоответы в Instagram и Facebook',
    text: 'Клиентка получает ответ сразу, даже ночью: цены, свободное время и ссылка на запись без ручной переписки.',
    button: 'Посмотреть ManyChat',
  },
  n8n: {
    id: 'n8n',
    name: 'n8n',
    url: '',
    title: 'Автоматизация заявок и ИИ-агенты',
    text: 'Передача заявок в CRM, WhatsApp и Telegram, уведомления администратору и ИИ-помощники без ручной работы.',
    button: 'Посмотреть n8n',
  },
  make: {
    id: 'make',
    name: 'Make',
    url: '',
    title: 'Автоматизация без программиста',
    text: 'Связывает формы, таблицы, CRM и мессенджеры: заявка из рекламы сама попадает туда, где её увидят.',
    button: 'Посмотреть Make',
  },
  elevenlabs: {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    url: '',
    title: 'Голос для рилс и ИИ-агентов',
    text: 'Озвучка рекламных видео и голосовые ответы клиенткам на русском, английском и иврите.',
    button: 'Посмотреть ElevenLabs',
  },
  canva: {
    id: 'canva',
    name: 'Canva',
    url: '',
    title: 'Макеты для рекламы и сертификатов',
    text: 'Шаблоны рекламных макетов, сторис и подарочных сертификатов для салона, без дизайнера.',
    button: 'Посмотреть Canva',
  },
  altegio: {
    id: 'altegio',
    name: 'Altegio',
    url: '',
    title: 'Онлайн-запись и напоминания клиентам',
    text: 'Запись 24/7, напоминания о визите и база клиенток, чтобы меньше людей забывали прийти.',
    button: 'Посмотреть Altegio',
  },
  freepik: {
    id: 'freepik',
    name: 'Freepik',
    url: 'https://referral.magnific.com/mzbaeilh',
    title: 'Фото и видео для рекламы салона',
    text: 'Freepik, теперь Magnific: стоковые фото, видео и ИИ-генерация для креативов, когда своих снимков мало. По ссылке скидка 20% на тарифы Premium и Plus.',
    button: 'Посмотреть Freepik',
  },
};

// Какой сервис показывать в кейсе, по нише кейса (первый, у которого уже есть ссылка).
export const NICHE_PARTNERS: Record<string, PartnerId[]> = {
  massage: ['manychat', 'highlevel', 'altegio'],
  cosmetology: ['highlevel', 'manychat', 'altegio'],
  medspa: ['highlevel', 'manychat', 'n8n'],
  nails: ['altegio', 'manychat', 'canva', 'freepik'],
  hair: ['altegio', 'highlevel', 'manychat'],
  fitness: ['manychat', 'highlevel', 'canva', 'freepik'],
};

// Какой сервис показывать в конце статьи блога (адрес статьи без /blog/).
export const ARTICLE_PARTNERS: Record<string, PartnerId[]> = {
  'kuda-propali-klienty-salon-krasoty': ['manychat', 'altegio'],
  'kak-zapolnit-zapis': ['highlevel', 'canva', 'freepik'],
  'pochemu-reklama-ne-daet-rezultata-i-kak-eto-ispravit': ['manychat', 'canva', 'freepik'],
  'oshibki-v-reklame-iz-za-kotoryh-vy-teryaete-klientov': ['manychat', 'canva', 'freepik'],
  'chto-podarit-klientam-salona-krasoty-na-novyj-god': ['canva', 'freepik'],
  'rabotat-li-salonu-krasoty-31-dekabrya': ['altegio', 'manychat'],
  'checklist-dlya-reklamy': ['canva', 'freepik'],
};

// Freepik стоит последним: он показывается, пока у более подходящих сервисов нет ссылки.
export const DEFAULT_PARTNERS: PartnerId[] = ['highlevel', 'manychat', 'n8n', 'make', 'freepik'];

export function pickPartner(ids: PartnerId[]): Partner | undefined {
  return [...ids, ...DEFAULT_PARTNERS].map((id) => PARTNERS[id]).find((p) => p.url);
}

export function nichePartner(niches: string[]): Partner | undefined {
  return pickPartner(niches.flatMap((n) => NICHE_PARTNERS[n] ?? []));
}

export function articlePartner(slug: string): Partner | undefined {
  return pickPartner(ARTICLE_PARTNERS[slug] ?? []);
}

export const ADSENSE = {
  // Номер издателя вида 'ca-pub-1234567890123456'.
  client: 'ca-pub-3988390275881524',
  // Номер блока внизу кейса.
  caseSlot: '',
  // Номер блока внизу статьи.
  articleSlot: '',
};
