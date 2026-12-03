'use client';

import { useState } from 'react';

// Калькулятор январской скидки в журнальном стиле: тонкие линии, цифра фирменным цветом, без тёмных панелей.

const BRAND = '#c97d45';
const ILS = 3.65;
const usd = (n: number) => (Number.isFinite(n) ? '$' + Math.round(n).toLocaleString('en-US') : '—');
const ils = (n: number) => (Number.isFinite(n) ? `${Math.round(n * ILS).toLocaleString('ru-RU')} ₪` : '—');

function Field({ label, value, suffix, onChange }: { label: string; value: number; suffix?: string; onChange: (v: number) => void }) {
  return (
    <label className="flex items-baseline justify-between gap-4 border-b border-gray-200 py-3 text-[17px]">
      <span className="text-gray-700">{label}</span>
      <span className="flex shrink-0 items-baseline gap-1">
        <input
          type="number"
          inputMode="decimal"
          min={0}
          value={Number.isFinite(value) ? value : ''}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-20 border-0 border-b border-gray-400 bg-transparent p-0 text-right text-[17px] font-semibold tabular-nums focus:border-gray-900 focus:outline-none focus:ring-0"
        />
        <span className="w-4 text-gray-500">{suffix}</span>
      </span>
    </label>
  );
}

/** Сколько салон отдаёт январской скидкой тем, кто пришёл бы и без неё. */
export function DiscountCalculator() {
  const [check, setCheck] = useState(99);
  const [discount, setDiscount] = useState(20);
  const [regulars, setRegulars] = useState(100);
  const lost = regulars * check * (discount / 100);
  const discounted = check * (1 - discount / 100);
  const extraVisits = discounted > 0 ? Math.ceil(lost / discounted) : NaN;
  return (
    <figure className="my-10">
      <div className="text-[15px] text-gray-500">Калькулятор: сколько стоит ваша январская скидка. Подставьте свои цифры</div>
      <div className="mt-2 border-t border-gray-400">
        <Field label="Средний чек" value={check} suffix="$" onChange={setCheck} />
        <Field label="Скидка" value={discount} suffix="%" onChange={setDiscount} />
        <Field label="Постоянных клиенток, которые пришли бы и без скидки" value={regulars} onChange={setRegulars} />
      </div>
      <div className="mt-6" aria-live="polite">
        <p className="mt-3 leading-[1.5]">
          <span className="mr-2 text-[1.6em] font-bold tabular-nums tracking-tight" style={{ color: BRAND }}>
            {usd(lost)}
          </span>
          отдаёт салон тем, кто пришёл бы и так (около {ils(lost)})
        </p>
        <p className="mt-3 leading-[1.5]">
          <span className="mr-2 text-[1.6em] font-bold tabular-nums tracking-tight" style={{ color: BRAND }}>
            +{Number.isFinite(extraVisits) ? extraVisits : '—'}
          </span>
          новых визитов по цене со скидкой нужно, чтобы только вернуть эти деньги
        </p>
        <p className="mt-4 text-[15px] leading-6 text-gray-500">Расчёт на ваших цифрах. Курс 1 $ = {ILS} ₪.</p>
      </div>
    </figure>
  );
}
