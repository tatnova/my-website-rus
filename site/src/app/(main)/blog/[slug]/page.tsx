import type { Metadata } from 'next';
import AuthorBox from '@/components/AuthorBox';
import RelatedLinks, { similarCases } from '@/components/RelatedLinks';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MidCta, { splitInMiddle } from '@/components/MidCta';
import { getArticle, getArticles } from '@/lib/content';
import { SITE_URL } from '@/lib/site';
import ArticleMonetization from '@/components/ArticleMonetization';

// Статьи из content/articles/. Статьи, у которых есть своя папка в app/(main)/blog/, сюда не попадают.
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
    openGraph: a.cover ? { images: [a.cover] } : undefined,
  };
}

const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function MarkdownArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const [top, bottom] = splitInMiddle(a.html);

  return (
    <main className="bg-[#fff8f1] text-gray-900">
      <article className="mx-auto max-w-3xl px-5 py-10 md:py-16">
        <Link href="/blog" className="text-sm font-bold text-[#c97d45]">
          ← Все статьи
        </Link>

        <p className="mt-8 text-xs font-black uppercase tracking-[0.25em] text-[#c97d45]">
          {[a.category, a.date && dateFormat.format(new Date(a.date))].filter(Boolean).join(' · ')}
        </p>

        <h1 className="mt-4 text-3xl font-black leading-tight md:text-5xl">{a.title}</h1>

        <div className="case-body mt-10 text-[18px] leading-8 text-gray-800" dangerouslySetInnerHTML={{ __html: top }} />

        {/* Одна кнопка связи в середине статьи: в шапке и футере кнопки уже есть */}
        <MidCta
          text="Хотите так же для своего бизнеса? Напишите нишу и город, и я скажу, с чего начать."
          message={`Здравствуйте! Прочитала статью «${a.title}». Моя ниша и город: `}
        />

        {bottom && <div className="case-body text-[18px] leading-8 text-gray-800" dangerouslySetInnerHTML={{ __html: bottom }} />}

        <AuthorBox message={`Здравствуйте! Прочитала статью «${a.title}». Моя ниша и город: `} />
        <ArticleMonetization slug={a.slug} />
        <RelatedLinks cases={similarCases()} articleHref={`/blog/${a.slug}`} />
      </article>
    </main>
  );
}
