import { useMemo, useState } from 'react';
import { formatCurrency } from '@/lib/format';
import { useSeo, faqJsonLd } from '@/lib/seo';
import { CurrencyInput, ResultCard } from '@/components/Inputs';
import { CalculatorLayout } from '@/components/CalculatorLayout';
import { FaqSection } from '@/components/FaqSection';
import { RelatedLinks } from '@/components/RelatedLinks';
import { NewsletterSignup } from '@/components/NewsletterSignup';

interface AssetRow {
  label: string;
  value: number;
  kind: 'asset' | 'debt';
}

const FAQS = [
  {
    q: 'What counts as net worth?',
    a: 'Net worth is everything you own (cash, investments, retirement accounts, home value, vehicles) minus everything you owe (mortgage, student loans, credit cards, car loans, personal loans). It is the single best snapshot of your overall financial position.',
  },
  {
    q: 'Should my home count as an asset?',
    a: 'Yes — include its market value as an asset and the remaining mortgage as a debt. Some planners exclude the home when measuring retirement readiness, since you live in it, but for a general net worth snapshot it belongs in.',
  },
  {
    q: 'What is a good net worth for my age?',
    a: 'A common benchmark comes from The Millionaire Next Door: multiply your age by your gross income and divide by 10. By 40, aiming for roughly 2-3x your annual income saved is a solid target. Note the median American household has far less — benchmarks vary widely by age, income, and location.',
  },
  {
    q: 'How often should I calculate my net worth?',
    a: 'Quarterly is the sweet spot. Monthly is too noisy (market swings), yearly misses drift. Track the trend, not a single number — the direction matters more than any one reading.',
  },
];

const RELATED = [
  { to: '/debt-payoff' as const, title: 'Debt Payoff Calculator', description: 'Snowball vs avalanche, payoff dates, and the interest you can avoid by paying extra.' },
  { to: '/investment' as const, title: 'Investment Calculator', description: 'Turn today\u2019s savings into tomorrow\u2019s net worth with projected portfolio growth.' },
  { to: '/savings' as const, title: 'Savings Calculator', description: 'Set a goal and a timeline — find the monthly amount that gets you there.' },
];

export function NetWorthPage() {
  useSeo({
    title: 'Net Worth Calculator — Assets Minus Debts | FinCalc',
    description:
      'Free net worth calculator. Add up your assets and debts to see your true net worth, debt-to-asset ratio, and how your snapshot compares to common benchmarks.',
    path: '/net-worth',
    jsonLd: [
      faqJsonLd(FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Net Worth Calculator',
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  });

  const [rows, setRows] = useState<AssetRow[]>([
    { label: 'Cash & savings', value: 15000, kind: 'asset' },
    { label: 'Investments', value: 60000, kind: 'asset' },
    { label: 'Retirement accounts', value: 45000, kind: 'asset' },
    { label: 'Home / real estate', value: 0, kind: 'asset' },
    { label: 'Vehicle(s)', value: 12000, kind: 'asset' },
    { label: 'Mortgage', value: 0, kind: 'debt' },
    { label: 'Student loans', value: 0, kind: 'debt' },
    { label: 'Credit cards', value: 3000, kind: 'debt' },
    { label: 'Car loans', value: 8000, kind: 'debt' },
    { label: 'Other debt', value: 0, kind: 'debt' },
  ]);

  const { assets, debts, netWorth, debtRatio } = useMemo(() => {
    const a = rows.filter((r) => r.kind === 'asset').reduce((s, r) => s + r.value, 0);
    const d = rows.filter((r) => r.kind === 'debt').reduce((s, r) => s + r.value, 0);
    return {
      assets: a,
      debts: d,
      netWorth: a - d,
      debtRatio: a > 0 ? d / a : 0,
    };
  }, [rows]);

  function update(index: number, value: number) {
    setRows((prev) => prev.map((r, i) => (i === index ? { ...r, value } : r)));
  }

  function reset() {
    setRows((prev) => prev.map((r) => ({ ...r, value: 0 })));
  }

  const health =
    debtRatio === 0 ? 'Excellent — you owe nothing' :
    debtRatio < 0.3 ? 'Healthy — debts are well below assets' :
    debtRatio < 0.6 ? 'Moderate — focus on paying down debt' :
    'High — most of your assets are financed';

  return (
    <>
      <CalculatorLayout
        eyebrow="Your money"
        title="Net Worth Calculator"
        description="Add up what you own and what you owe. Net worth is the clearest single number for tracking your financial progress over time."
        inputs={
          <div className="space-y-5">
            {(['asset', 'debt'] as const).map((kind) => (
              <div key={kind}>
                <p className="section-eyebrow">{kind === 'asset' ? 'What you own' : 'What you owe'}</p>
                <div className="mt-3 space-y-4">
                  {rows.map((row, i) =>
                    row.kind === kind ? (
                      <CurrencyInput
                        key={row.label}
                        label={row.label}
                        value={row.value}
                        onChange={(v) => update(i, v)}
                        min={0}
                        max={3000000}
                        step={1000}
                        slider={false}
                      />
                    ) : null
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={reset}
              className="text-sm font-semibold text-slate-500 underline-offset-2 transition-colors hover:text-brand-700 hover:underline dark:text-slate-400 dark:hover:text-brand-300"
            >
              Reset all to zero
            </button>
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <ResultCard label="Net worth" value={formatCurrency(netWorth)} sub="Assets minus debts" accent />
          <ResultCard label="Total assets" value={formatCurrency(assets)} />
          <ResultCard label="Total debts" value={formatCurrency(debts)} />
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold">Where you stand</h2>
          <div className="mt-4">
            <div className="flex h-8 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className="flex items-center justify-start bg-brand-500 pl-3 text-xs font-bold text-white transition-all duration-300"
                style={{ width: `${assets > 0 ? Math.min((netWorth / assets) * 100, 100) : 0}%` }}
              >
                {netWorth > 0 && assets > 0 && (netWorth / assets) > 0.15 && 'Net worth'}
              </div>
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Assets: {formatCurrency(assets)}</span>
              <span>Debts: {formatCurrency(debts)} ({(debtRatio * 100).toFixed(0)}% of assets)</span>
            </div>
          </div>
          <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-sm font-medium text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
            {health}
          </p>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold">Benchmarks by age</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Common guideline: (age &times; income) &divide; 10. Your result vs a {formatCurrency(75000)} income:
          </p>
          <div className="mt-4 space-y-2">
            {[
              { age: 30, target: 75000 * 3 },
              { age: 40, target: 75000 * 4 },
              { age: 50, target: 75000 * 5 },
              { age: 60, target: 75000 * 6 },
            ].map((b) => (
              <div key={b.age} className="flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3 text-sm dark:bg-slate-800/60">
                <span className="font-medium text-slate-600 dark:text-slate-300">Age {b.age}</span>
                <span className="font-display font-bold tabular-nums">{formatCurrency(b.target)}</span>
                <span className={netWorth >= b.target ? 'font-semibold text-brand-600 dark:text-brand-400' : 'text-slate-500 dark:text-slate-400'}>
                  {netWorth >= b.target ? 'On track' : `${((netWorth / b.target) * 100).toFixed(0)}% of target`}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CalculatorLayout>

      <FaqSection faqs={FAQS} />
      <RelatedLinks items={RELATED} />
      <NewsletterSignup />
    </>
  );
}
