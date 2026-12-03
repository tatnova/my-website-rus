import PartnerBanner from '@/components/PartnerBanner';
import AdSlot from '@/components/AdSlot';
import { ADSENSE, nichePartner } from '@/lib/partners';

// Низ кейса, под блоком «Кто ведёт рекламу» с кнопкой заявки: партнёрский сервис по нише кейса
// и блок Google AdSense. Ничего не показывает, пока в src/lib/partners.ts нет ссылок и номеров.
export default function CaseMonetization({ niches }: { niches: string[] }) {
  const partner = nichePartner(niches);
  return (
    <>
      {partner && <PartnerBanner partner={partner} place="case" />}
      <AdSlot slot={ADSENSE.caseSlot} />
    </>
  );
}
