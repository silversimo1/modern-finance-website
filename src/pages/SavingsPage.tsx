import { useMemo, useState } from 'react';
import { formatCurrency } from '@/lib/format';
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
    q: 'How much should I have in an emergency fund?',
    a: 'Three to six months of essential expenses is the standard guidance. Lean toward three months if you have a stable job and dual income, and six-plus months if your income is variable, you are self-employed, or your field is competitive.',
  },
  {
    q: 'Where should I keep my emergency fund?',
    a: 'A high-yield savings account (currently ~4% APY at online banks). It earns real interest while staying instantly reachable. Avoid investing it in stocks — the whole point is that it is there when markets (and maybe your job) are down.',
  },
  {
    q: 'How much is one month of expenses, exactly?',
    a: 'Essential expenses only: housing, food, utilities, insurance, transport, minimum debt payments. Not your full salary. For most households this lands between $2,500 and $5,000 per month, which means a $7,500-$30,000 target fund.',
  },
  {
    q: 'Should I save or pay off debt first?',
    a: 'Build a small starter fund ($1,000-$2,000) first so a surprise bill does not go on a credit card, then attack high-interest debt, then build the full 3-6 month fund. This calculator lets you model both parts of the plan.',
  },
];

const RELATED = [
  { to: '/compound-interest' as const, title: 'Compound Interest Calculator', description: 'See how compounding frequency changes the growth of long-term savings.' },
  { to: '/investment' as const, title: 'Investment Calculator', description: 'Once your emergency fund is full, project growth of money invested for the long term.' },
  { to: '/blog/emergency-fund-guide' as const, title: 'Emergency Fund Guide', description: 'How big, where to keep it, and how to build one without burning out.' },
];

export function SavingsPage() {
  useSeo({
    title: 'Savings Calculator — Reach Any Savings Goal | FinCalc',
    description:
      'Free savings calculator with goal tracking. Set a target and deadline to see the monthly savings needed, or enter a monthly amount to see when you hit your goal.',
    path: '/savings',
    jsonLd: [
      faqJsonLd(FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Savings Calculator',
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  });

  const [goal, setGoal] = useState(20000);
  const [balance, setBalance] = useState(2000);
  const [monthly, setMonthly] = useState(400);
  const [apy, setApy] = useState(4);
  const [deadline, setDeadline] = useState(4);

  const { points, monthsNeeded, requiredMonthly, interestEarned, onTrack } = useMemo(() => {
    const rate = apy / 100;
    // simulate until goal or deadline*12 months, whichever first
    const maxMonths = deadline * 12;
    const pts: { year: number; balance: number; contributed: number }[] = [
      { year: 0, balance, contributed: balance },
    ];
    let bal = balance;
    let contributed = balance;
    let m = 0;
    while (m < maxMonths && bal < goal) {
      bal = bal * (1 + rate / 12) + monthly;
      contributed += monthly;
      m++;
      if (m % 12 === 0 || bal >= goal) {
        pts.push({ year: Math.ceil(m / 12), balance: bal, contributed });
      }
    }
    const months = bal >= goal ? m : null;
    // required monthly to hit goal by deadline
    const r = rate / 12;
    const n = deadline * 12;
    const factor = Math.pow(1 + r, n);
    const fvBalance = balance * factor;
    const reqMonthly = Math.max((goal - fvBalance) / (((factor - 1) / r) || 1), 0);
    return {
      points: pts,
      monthsNeeded: months,
      requiredMonthly: reqMonthly,
      interestEarned: bal - contributed,
      onTrack: bal >= goal,
    };
  }, [goal, balance, monthly, apy, deadline]);

  return (
    <>
      <CalculatorLayout
        eyebrow="Savings & goals"
        title="Savings Calculator"
        description="Set a savings goal and see exactly when you reach it — or flip it around to find the monthly amount your deadline requires."
        inputs={
          <div className="space-y-6">
            <CurrencyInput label="Savings goal" value={goal} onChange={setGoal} min={500} max={500000} step={500} />
            <CurrencyInput label="Current savings" value={balance} onChange={setBalance} min={0} max={300000} step={500} />
            <CurrencyInput label="Monthly savings" value={monthly} onChange={setMonthly} min={0} max={8000} step={25} />
            <NumberInput label="Interest rate (APY)" value={apy} onChange={setApy} min={0} max={10} step={0.1} suffix="%" />
            <NumberInput label="Target deadline" value={deadline} onChange={setDeadline} min={1} max={30} step={1} suffix=" yrs" />
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <ResultCard
            label="Goal reached"
            value={monthsNeeded !== null ? `${Math.floor(monthsNeeded / 12)}y ${monthsNeeded % 12}mo` : 'Over 30 yrs'}
            sub={onTrack ? `With ${formatCurrency(monthly)}/month` : undefined}
            accent
          />
          <ResultCard label="Interest earned" value={formatCurrency(interestEarned)} sub="Paid by the bank" />
          <ResultCard
            label={`Needed for ${deadline}-yr goal`}
            value={formatCurrency(requiredMonthly)}
            sub="Per month"
          />
        </div>

        <div
          className={`rounded-2xl border p-5 ${
            onTrack
              ? 'border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-950'
              : 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950'
          }`}
        >
          <p className="font-semibold text-ink-900 dark:text-white">
            {onTrack
              ? `At ${formatCurrency(monthly)} per month you hit ${formatCurrency(goal)} in ${monthsNeeded !== null ? `${Math.floor(monthsNeeded / 12)} years ${monthsNeeded % 12} months` : 'over 30 years'}, including ${formatCurrency(interestEarned)} of interest.`
              : `At ${formatCurrency(monthly)} per month you fall short. Save ${formatCurrency(requiredMonthly)} per month to reach ${formatCurrency(goal)} in ${deadline} years.`}
          </p>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold">Savings growth to goal</h2>
          <div className="mt-4">
            <AreaChart
              data={points.map((p) => p.balance)}
              series={[
                { key: 'balance', values: points.map((p) => p.balance), color: 'stroke-brand-500' },
                { key: 'contributed', values: points.map((p) => p.contributed), color: 'stroke-amber-500' },
              ]}
              labels={[
                { label: 'Savings balance', color: 'bg-brand-500' },
                { label: 'Deposits', color: 'bg-amber-500' },
              ]}
              formatValue={formatCurrency}
            />
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold">Common savings goals</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { label: 'Emergency fund (3 mo)', target: 12000 },
              { label: 'Emergency fund (6 mo)', target: 24000 },
              { label: 'House down payment (10%)', target: 35000 },
              { label: 'New car (used)', target: 18000 },
              { label: 'Wedding', target: 25000 },
              { label: 'Year of college', target: 28000 },
            ].map((g) => {
              const p = projectBalance(balance, monthly, apy, 50);
              const crossing = p.findIndex((x) => x.balance >= g.target);
              return (
                <button
                  key={g.label}
                  onClick={() => setGoal(g.target)}
                  className="flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3 text-left text-sm transition-colors hover:bg-brand-50 dark:bg-slate-800/60 dark:hover:bg-brand-950"
                >
                  <span className="font-medium text-slate-700 dark:text-slate-200">{g.label}</span>
                  <span className="text-right">
                    <span className="block font-display font-bold tabular-nums">{formatCurrency(g.target)}</span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      {crossing >= 0 ? `~${crossing} yrs at current rate` : 'raise contributions'}
                    </span>
                  </span>
                </button>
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
