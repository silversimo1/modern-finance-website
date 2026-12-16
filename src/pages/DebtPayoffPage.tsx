import { useMemo, useState } from 'react';
import { formatCurrency } from '@/lib/format';
import { monthsToPayoff, monthlyPayment, yearsAndMonths } from '@/lib/finance';
import { useSeo, faqJsonLd } from '@/lib/seo';
import { CurrencyInput, NumberInput, ResultCard } from '@/components/Inputs';
import { AreaChart } from '@/components/AreaChart';
import { CalculatorLayout } from '@/components/CalculatorLayout';
import { FaqSection } from '@/components/FaqSection';
import { RelatedLinks } from '@/components/RelatedLinks';
import { NewsletterSignup } from '@/components/NewsletterSignup';

interface Debt {
  id: number;
  name: string;
  balance: number;
  apr: number;
  minPayment: number;
}

const FAQS = [
  {
    q: 'What is the debt snowball method?',
    a: 'Pay minimums on everything, then throw every spare dollar at the smallest balance first. When it is gone, roll that payment into the next-smallest debt. Wins come fast, which keeps motivation high — even though it may cost slightly more interest than the avalanche method.',
  },
  {
    q: 'What is the debt avalanche method?',
    a: 'Pay minimums on everything, then attack the debt with the highest interest rate first. Mathematically optimal — it always costs the least total interest. The tradeoff: if your highest-rate debt is also your biggest, visible progress can feel slow.',
  },
  {
    q: 'How much extra should I pay each month?',
    a: 'Every dollar above minimums shortens your payoff and cuts interest dollar-for-dollar. A common framework: 50/30/20 budgeting puts 20% of take-home pay toward savings and debt. Even $50-100 extra per month typically cuts months or years off a payoff.',
  },
  {
    q: 'Should I consolidate my debts?',
    a: 'Consolidation helps when it lowers your average rate (e.g., a personal loan at 10% replacing credit cards at 24%) and you commit to not re-running up the cards. It does not reduce what you owe — it restructures it. Compare total payoff cost, not just the monthly payment.',
  },
];

const RELATED = [
  { to: '/net-worth' as const, title: 'Net Worth Calculator', description: 'See your full assets-minus-debts picture and track it as you pay down balances.' },
  { to: '/mortgage' as const, title: 'Mortgage Calculator', description: 'Model your home loan separately — including extra-payment savings.' },
  { to: '/savings' as const, title: 'Savings Calculator', description: 'Once debts are gone, redirect that money to goals with this calculator.' },
];

