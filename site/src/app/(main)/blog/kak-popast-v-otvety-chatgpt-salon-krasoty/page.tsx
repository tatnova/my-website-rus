import type { Metadata } from 'next';
import Link from 'next/link';
import RelatedLinks from '@/components/RelatedLinks';
import { Bars, Checks, Column, EndCta, Faq, Figure, H2, Header, NumberLine, P, Steps, Table } from '@/components/editorial/Editorial';
import { SITE_URL } from '@/lib/site';

const SLUG = 'kak-popast-v-otvety-chatgpt-salon-krasoty';
const HERO = '/kak-popast-v-otvety-chatgpt-salon-krasoty.jpg';
const TITLE = 'Как попасть в ответы ChatGPT и других ИИ косметологу и салону красоты: 5 способов';
// Короткий заголовок для Google (до 60 знаков); на странице остаётся полный TITLE.
const SEO_TITLE = 'Как попасть в ответы ChatGPT салону красоты: 5 способов';
const DESCRIPTION =
  'Как попасть в ответы ChatGPT, Gemini и ИИ Google косметологу и салону красоты: живой тест в Нью-Йорке, откуда ИИ берёт салоны, 5 способов и проверка за 15 минут.';
const PUBLISHED = '2026-12-19';
const MODIFIED = '2026-12-19';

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

const checkSteps: [string, string][] = [
  ['Откройте ChatGPT, Gemini и режим ИИ в Google.', 'Лучше в окне инкогнито, чтобы ответ не подстраивался под вашу историю.'],
  [
    'Задайте 5 вопросов, как спросила бы клиентка:',
    '«посоветуй косметолога в [город]», «где сделать [процедура] в [район]», «лучший спа в [город] с онлайн-записью», «косметолог в [город] с хорошими отзывами», «[процедура] [город] цена». Для США и Европы спрашивайте на местном языке.',
  ],
  ['Задайте каждый вопрос 2–3 раза.', 'Ответы меняются.'],
  ['Запишите, кто попал в ответ и откуда ИИ взял данные:', 'профиль Google, Yelp, сайт, отзывы.'],
  ['Сравните с собой:', 'у кого больше отзывов, полнее профиль, есть цена и отдельная страница процедуры.'],
];

const checklist = [
  'Профиль Google: точная категория, все услуги, фото, часы, онлайн-запись',
  'Yelp и Bing Places заполнены, название, адрес и телефон совпадают с Google',
  'Оценка от 4,8, на каждый отзыв ответ, написанный человеком',
  'Клиентки называют в отзывах процедуру и имя мастера',
  'На сайте страница под каждую процедуру с ценой в $ и частыми вопросами',
  'robots.txt не запрещает OAI-SearchBot и другие ИИ-роботы',
  'Facebook и Instagram с тем же адресом и телефоном',
  'Раз в месяц 5 проверочных вопросов в ChatGPT, Gemini и Google',
];

