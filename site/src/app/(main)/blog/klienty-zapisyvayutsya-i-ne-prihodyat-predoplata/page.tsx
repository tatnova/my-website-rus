import type { Metadata } from 'next';
import Link from 'next/link';
import RelatedLinks from '@/components/RelatedLinks';
import { Bars, Checks, Column, EndCta, Faq, Figure, H2, Header, NumberLine, P, Quote, Steps, Table } from '@/components/editorial/Editorial';
import { NoShowCalculator, Template, type TemplateText } from '@/components/editorial/EditorialInteractive';
import { SITE_URL } from '@/lib/site';

const SLUG = 'klienty-zapisyvayutsya-i-ne-prihodyat-predoplata';
const HERO = '/klienty-zapisyvayutsya-i-ne-prihodyat-predoplata.jpg';
const TITLE = 'Клиенты записываются и не приходят: брать ли предоплату в салоне красоты и как ввести её без потери клиенток';
// Короткий заголовок для Google (до 60 знаков); на странице остаётся полный TITLE.
const SEO_TITLE = 'Клиенты не приходят на запись: брать ли предоплату в салоне';
const DESCRIPTION =
  'Клиент записался и не пришёл: с кого брать предоплату в салоне красоты, сколько, как написать правила отмены. 4 готовых сообщения и цифры по неявкам.';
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
    title: 'Новой клиентке при записи',
    ru: '[Имя], записала вас на [услуга] [день, время]. Чтобы закрепить время, нужна предоплата [сумма], она входит в стоимость процедуры. Ссылка для оплаты: [ссылка]. Перенести или отменить можно бесплатно до [время] накануне.',
    en: "[Name], you're booked for [service] on [day, time]. To hold your slot, a deposit of [amount] is required. It goes toward the price of your treatment. Payment link: [link]. You can reschedule or cancel free of charge until [time] the day before.",
  },
  {
    n: 2,
    title: 'Правила одним сообщением',
    ru: 'Коротко о правилах: предоплата входит в стоимость. Отмена или перенос больше чем за 24 часа: предоплата сохраняется. Меньше чем за 24 часа или неявка: предоплата не возвращается. Так я могу держать время только для вас.',
    en: 'Our policy in short: the deposit goes toward your treatment. Cancel or reschedule more than 24 hours ahead and your deposit is kept for the new date. Less than 24 hours or a no-show, and the deposit is non-refundable. This lets me reserve the time just for you.',
  },
  {
    n: 3,
    title: 'Подтверждение накануне',
    ru: '[Имя], добрый вечер! Завтра в [время] жду вас на [услуга]. Ответьте, пожалуйста, цифрой: 1, приду; 2, нужно перенести.',
    en: "Good evening, [Name]! I'm expecting you tomorrow at [time] for [service]. Please reply with a number: 1, I'll be there; 2, I need to reschedule.",
  },
  {
    n: 4,
    title: 'После неявки',
    ru: '[Имя], сегодня не получилось встретиться. Надеюсь, всё в порядке. Если хотите записаться снова, следующая запись по полной предоплате: есть [день] и [день].',
    en: "[Name], we didn't get to see you today. I hope everything is okay. If you'd like to book again, the next appointment requires full prepayment: I have [day] and [day].",
  },
];


const whom: [string, string][] = [
  ['Новая клиентка:', 'да, вы её ещё не знаете.'],
  ['Уже не пришла без предупреждения:', 'да, вплоть до полной оплаты. Повтор вероятен.'],
  ['Процедура от 2 часов или дорогая:', 'да, одна неявка съедает полдня.'],
  ['Пиковые дни, пятница, суббота, декабрь:', 'да, это окно легко продать другой.'],
  ['Постоянная клиентка:', 'нет, хватит подтверждения накануне.'],
  ['Курс процедур или абонемент:', 'оплата курса заранее, предоплата уже внутри.'],
];

