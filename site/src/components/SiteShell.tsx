'use client';

import { usePathname } from 'next/navigation';
import SiteNav from '@/components/SiteNav';
import Link from 'next/link';
import { CookieSettingsLink } from '@/components/CookieConsent';

const sectionLinks = [
  { label: 'Услуги', href: '/services' },
  { label: 'Кейсы', href: '/cases' },
  { label: 'Отзывы', href: '/reviews' },
  { label: 'Обо мне', href: '/about' },
  { label: 'Вопросы и ответы', href: '/faq' },
  { label: 'Статьи', href: '/blog' },
  { label: 'Контакты', href: '/contact' },
];

// WhatsApp и Telegram здесь нет: они уже есть кнопками в блоке «Готовы обсудить проект?» выше.
const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/ads_target_pr/' },
  { label: 'Facebook', href: 'https://www.facebook.com/newadstarget' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@tatyana.ads' },
  { label: 'Threads', href: 'https://www.threads.net/@ads_target_pr' },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === '/') {
    return <>{children}</>;
  }

  // В статьях блога и кейсах своя кнопка WhatsApp в конце текста, поэтому в подвале её не повторяем.
  const isArticle = /^(\/en)?\/(blog|cases)\/[^/]+\/?$/.test(pathname ?? '');

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <SiteNav />

      <div className="pt-[58px] md:pt-[68px]">{children}</div>

      <footer className="border-t border-gray-100 bg-white px-5 py-10 text-center">
        <div className="mx-auto max-w-4xl">
          {!isArticle && (
          <>
          <h2 className="text-2xl font-black md:text-4xl">
            Готовы обсудить проект?
          </h2>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/972552468903"
              data-wa="page"
              target="_blank"
              className="rounded-full bg-black px-6 py-3 text-sm font-bold text-white"
            >
              WhatsApp
            </a>
            <a
              href="https://t.me/mailovaja"
              target="_blank"
              className="rounded-full border border-gray-300 px-6 py-3 text-sm font-bold"
            >
              Telegram
            </a>
          </div>
          </>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} target="_blank" className="hover:text-black">
                {item.label}
              </a>
            ))}
          </div>

          <nav aria-label="Разделы сайта" className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-gray-600">
            {sectionLinks.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-black">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-gray-400">
            <a href="/privacy-policy" className="underline hover:text-black">
              Политика конфиденциальности
            </a>
            <CookieSettingsLink className="underline hover:text-black" />
          </div>

          <div className="mt-8 text-[10px] uppercase tracking-[0.3em] text-gray-300">
            © 2026 Татьяна Ричманн
          </div>
        </div>
      </footer>
    </div>
  );
}