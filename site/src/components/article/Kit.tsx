/* eslint-disable @next/next/no-img-element -- маленькие аватары 192px, готовые webp */
import Link from 'next/link';
import type { ReactNode } from 'react';
import ResponsiveImage from '@/components/ResponsiveImage';
import { SITE_URL } from '@/lib/site';

// Общие блоки статей блога: цитаты с живыми фото, цифры, графики, таблицы, FAQ, «Обо мне», кейсы.

export const P = 'mt-4 text-[18px] leading-8 text-gray-700';
export const A_LINK = 'font-bold text-[#c97d45] underline';

export type Voice = {
  avatar: string;
  name: string;
  alt: string;
  quote: string;
  conclusion?: string;
};

export function VoiceBubble({ v }: { v: Voice }) {
  return (
    <figure className="mt-8 rounded-[28px] bg-[#fff8f1] p-5 md:p-7">
      <div className="flex items-start gap-4">
        <img
          src={v.avatar}
          alt={v.alt}
          width={64}
          height={64}
          loading="lazy"
          decoding="async"
          className="h-14 w-14 shrink-0 rounded-full border-2 border-white object-cover shadow-md md:h-16 md:w-16"
        />
        <div className="min-w-0 flex-1">
          <blockquote className="relative rounded-2xl rounded-tl-sm bg-white px-5 py-4 text-[18px] font-semibold leading-7 text-gray-900 shadow-sm">
            «{v.quote}»
          </blockquote>
          <figcaption className="mt-2 pl-1 text-sm font-semibold text-gray-500">{v.name}</figcaption>
        </div>
      </div>
      {v.conclusion && (
        <p className="mt-3 border-l-4 border-[#e8a16b] pl-4 text-[17px] font-bold leading-7 text-gray-900 md:ml-20">{v.conclusion}</p>
      )}
    </figure>
  );
}

export function Section({ id, title, children }: { id: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mt-16 text-3xl font-black md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

export function H3({ id, n, children }: { id?: string; n?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="mt-12 flex scroll-mt-24 items-start gap-4 text-2xl font-black md:text-3xl">
      {n && <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8a16b] text-xl text-white">{n}</span>}
      <span className={n ? 'pt-1' : ''}>{children}</span>
    </h3>
  );
}

export function KeyTakeaway({ label = 'Коротко', children }: { label?: string; children: ReactNode }) {
  return (
    <div className="rounded-[28px] border-l-4 border-[#e8a16b] bg-[#fff8f1] p-6 md:p-8">
      <div className="text-xs font-bold uppercase tracking-widest text-[#c97d45]">{label}</div>
      <div className="mt-3 text-[18px] leading-8 text-gray-800">{children}</div>
    </div>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return <div className="mt-6 rounded-[24px] border border-[#f6dcc5] bg-white p-6 text-[17px] leading-8 text-gray-800 shadow-sm">{children}</div>;
}

export function StatGrid({ items, source }: { items: [string, string][]; source?: string }) {
  return (
    <div className="mt-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map(([big, small]) => (
          <div key={big + small} className="rounded-[24px] border border-[#f6dcc5] bg-white p-5 text-center shadow-sm">
            <div className="text-3xl font-black text-[#c97d45] md:text-4xl">{big}</div>
            <div className="mt-2 text-sm font-semibold leading-5 text-gray-700">{small}</div>
          </div>
        ))}
      </div>
      {source && <p className="mt-3 text-xs text-gray-500">{source}</p>}
    </div>
  );
}

