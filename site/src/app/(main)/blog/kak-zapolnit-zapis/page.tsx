import Link from 'next/link';
import AuthorBox from '@/components/AuthorBox';
import RelatedLinks, { similarCases } from '@/components/RelatedLinks';
import ResponsiveImage from '@/components/ResponsiveImage';
import ArticleMonetization from '@/components/ArticleMonetization';
import ArticleSchema from '@/components/ArticleSchema';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';

const SLUG = 'kak-zapolnit-zapis';
const TITLE = 'Как заполнить запись в новом салоне красоты в США за 6 недель без демпинга';
// Короткий заголовок для Google (до 60 знаков); на странице остаётся полный TITLE.
const SEO_TITLE = 'Как заполнить запись в новом салоне в США за 6 недель';
const DESCRIPTION =
  'Как заполнить запись в новом салоне красоты в США без скидок: локальный таргет, Local SEO, дорогие услуги, напоминания против неявок и повторные визиты.';
const HERO = '/beauty-client-acquisition-strategy-funnel.jpg';

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/blog/${SLUG}` },
  openGraph: { type: 'article', title: SEO_TITLE, description: DESCRIPTION, images: [HERO] },
};

const faq = [
  {
    q: 'Сколько времени нужно, чтобы заполнить запись в новом салоне?',
    a: 'Если реклама, профиль в Google и запись работают вместе, первые недели уходят на тесты, а к шестой неделе понятно, какие услуги и объявления приводят клиенток. Без системы и только на скидках запись может так и не стать стабильной.',
  },
  {
    q: 'Стоит ли новому салону начинать со скидок?',
    a: 'Лучше нет. Скидка приводит тех, кто пришёл за низкой ценой и уйдёт к следующей акции. Новому салону выгоднее показывать работы, отзывы и одну-две дорогие услуги, например сложное окрашивание или anti-age уход.',
  },
  {
    q: 'На каком расстоянии от салона показывать рекламу?',
    a: 'В городах США обычно в радиусе 3–5 миль вокруг салона. Так рекламу видят люди, которые живут или работают рядом и могут прийти без долгой дороги.',
  },
  {
    q: 'Зачем новому салону Google-профиль, если есть реклама в Instagram?',
    a: 'Увидев рекламу, многие сначала ищут салон в Google Maps, смотрят отзывы и фото. Если профиля нет или он пустой, клиентка уходит к соседнему салону, хотя реклама уже сработала.',
  },
];

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-[#fff1e4] selection:text-[#e8a16b]">
      <ArticleSchema slug={SLUG} title={TITLE} description={DESCRIPTION} image={HERO} published="2026-05-14" modified="2026-12-08" faq={faq} />
      <main>
        <section className="bg-gradient-to-br from-[#fff8f1] via-white to-[#f8f2ea] px-6 py-12 lg:py-16">
          <div className="mx-auto max-w-6xl">
            <Link href="/blog" className="text-sm font-bold uppercase tracking-widest text-[#e8a16b]">
              ← Назад к статьям
            </Link>

            <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <div className="mb-5 inline-flex rounded-full bg-[#fff1e4] px-3 py-2 text-xs font-bold uppercase tracking-widest text-[#e8a16b]">
                  Стратегия 2026
                </div>

                <h1 className="text-4xl font-extrabold leading-[1.1] md:text-6xl">
                  Как заполнить запись в новом салоне красоты в США за 6 недель без демпинга
                </h1>

                <p className="mt-6 max-w-2xl text-xl leading-relaxed text-gray-600">
                  Стратегия 2026 для салонов в Бруклине, Санни-Айлс, Западном Голливуде и других конкурентных локациях США.
                </p>
              </div>

              <div className="overflow-hidden rounded-[40px] border border-[#f6dcc5] bg-[#fff1e4] shadow-sm">
                <ResponsiveImage
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  src="/beauty-client-acquisition-strategy-funnel.jpg"
                  alt="Маркетинг и стратегия привлечения клиентов для нового салона красоты в США"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-12 lg:py-16">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_320px]">
            <article className="min-w-0">
              <div className="rounded-[32px] border border-[#f6dcc5] bg-[#fff8f1] p-6 shadow-sm lg:hidden">
                <h2 className="text-xl font-black">Содержание статьи</h2>
                <div className="mt-4 grid gap-3 text-sm font-semibold text-gray-700">
                  <a href="#intro" className="hover:text-[#e8a16b]">Введение</a>
                  <a href="#local" className="hover:text-[#e8a16b]">1. Гиперлокальный таргет и Local SEO</a>
                  <a href="#high-ticket" className="hover:text-[#e8a16b]">2. Высокочековые услуги</a>
                  <a href="#visual" className="hover:text-[#e8a16b]">3. Editorial-визуал</a>
                  <a href="#ai" className="hover:text-[#e8a16b]">4. AI и no-shows</a>
                  <a href="#ltv" className="hover:text-[#e8a16b]">5. LTV и удержание</a>
                  <a href="#result" className="hover:text-[#e8a16b]">Результаты</a>
                  <a href="#faq" className="hover:text-[#e8a16b]">Частые вопросы</a>
                  <a href="#final" className="hover:text-[#e8a16b]">Вывод</a>
                </div>
              </div>

              <div className="prose prose-lg mt-10 max-w-none prose-headings:font-black prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-8 prose-li:text-gray-700 prose-strong:text-gray-900">
                <section id="intro">
                  <p>
                    Открытие нового салона красоты в США почти всегда сопровождается одной и той же проблемой: кресла пустуют,
                    запись заполняется медленно, а владелец начинает думать о скидках как о единственном способе быстро привлечь клиентов.
                    Особенно остро это ощущается в конкурентных районах — например, в Бруклине, Санни-Айлс или Западном Голливуде.
                  </p>
                  <p>
                    Но демпинг — это не решение. Он привлекает нелояльных клиентов, снижает средний чек и обесценивает ваш бренд.
                    Если салон с самого старта строит продвижение только на скидках, он формирует аудиторию, которая приходит не за качеством,
                    сервисом и опытом, а только за низкой ценой.
                  </p>
                  <p>
                    В 2026 году салон может заполнить запись за 6 недель и без демпинга, если выстроена система привлечения клиентов.
                    Такая система опирается не на одну рекламу, а на связку из гиперлокального таргета, Local SEO, продвижения высокочековых услуг,
                    визуального позиционирования, AI-автоматизации и работы с LTV.
                  </p>
                </section>

                <section id="local">
                  <h2>1. Гиперлокальный таргет и синергия с Local SEO</h2>
                  <p>
                    В 2026 году продвижение нового салона красоты в США не работает в вакууме. Чтобы получить запись,
                    нужно не просто запускать рекламу, а усиливать её локальным присутствием в поиске.
                  </p>
                  <p>
                    Реклама в Meta Ads настраивается строго по радиусу 3–5 миль вокруг салона. Это позволяет показываться
                    людям, которые реально живут, работают или часто бывают рядом.
                  </p>
                </section>

                <div className="my-10 rounded-[32px] border border-[#f6dcc5] bg-[#fff8f1] p-6 shadow-sm">
                  <div className="mb-4 text-xs font-bold uppercase tracking-widest text-[#e8a16b]">Инфографика</div>
                  <h3 className="text-2xl font-black">Как работает связка Local SEO + таргет</h3>
                  <div className="mt-6 grid gap-4 md:grid-cols-5">
                    {[
                      'Реклама в Instagram/Facebook',
                      'Переход в профиль или на сайт',
                      'Поиск в Google Maps',
                      'Просмотр отзывов и услуг',
                      'Запись',
                    ].map((item, index) => (
                      <div key={item} className="rounded-2xl bg-white p-4 text-center shadow-sm">
                        <div className="mb-3 text-sm font-bold text-[#e8a16b]">0{index + 1}</div>
                        <div className="text-sm font-semibold leading-6 text-gray-700">{item}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <section id="high-ticket">
                  <h2>2. Заполнение записи через высокочековые услуги</h2>
                  <p>
                    Если новый салон хочет выйти на стабильную выручку быстрее, нельзя строить продвижение только на низком среднем чеке.
                    Важнее не просто заполнить кресла, а заполнить их услугами, которые дают хорошую маржу.
                  </p>
                  <ul>
                    <li>Airtouch</li>
                    <li>Balayage</li>
                    <li>Сложные техники окрашивания</li>
                    <li>Keratin treatment</li>
                    <li>Anti-age facial procedures</li>
                  </ul>
                  <p>
                    Один клиент на сложное окрашивание или премиальную процедуру может приносить салону столько же,
                    сколько несколько простых и дешёвых услуг.
                  </p>
                </section>

                <div className="my-10 rounded-[32px] border border-[#f6dcc5] bg-white p-6 shadow-sm">
                  <div className="mb-4 text-xs font-bold uppercase tracking-widest text-[#e8a16b]">Читайте также</div>
                  <Link href="/cases" className="text-xl font-black hover:text-[#e8a16b]">
                    Смотреть кейсы по привлечению клиентов →
                  </Link>
                </div>

                <section id="visual">
                  <h2>3. Editorial-визуал вместо агрессивных скидок</h2>
                  <p>
                    В 2026 году аудитория в США стала заметно чувствительнее к качеству визуального контента.
                    Люди хуже реагируют на агрессивную рекламу, слишком кричащие скидочные баннеры и контент,
                    который выглядит дёшево, шаблонно или неестественно.
                  </p>
                  <p>
                    Вместо креативов в стиле «-50% только сегодня» лучше использовать визуал, который выглядит как editorial:
                    чистая композиция, акцент на результате, реальные фото салона и работ, минималистичные макеты.
                  </p>
                </section>

                <section id="ai">
                  <h2>4. AI-автоматизация и снижение no-shows</h2>
                  <p>
                    Даже если салон получил поток заявок и записей, это ещё не гарантирует прибыль. Одна из самых недооценённых проблем — no-shows и поздние отмены.
                  </p>
                  <p>
                    Современные системы записи и автоматизации могут анализировать историю поведения клиента и прогнозировать вероятность неявки,
                    автоматически запрашивая подтверждение или депозит.
                  </p>
                </section>

                <div className="my-10 rounded-[32px] border border-[#f6dcc5] bg-[#fff8f1] p-6 shadow-sm">
                  <div className="mb-4 text-xs font-bold uppercase tracking-widest text-[#e8a16b]">Инфографика</div>
                  <h3 className="text-2xl font-black">Как AI снижает no-shows</h3>
                  <div className="mt-6 grid gap-4 md:grid-cols-4">
                    {[
                      'Запись клиента',
                      'AI оценивает риск неявки',
                      'Автоматическое подтверждение или депозит',
                      'Меньше отмен и выше загрузка',
                    ].map((item, index) => (
                      <div key={item} className="rounded-2xl bg-white p-4 text-center shadow-sm">
                        <div className="mb-3 text-sm font-bold text-[#e8a16b]">0{index + 1}</div>
                        <div className="text-sm font-semibold leading-6 text-gray-700">{item}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <section id="ltv">
                  <h2>5. Экономика LTV: почему второй визит важнее первого</h2>
                  <p>
                    Настоящая прибыль приходит не с первой продажи, а с повторных визитов. Если салон строит систему удержания,
                    реклама становится гораздо выгоднее.
                  </p>
                  <p>
                    Уже на старте важно внедрять напоминания о повторном визите, follow-up сообщения, CRM и работу с повторными касаниями.
                  </p>
                  <p>
                    Почему клиентки не приходят второй раз и как их вернуть, я разобрала на 528 комментариях:{' '}
                    <Link href="/blog/kuda-propali-klienty-salon-krasoty" className="font-bold text-[#e8a16b] underline">
                      почему клиенты перестали ходить в салон красоты
                    </Link>
                    .
                  </p>
                </section>

                <div className="my-10 rounded-[32px] border border-[#f6dcc5] bg-white p-6 shadow-sm">
                  <div className="mb-4 text-xs font-bold uppercase tracking-widest text-[#e8a16b]">Читайте также</div>
                  <Link href="/blog/oshibki-v-reklame-iz-za-kotoryh-vy-teryaete-klientov" className="text-xl font-black hover:text-[#e8a16b]">
                    Ошибки в рекламе, из-за которых вы теряете клиентов →
                  </Link>
                </div>

                <section id="result">
                  <h2>Какие результаты может давать такая система</h2>
                  <p>
                    Когда новый салон красоты в США использует не разрозненные инструменты, а целостную систему,
                    результаты становятся предсказуемыми и управляемыми.
                  </p>
                  <ul>
                    <li>Рост числа обращений и заполнение записи</li>
                    <li>Повышение загрузки мастеров</li>
                    <li>Продажа высокочековых услуг и программ</li>
                    <li>Снижение доли no-shows</li>
                    <li>Рост LTV и общей прибыльности салона</li>
                  </ul>
                </section>

                <section id="faq">
                  <h2>Частые вопросы</h2>
                  {faq.map((f) => (
                    <div key={f.q}>
                      <h3>{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </section>

                <section id="final">
                  <h2>Вывод</h2>
                  <p>
                    Заполнить запись в новом салоне красоты в США за 6 недель без демпинга — реально, если работать через систему,
                    а не через хаотичные скидки. Гиперлокальный таргет, Local SEO, high-ticket услуги, сильный визуал,
                    AI-автоматизация и удержание клиентов дают устойчивый результат и помогают расти без обесценивания бренда.
                  </p>
                </section>
              </div>

            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                <div className="rounded-[28px] border border-[#f6dcc5] bg-[#fff8f1] p-6 shadow-sm">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#e8a16b]">Содержание</div>
                  <div className="mt-4 space-y-3 text-sm font-semibold text-gray-700">
                    <a href="#local" className="block hover:text-[#e8a16b]">Гиперлокальный таргет</a>
                    <a href="#high-ticket" className="block hover:text-[#e8a16b]">Высокочековые услуги</a>
                    <a href="#visual" className="block hover:text-[#e8a16b]">Editorial-визуал</a>
                    <a href="#ai" className="block hover:text-[#e8a16b]">AI и no-shows</a>
                    <a href="#ltv" className="block hover:text-[#e8a16b]">LTV и удержание</a>
                    <a href="#faq" className="block hover:text-[#e8a16b]">Частые вопросы</a>
                  </div>
                </div>

              </div>
            </aside>
          </div>
        </section>
        {/* Кто ведёт рекламу, похожие кейсы и статьи по теме */}
        <section className="mx-auto max-w-5xl px-6 pb-20">
          <AuthorBox message="Здравствуйте! Прочитала статью «Как заполнить запись в новом салоне красоты в США». Моя ниша и город: " />
          <ArticleMonetization slug="kak-zapolnit-zapis" />
          <RelatedLinks cases={similarCases()} articleHref="/blog/kak-zapolnit-zapis" />
        </section>
      </main>

    </div>
  );
}