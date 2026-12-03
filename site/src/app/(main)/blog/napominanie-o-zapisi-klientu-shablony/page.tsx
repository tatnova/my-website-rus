import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/site';
import {
  A_LINK,
  AboutMe,
  CaseCards,
  DataTable,
  FaqList,
  Hero,
  JsonLd,
  KeyTakeaway,
  P,
  Section,
  Sources,
  StatGrid,
  Toc,
  VersusBars,
  VoiceBubble,
  articleJsonLd,
  faqJsonLd,
  type CaseCard,
  type Faq,
  type Voice,
} from '@/components/article/Kit';
import { Checklist, CopyTemplate, type Template } from '@/components/article/Interactive';

const SLUG = 'napominanie-o-zapisi-klientu-shablony';
const HERO = '/napominanie-o-zapisi-klientu-shablony.jpg';
const TITLE = 'Напоминание о записи клиенту: шаблоны сообщений и приложения для салона красоты';
const DESCRIPTION =
  'Когда и как напоминать клиенту о записи: 6 шаблонов для WhatsApp и SMS, график сообщений и что проверить при выборе приложения для записи клиентов в салоне красоты.';
const PUBLISHED = '2026-12-03';
const MODIFIED = '2026-12-03';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/blog/${SLUG}` },
  openGraph: {
    type: 'article',
    title: TITLE,
    description: DESCRIPTION,
    images: [HERO],
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    authors: ['Татьяна Ричманн'],
  },
};

const AV = '/img/blog/napominanie';

const voices: Voice[] = [
  {
    avatar: `${AV}/administrator-natalia.webp`,
    name: 'Бывший администратор клиники Наталия',
    alt: 'Администратор клиники о том, нужно ли напоминать клиенту о записи',
    quote: 'Вы сами записались, ответственность какая то должна быть??',
  },
  {
    avatar: `${AV}/klientka-yulia.webp`,
    name: 'Клиентка Юлия',
    alt: 'Клиентка о напоминании о записи как преимуществе салона',
    quote:
      'Не обязаны. НО, это приятный и удобный момент, который может стать вашим преимуществом при выборе между вами и конкурентом.',
  },
  {
    avatar: `${AV}/massazhist-kirill.webp`,
    name: 'Массажист Кирилл',
    alt: 'Массажист о том, зачем он уточняет запись у клиента',
    quote: 'Я пишу чтобы уточнить все ли в силе. Т к мне самому надо знать, не потрачу ли я время в ожидании.',
  },
  {
    avatar: `${AV}/sotrudnica-salona-anna.webp`,
    name: 'Сотрудница салона Анна',
    alt: 'Сотрудница салона о том, что случилось с записью без напоминаний',
    quote: 'И как только из-за жалоб на вечерний обзвон/рассылку прекратили напоминать, запись полетела в тартарары.',
  },
  {
    avatar: `${AV}/klientka.webp`,
    name: 'Клиентка',
    alt: 'Клиентка об автоматических напоминаниях в SMS и WhatsApp',
    quote: 'Автоматизация смс/ватсап копейки стоит и будет вам счастье',
    conclusion:
      'Напоминание нужно не только клиентке, но и вам: это подтверждение, что окно занято. Раздражают звонки и много сообщений подряд, а одно короткое сообщение с ответом цифрой устраивает почти всех.',
  },
];

const templates: Template[] = [
  {
    n: 1,
    title: 'Подтверждение сразу после записи',
    ru: '[Имя], вы записаны на [услуга] [день, дата] в [время]. Адрес: [адрес]. Если планы изменятся, напишите до [время] накануне, перенесу без проблем.',
    en: "[Name], you're booked for [service] on [day, date] at [time]. Address: [address]. If your plans change, just message me by [time] the day before and I'll reschedule you.",
  },
  {
    n: 2,
    title: 'За 2–3 дня (процедура с подготовкой)',
    ru: '[Имя], напоминаю: [день] в [время] у вас [услуга]. Перед процедурой [что сделать: не загорать, прийти без макияжа и т. п.]. До встречи!',
    en: 'Hi [Name], a quick reminder: your [service] is on [day] at [time]. Before the treatment, please [what to do: avoid tanning, come without makeup, etc.]. See you soon!',
  },
  {
    n: 3,
    title: 'Накануне с ответом цифрой',
    ru: '[Имя], добрый вечер! Завтра в [время] жду вас на [услуга]. Ответьте цифрой: 1, приду; 2, нужно перенести.',
    en: "Good evening, [Name]! I'm expecting you tomorrow at [time] for [service]. Reply with a number: 1, I'll be there; 2, I need to reschedule.",
  },
  {
    n: 4,
    title: 'Если не ответила на подтверждение',
    ru: '[Имя], не увидела ответа. Подтвердите, пожалуйста, завтрашнюю запись в [время], чтобы я держала время за вами.',
    en: "[Name], I didn't see a reply. Please confirm tomorrow's appointment at [time] so I can keep the slot for you.",
  },
  {
    n: 5,
    title: 'В день визита новой клиентке',
    ru: '[Имя], жду вас сегодня в [время]. Как найти: [ориентир, вход, парковка].',
    en: 'Hi [Name], looking forward to seeing you today at [time]. How to find us: [landmark, entrance, parking].',
  },
  {
    n: 6,
    title: 'Когда подошёл срок повтора',
    ru: '[Имя], с [услуга] прошло [срок], обычно в это время пора обновлять. Есть [день] и [день], какое удобнее?',
    en: "Hi [Name], it's been [time] since your [service], which is usually when it's time for a refresh. I have [day] and [day]. Which suits you better?",
  },
];

const checklist = [
  'Включить подтверждение сразу после записи.',
  'Включить сообщение накануне с ответом 1 или 2.',
  'Для долгих процедур добавить напоминание за 2–3 дня.',
  'Для новых клиенток добавить «как нас найти».',
  'Раз в неделю смотреть, кто не ответил и не пришёл.',
];

const faq: Faq[] = [
  {
    q: 'За сколько напоминать клиенту о записи?',
    a: 'Накануне вечером. Для долгих и дорогих процедур ещё и за 2–3 дня.',
  },
  {
    q: 'Как написать напоминание клиенту о записи, чтобы не раздражать?',
    a: 'Коротко, с именем, датой и временем, и с ответом цифрой. Без звонков и без нескольких сообщений подряд.',
  },
  {
    q: 'Что лучше: SMS или WhatsApp?',
    a: 'Тот канал, где клиентка отвечает. SMS открывают около 98% получателей, мессенджеры удобнее для ответа.',
  },
  {
    q: 'Какое приложение для записи клиентов выбрать?',
    a: 'То, где есть автоматические напоминания с подтверждением, онлайн-запись и депозит. Fresha, Vagaro, Booksy, Square Appointments и GlossGenius это умеют, сравните тарифы на их сайтах.',
  },
];

const cases: CaseCard[] = [
  {
    href: '/cases/massazh-izrail-1949-perepisok-whatsapp',
    place: 'Массаж, Израиль',
    big: '1 949',
    unit: 'обращений в WhatsApp за 3,5 месяца',
    text: 'Клиентки сами пишут в мессенджер. Дальше важно быстро ответить и подтвердить запись там же.',
  },
  {
    href: '/cases/spa-salon-california-256-clients',
    place: 'Спа-салон, Калифорния',
    big: '256',
    unit: 'клиентов',
    text: '$17 920 выручки с первых визитов. Онлайн-запись и CRM без администратора.',
  },
];

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#fff1e4] selection:text-[#e8a16b]">
      <JsonLd data={articleJsonLd({ slug: SLUG, title: TITLE, description: DESCRIPTION, hero: HERO, published: PUBLISHED, modified: MODIFIED })} />
      <JsonLd data={faqJsonLd(faq)} />

      <main>
        <Hero
          image={HERO}
          alt="Клиентка салона красоты читает напоминание о записи на телефоне"
          label="Запись"
          date={PUBLISHED}
          dateLabel="3 декабря 2026"
          title="Напоминание о записи клиенту"
          subtitle="Шаблоны сообщений и приложения для салона красоты"
          lead={
            <p>
              Когда напоминать, что написать, чтобы не раздражать, и что проверить в программе записи. 6 шаблонов для WhatsApp и SMS
              на русском и английском.
            </p>
          }
          stats={[
            ['22%', 'отмен из-за того, что клиент просто забыл'],
            ['72% → 4%', 'отмен без подтверждения и с ним'],
            ['98%', 'открываемость SMS'],
          ]}
        />

        <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
          <KeyTakeaway>
            <p>
              Напоминать нужно, и лучше цепочкой из трёх сообщений: <strong>подтверждение сразу после записи, напоминание за 2–3 дня
              для долгих процедур и сообщение накануне с ответом цифрой</strong>. Всё это можно не писать руками, а включить в
              программе записи.
            </p>
          </KeyTakeaway>

          <Toc
            items={[
              ['cifry', 'Почему без напоминаний окна пустеют'],
              ['mneniya', 'Напоминать или нет'],
              ['kogda', 'Когда отправлять'],
              ['shablony', '6 шаблонов напоминания'],
              ['prilozhenie', 'Приложение для записи: что проверить'],
              ['chek-list', 'Чек-лист'],
              ['faq', 'Частые вопросы'],
            ]}
          />

          <Section id="cifry" title="Почему без напоминаний окна пустеют">
            <StatGrid
              items={[
                ['22%', 'отмен происходят потому, что клиент просто забыл'],
                ['62%', 'клиентов отменяют меньше чем за сутки'],
                ['~98%', 'открываемость SMS'],
              ]}
              source="Fresha, 2025; Kitomba, 2026."
            />
            <VersusBars
              title="Отмены первой повторной записи"
              left={{ label: 'Без подтверждения', value: 72 }}
              right={{ label: 'С подтверждением', value: 4 }}
              source="Zenoti, 2026 Benchmark Report."
            />
            <p className={P}>
              Если клиентка после первого визита записалась снова, но запись никто не подтвердил, большинство таких записей
              отменяется. Одно сообщение меняет картину почти полностью.
            </p>
          </Section>

          <Section id="mneniya" title="Напоминать или нет: спор, который не утихает">
            <p className={P}>Один такой спор недавно собрал больше 11 тысяч просмотров и 70 ответов. Мнения разделились.</p>
            {voices.map((v) => (
              <VoiceBubble key={v.avatar} v={v} />
            ))}
          </Section>

          <Section id="kogda" title="Когда отправлять напоминание о записи">
            <DataTable
              head={['Когда', 'Что', 'Для каких процедур']}
              rows={[
                ['Сразу после записи', 'подтверждение: дата, время, адрес, правила отмены', 'все'],
                ['За 2–3 дня', 'напоминание и подготовка к процедуре', 'долгие, дорогие, с подготовкой'],
                ['Накануне вечером', '«ответьте 1 или 2»', 'все'],
                ['В день визита за 2–3 часа', 'адрес, парковка, вход', 'новые клиентки'],
                ['Через срок повтора', '«пора обновить»', 'окрашивание, курсы, массаж'],
              ]}
            />
          </Section>

          <Section id="shablony" title="6 шаблонов напоминания о записи">
            <p className={P}>В квадратных скобках то, что нужно заменить. У каждого текста есть английская версия.</p>
            {templates.map((t) => (
              <CopyTemplate key={t.n} t={t} />
            ))}
            <p className={P}>
              Клиенткам, которые давно не приходили, подойдут тексты из статьи{' '}
              <Link href="/blog/rassylka-klientam-salona-krasoty" className={A_LINK}>
                «Рассылка клиентам салона красоты»
              </Link>
              .
            </p>
          </Section>

          <Section id="prilozhenie" title="Приложение для записи клиентов: что проверить">
            <p className={P}>
              В США и Европе салоны чаще всего работают в Fresha, Vagaro, Booksy, Square Appointments и GlossGenius. Все они
              отправляют напоминания автоматически. Перед выбором проверьте:
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'автоматические SMS и email, и можно ли менять текст;',
                'подтверждение ответом клиента, а не только рассылку;',
                'онлайн-запись 24/7 со своей страницы или из Instagram;',
                'депозит или привязку карты;',
                'лист ожидания, чтобы занять освободившееся окно;',
                'стоимость SMS: в некоторых программах они оплачиваются отдельно.',
              ].map((t) => (
                <li key={t} className="flex gap-3 text-[17px] leading-7 text-gray-700">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8a16b] text-xs font-black text-white">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className={P}>
              Про предоплату и правила отмены в статье{' '}
              <Link href="/blog/klienty-zapisyvayutsya-i-ne-prihodyat-predoplata" className={A_LINK}>
                «Клиенты записываются и не приходят»
              </Link>
              . Если клиентки чаще пишут в WhatsApp или Instagram, подтверждать записи там же может ИИ-сотрудник. Это один из
              вариантов, когда переписки много.
            </p>
          </Section>

          <Section id="chek-list" title="Чек-лист">
            <p className={P}>Отмечайте, что уже сделано.</p>
            <Checklist items={checklist} doneLabel="Напоминания настроены 🎉" />
          </Section>

          <Section id="faq" title="Частые вопросы о напоминаниях">
            <FaqList items={faq} />
          </Section>

          <Sources
            items={[
              'Fresha: Cancellations cost study, опрос декабря 2025, Великобритания.',
              'Zenoti: 2026 Benchmark Report; how to win back salon clients (27.07.2026).',
              'Kitomba: How to use SMS marketing to bring clients back (02.06.2026).',
            ]}
          />

          <AboutMe>
            Я настраиваю рекламу для бьюти-бизнеса: от объявления до продажи. Если хотите, чтобы новых записей было больше, напишите
            мне, проконсультирую.
          </AboutMe>

          <CaseCards cases={cases} />
        </div>

        <div className="h-16" />
      </main>
    </div>
  );
}
