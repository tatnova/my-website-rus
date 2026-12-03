import Link from 'next/link';
import ResponsiveImage from '@/components/ResponsiveImage';
import { getSettings } from '@/lib/content';

// Блок «Кто ведёт рекламу» внизу каждого кейса и статьи: кто я, ссылка на «Обо мне» и как со мной связаться.
// message — готовый текст для WhatsApp, чтобы в переписке было видно, с какой страницы пришёл человек.
export default function AuthorBox({ message, text }: { message: string; text?: string }) {
  const s = getSettings();
  const wa = `https://wa.me/${s.whatsapp_phone}?text=${encodeURIComponent(message)}`;
  const tg = `https://t.me/${s.telegram_username}`;
  return (
    <section className="not-prose mt-16 overflow-hidden rounded-[32px] border border-[#f6dcc5] bg-[#fff8f1] font-sans">
      <div className="grid md:grid-cols-[220px_1fr]">
        <ResponsiveImage
          src="/tatyana-richmann-portret-chernyj.jpg"
          alt="Татьяна Ричманн, реклама для салонов красоты, клиник и спа"
          sizes="(min-width: 768px) 220px, 100vw"
          className="h-64 w-full object-cover object-top md:h-full"
        />
        <div className="p-6 md:p-8">
          <div className="text-xs font-bold uppercase tracking-widest text-[#c97d45]">Кто ведёт рекламу</div>
          <p className="mt-2 text-2xl font-black text-gray-900">Татьяна Ричманн</p>
          <p className="mt-3 text-[16px] leading-7 text-gray-700">
            {text ||
              'Настраиваю рекламу и путь клиентки для салонов красоты, клиник косметологии, спа, массажа и парикмахерских: от объявления до записи. Работаю с Израилем, США и Канадой.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noreferrer" className="rounded-full bg-[#1a8f4c] px-5 py-3 text-sm font-bold text-white no-underline">
              Написать в WhatsApp
            </a>
            <a href={tg} target="_blank" rel="noreferrer" className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-gray-900 no-underline">
              Telegram
            </a>
            <Link href="/about" className="px-2 py-3 text-sm font-bold text-[#a35f2c] underline">
              Подробнее обо мне →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
