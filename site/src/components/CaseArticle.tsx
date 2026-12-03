import Link from 'next/link';
import CaseMonetization from '@/components/CaseMonetization';
import RelatedLinks, { similarCases } from '@/components/RelatedLinks';
import { BRAND, Column, EndCta, Figure } from '@/components/editorial/Editorial';
import { CASE_METRICS, getCase, getNiche, getSettings, nicheName, type Case, type CaseMeta, type Lang, type Niche } from '@/lib/content';
import { landingUrl, SITE_URL } from '@/lib/site';

// Страница кейса на русском (/cases/<адрес>) и английском (/en/cases/<адрес>).
// Журнальный стиль, как у статей: белый фон, колонка ~700px, цифры крупно без карточек, одна кнопка WhatsApp в конце.
// Правила — docs/stil-statej.md.
const TEXT = {
  ru: {
    eyebrow: 'Кейс по рекламе',
    back: '← Все кейсы',
    switch: 'English version',
    result: 'Результат в цифрах',
    creatives: 'Рекламные макеты',
    proof: 'Скриншоты из рекламного кабинета',
    landingsTitle: 'Реклама для вашей ниши',
    landingsText: 'Как я работаю с проектами в этой нише, другие кейсы и ответы на частые вопросы:',
    landingLink: (name: string) => `${name}: реклама и кейсы →`,
    waButton: 'Написать в WhatsApp',
    waText: (title: string) => `Здравствуйте! Прочитала кейс «${title}». Моя ниша и город: `,
    summary: { niche: 'Ниша', place: 'Где', period: 'Срок', result: 'Результат' },
    resultSub: (cpl: string) => (cpl ? `цена заявки ${cpl}` : ''),
    ctaText: 'Похожая задача? Напишите нишу и город, и я скажу, с чего начать именно вам.',
    metrics: {} as Partial<Record<keyof CaseMeta, string>>,
  },
  en: {
    eyebrow: 'Ad case study',
    back: '← All case studies',
    switch: 'Русская версия',
    result: 'Results in numbers',
    creatives: 'Ad creatives',
    proof: 'Ads Manager screenshots',
    landingsTitle: 'Ads for your niche',
    landingsText: 'How I work with businesses in this niche, more case studies and answers to common questions:',
    landingLink: (name: string) => `${name}: ads and case studies →`,
    waButton: 'Message me on WhatsApp',
    waText: (title: string) => `Hi! I read your case study "${title}". My business and city: `,
    summary: { niche: 'Niche', place: 'Location', period: 'Period', result: 'Result' },
    resultSub: (cpl: string) => (cpl ? `cost per lead ${cpl}` : ''),
    ctaText: "Similar situation? Tell me your business and city, and I'll suggest where to start.",
    metrics: {
      period: 'Period',
      ad_budget: 'Ad budget',
      leads: 'Leads',
      cpl: 'Cost per lead',
      conversion: 'Conversion to booking',
      clients: 'Clients',
      avg_check: 'Average ticket',
    } as Partial<Record<keyof CaseMeta, string>>,
  },
};

