import type { Metadata } from 'next';
import ArticleMonetization from '@/components/ArticleMonetization';
import RelatedLinks from '@/components/RelatedLinks';
import { notFound } from 'next/navigation';
import { Column, EndCta, Figure, Header } from '@/components/editorial/Editorial';
import { getArticle, getArticles } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

// Статьи из content/articles/. Статьи, у которых есть своя папка в app/(main)/blog/, сюда не попадают.
// Оформление: журнальный стиль, как в components/editorial (docs/stil-statej.md).
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: { absolute: a.seo_title },
    description: a.description,
    alternates: { canonical: `${SITE_URL}/blog/${a.slug}` },
    openGraph: {
      type: 'article',
      title: a.seo_title,
      description: a.description,
      ...(a.cover ? { images: [a.cover] } : {}),
      ...(a.date ? { publishedTime: a.date } : {}),
      authors: ['Татьяна Ричманн'],
    },
  };
}

const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function MarkdownArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const date = a.updated || a.date;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    ...(a.cover ? { image: [`${SITE_URL}${a.cover}`] } : {}),
    ...(a.date ? { datePublished: a.date } : {}),
    ...(date ? { dateModified: date } : {}),
    inLanguage: 'ru',
    mainEntityOfPage: `${SITE_URL}/blog/${a.slug}`,
    author: { '@type': 'Person', name: 'Татьяна Ричманн', url: `${SITE_URL}/about` },
    publisher: { '@type': 'Person', name: 'Татьяна Ричманн', url: SITE_URL },
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <main className="pb-20">
        <Column>
          <Header
            kicker={a.category || 'Статья'}
            date={date || ''}
            dateLabel={date ? dateFormat.format(new Date(date)) : ''}
            title={a.title}
            lead={a.description}
          />
          {a.cover && !a.html.includes(a.cover) && <Figure src={a.cover} alt={a.title} />}
          <div className="ed-body mt-10" dangerouslySetInnerHTML={{ __html: a.html }} />
          <EndCta
            title={a.title}
            about="Настраиваю рекламу и ИИ-сотрудников для салонов, клиник и мастеров в Израиле, США и Канаде. Напишите нишу и город, и я скажу, с чего начать."
          />
          <div className="text-[16px] leading-6">
            <ArticleMonetization slug={a.slug} />
            <RelatedLinks articleHref={`/blog/${a.slug}`} />
          </div>
        </Column>
      </main>
    </div>
  );
}
