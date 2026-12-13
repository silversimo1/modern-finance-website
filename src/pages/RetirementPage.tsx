import { useMemo, useState } from 'react';
import { PiggyBank, Wallet, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { formatCurrency, formatCompactCurrency } from '@/lib/format';
import { CurrencyInput, NumberInput, ResultCard } from '@/components/Inputs';
import { AreaChart } from '@/components/AreaChart';

interface PhasePoint {
  year: number;
  balance: number;
  contributed: number;
  phase: 'growth' | 'retirement';
}

function project(
  currentAge: number,
  retireAge: number,
  endAge: number,
  balance: number,
  monthly: number,
  annualReturn: number,
  inflation: number,
  withdrawRate: number
): { points: PhasePoint[]; nestEgg: number; firstYearWithdrawal: number; yearsLasted: number | null } {
  const points: PhasePoint[] = [];
  let bal = balance;
  let contributed = balance;
  const growthRate = annualReturn / 100;
  let year = 0;

  points.push({ year: 0, balance: bal, contributed, phase: 'growth' });

  while (currentAge + year < retireAge) {
    bal = bal * (1 + growthRate) + monthly * 12;
    contributed += monthly * 12;
    year++;
    points.push({ year, balance: bal, contributed, phase: 'growth' });
  }

  const nestEgg = bal;
  const yearsInRetirement = Math.max(endAge - retireAge, 1);
  const firstYearWithdrawal = (nestEgg * withdrawRate) / 100;

  let yearsLasted: number | null = null;
  let spend = firstYearWithdrawal;
  let retirementYear = 0;

  while (retirementYear < yearsInRetirement) {
    if (bal <= 0) {
      yearsLasted = retirementYear;
      break;
    }
    bal = bal * (1 + growthRate) - spend;
    spend *= 1 + inflation / 100;
    retirementYear++;
    points.push({
      year: year + retirementYear,
      balance: Math.max(bal, 0),
      contributed,
      phase: 'retirement',
    });
  }

  if (yearsLasted === null && bal <= 0) {
    yearsLasted = retirementYear;
  }

  return { points, nestEgg, firstYearWithdrawal, yearsLasted };
}

export function RetirementPage() {
  useSeo({
    title: 'Retirement Calculator — See If You Can Retire | FinCalc',
    description:
      'Free retirement calculator. Project your nest egg from savings and growth, then test whether it covers inflation-adjusted withdrawals through retirement.',
    path: '/retirement',
  });

  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(65);
  const [endAge, setEndAge] = useState(90);
  const [balance, setBalance] = useState(50000);
  const [monthly, setMonthly] = useState(750);
  const [annualReturn, setAnnualReturn] = useState(7);
  const [inflation, setInflation] = useState(2.5);
  const [withdrawRate, setWithdrawRate] = useState(4);

  const { points, nestEgg, firstYearWithdrawal, yearsLasted } = useMemo(
    () =>
      project(
        currentAge,
        retireAge,
        endAge,
        balance,
        monthly,
        annualReturn,
        inflation,
        withdrawRate
      ),
    [currentAge, retireAge, endAge, balance, monthly, annualReturn, inflation, withdrawRate]
  );

  const savingsYears = Math.max(retireAge - currentAge, 0);
  const retireAgeValid = retireAge > currentAge;
  const endAgeValid = endAge > retireAge;
  const lastsTo100 = yearsLasted === null || yearsLasted >= endAge - retireAge;

  const incomeAtRetirement = nestEgg * (withdrawRate / 100);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="section-eyebrow">Retirement</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Retirement Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Project how your savings grow until retirement, then see whether your nest egg can
          sustain inflation-adjusted withdrawals for the rest of your life.
        </p>
      </div>

      {!retireAgeValid && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
          <AlertTriangle size={16} />
          Retirement age must be greater than your current age.
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="card p-6 lg:col-span-2" aria-label="Retirement inputs">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <PiggyBank size={16} className="text-brand-600 dark:text-brand-400" />
              Your plan
            </div>

            <NumberInput
              label="Current age"
              value={currentAge}
              onChange={setCurrentAge}
              min={16}
              max={75}
              step={1}
              suffix=" yrs"
            />
            <NumberInput
              label="Retirement age"
              value={retireAge}
              onChange={setRetireAge}
              min={currentAge + 1}
              max={80}
              step={1}
              suffix=" yrs"
            />
            <NumberInput
              label="Plan through age"
              value={endAge}
              onChange={setEndAge}
              min={retireAge + 1}
              max={105}
              step={1}
              suffix=" yrs"
            />

            <CurrencyInput
              label="Current retirement savings"
              value={balance}
              onChange={setBalance}
              min={0}
              max={2000000}
              step={1000}
            />
            <CurrencyInput
              label="Monthly contribution"
              value={monthly}
              onChange={setMonthly}
              min={0}
              max={8000}
              step={50}
            />

            <div className="flex items-center gap-2 pt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <Wallet size={16} className="text-brand-600 dark:text-brand-400" />
              Assumptions
            </div>
            <NumberInput
              label="Expected annual return"
              value={annualReturn}
              onChange={setAnnualReturn}
              min={0}
              max={12}
              step={0.25}
              suffix="%"
            />
            <NumberInput
              label="Inflation"
              value={inflation}
              onChange={setInflation}
              min={0}
              max={8}
              step={0.25}
              suffix="%"
            />
            <NumberInput
              label="Withdrawal rate"
              value={withdrawRate}
              onChange={setWithdrawRate}
              min={2}
              max={8}
              step={0.25}
              suffix="%"
            />
          </div>
        </section>

        <section className="space-y-6 lg:col-span-3" aria-label="Retirement results">
          <div className="grid gap-4 sm:grid-cols-3">
            <ResultCard
              label={`Nest egg at ${retireAge}`}
              value={formatCurrency(nestEgg)}
              sub={`${savingsYears} years of saving`}
              accent
            />
            <ResultCard
              label="First-year income"
              value={formatCurrency(firstYearWithdrawal, 0)}
              sub={`${formatCurrency(firstYearWithdrawal / 12)} / month`}
            />
            <ResultCard
              label="Total contributed"
              value={formatCurrency(points[points.length - 1].contributed)}
            />
          </div>

          <div
            className={`flex items-start gap-3 rounded-xl border p-5 transition-colors duration-300 ${
              lastsTo100
                ? 'border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-950'
                : 'border-amber-300 bg-amber-50 dark:border-amber-700 dark:bg-amber-950'
            }`}
          >
            {lastsTo100 ? (
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" />
            ) : (
              <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
            )}
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                {lastsTo100
                  ? `Your savings could last through age ${endAge}.`
                  : `Savings run out around age ${currentAge + (points[points.length - 1].year)}.`}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                A {withdrawRate}% withdrawal rate pays about{' '}
                {formatCurrency(incomeAtRetirement / 12)} per month at retirement, rising with
                inflation each year. Adjust contributions, return, or retirement age to explore
                other outcomes.
              </p>
            </div>
          </div>

          <div className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Balance through life</h2>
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
                { label: 'Portfolio balance', color: 'bg-brand-500' },
                { label: 'Total contributions', color: 'bg-amber-500' },
              ]}
              formatValue={formatCompactCurrency}
            />
            <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
              The line bends at retirement because withdrawals replace deposits. The gap between
              the two lines is growth your money earned.
            </p>
          </div>

          <div className="card overflow-hidden">
            <h2 className="border-b border-slate-200 px-6 py-4 font-display text-lg font-semibold dark:border-slate-800">
              Milestones
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="px-6 py-3 font-medium">Age</th>
                    <th className="px-6 py-3 font-medium">Balance</th>
                    <th className="px-6 py-3 font-medium">Contributed</th>
                    <th className="px-6 py-3 font-medium">Phase</th>
                  </tr>
                </thead>
                <tbody>
                  {points
                    .filter(
                      (p) =>
                        (p.phase === 'growth' && p.year % 5 === 0) ||
                        (p.phase === 'retirement' && (p.year - savingsYears) % 3 === 0)
                    )
                    .map((p) => (
                      <tr
                        key={p.year}
                        className="border-b border-slate-100 transition-colors duration-100 last:border-0 hover:bg-slate-50 dark:border-slate-800/60 dark:hover:bg-slate-800/40"
                      >
                        <td className="px-6 py-3 font-medium">{currentAge + p.year}</td>
                        <td className="px-6 py-3 tabular-nums">{formatCurrency(p.balance)}</td>
                        <td className="px-6 py-3 tabular-nums text-slate-500 dark:text-slate-400">
                          {formatCurrency(p.contributed)}
                        </td>
                        <td className="px-6 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              p.phase === 'growth'
                                ? 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300'
                                : 'bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300'
                            }`}
                          >
                            {p.phase === 'growth' ? 'Saving' : 'Retired'}
                          </span>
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
