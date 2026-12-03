import Link from 'next/link';
import ResponsiveImage from '@/components/ResponsiveImage';
import { getCases, nicheName, type Case } from '@/lib/content';
import { relatedArticles } from '@/lib/articles';

// Перелинковка внизу кейса или статьи: «Похожие кейсы» (сначала той же ниши) и «Статьи по теме».
export function similarCases(current?: Case, count = 3): Case[] {
  const all = getCases().filter((c) => c.slug !== current?.slug && c.cover);
  if (!current) return all.slice(0, count);
  // Сначала та же ниша, затем та же страна; внутри — исходный порядок (свежие выше).
  const score = (c: Case) =>
    (c.niches.some((n) => current.niches.includes(n)) ? 2 : 0) + (c.country && c.country === current.country ? 1 : 0);
  return all
    .map((c, i) => ({ c, i, s: score(c) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, count)
    .map((x) => x.c);
}

export default function RelatedLinks({
  cases = [],
  articleHref = '',
  articlesCount = 3,
}: {
  cases?: Case[];
  articleHref?: string;
  articlesCount?: number;
}) {
  const articles = articlesCount ? relatedArticles(articleHref, articlesCount) : [];
  return (
    <div className="not-prose font-sans">
      {cases.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-black text-gray-900">Похожие кейсы</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {cases.map((c) => (
              <Link
                key={c.slug}
                href={`/cases/${c.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] bg-white no-underline shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#efe6da]">
                  <ResponsiveImage
                    src={c.cover}
                    alt={c.cover_alt || c.card_title}
                    sizes="(min-width: 640px) 240px, 100vw"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                    {[c.niche_label || c.niches.map(nicheName).join(', '), c.country].filter(Boolean).join(' · ')}
                  </span>
                  <span className="mt-2 text-[15px] font-bold leading-snug text-gray-900">{c.card_title || c.title}</span>
                  <span className="mt-auto pt-3 text-sm font-bold text-[#c97d45]">Читать кейс →</span>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/cases" className="mt-4 inline-block text-sm font-bold text-[#c97d45] underline">
            Все кейсы
          </Link>
        </section>
      )}

      {articles.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-black text-gray-900">Статьи по теме</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="group flex flex-col overflow-hidden rounded-[24px] bg-white no-underline shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {a.image && (
                  <div className="aspect-[3/2] overflow-hidden bg-[#efe6da]">
                    <ResponsiveImage
                      src={a.image}
                      alt={a.title}
                      sizes="(min-width: 640px) 240px, 100vw"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{a.category}</span>
                  <span className="mt-2 text-[15px] font-bold leading-snug text-gray-900">{a.title}</span>
                  <span className="mt-auto pt-3 text-sm font-bold text-[#c97d45]">Читать статью →</span>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/blog" className="mt-4 inline-block text-sm font-bold text-[#c97d45] underline">
            Все статьи
          </Link>
        </section>
      )}
    </div>
  );
}
