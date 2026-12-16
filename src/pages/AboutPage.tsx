import { useSeo } from '@/lib/seo';
import { ShieldCheck, Zap, Lock } from 'lucide-react';
import { NewsletterSignup } from '@/components/NewsletterSignup';

export function AboutPage() {
  useSeo({
    title: 'About FinCalc — Free, Private Finance Calculators',
    description:
      'FinCalc builds free, private finance calculators and guides. No accounts, no data collection, no upsells — just honest math for real money decisions.',
    path: '/about',
  });

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="section-eyebrow">About us</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Free calculators. Honest math. Zero tracking.
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          FinCalc exists because most finance calculators are buried under ads, sign-up walls,
          and "sponsored" products that quietly steer the answer. We built the version we wanted
          to use: fast, transparent, and on your side.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { icon: Zap, title: 'Instant', body: 'Every result updates as you type — no forms, no waiting.' },
            { icon: Lock, title: 'Private', body: 'Calculations run in your browser. Your numbers never touch a server.' },
            { icon: ShieldCheck, title: 'Honest', body: 'Taxes, inflation, PMI, fees — the details other tools leave out.' },
          ].map((f) => (
            <div key={f.title} className="card p-5">
              <f.icon size={22} className="text-brand-600 dark:text-brand-400" />
              <h2 className="mt-3 font-display text-lg font-bold text-ink-900 dark:text-white">{f.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.body}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold text-ink-900 dark:text-white">
          How we make money
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
          FinCalc is free to use and funded through advertising and affiliate partnerships. When
          we recommend a product, we may earn a commission — but rankings and calculator results
          are never for sale. Our calculators use the same math whether or not a partner pays us,
          and we clearly label anything sponsored. If we wouldn't recommend it to family, we
          don't recommend it here.
        </p>

        <h2 className="mt-10 font-display text-2xl font-bold text-ink-900 dark:text-white">
          Our editorial standards
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">
          Every guide is written in plain language, shows the underlying math where it matters,
          and links to the calculators so you can verify claims with your own numbers. Guides are
          reviewed and updated regularly — the "updated" date on each article tells you when.
        </p>

        <p className="mt-10 rounded-2xl bg-slate-100 p-5 text-sm leading-relaxed text-slate-600 dark:bg-slate-900 dark:text-slate-300">
          FinCalc is an independent publication and is not affiliated with, endorsed by, or
          connected to NerdWallet, Bankrate, or any other finance site. Estimates are for
          education only — see our <a href="/disclaimer" className="font-semibold text-brand-700 hover:underline dark:text-brand-400">full disclaimer</a>.
        </p>
      </article>
      <NewsletterSignup />
    </>
  );
}
