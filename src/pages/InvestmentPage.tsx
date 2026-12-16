import { useMemo, useState } from 'react';
import { formatCurrency, formatCompactCurrency } from '@/lib/format';
import { projectBalance } from '@/lib/finance';
import { useSeo, faqJsonLd } from '@/lib/seo';
import { CurrencyInput, NumberInput, ResultCard } from '@/components/Inputs';
import { AreaChart } from '@/components/AreaChart';
import { CalculatorLayout } from '@/components/CalculatorLayout';
import { FaqSection } from '@/components/FaqSection';
import { RelatedLinks } from '@/components/RelatedLinks';
import { NewsletterSignup } from '@/components/NewsletterSignup';

const FAQS = [
  {
    q: 'What is the difference between an investment and a savings account?',
    a: 'A savings account pays a small, guaranteed interest rate (currently around 4% APY at online banks). Investments like index funds historically return 7-10% per year on average, but can lose value in any given year. Savings are for money you need soon; investing is for long-term goals.',
  },
  {
    q: 'What is a realistic rate of return?',
    a: 'The S&P 500 has averaged about 10% per year before inflation over the last century, roughly 7% after inflation. A conservative planning range is 5-7% for a diversified stock portfolio. Anything promised above 10-12% consistently should raise a red flag.',
  },
  {
    q: 'Does this calculator account for taxes and fees?',
    a: 'No — it shows gross growth. To approximate taxes and fund fees, subtract 1-1.5% from your expected return. For example, use 6% if you expect 7.5% before costs in a taxable account.',
  },
  {
    q: 'Should I invest or pay off debt first?',
    a: 'A common rule: pay off debt with interest rates above 7-8% first, since that is a guaranteed return. For low-rate debt, investing often wins long-term. Many people do both — capture any employer 401(k) match, then split extra money between debt and investing.',
  },
];

const RELATED = [
  { to: '/compound-interest' as const, title: 'Compound Interest Calculator', description: 'The engine behind every investment — see how compounding grows money year by year.' },
  { to: '/retirement' as const, title: 'Retirement Calculator', description: 'Test whether your investment plan funds a full retirement with inflation-adjusted withdrawals.' },
  { to: '/blog/compound-interest-guide' as const, title: 'Compound Interest Guide', description: 'How compounding works, why time matters more than timing, and the mistakes to avoid.' },
];

export function InvestmentPage() {
  useSeo({
    title: 'Investment Calculator — Project Your Portfolio Growth | FinCalc',
    description:
      'Free investment calculator. Enter a lump sum, monthly contributions and expected return to project your portfolio value, contributions vs growth, and year-by-year results.',
    path: '/investment',
    jsonLd: [
      faqJsonLd(FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Investment Calculator',
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  });

  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(25);

  const { points, final, contributed, growth, growthShare } = useMemo(() => {
    const pts = projectBalance(principal, monthly, rate, Math.max(years, 1));
    const last = pts[pts.length - 1];
    return {
      points: pts,
      final: last.balance,
      contributed: last.contributed,
      growth: last.balance - last.contributed,
      growthShare: last.balance > 0 ? (last.balance - last.contributed) / last.balance : 0,
    };
  }, [principal, monthly, rate, years]);

  return (
    <>
      <CalculatorLayout
        eyebrow="Savings & investing"
        title="Investment Calculator"
        description="Project how a lump sum plus regular contributions grows over time. Adjust the expected return to model conservative, moderate, or aggressive portfolios."
        inputs={
          <div className="space-y-6">
            <CurrencyInput label="Initial investment" value={principal} onChange={setPrincipal} min={0} max={500000} step={1000} />
            <CurrencyInput label="Monthly contribution" value={monthly} onChange={setMonthly} min={0} max={10000} step={50} />
            <NumberInput label="Expected annual return" value={rate} onChange={setRate} min={0} max={15} step={0.25} suffix="%" />
            <NumberInput label="Investment horizon" value={years} onChange={setYears} min={1} max={50} step={1} suffix=" yrs" />
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <ResultCard label="Portfolio value" value={formatCurrency(final)} sub={`After ${years} years`} accent />
          <ResultCard label="Total invested" value={formatCurrency(contributed)} sub="Your money in" />
          <ResultCard label="Investment growth" value={formatCurrency(growth)} sub={`${(growthShare * 100).toFixed(0)}% of the total`} />
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold">Portfolio growth over time</h2>
          <div className="mt-4">
            <AreaChart
              data={points.map((p) => p.balance)}
              series={[
                { key: 'balance', values: points.map((p) => p.balance), color: 'stroke-brand-500' },
                { key: 'contributed', values: points.map((p) => p.contributed), color: 'stroke-amber-500' },
              ]}
              labels={[
                { label: 'Portfolio value', color: 'bg-brand-500' },
                { label: 'Money you put in', color: 'bg-amber-500' },
              ]}
              formatValue={formatCompactCurrency}
            />
          </div>
          <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
            The gap between the lines is compound growth — returns earning their own returns.
          </p>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold">Milestones</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[10, 20, 30, 40].filter((y) => y <= years).map((y) => {
              const p = points[Math.min(y, points.length - 1)];
              return (
                <div key={y} className="flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3 dark:bg-slate-800/60">
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Year {y}</span>
                  <span className="font-display font-bold tabular-nums">{formatCurrency(p.balance)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </CalculatorLayout>

      <FaqSection faqs={FAQS} />
      <RelatedLinks items={RELATED} />
      <NewsletterSignup />
    </>
  );
}
