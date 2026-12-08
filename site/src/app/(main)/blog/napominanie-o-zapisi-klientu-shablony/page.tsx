import type { Metadata } from 'next';
import Link from 'next/link';
import RelatedLinks from '@/components/RelatedLinks';
import { Checks, Column, EndCta, Faq, Figure, H2, Header, NumberLine, P, Quote, Steps, Table } from '@/components/editorial/Editorial';
import { Template, type TemplateText } from '@/components/editorial/EditorialInteractive';
import { SITE_URL } from '@/lib/site';

const SLUG = 'napominanie-o-zapisi-klientu-shablony';
const HERO = '/napominanie-o-zapisi-klientu-shablony.jpg';
const TITLE = 'Напоминание о записи клиенту: шаблоны сообщений и приложения для салона красоты';
// Короткий заголовок для Google (до 60 знаков); на странице остаётся полный TITLE.
const SEO_TITLE = 'Напоминание о записи клиенту: 6 шаблонов для салона';
const DESCRIPTION =
  'Когда напоминать клиенту о записи: 6 шаблонов для WhatsApp и SMS, график сообщений и что проверить в приложении для записи клиентов салона красоты.';
const PUBLISHED = '2026-12-03';
const MODIFIED = '2026-12-03';

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/blog/${SLUG}` },
  openGraph: {
    type: 'article',
    title: SEO_TITLE,
    description: DESCRIPTION,
    images: [HERO],
    publishedTime: PUBLISHED,
    modifiedTime: MODIFIED,
    authors: ['Татьяна Ричманн'],
  },
};

const templates: TemplateText[] = [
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

const appChecks: [string, string][] = [
  ['Автоматические SMS и email.', 'И можно ли менять их текст.'],
  ['Подтверждение ответом клиента,', 'а не только рассылка.'],
  ['Онлайн-запись 24/7', 'со своей страницы или из Instagram.'],
  ['Депозит или привязка карты.', 'Про это отдельная статья ниже.'],
  ['Лист ожидания,', 'чтобы занять освободившееся окно.'],
  ['Стоимость SMS:', 'в некоторых программах они оплачиваются отдельно.'],
];

const checklist = [
  'Включить подтверждение сразу после записи',
  'Включить сообщение накануне с ответом 1 или 2',
  'Для долгих процедур добавить напоминание за 2–3 дня',
  'Для новых клиенток добавить «как нас найти»',
  'Раз в неделю смотреть, кто не ответил и не пришёл',
];

const faq = [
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

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: TITLE,
  description: DESCRIPTION,
  image: [`${SITE_URL}${HERO}`],
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  inLanguage: 'ru',
  mainEntityOfPage: `${SITE_URL}/blog/${SLUG}`,
  author: { '@type': 'Person', name: 'Татьяна Ричманн', url: `${SITE_URL}/about` },
  publisher: { '@type': 'Person', name: 'Татьяна Ричманн', url: SITE_URL },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const L = 'text-[#a35f2c] underline decoration-1 underline-offset-2 hover:text-gray-900';

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <main className="pb-20">
        <Column>
          <Header
            kicker="Запись"
            date={PUBLISHED}
            dateLabel="3 декабря 2026"
            title={TITLE}
            lead="Когда напоминать, что написать, чтобы не раздражать, и что проверить в программе записи. И 6 готовых сообщений для WhatsApp и SMS на русском и английском."
          />

          <Figure
            wide
            priority
            src={HERO}
            alt="Клиентка салона красоты читает напоминание о записи на телефоне"
            caption="Одно короткое сообщение накануне с ответом цифрой устраивает почти всех клиенток"
            className="aspect-[2/1]"
          />

          <P>В одном салоне клиентки пожаловались на вечерние звонки и рассылку. Салон их послушал и перестал напоминать. Сотрудница потом рассказывала, чем это закончилось:</P>
          <Quote who="Сотрудница салона Анна">«И как только из-за жалоб на вечерний обзвон/рассылку прекратили напоминать, запись полетела в тартарары»</Quote>
          <P>
            Раздражали клиенток не сами напоминания, а звонки и несколько сообщений подряд. Ниже разбираю, как напоминать так, чтобы окна
            не пустели и никто не жаловался.
          </P>

          <nav aria-label="Содержание" className="mt-10 border-y border-gray-200 py-5 text-[17px]">
            <div className="text-[15px] text-gray-500">В статье</div>
            <ol className="mt-2 list-decimal space-y-1 pl-5 marker:text-gray-400">
              <li><a href="#cifry" className={L}>Почему без напоминаний окна пустеют</a></li>
              <li><a href="#mneniya" className={L}>Напоминать или нет</a></li>
              <li><a href="#kogda" className={L}>Когда отправлять</a></li>
              <li><a href="#shablony" className={L}>6 шаблонов напоминания</a></li>
              <li><a href="#prilozhenie" className={L}>Приложение для записи: что проверить</a></li>
              <li><a href="#chek-list" className={L}>Чек-лист</a></li>
              <li><a href="#faq" className={L}>Частые вопросы</a></li>
            </ol>
          </nav>

          <H2 id="cifry">Почему без напоминаний окна пустеют</H2>
          <NumberLine value="22%">отмен происходят потому, что клиент просто забыл. Так ответили клиенты в опросе Fresha в декабре 2025 года.</NumberLine>
          <NumberLine value="62%">клиентов отменяют запись меньше чем за сутки, когда окно уже не занять (Fresha).</NumberLine>
          <P>
            Zenoti посмотрел, что происходит с первой повторной записью. Если клиентка после первого визита записалась снова, но запись
            никто не подтвердил, большинство таких записей отменяется:
          </P>
          <Figure
            gif
            src="/img/blog/napominanie/72-4-procenta.gif"
            alt="С подтверждением отменяют 4% повторных записей, без подтверждения 72%"
            caption="Доля отменённых первых повторных записей: 72% без подтверждения и 4% с ним. Zenoti, 2026 Benchmark Report"
          />
          <P>Напоминание можно отправить в SMS: их открывают около 98% получателей (Kitomba, 2026).</P>

          <H2 id="mneniya">Напоминать или нет: спор, который не утихает</H2>
          <P>Один такой спор в соцсетях недавно собрал больше 11 тысяч просмотров и 70 ответов. Мнения разделились.</P>
          <Quote who="Бывший администратор клиники Наталия">«Вы сами записались, ответственность какая то должна быть??»</Quote>
          <Quote who="Клиентка Юлия">
            «Не обязаны. НО, это приятный и удобный момент, который может стать вашим преимуществом при выборе между вами и конкурентом.»
          </Quote>
          <Quote who="Массажист Кирилл">
            «Я пишу чтобы уточнить все ли в силе. Т к мне самому надо знать, не потрачу ли я время в ожидании.»
          </Quote>
          <Quote who="Клиентка">«Автоматизация смс/ватсап копейки стоит и будет вам счастье»</Quote>
          <P>
            Напоминание нужно не только клиентке, но и вам: это подтверждение, что окно занято. Раздражают звонки и много сообщений
            подряд, а одно короткое сообщение с ответом цифрой устраивает почти всех.
          </P>

          <H2 id="kogda">Когда отправлять напоминание о записи</H2>
          <Table
            head={['Когда', 'Что', 'Для каких процедур']}
            rows={[
              ['Сразу после записи', 'Подтверждение: дата, время, адрес, правила отмены', 'Все'],
              ['За 2–3 дня', 'Напоминание и подготовка к процедуре', 'Долгие, дорогие, с подготовкой'],
              ['Накануне вечером', '«Ответьте 1 или 2»', 'Все'],
              ['В день визита за 2–3 часа', 'Адрес, парковка, вход', 'Новые клиентки'],
              ['Через срок повтора', '«Пора обновить»', 'Окрашивание, курсы, массаж'],
            ]}
            caption="Цепочка из трёх сообщений закрывает почти все случаи: сразу после записи, за 2–3 дня для долгих процедур и накануне"
          />

          <H2 id="shablony">6 шаблонов напоминания о записи</H2>
          <P>В квадратных скобках то, что нужно заменить. Под каждым текстом английская версия.</P>
          {templates.map((t) => (
            <Template key={t.n} t={t} />
          ))}
          <P>
            Клиенткам, которые давно не приходили, подойдут тексты из статьи{' '}
            <Link href="/blog/rassylka-klientam-salona-krasoty" className={L}>«Рассылка клиентам салона красоты»</Link>.
          </P>

          <H2 id="prilozhenie">Приложение для записи клиентов: что проверить</H2>
          <P>
            В США и Европе салоны чаще всего работают в Fresha, Vagaro, Booksy, Square Appointments и GlossGenius. Все они отправляют
            напоминания автоматически. Перед выбором проверьте:
          </P>
          <Steps items={appChecks} />
          <P>
            Про предоплату и правила отмены в статье{' '}
            <Link href="/blog/klienty-zapisyvayutsya-i-ne-prihodyat-predoplata" className={L}>«Клиенты записываются и не приходят»</Link>.
            Если клиентки чаще пишут в WhatsApp или Instagram, подтверждать записи там же может ИИ-сотрудник. Это один из вариантов,
            когда переписки много.
          </P>
          <P>Клиентки и сами охотно пишут в мессенджер. Массажный кабинет в Израиле получил с рекламы:</P>
          <NumberLine value="1 949">
            обращений в WhatsApp за 3,5 месяца. Дальше важно быстро ответить и подтвердить запись там же.{' '}
            <Link href="/cases/massazh-izrail-1949-perepisok-whatsapp" className={L}>Кейс массажного кабинета</Link>
          </NumberLine>
          <NumberLine value="256">
            клиентов и $17 920 выручки с первых визитов у спа-салона в Калифорнии, с онлайн-записью и CRM без администратора.{' '}
            <Link href="/cases/spa-salon-california-256-clients" className={L}>Кейс спа-салона</Link>
          </NumberLine>

          <H2 id="chek-list">Чек-лист</H2>
          <P>Отмечайте, что уже сделано.</P>
          <Checks items={checklist} />

          <H2 id="faq">Частые вопросы о напоминаниях</H2>
          <Faq items={faq} />

          <p className="mt-10 text-[15px] leading-6 text-gray-500">
            Источники: Fresha, Cancellations cost study, опрос декабря 2025, Великобритания. Zenoti, 2026 Benchmark Report. Kitomba,
            How to use SMS marketing to bring clients back, 02.06.2026.
          </p>

          <EndCta
            title={TITLE}
            about="Я настраиваю рекламу для бьюти-бизнеса: от объявления до продажи. Если хотите, чтобы новых записей было больше, напишите мне, проконсультирую."
          />

          <div className="text-[16px] leading-6">
            <RelatedLinks articleHref={`/blog/${SLUG}`} />
          </div>
        </Column>
      </main>
    </div>
  );
}
