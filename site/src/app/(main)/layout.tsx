
import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { TrackingBanner, TrackingHead } from "@/components/Tracking";
import { SITE_URL } from "@/lib/site";
import { geistSans } from "@/lib/fonts";
import "../globals.css";
import { ADSENSE } from "@/lib/partners";

const IMPACT_SITE_VERIFICATION = "81b46f5a-b802-42a7-9e73-0fc545e8e2e5";


const SITE_NAME = "Татьяна Ричманн";
const SITE_DESCRIPTION =
  "Таргетированная реклама в Instagram, Facebook и TikTok для массажистов, косметологов и салонов красоты в Израиле, США и Канаде. Кейсы с цифрами.";
const SOCIAL_PROFILES = [
  "https://www.instagram.com/ads_target_pr/",
  "https://www.facebook.com/newadstarget",
  "https://www.tiktok.com/@tatyana.ads",
  "https://www.threads.net/@ads_target_pr",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" даёт каждой странице canonical на её собственный адрес.
  alternates: { canonical: "./" },
  title: {
    default: "Реклама для бьюти-бизнеса в Израиле, США и Канаде — Татьяна Ричманн",
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  // Подтверждение сайта в Google AdSense (номер издателя). Сам скрипт рекламы этот тег не загружает.
  other: { "google-adsense-account": ADSENSE.client },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: SITE_NAME,
    images: ["/beauty-business-marketing-specialist.jpg"],
  },
};

// Кто и что: данные для поисковиков и ИИ-поиска. Должны совпадать с текстом на сайте.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      jobTitle: "Специалист по таргетированной рекламе для бьюти-бизнеса",
      url: SITE_URL,
      image: `${SITE_URL}/beauty-business-marketing-specialist.jpg`,
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${SITE_NAME} — реклама для бьюти-бизнеса`,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}/beauty-business-marketing-specialist.jpg`,
      telephone: "+972552468903",
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: [
        { "@type": "Country", name: "Израиль" },
        { "@type": "Country", name: "США" },
        { "@type": "Country", name: "Канада" },
      ],
      availableLanguage: "ru",
      sameAs: SOCIAL_PROFILES,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <TrackingHead />
        {/* Подтверждение сайта в партнёрской сети Impact (Canva, Freepik, Wix, CapCut).
            Impact ищет атрибут value, поэтому он стоит рядом с обычным content. */}
        <meta
          name="impact-site-verification"
          content={IMPACT_SITE_VERIFICATION}
          {...({ value: IMPACT_SITE_VERIFICATION } as Record<string, string>)}
        />

        <SiteShell>{children}</SiteShell>
        <TrackingBanner />
      </body>
    </html>
  );
}