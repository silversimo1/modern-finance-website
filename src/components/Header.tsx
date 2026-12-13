import { Moon, Sun, TrendingUp } from 'lucide-react';
import { useTheme } from '@/lib/useTheme';
import type { Route } from '@/lib/router';

const NAV_ITEMS: { to: Route; label: string }[] = [
  { to: '/compound-interest', label: 'Compound Interest' },
  { to: '/mortgage', label: 'Mortgages' },
  { to: '/retirement', label: 'Retirement' },
];

export function Header({ current }: { current: Route }) {
  const { theme, toggle } = useTheme();

  return (
    <div className="sticky top-0 z-40">
      <div className="bg-brand-700 text-white">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-xs font-medium sm:px-6">
          <p className="flex items-center gap-1.5">
            <TrendingUp size={13} />
            Free tools, honest numbers — no sign-up ever
          </p>
          <a
            href="#/retirement"
            className="hidden transition-colors duration-150 hover:text-brand-200 sm:block"
          >
            New: Check if you're on track for retirement &rarr;
          </a>
        </div>
      </div>

      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#/" className="flex items-center" aria-label="FinCalc home">
            <span className="font-display text-2xl font-extrabold tracking-tight text-ink-900 dark:text-white">
              Fin<span className="text-brand-600 dark:text-brand-400">Calc</span>
            </span>
          </a>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.to}
                href={`#${item.to}`}
                aria-current={current === item.to ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                  current === item.to
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300'
                    : 'text-ink-700 hover:bg-slate-100 hover:text-ink-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="rounded-full p-2.5 text-ink-600 transition-colors duration-150 hover:bg-slate-100 hover:text-ink-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a
              href="#/retirement"
              className="hidden rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-brand-700 sm:block dark:bg-white dark:text-ink-900 dark:hover:bg-brand-300"
            >
              Get started
            </a>
          </div>
        </div>

        <nav
          className="flex items-center gap-1 overflow-x-auto border-t border-slate-200 px-4 py-2 dark:border-slate-800 md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.to}
              href={`#${item.to}`}
              aria-current={current === item.to ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors duration-150 ${
                current === item.to
                  ? 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300'
                  : 'text-ink-700 dark:text-slate-300'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>
    </div>
  );
}
