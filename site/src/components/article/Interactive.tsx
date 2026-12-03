'use client';

import { useState } from 'react';

// Интерактивные блоки статей: шаблоны с кнопкой «Скопировать», чек-лист, калькулятор неявок.

export type Template = { n: number; title: string; when?: string; ru: string; en?: string };

export function CopyTemplate({ t }: { t: Template }) {
  const [lang, setLang] = useState<'ru' | 'en'>('ru');
  const [copied, setCopied] = useState(false);
  const text = lang === 'en' && t.en ? t.en : t.ru;

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="mt-6 rounded-[24px] border border-[#f6dcc5] bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8a16b] text-base font-black text-white">{t.n}</span>
          <div>
            <div className="text-lg font-black leading-6 text-gray-900">{t.title}</div>
            {t.when && <div className="text-sm font-semibold text-gray-500">{t.when}</div>}
          </div>
        </div>
        {t.en && (
          <div className="flex rounded-full bg-[#fff1e4] p-1 text-xs font-bold">
            {(['ru', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1 transition ${lang === l ? 'bg-white text-[#c97d45] shadow-sm' : 'text-gray-500'}`}
              >
                {l === 'ru' ? 'RU' : 'EN'}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-4 whitespace-pre-line rounded-2xl bg-[#fff8f1] px-5 py-4 text-[17px] leading-7 text-gray-800">{text}</p>
      <button
        type="button"
        onClick={copy}
        className="mt-4 rounded-full bg-[#1f1712] px-5 py-2 text-sm font-bold text-white transition hover:bg-[#c97d45]"
      >
        {copied ? 'Скопировано ✓' : 'Скопировать текст'}
      </button>
    </div>
  );
}

export function Checklist({ items, doneLabel = 'Всё готово 🎉' }: { items: string[]; doneLabel?: string }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const count = done.filter(Boolean).length;
  const pct = Math.round((count / items.length) * 100);

  return (
    <div className="mt-8 rounded-[28px] border border-[#f6dcc5] bg-white p-5 shadow-sm md:p-7">
      <div className="flex items-center justify-between text-sm font-bold">
        <span className="text-gray-600">
          Готово {count} из {items.length}
        </span>
        <span className="text-[#c97d45]">{count === items.length ? doneLabel : `${pct}%`}</span>
      </div>
      <div className="mt-2 h-3 rounded-full bg-[#fff1e4]">
        <div className="h-3 rounded-full bg-[#e8a16b] transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      <ul className="mt-5 space-y-2">
        {items.map((item, i) => (
          <li key={item}>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl p-3 transition hover:bg-[#fff8f1]">
              <input
                type="checkbox"
                checked={done[i]}
                onChange={() => setDone((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                className="mt-1 h-5 w-5 shrink-0 accent-[#e8a16b]"
              />
              <span className={`text-[16px] leading-7 ${done[i] ? 'text-gray-400 line-through' : 'text-gray-800'}`}>{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between text-sm font-semibold text-white/80">
        <span>{label}</span>
        <span className="text-lg font-black text-[#f2c29b]">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[#e8a16b]"
      />
    </label>
  );
}

const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

// Сколько стоят неявки: записи в неделю × доля неявок × средний чек × 52 недели.
export function NoShowCalculator() {
  const [visits, setVisits] = useState(25);
  const [rate, setRate] = useState(4);
  const [check, setCheck] = useState(120);
  const week = (visits * rate * check) / 100;
  const year = week * 52;
  // Kitomba: при полной оплате при записи отмен и неявок на 29% меньше.
  const saved = year * 0.29;

  return (
    <div className="mt-8 rounded-[28px] bg-[#1f1712] p-6 text-white md:p-8">
      <div className="text-xs font-bold uppercase tracking-widest text-[#f2c29b]">Калькулятор: сколько стоят неявки</div>
      <div className="mt-6 grid gap-6">
        <Range label="Записей в неделю" value={visits} min={5} max={200} step={5} suffix="" onChange={setVisits} />
        <Range label="Доля неявок" value={rate} min={1} max={20} step={1} suffix="%" onChange={setRate} />
        <Range label="Средний чек" value={check} min={30} max={600} step={10} suffix=" $" onChange={setCheck} />
      </div>
      <div className="mt-8 grid grid-cols-3 gap-3">
        {[
          [fmt(week), 'теряете в неделю'],
          [fmt(year), 'теряете за год'],
          [fmt(saved), 'можно сохранить с предоплатой (−29%)'],
        ].map(([big, small]) => (
          <div key={small} className="rounded-2xl bg-white/10 p-4">
            <div className="text-xl font-black text-[#f2c29b] md:text-3xl">{big}</div>
            <div className="mt-1 text-xs leading-snug text-white/75 md:text-sm">{small}</div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs text-white/60">
        Расчёт: записи × доля неявок × средний чек × 52 недели. −29%: салоны с полной оплатой при записи по данным Kitomba.
      </p>
    </div>
  );
}
