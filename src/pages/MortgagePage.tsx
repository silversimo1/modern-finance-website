import { useMemo, useState } from 'react';
import { Home, Receipt } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { formatCurrency, formatPercent } from '@/lib/format';
import { CurrencyInput, NumberInput, ResultCard } from '@/components/Inputs';
import { AreaChart } from '@/components/AreaChart';

interface YearPoint {
  year: number;
  balance: number;
  paid: number;
}

function amortize(
  loan: number,
  annualRate: number,
  years: number,
  extra: number,
  taxRate: number,
  insurance: number,
  hoa: number,
  pmiRate: number
) {
  const months = years * 12;
  const r = annualRate / 100 / 12;
  const basePayment =
    r === 0 ? loan / months : (loan * r) / (1 - Math.pow(1 + r, -months));

  let balance = loan;
  let totalInterest = 0;
  const points: YearPoint[] = [{ year: 0, balance, paid: 0 }];
  let month = 0;

  while (balance > 0.005 && month < 1200) {
    const interest = balance * r;
    let principal = basePayment - interest;
    if (balance + interest < basePayment) {
      principal = balance;
    }
    balance = Math.max(balance - principal - extra, 0);
    totalInterest += interest;
    month++;

    if (month % 12 === 0 || balance === 0) {
      points.push({
        year: Math.ceil(month / 12),
        balance,
        paid: loan + totalInterest,
      });
    }
  }

  const payoffMonths = month;
  totalInterest = Math.max(totalInterest, 0);
  const monthlyTax = (loan * taxRate) / 100 / 12;
  const monthlyInsurance = insurance / 12;
  const monthlyPmi = pmiRate > 0 ? (loan * pmiRate) / 100 / 12 : 0;
  const monthlyTotal =
    basePayment + monthlyTax + monthlyInsurance + hoa + monthlyPmi;

  return {
    basePayment,
    monthlyTotal,
    totalInterest,
    payoffMonths,
    points,
    monthlyBreakdown: {
      principalAndInterest: basePayment,
      tax: monthlyTax,
      insurance: monthlyInsurance,
      hoa,
      pmi: monthlyPmi,
    },
  };
}

