import { Link } from '@/components/Link';
import { useSeo, faqJsonLd } from '@/lib/seo';
import { formatCurrency, formatCompactCurrency } from '@/lib/format';
import { AreaChart } from '@/components/AreaChart';
import { FaqSection } from '@/components/FaqSection';
import { NewsletterSignup } from '@/components/NewsletterSignup';
import { BLOG_POSTS } from '@/data/blog';
import {
  TrendingUp, Home, PiggyBank, Flame, Scale, Wallet,
  ShieldCheck, Zap, Lock, Star, ArrowRight, Users, BookOpen, Calculator,
} from 'lucide-react';

const DEMO_POINTS = Array.from(
  { length: 31 },
  (_, i) => 10000 * Math.pow(1.07, i) + 300 * 12 * ((Math.pow(1.07, i + 1) - 1.07) / 0.07)
);

const CALCULATORS = [
  { to: '/compound-interest' as const, icon: TrendingUp, title: 'Compound Interest', body: 'Watch savings compound year by year.' },
  { to: '/mortgage' as const, icon: Home, title: 'Mortgage', body: 'True monthly cost: tax, insurance, PMI.' },
  { to: '/retirement' as const, icon: PiggyBank, title: 'Retirement', body: 'Will your savings last through age 90?' },
  { to: '/fire' as const, icon: Flame, title: 'FIRE', body: 'Your independence number and date.' },
  { to: '/investment' as const, icon: Scale, title: 'Investment', body: 'Portfolio growth from lump sum + contributions.' },
  { to: '/net-worth' as const, icon: Scale, title: 'Net Worth', body: 'Everything you own minus everything you owe.' },
  { to: '/savings' as const, icon: Wallet, title: 'Savings', body: 'The monthly amount any goal requires.' },
  { to: '/debt-payoff' as const, icon: Wallet, title: 'Debt Payoff', body: 'Snowball vs avalanche, side by side.' },
];

const FAQS = [
  {
    q: 'Are these calculators really free?',
    a: 'Yes — every calculator and guide on FinCalc is completely free, with no account, no paywall, and no usage limits. The site is funded by advertising and clearly-labeled affiliate partnerships.',
  },
  {
    q: 'Is my financial data safe here?',
    a: 'Safer than anywhere else: all calculations run locally in your browser. The numbers you type are never sent to, stored on, or visible to our servers. There is nothing to breach.',
  },
  {
    q: 'How accurate are the results?',
    a: 'The math follows standard financial formulas (amortization, compound growth, present value). Results are estimates based on the assumptions you enter — real-world taxes, fees, and market returns vary. Use them to understand tradeoffs, not as guarantees.',
  },
  {
    q: 'Which calculator should I start with?',
    a: 'Most people start with the Compound Interest Calculator to see how savings grow, or the Mortgage Calculator when a home purchase is on the horizon. If you are mapping your whole financial picture, start with Net Worth.',
  },
  {
    q: 'Do I need to create an account?',
    a: 'No. There are no accounts. Open a calculator, type your numbers, get your answer. The only data ever stored is an email address if you choose to subscribe to the newsletter.',
  },
  {
    q: 'Can I use FinCalc on my phone?',
    a: 'Yes — every page is built mobile-first, with touch-friendly sliders and charts that resize to your screen.',
  },
];

const TRUST_SIGNALS = [
  { icon: Users, stat: '100%', label: 'Browser-based — your data never leaves your device' },
  { icon: Calculator, stat: '8', label: 'Free calculators covering every major money decision' },
  { icon: BookOpen, stat: '5', label: 'In-depth guides, regularly reviewed and updated' },
  { icon: Star, stat: '0', label: 'Sign-ups required, paywalls, or sold data — ever' },
];

export function HomePage() {
  useSeo({
    title: 'FinCalc — Free Finance Calculators & Money Guides (2026)',
    description:
      '8 free calculators — compound interest, mortgage, retirement, FIRE, net worth, savings, debt payoff — plus in-depth guides. Private, instant, no sign-up.',
    path: '/',
    jsonLd: [
      faqJsonLd(FAQS),
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'FinCalc',
        url: 'https://modern-finance-websi-5k9t.bolt.host/',
        hasPart: BLOG_POSTS.map((p) => ({
          '@type': 'Article',
          headline: p.title,
          url: `https://modern-finance-websi-5k9t.bolt.host${p.route}`,
        })),
      },
    ],
  });

  return (
    <div>
      {/* HERO */}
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
              Eight free calculators and five in-depth guides — from compound interest to FIRE.
              Every calculation runs privately in your browser.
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
                <p className="mt-1 font-display text-xl font-bold">$10,000 + $300/mo at 7%</p>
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

      {/* TRUST SIGNALS */}
      <section className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50" aria-label="Why trust FinCalc">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-4 sm:px-6">
          {TRUST_SIGNALS.map((t) => (
            <div key={t.label} className="flex items-start gap-3">
              <t.icon size={20} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-400" />
              <div>
                <p className="font-display text-xl font-bold text-ink-900 dark:text-white">{t.stat}</p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">{t.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ALL CALCULATORS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-label="All calculators">
        <p className="section-eyebrow">Explore the tools</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-white">
          Pick a question, get an answer
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CALCULATORS.map((c) => (
            <Link
              key={c.to}
              to={c.to}
              className="card group flex flex-col p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                <c.icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-ink-900 dark:text-white">
                {c.title} Calculator
              </h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {c.body}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-700 transition-all group-hover:gap-2.5 dark:text-brand-400">
                Open
                <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* GUIDES / BLOG */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/50" aria-label="Guides">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="section-eyebrow">From the blog</p>
              <h2 className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-white">
                Guides that go deeper
              </h2>
            </div>
            <Link to="/blog" className="hidden items-center gap-1.5 text-sm font-bold text-brand-700 hover:gap-2.5 dark:text-brand-400 sm:inline-flex">
              All guides
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={post.route}
                className="card group flex flex-col p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="text-xs font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                  {post.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink-900 dark:text-white">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {post.description}
                </p>
                <span className="mt-4 text-sm font-bold text-brand-700 dark:text-brand-400">
                  {post.readMinutes} min read
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-label="Principles">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              icon: Zap,
              title: 'Answers as you type',
              body: 'No forms, no submit buttons. Drag a slider and every chart and total updates instantly.',
            },
            {
              icon: Lock,
              title: 'Private by design',
              body: 'Calculations run entirely on your device. We never see your numbers because they never leave.',
            },
            {
              icon: ShieldCheck,
              title: 'Honest math',
              body: 'Taxes, inflation, PMI, fees — the details other calculators leave out are built in here.',
            },
          ].map((f) => (
            <div key={f.title}>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                <f.icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-ink-900 dark:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <div className="border-t border-slate-200 dark:border-slate-800">
        <FaqSection faqs={FAQS} title="Frequently asked questions" />
      </div>

      <NewsletterSignup />
    </div>
  );
}
