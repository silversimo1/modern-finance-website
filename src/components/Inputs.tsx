import { useId } from 'react';

interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  slider?: boolean;
}

export function CurrencyInput({
  label,
  value,
  onChange,
  min = 0,
  max = 100000,
  step = 100,
  prefix = '$',
  suffix,
  slider = true,
}: CurrencyInputProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="flex items-center rounded-lg border border-slate-300 bg-white transition-colors duration-150 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/25 dark:border-slate-700 dark:bg-slate-950">
        <span className="pl-3.5 text-sm text-slate-400 dark:text-slate-500">{prefix}</span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          value={value.toLocaleString('en-US')}
          onChange={(e) => {
            const n = parseFloat(e.target.value.replace(/[^0-9.]/g, ''));
            onChange(Number.isFinite(n) ? Math.max(n, 0) : 0);
          }}
          className="w-full bg-transparent py-2.5 text-slate-900 outline-none dark:text-slate-100"
        />
        {suffix && (
          <span className="pr-3.5 text-sm text-slate-400 dark:text-slate-500">{suffix}</span>
        )}
      </div>
      {slider && (
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={Math.min(Math.max(value, min), max)}
          onChange={(e) => onChange(Number(e.target.value))}
          className="mt-2.5"
          aria-label={`${label} slider`}
        />
      )}
    </div>
  );
}

interface NumberInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}

export function NumberInput({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 0.5,
  suffix = '%',
}: NumberInputProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="flex items-center rounded-lg border border-slate-300 bg-white transition-colors duration-150 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/25 dark:border-slate-700 dark:bg-slate-950">
        <input
          id={id}
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const n = parseFloat(e.target.value);
            onChange(Number.isFinite(n) ? n : 0);
          }}
          className="w-full bg-transparent py-2.5 pl-3.5 text-slate-900 outline-none dark:text-slate-100"
        />
        {suffix && (
          <span className="pr-3.5 text-sm text-slate-400 dark:text-slate-500">{suffix}</span>
        )}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2.5"
        aria-label={`${label} slider`}
      />
    </div>
  );
}

interface ResultCardProps {
  label: string;
  value: string;
  sub?: string;
  accent?: boolean;
}

export function ResultCard({ label, value, sub, accent = false }: ResultCardProps) {
  return (
    <div
      className={`rounded-2xl p-5 transition-colors duration-300 ${
        accent
          ? 'bg-ink-900 text-white'
          : 'bg-slate-100 text-ink-900 dark:bg-slate-800/60 dark:text-slate-100'
      }`}
    >
      <p className={`text-xs font-bold uppercase tracking-wide ${accent ? 'text-brand-300' : 'text-slate-500 dark:text-slate-400'}`}>
        {label}
      </p>
      <p className="mt-1.5 font-display text-2xl font-bold tabular-nums sm:text-3xl">{value}</p>
      {sub && (
        <p className={`mt-1 text-sm ${accent ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>{sub}</p>
      )}
    </div>
  );
}
