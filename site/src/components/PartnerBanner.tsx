'use client';

import type { Partner } from '@/lib/partners';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Баннер партнёрского сервиса. Ссылка помечена rel="sponsored", как просит Google, а рядом
// честная пометка о партнёрстве. Клик уходит в GA4 отдельным событием affiliate_click:
// это не заявка и не конверсия для рекламы.
export default function PartnerBanner({ partner, place }: { partner: Partner; place: string }) {
  return (
    <aside className="not-prose mt-10 rounded-3xl border border-[#f6dcc5] bg-white p-6 font-sans shadow-sm md:p-8">
      <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Полезный сервис</div>
      <p className="mt-2 text-xl font-black text-gray-900">{partner.title}</p>
      <p className="mt-3 text-[16px] leading-7 text-gray-700">{partner.text}</p>
      <a
        href={partner.url}
        target="_blank"
        rel="sponsored noopener"
        onClick={() => window.gtag?.('event', 'affiliate_click', { partner: partner.id, place })}
        className="mt-5 inline-block rounded-full border border-[#e8a16b] px-5 py-3 text-sm font-bold text-[#a35f2c] no-underline hover:bg-[#fff1e4]"
      >
        {partner.button} →
      </a>
      <p className="mt-4 text-xs leading-5 text-gray-400">
        Партнёрская ссылка: если вы оформите подписку, я получу вознаграждение. Для вас цена не меняется.
      </p>
    </aside>
  );
}
