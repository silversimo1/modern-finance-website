import { Link } from '@/components/Link';
import { useSeo } from '@/lib/seo';
import { formatCurrency, formatCompactCurrency } from '@/lib/format';
import { AreaChart } from '@/components/AreaChart';
import { TrendingUp, Home, ShieldCheck, Zap, PiggyBank, ArrowRight } from 'lucide-react';

const DEMO_POINTS = Array.from(
  { length: 31 },
  (_, i) =>
    10000 * Math.pow(1.07, i) +
    (300 * 12 * ((Math.pow(1.07, i + 1) - 1.07) / 0.07))
);

const TOOLS = [
  {
    to: '/compound-interest' as const,
    icon: TrendingUp,
    title: 'Compound Interest Calculator',
    body: 'Watch savings grow with contributions and compounding — see exactly where your balance comes from.',
    meta: 'Savings & investing',
  },
  {
    to: '/mortgage' as const,
    icon: Home,
    title: 'Mortgage Calculator',
    body: 'The real monthly cost of a home: taxes, insurance, PMI, and how extra payments cut years off your loan.',
    meta: 'Homebuying',
  },
  {
    to: '/retirement' as const,
    icon: PiggyBank,
    title: 'Retirement Calculator',
    body: 'Project your nest egg, then test whether it survives inflation-adjusted withdrawals for life.',
    meta: 'Retirement',
  },
];

export function HomePage() {
  useSeo({
    title: 'FinCalc — Free Compound Interest & Mortgage Calculators',
    description:
      'Free, private finance calculators: compound interest with contributions and a mortgage calculator with taxes and PMI. No sign-up, no data leaves your browser.',
    path: '/',
  });

  return (
    <div>
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,158,96,0.10),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow">Free finance tools</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink-900 dark:text-white sm:text-5xl">
              Smart money starts with seeing the whole picture.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Compare loan costs, watch compounding work, and stress-test your retirement plan —
              all in your browser, nothing saved, nothing shared.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/compound-interest" className="btn-primary">
                Start with savings
                <ArrowRight size={18} />
              </Link>
              <Link to="/retirement" className="btn-secondary">
                Check my retirement
              </Link>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <ShieldCheck size={16} className="text-brand-600 dark:text-brand-400" />
              No accounts. No tracking. Nothing leaves your device.
            </p>
          </div>

          <div className="card p-6 sm:p-8">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="section-eyebrow">Why it matters</p>
                <p className="mt-1 font-display text-xl font-bold">
                  $10,000 + $300/mo at 7%
                </p>
              </div>
              <p className="font-display text-2xl font-bold text-brand-600 dark:text-brand-400">
                {formatCompactCurrency(DEMO_POINTS[30])}
              </p>
            </div>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              after 30 years — more than half of it is growth you didn't earn by working.
            </p>
            <div className="mt-6">
              <AreaChart
                data={DEMO_POINTS}
                series={[{ key: 'demo', values: DEMO_POINTS, color: 'stroke-brand-500' }]}
                labels={[{ label: 'Projected balance', color: 'bg-brand-500' }]}
                formatValue={formatCompactCurrency}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-label="Explore calculators">
        <p className="section-eyebrow">Explore the calculators</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-white">
          Pick a question, get an answer
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {TOOLS.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="card group flex flex-col p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                  <t.icon size={22} />
                </span>
                <span className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  {t.meta}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900 dark:text-white">
                {t.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.body}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition-colors duration-150 group-hover:gap-2.5 dark:text-brand-400">
                Open calculator
                <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:grid-cols-3">
          {[
            {
              icon: Zap,
              title: 'Answers as you type',
              body: 'No forms, no submit buttons. Drag a slider and every chart and total updates instantly.',
            },
            {
              icon: ShieldCheck,
              title: 'Private by design',
              body: 'Calculations run entirely on your device. We never see your numbers because they never leave.',
            },
            {
              icon: TrendingUp,
              title: 'Honest math',
              body: 'Taxes, inflation, PMI, fees — the details other calculators leave out are built in here.',
            },
          ].map((f) => (
            <div key={f.title}>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-brand-600 shadow-card dark:bg-slate-800 dark:text-brand-400">
                <f.icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