// Горизонтальные столбцы. value — проценты 0–100 (или любые числа при заданном max).
export function Bars({
  title,
  rows,
  source,
  max = 100,
  unit = '%',
}: {
  title: string;
  rows: { label: string; value: number; accent?: boolean; note?: string }[];
  source?: string;
  max?: number;
  unit?: string;
}) {
  return (
    <figure className="mt-8 rounded-[28px] bg-[#1f1712] p-6 text-white md:p-7">
      <figcaption className="text-xs font-bold uppercase tracking-widest text-[#f2c29b]">{title}</figcaption>
      <div className="mt-6 space-y-4">
        {rows.map((r) => (
          <div key={r.label}>
            <div className="flex items-baseline justify-between gap-3 text-sm font-semibold text-white/85">
              <span>{r.label}</span>
              <span className={r.accent === false ? 'text-white' : 'text-[#f2c29b]'}>
                {r.note ?? `${r.value}${unit}`}
              </span>
            </div>
            <div className="mt-2 h-4 rounded-full bg-white/10">
              <div
                className={`h-4 rounded-full ${r.accent === false ? 'bg-white/45' : 'bg-[#e8a16b]'}`}
                style={{ width: `${Math.max(2, Math.min(100, (r.value / max) * 100))}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      {source && <p className="mt-5 text-xs text-white/60">{source}</p>}
    </figure>
  );
}

// Две большие колонки «было / стало» для одной цифры.
export function VersusBars({
  title,
  left,
  right,
  source,
}: {
  title: string;
  left: { label: string; value: number };
  right: { label: string; value: number };
  source?: string;
}) {
  const max = Math.max(left.value, right.value);
  return (
    <figure className="mt-8 rounded-[28px] bg-[#1f1712] p-6 text-white md:p-7">
      <figcaption className="text-xs font-bold uppercase tracking-widest text-[#f2c29b]">{title}</figcaption>
      <div className="mt-6 flex h-56 items-end justify-center gap-10">
        {[left, right].map((c, i) => (
          <div key={c.label} className="flex w-28 flex-col items-center gap-2">
            <div className={`text-3xl font-black ${i === 0 ? 'text-white' : 'text-[#f2c29b]'}`}>{c.value}%</div>
            <div
              className={`w-full rounded-t-2xl ${i === 0 ? 'bg-white/45' : 'bg-[#e8a16b]'}`}
              style={{ height: `${Math.max(6, (c.value / max) * 150)}px` }}
            />
            <div className="text-center text-xs font-semibold leading-4 text-white/80">{c.label}</div>
          </div>
        ))}
      </div>
      {source && <p className="mt-5 text-xs text-white/60">{source}</p>}
    </figure>
  );
}

export function DataTable({ head, rows, caption }: { head: string[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-[24px] border border-[#f6dcc5]">
      <table className="w-full min-w-[560px] text-left text-[15px] leading-6">
        {caption && <caption className="px-5 pt-4 text-left text-xs font-bold uppercase tracking-widest text-gray-500">{caption}</caption>}
        <thead className="bg-[#fff8f1] text-gray-900">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-5 py-3 font-black">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#f6dcc5] text-gray-700">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={`px-5 py-3 align-top ${j === 0 ? 'font-bold text-gray-900' : ''}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Toc({ items }: { items: [string, string][] }) {
  return (
    <nav className="mt-10 rounded-[28px] border border-[#f6dcc5] p-6">
      <div className="text-sm font-black uppercase tracking-widest text-gray-500">Содержание</div>
      <ol className="mt-4 grid gap-2 text-[16px] font-semibold text-gray-700 md:grid-cols-2">
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className="hover:text-[#c97d45]">
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export type Faq = { q: string; a: string };

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="mt-6 divide-y divide-[#f6dcc5] rounded-[28px] border border-[#f6dcc5]">
      {items.map((f) => (
        <details key={f.q} className="group p-5 md:p-6">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-lg font-bold">
            <h3>{f.q}</h3>
            <span className="mt-1 text-[#c97d45] transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-[16px] leading-7 text-gray-700">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Hero({
  image,
  alt,
  label,
  date,
  dateLabel,
  title,
  subtitle,
  lead,
  stats,
}: {
  image: string;
  alt: string;
  label: string;
  date: string;
  dateLabel: string;
  title: string;
  subtitle?: string;
  lead: ReactNode;
  stats: [string, string][];
}) {
  return (
    <section className="relative isolate overflow-hidden">
      <ResponsiveImage priority sizes="100vw" src={image} alt={alt} className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/30" />
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-10 text-white md:pb-24 md:pt-14">
        <Link href="/blog" className="text-sm font-bold uppercase tracking-widest text-[#f2c29b]">
          ← Все статьи
        </Link>
        <div className="mt-10 max-w-3xl">
          <div className="inline-flex rounded-full bg-white/15 px-3 py-2 text-xs font-bold uppercase tracking-widest text-[#f2c29b] backdrop-blur">
            {label} · <time dateTime={date}>{dateLabel}</time>
          </div>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] md:text-6xl">{title}</h1>
          {subtitle && <p className="mt-4 text-xl font-bold text-[#f2c29b] md:text-2xl">{subtitle}</p>}
          <div className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{lead}</div>
        </div>
        <div className="mt-10 grid max-w-3xl grid-cols-3 gap-3 md:gap-4">
          {stats.map(([big, small]) => (
            <div key={big} className="rounded-2xl bg-white/10 p-4 backdrop-blur md:p-5">
              <div className="text-xl font-black text-[#f2c29b] md:text-4xl">{big}</div>
              <div className="mt-1 text-xs leading-snug text-white/75 md:text-sm">{small}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutMe({ children }: { children: ReactNode }) {
  return (
    <section className="mt-16 overflow-hidden rounded-[32px] border border-[#f6dcc5] bg-[#fff8f1]">
      <div className="grid md:grid-cols-[220px_1fr]">
        <ResponsiveImage
          src="/tatyana-richmann-portret-chernyj.jpg"
          alt="Татьяна Ричманн, реклама для салонов красоты, клиник и спа"
          sizes="(min-width: 768px) 220px, 100vw"
          className="h-64 w-full object-cover object-top md:h-full"
        />
        <div className="p-6 md:p-8">
          <div className="text-xs font-bold uppercase tracking-widest text-[#c97d45]">Обо мне</div>
          <h2 className="mt-2 text-2xl font-black">Татьяна Ричманн</h2>
          <p className="mt-3 text-[16px] leading-7 text-gray-700">{children}</p>
        </div>
      </div>
    </section>
  );
}

export type CaseCard = { href: string; place: string; big: string; unit: string; text: string };

export function CaseCards({ cases }: { cases: CaseCard[] }) {
  return (
    <section className="mt-10">
      <div className="grid gap-4 md:grid-cols-2">
        {cases.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group flex flex-col rounded-[24px] border border-[#f6dcc5] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="text-xs font-bold uppercase tracking-widest text-gray-500">{c.place}</div>
            <div className="mt-3 text-3xl font-black text-[#c97d45]">{c.big}</div>
            <div className="text-sm font-semibold text-gray-800">{c.unit}</div>
            <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">{c.text}</p>
            <span className="mt-4 text-sm font-bold text-[#c97d45] group-hover:underline">Читать кейс →</span>
          </Link>
        ))}
      </div>
      <Link href="/cases" className="mt-5 inline-block text-sm font-bold text-[#c97d45] underline">
        Все кейсы
      </Link>
    </section>
  );
}

export function Sources({ items }: { items: string[] }) {
  return (
    <section className="mt-12 rounded-[24px] bg-gray-50 p-6">
      <h2 className="text-sm font-black uppercase tracking-widest text-gray-500">Источники цифр</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-[14px] leading-6 text-gray-600">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </section>
  );
}

export function articleJsonLd(o: { slug: string; title: string; description: string; hero: string; published: string; modified: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: o.title,
    description: o.description,
    image: [`${SITE_URL}${o.hero}`],
    datePublished: o.published,
    dateModified: o.modified,
    inLanguage: 'ru',
    mainEntityOfPage: `${SITE_URL}/blog/${o.slug}`,
    author: { '@type': 'Person', name: 'Татьяна Ричманн', url: `${SITE_URL}/about` },
    publisher: { '@type': 'Person', name: 'Татьяна Ричманн', url: SITE_URL },
  };
}

export function faqJsonLd(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Столбики по месяцам: base — ровный фон весь год, peak — сезонный всплеск.
export function MonthChart({
  title,
  months,
  legend,
  source,
}: {
  title: string;
  months: { m: string; base: number; peak?: number }[];
  legend: [string, string];
  source?: string;
}) {
  const max = Math.max(...months.map((x) => x.base + (x.peak ?? 0)));
  return (
    <figure className="mt-8 rounded-[28px] bg-[#1f1712] p-6 text-white md:p-7">
      <figcaption className="text-xs font-bold uppercase tracking-widest text-[#f2c29b]">{title}</figcaption>
      <div className="mt-6 flex h-48 items-end gap-1.5 md:gap-3">
        {months.map((x) => (
          <div key={x.m} className="flex h-full flex-1 flex-col items-center justify-end">
            {x.peak ? <div className="w-full rounded-t-lg bg-[#e8a16b]" style={{ height: `${(x.peak / max) * 160}px` }} /> : null}
            <div className={`w-full bg-white/45 ${x.peak ? '' : 'rounded-t-lg'}`} style={{ height: `${(x.base / max) * 160}px` }} />
            <div className="mt-2 text-[10px] font-semibold text-white/75 md:text-xs">{x.m}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-white/80">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-white/45" />
          {legend[0]}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-[#e8a16b]" />
          {legend[1]}
        </span>
      </div>
      {source && <p className="mt-4 text-xs text-white/60">{source}</p>}
    </figure>
  );
}
