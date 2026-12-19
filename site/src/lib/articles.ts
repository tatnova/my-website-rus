import { getArticles } from '@/lib/content';

// Статьи блога со своими страницами (src/app/(main)/blog/<адрес>/page.tsx). Новую статью добавляйте сюда первой:
// отсюда берутся список /blog, блок «Статьи по теме» в кейсах и статьях.
export type ArticleCard = { title: string; description: string; href: string; image: string; category: string };

export const PAGE_ARTICLES: ArticleCard[] = [
  {
    title: 'Как попасть в ответы ChatGPT и других ИИ косметологу и салону красоты: 5 способов',
    description:
      'Живой тест ChatGPT, Gemini и ИИ Google в Нью-Йорке, откуда ИИ берёт салоны, 5 способов попасть в их ответы и проверка за 15 минут.',
    href: '/blog/kak-popast-v-otvety-chatgpt-salon-krasoty',
    image: '/kak-popast-v-otvety-chatgpt-salon-krasoty.jpg',
    category: 'ИИ-поиск',
  },
  {
    title: 'Как привлечь клиентов в салон красоты в 2027 году: 10 способов с цифрами',
    description:
      'Профиль Google и отзывы, ChatGPT и ИИ-поиск, реклама в Instagram и Google, маркетплейсы, рекомендации и своя база. Цифры 2026 года и калькулятор стоимости клиентки.',
    href: '/blog/kak-privlech-klientov-v-salon-krasoty-2027',
    image: '/kak-privlech-klientov-v-salon-krasoty-2027.jpg',
    category: 'Клиенты',
  },
  {
    title: 'Клиенты пишут, но не записываются: что отвечать на «сколько стоит» и 10 скриптов для администратора',
    description:
      'Исследования о скорости ответа и психологии цены, 10 скриптов на русском и английском, аудит переписки за 15 минут и калькулятор потерь.',
    href: '/blog/klienty-pishut-no-ne-zapisyvayutsya',
    image: '/klienty-pishut-no-ne-zapisyvayutsya.jpg',
    category: 'Запись',
  },
  {
    title: 'Рассылка клиентам салона красоты: когда напоминать о себе и 10 готовых текстов',
    description:
      'Три сезона, когда клиентки сами возвращаются, кому и как часто писать, и 10 текстов для WhatsApp и SMS, в том числе для тех, кто давно не приходил.',
    href: '/blog/rassylka-klientam-salona-krasoty',
    image: '/rassylka-klientam-salona-krasoty.jpg',
    category: 'Клиенты',
  },
  {
    title: 'Клиенты записываются и не приходят: брать ли предоплату в салоне красоты',
    description:
      'С кого брать предоплату, сколько, как написать правила отмены, 4 готовых сообщения и калькулятор, сколько стоят неявки.',
    href: '/blog/klienty-zapisyvayutsya-i-ne-prihodyat-predoplata',
    image: '/klienty-zapisyvayutsya-i-ne-prihodyat-predoplata.jpg',
    category: 'Запись',
  },
  {
    title: 'Напоминание о записи клиенту: шаблоны сообщений и приложения для салона красоты',
    description:
      'Когда напоминать, 6 шаблонов для WhatsApp и SMS на русском и английском и что проверить в программе записи.',
    href: '/blog/napominanie-o-zapisi-klientu-shablony',
    image: '/napominanie-o-zapisi-klientu-shablony.jpg',
    category: 'Запись',
  },
  {
    title: 'Мёртвый январь в салоне красоты: что работает вместо скидок',
    description:
      'Сколько салону стоит январская скидка, почему она не возвращает клиенток и 5 вещей, которые работают вместо неё. С калькулятором и чек-листом.',
    href: '/blog/mertvyj-yanvar-v-salone-krasoty',
    image: '/mertvyj-yanvar-v-salone-krasoty.jpg',
    category: 'Январь',
  },
  {
    title: 'Работать ли салону красоты 31 декабря и поднимать ли цены',
    description:
      'Кому из салонов выгодно работать 31 декабря, где граница праздничной наценки и план на последние две недели года с цифрами по декабрю.',
    href: '/blog/rabotat-li-salonu-krasoty-31-dekabrya',
    image: '/rabotat-li-salonu-krasoty-31-dekabrya.jpg',
    category: 'Декабрь',
  },
  {
    title: 'Что подарить клиентам салона красоты на Новый год: идеи и мини-подарки, которые не выбросят',
    description:
      'Идеи для косметологии, парикмахерской и спа, мини-подарки недорого, что не дарить и какой подарок вернёт клиентку в январе.',
    href: '/blog/chto-podarit-klientam-salona-krasoty-na-novyj-god',
    image: '/chto-podarit-klientam-salona-krasoty-na-novyj-god.jpg',
    category: 'Идеи',
  },
  {
    title: 'Почему клиенты перестали ходить в салон красоты и как их вернуть: 7 причин',
    description:
      '528 комментариев клиенток: почему они перестали ходить в салон, что делать с каждой причиной и как вернуть клиентов пошагово.',
    href: '/blog/kuda-propali-klienty-salon-krasoty',
    image: '/kuda-propali-klienty-salon-krasoty.jpg',
    category: 'Разбор',
  },
  {
    title: 'Как заполнить запись в новом салоне красоты в США за 6 недель без демпинга',
    description:
      'Стратегия 2026 для салонов в Бруклине, Санни-Айлс, Западном Голливуде и других конкурентных локациях США.',
   href: '/blog/kak-zapolnit-zapis',
    image: '/beauty-client-acquisition-strategy-funnel.jpg',
    category: 'Стратегия',
  },
  {
    title: 'Почему реклама не даёт результата и как это исправить',
    description:
      'Разбор причин, из-за которых реклама не превращается в записи, и что нужно исправить, чтобы система заработала.',
    href: '/blog/pochemu-reklama-ne-daet-rezultata-i-kak-eto-ispravit',
    image: '/beauty-business-marketing-specialist.jpg',
    category: 'Реклама',
  },
  {
    title: 'Ошибки в рекламе, из-за которых вы теряете клиентов',
    description:
      'Главные ошибки в продвижении бьюти-бизнеса, которые повышают стоимость клиента и снижают записи.',
    href: '/blog/oshibki-v-reklame-iz-za-kotoryh-vy-teryaete-klientov',
    image: '/beauty-marketing-strategy.jpg',
    category: 'Ошибки',
  },
];

// Все статьи: со своими страницами и из content/articles/ (Pages CMS), свежие первыми.
export function allArticles(): ArticleCard[] {
  return [
    ...PAGE_ARTICLES,
    ...getArticles().map((a) => ({ title: a.title, description: a.description, href: `/blog/${a.slug}`, image: a.cover, category: a.category })),
  ];
}

// «Статьи по теме»: все, кроме текущей, по порядку свежести.
export function relatedArticles(exceptHref = '', count = 3): ArticleCard[] {
  return allArticles()
    .filter((a) => a.href !== exceptHref)
    .slice(0, count);
}
