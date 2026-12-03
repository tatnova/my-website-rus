'use client';

import { useEffect, useRef, useState } from 'react';
import { ADSENSE } from '@/lib/partners';
import { CONSENT_CHANGE_EVENT } from '@/lib/consent-script';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    adsConsent?: { get: () => { analytics: boolean; marketing: boolean } };
  }
}

// Рекламный блок Google AdSense. Показывается только если:
//   - в src/lib/partners.ts вписаны номер издателя и номер блока;
//   - страница открыта на adsnew.org (на тестовых копиях рекламы нет);
//   - посетитель разрешил рекламные cookie (группа «Реклама» в окне cookie).
// Пока условия не выполнены, на странице нет ни скрипта Google, ни пустого места.
export default function AdSlot({ slot }: { slot: string }) {
  const [allowed, setAllowed] = useState(false);
  const pushed = useRef(false);

  useEffect(() => {
    if (!ADSENSE.client || !slot) return;
    if (!/(^|\.)adsnew\.org$/.test(window.location.hostname)) return;
    const check = () => setAllowed(!!window.adsConsent?.get().marketing);
    check();
    window.addEventListener(CONSENT_CHANGE_EVENT, check);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, check);
  }, [slot]);

  useEffect(() => {
    if (!allowed || pushed.current) return;
    pushed.current = true;
    if (!document.querySelector('script[data-adsense]')) {
      const s = document.createElement('script');
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE.client}`;
      s.setAttribute('data-adsense', '1');
      document.head.appendChild(s);
    }
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, [allowed]);

  if (!allowed) return null;
  return (
    <div className="not-prose mt-10 font-sans">
      <div className="mb-2 text-center text-xs uppercase tracking-widest text-gray-400">Реклама</div>
      {/* Место под рекламу задано заранее, чтобы текст не «прыгал» при загрузке. */}
      <ins
        className="adsbygoogle block min-h-[280px]"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE.client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