const faq = [
  {
    q: 'Можно ли заплатить, чтобы ChatGPT рекомендовал салон?',
    a: 'В нашем тесте под ответом ChatGPT был рекламный блок с товарами, но салоны в самом списке шли без пометки «реклама». Попасть в список можно через профили, отзывы и сайт.',
  },
  {
    q: 'Сколько ждать, пока ИИ начнёт советовать салон?',
    a: 'Точных сроков никто не публикует. ИИ берут данные из поиска и каталогов, поэтому сначала новый профиль или страница должны попасть в Google и Bing. Обычно это от нескольких дней до нескольких недель.',
  },
  {
    q: 'Нужен ли сайт, если есть Instagram?',
    a: 'Да. Сайты дают 44% ссылок в ответах ИИ, Instagram около 2%. В нашем тесте ChatGPT брал цены на пилинг именно с сайтов студий.',
  },
  {
    q: 'Что важнее для ИИ: количество отзывов или оценка?',
    a: 'И то и другое. В тесте ни один салон с оценкой ниже 4,8 в ответ не попал, а единственный, кого назвали все три ИИ, имел около 1 200 отзывов.',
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
            kicker="ИИ-поиск"
            date={PUBLISHED}
            dateLabel="19 декабря 2026"
            title={TITLE}
            lead="Мы задали ChatGPT, Gemini и ИИ Google один и тот же вопрос клиентки и сравнили, кого они советуют. Ниже: что показал тест, откуда ИИ берёт салоны и 5 способов попасть в их ответы."
          />

          <Figure
            wide
            priority
            src={HERO}
            alt="Клиентка косметологического кабинета ищет салон через ChatGPT на телефоне"
            caption="Клиентка всё чаще спрашивает не Google, а ИИ: «посоветуй косметолога рядом»"
            className="aspect-[2/1]"
          />

          <P>
            19 декабря 2026 года мы задали трём ИИ один и тот же вопрос, как его задала бы клиентка в Нью-Йорке:{' '}
            <em>«Recommend a good esthetician in Brooklyn, NY for a facial and chemical peel»</em>, то есть «посоветуй хорошего
            косметолога в Бруклине для чистки и химического пилинга». Спрашивали ChatGPT, Gemini и режим ИИ в Google. Perplexity без
            входа в аккаунт отвечать отказался.
          </P>

          <nav aria-label="Содержание" className="mt-10 border-y border-gray-200 py-5 text-[17px]">
            <div className="text-[15px] text-gray-500">В статье</div>
            <ol className="mt-2 list-decimal space-y-1 pl-5 marker:text-gray-400">
              <li><a href="#test" className={L}>Живой тест: кого советуют ChatGPT, Gemini и Google</a></li>
              <li><a href="#cifry" className={L}>Сколько клиентов уже ищут салон через ИИ</a></li>
              <li><a href="#istochniki" className={L}>Откуда ИИ берёт салоны</a></li>
              <li><a href="#sposoby" className={L}>5 способов попасть в ответы ChatGPT</a></li>
              <li><a href="#proverka" className={L}>Как проверить себя за 15 минут</a></li>
              <li><a href="#chek-list" className={L}>Чек-лист</a></li>
              <li><a href="#faq" className={L}>Частые вопросы</a></li>
            </ol>
          </nav>

          <H2 id="test">Живой тест: кого советуют ChatGPT, Gemini и Google</H2>
          <P>Вопрос один, а списки получились почти совсем разные:</P>
          <NumberLine value="13">разных мест назвали три ИИ на один и тот же вопрос. Во всех трёх ответах оказалось только одно.</NumberLine>
          <Table
            head={['', 'ChatGPT', 'Gemini', 'ИИ в Google']}
            rows={[
              ['Сколько мест назвал', '4', '5', '8'],
              ['Откуда взял данные', 'Сайты студий: цены, лицензии, опыт мастера', 'Карты Google: оценка, часы работы, цитаты из отзывов', 'Профили Google и Yelp: оценка, число отзывов, имена мастеров'],
              ['Оценки в ответе', '4,9–5,0', '4,8–5,0', '4,8–5,0'],
            ]}
            caption="Тест 19.12.2026, вопрос на английском, Бруклин, Нью-Йорк. Названия салонов не приводим."
          />
          <P>Кто попал во все три ответа и почему:</P>
          <Bars
            items={[
              { label: 'Мед-спа, во всех трёх ответах', value: 1200, accent: true, note: 'около 1 200 отзывов' },
              { label: 'Остальные места в ответах ИИ в Google', value: 486, note: 'от 134 до 486 отзывов' },
            ]}
            caption="Число отзывов в Google у салонов из ответа ИИ в Google. Единственный салон, которого назвали все три ИИ, обогнал остальных по отзывам больше чем вдвое."
          />
          <P><strong className="font-semibold">Что показал тест:</strong></P>
          <Steps
            items={[
              ['Каждый ИИ советует своих.', 'Из 13 мест только 1 назвали все три, ещё 2 попали в два ответа. Чтобы вас нашли везде, нужно быть и в профиле Google, и в Yelp, и на своём сайте.'],
              ['Ниже 4,8 в ответ не попал никто.', 'У всех названных мест оценка от 4,8 до 5,0.'],
              ['Отзывы решают.', 'Салон с 1 200 отзывами был во всех трёх ответах. Gemini и ИИ Google пересказывают отзывы и называют мастеров по именам, которые клиентки написали в отзывах.'],
              ['Плохой отзыв тоже читают.', 'Gemini у одного из салонов прямо предупредил: в отзыве клиентка жалуется, что ей сделали более сильный пилинг, чем она просила.'],
              ['Цены берут с сайта.', 'ChatGPT показал цены пилинга от $190 до $245, взятые с сайта студии. У кого цен на сайте нет, тот выглядит в ответе беднее.'],
            ]}
          />

          <H2 id="cifry">Сколько клиентов уже ищут салон через ИИ</H2>
          <NumberLine value="52%">американцев за последние 30 дней искали местный бизнес через ИИ. Год назад было 9% (SOCi, США, 2026).</NumberLine>
          <NumberLine value="45%">называют ChatGPT и другие ИИ источником рекомендаций местных компаний. Было 6%, а Google за то же время опустился с 83% до 71% (BrightLocal, США, 2026).</NumberLine>
          <NumberLine value="21%">поисков в медицине и здоровье сразу идут через ИИ. Это самый высокий показатель среди отраслей (SOCi, 2026).</NumberLine>
          <NumberLine value="81%">не записываются сразу, а сначала проверяют совет ИИ. Чаще всего смотрят отзывы (33%), сразу пишут в салон только 19% (SOCi, 2026).</NumberLine>
          <P>
            ИИ не заменяет отзывы и профиль в Google, а отправляет клиентку их смотреть. Работают те же места, что и раньше, только теперь
            их читает ещё и нейросеть.
          </P>

          <H2 id="istochniki">Откуда ChatGPT, Gemini и Perplexity берут салоны</H2>
          <P>У каждого ИИ свои источники, поэтому «попасть в ChatGPT» одной кнопкой нельзя.</P>
          <Table
            head={['ИИ', 'Откуда берёт местный бизнес', 'Цифра']}
            rows={[
              ['ChatGPT', 'Поиск через Bing (так пишет сама OpenAI) и каталоги, прежде всего Yelp', 'Yelp есть в 80% местных ответов ChatGPT (BrightLocal, 60 970 проверок, 2026)'],
              ['Gemini и ИИ в Google', 'Профиль компании в Google (Google Business Profile)', 'Профиль Google — 28,6% всех ссылок в местных ответах ИИ, первое место (BrightLocal, 1,97 млн ссылок, 2026)'],
              ['Perplexity', 'Сайты отзывов и местные страницы', 'Точной цифры нет'],
            ]}
          />
          <P>
            Ещё одно большое исследование, Yext (6,8 млн ссылок в ответах Gemini, ChatGPT и Perplexity, 2025): 44% ссылок ведут на сайты
            самих компаний, 42% на каталоги и карточки, 8% на отзывы и соцсети, 2% на форумы.
          </P>

          <H2 id="sposoby">5 способов попасть в ответы ChatGPT и других ИИ</H2>
          <h3 className="mt-10 text-[22px] font-semibold leading-snug">1. Заполнить профиль в Google до последнего поля</h3>
          <P>
            Для Gemini и ИИ в Google профиль Google — основной источник, это видно и в нашем тесте. Заполните точную категорию (не «салон
            красоты», если вы косметология), список услуг с описанием, часы, фото кабинета и работ, ссылку на онлайн-запись.
          </P>
          <P>
            Онлайн-запись особенно важна. В исследовании Synup (8 540 ответов ИИ Google, США, 2026) на запросы вида «лучший салон красоты
            с онлайн-записью» ИИ в 100% случаев учитывал это условие. Нет записи онлайн, нет вас в таких ответах.
          </P>

          <h3 className="mt-10 text-[22px] font-semibold leading-snug">2. Завести и заполнить Yelp и Bing Places</h3>
          <P>
            ChatGPT ищет через Bing, а карточки компаний чаще всего берёт с Yelp. В тесте Steady Demand (2 879 запросов, 12 городов США,
            2026) ссылка на Yelp была у карточек в 95,8% ответов, TripAdvisor в 28,9%, Google только в 4,6%.
          </P>
          <P>
            Для салона в США это значит: профиль Google нужен для Gemini, а для ChatGPT нужны Yelp и Bing Places. Название, адрес и
            телефон везде одинаковые, до запятой.
          </P>

          <h3 className="mt-10 text-[22px] font-semibold leading-snug">3. Собирать отзывы и отвечать на каждый</h3>
          <P>
            В тесте это главный фактор: ниже 4,8 никого, а салон с 1 200 отзывами назвали все три ИИ. Исследования говорят то же самое:
            стоматологов, которых упоминает ИИ, в среднем 643 отзыва, а тех, кого не упоминает, 253 (Uberall, 2026).
          </P>
          <P>
            Просите клиенток писать в отзыве процедуру и имя мастера: ИИ пересказывает именно это. Отвечайте на каждый отзыв, 72%
            клиентов выбирают компании, которые отвечают (SOCi, 2026). Только пишите ответы сами: 70% доверяют компании меньше, если
            ответы явно написаны ИИ (GatherUp, 2025).
          </P>

          <h3 className="mt-10 text-[22px] font-semibold leading-snug">4. Сделать на сайте отдельную страницу под каждую процедуру</h3>
          <P>
            Сайт — самый частый источник ссылок у ИИ: 44% по данным Yext. В нашем тесте ChatGPT брал цены, лицензию и опыт мастера именно
            с сайтов студий.
          </P>
          <P>
            ИИ отвечает на конкретный вопрос: «где сделать химический пилинг в Бруклине», а не «посоветуй салон». Если на сайте одна
            страница «Услуги» со списком, отвечать нечем. Нужна страница на каждую процедуру: что это, кому подходит, сколько длится, цена
            в $, частые вопросы, отзывы, запись.
          </P>
          <P>Проверьте и то, что сайт не закрыт от поисковых роботов ИИ. У OpenAI это OAI-SearchBot, его не должен запрещать файл robots.txt.</P>

          <h3 className="mt-10 text-[22px] font-semibold leading-snug">5. Сделать так, чтобы о вас писали не только вы</h3>
          <P>
            ИИ доверяет, когда одно и то же название встречается в разных местах. В исследовании BrightLocal кроме профиля Google и Yelp в
            ответах ИИ были Facebook (2,2% ссылок), Instagram (1,9%) и Reddit (1,8%). Доли маленькие, но по ним ИИ сверяет, что салон
            реальный.
          </P>
          <P>
            Что сделать: страница в Facebook с тем же адресом и телефоном, профиль в Instagram с городом и услугами в описании, упоминания в
            местных подборках и каталогах вашей ниши.
          </P>

          <H2 id="proverka">Как проверить, советует ли ИИ ваш салон: 15 минут</H2>
          <Steps items={checkSteps} />
          <P>
            Клиентка тоже проверяет: в эстетике и медицине из ответа ChatGPT смотрят в среднем 3,7 компании, а 20,5% уходят перепроверять
            в Google (Sagapixel, США).
          </P>

          <H2 id="chek-list">Чек-лист</H2>
          <P>Отмечайте, что уже сделано.</P>
          <Checks items={checklist} />

          <H2 id="faq">Частые вопросы</H2>
          <Faq items={faq} />

          <P>
            Где ещё искать клиентов, кроме ИИ, в статье{' '}
            <Link href="/blog/kak-privlech-klientov-v-salon-krasoty-2027" className={L}>«Как привлечь клиентов в салон красоты в 2027 году»</Link>.
            А почему клиентки, которые уже были, перестают приходить, в статье{' '}
            <Link href="/blog/kuda-propali-klienty-salon-krasoty" className={L}>«Почему клиенты перестали ходить в салон красоты»</Link>.
          </P>

          <p className="mt-10 text-[15px] leading-6 text-gray-500">
            Источники: живой тест ChatGPT, Gemini и ИИ в Google 19.12.2026. SOCi, 2026 Local Discovery Index. BrightLocal, Local Consumer
            Review Survey 2026 и AI directory sources, 2026. Yext, AI citations, 2025. Synup, Local SERP study, 2026. Steady Demand, тест
            ChatGPT, 2026. OpenAI, справка ChatGPT search. Uberall, 2026. GatherUp, 2025. Sagapixel.
          </p>

          <EndCta
            title={TITLE}
            about="Я настраиваю рекламу для салонов, косметологов и спа: от объявления до продажи. Если хотите понять, почему ИИ советует соседний салон, а не ваш, напишите мне, проконсультирую."
          />

          <div className="text-[16px] leading-6">
            <RelatedLinks articleHref={`/blog/${SLUG}`} />
          </div>
        </Column>
      </main>
    </div>
  );
}