// Обложка уже стоит в тексте кейса: либо оригиналом, либо WebP-копией (её имя строится как в optimize-images).
function coverInText(c: { cover: string; html: string }) {
  const webp = '/img/' + c.cover.replace(/^\//, '').replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]+/g, '-') + '-';
  return c.html.includes(c.cover) || c.html.includes(webp);
}

export default function CaseArticle({ c, lang }: { c: Case; lang: Lang }) {
  const t = TEXT[lang];
  const s = getSettings();
  const waText = t.waText(c.card_title || c.title);
  // Сверху — до 4 главных цифр кейса, в порядке важности для читателя.
  const TOP: (keyof CaseMeta)[] = ['leads', 'clients', 'cpl', 'ad_budget', 'conversion', 'period'];
  const labels = new Map(CASE_METRICS);
  const metrics: { key: string; label: string; value: string }[] = TOP.filter((key) => c[key] && labels.has(key))
    .slice(0, 4)
    .map((key) => ({ key, label: t.metrics[key] ?? labels.get(key) ?? key, value: c[key] as string }));
  const other: Lang = lang === 'ru' ? 'en' : 'ru';
  const otherVersion = getCase(c.slug, other);
  // Перелинковка: лендинги ниш этого кейса на том же языке (если есть), иначе русские.
  const landings = c.niches
    .map((id) => getNiche(id, lang) ?? (lang === 'en' ? undefined : getNiche(id)))
    .filter((n): n is Niche => !!n && n.published);
  const place = [c.country, c.city].filter(Boolean).join(', ');
  const kicker = [t.eyebrow, c.niche_label || c.niches.map(nicheName).join(', ').toLowerCase(), place].filter(Boolean).join(' · ');

  // Разметка FAQPage из раздела «Частые вопросы»: вопросы и ответы те же, что видит читатель.
  const faqJsonLd = c.faq.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        url: `${SITE_URL}${lang === 'en' ? '/en' : ''}/cases/${c.slug}`,
        inLanguage: lang,
        mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null;

  return (
    <div className="min-h-screen bg-white font-sans">
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />
      )}
      <main className="pb-20">
        <Column>
          <header className="pt-10 md:pt-16">
            <div className="flex items-center justify-between gap-4 text-[15px]">
              <Link href={lang === 'en' ? '/en/cases' : '/cases'} className="text-gray-500 no-underline hover:text-gray-900">
                {t.back}
              </Link>
              {otherVersion && (
                <Link href={`${other === 'en' ? '/en' : ''}/cases/${c.slug}`} hrefLang={other} className="text-gray-500 hover:text-gray-900">
                  {t.switch}
                </Link>
              )}
            </div>
            <div className="mt-8 text-[15px] text-gray-500">{kicker}</div>
            <h1 className="mt-3 text-[32px] font-bold leading-[1.12] tracking-tight md:text-[46px]">{c.title}</h1>
            {c.lead && <p className="mt-5 text-[21px] leading-[1.55] text-gray-700 md:text-[23px]">{c.lead}</p>}
          </header>

          {/* Обложка: фото ниши или обезличенное фото работы */}
          {c.cover && !coverInText(c) && !c.html.includes('hero-ph') && (
            <Figure wide priority src={c.cover} alt={c.cover_alt || c.card_title || c.title} className="aspect-[2/1]" caption={c.cover_alt || undefined} />
          )}

          {/* Итог в цифрах: крупно, без карточек и заливок */}
          {metrics.some((m) => m.key !== 'period') && !c.html.includes('class="stats"') && (
            <section className="my-10 border-y border-gray-200 py-6">
              <h2 className="text-[15px] text-gray-500">{t.result}</h2>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
                {metrics.map(({ key, label, value }) => (
                  <div key={key} className="flex flex-col-reverse">
                    <dt className="mt-1 text-[15px] leading-5 text-gray-500">{label}</dt>
                    <dd className="text-[30px] font-bold leading-none tracking-tight md:text-[36px]" style={{ color: BRAND }}>
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <div className="case-body ed-body ed-case mt-10" dangerouslySetInnerHTML={{ __html: c.html }} />

          <Gallery title={t.creatives} items={c.creatives} />
          <Gallery title={t.proof} items={c.proof} />

          {landings.length > 0 && (
            <p className="mt-12 text-[17px] leading-7 text-gray-700">
              {t.landingsText}{' '}
              {landings.map((n, i) => (
                <span key={n.id}>
                  {i > 0 && ', '}
                  <a href={landingUrl(n, getNiche(n.id, lang) ? lang : 'ru')} className="text-[#a35f2c] underline decoration-1 underline-offset-2 hover:text-gray-900">
                    {n.name.toLowerCase()}
                  </a>
                </span>
              ))}
              .
            </p>
          )}

          {lang === 'ru' ? (
            <>
              <EndCta
                title={c.card_title || c.title}
                message={waText}
                about="Настраиваю рекламу и ИИ-сотрудников для салонов, клиник и мастеров. Смотрю не на заявки, а на то, сколько людей дошло до кресла. Похожая задача? Напишите нишу и город, и я скажу, с чего начать именно вам."
              />
              <CaseMonetization niches={c.niches} />
              {!/Похожие кейсы/.test(c.html) && (
                <div className="text-[16px] leading-6">
                  <RelatedLinks cases={similarCases(c)} />
                </div>
              )}
            </>
          ) : (
            <section className="mt-16 border-t border-gray-200 pt-8">
              <p className="text-[18px] leading-[1.65] text-gray-800">{t.ctaText}</p>
              <a
                href={`https://wa.me/${s.whatsapp_phone}?text=${encodeURIComponent(waText)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block rounded-full bg-[#1a8f4c] px-6 py-3 text-[16px] font-semibold text-white no-underline hover:bg-[#157a40]"
              >
                {t.waButton}
              </a>
            </section>
          )}
        </Column>
      </main>
    </div>
  );
}

function Gallery({ title, items }: { title: string; items: { image: string; caption?: string }[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-14">
      <h2 className="text-[28px] font-bold leading-tight tracking-tight md:text-[34px]">{title}</h2>
      {items.map((item) => (
        <Figure key={item.image} src={item.image} alt={item.caption || title} caption={item.caption} />
      ))}
    </section>
  );
}
