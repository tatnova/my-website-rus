import { SITE_URL } from '@/lib/site';

export type FaqItem = { q: string; a: string };

// Разметка Article (и FAQPage, если передан faq) для статей, у которых её не было.
// Обычные <script> в HTML страницы: поисковики и ИИ-поиск видят их без запуска JavaScript.
export default function ArticleSchema({
  slug,
  title,
  description,
  image,
  published,
  modified,
  faq,
}: {
  slug: string;
  title: string;
  description: string;
  image?: string;
  published?: string;
  modified?: string;
  faq?: FaqItem[];
}) {
  const url = `${SITE_URL}/blog/${slug}`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    ...(image ? { image: [image.startsWith('http') ? image : `${SITE_URL}${image}`] } : {}),
    ...(published ? { datePublished: published } : {}),
    ...(modified || published ? { dateModified: modified || published } : {}),
    inLanguage: 'ru',
    mainEntityOfPage: url,
    author: { '@type': 'Person', name: 'Татьяна Ричманн', url: `${SITE_URL}/about` },
    publisher: { '@type': 'Person', name: 'Татьяна Ричманн', url: SITE_URL },
  };
  const faqLd = faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
    </>
  );
}