export function DebtPayoffPage() {
  useSeo({
    title: 'Debt Payoff Calculator — Snowball vs Avalanche | FinCalc',
    description:
      'Free debt payoff calculator. Compare snowball vs avalanche methods, see your debt-free date, and find how much extra payments save in interest.',
    path: '/debt-payoff',
    jsonLd: [
      faqJsonLd(FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: 'Debt Payoff Calculator',
        applicationCategory: 'FinanceApplication',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ],
  });

  const [debts, setDebts] = useState<Debt[]>([
    { id: 1, name: 'Credit card', balance: 6000, apr: 22.9, minPayment: 150 },
    { id: 2, name: 'Car loan', balance: 12000, apr: 7.5, minPayment: 320 },
    { id: 3, name: 'Student loan', balance: 18000, apr: 5.8, minPayment: 200 },
  ]);
  const [extra, setExtra] = useState(200);

  const totals = useMemo(() => {
    const totalBalance = debts.reduce((s, d) => s + d.balance, 0);
    const totalMin = debts.reduce((s, d) => s + d.minPayment, 0);

    function simulate(order: Debt[]): { months: number; interest: number; balances: number[] } | null {
      let remaining = order.map((d) => ({ ...d }));
      let month = 0;
      let interest = 0;
      const balances: number[] = [remaining.reduce((s, d) => s + d.balance, 0)];
      let pool = extra;
      while (remaining.length > 0 && month < 600) {
        month++;
        pool = extra;
        // pay minimums + interest
        for (const d of remaining) {
          const int = (d.balance * d.apr) / 100 / 12;
          interest += int;
          d.balance += int;
          const pay = Math.min(d.minPayment, d.balance);
          d.balance -= pay;
        }
        // put extra + freed minimums into first unpaid debt in order
        for (let i = 0; i < remaining.length; i++) {
          const d = remaining[i];
          if (d.balance <= 0.005) continue;
          let apply = pool;
          // freed minimums from debts already paid off in this loop
          for (const other of remaining) {
            if (other !== d && other.balance <= 0.005) apply += other.minPayment;
          }
          apply = Math.min(apply, d.balance);
          d.balance -= apply;
          break;
        }
        remaining = remaining.filter((d) => d.balance > 0.005);
        balances.push(remaining.reduce((s, d) => s + d.balance, 0));
      }
      return remaining.length === 0 ? { months: month, interest, balances } : null;
    }

    const byRate = [...debts].sort((a, b) => b.apr - a.apr);
    const byBalance = [...debts].sort((a, b) => a.balance - b.balance);
    const avalanche = simulate(byRate);
    const snowball = simulate(byBalance);
    const minimumOnly = monthsToPayoff(totalBalance, 0, 0); // not meaningful; compute from each debt separately
    return { totalBalance, totalMin, avalanche, snowball, minimumOnly };
  }, [debts, extra]);

  const best = totals.avalanche && totals.snowball
    ? {
        months: Math.min(totals.avalanche.months, totals.snowball.months),
        interest: Math.min(totals.avalanche.interest, totals.snowball.interest),
      }
    : null;

  const chartData = (totals.avalanche?.balances ?? []).slice(0, 121);

  function updateDebt(id: number, field: keyof Debt, value: number | string) {
    setDebts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: typeof value === 'string' ? value : value } : d))
    );
  }

  function addDebt() {
    setDebts((prev) => [
      ...prev,
      { id: Date.now(), name: 'New debt', balance: 1000, apr: 15, minPayment: 50 },
    ]);
  }

  function removeDebt(id: number) {
    setDebts((prev) => prev.filter((d) => d.id !== id));
  }

  return (
    <>
      <CalculatorLayout
        eyebrow="Debt-free plan"
        title="Debt Payoff Calculator"
        description="List every debt, then compare the two proven payoff strategies side by side — and see what extra payments do to your debt-free date."
        inputs={
          <div className="space-y-5">
            {debts.map((d) => (
              <div key={d.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700">
                <div className="mb-3 flex items-center justify-between">
                  <input
                    type="text"
                    value={d.name}
                    onChange={(e) => updateDebt(d.id, 'name', e.target.value)}
                    className="w-40 rounded-lg border-0 bg-transparent text-sm font-bold text-ink-900 outline-none focus:ring-2 focus:ring-brand-500/25 dark:text-white"
                    aria-label="Debt name"
                  />
                  {debts.length > 1 && (
                    <button
                      onClick={() => removeDebt(d.id)}
                      className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <CurrencyInput label="Balance" value={d.balance} onChange={(v) => updateDebt(d.id, 'balance', v)} min={0} max={500000} step={100} slider={false} />
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">APR %</label>
                    <input
                      type="number"
                      value={d.apr}
                      step={0.1}
                      min={0}
                      max={40}
                      onChange={(e) => updateDebt(d.id, 'apr', parseFloat(e.target.value) || 0)}
                      className="input"
                      aria-label="Annual percentage rate"
                    />
                  </div>
                  <CurrencyInput label="Min payment" value={d.minPayment} onChange={(v) => updateDebt(d.id, 'minPayment', v)} min={0} max={5000} step={10} slider={false} />
                </div>
              </div>
            ))}
            <button onClick={addDebt} className="btn-secondary w-full !py-2.5 text-sm">
              + Add another debt
            </button>
            <CurrencyInput label="Extra payment per month" value={extra} onChange={setExtra} min={0} max={5000} step={25} />
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <ResultCard label="Total debt" value={formatCurrency(totals.totalBalance)} sub={`${debts.length} debt${debts.length > 1 ? 's' : ''}`} />
          <ResultCard
            label="Debt-free in"
            value={totals.avalanche ? yearsAndMonths(totals.avalanche.months) : '—'}
            sub={best ? `Avalanche: ${formatCurrency(totals.avalanche!.interest)} interest` : undefined}
            accent
          />
          <ResultCard
            label="Interest saved vs snowball"
            value={
              totals.avalanche && totals.snowball
                ? formatCurrency(Math.max(totals.snowball.interest - totals.avalanche.interest, 0))
                : '—'
            }
            sub={totals.avalanche && totals.snowball ? `Avalanche saves ${totals.avalanche.months === totals.snowball.months ? 'the same months' : `${Math.abs(totals.snowball.months - totals.avalanche.months)} mo difference`}` : undefined}
          />
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg font-semibold">Snowball vs avalanche</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-2 border-brand-600 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
                Avalanche — best math
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Highest rate first. Saves the most interest.
              </p>
              <p className="mt-3 font-display text-2xl font-bold text-ink-900 dark:text-white">
                {totals.avalanche ? yearsAndMonths(totals.avalanche.months) : '—'}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {totals.avalanche ? `${formatCurrency(totals.avalanche.interest)} total interest` : 'Check minimums cover interest'}
              </p>
            </div>
            <div className="rounded-2xl border-2 border-slate-300 p-5 dark:border-slate-700">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Snowball — best motivation
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Smallest balance first. Quick wins early.
              </p>
              <p className="mt-3 font-display text-2xl font-bold text-ink-900 dark:text-white">
                {totals.snowball ? yearsAndMonths(totals.snowball.months) : '—'}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {totals.snowball ? `${formatCurrency(totals.snowball.interest)} total interest` : 'Check minimums cover interest'}
              </p>
            </div>
          </div>
        </div>

        {chartData.length > 2 && (
          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold">Total balance falling to zero</h2>
            <div className="mt-4">
              <AreaChart
                data={chartData}
                series={[{ key: 'balance', values: chartData, color: 'stroke-brand-500' }]}
                labels={[{ label: 'Combined debt', color: 'bg-brand-500' }]}
                formatValue={formatCurrency}
              />
            </div>
          </div>
        )}
      </CalculatorLayout>

      <FaqSection faqs={FAQS} />
      <RelatedLinks items={RELATED} />
      <NewsletterSignup />
    </>
  );
}