export function MortgagePage() {
  useSeo({
    title: 'Mortgage Calculator — Monthly Payment & Amortization | FinCalc',
    description:
      'Free mortgage calculator with taxes, insurance, and amortization chart. Estimate your monthly home loan payment and see how extra payments save interest.',
    path: '/mortgage',
  });

  const [homePrice, setHomePrice] = useState(400000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [termYears, setTermYears] = useState(30);
  const [taxRate, setTaxRate] = useState(1.1);
  const [insurance, setInsurance] = useState(1400);
  const [hoa, setHoa] = useState(0);
  const [extra, setExtra] = useState(0);

  const downPayment = (homePrice * downPct) / 100;
  const loan = Math.max(homePrice - downPayment, 0);
  const pmiRate = downPct < 20 ? 0.5 : 0;

  const result = useMemo(
    () =>
      amortize(
        loan,
        rate,
        Math.max(termYears, 1),
        extra,
        taxRate,
        insurance,
        hoa,
        pmiRate
      ),
    [loan, rate, termYears, extra, taxRate, insurance, hoa, pmiRate]
  );

  const payoffYears = Math.floor(result.payoffMonths / 12);
  const payoffRemMonths = result.payoffMonths % 12;
  const interestShare =
    result.totalInterest > 0
      ? result.totalInterest / (loan + result.totalInterest)
      : 0;

  const breakdown = [
    { label: 'Principal & interest', value: result.monthlyBreakdown.principalAndInterest, color: 'bg-brand-500' },
    { label: 'Property tax', value: result.monthlyBreakdown.tax, color: 'bg-sky-500' },
    { label: 'Insurance', value: result.monthlyBreakdown.insurance, color: 'bg-amber-500' },
    { label: 'HOA dues', value: result.monthlyBreakdown.hoa, color: 'bg-rose-500' },
    { label: 'PMI', value: result.monthlyBreakdown.pmi, color: 'bg-violet-500' },
  ].filter((b) => b.value > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="section-eyebrow">Homebuying</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Mortgage Calculator
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Estimate your true monthly payment — including taxes, insurance, and PMI — and see how
          extra payments can shorten your loan and save thousands in interest.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="card p-6 lg:col-span-2" aria-label="Mortgage inputs">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <Home size={16} className="text-brand-600 dark:text-brand-400" />
              Loan details
            </div>
            <CurrencyInput
              label="Home price"
              value={homePrice}
              onChange={setHomePrice}
              min={0}
              max={2000000}
              step={5000}
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Down payment ({downPct}%)
              </label>
              <div className="flex items-center rounded-lg border border-slate-300 bg-white transition-colors duration-150 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/25 dark:border-slate-700 dark:bg-slate-950">
                <span className="pl-3.5 text-sm text-slate-400 dark:text-slate-500">$</span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={Math.round(downPayment).toLocaleString('en-US')}
                  onChange={(e) => {
                    const n = parseFloat(e.target.value.replace(/[^0-9.]/g, ''));
                    if (Number.isFinite(n) && homePrice > 0) {
                      setDownPct(Math.min((n / homePrice) * 100, 99));
                    }
                  }}
                  className="w-full bg-transparent py-2.5 text-slate-900 outline-none dark:text-slate-100"
                />
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={1}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="mt-2.5"
                aria-label="Down payment percentage"
              />
            </div>

            <NumberInput
              label="Interest rate"
              value={rate}
              onChange={setRate}
              min={0}
              max={15}
              step={0.05}
              suffix="%"
            />

            <div>
              <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Loan term
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[15, 20, 25, 30].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTermYears(t)}
                    aria-pressed={termYears === t}
                    className={`choice-tile ${termYears === t ? 'choice-tile-active' : ''}`}
                  >
                    {t} yrs
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <Receipt size={16} className="text-brand-600 dark:text-brand-400" />
              Taxes & other costs
            </div>
            <NumberInput
              label="Property tax rate"
              value={taxRate}
              onChange={setTaxRate}
              min={0}
              max={3}
              step={0.05}
              suffix="%"
            />
            <CurrencyInput
              label="Home insurance (yearly)"
              value={insurance}
              onChange={setInsurance}
              min={0}
              max={10000}
              step={100}
            />
            <CurrencyInput
              label="HOA dues (monthly)"
              value={hoa}
              onChange={setHoa}
              min={0}
              max={1500}
              step={25}
            />
            <CurrencyInput
              label="Extra monthly payment"
              value={extra}
              onChange={setExtra}
              min={0}
              max={3000}
              step={50}
            />
          </div>
        </section>

        <section className="space-y-6 lg:col-span-3" aria-label="Mortgage results">
          <div className="grid gap-4 sm:grid-cols-3">
            <ResultCard
              label="Monthly payment"
              value={formatCurrency(result.monthlyTotal)}
              sub={`Principal & interest: ${formatCurrency(result.basePayment)}`}
              accent
            />
            <ResultCard
              label="Loan amount"
              value={formatCurrency(loan)}
              sub={`Down: ${formatCurrency(downPayment)}`}
            />
            <ResultCard
              label="Total interest"
              value={formatCurrency(result.totalInterest)}
              sub={payoffYears > 0 ? `Paid off in ${payoffYears}y ${payoffRemMonths}m` : undefined}
            />
          </div>

          <div className="card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Loan balance over time</h2>
              <span className="flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                Interest is {formatPercent(interestShare)} of total cost
              </span>
            </div>
            <AreaChart
              data={result.points.map((p) => p.balance)}
              series={[
                {
                  key: 'balance',
                  values: result.points.map((p) => p.balance),
                  color: 'stroke-brand-500',
                },
              ]}
              labels={[{ label: 'Remaining balance', color: 'bg-brand-500' }]}
              formatValue={formatCurrency}
            />
          </div>

          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold">Monthly payment breakdown</h2>
            <div className="mt-4 flex h-4 overflow-hidden rounded-full">
              {breakdown.map((b) => (
                <div
                  key={b.label}
                  className={`${b.color} transition-all duration-300`}
                  style={{ width: `${(b.value / result.monthlyTotal) * 100}%` }}
                  title={`${b.label}: ${formatCurrency(b.value)}`}
                />
              ))}
            </div>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {breakdown.map((b) => (
                <li key={b.label} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <span className={`h-2.5 w-2.5 rounded-full ${b.color}`} />
                    {b.label}
                  </span>
                  <span className="font-medium tabular-nums">{formatCurrency(b.value)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold">
              Paying {formatCurrency(extra)} extra per month
            </h2>
            {extra > 0 ? (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                An extra {formatCurrency(extra)} each month shortens your loan to about{' '}
                <strong className="text-slate-900 dark:text-white">
                  {payoffYears} years {payoffRemMonths} months
                </strong>{' '}
                — roughly {termYears - payoffYears} year
                {termYears - payoffYears === 1 ? '' : 's'} early — and saves you meaningful
                interest over the life of the loan.
              </p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Add an extra monthly payment above to see how much faster you could pay off your
                mortgage and how much interest you could save.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
