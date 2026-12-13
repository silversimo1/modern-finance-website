import { useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { formatCurrency, formatCompactCurrency } from '@/lib/format';
import { CurrencyInput, NumberInput, ResultCard } from '@/components/Inputs';
import { AreaChart } from '@/components/AreaChart';

interface YearPoint {
  year: number;
  balance: number;
  contributed: number;
}

function projectGrowth(
  principal: number,
  monthly: number,
  annualRate: number,
  years: number,
  compoundsPerYear: number
): YearPoint[] {
  const rate = annualRate / 100 / compoundsPerYear;
  const points: YearPoint[] = [];
  let balance = principal;
  let contributed = principal;
  points.push({ year: 0, balance, contributed });

  for (let y = 1; y <= years; y++) {
    const periods = compoundsPerYear;
    for (let p = 0; p < periods; p++) {
      balance = balance * (1 + rate) + monthly;
      contributed += monthly;
    }
    points.push({ year: y, balance, contributed });
  }
  return points;
}

const COMPOUND_OPTIONS = [
  { label: 'Annually', value: 1 },
  { label: 'Quarterly', value: 4 },
  { label: 'Monthly', value: 12 },
  { label: 'Daily', value: 365 },
];

export function CompoundInterestPage() {
  useSeo({
    title: 'Compound Interest Calculator — See How Your Money Grows | FinCalc',
    description:
      'Free compound interest calculator with contributions, chart, and yearly breakdown. See how regular deposits and compounding grow your savings over time.',
    path: '/compound-interest',
  });

  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(250);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(20);
  const [compoundsPerYear, setCompoundsPerYear] = useState(12);

  const { points, final, contributed, interest, interestShare } = useMemo(
    () => {
      const pts = projectGrowth(principal, monthly, rate, Math.max(years, 1), compoundsPerYear);
      const f = pts[pts.length - 1].balance;
      const c = pts[pts.length - 1].contributed;
      return {
        points: pts,
        final: f,
        contributed: c,
        interest: f - c,
        interestShare: f > 0 ? (f - c) / f : 0,
      };
    },
    [principal, monthly, rate, years, compoundsPerYear]
  );

  const recentYears = points.slice(-8).reverse();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="section-eyebrow">Savings & investing</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Compound Interest Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Enter your starting amount, regular contributions, and expected return to see how
          compounding grows your money year by year.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="card p-6 lg:col-span-2" aria-label="Calculator inputs">
          <div className="space-y-6">
            <CurrencyInput
              label="Starting balance"
              value={principal}
              onChange={setPrincipal}
              min={0}
              max={250000}
              step={500}
            />
            <CurrencyInput
              label="Monthly contribution"
              value={monthly}
              onChange={setMonthly}
              min={0}
              max={5000}
              step={25}
            />
            <NumberInput
              label="Annual interest rate"
              value={rate}
              onChange={setRate}
              min={0}
              max={20}
              step={0.1}
              suffix="%"
            />
            <NumberInput
              label="Time to grow"
              value={years}
              onChange={setYears}
              min={1}
              max={50}
              step={1}
              suffix=" yrs"
            />

            <div>
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Compounding frequency
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {COMPOUND_OPTIONS.map((o) => (
                  <button
                    key={o.value}
                    onClick={() => setCompoundsPerYear(o.value)}
                    aria-pressed={compoundsPerYear === o.value}
                    className={`choice-tile ${
                      compoundsPerYear === o.value ? 'choice-tile-active' : ''
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6 lg:col-span-3" aria-label="Results">
          <div className="grid gap-4 sm:grid-cols-3">
            <ResultCard label="Future value" value={formatCurrency(final)} accent />
            <ResultCard label="Total contributed" value={formatCurrency(contributed)} />
            <ResultCard label="Interest earned" value={formatCurrency(interest)} />
          </div>

          <div className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Growth over time</h2>
              <span className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                <TrendingUp size={14} />
                {formatPercent(interestShare)} from interest
              </span>
            </div>
            <AreaChart
              data={points.map((p) => p.balance)}
              series={[
                {
                  key: 'balance',
                  values: points.map((p) => p.balance),
                  color: 'stroke-brand-500',
                },
                {
                  key: 'contributed',
                  values: points.map((p) => p.contributed),
                  color: 'stroke-amber-500',
                },
              ]}
              labels={[
                { label: 'Balance', color: 'bg-brand-500' },
                { label: 'Contributions', color: 'bg-amber-500' },
              ]}
              formatValue={formatCompactCurrency}
            />
          </div>

          <div className="card overflow-hidden">
            <h2 className="border-b border-slate-200 px-6 py-4 font-display text-lg font-semibold dark:border-slate-800">
              Yearly breakdown
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="px-6 py-3 font-medium">Year</th>
                    <th className="px-6 py-3 font-medium">Balance</th>
                    <th className="px-6 py-3 font-medium">Contributed</th>
                    <th className="px-6 py-3 font-medium">Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {recentYears.map((p) => (
                    <tr
                      key={p.year}
                      className="border-b border-slate-100 transition-colors duration-100 last:border-0 hover:bg-slate-50 dark:border-slate-800/60 dark:hover:bg-slate-800/40"
                    >
                      <td className="px-6 py-3 font-medium">
                        {p.year === 0 ? 'Start' : `Year ${p.year}`}
                      </td>
                      <td className="px-6 py-3 tabular-nums">{formatCurrency(p.balance)}</td>
                      <td className="px-6 py-3 tabular-nums text-slate-500 dark:text-slate-400">
                        {formatCurrency(p.contributed)}
                      </td>
                      <td className="px-6 py-3 tabular-nums text-brand-600 dark:text-brand-400">
                        {formatCurrency(p.balance - p.contributed)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function formatPercent(v: number): string {
  return new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 0 }).format(v);
}
