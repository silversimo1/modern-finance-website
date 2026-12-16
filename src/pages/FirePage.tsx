import { useMemo, useState } from 'react';
import { Flame, AlertTriangle, CheckCircle2 } from 'lucide-react';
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
    q: 'What is the FIRE movement?',
    a: 'FIRE stands for Financial Independence, Retire Early. Followers save aggressively (often 50-70% of income) to build a portfolio that covers living expenses forever, then leave traditional work decades early — or simply gain the freedom to work on their own terms.',
  },
  {
    q: 'What is the 4% rule?',
    a: 'The 4% rule comes from historical market data (the Trinity Study): withdrawing 4% of your portfolio in year one, then adjusting for inflation each year, has survived nearly every 30-year retirement period in US market history. It is a planning guideline, not a guarantee — early retirees may want 3.25-3.5%.',
  },
  {
    q: 'How is my FIRE number calculated?',
    a: 'Your FIRE number is your annual spending divided by your withdrawal rate. At 4%, that means 25x your annual expenses. Spending $40,000 a year means a $1,000,000 target. This calculator derives it from the monthly spending you enter.',
  },
  {
    q: 'What is Coast FIRE?',
    a: 'Coast FIRE means you have enough invested that, with no further contributions, compound growth alone funds retirement at your target age. You still cover today\u2019s bills with your income, but no longer need to save for retirement. This calculator\u2019s projection shows whether you\u2019re past that point.',
  },
];

const RELATED = [
  { to: '/retirement' as const, title: 'Retirement Calculator', description: 'Traditional retirement planning with two-phase projections and a lasts-forever verdict.' },
  { to: '/investment' as const, title: 'Investment Calculator', description: 'Project portfolio growth from a lump sum and monthly contributions at any return rate.' },
  { to: '/blog/fire-guide' as const, title: 'The FIRE Guide', description: 'FIRE numbers, savings rates, Coast FIRE, and realistic paths to early retirement.' },
];

export function FirePage() {
  useSeo({
    title: 'FIRE Calculator — When Can You Retire Early? | FinCalc',
    description:
      'Free FIRE calculator. Enter your spending, savings and returns to find your FIRE number, your financial independence date, and whether your portfolio can sustain early retirement.',
    path: '/fire',
    jsonLd: [
      faqJsonLd(FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'FIRE Calculator',
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  });

  const [age, setAge] = useState(30);
  const [fireAge, setFireAge] = useState(50);
  const [spending, setSpending] = useState(40000);
  const [balance, setBalance] = useState(100000);
  const [monthly, setMonthly] = useState(2500);
  const [rate, setRate] = useState(7);
  const [withdrawRate, setWithdrawRate] = useState(4);

  const fireNumber = (spending * 100) / withdrawRate;

  const { points, atFire, shortfall, reached } = useMemo(() => {
    const yearsToSim = 60;
    const pts = projectBalance(balance, monthly, rate, yearsToSim);
    const fireYear = Math.max(fireAge - age, 0);
    const balAtFire = fireYear < pts.length ? pts[fireYear].balance : pts[pts.length - 1].balance;
    const gap = balAtFire - fireNumber;
    // find crossing year
    let crossing: number | null = null;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i].balance >= fireNumber) {
        crossing = i;
        break;
      }
    }
    return {
      points: pts,
      atFire: balAtFire,
      shortfall: gap < 0 ? Math.abs(gap) : 0,
      reached: crossing !== null ? age + crossing : null,
    };
  }, [age, fireAge, balance, monthly, rate, fireNumber]);

  const onTrack = shortfall === 0;

  return (
    <>
      <CalculatorLayout
        eyebrow="Retirement"
        title="FIRE Calculator"
        description="Find your financial independence number, see when your savings cross it, and test how close an early-retirement date really is."
        inputs={
          <div className="space-y-6">
            <NumberInput label="Current age" value={age} onChange={setAge} min={16} max={70} step={1} suffix=" yrs" />
            <NumberInput label="Target FIRE age" value={fireAge} onChange={setFireAge} min={age + 1} max={75} step={1} suffix=" yrs" />
            <CurrencyInput label="Annual spending in retirement" value={spending} onChange={setSpending} min={5000} max={300000} step={1000} />
            <CurrencyInput label="Current investments" value={balance} onChange={setBalance} min={0} max={3000000} step={5000} />
            <CurrencyInput label="Monthly investment" value={monthly} onChange={setMonthly} min={0} max={15000} step={100} />
            <NumberInput label="Expected annual return" value={rate} onChange={setRate} min={0} max={12} step={0.25} suffix="%" />
            <NumberInput label="Withdrawal rate" value={withdrawRate} onChange={setWithdrawRate} min={2.5} max={6} step={0.25} suffix="%" />
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <ResultCard label="Your FIRE number" value={formatCurrency(fireNumber)} sub={`${withdrawRate}% of it covers ${formatCurrency(spending)}/yr`} accent />
          <ResultCard label="Portfolio at FIRE age" value={formatCurrency(atFire)} sub={onTrack ? 'Target met' : formatCurrency(shortfall) + ' short'} />
          <ResultCard
            label="Independence reached"
            value={reached !== null ? `Age ${reached}` : 'Not in 60 yrs'}
            sub={reached !== null && reached <= fireAge ? 'Before your target age' : reached !== null ? 'After target age' : 'Increase savings'}
          />
        </div>

        <div
          className={`flex items-start gap-3 rounded-2xl border p-5 ${
            onTrack
              ? 'border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-950'
              : 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950'
          }`}
        >
          {onTrack ? (
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" />
          ) : (
            <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
          )}
          <div>
            <p className="font-semibold text-ink-900 dark:text-white">
              {onTrack
                ? `At ${formatCurrency(monthly)}/month, you reach financial independence at age ${reached}.`
                : `You need about ${formatCurrency(Math.ceil(shortfall / 12 / Math.max(fireAge - age, 1)))} more per month to hit your number by age ${fireAge}.`}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every {formatCurrency(100)} of monthly spending you cut lowers your FIRE number by{' '}
              {formatCurrency((100 * 12 * 100) / withdrawRate)} — less to save, and less to fund forever.
            </p>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-2">
            <Flame size={18} className="text-accent-500" />
            <h2 className="font-display text-lg font-semibold">Path to your FIRE number</h2>
          </div>
          <div className="mt-4">
            <AreaChart
              data={points.map((p) => p.balance)}
              series={[
                { key: 'balance', values: points.map((p) => p.balance), color: 'stroke-brand-500' },
              ]}
              labels={[{ label: 'Portfolio value', color: 'bg-brand-500' }]}
              formatValue={formatCompactCurrency}
            />
          </div>
        </div>
      </CalculatorLayout>

      <FaqSection faqs={FAQS} />
      <RelatedLinks items={RELATED} />
      <NewsletterSignup />
    </>
  );
}
