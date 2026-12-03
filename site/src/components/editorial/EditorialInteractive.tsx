'use client';

import { useState } from 'react';
const BRAND = '#c97d45';

// Интерактивные части статей в журнальном стиле: готовый текст с кнопкой «Скопировать» и простые калькуляторы.
// Без плашек, заливок и тёмных панелей: тонкие линии, крупная цифра фирменным цветом.

async function copyText(text: string) {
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
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await copyText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1800);
      }}
      className="text-[15px] text-gray-500 underline decoration-1 underline-offset-2 hover:text-gray-900"
    >
      {done ? 'Скопировано' : label}
    </button>
  );
}

export type TemplateText = { n: number; title: string; when?: string; ru: string; en?: string };

/** Готовый текст сообщения: номер и заголовок, текст с линией слева, английская версия серым, ссылки «Скопировать». */
export function Template({ t }: { t: TemplateText }) {
  return (
    <div className="mt-10">
      <h3 className="text-[19px] font-semibold leading-snug">
        <span className="tabular-nums" style={{ color: BRAND }}>
          {t.n}.
        </span>{' '}
        {t.title}
      </h3>
      {t.when && <div className="mt-1 text-[15px] text-gray-500">{t.when}</div>}
      <p className="mt-3 whitespace-pre-line border-l-2 border-gray-300 pl-5 text-[18px] leading-[1.65] text-gray-800">{t.ru}</p>
      {t.en && <p className="mt-3 whitespace-pre-line border-l-2 border-gray-200 pl-5 text-[16px] leading-[1.6] text-gray-500" lang="en">{t.en}</p>}
      <div className="mt-2 flex gap-5 pl-5">
        <CopyButton text={t.ru} label="Скопировать" />
        {t.en && <CopyButton text={t.en} label="Copy in English" />}
      </div>
    </div>
  );
}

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

function Result({ items, note }: { items: [string, string][]; note: string }) {
  return (
    <div className="mt-6">
      {items.map(([big, text]) => (
        <p key={text} className="mt-3 leading-[1.5]">
          <span className="mr-2 text-[1.6em] font-bold tabular-nums tracking-tight" style={{ color: BRAND }}>
            {big}
          </span>
          {text}
        </p>
      ))}
      <p className="mt-4 text-[15px] leading-6 text-gray-500">{note}</p>
    </div>
  );
}

function Calc({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="my-10">
      <div className="text-[15px] text-gray-500">{title}. Подставьте свои цифры</div>
      <div className="mt-2 border-t border-gray-400">{children}</div>
    </figure>
  );
}

const usd = (n: number) => (Number.isFinite(n) ? '$' + Math.round(n).toLocaleString('ru-RU') : '—');

/** Сколько стоят неявки: записи в неделю × доля неявок × средний чек × 52 недели. */
export function NoShowCalculator() {
  const [visits, setVisits] = useState(25);
  const [rate, setRate] = useState(4);
  const [check, setCheck] = useState(120);
  const week = (visits * rate * check) / 100;
  const year = week * 52;
  return (
    <Calc title="Калькулятор: сколько стоят неявки">
      <Field label="Записей в неделю" value={visits} onChange={setVisits} />
      <Field label="Доля неявок" value={rate} suffix="%" onChange={setRate} />
      <Field label="Средний чек" value={check} suffix="$" onChange={setCheck} />
      <Result
        items={[
          [usd(week), 'теряете в неделю'],
          [usd(year), 'теряете за год'],
          [usd(year * 0.29), 'можно сохранить за год, если отмен и неявок станет на 29% меньше'],
        ]}
        note="Расчёт: записи × доля неявок × средний чек × 52 недели. −29%: столько отмен и неявок меньше у салонов с полной оплатой при записи, данные Kitomba."
      />
    </Calc>
  );
}

/** Сколько стоит одна новая клиентка: цена обращения / доля записей / доля пришедших. */
export function ClientCostCalculator() {
  const [lead, setLead] = useState(50);
  const [book, setBook] = useState(25);
  const [show, setShow] = useState(90);
  const [check, setCheck] = useState(150);
  const [ret, setRet] = useState(45);
  const [visits, setVisits] = useState(6);
  const client = lead / ((book / 100) * (show / 100));
  const yearRevenue = check + (ret / 100) * Math.max(0, visits - 1) * check;
  return (
    <Calc title="Калькулятор: сколько стоит одна новая клиентка">
      <Field label="Цена обращения" value={lead} suffix="$" onChange={setLead} />
      <Field label="Обращений становятся записью" value={book} suffix="%" onChange={setBook} />
      <Field label="Записавшихся приходят" value={show} suffix="%" onChange={setShow} />
      <Field label="Средний чек" value={check} suffix="$" onChange={setCheck} />
      <Field label="Новых клиенток возвращаются" value={ret} suffix="%" onChange={setRet} />
      <Field label="Визитов в год у постоянной" value={visits} onChange={setVisits} />
      <Result
        items={[
          [usd(client), 'стоит одна пришедшая клиентка'],
          [usd(yearRevenue), 'выручка с неё за год с учётом возвратов'],
          [Number.isFinite(yearRevenue / client) ? '$' + (yearRevenue / client).toFixed(1).replace('.', ',') : '—', 'выручки на каждый $1 рекламы за год'],
        ]}
        note="По умолчанию: $50 за обращение (медиана бьюти по WordStream, 2026) и 45% возвратов (средний салон по Boulevard). Остальное подставьте своё."
      />
    </Calc>
  );
}

/** Сколько денег теряется в переписке: обращения × (целевая доля − текущая) × чек. */
export function ChatLossCalculator() {
  const [leads, setLeads] = useState(100);
  const [now, setNow] = useState(20);
  const [target, setTarget] = useState(30);
  const [check, setCheck] = useState(150);
  const extra = Math.max(0, (leads * (target - now)) / 100);
  return (
    <Calc title="Калькулятор: сколько денег теряется в переписке">
      <Field label="Обращений в месяц" value={leads} onChange={setLeads} />
      <Field label="Сейчас записываются" value={now} suffix="%" onChange={setNow} />
      <Field label="Могли бы записываться" value={target} suffix="%" onChange={setTarget} />
      <Field label="Средний чек" value={check} suffix="$" onChange={setCheck} />
      <Result
        items={[
          ['+' + Math.round(extra), 'записей в месяц без лишней рекламы'],
          [usd(extra * check), 'выручки в месяц'],
          [usd(extra * check * 12), 'выручки за год'],
        ]}
        note="Расчёт: обращения × разница в доле записей × средний чек. 20% и 30% это пример, свою долю посчитайте по аудиту переписки выше."
      />
    </Calc>
  );
}
