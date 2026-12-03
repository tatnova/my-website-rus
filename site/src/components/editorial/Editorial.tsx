/* eslint-disable @next/next/no-img-element -- гифки не проходят через ResponsiveImage */
import Link from 'next/link';
import ResponsiveImage from '@/components/ResponsiveImage';
import { getSettings } from '@/lib/content';

// Спокойный журнальный стиль статей и кейсов: белый фон, колонка ~700px, крупные цифры прямо в тексте,
// тонкие таблицы, цитаты с линией слева, подписи к фото мелким серым. Никаких плашек и карточек посреди текста.
// Как пользоваться — в docs/stil-statej.md.

export const BRAND = '#c97d45';
const MUTED = 'text-[15px] leading-6 text-gray-500';

/** Колонка статьи. Всё содержимое статьи кладётся внутрь. */
export function Column({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[700px] px-5 text-[19px] leading-[1.7] text-[#1a1a1a] ${className}`}>{children}</div>;
}

/** Шапка: рубрика и дата, H1, подзаголовок-лид. Обложка идёт отдельно через <Figure wide>. */
export function Header({
  kicker,
  date,
  dateLabel,
  title,
  lead,
}: {
  kicker: string;
  date: string;
  dateLabel: string;
  title: string;
  lead: React.ReactNode;
}) {
  return (
    <header className="pt-10 md:pt-16">
      <Link href="/blog" className="text-[15px] text-gray-500 no-underline hover:text-gray-900">
        ← Все статьи
      </Link>
      <div className="mt-8 text-[15px] text-gray-500">
        {kicker} · <time dateTime={date}>{dateLabel}</time>
      </div>
      <h1 className="mt-3 text-[34px] font-bold leading-[1.12] tracking-tight md:text-[48px]">{title}</h1>
      <p className="mt-5 text-[21px] leading-[1.55] text-gray-700 md:text-[23px]">{lead}</p>
    </header>
  );
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-16 scroll-mt-24 text-[28px] font-bold leading-tight tracking-tight md:text-[34px]">
      {children}
    </h2>
  );
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-5">{children}</p>;
}

/** Ключевая цифра крупно прямо в потоке текста, без фона и рамок. */
export function Big({ children }: { children: React.ReactNode }) {
  return <span className="mr-1 align-[-0.12em] text-[2.4em] font-bold leading-none tracking-tight" style={{ color: BRAND }}>{children}</span>;
}

/** Абзац, который начинается с крупной цифры. */
export function NumberLine({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <p className="mt-8 leading-[1.5]">
      <Big>{value}</Big> {children}
    </p>
  );
}

/** Слова клиентки или мастера: отступ, тонкая линия слева, курсив. */
export function Quote({ children, who }: { children: React.ReactNode; who?: string }) {
  return (
    <figure className="my-8 border-l-2 border-gray-300 pl-5">
      <blockquote className="text-[20px] italic leading-[1.6] text-gray-800">{children}</blockquote>
      {who && <figcaption className={`mt-2 ${MUTED}`}>{who}</figcaption>}
    </figure>
  );
}

/** Фото, скриншот или гифка с подписью мелким серым. wide — шире колонки текста (для обложки). */
export function Figure({
  src,
  alt,
  caption,
  wide = false,
  gif = false,
  priority = false,
  className = '',
}: {
  src: string;
  alt: string;
  caption?: React.ReactNode;
  wide?: boolean;
  gif?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const img = gif ? (
    <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full" />
  ) : (
    <ResponsiveImage priority={priority} src={src} alt={alt} sizes={wide ? '(min-width: 1024px) 960px, 100vw' : '(min-width: 768px) 700px, 100vw'} className={`w-full object-cover ${className}`} />
  );
  return (
    <figure className={wide ? 'relative left-1/2 my-10 w-screen max-w-[960px] -translate-x-1/2 px-0 md:px-5' : 'my-10'}>
      {img}
      {caption && <figcaption className={`mt-3 ${wide ? 'px-5 md:px-0' : ''} ${MUTED}`}>{caption}</figcaption>}
    </figure>
  );
}

/** Простая таблица: тонкие серые линии, без заливок. Если колонок больше двух, на телефоне строки идут списком. */
export function Table({
  head,
  rows,
  caption,
  stack = head.length > 2,
}: {
  head: string[];
  rows: React.ReactNode[][];
  caption?: React.ReactNode;
  /** Строки списком на телефоне. По умолчанию, если колонок больше двух; для коротких чисел ставьте false. */
  stack?: boolean;
}) {
  return (
    <figure className="my-10">
      <table className="w-full border-collapse text-left text-[16px] leading-6">
        <thead className={stack ? 'hidden md:table-header-group' : ''}>
          <tr className="border-b border-gray-400">
            {head.map((h) => (
              <th key={h} className="py-2 pr-4 align-bottom font-semibold text-gray-900">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`border-b border-gray-200 ${stack ? 'block py-3 md:table-row md:py-0' : ''}`}>
              {r.map((c, j) => (
                <td
                  key={j}
                  className={`align-top text-gray-700 ${stack ? `block py-0.5 md:table-cell md:py-3 md:pr-4 ${j === 0 ? 'font-semibold text-gray-900 md:font-normal md:text-gray-700' : ''}` : 'py-3 pr-4'}`}
                >
                  {stack && j > 0 && <span className="text-gray-500 md:hidden">{head[j]}: </span>}
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && <figcaption className={`mt-3 ${MUTED}`}>{caption}</figcaption>}
    </figure>
  );
}

/** Горизонтальные столбцы: один фирменный цвет для главного, серый для остального. Только реальные данные. */
export function Bars({
  items,
  caption,
  format = (v: number) => `${v}%`,
}: {
  items: { label: string; value: number; accent?: boolean; note?: string }[];
  caption: React.ReactNode;
  format?: (v: number) => string;
}) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <figure className="my-10">
      <div className="space-y-4">
        {items.map((i) => (
          <div key={i.label}>
            <div className="flex items-baseline justify-between gap-4 text-[16px]">
              <span className="text-gray-700">{i.label}</span>
              <span className="font-semibold tabular-nums" style={{ color: i.accent ? BRAND : '#4b5563' }}>
                {i.note ?? format(i.value)}
              </span>
            </div>
            <div className="mt-1.5 h-2 bg-gray-100">
              <div className="h-2" style={{ width: `${Math.max(2, (i.value / max) * 100)}%`, background: i.accent ? BRAND : '#b8b8b8' }} />
            </div>
          </div>
        ))}
      </div>
      <figcaption className={`mt-4 ${MUTED}`}>{caption}</figcaption>
    </figure>
  );
}

/** Нумерованный список шагов без карточек. */
export function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="mt-6 list-none space-y-5 p-0">
      {items.map(([t, d], i) => (
        <li key={t} className="grid grid-cols-[2.2rem_1fr]">
          <span className="font-semibold tabular-nums" style={{ color: BRAND }}>
            {i + 1}.
          </span>
          <span>
            <strong className="font-semibold">{t}</strong> {d}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Чек-лист с обычными галочками, без подсчёта и заливок. */
export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 list-none space-y-3 p-0">
      {items.map((t) => (
        <li key={t}>
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" className="mt-[0.45em] h-4 w-4 shrink-0 accent-[#c97d45]" />
            <span>{t}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

/** Частые вопросы: тонкие линии, раскрываются по клику. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mt-6 border-t border-gray-200">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-gray-200 py-4">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <h3 className="text-[19px] font-semibold leading-snug">{f.q}</h3>
            <span className="text-gray-400 transition group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-[17px] leading-7 text-gray-700">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Конец статьи: кто пишет и одна кнопка WhatsApp с готовым текстом по названию статьи. */
export function EndCta({ title, about, message }: { title: string; about?: string; /** Свой текст для WhatsApp, например для кейса */ message?: string }) {
  const s = getSettings();
  const wa = `https://wa.me/${s.whatsapp_phone}?text=${encodeURIComponent(message ?? `Здравствуйте! Прочитала статью «${title}». Моя ниша и город: `)}`;
  return (
    <section className="mt-16 border-t border-gray-200 pt-8">
      <div className="flex items-center gap-4">
        <ResponsiveImage
          src="/tatyana-richmann-portret-chernyj.jpg"
          alt="Татьяна Ричманн"
          sizes="64px"
          className="h-16 w-16 shrink-0 rounded-full object-cover object-top"
        />
        <div className="text-[16px] leading-6">
          <div className="font-semibold">Татьяна Ричманн</div>
          <div className="text-gray-500">
            Реклама для салонов красоты, клиник и спа в Израиле, США и Канаде ·{' '}
            <Link href="/about" className="text-gray-500 underline hover:text-gray-900">
              обо мне
            </Link>
          </div>
        </div>
      </div>
      {about && <p className="mt-5 text-[18px] leading-[1.65] text-gray-800">{about}</p>}
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-block rounded-full bg-[#1a8f4c] px-6 py-3 text-[16px] font-semibold text-white no-underline hover:bg-[#157a40]"
      >
        Написать в WhatsApp
      </a>
      <a href={`https://t.me/${s.telegram_username}`} target="_blank" rel="noreferrer" className="ml-4 text-[15px] text-gray-500 underline hover:text-gray-900">
        или в Telegram
      </a>
    </section>
  );
}