const rules: [string, string][] = [
  ['Срок отмены без потери предоплаты: 24 часа.', 'Именно в последние сутки отменяют 62% клиентов, поэтому граница должна быть понятной.'],
  ['Перенос больше чем за 24 часа:', 'предоплата сохраняется на новую дату.'],
  ['Неявка или отмена меньше чем за 24 часа:', 'предоплата не возвращается.'],
  ['Правила стоят везде:', 'в сообщении при записи, на сайте и в программе записи.'],
];

const checklist = [
  'Посчитать в калькуляторе, сколько стоят неявки за год',
  'Решить, с каких групп брать предоплату',
  'Выбрать сумму: фиксированную или процент',
  'Написать правила отмены и поставить их в сообщение при записи',
  'Включить подтверждение накануне',
  'Вести список тех, кто не пришёл без предупреждения',
];

const faq = [
  {
    q: 'Что делать, если клиент записался и не пришёл?',
    a: 'Напишите спокойно в тот же день: надеюсь, всё в порядке, следующая запись по полной предоплате. Следующую запись этой клиентки берите только по предоплате.',
  },
  {
    q: 'Брать ли предоплату с постоянных клиенток?',
    a: 'Обычно нет. Им хватает подтверждения накануне. Исключение: клиентка уже несколько раз не приходила.',
  },
  {
    q: 'Сколько брать предоплату в салоне красоты?',
    a: 'Чаще всего 20–50% стоимости услуги или фиксированную сумму для коротких процедур.',
  },
  {
    q: 'Можно ли не возвращать предоплату, если клиент не пришёл?',
    a: 'Да, если правила были написаны до записи и клиентка с ними согласилась. Правила возврата зависят от страны и штата, проверьте местные требования.',
  },
  {
    q: 'Не уйдут ли клиентки из-за предоплаты?',
    a: 'Уходят тогда, когда о предоплате сказали внезапно. Если правило звучит до записи и объясняет, что время закрепляется только за клиенткой, его принимают спокойно.',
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
            lead="С кого брать предоплату, сколько, как написать правила отмены и что ответить клиентке, которая не пришла. Цифры по неявкам в салонах США и Европы и калькулятор, сколько они стоят вашему салону."
          />

          <Figure
            wide
            priority
            src={HERO}
            alt="Пустое кресло в салоне красоты: клиентка записалась и не пришла"
            caption="Салоны теряют на отменах и неявках в среднем около 7% выручки в месяц"
            className="aspect-[2/1]"
          />

          <P>Врач-косметолог рассказала коллегам, как прошёл у неё прошлый месяц:</P>
          <Quote who="Врач-косметолог">
            «Я врач косметолог И в прошлом месяце ко мне не пришло 3 человека подряд, хотя они подтвердили запись накануне. Предоплату не
            брала ☹️»
          </Quote>
          <P>
            Три пустых окна подряд, хотя запись подтвердили. Таких историй в обсуждениях мастеров десятки, и почти каждая заканчивается
            вопросом: брать ли предоплату и не уйдут ли из-за неё клиентки.
          </P>
          <P>
            Короткий ответ: предоплату стоит брать не со всех, а с четырёх групп. Это новые клиентки, те, кто уже не пришёл без
            предупреждения, долгие и дорогие процедуры и пиковые дни. С постоянных клиенток предоплата не нужна, им хватает
            подтверждения накануне. Главное правило: сказать о предоплате до записи, а не после.
          </P>

          <nav aria-label="Содержание" className="mt-10 border-y border-gray-200 py-5 text-[17px]">
            <div className="text-[15px] text-gray-500">В статье</div>
            <ol className="mt-2 list-decimal space-y-1 pl-5 marker:text-gray-400">
              <li><a href="#poteri" className={L}>Сколько теряет салон на неявках</a></li>
              <li><a href="#kalkulyator" className={L}>Калькулятор неявок</a></li>
              <li><a href="#mneniya" className={L}>Что говорят мастера и клиентки</a></li>
              <li><a href="#s-kogo" className={L}>С кого брать предоплату и сколько</a></li>
              <li><a href="#pravila" className={L}>Правила отмены</a></li>
              <li><a href="#soobshcheniya" className={L}>4 готовых сообщения</a></li>
              <li><a href="#programmy" className={L}>Где взять онлайн-предоплату</a></li>
              <li><a href="#chek-list" className={L}>Чек-лист</a></li>
              <li><a href="#faq" className={L}>Частые вопросы</a></li>
            </ol>
          </nav>

          <H2 id="poteri">Сколько теряет салон на неявках</H2>
          <P>В декабре 2025 года сервис Fresha опросил больше 200 салонов и 500 клиентов в Великобритании.</P>
          <NumberLine value="30%">салонов сталкиваются с отменами и неявками 1–2 раза в неделю, ещё 14% три раза в неделю и чаще. Никогда не сталкиваются только 8%.</NumberLine>
          <NumberLine value="29%">салонов теряют на этом 5–10% выручки, ещё 15% теряют 11–20%.</NumberLine>
          <NumberLine value="62%">клиентов отменяют запись меньше чем за сутки.</NumberLine>
          <P>Причины отмен клиенты назвали такие:</P>
          <Bars
            items={[
              { label: 'Болезнь', value: 47, accent: true },
              { label: 'Работа', value: 38 },
              { label: 'Другие планы', value: 25 },
              { label: 'Просто забыли', value: 22 },
            ]}
            caption="Почему клиенты отменяют запись. Fresha, 2025, можно было выбрать несколько причин"
          />
          <P>
            По бенчмарку Zenoti 2026 года неявки в процентах выглядят скромно. Но в медспа средний чек $216, и одна пустая запись стоит
            как два-три обычных визита. Чем дороже процедура, тем больнее каждая неявка.
          </P>
          <Table
            head={['Тип бизнеса', 'Доля неявок']}
            rows={[
              ['Салоны', '1–2%'],
              ['Спа', '1%'],
              ['Медспа (средний чек $216)', '4%'],
            ]}
            caption="Zenoti 2026 Beauty & Wellness Benchmark, салоны Северной Америки"
          />
          <P>Kitomba сравнила своих клиентов, которые берут полную оплату при записи, с салонами без предоплаты:</P>
          <Figure
            gif
            src="/img/blog/predoplata/29-procentov.gif"
            alt="На 29% меньше отмен и неявок у салонов с полной оплатой при записи"
            caption="Салоны с полной оплатой при записи получают на 29% меньше отмен и неявок. Данные Kitomba"
          />

          <H2 id="kalkulyator">Сколько неявки стоят вашему салону</H2>
          <P>
            Пример: 25 записей в неделю, 4% неявок и средний чек $120 дают $120 потерь в неделю, около $6 240 в год. Подставьте свои
            цифры:
          </P>
          <NoShowCalculator />

          <H2 id="mneniya">Брать или не брать: что говорят мастера и клиентки</H2>
          <Quote who="Массажист Дмитрий">
            «Расстраивают клиенты, которые записываются и не приходят на массаж, хотя я с ними еще предварительно списываюсь и они
            подтверждают запись.»
          </Quote>
          <Quote who="Мастер массажа лица Юлия">«Думаю, что такое бывает часто, поэтому предоплата это хоть какая-то страховка»</Quote>
          <Quote who="Колорист Анастасия">
            «Да, но я предоставляю услугу бронирования места, то есть день и время закрепляется за клиентом»
          </Quote>
          <P>
            Предоплата звучит спокойно, когда её объясняют так, как колорист: клиентка платит за то, что время закреплено только за ней.
            Клиентки смотрят иначе:
          </P>
          <Quote who="Клиентка">«Хожу к косметологу каждый месяц. Ни разу не платила предоплату.»</Quote>
          <Quote who="Клиентка Ирина">
            «Она отменила мою запись потому что я ей не скинула предоплату, про которую она даже не говорила в начале разговора.»
          </Quote>
          <P>Клиентки злятся не на саму предоплату, а на то, что о ней сказали внезапно. И ещё одно: предоплата не заменяет подтверждение.</P>
          <Quote who="Визажист">
            «Девочки, уже вторая новая клиентка за 3 дня, которая записана по предоплате, не приходит на запись и не выходит на связь»
          </Quote>
          <Quote who="Врач-косметолог">
            «В день записи, за 3 часа до процедуры, я попросила внести предоплату, и только тогда клиентка сообщила, что не сможет
            прийти.»
          </Quote>
          <P>Предоплата отсеивает тех, кто не собирался приходить, а подтверждение накануне ловит тех, кто забыл. Нужны оба.</P>

          <H2 id="s-kogo">С кого брать предоплату и сколько</H2>
          <Steps items={whom} />
          <P>
            В США салоны чаще всего берут 20–50% стоимости услуги (ориентир сервиса записи Goldie). Для коротких процедур удобнее
            фиксированная сумма, для долгих и дорогих процент. Предоплата засчитывается в оплату услуги, это нужно прямо написать.
          </P>

          <H2 id="pravila">Правила отмены: что написать заранее</H2>
          <Steps items={rules} />
          <P>
            В США и Европе правила возврата различаются по штатам и странам: проверьте местные требования и держите правила письменно.
          </P>

          <H2 id="soobshcheniya">4 готовых сообщения</H2>
          <P>В квадратных скобках то, что нужно заменить. Под каждым текстом английская версия.</P>
          {templates.map((t) => (
            <Template key={t.n} t={t} />
          ))}

          <H2 id="programmy">Где взять онлайн-предоплату</H2>
          <P>
            Программы записи, которые популярны у салонов в США и Европе (Fresha, Vagaro, Booksy, Square Appointments, GlossGenius),
            умеют брать депозит при онлайн-записи или привязывать карту клиента. Что ещё проверить при выборе программы, в статье{' '}
            <Link href="/blog/napominanie-o-zapisi-klientu-shablony" className={L}>«Напоминание о записи клиенту: шаблоны и приложения»</Link>.
          </P>
          <P>Когда клиентки записываются и подтверждают визит сами, окна заполняются без администратора. Так было у спа-салона в Калифорнии:</P>
          <NumberLine value="256">
            клиентов и $17 920 выручки с первых визитов, с онлайн-записью и CRM.{' '}
            <Link href="/cases/spa-salon-california-256-clients" className={L}>Кейс спа-салона</Link>
          </NumberLine>
          <NumberLine value="78">
            клиентов и $15 450 выручки с рекламы в Meta у парикмахерской в США. Новые клиентки записывались сразу на конкретное время.{' '}
            <Link href="/cases/keys-prodvizhenie-parikmaherskoj-v-ssha-meta-ads" className={L}>Кейс парикмахерской</Link>
          </NumberLine>

          <H2 id="chek-list">Чек-лист</H2>
          <P>Отмечайте, что уже сделано.</P>
          <Checks items={checklist} />
          <P>
            Если клиентки не просто не приходят на запись, а пропадают совсем, прочитайте,{' '}
            <Link href="/blog/kuda-propali-klienty-salon-krasoty" className={L}>куда пропали клиенты в салоне красоты</Link>, и возьмите
            тексты из статьи <Link href="/blog/rassylka-klientam-salona-krasoty" className={L}>«Рассылка клиентам салона красоты»</Link>.
          </P>

          <H2 id="faq">Частые вопросы о предоплате и неявках</H2>
          <Faq items={faq} />

          <p className="mt-10 text-[15px] leading-6 text-gray-500">
            Источники: Fresha, Cancellations cost study, опрос декабря 2025, 200+ бизнесов и 500 клиентов в Великобритании. Zenoti, 2026
            Beauty & Wellness Benchmark, Северная Америка. Kitomba, Deposits vs cancellation fees for salons. Goldie, Digital booking
            and deposits for stylists, 20.04.2026.
          </p>

          <EndCta
            title={TITLE}
            about="Я настраиваю рекламу для бьюти-бизнеса: от объявления до продажи. Если хотите, чтобы окна заполнялись новыми клиентками, напишите мне, разберём вашу ситуацию."
          />

          <div className="text-[16px] leading-6">
            <RelatedLinks articleHref={`/blog/${SLUG}`} />
          </div>
        </Column>
      </main>
    </div>
  );
}
