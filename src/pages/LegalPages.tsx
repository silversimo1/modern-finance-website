import { useSeo } from '@/lib/seo';
import { SITE_URL } from '@/lib/router';
import { Link } from '@/components/Link';

function LegalPage({ children }: { children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      {children}
    </article>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-10 font-display text-xl font-bold text-ink-900 dark:text-white">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{children}</p>;
}

export function PrivacyPolicyPage() {
  useSeo({
    title: 'Privacy Policy | FinCalc',
    description:
      'FinCalc privacy policy: what we collect (almost nothing), what we never collect, how newsletter emails are used, and your rights over your data.',
    path: '/privacy-policy',
  });

  return (
    <LegalPage>
      <p className="section-eyebrow">Legal</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-white sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
        Last updated: December 16, 2026
      </p>

      <P>
        FinCalc ("we", "our") is designed to collect as little data as possible. This policy
        explains exactly what is and is not collected when you use{' '}
        <a href={SITE_URL} className="font-semibold text-brand-700 hover:underline dark:text-brand-400">
          {SITE_URL.replace('https://', '')}
        </a>.
      </P>

      <H2>Calculator inputs never leave your device</H2>
      <P>
        Every calculator on this site runs entirely in your browser using JavaScript. The
        numbers you enter — income, balances, rates, ages — are never transmitted to our
        servers, logged, or stored. We could not see your finances even if we wanted to.
      </P>

      <H2>What we do collect</H2>
      <P>
        <strong>Newsletter signups.</strong> If you subscribe, we store the email address you
        provide, solely to send the newsletter. Every email includes an unsubscribe link.
        <br />
        <strong>Contact form.</strong> If you contact us, we store your name, email, and message
        so we can reply.
        <br />
        <strong>Basic analytics.</strong> We may collect anonymous, aggregated usage statistics
        (page views, approximate region) that cannot identify you.
      </P>

      <H2>What we never do</H2>
      <P>
        We do not sell or share personal data with third parties. We do not run retargeting or
        behavioral ad tracking. We do not require accounts, and we do not store calculator
        results.
      </P>

      <H2>Advertising and affiliates</H2>
      <P>
        We may display advertising or affiliate links to keep the site free. Ad partners may set
        anonymous cookies as governed by their own policies. Affiliate relationships never
        influence calculator results or editorial content — see our Disclaimer.
      </P>

      <H2>Data retention and your rights</H2>
      <P>
        Newsletter emails are kept until you unsubscribe; contact messages are kept up to 24
        months. To request deletion of anything we hold, contact us through the contact page and
        we will remove it within 30 days.
      </P>

      <H2>Contact</H2>
      <P>
        Questions about this policy? Use the{' '}
        <Link to="/contact" className="font-semibold text-brand-700 hover:underline dark:text-brand-400">
          contact form
        </Link>.
      </P>
    </LegalPage>
  );
}

export function DisclaimerPage() {
  useSeo({
    title: 'Disclaimer | FinCalc',
    description:
      'FinCalc disclaimer: calculators and guides are for educational purposes only, are not financial advice, and may contain errors. Consult a qualified professional.',
    path: '/disclaimer',
  });

  return (
    <LegalPage>
      <p className="section-eyebrow">Legal</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 dark:text-white sm:text-4xl">
        Disclaimer
      </h1>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Last updated: December 16, 2026</p>

      <H2>Educational use only</H2>
      <P>
        All calculators, guides, and articles on FinCalc are provided for general educational
        and informational purposes. Nothing on this site is financial, investment, tax, or legal
        advice, and nothing here constitutes a recommendation to buy, sell, or hold any security
        or financial product.
      </P>

      <H2>No guarantee of accuracy</H2>
      <P>
        We work hard to make the math correct, but calculators necessarily simplify reality.
        Results depend on the assumptions you enter and do not predict actual market returns,
        tax treatment, lender terms, or inflation. Always verify important figures with your
        lender, plan administrator, or a qualified professional before acting.
      </P>

      <H2>No fiduciary relationship</H2>
      <P>
        Using this site does not create an advisor-client relationship. We are not a registered
        investment adviser, broker, or tax professional.
      </P>

      <H2>Affiliate and advertising disclosure</H2>
      <P>
        FinCalc may earn commissions from affiliate links or display advertising. Compensation
        never determines calculator outputs, rankings, or editorial conclusions, and sponsored
        content, when present, is clearly labeled.
      </P>

      <H2>Limitation of liability</H2>
      <P>
        To the maximum extent permitted by law, FinCalc disclaims liability for any loss or
        damage arising from use of this site or reliance on its content, including financial
        losses, lost profits, or data loss.
      </P>

      <H2>Trademarks</H2>
      <P>
        FinCalc is an independent publication. It is not affiliated with, endorsed by, or
        connected to NerdWallet, Bankrate, or any other finance publication. All third-party
        trademarks belong to their respective owners.
      </P>
    </LegalPage>
  );
}
