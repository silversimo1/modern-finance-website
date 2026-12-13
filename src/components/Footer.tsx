const FOOTER_LINKS: { to: string; label: string }[] = [
  { to: '/', label: 'Home' },
  { to: '/compound-interest', label: 'Compound Interest Calculator' },
  { to: '/mortgage', label: 'Mortgage Calculator' },
  { to: '/retirement', label: 'Retirement Calculator' },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-ink-900 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-display text-2xl font-extrabold tracking-tight text-white">
              Fin<span className="text-brand-400">Calc</span>
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Free, private finance calculators. Every calculation happens in your browser —
              your numbers are never sent anywhere.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Calculators
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((l) => (
                <li key={l.to}>
                  <a
                    href={`#${l.to}`}
                    className="text-sm transition-colors duration-150 hover:text-brand-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Good to know
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              Estimates are for educational purposes only and do not constitute financial
              advice. Consult a qualified financial professional before making major financial
              decisions.
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} FinCalc. Not affiliated with NerdWallet.
        </div>
      </div>
    </footer>
  );
}
