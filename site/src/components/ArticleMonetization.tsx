import PartnerBanner from '@/components/PartnerBanner';
import AdSlot from '@/components/AdSlot';
import { ADSENSE, articlePartner } from '@/lib/partners';

// Низ статьи блога, под блоком «Кто ведёт рекламу» с кнопкой заявки: партнёрский сервис по теме
// статьи (список в src/lib/partners.ts) и блок Google AdSense. Пока ссылок и номеров нет, пусто.
export default function ArticleMonetization({ slug }: { slug: string }) {
  const partner = articlePartner(slug);
  return (
    <>
      {partner && <PartnerBanner partner={partner} place={`article:${slug}`} />}
      <AdSlot slot={ADSENSE.articleSlot} />
    </>
  );
}
