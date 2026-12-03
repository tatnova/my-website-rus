import ResponsiveImage from '@/components/ResponsiveImage';
import { getArticles } from '@/lib/content';

const pageArticles = [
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
    title: 'Почему клиенты перестали ходить в салон красоты и как их вернуть: 7 причин (2026)',
    description:
      '528 комментариев клиенток: почему они перестали ходить в салон, как вернуть клиентов по каждой причине и чек-лист на ноябрь.',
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

export const metadata = {
  title: 'Статьи о маркетинге для бьюти-бизнеса',
  description:
    'Статьи о рекламе, стратегии, системе привлечения клиентов и росте дохода в бьюти-бизнесе.',
};

export default function BlogPage() {
  // Свежая статья со своей страницей (первая в pageArticles) идёт первой,
  // затем статьи из content/articles/ (Pages CMS), затем остальные статьи со своими страницами.
  const [latestPageArticle, ...otherPageArticles] = pageArticles;
  const articles = [
    latestPageArticle,
    ...getArticles().map((a) => ({
      title: a.title,
      description: a.description,
      href: `/blog/${a.slug}`,
      image: a.cover,
      category: a.category,
    })),
    ...otherPageArticles,
  ];
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#fff1e4] selection:text-[#e8a16b]">
      <main>
        <section className="bg-gradient-to-br from-[#fff8f1] via-white to-[#f8f2ea] px-6 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-widest text-[#e8a16b]">
              <span className="rounded-full bg-[#fff1e4] px-3 py-2">Beauty marketing</span>
              <span className="rounded-full bg-[#fff1e4] px-3 py-2">SEO статьи</span>
              <span className="rounded-full bg-[#fff1e4] px-3 py-2">Система роста</span>
            </div>

            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.1] md:text-6xl">
              Статьи о <span className="text-[#e8a16b]">маркетинге для бьюти-бизнеса</span>
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-gray-600">
              Практические разборы о том, как привлекать клиентов, выстраивать систему продвижения,
              снижать хаос в рекламе и увеличивать доход салона.
            </p>
          </div>
        </section>

        <section className="bg-white px-6 py-16 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {articles.map((article) => (
                <a
                  key={article.href}
                  href={article.href}
                  className="group overflow-hidden rounded-[32px] border border-[#f6dcc5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {article.image && (
                    <div className="aspect-[16/10] overflow-hidden bg-[#fff1e4]">
                      <ResponsiveImage
                        sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    <div className="mb-4 inline-flex rounded-full bg-[#fff1e4] px-3 py-2 text-xs font-bold uppercase tracking-widest text-[#e8a16b]">
                      {article.category}
                    </div>

                    <h2 className="mb-4 text-2xl font-black leading-snug transition group-hover:text-[#e8a16b]">
                      {article.title}
                    </h2>

                    <p className="mb-6 text-base leading-relaxed text-gray-600">
                      {article.description}
                    </p>

                    <span className="font-bold text-[#e8a16b]">Читать статью →</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}